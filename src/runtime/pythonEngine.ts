import type { ExecutionResult, RenderedFigure, RuntimeStatus, SavedArtifact } from '../types';

const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const EXECUTION_TIMEOUT_MS = 12000;
const INIT_TIMEOUT_MS = 90000;

type StatusListener = (status: RuntimeStatus, detail: string) => void;

const WORKER_SOURCE = `
/* PharmaPy Lab Isolated Pyodide Web Worker */
let pyodide = null;
let pyodideReadyPromise = null;
const loadedPackages = new Set();

function detectRequestedPackages(code) {
  const pkgMap = [
    { pkg: 'matplotlib', regex: /(?:^|\\n)\\s*(?:import|from)\\s+matplotlib\\b/ },
    { pkg: 'numpy', regex: /(?:^|\\n)\\s*(?:import|from)\\s+numpy\\b/ },
    { pkg: 'scipy', regex: /(?:^|\\n)\\s*(?:import|from)\\s+scipy\\b/ },
    { pkg: 'pandas', regex: /(?:^|\\n)\\s*(?:import|from)\\s+pandas\\b/ },
  ];
  const needed = [];
  for (const item of pkgMap) {
    if (item.regex.test(code)) {
      needed.push(item.pkg);
    }
  }
  // matplotlib depends on numpy in Pyodide
  if (needed.includes('matplotlib') && !needed.includes('numpy')) {
    needed.push('numpy');
  }
  return needed;
}

async function ensurePyodide() {
  if (pyodide) return pyodide;
  if (!pyodideReadyPromise) {
    self.postMessage({ type: 'status', status: 'initializing', detail: 'Initializing Python (WebAssembly)...' });
    pyodideReadyPromise = (async () => {
      importScripts('${PYODIDE_INDEX_URL}pyodide.js');
      const instance = await loadPyodide({ indexURL: '${PYODIDE_INDEX_URL}' });
      pyodide = instance;
      self.postMessage({ type: 'status', status: 'ready', detail: 'Python 3.12 Ready' });
      return instance;
    })();
  }
  return pyodideReadyPromise;
}

async function ensurePackages(py, packages) {
  const missing = packages.filter((p) => !loadedPackages.has(p));
  if (missing.length === 0) return;
  self.postMessage({
    type: 'status',
    status: 'loading-packages',
    detail: 'Loading ' + missing.join(', ') + '...',
  });
  await py.loadPackage(missing);
  for (const p of missing) {
    loadedPackages.add(p);
  }
  if (missing.includes('matplotlib')) {
    py.runPython(\`
import matplotlib
matplotlib.use('Agg')
\`);
  }
}

const HARNESS_PYTHON = \`
import sys, io, os, base64, traceback, json, shutil

__MAX_OUTPUT_CHARS__ = 50000

class __BoundedWriter__:
    def __init__(self):
        self._buf = []
        self._len = 0
        self.truncated = False

    def write(self, s):
        if not isinstance(s, str):
            s = str(s)
        if self._len >= __MAX_OUTPUT_CHARS__:
            self.truncated = True
            return len(s)
        remaining = __MAX_OUTPUT_CHARS__ - self._len
        if len(s) > remaining:
            self._buf.append(s[:remaining])
            self._len += remaining
            self.truncated = True
        else:
            self._buf.append(s)
            self._len += len(s)
        return len(s)

    def flush(self):
        pass

    def getvalue(self):
        return ''.join(self._buf)

def __run_student_code__(user_code, test_script=None, has_matplotlib=False):
    workdir = '/tmp/pharmapy_workdir'
    if os.path.exists(workdir):
        shutil.rmtree(workdir, ignore_errors=True)
    os.makedirs(workdir, exist_ok=True)
    os.chdir(workdir)

    out_writer = __BoundedWriter__()
    err_writer = __BoundedWriter__()
    orig_stdout, orig_stderr = sys.stdout, sys.stderr
    sys.stdout, sys.stderr = out_writer, err_writer

    captured_figures = []
    captured_meta = []
    show_called = False
    orig_show = None
    plt = None

    if has_matplotlib:
        import matplotlib
        matplotlib.use('Agg')
        import matplotlib.pyplot as plt_mod
        plt = plt_mod
        plt.close('all')
        orig_show = plt.show

        def __capture_open_figures__():
            for fignum in list(plt.get_fignums()):
                fig = plt.figure(fignum)
                axes_info = []
                for ax in fig.get_axes():
                    legend = ax.get_legend()
                    legend_texts = [t.get_text() for t in legend.get_texts()] if legend else []
                    axes_info.append({
                        'title': ax.get_title() or '',
                        'xlabel': ax.get_xlabel() or '',
                        'ylabel': ax.get_ylabel() or '',
                        'num_lines': len(ax.get_lines()),
                        'num_patches': len(ax.patches),
                        'num_collections': len(ax.collections),
                        'has_legend': legend is not None,
                        'legend_labels': legend_texts,
                        'has_grid': any(gl.get_visible() for gl in ax.get_xgridlines()) or any(gl.get_visible() for gl in ax.get_ygridlines()),
                    })
                buf = io.BytesIO()
                fig.savefig(buf, format='png', dpi=140, bbox_inches='tight', facecolor='white')
                buf.seek(0)
                b64 = base64.b64encode(buf.read()).decode('ascii')
                title_text = axes_info[0]['title'] if axes_info and axes_info[0]['title'] else f'Figure {len(captured_figures) + 1}'
                captured_figures.append({
                    'id': f'fig-{len(captured_figures) + 1}',
                    'dataUrl': 'data:image/png;base64,' + b64,
                    'title': title_text,
                })
                captured_meta.append({
                    'axes': axes_info,
                })
                plt.close(fig)

        def __custom_show__(*args, **kwargs):
            nonlocal show_called
            show_called = True
            __capture_open_figures__()

        plt.show = __custom_show__

    namespace = {'__name__': '__main__'}
    success = True
    error_text = None
    test_results = None

    try:
        compiled = compile(user_code, '<pharmapy_script.py>', 'exec')
        exec(compiled, namespace)

        # Capture any figure created without calling plt.show()
        if has_matplotlib and plt is not None and len(plt.get_fignums()) > 0:
            __capture_open_figures__()

        if test_script:
            namespace['__captured_figures_count__'] = len(captured_figures)
            namespace['__captured_meta__'] = captured_meta
            namespace['__show_called__'] = show_called
            namespace['__stdout__'] = out_writer.getvalue()
            namespace['__workdir_files__'] = os.listdir(workdir)
            namespace['__test_results__'] = []
            exec(compile(test_script, '<pharmapy_grader>', 'exec'), namespace)
            details = namespace.get('__test_results__', [])
            all_passed = len(details) > 0 and all(bool(d.get('passed')) for d in details)
            test_results = {
                'passed': all_passed,
                'details': details,
            }
    except Exception:
        success = False
        error_text = traceback.format_exc()
    finally:
        sys.stdout, sys.stderr = orig_stdout, orig_stderr
        if has_matplotlib and plt is not None and orig_show is not None:
            plt.show = orig_show
            plt.close('all')

    # Collect saved files created by plt.savefig() or file I/O in workdir
    saved_files = []
    allowed_exts = {
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.svg': 'image/svg+xml',
        '.csv': 'text/csv',
        '.txt': 'text/plain',
    }
    try:
        for fname in sorted(os.listdir(workdir))[:5]:
            fpath = os.path.join(workdir, fname)
            if os.path.isfile(fpath):
                ext = os.path.splitext(fname)[1].lower()
                if ext in allowed_exts:
                    fsize = os.path.getsize(fpath)
                    if fsize <= 2 * 1024 * 1024:
                        with open(fpath, 'rb') as fp:
                            raw = fp.read()
                        b64 = base64.b64encode(raw).decode('ascii')
                        saved_files.append({
                            'filename': fname,
                            'mimeType': allowed_exts[ext],
                            'dataUrl': f'data:{allowed_exts[ext]};base64,{b64}',
                            'sizeBytes': fsize,
                        })
    except Exception:
        pass

    return json.dumps({
        'success': success,
        'stdout': out_writer.getvalue(),
        'stderr': err_writer.getvalue(),
        'error': error_text,
        'figures': captured_figures,
        'savedFiles': saved_files,
        'truncatedOutput': out_writer.truncated or err_writer.truncated,
        'testResults': test_results,
    })
\`;

let harnessInstalled = false;

self.onmessage = async (event) => {
  const msg = event.data;
  if (msg.type === 'init') {
    try {
      await ensurePyodide();
      if (msg.preloadPackages && msg.preloadPackages.length > 0) {
        await ensurePackages(pyodide, msg.preloadPackages);
      }
      self.postMessage({ type: 'init-done', id: msg.id });
      self.postMessage({ type: 'status', status: 'ready', detail: 'Python 3.12 Ready' });
    } catch (err) {
      self.postMessage({
        type: 'init-error',
        id: msg.id,
        error: err && err.message ? err.message : String(err),
      });
      self.postMessage({ type: 'status', status: 'error', detail: 'Initialization failed' });
    }
    return;
  }

  if (msg.type === 'run') {
    const { id, code, testScript } = msg;
    try {
      const py = await ensurePyodide();
      if (!harnessInstalled) {
        py.runPython(HARNESS_PYTHON);
        harnessInstalled = true;
      }
      const requested = detectRequestedPackages(code + '\\n' + (testScript || ''));
      if (requested.length > 0) {
        await ensurePackages(py, requested);
      }

      self.postMessage({ type: 'status', status: 'running', detail: 'Executing Python...' });
      self.postMessage({ type: 'exec-start', id });

      const t0 = performance.now();
      py.globals.set('__user_code_input__', code);
      py.globals.set('__test_script_input__', testScript || '');
      const hasMpl = loadedPackages.has('matplotlib');
      const resultJson = py.runPython(
        '__run_student_code__(__user_code_input__, __test_script_input__ or None, ' + (hasMpl ? 'True' : 'False') + ')'
      );
      const elapsed = Math.round(performance.now() - t0);
      const parsed = JSON.parse(resultJson);
      parsed.executionTimeMs = elapsed;
      parsed.loadedPackages = Array.from(loadedPackages);

      self.postMessage({ type: 'status', status: 'ready', detail: 'Python 3.12 Ready' });
      self.postMessage({ type: 'run-result', id, result: parsed });
    } catch (err) {
      self.postMessage({ type: 'status', status: 'ready', detail: 'Python 3.12 Ready' });
      self.postMessage({
        type: 'run-result',
        id,
        result: {
          success: false,
          stdout: '',
          stderr: '',
          error: 'Runtime error: ' + (err && err.message ? err.message : String(err)),
          figures: [],
          savedFiles: [],
          executionTimeMs: 0,
        },
      });
    }
  }
};
`;

class PythonExecutionEngine {
  private worker: Worker | null = null;
  private workerBlobUrl: string | null = null;
  private status: RuntimeStatus = 'idle';
  private statusDetail = 'Python Idle (Loads on Run)';
  private listeners = new Set<StatusListener>();
  private currentResolve: ((res: ExecutionResult) => void) | null = null;
  private execTimer: ReturnType<typeof setTimeout> | null = null;
  private initTimer: ReturnType<typeof setTimeout> | null = null;
  private queue: Promise<void> = Promise.resolve();

  public getStatus(): { status: RuntimeStatus; detail: string } {
    return { status: this.status, detail: this.statusDetail };
  }

  public subscribe(listener: StatusListener): () => void {
    this.listeners.add(listener);
    listener(this.status, this.statusDetail);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private setStatus(status: RuntimeStatus, detail: string) {
    this.status = status;
    this.statusDetail = detail;
    this.listeners.forEach((cb) => cb(status, detail));
  }

  private createWorker(): Worker {
    if (this.worker) return this.worker;
    const blob = new Blob([WORKER_SOURCE], { type: 'application/javascript' });
    this.workerBlobUrl = URL.createObjectURL(blob);
    const worker = new Worker(this.workerBlobUrl);

    worker.onerror = (err) => {
      this.clearTimers();
      this.setStatus('error', 'Worker error');
      if (this.currentResolve) {
        const resolve = this.currentResolve;
        this.currentResolve = null;
        resolve({
          success: false,
          stdout: '',
          stderr: '',
          error: `Python Worker Error: ${err.message || 'Unable to execute in browser worker.'}`,
          figures: [],
          savedFiles: [],
          executionTimeMs: 0,
        });
      }
      this.disposeWorker();
    };

    this.worker = worker;
    return worker;
  }

  private clearTimers() {
    if (this.execTimer) {
      clearTimeout(this.execTimer);
      this.execTimer = null;
    }
    if (this.initTimer) {
      clearTimeout(this.initTimer);
      this.initTimer = null;
    }
  }

  private disposeWorker() {
    this.clearTimers();
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    if (this.workerBlobUrl) {
      URL.revokeObjectURL(this.workerBlobUrl);
      this.workerBlobUrl = null;
    }
  }

  public stopExecution(reason?: string) {
    const resolve = this.currentResolve;
    this.currentResolve = null;
    this.disposeWorker();
    this.setStatus('idle', 'Sandbox Reset (Ready on Next Run)');
    if (resolve) {
      resolve({
        success: false,
        stdout: '',
        stderr: '',
        error:
          reason ||
          'Execution stopped by user. The isolated Python sandbox has been safely restarted.',
        figures: [],
        savedFiles: [],
        executionTimeMs: 0,
        timedOut: Boolean(reason),
      });
    }
  }

  public resetSandbox() {
    this.stopExecution('Python sandbox reset by user.');
  }

  public async warmUp(preloadPackages: string[] = []): Promise<boolean> {
    return new Promise((resolve) => {
      const worker = this.createWorker();
      const id = `init-${Date.now()}`;

      const onMsg = (e: MessageEvent) => {
        const data = e.data;
        if (data.type === 'status') {
          this.setStatus(data.status, data.detail);
        } else if (data.type === 'init-done' && data.id === id) {
          worker.removeEventListener('message', onMsg);
          this.clearTimers();
          resolve(true);
        } else if (data.type === 'init-error' && data.id === id) {
          worker.removeEventListener('message', onMsg);
          this.clearTimers();
          resolve(false);
        }
      };

      worker.addEventListener('message', onMsg);
      this.initTimer = setTimeout(() => {
        worker.removeEventListener('message', onMsg);
        this.disposeWorker();
        this.setStatus('error', 'Initialization timed out');
        resolve(false);
      }, INIT_TIMEOUT_MS);

      worker.postMessage({ type: 'init', id, preloadPackages });
    });
  }

  public runPython(
    code: string,
    options?: { testScript?: string; timeoutMs?: number }
  ): Promise<ExecutionResult> {
    const task = this.queue.then(() => this.executeNow(code, options));
    this.queue = task.then(
      () => undefined,
      () => undefined
    );
    return task;
  }

  private executeNow(
    code: string,
    options?: { testScript?: string; timeoutMs?: number }
  ): Promise<ExecutionResult> {
    const timeoutMs = options?.timeoutMs ?? EXECUTION_TIMEOUT_MS;

    return new Promise((resolve) => {
      const worker = this.createWorker();
      const jobId = `job-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      this.currentResolve = resolve;

      const onMessage = (event: MessageEvent) => {
        const data = event.data;
        if (data.type === 'status') {
          this.setStatus(data.status, data.detail);
          return;
        }
        if (data.type === 'exec-start' && data.id === jobId) {
          // Packages loaded; now enforce strict execution timeout against infinite loops
          if (this.initTimer) {
            clearTimeout(this.initTimer);
            this.initTimer = null;
          }
          this.execTimer = setTimeout(() => {
            worker.removeEventListener('message', onMessage);
            this.stopExecution(
              `Execution timed out after ${Math.round(timeoutMs / 1000)}s (possible infinite loop). The browser-isolated Python worker was safely terminated and reset.`
            );
          }, timeoutMs);
          return;
        }
        if (data.type === 'run-result' && data.id === jobId) {
          worker.removeEventListener('message', onMessage);
          this.clearTimers();
          this.currentResolve = null;
          const res = data.result as ExecutionResult;
          const figures: RenderedFigure[] = (res.figures || []).map((f, idx) => ({
            id: f.id || `fig-${idx + 1}`,
            dataUrl: f.dataUrl,
            title: f.title || `Figure ${idx + 1}`,
          }));
          const savedFiles: SavedArtifact[] = res.savedFiles || [];
          resolve({
            ...res,
            figures,
            savedFiles,
          });
        }
      };

      worker.addEventListener('message', onMessage);

      // Guard against network hang during Pyodide/package loading
      this.initTimer = setTimeout(() => {
        worker.removeEventListener('message', onMessage);
        this.stopExecution(
          'Python runtime or package download timed out. Please verify your internet connection and try running again.'
        );
      }, INIT_TIMEOUT_MS);

      worker.postMessage({
        type: 'run',
        id: jobId,
        code,
        testScript: options?.testScript,
      });
    });
  }
}

export const pythonEngine = new PythonExecutionEngine();
