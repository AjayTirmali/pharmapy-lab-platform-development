import { useCallback, useEffect, useState } from 'react';
import type { McqAttemptRecord, NavSection, StudentProgress } from '../types';

const STORAGE_KEY = 'pharmapy_lab_progress_v1';

const DEFAULT_PROGRESS: StudentProgress = {
  schemaVersion: 1,
  completedLessonIds: [],
  bookmarkedLessonIds: [],
  recentLessonIds: [],
  lastAccessedLessonId: 'ch1-l1',
  lastAccessedSection: 'dashboard',
  exerciseProgress: {},
  mcqHistory: [],
  mcqAnsweredCorrectIds: [],
  mcqAnsweredIds: [],
};

/**
 * Storage adapter interface kept decoupled so a future REST/database student
 * login backend can replace localStorage with minimal changes.
 */
function loadStoredProgress(): StudentProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      bookmarkedLessonIds: Array.isArray(parsed.bookmarkedLessonIds) ? parsed.bookmarkedLessonIds : [],
      recentLessonIds: Array.isArray(parsed.recentLessonIds) ? parsed.recentLessonIds : [],
      exerciseProgress:
        parsed.exerciseProgress && typeof parsed.exerciseProgress === 'object'
          ? parsed.exerciseProgress
          : {},
      mcqHistory: Array.isArray(parsed.mcqHistory) ? parsed.mcqHistory : [],
      mcqAnsweredCorrectIds: Array.isArray(parsed.mcqAnsweredCorrectIds)
        ? parsed.mcqAnsweredCorrectIds
        : [],
      mcqAnsweredIds: Array.isArray(parsed.mcqAnsweredIds) ? parsed.mcqAnsweredIds : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<StudentProgress>(() => loadStoredProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [progress]);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      };
    });
  }, []);

  const markLessonAccessed = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const filtered = prev.recentLessonIds.filter((id) => id !== lessonId);
      return {
        ...prev,
        lastAccessedLessonId: lessonId,
        recentLessonIds: [lessonId, ...filtered].slice(0, 6),
      };
    });
  }, []);

  const toggleBookmark = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedLessonIds.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessonIds: exists
          ? prev.bookmarkedLessonIds.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessonIds, lessonId],
      };
    });
  }, []);

  const setLastSection = useCallback((section: NavSection) => {
    setProgress((prev) =>
      prev.lastAccessedSection === section ? prev : { ...prev, lastAccessedSection: section }
    );
  }, []);

  const recordExerciseAttempt = useCallback((exerciseId: string, passed: boolean) => {
    setProgress((prev) => {
      const existing = prev.exerciseProgress[exerciseId];
      return {
        ...prev,
        exerciseProgress: {
          ...prev.exerciseProgress,
          [exerciseId]: {
            attempted: true,
            passed: existing?.passed || passed,
            attemptsCount: (existing?.attemptsCount || 0) + 1,
            lastUpdated: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const recordMcqAnswer = useCallback((questionId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const answered = prev.mcqAnsweredIds.includes(questionId)
        ? prev.mcqAnsweredIds
        : [...prev.mcqAnsweredIds, questionId];
      let correct = prev.mcqAnsweredCorrectIds;
      if (isCorrect && !correct.includes(questionId)) {
        correct = [...correct, questionId];
      }
      return {
        ...prev,
        mcqAnsweredIds: answered,
        mcqAnsweredCorrectIds: correct,
      };
    });
  }, []);

  const recordMcqSession = useCallback((record: Omit<McqAttemptRecord, 'id' | 'timestamp'>) => {
    setProgress((prev) => ({
      ...prev,
      mcqHistory: [
        {
          ...record,
          id: `mcq-run-${Date.now()}`,
          timestamp: new Date().toISOString(),
        },
        ...prev.mcqHistory,
      ].slice(0, 20),
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  }, []);

  return {
    progress,
    toggleLessonComplete,
    markLessonAccessed,
    toggleBookmark,
    setLastSection,
    recordExerciseAttempt,
    recordMcqAnswer,
    recordMcqSession,
    resetAllProgress,
  };
}
