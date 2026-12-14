import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Terminal,
  FlaskConical,
  Code2,
  ClipboardCheck,
  BarChart3,
  Zap,
  Search,
  Moon,
  Sun,
  Menu,
  X,
  Bookmark,
  Cpu,
  Loader2,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { pythonEngine } from './runtime/pythonEngine';
import { useProgress } from './hooks/useProgress';
import { ALL_LESSONS } from './data/lessons';
import { PHARMA_DATASETS } from './data/datasets';
import { DashboardView } from './views/DashboardView';
import { LearningModulesView } from './views/LearningModulesView';
import { PlaygroundView } from './views/PlaygroundView';
import { CaseStudiesView } from './views/CaseStudiesView';
import { PracticeExercisesView } from './views/PracticeExercisesView';
import { McqAssessmentView } from './views/McqAssessmentView';
import { ProgressTrackerView } from './views/ProgressTrackerView';
import { QuickRevisionView } from './views/QuickRevisionView';
import type { NavSection, RuntimeStatus } from './types';

interface NavItem {
  id: NavSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'modules', label: 'Learning Modules', icon: BookOpen },
  { id: 'playground', label: 'Python Playground', icon: Terminal },
  { id: 'case-studies', label: 'Pharmaceutical Case Studies', icon: FlaskConical },
  { id: 'exercises', label: 'Practice Exercises', icon: Code2 },
  { id: 'mcq', label: 'MCQ Assessment', icon: ClipboardCheck },
  { id: 'progress', label: 'Progress Tracker', icon: BarChart3 },
  { id: 'revision', label: 'Quick Revision', icon: Zap },
];

export function App() {
  const {
    progress,
    toggleLessonComplete,
    markLessonAccessed,
    toggleBookmark,
    setLastSection,
    recordExerciseAttempt,
    recordMcqAnswer,
    recordMcqSession,
    resetAllProgress,
  } = useProgress();

  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [activeLessonId, setActiveLessonId] = useState<string>(
    progress.lastAccessedLessonId || 'ch1-l1'
  );
  const [playgroundPayload, setPlaygroundPayload] = useState<{
    code?: string;
    title?: string;
    nonce: number;
  }>({ nonce: 0 });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('pharmapy_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [runtimeStatus, setRuntimeStatus] = useState<RuntimeStatus>('idle');
  const [runtimeDetail, setRuntimeDetail] = useState<string>('Python Idle (Click to Warm Up)');

  const searchRef = useRef<HTMLDivElement | null>(null);
  const bookmarkRef = useRef<HTMLDivElement | null>(null);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('pharmapy_theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage error
    }
  }, [darkMode]);

  // Subscribe to Pyodide Web Worker status
  useEffect(() => {
    const unsub = pythonEngine.subscribe((status, detail) => {
      setRuntimeStatus(status);
      setRuntimeDetail(detail);
    });
    return unsub;
  }, []);

  // Close popovers on outside click
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (bookmarkRef.current && !bookmarkRef.current.contains(e.target as Node)) {
        setBookmarksOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    setLastSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setActiveSection('modules');
    setLastSection('modules');
    setMobileMenuOpen(false);
    setBookmarksOpen(false);
    setSearchFocused(false);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInPlayground = (code: string, title: string) => {
    setPlaygroundPayload({ code, title, nonce: Date.now() });
    setActiveSection('playground');
    setLastSection('playground');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { lessons: [], datasets: [] };
    const lessons = ALL_LESSONS.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.subtitle.toLowerCase().includes(q) ||
        (l.definition && l.definition.toLowerCase().includes(q)) ||
        l.examPoints.some((p) => p.toLowerCase().includes(q))
    ).slice(0, 6);
    const datasets = PHARMA_DATASETS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
    ).slice(0, 3);
    return { lessons, datasets };
  }, [searchQuery]);

  const bookmarkedLessons = progress.bookmarkedLessonIds
    .map((id) => ALL_LESSONS.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const runtimeBadge = () => {
    if (runtimeStatus === 'ready') {
      return {
        bg: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
        icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />,
      };
    }
    if (
      runtimeStatus === 'initializing' ||
      runtimeStatus === 'loading-packages' ||
      runtimeStatus === 'running'
    ) {
      return {
        bg: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800',
        icon: <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-600" />,
      };
    }
    if (runtimeStatus === 'error') {
      return {
        bg: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
        icon: <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />,
      };
    }
    return {
      bg: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
      icon: <Cpu className="w-3.5 h-3.5 text-slate-500" />,
    };
  };

  const badge = runtimeBadge();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Academic Header */}
      <header className="no-print sticky top-0 z-30 h-15 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800 px-3 sm:px-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            onClick={() => handleNavigate('dashboard')}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0B2545] to-[#0d9488] text-white flex items-center justify-center font-extrabold text-sm shadow-xs shrink-0">
              Py
            </div>
            <div className="leading-tight hidden sm:block">
              <div className="font-extrabold text-sm sm:text-base tracking-tight text-[#0B2545] dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-300 transition">
                PharmaPy Lab
              </div>
              <div className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400">
                Python &amp; Pharmaceutical Data Science
              </div>
            </div>
          </button>
        </div>

        {/* Search Lessons Input */}
        <div ref={searchRef} className="relative flex-1 max-w-md">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Search Unit V lessons, plots, errors, datasets..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs sm:text-sm bg-slate-100/80 dark:bg-slate-800 border border-transparent focus:border-teal-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition"
            />
          </div>

          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 mt-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg overflow-hidden z-40">
              {searchResults.lessons.length === 0 && searchResults.datasets.length === 0 ? (
                <div className="p-4 text-xs text-slate-500 text-center">
                  No lessons or datasets matched &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : (
                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                  {searchResults.lessons.length > 0 && (
                    <div className="p-2">
                      <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Learning Modules
                      </div>
                      {searchResults.lessons.map((l) => (
                        <button
                          key={l.id}
                          onClick={() => handleOpenLesson(l.id)}
                          className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-teal-50 dark:hover:bg-slate-800 transition cursor-pointer"
                        >
                          <div className="text-[10.5px] font-bold text-teal-700 dark:text-teal-400">
                            Chapter {l.chapterNumber}
                          </div>
                          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            {l.title}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                  {searchResults.datasets.length > 0 && (
                    <div className="p-2">
                      <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Pharmaceutical Datasets
                      </div>
                      {searchResults.datasets.map((d) => (
                        <button
                          key={d.id}
                          onClick={() => {
                            setSearchFocused(false);
                            setSearchQuery('');
                            handleOpenInPlayground(d.pythonStarterCode, d.name);
                          }}
                          className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-teal-50 dark:hover:bg-slate-800 transition cursor-pointer"
                        >
                          <div className="text-[10.5px] font-bold text-slate-500">
                            Dataset • {d.category}
                          </div>
                          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            {d.name}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Controls: Python Status, Bookmarks, Theme Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (runtimeStatus === 'idle' || runtimeStatus === 'error') {
                pythonEngine.warmUp([]);
              }
            }}
            className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${badge.bg}`}
            title="Browser-isolated Pyodide WebAssembly engine status (click to initialize)"
          >
            {badge.icon}
            <span className="max-w-[170px] truncate">{runtimeDetail}</span>
          </button>

          {/* Bookmarks Dropdown */}
          <div ref={bookmarkRef} className="relative">
            <button
              onClick={() => setBookmarksOpen((o) => !o)}
              className="relative p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
              title="Bookmarked lessons"
              aria-label="Bookmarked lessons"
            >
              <Bookmark className="w-4 h-4" />
              {bookmarkedLessons.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-teal-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {bookmarkedLessons.length}
                </span>
              )}
            </button>

            {bookmarksOpen && (
              <div className="absolute right-0 mt-1.5 w-72 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg p-2 z-40">
                <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 dark:border-slate-800">
                  Saved Bookmarks ({bookmarkedLessons.length})
                </div>
                {bookmarkedLessons.length === 0 ? (
                  <div className="p-3 text-xs text-slate-500 text-center">
                    No bookmarks yet. Pin lessons inside Learning Modules for quick revision.
                  </div>
                ) : (
                  <div className="mt-1 space-y-1 max-h-64 overflow-y-auto">
                    {bookmarkedLessons.map((l) => (
                      <button
                        key={l.id}
                        onClick={() => handleOpenLesson(l.id)}
                        className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-teal-50 dark:hover:bg-slate-800 transition cursor-pointer"
                      >
                        <div className="text-[10px] font-bold text-teal-700 dark:text-teal-400">
                          Chapter {l.chapterNumber}
                        </div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {l.title}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            onClick={() => setDarkMode((d) => !d)}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle color theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Layout: Sidebar + Page Content */}
      <div className="flex-1 flex relative">
        {/* Mobile Backdrop */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-20 bg-slate-950/40 backdrop-blur-[1px] lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Left Main Navigation Sidebar */}
        <aside
          className={`no-print fixed lg:sticky top-15 left-0 z-20 h-[calc(100vh-3.75rem)] w-64 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between transition-transform duration-200 ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="p-3 space-y-1 overflow-y-auto">
            <div className="px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
              Platform Navigation
            </div>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#0B2545] text-white dark:bg-teal-600 shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-teal-300 dark:text-white' : 'text-slate-400'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Sidebar Bottom Runtime & Progress Card */}
          <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span className="text-slate-600 dark:text-slate-300">Unit V Lessons</span>
                <span className="font-mono text-teal-700 dark:text-teal-400">
                  {progress.completedLessonIds.length}/{ALL_LESSONS.length}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full bg-teal-600 rounded-full transition-all"
                  style={{
                    width: `${Math.round(
                      (progress.completedLessonIds.length / ALL_LESSONS.length) * 100
                    )}%`,
                  }}
                />
              </div>
              <div className="text-[10.5px] text-slate-500 dark:text-slate-400 pt-0.5">
                Zero-install Pyodide WASM runtime • Isolated per browser session
              </div>
            </div>
          </div>
        </aside>

        {/* Active View Viewport */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-7">
          {activeSection === 'dashboard' && (
            <DashboardView
              progress={progress}
              onNavigate={handleNavigate}
              onOpenLesson={handleOpenLesson}
            />
          )}

          {activeSection === 'modules' && (
            <LearningModulesView
              activeLessonId={activeLessonId}
              onSelectLesson={setActiveLessonId}
              progress={progress}
              onToggleComplete={toggleLessonComplete}
              onToggleBookmark={toggleBookmark}
              onMarkAccessed={markLessonAccessed}
              onOpenInPlayground={handleOpenInPlayground}
              darkMode={darkMode}
            />
          )}

          {activeSection === 'playground' && (
            <PlaygroundView
              key={playgroundPayload.nonce}
              initialCode={playgroundPayload.code}
              initialTitle={playgroundPayload.title}
              darkMode={darkMode}
              runtimeStatus={runtimeStatus}
              runtimeDetail={runtimeDetail}
            />
          )}

          {activeSection === 'case-studies' && (
            <CaseStudiesView
              darkMode={darkMode}
              onOpenInPlayground={handleOpenInPlayground}
            />
          )}

          {activeSection === 'exercises' && (
            <PracticeExercisesView
              progress={progress}
              onRecordAttempt={recordExerciseAttempt}
              darkMode={darkMode}
            />
          )}

          {activeSection === 'mcq' && (
            <McqAssessmentView
              onRecordAnswer={recordMcqAnswer}
              onRecordSession={recordMcqSession}
            />
          )}

          {activeSection === 'progress' && (
            <ProgressTrackerView
              progress={progress}
              onOpenLesson={handleOpenLesson}
              onResetProgress={resetAllProgress}
            />
          )}

          {activeSection === 'revision' && <QuickRevisionView />}
        </main>
      </div>
    </div>
  );
}

export default App;
