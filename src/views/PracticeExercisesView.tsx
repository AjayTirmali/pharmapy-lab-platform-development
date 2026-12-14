import React, { useEffect, useState } from 'react';
import {
  Play,
  Send,
  Lightbulb,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Eye,
  Loader2,
  Code2,
  AlertTriangle,
  Terminal,
  Lock,
} from 'lucide-react';
import { PRACTICE_EXERCISES } from '../data/exercises';
import { CodeEditor } from '../components/CodeEditor';
import { pythonEngine } from '../runtime/pythonEngine';
import type {
  ExecutionResult,
  ExerciseDifficulty,
  ExerciseType,
  PracticeExercise,
  StudentProgress,
} from '../types';

interface PracticeExercisesViewProps {
  progress: StudentProgress;
  onRecordAttempt: (exerciseId: string, passed: boolean) => void;
  darkMode: boolean;
}

const TYPE_LABELS: Record<ExerciseType, string> = {
  'fill-in-code': 'Fill-in-the-Code',
  'find-error': 'Find-the-Error',
  'write-program': 'Write-a-Program',
  'graph-interpretation': 'Graph Interpretation',
};

export const PracticeExercisesView: React.FC<PracticeExercisesViewProps> = ({
  progress,
  onRecordAttempt,
  darkMode,
}) => {
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | ExerciseDifficulty>('All');
  const [typeFilter, setTypeFilter] = useState<'All' | ExerciseType>('All');
  const [activeId, setActiveId] = useState<string>(PRACTICE_EXERCISES[0].id);

  const filteredExercises = PRACTICE_EXERCISES.filter((ex) => {
    const diffMatch = difficultyFilter === 'All' || ex.difficulty === difficultyFilter;
    const typeMatch = typeFilter === 'All' || ex.type === typeFilter;
    return diffMatch && typeMatch;
  });

  const activeExercise: PracticeExercise =
    filteredExercises.find((e) => e.id === activeId) ||
    filteredExercises[0] ||
    PRACTICE_EXERCISES[0];

  const [code, setCode] = useState(activeExercise.starterCode);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [hintsShown, setHintsShown] = useState(0);
  const [submittedThisSession, setSubmittedThisSession] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  // For Graph Interpretation exercises
  const [chartResult, setChartResult] = useState<ExecutionResult | null>(null);
  const [chartLoading, setChartLoading] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [interpSubmitted, setInterpSubmitted] = useState(false);

  useEffect(() => {
    setCode(activeExercise.starterCode);
    setResult(null);
    setHintsShown(0);
    setSubmittedThisSession(false);
    setShowSolution(false);
    setChartResult(null);
    setSelectedOption(null);
    setInterpSubmitted(false);
  }, [activeExercise.id, activeExercise.starterCode]);

  const record = progress.exerciseProgress[activeExercise.id];
  const canViewSolution = submittedThisSession || Boolean(record?.passed) || interpSubmitted;

  const handleRunOnly = async () => {
    if (isRunning) return;
    setIsRunning(true);
    const res = await pythonEngine.runPython(code);
    setResult(res);
    setIsRunning(false);
  };

  const handleSubmitAndGrade = async () => {
    if (isRunning) return;
    setIsRunning(true);
    const res = await pythonEngine.runPython(code, {
      testScript: activeExercise.testScript,
    });
    setResult(res);
    setIsRunning(false);
    setSubmittedThisSession(true);
    const passed = Boolean(res.success && res.testResults?.passed);
    onRecordAttempt(activeExercise.id, passed);
  };

  const handleRenderInterpChart = async () => {
    if (!activeExercise.interpretationConfig || chartLoading) return;
    setChartLoading(true);
    const res = await pythonEngine.runPython(activeExercise.interpretationConfig.chartCode);
    setChartResult(res);
    setChartLoading(false);
  };

  const handleSubmitInterpretation = () => {
    if (!activeExercise.interpretationConfig || selectedOption === null) return;
    const passed = selectedOption === activeExercise.interpretationConfig.correctIndex;
    setInterpSubmitted(true);
    onRecordAttempt(activeExercise.id, passed);
  };

  const diffBadge = (diff: ExerciseDifficulty) => {
    if (diff === 'Beginner')
      return 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800';
    if (diff === 'Intermediate')
      return 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800';
    return 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800';
  };

  return (
    <div className="max-w-7xl mx-auto space-y-5">
      {/* Header & Filters */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              <Code2 className="w-4 h-4" />
              Automated Pyodide Assessment Lab
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
              Practice Exercises
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Solve fill-in-the-code, debugging, full programming, and graph interpretation tasks
              graded directly inside your browser.
            </p>
          </div>
          <div className="text-xs font-semibold px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
            Solved:{' '}
            <span className="text-teal-700 dark:text-teal-400 font-bold">
              {Object.values(progress.exerciseProgress).filter((e) => e.passed).length} /{' '}
              {PRACTICE_EXERCISES.length}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-500 mr-1">Difficulty:</span>
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDifficultyFilter(d)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  difficultyFilter === d
                    ? 'bg-[#0B2545] text-white border-[#0B2545] dark:bg-teal-600 dark:border-teal-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-500 mr-1">Type:</span>
            {(['All', 'fill-in-code', 'find-error', 'write-program', 'graph-interpretation'] as const).map(
              (t) => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    typeFilter === t
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {t === 'All' ? 'All Types' : TYPE_LABELS[t]}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Exercise List */}
        <div className="lg:col-span-4 space-y-2">
          {filteredExercises.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-xs text-slate-500 text-center">
              No exercises match these filters. Try selecting &ldquo;All&rdquo;.
            </div>
          ) : (
            filteredExercises.map((ex) => {
              const active = ex.id === activeExercise.id;
              const status = progress.exerciseProgress[ex.id];
              return (
                <button
                  key={ex.id}
                  onClick={() => setActiveId(ex.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                    active
                      ? 'border-[#0B2545] dark:border-teal-500 bg-teal-50/40 dark:bg-teal-950/30 shadow-2xs'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-teal-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10.5px] font-bold border ${diffBadge(
                        ex.difficulty
                      )}`}
                    >
                      {ex.difficulty}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10.5px] font-medium text-slate-500">
                        {TYPE_LABELS[ex.type]}
                      </span>
                      {status?.passed && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                    </div>
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1.5">
                    {ex.title}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Chapter {ex.chapterNumber}{' '}
                    {status?.attempted ? `• ${status.attemptsCount} attempt(s)` : ''}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Workspace */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${diffBadge(
                    activeExercise.difficulty
                  )}`}
                >
                  {activeExercise.difficulty}
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {TYPE_LABELS[activeExercise.type]}
                </span>
                <span className="text-xs text-slate-500">Chapter {activeExercise.chapterNumber}</span>
              </div>
              {record?.passed && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Passed
                </span>
              )}
            </div>

            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {activeExercise.title}
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed">
                {activeExercise.problemStatement}
              </p>
            </div>

            {activeExercise.datasetSummary && (
              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                    <tr>
                      {activeExercise.datasetSummary.columns.map((c, i) => (
                        <th key={i} className="px-3 py-2 font-semibold">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {activeExercise.datasetSummary.rows.map((r, ri) => (
                      <tr key={ri} className="bg-white dark:bg-slate-900">
                        {r.map((val, ci) => (
                          <td key={ci} className="px-3 py-1.5 text-slate-700 dark:text-slate-300">
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3 space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Expected Output / Evaluation Criteria
              </div>
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                {activeExercise.expectedCharacteristics.map((c, i) => (
                  <li key={i}>• {c}</li>
                ))}
              </ul>
            </div>

            {/* CODING EXERCISE INTERFACE */}
            {activeExercise.type !== 'graph-interpretation' && (
              <div className="space-y-3">
                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                  <div className="px-3.5 py-2 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">
                      exercise_solution.py
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        onClick={handleRunOnly}
                        disabled={isRunning}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 hover:bg-slate-100 transition disabled:opacity-50 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        Run Code
                      </button>
                      <button
                        onClick={handleSubmitAndGrade}
                        disabled={isRunning}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#0B2545] hover:bg-[#133a6b] dark:bg-teal-600 dark:hover:bg-teal-500 text-white transition disabled:opacity-50 cursor-pointer"
                      >
                        {isRunning ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Send className="w-3.5 h-3.5" />
                        )}
                        Submit &amp; Grade
                      </button>
                      <button
                        onClick={() => {
                          setCode(activeExercise.starterCode);
                          setResult(null);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-700 transition cursor-pointer"
                        title="Reset to starter code"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <CodeEditor
                    value={code}
                    onChange={setCode}
                    onRunShortcut={handleRunOnly}
                    darkMode={darkMode}
                    minHeight="240px"
                    className="border-0"
                  />
                </div>

                {/* Automated Test Results */}
                {result?.testResults && (
                  <div
                    className={`rounded-xl border p-4 space-y-2.5 ${
                      result.testResults.passed
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                        : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-bold">
                      {result.testResults.passed ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                          <span className="text-emerald-900 dark:text-emerald-200">
                            All Automated Test Cases Passed!
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-rose-600" />
                          <span className="text-rose-900 dark:text-rose-200">
                            Some Test Cases Need Attention
                          </span>
                        </>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      {result.testResults.details.map((t, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-xs bg-white/80 dark:bg-slate-900/70 rounded-lg px-3 py-2 border border-slate-200/70 dark:border-slate-700"
                        >
                          {t.passed ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          )}
                          <div>
                            <span className="font-bold text-slate-900 dark:text-slate-100">
                              {t.name}:{' '}
                            </span>
                            <span className="text-slate-700 dark:text-slate-300">{t.message}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Console & Figures */}
                {result && (
                  <div className="space-y-3">
                    {result.stdout && (
                      <div className="rounded-lg bg-slate-900 text-slate-100 p-3 font-mono text-xs overflow-x-auto">
                        <div className="text-[10.5px] uppercase text-slate-400 mb-1 flex items-center gap-1">
                          <Terminal className="w-3 h-3" /> Console Output
                        </div>
                        <pre className="whitespace-pre-wrap">{result.stdout}</pre>
                      </div>
                    )}
                    {result.error && (
                      <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-3 font-mono text-xs text-rose-900 dark:text-rose-200 overflow-x-auto">
                        <div className="font-bold mb-1 flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5" /> Error Traceback
                        </div>
                        <pre className="whitespace-pre-wrap">{result.error}</pre>
                      </div>
                    )}
                    {result.figures.map((fig) => (
                      <div
                        key={fig.id}
                        className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white p-3 flex justify-center"
                      >
                        <img
                          src={fig.dataUrl}
                          alt={fig.title || 'Exercise Output Plot'}
                          className="max-w-full h-auto"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* GRAPH INTERPRETATION INTERFACE */}
            {activeExercise.type === 'graph-interpretation' &&
              activeExercise.interpretationConfig && (
                <div className="space-y-4">
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        Step 1: Generate the Pharmaceutical Graph via Pyodide
                      </span>
                      <button
                        onClick={handleRenderInterpChart}
                        disabled={chartLoading}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#0B2545] hover:bg-[#133a6b] dark:bg-teal-600 text-white transition cursor-pointer"
                      >
                        {chartLoading ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-current" />
                        )}
                        {chartResult ? 'Re-render Graph' : 'Generate Graph to Inspect'}
                      </button>
                    </div>

                    {chartResult && chartResult.figures.length > 0 ? (
                      <div className="bg-white rounded-lg p-2 flex justify-center border border-slate-200">
                        <img
                          src={chartResult.figures[0].dataUrl}
                          alt="Graph for Scientific Interpretation"
                          className="max-w-full h-auto"
                        />
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Click &ldquo;Generate Graph to Inspect&rdquo; to plot the real dataset in
                        Matplotlib before selecting your interpretation below.
                      </p>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {activeExercise.interpretationConfig.question}
                    </div>
                    <div className="space-y-2">
                      {activeExercise.interpretationConfig.options.map((opt, idx) => {
                        const isPicked = selectedOption === idx;
                        const isCorrectOpt =
                          idx === activeExercise.interpretationConfig!.correctIndex;
                        let style =
                          'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400';
                        if (interpSubmitted) {
                          if (isCorrectOpt) {
                            style =
                              'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                          } else if (isPicked) {
                            style =
                              'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                          }
                        } else if (isPicked) {
                          style =
                            'border-[#0B2545] dark:border-teal-500 bg-teal-50/50 dark:bg-teal-950/30';
                        }

                        return (
                          <button
                            key={idx}
                            onClick={() => !interpSubmitted && setSelectedOption(idx)}
                            className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition cursor-pointer ${style}`}
                          >
                            <span className="font-bold mr-2">
                              {String.fromCharCode(65 + idx)}.
                            </span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {!interpSubmitted && (
                      <button
                        onClick={handleSubmitInterpretation}
                        disabled={selectedOption === null}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2545] hover:bg-[#133a6b] dark:bg-teal-600 text-white text-xs font-bold disabled:opacity-40 transition cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Submit Interpretation
                      </button>
                    )}
                  </div>
                </div>
              )}

            {/* Progressive Hints & Gated Solution Bar */}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() =>
                    setHintsShown((h) => Math.min(h + 1, activeExercise.hints.length))
                  }
                  disabled={hintsShown >= activeExercise.hints.length}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800 disabled:opacity-50 transition cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  {hintsShown === 0
                    ? `Show Hint (0/${activeExercise.hints.length})`
                    : hintsShown < activeExercise.hints.length
                    ? `Next Hint (${hintsShown}/${activeExercise.hints.length})`
                    : 'All Hints Shown'}
                </button>

                {canViewSolution ? (
                  <button
                    onClick={() => setShowSolution((s) => !s)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200 dark:bg-teal-950/40 dark:text-teal-300 dark:border-teal-800 transition cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {showSolution ? 'Hide Solution Explanation' : 'View Solution & Explanation'}
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <Lock className="w-3.5 h-3.5" />
                    Submit your attempt to unlock the model solution
                  </span>
                )}
              </div>

              {hintsShown > 0 && (
                <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-3.5 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    Hints
                  </div>
                  {activeExercise.hints.slice(0, hintsShown).map((h, i) => (
                    <p key={i} className="text-xs text-amber-950 dark:text-amber-200">
                      <strong>Hint {i + 1}:</strong> {h}
                    </p>
                  ))}
                </div>
              )}

              {canViewSolution && showSolution && (
                <div className="rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800 p-4 space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                    Solution Explanation
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                    {activeExercise.solutionExplanation}
                  </p>
                  {activeExercise.solutionCode && (
                    <pre className="p-3 rounded-lg bg-slate-900 text-teal-300 font-mono text-xs overflow-x-auto">
                      {activeExercise.solutionCode}
                    </pre>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
