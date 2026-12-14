import React from 'react';
import { Printer, Zap, AlertTriangle, CheckSquare, Calculator, FileCode } from 'lucide-react';
import { ExamQaWidget } from '../components/ExamQaWidget';

export const QuickRevisionView: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0B2545] to-[#0f3b5c] text-white p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
            <Zap className="w-4 h-4" />
            Unit V Rapid Exam Companion
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold">
            Quick Revision Sheet — Matplotlib &amp; Pharmaceutical Data Science
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 max-w-2xl">
            High-yield formulas, plot syntax, five-step interpretation protocol, common errors, and
            model university Q&amp;A in one scannable reference.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          Print / Save PDF
        </button>
      </div>

      {/* Plot Comparison Matrix */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          1. Core Plot Types — When to Choose Which Function
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#0B2545] text-white">
              <tr>
                <th className="px-3.5 py-2.5">Plot Type</th>
                <th className="px-3.5 py-2.5">Function</th>
                <th className="px-3.5 py-2.5">Data Type</th>
                <th className="px-3.5 py-2.5">Pharmaceutical Use Case</th>
                <th className="px-3.5 py-2.5">Key Exam Point</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              <tr className="bg-white dark:bg-slate-900">
                <td className="px-3.5 py-2.5 font-bold">Line Plot</td>
                <td className="px-3.5 py-2.5 font-mono text-teal-700 dark:text-teal-400">plt.plot(x, y)</td>
                <td className="px-3.5 py-2.5">Continuous ordered trend</td>
                <td className="px-3.5 py-2.5">Concentration-time curves, dissolution profiles</td>
                <td className="px-3.5 py-2.5">Requires len(x) == len(y); add markers for sparse points</td>
              </tr>
              <tr className="bg-slate-50/50 dark:bg-slate-800/30">
                <td className="px-3.5 py-2.5 font-bold">Histogram</td>
                <td className="px-3.5 py-2.5 font-mono text-teal-700 dark:text-teal-400">plt.hist(data, bins=k)</td>
                <td className="px-3.5 py-2.5">1 continuous variable</td>
                <td className="px-3.5 py-2.5">Tablet weight variation, fill uniformity</td>
                <td className="px-3.5 py-2.5">Bars touch (contiguous intervals); set edgecolor</td>
              </tr>
              <tr className="bg-white dark:bg-slate-900">
                <td className="px-3.5 py-2.5 font-bold">Scatter Plot</td>
                <td className="px-3.5 py-2.5 font-mono text-teal-700 dark:text-teal-400">plt.scatter(x, y)</td>
                <td className="px-3.5 py-2.5">2 continuous variables</td>
                <td className="px-3.5 py-2.5">UV absorbance vs. concentration (Beer-Lambert)</td>
                <td className="px-3.5 py-2.5">Shows correlation, NOT causation; size parameter is s</td>
              </tr>
              <tr className="bg-slate-50/50 dark:bg-slate-800/30">
                <td className="px-3.5 py-2.5 font-bold">Box Plot</td>
                <td className="px-3.5 py-2.5 font-mono text-teal-700 dark:text-teal-400">plt.boxplot(groups)</td>
                <td className="px-3.5 py-2.5">Continuous across groups</td>
                <td className="px-3.5 py-2.5">Disintegration time comparison across batches</td>
                <td className="px-3.5 py-2.5">Shows Q1, Median, Q3, IQR, whiskers, &amp; 1.5×IQR outliers</td>
              </tr>
              <tr className="bg-white dark:bg-slate-900">
                <td className="px-3.5 py-2.5 font-bold">Bar Chart*</td>
                <td className="px-3.5 py-2.5 font-mono text-teal-700 dark:text-teal-400">plt.bar(cat, val)</td>
                <td className="px-3.5 py-2.5">Discrete categories</td>
                <td className="px-3.5 py-2.5">Normalized ADR rate per 1,000 exposed patients</td>
                <td className="px-3.5 py-2.5">Gaps between bars; start numerical axis at 0 (*additional)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Formulas & Golden Execution Sequence */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Calculator className="w-4 h-4 text-teal-600" />
            2. Must-Know Pharmaceutical &amp; Statistical Formulas
          </h2>
          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
              <div className="font-bold text-[#0B2545] dark:text-teal-300">Observed Cmax &amp; Tmax</div>
              <div className="font-mono mt-1 text-slate-800 dark:text-slate-200">
                cmax = max(conc) &nbsp;|&nbsp; tmax = time[conc.index(cmax)]
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
              <div className="font-bold text-[#0B2545] dark:text-teal-300">
                Normalized ADR Reporting Rate
              </div>
              <div className="font-mono mt-1 text-slate-800 dark:text-slate-200">
                Rate / 1,000 Exposed = (Raw ADR Reports ÷ Exposed Patients) × 1,000
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
              <div className="font-bold text-[#0B2545] dark:text-teal-300">
                Box Plot Quartiles, IQR &amp; Outlier Fences
              </div>
              <div className="font-mono mt-1 text-slate-800 dark:text-slate-200">
                IQR = Q3 − Q1 | Lower = Q1 − 1.5×IQR | Upper = Q3 + 1.5×IQR
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
              <div className="font-bold text-[#0B2545] dark:text-teal-300">
                Dissolution Formulation Difference
              </div>
              <div className="font-mono mt-1 text-slate-800 dark:text-slate-200">
                ΔDissolution(t) = Form_A(t) − Form_B(t) &nbsp;|&nbsp; Reference: plt.axhline(80)
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <FileCode className="w-4 h-4 text-teal-600" />
            3. Golden Matplotlib Script Sequence
          </h2>
          <pre className="p-3.5 rounded-xl bg-slate-900 text-teal-300 font-mono text-xs leading-relaxed overflow-x-auto">{`import matplotlib.pyplot as plt            # 1. Import

plt.figure(figsize=(8, 4.5))               # 2. Size canvas FIRST
plt.plot(x, y, color='#0d9488',
         linestyle='--', marker='o',
         label='Oral Tablet')              # 3. Plot + label="..."

plt.xlabel("Time (hours)")                 # 4. Axis labels WITH units
plt.ylabel("Concentration (mg/L)")
plt.title("Drug Concentration Profile")    # 5. Clear Title
plt.legend(loc='upper right')              # 6. Show Legend
plt.grid(True, alpha=0.5)                  # 7. Enable Grid

plt.savefig("plot.png", dpi=300,
            bbox_inches='tight')           # 8. Save BEFORE show()!
plt.show()                                 # 9. Display LAST`}</pre>
        </div>
      </div>

      {/* 5-Step Protocol & Common Errors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-xl border border-teal-200 dark:border-teal-900 bg-teal-50/40 dark:bg-teal-950/20 p-5 space-y-2.5">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-teal-600" />
            4. Five-Step Scientific Graph Reading Protocol
          </h2>
          <ol className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-decimal pl-5">
            <li>
              <strong>Inspect Axes, Units &amp; Scale:</strong> Confirm variable names, units, axis
              origin (0 vs. truncated), and linear vs. log scaling.
            </li>
            <li>
              <strong>Identify Trends &amp; Patterns:</strong> Rise, peak, plateau, decay, linearity,
              or distribution symmetry/skewness.
            </li>
            <li>
              <strong>Compare Datasets Quantitatively:</strong> Cite concrete figures (Cmax, Tmax,
              medians, dissolution deltas).
            </li>
            <li>
              <strong>Evaluate Variability &amp; Outliers:</strong> Inspect IQR spread and investigate
              any data beyond 1.5 × IQR fences.
            </li>
            <li>
              <strong>Bound Conclusions to Evidence:</strong> Separate observed facts from
              unsupported causal or clinical claims.
            </li>
          </ol>
        </div>

        <div className="rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/40 dark:bg-amber-950/20 p-5 space-y-2.5">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            5. High-Frequency Exam Debugging Checklist
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <li>
              <strong>ModuleNotFoundError:</strong> Misspelled library name or Matplotlib not
              installed locally.
            </li>
            <li>
              <strong>NameError:</strong> Typo/wrong capitalization in variable or forgot{' '}
              <code>import matplotlib.pyplot as plt</code>.
            </li>
            <li>
              <strong>ValueError:</strong> Mismatched X and Y list lengths (<code>len(x) != len(y)</code>).
            </li>
            <li>
              <strong>TypeError:</strong> Incompatible data types (e.g., string mixed into math or bad
              keyword argument).
            </li>
            <li>
              <strong>Missing Legend:</strong> Forgot <code>label="..."</code> inside{' '}
              <code>plt.plot()</code>.
            </li>
            <li>
              <strong>Blank Saved File:</strong> Called <code>plt.savefig()</code> AFTER{' '}
              <code>plt.show()</code>.
            </li>
          </ul>
        </div>
      </div>

      {/* Exam Q&A Cards */}
      <ExamQaWidget />
    </div>
  );
};
