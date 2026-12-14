import type { PracticeExercise } from '../types';

export const PRACTICE_EXERCISES: PracticeExercise[] = [
  {
    id: 'ex-beg-1',
    title: 'Complete a Drug Concentration Line Plot',
    chapterNumber: 1,
    difficulty: 'Beginner',
    type: 'fill-in-code',
    problemStatement:
      'Fill in the missing Matplotlib statements to plot the given synthetic oral drug concentration-time profile with circular markers, labeled X and Y axes, a chart title, and grid lines.',
    datasetSummary: {
      columns: ['Time (h)', 'Concentration (mg/L)'],
      rows: [
        [0, 0],
        [1, 3],
        [2, 6],
        [3, 5],
        [4, 3],
        [5, 1],
      ],
    },
    expectedCharacteristics: [
      'A line plot connecting time (X) and concentration (Y) with markers',
      'Non-empty X-axis label mentioning Time and Y-axis label mentioning Concentration',
      'A chart title and visible grid lines',
    ],
    starterCode: `import matplotlib.pyplot as plt

time = [0, 1, 2, 3, 4, 5]
concentration = [0, 3, 6, 5, 3, 1]

# TODO 1: Plot time vs concentration with marker='o'
plt.____(time, concentration, marker='o')

# TODO 2: Add X-axis label "Time (hours)" and Y-axis label "Drug Concentration (mg/L)"
plt.xlabel("____")
plt.ylabel("____")

# TODO 3: Add a title and enable the grid
plt.title("Drug Concentration-Time Profile")
plt.grid(True)
plt.show()`,
    hints: [
      'Use plt.plot(time, concentration, marker="o") to draw a connected line chart.',
      'Replace the blank strings inside plt.xlabel(...) and plt.ylabel(...) with "Time (hours)" and "Drug Concentration (mg/L)".',
    ],
    solutionCode: `import matplotlib.pyplot as plt

time = [0, 1, 2, 3, 4, 5]
concentration = [0, 3, 6, 5, 3, 1]

plt.plot(time, concentration, marker='o')
plt.xlabel("Time (hours)")
plt.ylabel("Drug Concentration (mg/L)")
plt.title("Drug Concentration-Time Profile")
plt.grid(True)
plt.show()`,
    solutionExplanation:
      'plt.plot() draws the continuous concentration-time trajectory; xlabel and ylabel document variables and units, plt.title() describes the study, and plt.grid(True) aids visual reading.',
    testScript: `
res = []
has_fig = __captured_figures_count__ >= 1
res.append({'name': 'Figure generated', 'passed': has_fig, 'message': 'Generated a Matplotlib figure.' if has_fig else 'No figure was produced.'})
ax = __captured_meta__[0]['axes'][0] if has_fig and __captured_meta__[0]['axes'] else {}
has_line = ax.get('num_lines', 0) >= 1
res.append({'name': 'Line plot created', 'passed': has_line, 'message': 'Line series found on axes.' if has_line else 'Expected a line plot using plt.plot().'})
has_xl = 'time' in ax.get('xlabel', '').lower()
res.append({'name': 'X-axis label set', 'passed': has_xl, 'message': f"X label: {ax.get('xlabel')}" if has_xl else 'Set plt.xlabel() to include "Time".'})
has_yl = 'conc' in ax.get('ylabel', '').lower()
res.append({'name': 'Y-axis label set', 'passed': has_yl, 'message': f"Y label: {ax.get('ylabel')}" if has_yl else 'Set plt.ylabel() to include "Concentration".'})
has_title = len(ax.get('title', '').strip()) > 0
res.append({'name': 'Title present', 'passed': has_title, 'message': f"Title: {ax.get('title')}" if has_title else 'Add a descriptive title using plt.title().'})
__test_results__ = res
`,
  },
  {
    id: 'ex-beg-2',
    title: 'Fix the ValueError & Missing Legend Bug',
    chapterNumber: 6,
    difficulty: 'Beginner',
    type: 'find-error',
    problemStatement:
      'The following script tries to plot tablet dissolution over 5 time points, but it crashes with a ValueError and fails to show the legend properly. Find and fix BOTH bugs!',
    datasetSummary: {
      columns: ['Time (min)', 'Dissolved (%)'],
      rows: [
        [0, 0],
        [10, 32],
        [20, 61],
        [30, 84],
        [45, 95],
      ],
    },
    expectedCharacteristics: [
      'No ValueError: time and dissolved lists must both contain 5 matching elements (add 95 at 45 min)',
      'A visible legend identifying "Batch A"',
      'Clean rendered line plot with axis labels',
    ],
    starterCode: `import matplotlib.pyplot as plt

time_min = [0, 10, 20, 30, 45]
dissolved_pct = [0, 32, 61, 84]  # Missing final measurement (95%)!

# Missing label="..." for the legend!
plt.plot(time_min, dissolved_pct, marker='o', color='#0d9488')

plt.xlabel("Time (minutes)")
plt.ylabel("Cumulative Drug Dissolved (%)")
plt.title("Tablet Dissolution Curve")
plt.legend()
plt.grid(True)
plt.show()`,
    hints: [
      'Count the elements in time_min (5) vs dissolved_pct (4). Add 95 to the end of dissolved_pct.',
      'Add label="Batch A" inside plt.plot(...) so plt.legend() has a series label to display.',
    ],
    solutionCode: `import matplotlib.pyplot as plt

time_min = [0, 10, 20, 30, 45]
dissolved_pct = [0, 32, 61, 84, 95]

plt.plot(time_min, dissolved_pct, marker='o', color='#0d9488', label='Batch A')

plt.xlabel("Time (minutes)")
plt.ylabel("Cumulative Drug Dissolved (%)")
plt.title("Tablet Dissolution Curve")
plt.legend()
plt.grid(True)
plt.show()`,
    solutionExplanation:
      'Matching list dimensions eliminates the ValueError (x and y must have same first dimension), and passing label="Batch A" populates plt.legend().',
    testScript: `
res = []
same_len = len(time_min) == len(dissolved_pct) == 5
res.append({'name': 'Matching list lengths', 'passed': same_len, 'message': 'Both lists have 5 elements.' if same_len else 'time_min and dissolved_pct must both have 5 elements.'})
has_fig = __captured_figures_count__ >= 1
ax = __captured_meta__[0]['axes'][0] if has_fig and __captured_meta__[0]['axes'] else {}
has_leg = ax.get('has_legend', False) and len(ax.get('legend_labels', [])) >= 1
res.append({'name': 'Legend populated', 'passed': has_leg, 'message': f"Legend labels: {ax.get('legend_labels')}" if has_leg else 'Add label="..." in plt.plot() so plt.legend() displays a series.'})
__test_results__ = res
`,
  },
  {
    id: 'ex-beg-3',
    title: 'Plot a QC Histogram of Tablet Weights',
    chapterNumber: 2,
    difficulty: 'Beginner',
    type: 'write-program',
    problemStatement:
      'Write a Python program using Matplotlib to draw a histogram of the provided 15 tablet weights (in mg) with 5 bins, dark border edges, axis labels, and a title. Also compute and print the mean tablet weight stored in a variable named mean_weight.',
    datasetSummary: {
      columns: ['Sample Range', 'Values (mg)'],
      rows: [
        ['Tablets 1–8', '497.5, 499.0, 500.2, 501.8, 498.4, 502.5, 500.0, 496.9'],
        ['Tablets 9–15', '501.1, 499.7, 503.0, 498.8, 500.6, 499.3, 501.5'],
      ],
    },
    expectedCharacteristics: [
      'Variable mean_weight computed accurately (~500.02 mg)',
      'Histogram created via plt.hist() with at least 4 bins',
      'X-axis, Y-axis labels, and title provided',
    ],
    starterCode: `import numpy as np
import matplotlib.pyplot as plt

weights = [
    497.5, 499.0, 500.2, 501.8, 498.4, 502.5, 500.0, 496.9,
    501.1, 499.7, 503.0, 498.8, 500.6, 499.3, 501.5
]

# Write your code below to compute mean_weight and plot the histogram
`,
    hints: [
      'Use mean_weight = np.mean(weights) (or sum(weights) / len(weights)).',
      'Call plt.hist(weights, bins=5, color="#0d9488", edgecolor="black") followed by xlabel, ylabel, title, and plt.show().',
    ],
    solutionCode: `import numpy as np
import matplotlib.pyplot as plt

weights = [
    497.5, 499.0, 500.2, 501.8, 498.4, 502.5, 500.0, 496.9,
    501.1, 499.7, 503.0, 498.8, 500.6, 499.3, 501.5
]

mean_weight = np.mean(weights)
print(f"Mean Tablet Weight: {mean_weight:.2f} mg")

plt.hist(weights, bins=5, color='#0d9488', edgecolor='#0f2b4c')
plt.xlabel("Tablet Weight (mg)")
plt.ylabel("Frequency")
plt.title("QC Tablet Weight Distribution")
plt.grid(axis='y', alpha=0.5)
plt.show()`,
    solutionExplanation:
      'plt.hist() groups continuous tablet weight measurements into contiguous frequency bins, while np.mean() reports the batch average (~500.02 mg).',
    testScript: `
res = []
expected_mean = sum(weights) / len(weights)
mw_ok = 'mean_weight' in globals() and abs(float(mean_weight) - expected_mean) < 0.05
res.append({'name': 'mean_weight calculated', 'passed': mw_ok, 'message': f'mean_weight = {mean_weight:.2f} mg' if mw_ok else 'Compute variable mean_weight accurately.'})
has_fig = __captured_figures_count__ >= 1
ax = __captured_meta__[0]['axes'][0] if has_fig and __captured_meta__[0]['axes'] else {}
has_bars = ax.get('num_patches', 0) >= 4
res.append({'name': 'Histogram bins rendered', 'passed': has_bars, 'message': f"Rendered {ax.get('num_patches', 0)} histogram bars." if has_bars else 'Use plt.hist(weights, bins=5, ...) to render histogram bins.'})
has_labels = bool(ax.get('xlabel', '').strip()) and bool(ax.get('ylabel', '').strip()) and bool(ax.get('title', '').strip())
res.append({'name': 'Labels and title set', 'passed': has_labels, 'message': 'X label, Y label, and title are present.' if has_labels else 'Include xlabel, ylabel, and title.'})
__test_results__ = res
`,
  },
  {
    id: 'ex-int-1',
    title: 'Calculate Observed Cmax & Tmax on Oral PK Curve',
    chapterNumber: 4,
    difficulty: 'Intermediate',
    type: 'fill-in-code',
    problemStatement:
      'Complete the pharmacokinetic script to calculate observed cmax and tmax for an oral tablet dataset, print them clearly, and highlight the peak point on the concentration-time curve.',
    datasetSummary: {
      columns: ['Time (h)', 'Oral Concentration (mg/L)'],
      rows: [
        [0, 0.0],
        [1, 4.2],
        [2, 8.5],
        [3, 9.4],
        [4, 7.1],
        [6, 3.8],
        [8, 1.9],
      ],
    },
    expectedCharacteristics: [
      'cmax equals 9.4 and tmax equals 3',
      'Line plot with both curve and highlighted peak point (or annotation)',
      'Proper units on both axes and legend displayed',
    ],
    starterCode: `import matplotlib.pyplot as plt

time = [0, 1, 2, 3, 4, 6, 8]
oral_conc = [0.0, 4.2, 8.5, 9.4, 7.1, 3.8, 1.9]

# TODO 1: Compute observed Cmax and Tmax
cmax = ____(oral_conc)
tmax = time[oral_conc.____(cmax)]

print(f"Observed Cmax = {cmax} mg/L at Tmax = {tmax} h")

# TODO 2: Plot the oral curve and highlight the peak point
plt.figure(figsize=(7.5, 4.2))
plt.plot(time, oral_conc, marker='o', color='#0d9488', label='Oral Profile')
plt.scatter([tmax], [cmax], color='#dc2626', s=80, zorder=5, label=f'Cmax ({cmax} mg/L)')

plt.xlabel("Time (hours)")
plt.ylabel("Plasma Concentration (mg/L)")
plt.title("Oral Concentration-Time Curve with Peak")
plt.legend()
plt.grid(True, alpha=0.5)
plt.show()`,
    hints: [
      'Use Python built-in max(oral_conc) to find cmax.',
      'Use oral_conc.index(cmax) to find the index of the peak value, then index into time[...].',
    ],
    solutionCode: `import matplotlib.pyplot as plt

time = [0, 1, 2, 3, 4, 6, 8]
oral_conc = [0.0, 4.2, 8.5, 9.4, 7.1, 3.8, 1.9]

cmax = max(oral_conc)
tmax = time[oral_conc.index(cmax)]

print(f"Observed Cmax = {cmax} mg/L at Tmax = {tmax} h")

plt.figure(figsize=(7.5, 4.2))
plt.plot(time, oral_conc, marker='o', color='#0d9488', label='Oral Profile')
plt.scatter([tmax], [cmax], color='#dc2626', s=80, zorder=5, label=f'Cmax ({cmax} mg/L)')

plt.xlabel("Time (hours)")
plt.ylabel("Plasma Concentration (mg/L)")
plt.title("Oral Concentration-Time Curve with Peak")
plt.legend()
plt.grid(True, alpha=0.5)
plt.show()`,
    solutionExplanation:
      'max(oral_conc) yields 9.4 mg/L and oral_conc.index(9.4) returns index 3, which corresponds to time[3] = 3 hours.',
    testScript: `
res = []
cmax_ok = 'cmax' in globals() and abs(float(cmax) - 9.4) < 1e-6
res.append({'name': 'Observed Cmax correct', 'passed': cmax_ok, 'message': 'cmax = 9.4 mg/L' if cmax_ok else 'Expected cmax = 9.4'})
tmax_ok = 'tmax' in globals() and abs(float(tmax) - 3) < 1e-6
res.append({'name': 'Observed Tmax correct', 'passed': tmax_ok, 'message': 'tmax = 3 hours' if tmax_ok else 'Expected tmax = 3'})
has_fig = __captured_figures_count__ >= 1
ax = __captured_meta__[0]['axes'][0] if has_fig and __captured_meta__[0]['axes'] else {}
has_plot = ax.get('num_lines', 0) >= 1 and ax.get('has_legend', False)
res.append({'name': 'Annotated curve rendered', 'passed': has_plot, 'message': 'Curve with legend rendered cleanly.' if has_plot else 'Ensure plt.plot() and plt.legend() are rendered.'})
__test_results__ = res
`,
  },
  {
    id: 'ex-int-2',
    title: 'Normalize ADR Reports per 1,000 Exposed Patients',
    chapterNumber: 4,
    difficulty: 'Intermediate',
    type: 'write-program',
    problemStatement:
      'Given raw ADR report counts and exposed patient populations for 4 drugs, compute a list named adr_rates normalized per 1,000 exposed patients, print each drug’s normalized rate, and plot a labeled bar chart using plt.bar().',
    datasetSummary: {
      columns: ['Drug', 'Raw ADRs', 'Exposed Patients'],
      rows: [
        ['Drug W', 120, 60000],
        ['Drug X', 75, 15000],
        ['Drug Y', 160, 80000],
        ['Drug Z', 56, 8000],
      ],
    },
    expectedCharacteristics: [
      'adr_rates equals [2.0, 5.0, 2.0, 7.0]',
      'Bar chart rendered with 4 bars via plt.bar()',
      'Y-axis labeled with normalized rate per 1,000 exposed patients',
    ],
    starterCode: `import matplotlib.pyplot as plt

drugs = ['Drug W', 'Drug X', 'Drug Y', 'Drug Z']
raw_adrs = [120, 75, 160, 56]
exposed = [60000, 15000, 80000, 8000]

# Compute adr_rates (per 1,000 exposed patients) and plot a bar chart
`,
    hints: [
      'Use list comprehension: adr_rates = [(r / e) * 1000 for r, e in zip(raw_adrs, exposed)]',
      'Plot using plt.bar(drugs, adr_rates, color="#0d9488") with clear labels and title.',
    ],
    solutionCode: `import matplotlib.pyplot as plt

drugs = ['Drug W', 'Drug X', 'Drug Y', 'Drug Z']
raw_adrs = [120, 75, 160, 56]
exposed = [60000, 15000, 80000, 8000]

adr_rates = [(r / e) * 1000 for r, e in zip(raw_adrs, exposed)]
for d, rate in zip(drugs, adr_rates):
    print(f"{d}: {rate:.2f} ADRs per 1,000 exposed patients")

plt.figure(figsize=(7, 4))
plt.bar(drugs, adr_rates, color='#0d9488', edgecolor='#0f2b4c')
plt.xlabel("Drug")
plt.ylabel("ADR Rate (per 1,000 Exposed Patients)")
plt.title("Normalized ADR Reporting Rates")
plt.grid(axis='y', linestyle='--', alpha=0.5)
plt.show()`,
    solutionExplanation:
      'Dividing raw ADR counts by exposed patient denominators and multiplying by 1,000 reveals Drug Z (7.0/1,000) has the highest reporting rate despite having the fewest raw reports (56).',
    testScript: `
res = []
expected = [2.0, 5.0, 2.0, 7.0]
rates_ok = 'adr_rates' in globals() and len(adr_rates) == 4 and all(abs(a - b) < 1e-4 for a, b in zip(adr_rates, expected))
res.append({'name': 'Normalized ADR rates exact', 'passed': rates_ok, 'message': f'adr_rates = {adr_rates}' if rates_ok else 'Expected adr_rates = [2.0, 5.0, 2.0, 7.0].'})
has_fig = __captured_figures_count__ >= 1
ax = __captured_meta__[0]['axes'][0] if has_fig and __captured_meta__[0]['axes'] else {}
bars_ok = ax.get('num_patches', 0) == 4
res.append({'name': '4 bars plotted', 'passed': bars_ok, 'message': 'Bar chart with 4 bars rendered.' if bars_ok else 'Plot 4 bars using plt.bar(drugs, adr_rates).'})
has_yl = bool(ax.get('ylabel', '').strip())
res.append({'name': 'Y-axis labeled', 'passed': has_yl, 'message': f"Y label: {ax.get('ylabel')}" if has_yl else 'Add a descriptive plt.ylabel().'})
__test_results__ = res
`,
  },
  {
    id: 'ex-int-3',
    title: 'Fix Incorrect savefig()/show() Order & Misplaced Figure Size',
    chapterNumber: 6,
    difficulty: 'Intermediate',
    type: 'find-error',
    problemStatement:
      'This script is supposed to save a UV-Vis calibration scatter plot to "uv_calibration.png" at 150 DPI before displaying it, with figure size (7.5, 4.2). However, the saved PNG is blank and plt.figure() opens an extra empty chart! Fix the sequence of Matplotlib calls.',
    expectedCharacteristics: [
      'Only 1 figure is generated (not 2)',
      'plt.savefig("uv_calibration.png", ...) is called BEFORE plt.show()',
      'Scatter plot contains 5 calibration standards with axis labels',
    ],
    starterCode: `import matplotlib.pyplot as plt

conc = [2, 4, 6, 8, 10]
absorbance = [0.12, 0.24, 0.35, 0.48, 0.60]

plt.scatter(conc, absorbance, color='#0f2b4c', s=70)
plt.figure(figsize=(7.5, 4.2))  # BUG: Called AFTER plt.scatter()!
plt.xlabel("Concentration (µg/mL)")
plt.ylabel("Absorbance (AU)")
plt.title("UV-Vis Calibration Curve")
plt.grid(True)
plt.show()
plt.savefig("uv_calibration.png", dpi=150)  # BUG: Called AFTER plt.show()!`,
    hints: [
      'Move plt.figure(figsize=(7.5, 4.2)) to the TOP before plt.scatter(...).',
      'Move plt.savefig("uv_calibration.png", dpi=150) ABOVE plt.show().',
    ],
    solutionCode: `import matplotlib.pyplot as plt

conc = [2, 4, 6, 8, 10]
absorbance = [0.12, 0.24, 0.35, 0.48, 0.60]

plt.figure(figsize=(7.5, 4.2))
plt.scatter(conc, absorbance, color='#0f2b4c', s=70)
plt.xlabel("Concentration (µg/mL)")
plt.ylabel("Absorbance (AU)")
plt.title("UV-Vis Calibration Curve")
plt.grid(True)
plt.savefig("uv_calibration.png", dpi=150, bbox_inches='tight')
plt.show()`,
    solutionExplanation:
      'Calling plt.figure() first sets dimensions for the active canvas; calling plt.savefig() before plt.show() exports the populated figure before plt.show() clears it.',
    testScript: `
res = []
one_fig = __captured_figures_count__ == 1
res.append({'name': 'Single clean figure (no extra empty canvas)', 'passed': one_fig, 'message': 'Exactly 1 figure produced.' if one_fig else f'Produced {__captured_figures_count__} figures; call plt.figure() BEFORE plt.scatter().'})
ax = __captured_meta__[0]['axes'][0] if __captured_figures_count__ >= 1 and __captured_meta__[0]['axes'] else {}
has_scatter = ax.get('num_collections', 0) >= 1 and bool(ax.get('xlabel', '').strip())
res.append({'name': 'Scatter points and labels on same axes', 'passed': has_scatter, 'message': 'Scatter plot and axis labels are aligned on Figure 1.' if has_scatter else 'Ensure plt.scatter() and plt.xlabel() apply to the same figure.'})
import os
saved_ok = 'uv_calibration.png' in __workdir_files__ and os.path.getsize('uv_calibration.png') > 6000
res.append({'name': 'Non-blank PNG saved before show()', 'passed': saved_ok, 'message': 'uv_calibration.png saved with plot content!' if saved_ok else 'Call plt.savefig("uv_calibration.png") BEFORE plt.show() so the file is not blank.'})
__test_results__ = res
`,
  },
  {
    id: 'ex-int-4',
    title: 'Interpret ADR Bar Chart: Raw vs. Normalized Signal',
    chapterNumber: 5,
    difficulty: 'Intermediate',
    type: 'graph-interpretation',
    problemStatement:
      'Run the chart below comparing Raw ADR Reports against Normalized ADR Rates per 1,000 exposed patients, then apply the Five-Step Protocol to select the ONLY scientifically supported conclusion.',
    expectedCharacteristics: [
      'Inspect both panels carefully including Y-axis units',
      'Distinguish evidence-supported statements from unsupported causal/clinical claims',
    ],
    starterCode: '',
    hints: [
      'Notice Drug D has 210 raw reports across 140,000 patients (1.5/1,000), while Drug E has 45 raw reports across 5,000 patients (9.0/1,000).',
      'Remember Step 5: Observational ADR reporting rates identify safety signals but do NOT prove clinical causation or overall safety rankings.',
    ],
    solutionCode: '',
    solutionExplanation:
      'Option B strictly reflects the normalized plotted data without over-claiming causation. Option A falls for raw-count denominator bias; Option C leaps to an unproven clinical ban claim; Option D contradicts the normalized rate.',
    interpretationConfig: {
      chartCode: `import matplotlib.pyplot as plt

drugs = ['Drug A', 'Drug B', 'Drug C', 'Drug D', 'Drug E']
raw_reports = [180, 95, 60, 210, 45]
exposed = [90000, 19000, 7500, 140000, 5000]
rates = [(r / e) * 1000 for r, e in zip(raw_reports, exposed)]

fig, axes = plt.subplots(1, 2, figsize=(9.6, 3.8))
axes[0].bar(drugs, raw_reports, color='#64748b')
axes[0].set_title("Raw ADR Counts")
axes[0].set_ylabel("Report Count")
axes[0].grid(axis='y', alpha=0.4)

axes[1].bar(drugs, rates, color='#0d9488')
axes[1].set_title("Normalized Rate (per 1,000 Exposed)")
axes[1].set_ylabel("ADRs / 1,000 Exposed")
axes[1].grid(axis='y', alpha=0.4)
plt.tight_layout()
plt.show()`,
      question:
        'Based on the Five-Step Scientific Interpretation Protocol, which conclusion is best supported by these two charts?',
      options: [
        'Drug D is the most hazardous medication because it accumulated the highest total of 210 ADR reports.',
        'After adjusting for patient exposure, Drug E shows the highest ADR reporting rate (9.0 per 1,000 exposed), warranting further pharmacovigilance investigation.',
        'Drug E must be immediately withdrawn from hospitals because the chart proves it causes severe toxicity in 9% of patients.',
        'Drug A and Drug D have identical patient exposure sizes because both have high raw ADR counts.',
      ],
      correctIndex: 1,
    },
  },
  {
    id: 'ex-adv-1',
    title: 'Dissolution Profile Comparison with 80% Threshold & Time-Point Delta',
    chapterNumber: 4,
    difficulty: 'Advanced',
    type: 'write-program',
    problemStatement:
      'Compare Formulation A and Formulation B dissolution curves over 60 minutes. Plot both series with distinct colors, line styles, and markers, add a horizontal 80% reference line using plt.axhline(80, ...), include legend/labels/grid, and compute variables diff_15 and diff_30 representing (Form A − Form B) at 15 min and 30 min.',
    datasetSummary: {
      columns: ['Time (min)', 'Formulation A (%)', 'Formulation B (%)'],
      rows: [
        [0, 0, 0],
        [5, 24, 14],
        [10, 48, 29],
        [15, 68, 44],
        [30, 86, 65],
        [45, 94, 79],
        [60, 97, 88],
      ],
    },
    expectedCharacteristics: [
      'diff_15 == 24 and diff_30 == 21',
      'At least 3 lines on axes (Form A, Form B, and 80% reference line)',
      'Legend, X/Y labels with units, and title present',
    ],
    starterCode: `import matplotlib.pyplot as plt

time_min = [0, 5, 10, 15, 30, 45, 60]
form_a = [0, 24, 48, 68, 86, 94, 97]
form_b = [0, 14, 29, 44, 65, 79, 88]

# 1. Calculate diff_15 and diff_30 (Form A - Form B)

# 2. Plot both formulations + 80% horizontal reference line with full customization
`,
    hints: [
      'Use idx_15 = time_min.index(15); diff_15 = form_a[idx_15] - form_b[idx_15] (similarly for 30).',
      'Use plt.axhline(80, color="red", linestyle="--", label="80% Reference") to add the threshold line.',
    ],
    solutionCode: `import matplotlib.pyplot as plt

time_min = [0, 5, 10, 15, 30, 45, 60]
form_a = [0, 24, 48, 68, 86, 94, 97]
form_b = [0, 14, 29, 44, 65, 79, 88]

diff_15 = form_a[time_min.index(15)] - form_b[time_min.index(15)]
diff_30 = form_a[time_min.index(30)] - form_b[time_min.index(30)]
print(f"Difference at 15 min: +{diff_15}% | Difference at 30 min: +{diff_30}%")

plt.figure(figsize=(8, 4.5))
plt.plot(time_min, form_a, marker='o', color='#0d9488', linewidth=2.2, label='Formulation A')
plt.plot(time_min, form_b, marker='^', linestyle='--', color='#0f2b4c', linewidth=2.2, label='Formulation B')
plt.axhline(80, color='#dc2626', linestyle=':', linewidth=1.8, label='80% Dissolution Reference')

plt.xlabel("Time (minutes)")
plt.ylabel("Cumulative Drug Dissolved (%)")
plt.title("Dissolution Profile Comparison: Formulation A vs. B")
plt.ylim(0, 105)
plt.legend(loc='lower right')
plt.grid(True, alpha=0.5)
plt.show()`,
    solutionExplanation:
      'Formulation A dissolves substantially faster (+24% at 15 min, +21% at 30 min) and exceeds the 80% dissolution benchmark before 30 minutes, whereas Formulation B crosses 80% after 45 minutes.',
    testScript: `
res = []
d15_ok = 'diff_15' in globals() and diff_15 == 24
res.append({'name': 'diff_15 == 24', 'passed': d15_ok, 'message': 'diff_15 = 24%' if d15_ok else 'Compute diff_15 = form_a[idx15] - form_b[idx15] (expected 24).'})
d30_ok = 'diff_30' in globals() and diff_30 == 21
res.append({'name': 'diff_30 == 21', 'passed': d30_ok, 'message': 'diff_30 = 21%' if d30_ok else 'Compute diff_30 = form_a[idx30] - form_b[idx30] (expected 21).'})
has_fig = __captured_figures_count__ >= 1
ax = __captured_meta__[0]['axes'][0] if has_fig and __captured_meta__[0]['axes'] else {}
lines_ok = ax.get('num_lines', 0) >= 3
res.append({'name': '2 curves + 80% reference line plotted', 'passed': lines_ok, 'message': f"{ax.get('num_lines', 0)} line elements rendered." if lines_ok else 'Plot Formulation A, Formulation B, and plt.axhline(80, ...).'})
leg_ok = ax.get('has_legend', False) and len(ax.get('legend_labels', [])) >= 2
res.append({'name': 'Legend includes formulations', 'passed': leg_ok, 'message': f"Legend: {ax.get('legend_labels')}" if leg_ok else 'Include label="..." and plt.legend().'})
__test_results__ = res
`,
  },
  {
    id: 'ex-adv-2',
    title: 'Box Plot IQR Calculation & Outlier Detection in QC Batches',
    chapterNumber: 5,
    difficulty: 'Advanced',
    type: 'write-program',
    problemStatement:
      'Analyze Batch C disintegration times using NumPy and Matplotlib. Compute q1, q3, iqr, upper_fence (Q3 + 1.5 × IQR), and a list named outliers containing all values exceeding upper_fence. Then plot a labeled box plot of all three batches.',
    datasetSummary: {
      columns: ['Batch', 'Disintegration Times (min)'],
      rows: [
        ['Batch A', '6.2, 6.5, 6.8, 7.0, 7.1, 7.4, 7.6'],
        ['Batch B', '7.8, 8.1, 8.5, 8.9, 9.2, 9.5, 9.8'],
        ['Batch C', '8.1, 8.4, 8.7, 9.0, 9.2, 9.6, 14.8'],
      ],
    },
    expectedCharacteristics: [
      'q1, q3, iqr, and upper_fence accurately calculated for Batch C',
      'outliers equals [14.8]',
      'Side-by-side box plot for Batch A, B, and C rendered with Y-axis label',
    ],
    starterCode: `import numpy as np
import matplotlib.pyplot as plt

batch_a = [6.2, 6.5, 6.8, 7.0, 7.1, 7.4, 7.6]
batch_b = [7.8, 8.1, 8.5, 8.9, 9.2, 9.5, 9.8]
batch_c = [8.1, 8.4, 8.7, 9.0, 9.2, 9.6, 14.8]

# 1. Calculate q1, q3, iqr, upper_fence, and outliers for batch_c

# 2. Render a box plot comparing Batch A, Batch B, and Batch C
`,
    hints: [
      'Use q1, q3 = np.percentile(batch_c, [25, 75]) and iqr = q3 - q1.',
      'upper_fence = q3 + 1.5 * iqr, then outliers = [x for x in batch_c if x > upper_fence].',
      'Call plt.boxplot([batch_a, batch_b, batch_c], labels=["Batch A", "Batch B", "Batch C"]).',
    ],
    solutionCode: `import numpy as np
import matplotlib.pyplot as plt

batch_a = [6.2, 6.5, 6.8, 7.0, 7.1, 7.4, 7.6]
batch_b = [7.8, 8.1, 8.5, 8.9, 9.2, 9.5, 9.8]
batch_c = [8.1, 8.4, 8.7, 9.0, 9.2, 9.6, 14.8]

q1, q3 = np.percentile(batch_c, [25, 75])
iqr = q3 - q1
upper_fence = q3 + 1.5 * iqr
outliers = [x for x in batch_c if x > upper_fence]

print(f"Batch C -> Q1={q1:.2f}, Q3={q3:.2f}, IQR={iqr:.2f}, Upper Fence={upper_fence:.2f}")
print("Detected Outliers:", outliers)

plt.figure(figsize=(7.5, 4.3))
plt.boxplot([batch_a, batch_b, batch_c], labels=['Batch A', 'Batch B', 'Batch C'], patch_artist=True)
plt.ylabel("Disintegration Time (minutes)")
plt.title("Tablet Disintegration Time Box Plot Across 3 Batches")
plt.grid(axis='y', linestyle='--', alpha=0.5)
plt.show()`,
    solutionExplanation:
      'For Batch C, Q1 = 8.55, Q3 = 9.40, IQR = 0.85, and Upper Fence = 10.675 min. Therefore 14.8 min exceeds the upper fence and is flagged as a statistical outlier requiring QC root-cause investigation.',
    testScript: `
res = []
exp_q1, exp_q3 = np.percentile(batch_c, [25, 75])
exp_iqr = exp_q3 - exp_q1
iqr_ok = 'iqr' in globals() and abs(float(iqr) - exp_iqr) < 0.05
res.append({'name': 'Batch C IQR computed', 'passed': iqr_ok, 'message': f'IQR = {iqr:.2f} min' if iqr_ok else f'Expected IQR ≈ {exp_iqr:.2f}.'})
out_ok = 'outliers' in globals() and list(outliers) == [14.8]
res.append({'name': 'Outlier [14.8] detected', 'passed': out_ok, 'message': 'Correctly detected outlier [14.8].' if out_ok else 'Expected outliers = [14.8].'})
has_fig = __captured_figures_count__ >= 1
ax = __captured_meta__[0]['axes'][0] if has_fig and __captured_meta__[0]['axes'] else {}
box_ok = (ax.get('num_lines', 0) >= 12 or ax.get('num_patches', 0) >= 3) and bool(ax.get('ylabel', '').strip())
res.append({'name': '3-batch box plot rendered', 'passed': box_ok, 'message': 'Box plot for all 3 batches rendered with Y-axis label.' if box_ok else 'Render plt.boxplot([batch_a, batch_b, batch_c], ...) with plt.ylabel().'})
__test_results__ = res
`,
  },
  {
    id: 'ex-adv-3',
    title: 'Interpret Oral vs. IV Pharmacokinetic Curve',
    chapterNumber: 5,
    difficulty: 'Advanced',
    type: 'graph-interpretation',
    problemStatement:
      'Execute the comparative Oral vs. IV Bolus concentration-time graph below and select the most scientifically accurate interpretation.',
    expectedCharacteristics: [
      'Compare Tmax and Cmax across both curves',
      'Recognize why IV bolus starts at peak concentration while Oral starts at zero',
    ],
    starterCode: '',
    hints: [
      'Inspect t = 0 h: IV starts at 12.0 mg/L (immediate vascular entry), while Oral starts at 0.0 mg/L and peaks at 6.8 mg/L at t = 2 h.',
      'Notice the curves converge near 6–8 hours during the elimination phase.',
    ],
    solutionCode: '',
    solutionExplanation:
      'IV bolus bypasses GI absorption so its observed Cmax (12.0 mg/L) occurs immediately at Tmax = 0 h. Oral administration requires absorption, yielding a delayed peak (Cmax = 6.8 mg/L at Tmax = 2 h).',
    interpretationConfig: {
      chartCode: `import matplotlib.pyplot as plt

time = [0, 1, 2, 3, 4, 6, 8]
oral = [0.0, 3.5, 6.8, 6.1, 4.5, 2.3, 1.1]
iv = [12.0, 9.2, 7.1, 5.4, 4.1, 2.4, 1.4]

plt.figure(figsize=(7.5, 4.0))
plt.plot(time, oral, marker='o', color='#0d9488', linewidth=2.2, label='Oral')
plt.plot(time, iv, marker='s', linestyle='--', color='#0f2b4c', linewidth=2.2, label='IV Bolus')
plt.xlabel("Time (hours)")
plt.ylabel("Plasma Concentration (mg/L)")
plt.title("Oral vs. IV Bolus Concentration-Time Profile")
plt.legend()
plt.grid(True, linestyle=':', alpha=0.6)
plt.show()`,
      question:
        'Which pharmacokinetic statement accurately interprets the plotted Oral and IV Bolus concentration-time curves?',
      options: [
        'Both routes exhibit an absorption phase peaking at 2 hours post-dose.',
        'The IV bolus curve achieves immediate maximum plasma concentration (12.0 mg/L at t = 0 h) without an absorption phase, whereas the oral curve rises from 0 mg/L to an observed Cmax of 6.8 mg/L at Tmax = 2 h.',
        'The oral route delivers higher immediate plasma exposure than the IV route at every sampling point.',
        'The chart proves that the oral tablet has 100% absolute bioavailability and zero first-pass metabolism.',
      ],
      correctIndex: 1,
    },
  },
];
