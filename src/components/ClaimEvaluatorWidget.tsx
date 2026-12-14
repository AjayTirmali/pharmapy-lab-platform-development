import React, { useState } from 'react';
import { CheckCircle2, XCircle, Scale } from 'lucide-react';

interface ClaimItem {
  id: string;
  context: string;
  statement: string;
  isSupported: boolean;
  rationale: string;
}

const CLAIMS: ClaimItem[] = [
  {
    id: 'cl-1',
    context: 'Oral vs. IV Concentration-Time Curve (Synthetic Data)',
    statement:
      'In this dataset, the IV bolus curve starts at its highest observed concentration (12.0 mg/L at t = 0 h), whereas the oral curve reaches its peak (6.8 mg/L) at t = 2 h.',
    isSupported: true,
    rationale:
      'Supported: Directly describes the observed coordinates (Cmax and Tmax) shown on the axes without speculating beyond the plotted measurements.',
  },
  {
    id: 'cl-2',
    context: 'ADR Bar Chart Showing 210 Raw Reports for Drug D vs. 45 for Drug E',
    statement:
      'Drug D is nearly five times more dangerous to patients than Drug E because it has 210 ADR reports compared to 45.',
    isSupported: false,
    rationale:
      'Unsupported: Compares raw report counts while ignoring patient exposure denominators (140,000 vs. 5,000 patients). Normalized per 1,000 exposed, Drug D (1.5) is actually lower than Drug E (9.0).',
  },
  {
    id: 'cl-3',
    context: 'Dissolution Profile Comparing Formulation A and Formulation B',
    statement:
      'Formulation A achieved 86% cumulative drug dissolved at 30 minutes, exceeding the 80% dissolution reference line faster than Formulation B (65% at 30 minutes).',
    isSupported: true,
    rationale:
      'Supported: Accurately cites quantitative values read directly from the in-vitro dissolution graph and compares them against the 80% reference threshold.',
  },
  {
    id: 'cl-4',
    context: 'Dissolution Profile Comparing Formulation A and Formulation B',
    statement:
      'Because Formulation A dissolved faster in vitro, it will definitely cure infections twice as fast in hospital patients with zero side effects.',
    isSupported: false,
    rationale:
      'Unsupported: Over-extrapolates in-vitro dissolution data into unproven clinical cure rates and safety claims not measured in the experiment.',
  },
  {
    id: 'cl-5',
    context: 'Box Plot of Tablet Disintegration Times (Batch C contains 14.8 min point)',
    statement:
      'Batch C contains one statistical outlier at 14.8 minutes above Q3 + 1.5 × IQR that should be investigated for possible manufacturing or testing causes.',
    isSupported: true,
    rationale:
      'Supported: Correctly applies the Tukey IQR outlier rule and recommends scientific root-cause investigation rather than blindly deleting data.',
  },
];

export const ClaimEvaluatorWidget: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Scale className="w-5 h-5 text-teal-600" />
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Interactive Claim Evaluator: Supported vs. Unsupported Conclusions
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Practice Step 5 of the Scientific Interpretation Protocol by evaluating each pharmaceutical statement.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {CLAIMS.map((item) => {
          const picked = answers[item.id];
          const answered = picked !== undefined;
          const isCorrect = answered && picked === item.isSupported;

          return (
            <div
              key={item.id}
              className="rounded-lg border border-slate-200 dark:border-slate-700 p-3.5 bg-slate-50/70 dark:bg-slate-800/40 space-y-2.5"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                Context: {item.context}
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                “{item.statement}”
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: true }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    picked === true
                      ? 'bg-[#0B2545] text-white border-[#0B2545] dark:bg-teal-600 dark:border-teal-600'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Supported Conclusion
                </button>
                <button
                  onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: false }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    picked === false
                      ? 'bg-[#0B2545] text-white border-[#0B2545] dark:bg-teal-600 dark:border-teal-600'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Unsupported Claim
                </button>
              </div>

              {answered && (
                <div
                  className={`rounded-lg p-2.5 text-xs flex items-start gap-2 ${
                    isCorrect
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-200 dark:border-emerald-800'
                      : 'bg-rose-50 text-rose-900 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-200 dark:border-rose-800'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-bold">{isCorrect ? 'Correct! ' : 'Not quite. '}</span>
                    {item.rationale}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
