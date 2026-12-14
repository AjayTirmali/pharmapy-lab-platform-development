import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Clock,
  FlaskConical,
  GraduationCap,
  BookOpen,
  Lightbulb,
  Menu,
  X,
} from 'lucide-react';
import { ALL_LESSONS, CHAPTERS } from '../data/lessons';
import { InlinePythonRunner } from '../components/InlinePythonRunner';
import { AnatomyDiagram } from '../components/AnatomyDiagram';
import { PlotCustomizerWidget } from '../components/PlotCustomizerWidget';
import { ClaimEvaluatorWidget } from '../components/ClaimEvaluatorWidget';
import { ExamQaWidget } from '../components/ExamQaWidget';
import type { StudentProgress } from '../types';

interface LearningModulesViewProps {
  activeLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  progress: StudentProgress;
  onToggleComplete: (lessonId: string) => void;
  onToggleBookmark: (lessonId: string) => void;
  onMarkAccessed: (lessonId: string) => void;
  onOpenInPlayground: (code: string, title: string) => void;
  darkMode: boolean;
}

export const LearningModulesView: React.FC<LearningModulesViewProps> = ({
  activeLessonId,
  onSelectLesson,
  progress,
  onToggleComplete,
  onToggleBookmark,
  onMarkAccessed,
  onOpenInPlayground,
  darkMode,
}) => {
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const currentIdx = Math.max(
    0,
    ALL_LESSONS.findIndex((l) => l.id === activeLessonId)
  );
  const lesson = ALL_LESSONS[currentIdx] || ALL_LESSONS[0];
  const prevLesson = currentIdx > 0 ? ALL_LESSONS[currentIdx - 1] : null;
  const nextLesson = currentIdx < ALL_LESSONS.length - 1 ? ALL_LESSONS[currentIdx + 1] : null;

  const isCompleted = progress.completedLessonIds.includes(lesson.id);
  const isBookmarked = progress.bookmarkedLessonIds.includes(lesson.id);

  useEffect(() => {
    onMarkAccessed(lesson.id);
  }, [lesson.id, onMarkAccessed]);

  const handleLessonClick = (id: string) => {
    onSelectLesson(id);
    setMobileTocOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Mobile Chapter Switcher Button */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setMobileTocOpen((s) => !s)}
          className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-100"
        >
          <span className="flex items-center gap-2 truncate">
            <Menu className="w-4 h-4 text-teal-600 shrink-0" />
            Ch {lesson.chapterNumber}: {lesson.title}
          </span>
          {mobileTocOpen ? <X className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chapter Tree Sidebar */}
        <aside
          className={`${
            mobileTocOpen ? 'block' : 'hidden'
          } lg:block lg:col-span-3 lg:sticky lg:top-20 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 max-h-[calc(100vh-6.5rem)] overflow-y-auto space-y-4`}
        >
          <div className="flex items-center justify-between px-1 pb-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Unit V Curriculum
            </span>
            <span className="text-xs font-mono font-semibold text-teal-700 dark:text-teal-400">
              {progress.completedLessonIds.length}/{ALL_LESSONS.length}
            </span>
          </div>

          <nav className="space-y-4" aria-label="Unit V Chapters">
            {CHAPTERS.map((chapter) => (
              <div key={chapter.id} className="space-y-1">
                <div className="px-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0B2545] dark:text-teal-300">
                  Ch {chapter.number}: {chapter.title}
                </div>
                <div className="space-y-0.5">
                  {chapter.lessons.map((item) => {
                    const active = item.id === lesson.id;
                    const done = progress.completedLessonIds.includes(item.id);
                    const pinned = progress.bookmarkedLessonIds.includes(item.id);

                    return (
                      <button
                        key={item.id}
                        onClick={() => handleLessonClick(item.id)}
                        className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition flex items-start gap-2 cursor-pointer ${
                          active
                            ? 'bg-[#0B2545] text-white dark:bg-teal-600 font-semibold shadow-2xs'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="mt-0.5 shrink-0">
                          {done ? (
                            <CheckCircle2
                              className={`w-3.5 h-3.5 ${
                                active ? 'text-teal-300 dark:text-white' : 'text-emerald-600'
                              }`}
                            />
                          ) : (
                            <Circle
                              className={`w-3.5 h-3.5 ${
                                active ? 'text-white/60' : 'text-slate-300 dark:text-slate-600'
                              }`}
                            />
                          )}
                        </span>
                        <span className="flex-1 leading-snug">{item.title}</span>
                        {pinned && (
                          <Bookmark
                            className={`w-3 h-3 shrink-0 mt-0.5 fill-current ${
                              active ? 'text-amber-300' : 'text-amber-500'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Lesson Article */}
        <article className="lg:col-span-9 space-y-6">
          {/* Lesson Header Card */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-[#0B2545] text-white dark:bg-teal-950 dark:text-teal-300 dark:border dark:border-teal-800">
                  Chapter {lesson.chapterNumber}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5" />~{lesson.estimatedMinutes} min study
                </span>
                {lesson.isAdditionalMaterial && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                    Additional Learning Material
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onToggleBookmark(lesson.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    isBookmarked
                      ? 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-700'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                  {isBookmarked ? 'Bookmarked' : 'Bookmark'}
                </button>

                <button
                  onClick={() => onToggleComplete(lesson.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    isCompleted
                      ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-emerald-500'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {isCompleted ? 'Completed' : 'Mark Complete'}
                </button>
              </div>
            </div>

            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
                {lesson.title}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{lesson.subtitle}</p>
            </div>

            {/* Formal Definition Callout */}
            {lesson.definition && (
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border-l-4 border-[#0B2545] dark:border-teal-500 p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#0B2545] dark:text-teal-400 mb-1">
                  Academic Definition
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {lesson.definition}
                </p>
              </div>
            )}

            {/* Simple English Explanation */}
            <div className="space-y-2.5">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-teal-600" />
                Clear Explanation
              </h2>
              {lesson.simpleExplanation.map((para, idx) => (
                <p
                  key={idx}
                  className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Key Formula Box */}
            {lesson.keyFormula && (
              <div className="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/30 p-4 space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                  {lesson.keyFormula.title}
                </div>
                <div className="font-mono text-sm font-bold text-[#0B2545] dark:text-teal-200 bg-white/80 dark:bg-slate-900/80 px-3 py-2 rounded-lg border border-teal-200/70 dark:border-teal-900 overflow-x-auto">
                  {lesson.keyFormula.formula}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {lesson.keyFormula.notes}
                </p>
              </div>
            )}

            {/* When and Why Used */}
            {lesson.whenAndWhy && lesson.whenAndWhy.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  When &amp; Why It Is Used
                </h2>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {lesson.whenAndWhy.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-teal-600 font-bold mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Syntax & Parameters */}
            {lesson.syntax && (
              <div className="space-y-2">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Syntax Reference
                </h2>
                <pre className="p-3.5 rounded-xl bg-slate-900 text-teal-300 font-mono text-xs sm:text-[13px] overflow-x-auto leading-relaxed">
                  {lesson.syntax}
                </pre>
              </div>
            )}

            {lesson.parameters && lesson.parameters.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Parameters
                </h2>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
                      <tr>
                        <th className="px-3.5 py-2.5 font-semibold">Parameter</th>
                        <th className="px-3.5 py-2.5 font-semibold">Purpose</th>
                        <th className="px-3.5 py-2.5 font-semibold">Example</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {lesson.parameters.map((row, idx) => (
                        <tr key={idx} className="bg-white dark:bg-slate-900">
                          <td className="px-3.5 py-2.5 font-mono text-xs font-semibold text-[#0B2545] dark:text-teal-300">
                            {row.parameter}
                          </td>
                          <td className="px-3.5 py-2.5 text-slate-700 dark:text-slate-300">
                            {row.description}
                          </td>
                          <td className="px-3.5 py-2.5 font-mono text-xs text-slate-600 dark:text-slate-400">
                            {row.example}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Comparison Table (e.g., 5-Step Protocol or Common Errors) */}
            {lesson.comparisonTable && (
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#0B2545] text-white">
                    <tr>
                      {lesson.comparisonTable.headers.map((h, i) => (
                        <th key={i} className="px-3.5 py-2.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {lesson.comparisonTable.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="bg-white dark:bg-slate-900 odd:bg-slate-50/50 dark:odd:bg-slate-800/30"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-3.5 py-2.5 ${
                              cIdx === 0
                                ? 'font-semibold text-slate-900 dark:text-slate-100'
                                : 'text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Specialized Interactive Widget per Chapter */}
          {lesson.specialWidget === 'anatomy-diagram' && <AnatomyDiagram />}
          {lesson.specialWidget === 'plot-customizer' && <PlotCustomizerWidget />}
          {lesson.specialWidget === 'claim-evaluator' && <ClaimEvaluatorWidget />}
          {lesson.specialWidget === 'exam-qa' && <ExamQaWidget />}

          {/* Interactive Runnable Python Examples */}
          {lesson.codeExamples.length > 0 && (
            <div className="space-y-4">
              {lesson.codeExamples.map((example) => (
                <InlinePythonRunner
                  key={example.id}
                  example={example}
                  darkMode={darkMode}
                  onOpenInPlayground={onOpenInPlayground}
                />
              ))}
            </div>
          )}

          {/* Pharmaceutical Application & Exam Points Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lesson.pharmaceuticalApplication && (
              <div className="rounded-xl border border-teal-200 dark:border-teal-900 bg-teal-50/50 dark:bg-teal-950/20 p-5 space-y-2">
                <div className="flex items-center gap-2 text-teal-800 dark:text-teal-300 font-bold text-xs uppercase tracking-wider">
                  <FlaskConical className="w-4 h-4" />
                  Pharmaceutical Application
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {lesson.pharmaceuticalApplication}
                </p>
              </div>
            )}

            <div
              className={`rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/60 dark:bg-amber-950/20 p-5 space-y-2 ${
                !lesson.pharmaceuticalApplication ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold text-xs uppercase tracking-wider">
                <GraduationCap className="w-4 h-4" />
                Important Examination Points
              </div>
              <ul className="space-y-1.5 text-sm text-slate-800 dark:text-slate-200">
                {lesson.examPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-600 dark:text-amber-400 font-bold">✓</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Previous / Next Navigation Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 pb-6">
            {prevLesson ? (
              <button
                onClick={() => handleLessonClick(prevLesson.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Previous</div>
                  <div className="truncate max-w-[200px] sm:max-w-xs">{prevLesson.title}</div>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextLesson ? (
              <button
                onClick={() => handleLessonClick(nextLesson.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#133a6b] dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-wider text-teal-200">Next Lesson</div>
                  <div className="truncate max-w-[200px] sm:max-w-xs">{nextLesson.title}</div>
                </div>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40">
                End of Unit V Syllabus — Ready for MCQ Assessment!
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  );
};
