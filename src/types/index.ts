export type NavSection =
  | 'dashboard'
  | 'modules'
  | 'playground'
  | 'case-studies'
  | 'exercises'
  | 'mcq'
  | 'progress'
  | 'revision';

export type RuntimeStatus =
  | 'idle'
  | 'initializing'
  | 'loading-packages'
  | 'ready'
  | 'running'
  | 'error';

export interface RenderedFigure {
  id: string;
  dataUrl: string;
  width?: number;
  height?: number;
  title?: string;
}

export interface SavedArtifact {
  filename: string;
  mimeType: string;
  dataUrl: string;
  sizeBytes: number;
}

export interface ExecutionResult {
  success: boolean;
  stdout: string;
  stderr: string;
  error?: string;
  figures: RenderedFigure[];
  savedFiles: SavedArtifact[];
  executionTimeMs: number;
  truncatedOutput?: boolean;
  timedOut?: boolean;
  loadedPackages?: string[];
  testResults?: {
    passed: boolean;
    details: { name: string; passed: boolean; message: string }[];
  };
}

export interface CodeLineExplanation {
  line: string;
  explanation: string;
}

export interface ParameterRow {
  parameter: string;
  description: string;
  example: string;
}

export interface InteractiveCodeExample {
  id: string;
  title: string;
  description?: string;
  code: string;
  fixedCode?: string;
  expectedOutput: string;
  lineExplanations: CodeLineExplanation[];
}

export interface LessonSection {
  id: string;
  chapterId: string;
  chapterNumber: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  isAdditionalMaterial?: boolean;
  definition?: string;
  simpleExplanation: string[];
  whenAndWhy?: string[];
  syntax?: string;
  parameters?: ParameterRow[];
  pharmaceuticalApplication?: string;
  examPoints: string[];
  codeExamples: InteractiveCodeExample[];
  specialWidget?: 'anatomy-diagram' | 'plot-customizer' | 'claim-evaluator' | 'exam-qa';
  keyFormula?: {
    title: string;
    formula: string;
    notes: string;
  };
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  summary: string;
  lessons: LessonSection[];
}

export interface PharmaDataset {
  id: string;
  name: string;
  category: 'Pharmacokinetics' | 'Quality Control' | 'Analytical Chemistry' | 'Pharmacovigilance' | 'Biopharmaceutics';
  description: string;
  sourceNotice: string;
  unitSummary: string;
  columns: string[];
  rows: (string | number)[][];
  pythonStarterCode: string;
}

export type ExerciseDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type ExerciseType =
  | 'fill-in-code'
  | 'find-error'
  | 'write-program'
  | 'graph-interpretation';

export interface PracticeExercise {
  id: string;
  title: string;
  chapterNumber: number;
  difficulty: ExerciseDifficulty;
  type: ExerciseType;
  problemStatement: string;
  datasetSummary?: {
    columns: string[];
    rows: (string | number)[][];
  };
  expectedCharacteristics: string[];
  starterCode: string;
  hints: string[];
  solutionCode: string;
  solutionExplanation: string;
  /** Python assertion snippet executed in the same namespace after student code.
   *  Must populate `__test_results__ = [{"name": str, "passed": bool, "message": str}, ...]` */
  testScript?: string;
  /** For graph interpretation exercises that include a visual code snippet + interpretation question */
  interpretationConfig?: {
    chartCode: string;
    question: string;
    options: string[];
    correctIndex: number;
  };
}

export interface McqQuestion {
  id: string;
  chapterNumber: number;
  chapterTitle: string;
  difficulty: ExerciseDifficulty;
  question: string;
  codeSnippet?: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface McqAttemptRecord {
  id: string;
  timestamp: string;
  scope: string;
  score: number;
  total: number;
  percentage: number;
}

export interface ExerciseAttemptRecord {
  attempted: boolean;
  passed: boolean;
  attemptsCount: number;
  lastUpdated: string;
}

export interface StudentProgress {
  schemaVersion: number;
  completedLessonIds: string[];
  bookmarkedLessonIds: string[];
  recentLessonIds: string[];
  lastAccessedLessonId: string | null;
  lastAccessedSection: NavSection;
  exerciseProgress: Record<string, ExerciseAttemptRecord>;
  mcqHistory: McqAttemptRecord[];
  mcqAnsweredCorrectIds: string[];
  mcqAnsweredIds: string[];
}
