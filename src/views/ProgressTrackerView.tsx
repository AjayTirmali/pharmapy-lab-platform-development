import React, { useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Bookmark,
  Trash2,
  Download,
  Award,
  AlertTriangle,
  ArrowRight,
  Database,
} from 'lucide-react';
import { ALL_LESSONS, CHAPTERS } from '../data/lessons';
import { PRACTICE_EXERCISES } from '../data/exercises';
import { MCQ_QUESTIONS } from '../data/mcqs';
import type { StudentProgress } from '../types';

interface ProgressTrackerViewProps {
  progress: StudentProgress;
  onOpenLesson: (lessonId: string) => void;
  onResetProgress: () => void;
}

export const ProgressTrackerView: React.FC<ProgressTrackerViewProps> = ({
  progress,
  onOpenLesson,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const bookmarkedLessons = progress.bookmarkedLessonIds
    .map((id) => ALL_LESSONS.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pharmapy_progress_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
            <BarChart3 className="w-4 h-4" />
            Unit V Learning Analytics
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
            Progress Tracker
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Monitor completed lessons, coding lab submissions, MCQ history, and saved exam bookmarks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export JSON
          </button>

          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-100 transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Reset Progress
            </button>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-xs">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span className="font-semibold text-rose-800 dark:text-rose-200">Confirm reset?</span>
              <button
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 rounded bg-rose-600 text-white font-bold cursor-pointer"
              >
                Yes, Reset
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="px-2 py-1 rounded bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Chapter Progress Breakdown */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          Chapter-by-Chapter Lesson Completion
        </h2>
        <div className="space-y-3">
          {CHAPTERS.map((ch) => {
            const doneCount = ch.lessons.filter((l) =>
              progress.completedLessonIds.includes(l.id)
            ).length;
            const pct = Math.round((doneCount / ch.lessons.length) * 100);
            return (
              <div
                key={ch.id}
                className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-bold text-slate-900 dark:text-slate-100">
                    Chapter {ch.number}: {ch.title}
                  </span>
                  <span className="text-xs font-mono font-semibold text-teal-700 dark:text-teal-400">
                    {doneCount}/{ch.lessons.length} lessons ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full bg-teal-600 rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {ch.lessons.map((lesson) => {
                    const done = progress.completedLessonIds.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => onOpenLesson(lesson.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs border transition cursor-pointer ${
                          done
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-teal-400'
                        }`}
                      >
                        {done && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                        {lesson.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Practice Exercises Mastery */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Practice Exercises Mastery
          </h2>
          {(['Beginner', 'Intermediate', 'Advanced'] as const).map((tier) => {
            const tierExercises = PRACTICE_EXERCISES.filter((e) => e.difficulty === tier);
            const passed = tierExercises.filter(
              (e) => progress.exerciseProgress[e.id]?.passed
            ).length;
            const attempted = tierExercises.filter(
              (e) => progress.exerciseProgress[e.id]?.attempted
            ).length;
            const pct = Math.round((passed / Math.max(1, tierExercises.length)) * 100);
            return (
              <div key={tier} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">{tier}</span>
                  <span className="font-mono text-slate-500">
                    {passed}/{tierExercises.length} passed • {attempted} attempted
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-[#0B2545] dark:bg-teal-500 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bookmarks */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-amber-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Bookmarked Revision Topics
            </h2>
          </div>
          {bookmarkedLessons.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              No lessons bookmarked yet. Click the Bookmark icon inside any lesson to pin it here
              for fast pre-exam revision.
            </p>
          ) : (
            <div className="space-y-2">
              {bookmarkedLessons.map((lesson) => (
                <button
                  key={lesson.id}
                  onClick={() => onOpenLesson(lesson.id)}
                  className="w-full text-left p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-teal-400 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between gap-2 text-xs cursor-pointer"
                >
                  <div>
                    <div className="text-[10.5px] font-bold text-teal-700 dark:text-teal-400">
                      Chapter {lesson.chapterNumber}
                    </div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      {lesson.title}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* MCQ Session History */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-teal-600" />
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              MCQ Assessment History
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Unique MCQs Mastered: {progress.mcqAnsweredCorrectIds.length} / {MCQ_QUESTIONS.length}
          </span>
        </div>

        {progress.mcqHistory.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Complete a full MCQ Assessment session to view your historical scores here.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2 font-semibold">Date &amp; Time</th>
                  <th className="px-3 py-2 font-semibold">Scope</th>
                  <th className="px-3 py-2 font-semibold">Score</th>
                  <th className="px-3 py-2 font-semibold">Accuracy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {progress.mcqHistory.map((run) => (
                  <tr key={run.id} className="bg-white dark:bg-slate-900">
                    <td className="px-3 py-2 font-mono text-slate-600 dark:text-slate-400">
                      {new Date(run.timestamp).toLocaleString()}
                    </td>
                    <td className="px-3 py-2 font-semibold text-slate-800 dark:text-slate-200">
                      {run.scope}
                    </td>
                    <td className="px-3 py-2 font-mono">
                      {run.score} / {run.total}
                    </td>
                    <td className="px-3 py-2">
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold ${
                          run.percentage >= 75
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {run.percentage}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Security / Architecture Transparency Card */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4 flex items-start gap-3 text-xs text-slate-600 dark:text-slate-400">
        <Database className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
        <div>
          <strong className="text-slate-800 dark:text-slate-200">
            Local Storage Persistence &amp; LMS Readiness:
          </strong>{' '}
          Your learning progress is saved privately in your browser&apos;s local storage
          (schema v{progress.schemaVersion}). Because browser-side records can be edited locally,
          future university certification deployments should pair this frontend with server-side
          student authentication and backend grading verification.
        </div>
      </div>
    </div>
  );
};
