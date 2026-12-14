import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Code2,
  CheckCircle2,
  FlaskConical,
  ClipboardCheck,
  Terminal,
  Clock,
  Sparkles,
  Bookmark,
} from 'lucide-react';
import { ALL_LESSONS, CHAPTERS } from '../data/lessons';
import { PRACTICE_EXERCISES } from '../data/exercises';
import { MCQ_QUESTIONS } from '../data/mcqs';
import type { NavSection, StudentProgress } from '../types';

interface DashboardViewProps {
  progress: StudentProgress;
  onNavigate: (section: NavSection) => void;
  onOpenLesson: (lessonId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  onNavigate,
  onOpenLesson,
}) => {
  const totalLessons = ALL_LESSONS.length;
  const completedLessonsCount = progress.completedLessonIds.length;
  const lessonsPct = totalLessons > 0 ? Math.round((completedLessonsCount / totalLessons) * 100) : 0;

  const totalExercises = PRACTICE_EXERCISES.length;
  const attemptedExercises = Object.values(progress.exerciseProgress).filter((e) => e.attempted).length;
  const passedExercises = Object.values(progress.exerciseProgress).filter((e) => e.passed).length;

  const latestMcq = progress.mcqHistory[0];
  const mcqBestPct =
    progress.mcqHistory.length > 0
      ? Math.max(...progress.mcqHistory.map((m) => m.percentage))
      : null;

  // Overall Unit V weighted completion (60% lessons + 25% exercises + 15% MCQ mastery)
  const exerciseRatio = totalExercises > 0 ? passedExercises / totalExercises : 0;
  const mcqRatio =
    MCQ_QUESTIONS.length > 0 ? progress.mcqAnsweredCorrectIds.length / MCQ_QUESTIONS.length : 0;
  const unitVCompletionPct = Math.round(
    (completedLessonsCount / Math.max(1, totalLessons)) * 60 +
      exerciseRatio * 25 +
      mcqRatio * 15
  );

  // Determine Continue Learning target
  const nextIncompleteLesson =
    ALL_LESSONS.find((l) => l.id === progress.lastAccessedLessonId) ||
    ALL_LESSONS.find((l) => !progress.completedLessonIds.includes(l.id)) ||
    ALL_LESSONS[0];

  const recentLessons = progress.recentLessonIds
    .map((id) => ALL_LESSONS.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  // SVG progress circle math
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (unitVCompletionPct / 100) * circumference;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Academic Welcome Hero */}
      <div className="rounded-2xl bg-gradient-to-br from-[#0B2545] via-[#10325c] to-[#0d4f63] text-white p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-medium text-teal-200">
              <Sparkles className="w-3.5 h-3.5" />
              Unit V • Python Data Visualization & Pharmaceutical Data Science
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome to PharmaPy Lab
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Study Matplotlib concepts, execute real Python &amp; NumPy code directly in your
              browser using WebAssembly, analyze pharmaceutical datasets, and prepare for university
              examinations—with zero local installation required.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onOpenLesson(nextIncompleteLesson.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition shadow-sm cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Continue Learning
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('playground')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-teal-300" />
                Open Python Playground
              </button>
            </div>
          </div>

          {/* Visual Unit V Progress Ring */}
          <div className="flex items-center gap-5 bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-5 shrink-0">
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg className="w-28 h-28 -rotate-90" viewBox="0 0 104 104">
                <circle
                  cx="52"
                  cy="52"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="9"
                />
                <circle
                  cx="52"
                  cy="52"
                  r={radius}
                  fill="none"
                  stroke="#2dd4bf"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold">{unitVCompletionPct}%</span>
                <span className="text-[10px] uppercase tracking-wider text-teal-200 font-semibold">
                  Unit V
                </span>
              </div>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="font-bold text-sm text-white">Overall Mastery</div>
              <div className="text-slate-200">
                Lessons: <strong className="text-teal-300">{completedLessonsCount}/{totalLessons}</strong>
              </div>
              <div className="text-slate-200">
                Labs Solved: <strong className="text-teal-300">{passedExercises}/{totalExercises}</strong>
              </div>
              <div className="text-slate-200">
                MCQs Mastered:{' '}
                <strong className="text-teal-300">
                  {progress.mcqAnsweredCorrectIds.length}/{MCQ_QUESTIONS.length}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Academic Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Lessons Completed
            </span>
            <BookOpen className="w-4 h-4 text-teal-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              {completedLessonsCount} / {totalLessons}
            </span>
            <span className="text-xs font-semibold text-teal-600 dark:text-teal-400">
              ({lessonsPct}%)
            </span>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-teal-600 rounded-full transition-all duration-500"
              style={{ width: `${lessonsPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Coding Exercises
            </span>
            <Code2 className="w-4 h-4 text-[#0B2545] dark:text-teal-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              {attemptedExercises}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              attempted ({passedExercises} passed)
            </span>
          </div>
          <button
            onClick={() => onNavigate('exercises')}
            className="mt-3 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Practice coding challenges <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              MCQ Performance
            </span>
            <ClipboardCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              {mcqBestPct !== null ? `${mcqBestPct}%` : '—'}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {latestMcq ? `Latest: ${latestMcq.score}/${latestMcq.total}` : 'Not attempted yet'}
            </span>
          </div>
          <button
            onClick={() => onNavigate('mcq')}
            className="mt-3 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Start MCQ assessment <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Saved Bookmarks
            </span>
            <Bookmark className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              {progress.bookmarkedLessonIds.length}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              pinned for exam revision
            </span>
          </div>
          <button
            onClick={() => onNavigate('revision')}
            className="mt-3 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Open Quick Revision Sheet <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chapter Syllabus Roadmap */}
        <div className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Unit V Learning Modules Roadmap
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Follow Chapters 1–7 sequentially to master Matplotlib &amp; Pharmaceutical Data Visualization.
              </p>
            </div>
            <button
              onClick={() => onNavigate('modules')}
              className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
            >
              View All Modules
            </button>
          </div>

          <div className="space-y-2.5">
            {CHAPTERS.map((chapter) => {
              const chCompleted = chapter.lessons.filter((l) =>
                progress.completedLessonIds.includes(l.id)
              ).length;
              const chPct = Math.round((chCompleted / chapter.lessons.length) * 100);
              const firstLesson = chapter.lessons[0];

              return (
                <button
                  key={chapter.id}
                  onClick={() => onOpenLesson(firstLesson.id)}
                  className="w-full text-left p-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-600 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-teal-50/30 dark:hover:bg-teal-950/20 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                        chPct === 100
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-[#0B2545] text-white dark:bg-slate-700'
                      }`}
                    >
                      {chPct === 100 ? <CheckCircle2 className="w-4 h-4" /> : `Ch ${chapter.number}`}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        Chapter {chapter.number}: {chapter.title}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {chapter.summary}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 sm:w-36 justify-end">
                    <div className="flex-1 sm:w-20 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div
                        className="h-full bg-teal-600 rounded-full"
                        style={{ width: `${chPct}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-300 w-10 text-right">
                      {chCompleted}/{chapter.lessons.length}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Sidebar: Recent Lessons & Quick Practical Labs */}
        <div className="lg:col-span-4 space-y-5">
          {/* Recently Accessed Lessons */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-600" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Recently Accessed Lessons
              </h3>
            </div>

            {recentLessons.length === 0 ? (
              <div className="text-xs text-slate-500 dark:text-slate-400 py-3 space-y-2">
                <p>You haven&apos;t opened a lesson yet. Start with Chapter 1!</p>
                <button
                  onClick={() => onOpenLesson('ch1-l1')}
                  className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-400 font-semibold hover:underline cursor-pointer"
                >
                  Open Ch 1: Introduction to Matplotlib <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {recentLessons.map((lesson) => {
                  const done = progress.completedLessonIds.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => onOpenLesson(lesson.id)}
                      className="w-full text-left p-2.5 rounded-lg border border-slate-200/80 dark:border-slate-800 hover:border-teal-400 bg-slate-50/70 dark:bg-slate-800/40 transition flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                          Chapter {lesson.chapterNumber}
                        </div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {lesson.title}
                        </div>
                      </div>
                      {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Pharmaceutical Case Studies Quick Access */}
          <div className="rounded-xl border border-teal-200 dark:border-teal-900 bg-teal-50/40 dark:bg-teal-950/20 p-5 space-y-3">
            <div className="flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-teal-700 dark:text-teal-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Pharmaceutical Case Studies
              </h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Run interactive browser experiments on synthetic pharmacokinetic, pharmacovigilance,
              and dissolution datasets.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <li>• Exp 1: Oral vs. IV Concentration-Time &amp; Cmax/Tmax</li>
              <li>• Exp 2: Normalized ADR Rate per 1,000 Exposed</li>
              <li>• Exp 3: Dissolution Profiles &amp; 80% Reference Line</li>
            </ul>
            <button
              onClick={() => onNavigate('case-studies')}
              className="w-full mt-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-[#0B2545] hover:bg-[#133a6b] dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs font-semibold transition cursor-pointer"
            >
              Launch Case Studies &amp; Datasets
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
