import React, { useState } from 'react';
import { ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';

interface QaEntry {
  id: string;
  category: 'Definition' | 'Short Answer' | 'Long Answer';
  marks: string;
  question: string;
  answer: string[];
}

export const EXAM_QA_ENTRIES: QaEntry[] = [
  {
    id: 'qa-def-1',
    category: 'Definition',
    marks: '2 Marks',
    question: 'Define Matplotlib and explain the role of matplotlib.pyplot.',
    answer: [
      'Matplotlib is an open-source 2D plotting library in Python used to generate publication-quality scientific visualizations.',
      'matplotlib.pyplot (commonly imported as plt) is a state-based procedural interface that lets users create figures, plot data series, add axis labels/titles/legends, and save or display graphs step by step.',
    ],
  },
  {
    id: 'qa-def-2',
    category: 'Definition',
    marks: '2 Marks',
    question: 'Define Cmax and Tmax in a drug concentration-time curve.',
    answer: [
      'Observed Cmax is the maximum plasma drug concentration measured after administration (e.g., in mg/L). In Python: cmax = max(concentration).',
      'Observed Tmax is the sampling time point at which Cmax occurs (e.g., in hours). In Python: tmax = time[concentration.index(cmax)].',
    ],
  },
  {
    id: 'qa-def-3',
    category: 'Definition',
    marks: '2 Marks',
    question: 'Define Interquartile Range (IQR) and Box Plot outlier fences.',
    answer: [
      'IQR = Q3 − Q1, where Q1 is the 25th percentile and Q3 is the 75th percentile. It measures the spread of the central 50% of data.',
      'Outlier Fences: Lower Fence = Q1 − 1.5 × IQR; Upper Fence = Q3 + 1.5 × IQR. Observations beyond either fence are plotted as outlier symbols.',
    ],
  },
  {
    id: 'qa-short-1',
    category: 'Short Answer',
    marks: '5 Marks',
    question: 'Differentiate between a Histogram (plt.hist()) and a Bar Chart (plt.bar()) with pharmaceutical examples.',
    answer: [
      '1. Data Type: A histogram visualizes the frequency distribution of ONE continuous numerical variable (e.g., weights of 20 tablets), whereas a bar chart compares discrete categories (e.g., ADR rates across Drug A, B, C).',
      '2. Bar Spacing: Histogram bars touch because bins represent contiguous numerical intervals; bar chart bars are separated by gaps.',
      '3. Reordering: Histogram bins cannot be reordered arbitrarily because they follow numerical order; bar chart categories can be sorted by magnitude or alphabetically.',
    ],
  },
  {
    id: 'qa-short-2',
    category: 'Short Answer',
    marks: '5 Marks',
    question: 'Why are raw ADR report counts misleading in pharmacovigilance? State the normalization formula.',
    answer: [
      'Widely prescribed drugs expose far more patients than rarely prescribed drugs, so raw ADR totals reflect prescribing volume rather than relative reporting frequency.',
      'Normalization Formula: ADR Rate (per 1,000 exposed patients) = (Raw ADR Reports ÷ Total Exposed Patients) × 1,000.',
      'Even after normalization, spontaneous reporting rates indicate safety signals requiring clinical review rather than definitive proof of causality.',
    ],
  },
  {
    id: 'qa-short-3',
    category: 'Short Answer',
    marks: '5 Marks',
    question: 'Explain four common Matplotlib programming errors and how to resolve each.',
    answer: [
      '1. ValueError (Mismatched Dimensions): len(x) != len(y). Fix by ensuring both lists have identical lengths.',
      '2. NameError: Misspelled variable or plt used before import. Fix by importing matplotlib.pyplot as plt and verifying exact case-sensitive variable names.',
      '3. Missing Legend: Calling plt.legend() without label="..." inside plt.plot(). Fix by supplying label="..." for every plotted series.',
      '4. Blank Saved PNG: Calling plt.savefig() AFTER plt.show(). Fix by calling plt.savefig("file.png", dpi=300, bbox_inches="tight") BEFORE plt.show().',
    ],
  },
  {
    id: 'qa-long-1',
    category: 'Long Answer',
    marks: '10 Marks',
    question: 'Explain the Five-Step Protocol for Scientific Interpretation of Plots with pharmaceutical examples.',
    answer: [
      'Step 1 — Inspect Axes, Units & Scale: Verify X/Y labels, units (mg/L, hours, %), origin (does Y start at 0?), and linear vs. log scaling.',
      'Step 2 — Identify Overall Trends & Shape: Describe rise, peak, plateau, decline, linear correlation, or distribution skewness.',
      'Step 3 — Quantify & Compare Datasets: Report concrete values such as Oral Cmax/Tmax vs. IV Cmax, or Formulation A vs. B dissolution % at 15 and 30 minutes relative to the 80% threshold.',
      'Step 4 — Assess Variability & Outliers: Inspect box plot IQR spread, whiskers, and statistical outliers beyond Q3 + 1.5 × IQR (e.g., 14.8 min disintegration time in Batch C).',
      'Step 5 — Distinguish Supported Conclusions from Unsupported Claims: Restrict claims to measured evidence—avoid leaping from correlation to causation or from in-vitro dissolution to unproven clinical cure rates.',
    ],
  },
  {
    id: 'qa-long-2',
    category: 'Long Answer',
    marks: '10 Marks',
    question: 'Compare Oral vs. Intravenous (IV) Bolus concentration-time profiles and write a Python Matplotlib script to visualize both with annotated Cmax.',
    answer: [
      'IV Bolus Profile: Drug enters bloodstream instantaneously at t = 0 h; observed Cmax occurs at Tmax = 0 h with no absorption phase, followed solely by distribution and elimination decline.',
      'Oral Profile: Starts at 0 mg/L at t = 0 h; rises during GI dissolution and absorption to peak observed Cmax at Tmax > 0 h; subsequently declines as elimination exceeds absorption.',
      'Key Python Steps: Define equal-length time, oral_conc, and iv_conc lists -> compute max() and list.index() for Cmax/Tmax -> plot both with distinct colors, linestyles, markers, and labels -> annotate peak with plt.annotate() -> add xlabel, ylabel, title, legend, grid -> savefig() -> plt.show().',
    ],
  },
];

export const ExamQaWidget: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Definition' | 'Short Answer' | 'Long Answer'>('All');
  const [openIds, setOpenIds] = useState<string[]>(['qa-def-1', 'qa-short-1']);

  const toggle = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const visible =
    filter === 'All' ? EXAM_QA_ENTRIES : EXAM_QA_ENTRIES.filter((q) => q.category === filter);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-teal-600" />
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Unit V Examination Q&A Bank
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Click any question to reveal structured, exam-ready model answers.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['All', 'Definition', 'Short Answer', 'Long Answer'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                filter === tab
                  ? 'bg-[#0B2545] text-white border-[#0B2545] dark:bg-teal-600 dark:border-teal-600'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        {visible.map((item) => {
          const isOpen = openIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden"
            >
              <button
                onClick={() => toggle(item.id)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left bg-slate-50/80 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10.5px] font-bold uppercase tracking-wider bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                    {item.category}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {item.marks}
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.question}
                  </span>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-4 py-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {item.answer.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
