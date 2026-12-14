import React, { useEffect, useState } from 'react';
import {
  Play,
  RotateCcw,
  Copy,
  Check,
  Download,
  BookOpen,
  Square,
  ExternalLink,
  AlertTriangle,
  Terminal,
  Image as ImageIcon,
  Wrench,
  FileDown,
  Clock,
  Loader2,
} from 'lucide-react';
import { CodeEditor } from './CodeEditor';
import { pythonEngine } from '../runtime/pythonEngine';
import type { ExecutionResult, InteractiveCodeExample } from '../types';

interface InlinePythonRunnerProps {
  example: InteractiveCodeExample;
  darkMode: boolean;
  onOpenInPlayground?: (code: string, title: string) => void;
}

export const InlinePythonRunner: React.FC<InlinePythonRunnerProps> = ({
  example,
  darkMode,
  onOpenInPlayground,
}) => {
  const [code, setCode] = useState(example.code);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCode(example.code);
    setResult(null);
    setShowExplanation(false);
  }, [example.id, example.code]);

  const handleRun = async () => {
    if (isRunning) return;
    setIsRunning(true);
    const res = await pythonEngine.runPython(code);
    setResult(res);
    setIsRunning(false);
  };

  const handleStop = () => {
    pythonEngine.stopExecution();
    setIsRunning(false);
  };

  const handleReset = () => {
    setCode(example.code);
    setResult(null);
  };

  const handleLoadFixed = () => {
    if (example.fixedCode) {
      setCode(example.fixedCode);
      setResult(null);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const triggerDownload = (dataUrl: string, filename: string) => {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider bg-teal-50 text-teal-700 border border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800">
              Interactive Python
            </span>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
              {example.title}
            </h4>
          </div>
          {example.description && (
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              {example.description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {isRunning ? (
            <button
              onClick={handleStop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white transition cursor-pointer"
              title="Terminate execution"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              Stop
            </button>
          ) : (
            <button
              onClick={handleRun}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#0B2545] hover:bg-[#133a6b] dark:bg-teal-600 dark:hover:bg-teal-500 text-white transition shadow-xs cursor-pointer"
              title="Run Python in browser (Ctrl/Cmd + Enter)"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Run Code
            </button>
          )}

          {example.fixedCode && (
            <button
              onClick={handleLoadFixed}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800 transition cursor-pointer"
              title="Replace broken code with the corrected version"
            >
              <Wrench className="w-3.5 h-3.5" />
              Load Fixed Code
            </button>
          )}

          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
            title="Reset code to original example"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>

          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
            title="Copy code to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </button>

          {example.lineExplanations.length > 0 && (
            <button
              onClick={() => setShowExplanation((s) => !s)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                showExplanation
                  ? 'bg-teal-50 text-teal-800 border-teal-300 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-700'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
              title="Toggle line-by-line code explanation"
            >
              <BookOpen className="w-3.5 h-3.5" />
              {showExplanation ? 'Hide Explanation' : 'Show Explanation'}
            </button>
          )}

          {onOpenInPlayground && (
            <button
              onClick={() => onOpenInPlayground(code, example.title)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
              title="Open this script in the full Python Playground"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Playground
            </button>
          )}
        </div>
      </div>

      {/* CodeMirror Editor */}
      <CodeEditor
        value={code}
        onChange={setCode}
        onRunShortcut={handleRun}
        darkMode={darkMode}
        minHeight="160px"
        className="border-0 border-b"
      />

      {/* Running Loader */}
      {isRunning && (
        <div className="px-4 py-3 bg-teal-50/70 dark:bg-teal-950/30 border-b border-teal-200 dark:border-teal-900 flex items-center gap-2.5 text-xs text-teal-800 dark:text-teal-300">
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          <span>
            Running in browser-isolated Pyodide WebAssembly worker (first Matplotlib run loads packages once)...
          </span>
        </div>
      )}

      {/* Output Area */}
      {result && (
        <div className="p-4 bg-slate-50/80 dark:bg-slate-950/60 space-y-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span
              className={`inline-flex items-center gap-1.5 font-semibold ${
                result.success
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {result.success ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Executed successfully
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {result.timedOut ? 'Execution Timed Out' : 'Execution Error'}
                </>
              )}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-mono">
              <Clock className="w-3 h-3" />
              {result.executionTimeMs} ms
            </span>
          </div>

          {result.stdout && (
            <div className="rounded-lg bg-slate-900 text-slate-100 p-3 font-mono text-xs overflow-x-auto">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 uppercase tracking-wider mb-1.5">
                <Terminal className="w-3 h-3" />
                Console Output
              </div>
              <pre className="whitespace-pre-wrap break-words">{result.stdout}</pre>
              {result.truncatedOutput && (
                <div className="mt-2 text-amber-400 text-[11px]">
                  Output truncated to 50,000 characters to protect browser memory.
                </div>
              )}
            </div>
          )}

          {result.stderr && (
            <div className="rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 p-3 font-mono text-xs overflow-x-auto">
              <div className="text-[11px] font-semibold uppercase tracking-wider mb-1">
                Warnings / stderr
              </div>
              <pre className="whitespace-pre-wrap break-words">{result.stderr}</pre>
            </div>
          )}

          {result.error && (
            <div className="rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200 p-3 font-mono text-xs overflow-x-auto">
              <div className="text-[11px] font-semibold uppercase tracking-wider mb-1">
                Python Traceback
              </div>
              <pre className="whitespace-pre-wrap break-words">{result.error}</pre>
            </div>
          )}

          {result.figures.length > 0 && (
            <div className="space-y-3">
              {result.figures.map((fig, idx) => (
                <div
                  key={fig.id}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                      <ImageIcon className="w-3.5 h-3.5 text-teal-600" />
                      {fig.title || `Matplotlib Output ${idx + 1}`}
                    </span>
                    <button
                      onClick={() =>
                        triggerDownload(fig.dataUrl, `pharmapy_${example.id}_fig${idx + 1}.png`)
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download PNG
                    </button>
                  </div>
                  <div className="flex justify-center bg-white rounded-md p-2 border border-slate-100">
                    <img
                      src={fig.dataUrl}
                      alt={fig.title || `Rendered Matplotlib figure ${idx + 1}`}
                      className="max-w-full h-auto rounded"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {result.savedFiles.length > 0 && (
            <div className="rounded-lg border border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/30 p-3 space-y-2">
              <div className="text-xs font-semibold text-teal-900 dark:text-teal-200 flex items-center gap-1.5">
                <FileDown className="w-4 h-4" />
                Files Created by plt.savefig() / Script:
              </div>
              <div className="flex flex-wrap gap-2">
                {result.savedFiles.map((file) => (
                  <div
                    key={file.filename}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                  >
                    {file.mimeType.startsWith('image/') && (
                      <img
                        src={file.dataUrl}
                        alt={file.filename}
                        className="w-12 h-9 object-contain border border-slate-200 rounded bg-white"
                      />
                    )}
                    <div className="text-xs">
                      <div className="font-mono font-semibold text-slate-800 dark:text-slate-100">
                        {file.filename}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {(file.sizeBytes / 1024).toFixed(1)} KB
                      </div>
                    </div>
                    <button
                      onClick={() => triggerDownload(file.dataUrl, file.filename)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium bg-teal-600 hover:bg-teal-700 text-white transition cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      Download
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Expected Output Hint */}
      <div className="px-4 py-2.5 bg-white dark:bg-slate-900 text-xs text-slate-600 dark:text-slate-400">
        <span className="font-semibold text-slate-800 dark:text-slate-200">Expected Output: </span>
        {example.expectedOutput}
      </div>

      {/* Line-by-Line Explanation Drawer */}
      {showExplanation && example.lineExplanations.length > 0 && (
        <div className="px-4 py-3.5 bg-teal-50/40 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700">
          <h5 className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-2.5">
            Line-by-Line Code Walkthrough
          </h5>
          <div className="space-y-2">
            {example.lineExplanations.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 text-xs pb-2 border-b border-slate-200/70 dark:border-slate-700/70 last:border-0 last:pb-0"
              >
                <code className="font-mono text-[11.5px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-[#0B2545] dark:text-teal-300 shrink-0 max-w-full overflow-x-auto">
                  {item.line}
                </code>
                <span className="text-slate-700 dark:text-slate-300">{item.explanation}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
