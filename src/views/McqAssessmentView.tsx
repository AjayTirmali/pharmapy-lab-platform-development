import React, { useMemo, useState } from 'react';
import {
  ClipboardCheck,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Award,
  BookOpen,
} from 'lucide-react';
import { MCQ_QUESTIONS } from '../data/mcqs';
import type { McqAttemptRecord } from '../types';

interface McqAssessmentViewProps {
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onRecordSession: (record: Omit<McqAttemptRecord, 'id' | 'timestamp'>) => void;
}

export const McqAssessmentView: React.FC<McqAssessmentViewProps> = ({
  onRecordAnswer,
  onRecordSession,
}) => {
  const [chapterScope, setChapterScope] = useState<number | 'all'>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [answersMap, setAnswersMap] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => {
    if (chapterScope === 'all') return MCQ_QUESTIONS;
    return MCQ_QUESTIONS.filter((q) => q.chapterNumber === chapterScope);
  }, [chapterScope]);

  const currentQuestion = questions[currentIdx];

  const resetQuiz = (newScope: number | 'all' = chapterScope) => {
    setChapterScope(newScope);
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsConfirmed(false);
    setAnswersMap({});
    setFinished(false);
  };

  const handleConfirmAnswer = () => {
    if (selectedOption === null || !currentQuestion) return;
    setIsConfirmed(true);
    setAnswersMap((prev) => ({ ...prev, [currentQuestion.id]: selectedOption }));
    onRecordAnswer(currentQuestion.id, selectedOption === currentQuestion.correctIndex);
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
      setIsConfirmed(false);
    } else {
      const total = questions.length;
      const score = questions.reduce(
        (acc, q) => (answersMap[q.id] === q.correctIndex ? acc + 1 : acc),
        0
      );
      const percentage = Math.round((score / Math.max(1, total)) * 100);
      onRecordSession({
        scope: chapterScope === 'all' ? 'All Unit V Chapters' : `Chapter ${chapterScope}`,
        score,
        total,
        percentage,
      });
      setFinished(true);
    }
  };

  const currentScore = questions.reduce(
    (acc, q) => (answersMap[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header & Chapter Scope Selector */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              <ClipboardCheck className="w-4 h-4" />
              Unit V Self-Assessment Exam
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
              MCQ Assessment
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Answer one question at a time with immediate academic explanations and chapter-level
              performance diagnostics.
            </p>
          </div>
          <div className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-mono">
            Score: {currentScore} / {questions.length}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => resetQuiz('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              chapterScope === 'all'
                ? 'bg-[#0B2545] text-white border-[#0B2545] dark:bg-teal-600 dark:border-teal-600'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            All Chapters ({MCQ_QUESTIONS.length})
          </button>
          {[1, 2, 3, 4, 5, 6].map((ch) => {
            const count = MCQ_QUESTIONS.filter((q) => q.chapterNumber === ch).length;
            return (
              <button
                key={ch}
                onClick={() => resetQuiz(ch)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  chapterScope === ch
                    ? 'bg-[#0B2545] text-white border-[#0B2545] dark:bg-teal-600 dark:border-teal-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                Ch {ch} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* ACTIVE QUESTION CARD */}
      {!finished && currentQuestion && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-2xs space-y-5">
          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                Question {currentIdx + 1} of {questions.length}
              </span>
              <span className="text-teal-700 dark:text-teal-400 font-semibold">
                Ch {currentQuestion.chapterNumber}: {currentQuestion.chapterTitle} •{' '}
                {currentQuestion.difficulty}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-teal-600 rounded-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Stem */}
          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 leading-snug">
              {currentQuestion.question}
            </h2>
            {currentQuestion.codeSnippet && (
              <pre className="p-3.5 rounded-xl bg-slate-900 text-teal-300 font-mono text-xs sm:text-sm overflow-x-auto">
                {currentQuestion.codeSnippet}
              </pre>
            )}
          </div>

          {/* 4 Options */}
          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isPicked = selectedOption === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let btnClass =
                'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400 text-slate-800 dark:text-slate-200';
              if (isConfirmed) {
                if (isCorrectOption) {
                  btnClass =
                    'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-200';
                } else if (isPicked) {
                  btnClass =
                    'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-200';
                } else {
                  btnClass =
                    'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-500';
                }
              } else if (isPicked) {
                btnClass =
                  'border-[#0B2545] dark:border-teal-500 bg-teal-50/50 dark:bg-teal-950/30 text-slate-900 dark:text-white ring-1 ring-[#0B2545] dark:ring-teal-500';
              }

              return (
                <button
                  key={idx}
                  onClick={() => !isConfirmed && setSelectedOption(idx)}
                  disabled={isConfirmed}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition flex items-start justify-between gap-3 cursor-pointer disabled:cursor-default ${btnClass}`}
                >
                  <div className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="leading-relaxed">{opt}</span>
                  </div>
                  {isConfirmed && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {isConfirmed && isPicked && !isCorrectOption && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Academic Explanation after answer submission */}
          {isConfirmed && (
            <div
              className={`rounded-xl p-4 border text-xs sm:text-sm space-y-1.5 ${
                selectedOption === currentQuestion.correctIndex
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                  : 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-950 dark:text-amber-200'
              }`}
            >
              <div className="font-bold flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                {selectedOption === currentQuestion.correctIndex
                  ? 'Correct Answer!'
                  : `Correct Answer: Option ${String.fromCharCode(
                      65 + currentQuestion.correctIndex
                    )}`}
              </div>
              <p className="leading-relaxed">{currentQuestion.explanation}</p>
            </div>
          )}

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => resetQuiz(chapterScope)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restart Quiz
            </button>

            {!isConfirmed ? (
              <button
                onClick={handleConfirmAnswer}
                disabled={selectedOption === null}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#133a6b] dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm font-bold disabled:opacity-40 transition cursor-pointer"
              >
                Check Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold transition cursor-pointer"
              >
                {currentIdx + 1 < questions.length ? 'Next Question' : 'View Final Performance'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* FINAL PERFORMANCE SUMMARY */}
      {finished && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-teal-600 flex items-center justify-center mx-auto">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Assessment Complete!
            </h2>
            <div className="text-4xl font-extrabold text-[#0B2545] dark:text-teal-400">
              {Math.round((currentScore / Math.max(1, questions.length)) * 100)}%
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              You answered <strong>{currentScore}</strong> out of{' '}
              <strong>{questions.length}</strong> questions correctly (
              {chapterScope === 'all' ? 'All Unit V Chapters' : `Chapter ${chapterScope}`}).
            </p>
            <div className="pt-2">
              <button
                onClick={() => resetQuiz(chapterScope)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#133a6b] dark:bg-teal-600 text-white text-sm font-bold transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Assessment
              </button>
            </div>
          </div>

          {/* Question-by-Question Review */}
          <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Detailed Question Review
            </h3>
            {questions.map((q, idx) => {
              const userChoice = answersMap[q.id];
              const correct = userChoice === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
                    correct
                      ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900'
                      : 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 font-bold text-slate-900 dark:text-slate-100">
                    <span>
                      Q{idx + 1}. {q.question}
                    </span>
                    {correct ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    )}
                  </div>
                  {!correct && (
                    <div className="text-rose-800 dark:text-rose-300">
                      Your choice:{' '}
                      {userChoice !== undefined ? q.options[userChoice] : 'Not answered'}
                    </div>
                  )}
                  <div className="text-emerald-800 dark:text-emerald-300 font-semibold">
                    Correct Answer: {q.options[q.correctIndex]}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">{q.explanation}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
