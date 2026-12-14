import React, { useMemo, useState } from 'react';
import { Play, Download, Sliders, Loader2, Sparkles } from 'lucide-react';
import { pythonEngine } from '../runtime/pythonEngine';
import type { ExecutionResult } from '../types';

export const PlotCustomizerWidget: React.FC = () => {
  const [color, setColor] = useState('#0d9488');
  const [linestyle, setLinestyle] = useState('-');
  const [marker, setMarker] = useState('o');
  const [linewidth, setLinewidth] = useState(2.2);
  const [figWidth, setFigWidth] = useState(7.5);
  const [figHeight, setFigHeight] = useState(4.2);
  const [showGrid, setShowGrid] = useState(true);
  const [showLegend, setShowLegend] = useState(true);
  const [title, setTitle] = useState('Drug Concentration-Time Profile');
  const [xlabel, setXlabel] = useState('Time (hours)');
  const [ylabel, setYlabel] = useState('Plasma Concentration (mg/L)');

  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);

  const safeStr = (val: string) => val.replace(/\\/g, '\\\\').replace(/"/g, '\\"');

  const generatedCode = useMemo(() => {
    return `import matplotlib.pyplot as plt

time = [0, 1, 2, 3, 4, 5, 6]
concentration = [0.0, 3.2, 6.4, 5.5, 3.8, 2.1, 1.0]

plt.figure(figsize=(${figWidth}, ${figHeight}))
plt.plot(
    time, concentration,
    color="${color}",
    linestyle="${linestyle}",
    marker="${marker}",
    linewidth=${linewidth},
    label="Oral Tablet (500 mg)"
)

plt.xlabel("${safeStr(xlabel)}")
plt.ylabel("${safeStr(ylabel)}")
plt.title("${safeStr(title)}")
${showLegend ? 'plt.legend()' : '# plt.legend() disabled'}
${showGrid ? 'plt.grid(True, linestyle="--", alpha=0.5)' : 'plt.grid(False)'}
plt.show()`;
  }, [color, linestyle, marker, linewidth, figWidth, figHeight, showGrid, showLegend, title, xlabel, ylabel]);

  const handleRender = async () => {
    if (isRunning) return;
    setIsRunning(true);
    const res = await pythonEngine.runPython(generatedCode);
    setResult(res);
    setIsRunning(false);
  };

  return (
    <div className="rounded-xl border border-teal-200 dark:border-teal-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
      <div className="px-4 py-3 bg-gradient-to-r from-[#0B2545] to-[#0f3b5c] text-white flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-teal-300" />
          <div>
            <h4 className="text-sm font-bold">Interactive Plot Customization Studio</h4>
            <p className="text-[11px] text-slate-300">
              Adjust Matplotlib parameters below and click Render Updated Graph to execute live in Pyodide.
            </p>
          </div>
        </div>
        <button
          onClick={handleRender}
          disabled={isRunning}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-teal-500 hover:bg-teal-400 text-slate-950 transition disabled:opacity-60 cursor-pointer"
        >
          {isRunning ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Rendering...
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              Render Updated Graph
            </>
          )}
        </button>
      </div>

      <div className="p-4 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Line Color
              </label>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              >
                <option value="#0d9488">Clinical Teal (#0d9488)</option>
                <option value="#0f2b4c">Academic Navy (#0f2b4c)</option>
                <option value="#dc2626">Alert Crimson (#dc2626)</option>
                <option value="#7c3aed">Violet (#7c3aed)</option>
                <option value="#d97706">Amber (#d97706)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Line Style
              </label>
              <select
                value={linestyle}
                onChange={(e) => setLinestyle(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              >
                <option value="-">Solid ("-")</option>
                <option value="--">Dashed ("--")</option>
                <option value=":">Dotted (":")</option>
                <option value="-.">Dash-Dot ("-.")</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Data Marker
              </label>
              <select
                value={marker}
                onChange={(e) => setMarker(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              >
                <option value="o">Circle ("o")</option>
                <option value="s">Square ("s")</option>
                <option value="^">Triangle ("^")</option>
                <option value="D">Diamond ("D")</option>
                <option value="*">Star ("*")</option>
                <option value="">None ("")</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Line Width: {linewidth}
              </label>
              <input
                type="range"
                min="1"
                max="4.5"
                step="0.5"
                value={linewidth}
                onChange={(e) => setLinewidth(Number(e.target.value))}
                className="w-full accent-teal-600 mt-1"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Figure Width: {figWidth} in
              </label>
              <input
                type="range"
                min="5"
                max="10"
                step="0.5"
                value={figWidth}
                onChange={(e) => setFigWidth(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Figure Height: {figHeight} in
              </label>
              <input
                type="range"
                min="3"
                max="6"
                step="0.2"
                value={figHeight}
                onChange={(e) => setFigHeight(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Plot Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                X-Axis Label
              </label>
              <input
                type="text"
                value={xlabel}
                onChange={(e) => setXlabel(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Y-Axis Label
              </label>
              <input
                type="text"
                value={ylabel}
                onChange={(e) => setYlabel(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="flex items-center gap-5 pt-1">
            <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
                className="rounded accent-teal-600"
              />
              Show Grid
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={showLegend}
                onChange={(e) => setShowLegend(e.target.checked)}
                className="rounded accent-teal-600"
              />
              Show Legend
            </label>
          </div>
        </div>

        {/* Live Code + Graph Output */}
        <div className="lg:col-span-7 space-y-3">
          <pre className="p-3 rounded-lg bg-slate-900 text-slate-100 font-mono text-[11.5px] leading-relaxed overflow-x-auto max-h-56">
            {generatedCode}
          </pre>

          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 min-h-[210px] flex flex-col items-center justify-center">
            {isRunning ? (
              <div className="flex flex-col items-center gap-2 text-xs text-teal-700 dark:text-teal-300">
                <Loader2 className="w-6 h-6 animate-spin" />
                <span>Executing your customized Matplotlib script in browser...</span>
              </div>
            ) : result && result.figures.length > 0 ? (
              <div className="w-full space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Rendered in {result.executionTimeMs} ms</span>
                  <a
                    href={result.figures[0].dataUrl}
                    download="custom_pharmapy_plot.png"
                    className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-400 font-semibold hover:underline"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PNG
                  </a>
                </div>
                <div className="bg-white rounded-md p-2 flex justify-center">
                  <img
                    src={result.figures[0].dataUrl}
                    alt="Customized Matplotlib Output"
                    className="max-w-full h-auto"
                  />
                </div>
              </div>
            ) : (
              <div className="text-center space-y-2 py-4">
                <Sparkles className="w-7 h-7 text-teal-600 mx-auto" />
                <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xs">
                  Customize any parameter on the left, then click{' '}
                  <strong>Render Updated Graph</strong> to generate a real Matplotlib figure.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
