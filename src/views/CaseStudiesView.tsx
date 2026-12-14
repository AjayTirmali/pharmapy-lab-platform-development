import React, { useState } from 'react';
import {
  FlaskConical,
  Database,
  AlertCircle,
  ExternalLink,
  Activity,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { PHARMA_DATASETS } from '../data/datasets';
import { InlinePythonRunner } from '../components/InlinePythonRunner';
import type { InteractiveCodeExample } from '../types';

interface CaseStudiesViewProps {
  darkMode: boolean;
  onOpenInPlayground: (code: string, title: string) => void;
}

export const CaseStudiesView: React.FC<CaseStudiesViewProps> = ({
  darkMode,
  onOpenInPlayground,
}) => {
  const [activeTab, setActiveTab] = useState<'exp1' | 'exp2' | 'exp3' | 'library'>('exp1');
  const [selectedLibraryId, setSelectedLibraryId] = useState<string>(PHARMA_DATASETS[0].id);

  const dsOralIv = PHARMA_DATASETS.find((d) => d.id === 'oral-vs-iv')!;
  const dsAdr = PHARMA_DATASETS.find((d) => d.id === 'adr-reporting')!;
  const dsDissolution = PHARMA_DATASETS.find((d) => d.id === 'dissolution-profiles')!;

  const exp1Example: InteractiveCodeExample = {
    id: 'cs-exp-1',
    title: 'Experiment 1 Lab: Oral vs. IV Bolus Cmax & Tmax Analysis',
    description:
      'Modify any plasma concentration value or add a therapeutic threshold line (e.g., plt.axhline(4.0)) and re-run.',
    code: dsOralIv.pythonStarterCode,
    expectedOutput:
      'Prints Oral Cmax = 6.8 mg/L (Tmax = 2 h) and IV Bolus Cmax = 12.0 mg/L (Tmax = 0 h), and renders both curves with an annotated Oral peak.',
    lineExplanations: [
      { line: 'oral_cmax = max(oral_conc)', explanation: 'Identifies maximum observed concentration for the Oral profile.' },
      { line: 'oral_tmax = time[oral_conc.index(oral_cmax)]', explanation: 'Retrieves the sampling hour corresponding to Oral Cmax.' },
      { line: 'plt.annotate(...)', explanation: 'Adds a clean arrow and callout box highlighting the peak on the curve.' },
    ],
  };

  const exp2Example: InteractiveCodeExample = {
    id: 'cs-exp-2',
    title: 'Experiment 2 Lab: ADR Reporting Rates Normalized per 1,000 Exposed Patients',
    description:
      'Run the script to see side-by-side how raw report totals and normalized reporting rates tell opposite stories.',
    code: dsAdr.pythonStarterCode,
    expectedOutput:
      'Prints normalized rates for Drugs A–E and plots two side-by-side bar charts demonstrating why raw report counts mislead when patient exposure differs.',
    lineExplanations: [
      { line: 'adr_rate_per_1000 = [(r / e) * 1000 for r, e in zip(...)]', explanation: 'Applies the pharmacovigilance normalization formula per 1,000 exposed patients.' },
      { line: 'fig, axes = plt.subplots(1, 2, ...)', explanation: 'Creates a two-panel figure contrasting raw counts (left) vs. normalized rates (right).' },
    ],
  };

  const exp3Example: InteractiveCodeExample = {
    id: 'cs-exp-3',
    title: 'Experiment 3 Lab: Dissolution Profiles & 80% Reference Threshold',
    description:
      'Inspect point-by-point dissolution differences (Formulation A − B) and visualize when each formulation crosses the 80% dissolution reference line.',
    code: dsDissolution.pythonStarterCode,
    expectedOutput:
      'Prints a time-point difference table (+24% at 15 min, +21% at 30 min, +15% at 45 min) and plots both curves with a red dotted 80% threshold line.',
    lineExplanations: [
      { line: 'for t, a, b in zip(time_min, form_a, form_b):', explanation: 'Iterates through matching time, Formulation A, and Formulation B values simultaneously.' },
      { line: 'plt.axhline(80, ...)', explanation: 'Draws a horizontal 80% dissolution benchmark line across the plot.' },
    ],
  };

  const selectedLibraryDataset =
    PHARMA_DATASETS.find((d) => d.id === selectedLibraryId) || PHARMA_DATASETS[0];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              <FlaskConical className="w-4 h-4" />
              Unit V • Chapter 4 Practical Experiments &amp; Dataset Library
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Pharmaceutical Case Studies
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
              Execute hands-on pharmacokinetic, pharmacovigilance, and biopharmaceutics experiments
              directly in your browser, or inspect all 7 built-in synthetic educational datasets.
            </p>
          </div>
        </div>

        {/* Educational Data Notice */}
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 px-4 py-2.5 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
          <span>
            <strong>Academic Integrity Notice:</strong> All datasets provided in PharmaPy Lab are{' '}
            <strong>synthetic educational datasets</strong> designed to teach Python data
            visualization and pharmaceutical reasoning. They must not be cited as real clinical
            evidence or patient outcomes.
          </span>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 pt-1">
          {[
            { id: 'exp1', label: 'Exp 1: Concentration-Time', icon: Activity },
            { id: 'exp2', label: 'Exp 2: ADR Reporting Rates', icon: ShieldAlert },
            { id: 'exp3', label: 'Exp 3: Dissolution Profiles', icon: TrendingUp },
            { id: 'library', label: 'Dataset Library (7)', icon: Database },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                  active
                    ? 'bg-[#0B2545] text-white border-[#0B2545] dark:bg-teal-600 dark:border-teal-600 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* EXPERIMENT 1 */}
      {activeTab === 'exp1' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Experiment 1: Oral vs. IV Bolus Concentration-Time Curves
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Compare plasma concentration trajectories following equivalent doses administered via
                an <strong>Oral tablet</strong> versus an <strong>Intravenous (IV) bolus</strong>{' '}
                injection. Calculate observed <strong>Cmax</strong> and <strong>Tmax</strong> for
                both routes and annotate the peak concentration directly on the plot.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900">
                  <div className="text-xs font-bold text-teal-800 dark:text-teal-300">
                    Oral Administration
                  </div>
                  <div className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-1">
                    Cmax = 6.8 mg/L • Tmax = 2 h
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Begins at 0 mg/L; exhibits distinct GI absorption phase before peak.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <div className="text-xs font-bold text-[#0B2545] dark:text-slate-300">
                    IV Bolus Administration
                  </div>
                  <div className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-1">
                    Cmax = 12.0 mg/L • Tmax = 0 h
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Immediate vascular entry; declines continuously without absorption delay.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Synthetic Experimental Table
              </div>
              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                    <tr>
                      {dsOralIv.columns.map((c, i) => (
                        <th key={i} className="px-3 py-2">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {dsOralIv.rows.map((row, idx) => (
                      <tr key={idx} className="bg-white dark:bg-slate-900">
                        {row.map((cell, ci) => (
                          <td key={ci} className="px-3 py-1.5 text-slate-700 dark:text-slate-300">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <InlinePythonRunner
            example={exp1Example}
            darkMode={darkMode}
            onOpenInPlayground={onOpenInPlayground}
          />
        </div>
      )}

      {/* EXPERIMENT 2 */}
      {activeTab === 'exp2' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Experiment 2: ADR Reporting Rates per 1,000 Exposed Patients
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Evaluate adverse drug reaction (ADR) reports across five synthetic drugs. Learn why
                comparing raw ADR counts is misleading when prescription exposure varies widely, and
                normalize every drug using:
              </p>
              <div className="font-mono text-xs sm:text-sm font-bold px-3.5 py-2.5 rounded-lg bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 text-[#0B2545] dark:text-teal-300">
                Normalized ADR Rate = (Raw ADR Reports ÷ Exposed Patients) × 1,000
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Key Pharmacovigilance Takeaway:</strong> Drug D has the highest raw count
                (210 reports) only because 140,000 patients received it—its normalized rate is the{' '}
                <em>lowest</em> (1.5/1,000). Drug E has the fewest raw reports (45) yet the{' '}
                <em>highest</em> normalized reporting rate (9.0/1,000), signaling priority for
                further safety review.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Synthetic Pharmacovigilance Table
              </div>
              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                    <tr>
                      {dsAdr.columns.map((c, i) => (
                        <th key={i} className="px-2.5 py-2">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {dsAdr.rows.map((row, idx) => (
                      <tr key={idx} className="bg-white dark:bg-slate-900">
                        {row.map((cell, ci) => (
                          <td key={ci} className="px-2.5 py-1.5 text-slate-700 dark:text-slate-300">
                            {typeof cell === 'number' && cell >= 1000 ? cell.toLocaleString() : cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <InlinePythonRunner
            example={exp2Example}
            darkMode={darkMode}
            onOpenInPlayground={onOpenInPlayground}
          />
        </div>
      )}

      {/* EXPERIMENT 3 */}
      {activeTab === 'exp3' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Experiment 3: Comparative Dissolution Profiles &amp; 80% Reference Line
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Plot cumulative percentage of drug dissolved against time (0–60 minutes) for{' '}
                <strong>Formulation A</strong> and <strong>Formulation B</strong>, overlay an{' '}
                <strong>80% dissolution reference line</strong>, and calculate time-point
                differences.
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <li>
                  • <strong>At 15 min:</strong> Formulation A = 68% vs. Formulation B = 44% (
                  <strong className="text-teal-700 dark:text-teal-400">+24% difference</strong>)
                </li>
                <li>
                  • <strong>At 30 min:</strong> Formulation A = 86% (exceeds 80% threshold) vs.
                  Formulation B = 65% (<strong>+21% difference</strong>)
                </li>
                <li>
                  • <strong>Interpretation:</strong> Formulation A exhibits faster immediate-release
                  dissolution kinetics, crossing 80% before 30 min while Formulation B requires more
                  than 45 min.
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Synthetic Dissolution Table
              </div>
              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                    <tr>
                      {dsDissolution.columns.map((c, i) => (
                        <th key={i} className="px-2.5 py-2">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {dsDissolution.rows.map((row, idx) => (
                      <tr key={idx} className="bg-white dark:bg-slate-900">
                        {row.map((cell, ci) => (
                          <td key={ci} className="px-2.5 py-1.5 text-slate-700 dark:text-slate-300">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <InlinePythonRunner
            example={exp3Example}
            darkMode={darkMode}
            onOpenInPlayground={onOpenInPlayground}
          />
        </div>
      )}

      {/* DATASET LIBRARY VIEWER */}
      {activeTab === 'library' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-4 space-y-2">
            {PHARMA_DATASETS.map((ds) => {
              const active = ds.id === selectedLibraryDataset.id;
              return (
                <button
                  key={ds.id}
                  onClick={() => setSelectedLibraryId(ds.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer ${
                    active
                      ? 'bg-[#0B2545] text-white border-[#0B2545] dark:bg-teal-700 dark:border-teal-600 shadow-sm'
                      : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-teal-400'
                  }`}
                >
                  <div
                    className={`text-[10.5px] font-bold uppercase tracking-wider ${
                      active ? 'text-teal-300' : 'text-teal-700 dark:text-teal-400'
                    }`}
                  >
                    {ds.category}
                  </div>
                  <div className="text-sm font-bold mt-0.5">{ds.name}</div>
                  <div
                    className={`text-xs mt-1 ${
                      active ? 'text-slate-200' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {ds.rows.length} rows × {ds.columns.length} columns
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 text-teal-800 border border-teal-200 dark:bg-teal-950 dark:text-teal-300 dark:border-teal-800">
                  {selectedLibraryDataset.category} • Synthetic Educational Dataset
                </span>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                  {selectedLibraryDataset.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {selectedLibraryDataset.description}
                </p>
              </div>
              <button
                onClick={() =>
                  onOpenInPlayground(
                    selectedLibraryDataset.pythonStarterCode,
                    selectedLibraryDataset.name
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2545] hover:bg-[#133a6b] dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs font-bold transition cursor-pointer shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Load Into Python Playground
              </button>
            </div>

            <div className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-lg px-3 py-2">
              <strong>Source Notice:</strong> {selectedLibraryDataset.sourceNotice} ({selectedLibraryDataset.unitSummary})
            </div>

            {/* Tabular Dataset Viewer */}
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 max-h-80">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 sticky top-0">
                  <tr>
                    {selectedLibraryDataset.columns.map((col, i) => (
                      <th key={i} className="px-3.5 py-2.5 font-semibold whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {selectedLibraryDataset.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="bg-white dark:bg-slate-900 odd:bg-slate-50/40 dark:odd:bg-slate-800/20"
                    >
                      {row.map((val, cIdx) => (
                        <td
                          key={cIdx}
                          className="px-3.5 py-2 text-slate-700 dark:text-slate-300 whitespace-nowrap"
                        >
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Starter Python Preview */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Starter Python Script Preview
              </div>
              <pre className="p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto max-h-56">
                {selectedLibraryDataset.pythonStarterCode}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
