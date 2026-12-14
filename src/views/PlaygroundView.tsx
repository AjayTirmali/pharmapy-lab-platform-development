import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Square,
  RotateCcw,
  Trash2,
  Copy,
  Check,
  Download,
  Upload,
  Maximize2,
  Minimize2,
  Terminal,
  Image as ImageIcon,
  Database,
  Code2,
  BookOpen,
  Clock,
  AlertTriangle,
  Loader2,
  RefreshCw,
  FileDown,
  ShieldCheck,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { CodeEditor } from '../components/CodeEditor';
import { pythonEngine } from '../runtime/pythonEngine';
import { PHARMA_DATASETS } from '../data/datasets';
import { PRACTICE_EXERCISES } from '../data/exercises';
import type { ExecutionResult, RuntimeStatus } from '../types';

interface PlaygroundExample {
  id: string;
  topic: string;
  title: string;
  code: string;
}

const PLAYGROUND_EXAMPLES: PlaygroundExample[] = [
  {
    id: 'pg-basic-pk',
    topic: 'Line Plot (Ch 1–2)',
    title: 'Drug Concentration-Time Profile',
    code: `import matplotlib.pyplot as plt

time = [0, 1, 2, 3, 4, 5]
concentration = [0, 3, 6, 5, 3, 1]

plt.figure(figsize=(7.5, 4.2))
plt.plot(time, concentration, marker='o', color='#0d9488', linewidth=2.2)

plt.xlabel("Time (hours)")
plt.ylabel("Drug Concentration (mg/L)")
plt.title("Drug Concentration-Time Profile")

plt.grid(True, linestyle='--', alpha=0.5)
plt.show()`,
  },
  {
    id: 'pg-python-basics',
    topic: 'Python & NumPy',
    title: 'Arithmetic, Loops, Functions & NumPy Arrays',
    code: `import numpy as np

# 1. Basic Python arithmetic & function
def normalize_adr_per_1000(raw_reports, exposed_patients):
    return (raw_reports / exposed_patients) * 1000

drugs = [("Drug A", 180, 90000), ("Drug B", 95, 19000), ("Drug E", 45, 5000)]

print("=== ADR Normalization (Loop & Function) ===")
for name, raw, exposed in drugs:
    rate = normalize_adr_per_1000(raw, exposed)
    print(f"{name}: {rate:.2f} ADRs per 1,000 exposed patients")

# 2. NumPy array statistics for QC tablet weights
weights = np.array([498.2, 501.4, 499.6, 503.1, 496.8, 500.5, 502.2])
print("\\n=== NumPy QC Summary ===")
print(f"Count:  {len(weights)} tablets")
print(f"Mean:   {np.mean(weights):.2f} mg")
print(f"Median: {np.median(weights):.2f} mg")
print(f"SD:     {np.std(weights, ddof=1):.2f} mg")`,
  },
  {
    id: 'pg-hist',
    topic: 'Histogram (Ch 2)',
    title: 'Tablet Weight Variation Histogram',
    code: PHARMA_DATASETS.find((d) => d.id === 'tablet-weight-variation')!.pythonStarterCode,
  },
  {
    id: 'pg-scatter',
    topic: 'Scatter Plot (Ch 2)',
    title: 'UV-Vis Beer-Lambert Calibration',
    code: PHARMA_DATASETS.find((d) => d.id === 'uv-absorbance-conc')!.pythonStarterCode,
  },
  {
    id: 'pg-box',
    topic: 'Box Plot (Ch 2)',
    title: 'Disintegration Times & Outliers',
    code: PHARMA_DATASETS.find((d) => d.id === 'disintegration-times')!.pythonStarterCode,
  },
  {
    id: 'pg-exp1',
    topic: 'Experiment 1 (Ch 4)',
    title: 'Oral vs. IV Bolus (Cmax & Tmax)',
    code: PHARMA_DATASETS.find((d) => d.id === 'oral-vs-iv')!.pythonStarterCode,
  },
  {
    id: 'pg-exp2',
    topic: 'Experiment 2 (Ch 4)',
    title: 'ADR Raw vs. Normalized Rates',
    code: PHARMA_DATASETS.find((d) => d.id === 'adr-reporting')!.pythonStarterCode,
  },
  {
    id: 'pg-exp3',
    topic: 'Experiment 3 (Ch 4)',
    title: 'Dissolution Profiles & 80% Line',
    code: PHARMA_DATASETS.find((d) => d.id === 'dissolution-profiles')!.pythonStarterCode,
  },
  {
    id: 'pg-multi-fig',
    topic: 'Multiple Figures',
    title: 'Generate Two Separate Plots in One Run',
    code: `import matplotlib.pyplot as plt

# Figure 1: Oral PK Profile
time = [0, 1, 2, 3, 4, 5]
conc = [0, 3, 6, 5, 3, 1]
plt.figure(figsize=(6.5, 3.6))
plt.plot(time, conc, marker='o', color='#0d9488')
plt.title("Figure 1: Oral Drug Concentration-Time")
plt.xlabel("Time (h)")
plt.ylabel("Concentration (mg/L)")
plt.grid(True)
plt.show()

# Figure 2: Normalized ADR Bar Chart
drugs = ['Drug A', 'Drug B', 'Drug C']
rates = [2.0, 5.0, 8.0]
plt.figure(figsize=(6.5, 3.6))
plt.bar(drugs, rates, color='#0f2b4c')
plt.title("Figure 2: Normalized ADR Rates")
plt.ylabel("ADRs / 1,000 Exposed")
plt.grid(axis='y')
plt.show()`,
  },
  {
    id: 'pg-safety-loop',
    topic: 'Sandbox Safety Test',
    title: 'Infinite Loop Timeout Protection Demo',
    code: `# Security & Reliability Test:
# Running an infinite loop will NOT freeze the website!
# The isolated Web Worker automatically terminates after 12 seconds
# (or click the red Stop button immediately).

print("Starting infinite loop inside isolated browser Web Worker...")
count = 0
while True:
    count += 1`,
  },
];

interface PlaygroundViewProps {
  initialCode?: string;
  initialTitle?: string;
  darkMode: boolean;
  runtimeStatus: RuntimeStatus;
  runtimeDetail: string;
}

export const PlaygroundView: React.FC<PlaygroundViewProps> = ({
  initialCode,
  initialTitle,
  darkMode,
  runtimeStatus,
  runtimeDetail,
}) => {
  const [originalCode, setOriginalCode] = useState<string>(
    initialCode || PLAYGROUND_EXAMPLES[0].code
  );
  const [code, setCode] = useState<string>(initialCode || PLAYGROUND_EXAMPLES[0].code);
  const [activeTitle, setActiveTitle] = useState<string>(
    initialTitle || PLAYGROUND_EXAMPLES[0].title
  );

  const [leftTab, setLeftTab] = useState<'examples' | 'datasets' | 'exercises'>('examples');
  const [leftPanelOpen, setLeftPanelOpen] = useState(true);
  const [outputTab, setOutputTab] = useState<'all' | 'console' | 'graphs'>('all');
  const [mobilePanel, setMobilePanel] = useState<'editor' | 'output' | 'graphs'>('editor');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [selectedDatasetId, setSelectedDatasetId] = useState<string>(PHARMA_DATASETS[0].id);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (initialCode) {
      setCode(initialCode);
      setOriginalCode(initialCode);
      setActiveTitle(initialTitle || 'Loaded Program');
      setResult(null);
    }
  }, [initialCode, initialTitle]);

  const handleRun = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setUploadError(null);
    const res = await pythonEngine.runPython(code);
    setResult(res);
    setIsRunning(false);
    // On mobile, automatically switch to graphs if a plot rendered, else output
    if (window.innerWidth < 1024) {
      setMobilePanel(res.figures.length > 0 ? 'graphs' : 'output');
    }
  };

  const handleStop = () => {
    pythonEngine.stopExecution();
    setIsRunning(false);
  };

  const handleLoadProgram = (newCode: string, title: string) => {
    setCode(newCode);
    setOriginalCode(newCode);
    setActiveTitle(title);
    setResult(null);
    setMobilePanel('editor');
  };

  const handleReset = () => {
    setCode(originalCode);
    setResult(null);
  };

  const handleClear = () => {
    setCode('# Write your Python program below\nimport matplotlib.pyplot as plt\n\n');
    setResult(null);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleDownloadPy = () => {
    const slug = activeTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_|_$/g, '');
    const blob = new Blob([code], { type: 'text/x-python;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug || 'pharmapy_script'}.py`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !['py', 'txt'].includes(ext)) {
      setUploadError('Invalid file type. Only .py or .txt Python script files are allowed.');
      e.target.value = '';
      return;
    }
    if (file.size > 250 * 1024) {
      setUploadError('File exceeds the 250 KB safety limit.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      handleLoadProgram(text, file.name);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const triggerDownload = (dataUrl: string, filename: string) => {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const selectedDataset =
    PHARMA_DATASETS.find((d) => d.id === selectedDatasetId) || PHARMA_DATASETS[0];

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 bg-slate-100 dark:bg-slate-950 p-3 flex flex-col'
          : 'max-w-[1600px] mx-auto flex flex-col gap-3'
      }
    >
      {/* Top IDE Control Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 shadow-2xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            onClick={() => setLeftPanelOpen((o) => !o)}
            className="hidden lg:inline-flex items-center justify-center p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            title={leftPanelOpen ? 'Hide resources panel' : 'Show resources panel'}
          >
            {leftPanelOpen ? (
              <PanelLeftClose className="w-4 h-4" />
            ) : (
              <PanelLeftOpen className="w-4 h-4" />
            )}
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                Python Playground
              </h1>
              <span className="hidden sm:inline-block text-xs text-slate-400">•</span>
              <span className="hidden sm:inline-block text-xs font-medium text-teal-700 dark:text-teal-400 truncate max-w-[260px]">
                {activeTitle}
              </span>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-teal-600" />
                Browser-isolated Web Worker
              </span>
              <span>•</span>
              <span>{runtimeDetail}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {isRunning ? (
            <button
              onClick={handleStop}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white transition cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              Stop Execution
            </button>
          ) : (
            <button
              onClick={handleRun}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-[#0B2545] hover:bg-[#133a6b] dark:bg-teal-600 dark:hover:bg-teal-500 text-white transition shadow-xs cursor-pointer"
              title="Run Python (Ctrl/Cmd + Enter)"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Run Code
            </button>
          )}

          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
            title="Reset code to original example"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            onClick={handleClear}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
            title="Clear editor"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Clear</span>
          </button>

          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
            title="Copy code"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span className="hidden md:inline">{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={handleDownloadPy}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
            title="Download as .py file"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden md:inline">.py</span>
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
            title="Upload local .py script (max 250 KB)"
          >
            <Upload className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Import .py</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".py,.txt"
            onChange={handleUploadFile}
            className="hidden"
          />

          <button
            onClick={() => pythonEngine.resetSandbox()}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
            title="Restart isolated Python Web Worker"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setIsFullscreen((f) => !f)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
            title={isFullscreen ? 'Exit Full-Screen' : 'Full-Screen Playground'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {uploadError && (
        <div className="rounded-lg px-3.5 py-2 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 flex items-center justify-between">
          <span>{uploadError}</span>
          <button
            onClick={() => setUploadError(null)}
            className="font-bold underline ml-2 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Mobile Panel Switcher */}
      <div className="flex lg:hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1 gap-1">
        {(['editor', 'output', 'graphs'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setMobilePanel(tab)}
            className={`flex-1 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
              mobilePanel === tab
                ? 'bg-[#0B2545] text-white dark:bg-teal-600'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {tab}
            {tab === 'graphs' && result && result.figures.length > 0
              ? ` (${result.figures.length})`
              : ''}
          </button>
        ))}
      </div>

      {/* Main 3-Panel IDE Workspace */}
      <div
        className={`grid grid-cols-1 ${
          leftPanelOpen ? 'lg:grid-cols-12' : 'lg:grid-cols-10'
        } gap-3 ${isFullscreen ? 'flex-1 min-h-0' : 'min-h-[620px]'}`}
      >
        {/* LEFT PANEL: Examples, Datasets, Exercises */}
        {leftPanelOpen && (
          <div className="lg:col-span-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col overflow-hidden max-h-[680px] lg:max-h-full">
            <div className="grid grid-cols-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-xs font-semibold">
              <button
                onClick={() => setLeftTab('examples')}
                className={`py-2.5 flex items-center justify-center gap-1 border-b-2 transition cursor-pointer ${
                  leftTab === 'examples'
                    ? 'border-teal-600 text-[#0B2545] dark:text-teal-300 bg-white dark:bg-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                Examples
              </button>
              <button
                onClick={() => setLeftTab('datasets')}
                className={`py-2.5 flex items-center justify-center gap-1 border-b-2 transition cursor-pointer ${
                  leftTab === 'datasets'
                    ? 'border-teal-600 text-[#0B2545] dark:text-teal-300 bg-white dark:bg-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                Datasets
              </button>
              <button
                onClick={() => setLeftTab('exercises')}
                className={`py-2.5 flex items-center justify-center gap-1 border-b-2 transition cursor-pointer ${
                  leftTab === 'exercises'
                    ? 'border-teal-600 text-[#0B2545] dark:text-teal-300 bg-white dark:bg-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Tasks
              </button>
            </div>

            <div className="p-2.5 overflow-y-auto flex-1 space-y-2">
              {leftTab === 'examples' &&
                PLAYGROUND_EXAMPLES.map((ex) => (
                  <button
                    key={ex.id}
                    onClick={() => handleLoadProgram(ex.code, ex.title)}
                    className={`w-full text-left p-2.5 rounded-lg border transition cursor-pointer ${
                      activeTitle === ex.title
                        ? 'border-teal-500 bg-teal-50/60 dark:bg-teal-950/40'
                        : 'border-slate-200/80 dark:border-slate-800 hover:border-teal-300 bg-slate-50/40 dark:bg-slate-800/30'
                    }`}
                  >
                    <div className="text-[10.5px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                      {ex.topic}
                    </div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                      {ex.title}
                    </div>
                  </button>
                ))}

              {leftTab === 'datasets' && (
                <div className="space-y-3">
                  <div className="text-[11px] px-2 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200">
                    All datasets are <strong>synthetic educational examples</strong> (not real clinical records).
                  </div>
                  <select
                    value={selectedDatasetId}
                    onChange={(e) => setSelectedDatasetId(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {PHARMA_DATASETS.map((ds) => (
                      <option key={ds.id} value={ds.id}>
                        {ds.name}
                      </option>
                    ))}
                  </select>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {selectedDataset.description}
                  </p>

                  <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700 max-h-48">
                    <table className="w-full text-left text-[11px] font-mono">
                      <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 sticky top-0">
                        <tr>
                          {selectedDataset.columns.map((col, i) => (
                            <th key={i} className="px-2 py-1.5 font-semibold whitespace-nowrap">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {selectedDataset.rows.slice(0, 10).map((row, rIdx) => (
                          <tr key={rIdx} className="bg-white dark:bg-slate-900">
                            {row.map((val, cIdx) => (
                              <td
                                key={cIdx}
                                className="px-2 py-1 text-slate-700 dark:text-slate-300 whitespace-nowrap"
                              >
                                {val}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <button
                    onClick={() =>
                      handleLoadProgram(selectedDataset.pythonStarterCode, selectedDataset.name)
                    }
                    className="w-full py-2 px-3 rounded-lg bg-[#0B2545] hover:bg-[#133a6b] dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs font-semibold transition cursor-pointer"
                  >
                    Load Dataset Into Editor
                  </button>
                </div>
              )}

              {leftTab === 'exercises' &&
                PRACTICE_EXERCISES.filter((e) => e.type !== 'graph-interpretation').map((ex) => (
                  <div
                    key={ex.id}
                    className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                        {ex.difficulty}
                      </span>
                      <span className="text-[10px] text-slate-500">Ch {ex.chapterNumber}</span>
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {ex.title}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2">
                      {ex.problemStatement}
                    </p>
                    <button
                      onClick={() => handleLoadProgram(ex.starterCode, `Task: ${ex.title}`)}
                      className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                    >
                      Load starter code →
                    </button>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* CENTRAL PANEL: Python Code Editor */}
        <div
          className={`${
            mobilePanel === 'editor' ? 'flex' : 'hidden lg:flex'
          } ${
            leftPanelOpen ? 'lg:col-span-5' : 'lg:col-span-5'
          } rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex-col overflow-hidden`}
        >
          <div className="px-3.5 py-2 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">
              main.py
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Press Ctrl/Cmd + Enter to Run
            </span>
          </div>
          <div className="flex-1 min-h-[420px]">
            <CodeEditor
              value={code}
              onChange={setCode}
              onRunShortcut={handleRun}
              darkMode={darkMode}
              height={isFullscreen ? '100%' : '560px'}
              className="border-0 h-full"
            />
          </div>
        </div>

        {/* RIGHT PANEL: Console Output & Matplotlib Graph Display */}
        <div
          className={`${
            mobilePanel === 'output' || mobilePanel === 'graphs' ? 'flex' : 'hidden lg:flex'
          } ${
            leftPanelOpen ? 'lg:col-span-4' : 'lg:col-span-5'
          } rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex-col overflow-hidden`}
        >
          <div className="px-3 py-2 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              {(['all', 'console', 'graphs'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setOutputTab(tab)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold capitalize transition cursor-pointer ${
                    outputTab === tab
                      ? 'bg-[#0B2545] text-white dark:bg-teal-600'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                  }`}
                >
                  {tab === 'all' ? 'All Output' : tab}
                  {tab === 'graphs' && result && result.figures.length > 0
                    ? ` (${result.figures.length})`
                    : ''}
                </button>
              ))}
            </div>

            {result && (
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <Clock className="w-3 h-3" />
                {result.executionTimeMs} ms
              </span>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50/50 dark:bg-slate-950/40 max-h-[600px] lg:max-h-full">
            {isRunning && (
              <div className="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/40 p-4 flex items-center gap-3 text-xs text-teal-900 dark:text-teal-200">
                <Loader2 className="w-5 h-5 animate-spin shrink-0 text-teal-600" />
                <div>
                  <div className="font-bold">
                    {runtimeStatus === 'loading-packages'
                      ? runtimeDetail
                      : runtimeStatus === 'initializing'
                      ? 'Initializing Pyodide WebAssembly...'
                      : 'Executing Python in isolated browser worker...'}
                  </div>
                  <div className="text-[11px] opacity-80 mt-0.5">
                    UI remains fully responsive. Click Stop Execution anytime to abort infinite loops.
                  </div>
                </div>
              </div>
            )}

            {!isRunning && !result && (
              <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center p-6 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-teal-600">
                  <Terminal className="w-6 h-6" />
                </div>
                <div className="space-y-1 max-w-xs">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                    Ready to Execute Python
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Click <strong>Run Code</strong> (or press <code>Ctrl+Enter</code>) to execute
                    Python, NumPy, and Matplotlib locally inside your browser.
                  </p>
                </div>
              </div>
            )}

            {result && (
              <>
                {/* Status Banner */}
                <div
                  className={`rounded-lg px-3 py-2 text-xs flex flex-wrap items-center justify-between gap-2 border ${
                    result.success
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300'
                      : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  <span className="font-semibold flex items-center gap-1.5">
                    {result.success ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Execution Completed
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5" />
                        {result.timedOut ? 'Terminated (Timeout)' : 'Runtime Error'}
                      </>
                    )}
                  </span>
                  {result.loadedPackages && result.loadedPackages.length > 0 && (
                    <span className="text-[10.5px] font-mono opacity-80">
                      Loaded: {result.loadedPackages.join(', ')}
                    </span>
                  )}
                </div>

                {/* Console / Error Section */}
                {(outputTab === 'all' || outputTab === 'console' || mobilePanel === 'output') && (
                  <>
                    {result.stdout && (
                      <div className="rounded-lg bg-slate-900 text-slate-100 p-3 font-mono text-xs overflow-x-auto">
                        <div className="text-[10.5px] uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5">
                          <Terminal className="w-3 h-3" />
                          stdout
                        </div>
                        <pre className="whitespace-pre-wrap break-words">{result.stdout}</pre>
                        {result.truncatedOutput && (
                          <div className="mt-2 text-amber-400 text-[11px]">
                            Output truncated at 50,000 characters to protect browser memory.
                          </div>
                        )}
                      </div>
                    )}

                    {result.stderr && (
                      <div className="rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 p-3 font-mono text-xs overflow-x-auto">
                        <div className="text-[10.5px] font-bold uppercase tracking-wider mb-1">
                          stderr / Warnings
                        </div>
                        <pre className="whitespace-pre-wrap break-words">{result.stderr}</pre>
                      </div>
                    )}

                    {result.error && (
                      <div className="rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200 p-3 font-mono text-xs overflow-x-auto">
                        <div className="text-[10.5px] font-bold uppercase tracking-wider mb-1">
                          Error Traceback
                        </div>
                        <pre className="whitespace-pre-wrap break-words">{result.error}</pre>
                      </div>
                    )}

                    {result.success &&
                      !result.stdout &&
                      !result.stderr &&
                      result.figures.length === 0 && (
                        <div className="text-xs text-slate-500 dark:text-slate-400 italic px-1">
                          Program finished with no printed text or plots.
                        </div>
                      )}
                  </>
                )}

                {/* Matplotlib Figures Gallery */}
                {(outputTab === 'all' || outputTab === 'graphs' || mobilePanel === 'graphs') &&
                  result.figures.length > 0 && (
                    <div className="space-y-3">
                      {result.figures.map((fig, idx) => (
                        <div
                          key={fig.id}
                          className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">
                              <ImageIcon className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                              {fig.title || `Figure ${idx + 1}`}
                            </span>
                            <button
                              onClick={() =>
                                triggerDownload(fig.dataUrl, `pharmapy_plot_${idx + 1}.png`)
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-teal-50 hover:bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 border border-teal-200 dark:border-teal-800 transition shrink-0 cursor-pointer"
                            >
                              <Download className="w-3 h-3" />
                              Download PNG
                            </button>
                          </div>
                          <div className="bg-white rounded-lg p-1.5 border border-slate-100 flex justify-center">
                            <img
                              src={fig.dataUrl}
                              alt={fig.title || `Matplotlib Figure ${idx + 1}`}
                              className="max-w-full h-auto"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                {/* Saved Files from plt.savefig() */}
                {result.savedFiles.length > 0 && (
                  <div className="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/30 p-3 space-y-2">
                    <div className="text-xs font-bold text-teal-900 dark:text-teal-200 flex items-center gap-1.5">
                      <FileDown className="w-4 h-4" />
                      Saved Output Files (plt.savefig / I/O)
                    </div>
                    <div className="space-y-1.5">
                      {result.savedFiles.map((file) => (
                        <div
                          key={file.filename}
                          className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs"
                        >
                          <span className="font-mono truncate text-slate-800 dark:text-slate-100">
                            {file.filename}{' '}
                            <span className="text-slate-400">
                              ({(file.sizeBytes / 1024).toFixed(1)} KB)
                            </span>
                          </span>
                          <button
                            onClick={() => triggerDownload(file.dataUrl, file.filename)}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-teal-600 hover:bg-teal-700 text-white font-semibold shrink-0 cursor-pointer"
                          >
                            <Download className="w-3 h-3" />
                            Save
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
