# PharmaPy Lab — Interactive Browser-Based Python Learning Platform

**PharmaPy Lab** is a responsive, zero-installation educational web platform built for undergraduate students studying **Python Programming & Pharmaceutical Data Science (Unit V: Data Visualization with Matplotlib)**.

Students can study structured chapters, write and execute real Python, NumPy, and Matplotlib code directly inside their browser via **Pyodide (Python compiled to WebAssembly)** inside an isolated **Web Worker**, inspect rendered Matplotlib PNG figures, explore synthetic pharmaceutical datasets, complete automatically graded coding exercises, take MCQ assessments, and track progress.

---

## Key Features

1. **Zero-Installation Browser Python Engine (`src/runtime/pythonEngine.ts`)**
   - Executes real Python 3.12 locally inside the student's browser via Pyodide WebAssembly (`v0.26.4`).
   - Runs in an isolated **Web Worker** so the user interface remains responsive at all times.
   - Loads scientific packages (`numpy`, `matplotlib`, `scipy`, `pandas`) **on demand** only when imported.
   - Uses Matplotlib's non-interactive `Agg` backend and captures rendered figures to crisp downloadable PNGs.
   - Preserves `plt.savefig()` vs. `plt.show()` execution ordering so students can download saved PNG/CSV artifacts and accurately learn why `savefig()` must precede `show()`.
   - Built-in **12-second execution timeout** + manual **Stop Execution** button that safely terminates and restarts the worker if an infinite loop is executed.
   - Output size capping (`50,000` chars) and strict fresh-namespace execution per run (zero cross-student or cross-run state leakage; no server-side execution or `eval()`).

2. **Structured Unit V Learning Modules (`src/data/lessons.ts`)**
   - **Chapter 1:** Introduction to Matplotlib + Interactive Figure Anatomy SVG Explorer
   - **Chapter 2:** Types of Plots — Line Plot (`plt.plot`), Histogram (`plt.hist`), Scatter Plot (`plt.scatter`), Box Plot (`plt.boxplot` with Q1, Median, Q3, IQR, Whiskers & Outliers), and Bar Chart (`plt.bar`, labeled as additional learning material)
   - **Chapter 3:** Plot Customization + Interactive Plot Customization Studio
   - **Chapter 4:** Pharmaceutical Dataset Visualization (Experiments 1, 2, and 3)
   - **Chapter 5:** Scientific Interpretation of Plots (Five-Step Protocol + Interactive Supported vs. Unsupported Claim Evaluator)
   - **Chapter 6:** Common Programming Errors (`ModuleNotFoundError`, `NameError`, `ValueError`, `TypeError`, list mismatch, missing legends, `savefig`/`show` order) with broken-to-fixed runnable demos
   - **Chapter 7:** Examination Preparation (Definitions, Short-Answer, Long-Answer, Python Programming Model Answer)

3. **Interactive Python Playground (`src/views/PlaygroundView.tsx`)**
   - CodeMirror 6 editor with Python syntax highlighting, line numbers, `Ctrl/Cmd+Enter` run shortcut, dark/light theme sync, and full-screen mode.
   - Built-in example programs, loadable datasets, `.py` download, validated `.py` upload (250 KB limit), console output, traceback viewer, and Matplotlib PNG gallery.

4. **Synthetic Educational Pharmaceutical Dataset Library (`src/data/datasets.ts`)**
   - Drug Concentration over Time, Oral vs. IV Bolus, Tablet Weight Variation, UV-Vis Absorbance vs. Concentration, ADR Reports & Exposed Patients, Drug Dissolution Profiles, and Tablet Disintegration Times.
   - Clearly labeled as **synthetic educational datasets** (never presented as real clinical evidence).

5. **Practice Exercises & MCQ Assessment (`src/views/PracticeExercisesView.tsx`, `src/views/McqAssessmentView.tsx`)**
   - Beginner, Intermediate, and Advanced exercises across Fill-in-the-Code, Find-the-Error, Write-a-Program, and Graph Interpretation types with automated Pyodide test assertions, progressive hints, and post-submission solution unlocking.
   - 20-question Unit V MCQ assessment with one-question-at-a-time mode, immediate explanations, and score diagnostics.

6. **Progress Tracker & Quick Revision (`src/views/ProgressTrackerView.tsx`, `src/views/QuickRevisionView.tsx`)**
   - Browser `localStorage` persistence with exportable JSON progress and confirmed reset.
   - Print-ready Quick Revision cheat sheet.

---

## Local Setup & Development

### Prerequisites
- Node.js 18+ and npm 9+

### Installation
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

The built production output is emitted to `dist/index.html`.

---

## Production Deployment & Recommended Security Headers

Deploy `dist/` to any static hosting provider (Vercel, Netlify, Cloudflare Pages, Nginx, or university LMS static storage).

Because Pyodide loads WebAssembly modules inside a Blob Web Worker from jsDelivr CDN, configure your hosting response headers with a clean Content Security Policy similar to:

```http
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://cdn.jsdelivr.net; worker-src 'self' blob:; connect-src 'self' https://cdn.jsdelivr.net; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; object-src 'none'; base-uri 'self'; frame-ancestors 'none';
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

> **Assessment Integrity Note:** Initial progress and practice scores are stored client-side in `localStorage`. If upgrading PharmaPy Lab for graded university certification, add authenticated server-side student accounts and backend test verification.
