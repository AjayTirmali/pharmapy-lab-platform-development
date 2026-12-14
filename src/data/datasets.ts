import type { PharmaDataset } from '../types';

export const PHARMA_DATASETS: PharmaDataset[] = [
  {
    id: 'drug-conc-time',
    name: 'Drug Concentration Over Time (Single Oral Dose)',
    category: 'Pharmacokinetics',
    description:
      'Plasma concentration measurements following a single oral dose of a model analgesic over a 5-hour sampling interval.',
    sourceNotice: 'Synthetic educational dataset for undergraduate Python & Biopharmaceutics practice (not clinical patient data).',
    unitSummary: 'Time in hours (h); Plasma Concentration in mg/L',
    columns: ['Time (h)', 'Concentration (mg/L)'],
    rows: [
      [0, 0.0],
      [1, 3.0],
      [2, 6.0],
      [3, 5.0],
      [4, 3.0],
      [5, 1.0],
    ],
    pythonStarterCode: `import matplotlib.pyplot as plt

# Synthetic educational dataset: Single oral dose plasma profile
time = [0, 1, 2, 3, 4, 5]
concentration = [0, 3, 6, 5, 3, 1]

cmax = max(concentration)
tmax = time[concentration.index(cmax)]
print(f"Observed Cmax = {cmax} mg/L at Tmax = {tmax} hours")

plt.figure(figsize=(7, 4.2))
plt.plot(time, concentration, marker='o', color='#0d9488', linewidth=2.2, label='Plasma Concentration')
plt.scatter([tmax], [cmax], color='#dc2626', zorder=5, s=75, label=f'Cmax ({cmax} mg/L)')

plt.xlabel("Time (hours)")
plt.ylabel("Drug Concentration (mg/L)")
plt.title("Drug Concentration-Time Profile (Synthetic Educational Data)")
plt.legend()
plt.grid(True, linestyle='--', alpha=0.5)
plt.show()`,
  },
  {
    id: 'oral-vs-iv',
    name: 'Oral vs. Intravenous (IV) Bolus Administration',
    category: 'Pharmacokinetics',
    description:
      'Comparative plasma drug concentration profiles for an equivalent dose given by Oral tablet versus IV bolus injection over 8 hours.',
    sourceNotice: 'Synthetic educational dataset illustrating route-of-administration differences in Unit V (not clinical evidence).',
    unitSummary: 'Time in hours (h); Oral & IV Concentrations in mg/L',
    columns: ['Time (h)', 'Oral Conc (mg/L)', 'IV Bolus Conc (mg/L)'],
    rows: [
      [0, 0.0, 12.0],
      [1, 3.5, 9.2],
      [2, 6.8, 7.1],
      [3, 6.1, 5.4],
      [4, 4.5, 4.1],
      [6, 2.3, 2.4],
      [8, 1.1, 1.4],
    ],
    pythonStarterCode: `import matplotlib.pyplot as plt

# Synthetic educational dataset: Oral vs IV Bolus administration
time = [0, 1, 2, 3, 4, 6, 8]
oral_conc = [0.0, 3.5, 6.8, 6.1, 4.5, 2.3, 1.1]
iv_conc = [12.0, 9.2, 7.1, 5.4, 4.1, 2.4, 1.4]

oral_cmax = max(oral_conc)
oral_tmax = time[oral_conc.index(oral_cmax)]
iv_cmax = max(iv_conc)
iv_tmax = time[iv_conc.index(iv_cmax)]

print(f"Oral:     Cmax = {oral_cmax} mg/L at Tmax = {oral_tmax} h")
print(f"IV Bolus: Cmax = {iv_cmax} mg/L at Tmax = {iv_tmax} h")

plt.figure(figsize=(8, 4.5))
plt.plot(time, oral_conc, marker='o', color='#0d9488', linewidth=2.2, label='Oral Administration')
plt.plot(time, iv_conc, marker='s', linestyle='--', color='#0f2b4c', linewidth=2.2, label='IV Bolus Administration')

plt.annotate(
    f'Oral Peak\\nCmax={oral_cmax} mg/L\\nTmax={oral_tmax} h',
    xy=(oral_tmax, oral_cmax),
    xytext=(oral_tmax + 1.1, oral_cmax + 1.8),
    arrowprops=dict(arrowstyle='->', color='#0d9488', lw=1.4),
    fontsize=9,
    bbox=dict(boxstyle='round,pad=0.3', fc='#f0fdfa', ec='#0d9488')
)

plt.xlabel("Time (hours)")
plt.ylabel("Plasma Concentration (mg/L)")
plt.title("Oral vs. IV Bolus Concentration-Time Curves")
plt.legend()
plt.grid(True, linestyle=':', alpha=0.6)
plt.show()`,
  },
  {
    id: 'tablet-weight-variation',
    name: 'Tablet Weight Variation (Quality Control Batch)',
    category: 'Quality Control',
    description:
      'Individual weights of 20 compressed tablets sampled from a 500 mg tablet production batch for uniformity of mass assessment.',
    sourceNotice: 'Synthetic educational dataset for QC histogram and box plot instruction (not actual manufacturing batch data).',
    unitSummary: 'Tablet Index (1-20); Individual Tablet Mass in mg',
    columns: ['Tablet #', 'Weight (mg)', 'Deviation from 500 mg'],
    rows: [
      [1, 498.2, -1.8],
      [2, 501.4, 1.4],
      [3, 499.6, -0.4],
      [4, 503.1, 3.1],
      [5, 496.8, -3.2],
      [6, 500.5, 0.5],
      [7, 502.2, 2.2],
      [8, 497.9, -2.1],
      [9, 504.0, 4.0],
      [10, 499.1, -0.9],
      [11, 501.0, 1.0],
      [12, 495.5, -4.5],
      [13, 500.8, 0.8],
      [14, 502.7, 2.7],
      [15, 498.6, -1.4],
      [16, 499.9, -0.1],
      [17, 503.5, 3.5],
      [18, 497.2, -2.8],
      [19, 501.8, 1.8],
      [20, 500.2, 0.2],
    ],
    pythonStarterCode: `import numpy as np
import matplotlib.pyplot as plt

# Synthetic educational QC dataset: 20 tablet weights (mg)
weights = [
    498.2, 501.4, 499.6, 503.1, 496.8,
    500.5, 502.2, 497.9, 504.0, 499.1,
    501.0, 495.5, 500.8, 502.7, 498.6,
    499.9, 503.5, 497.2, 501.8, 500.2
]

mean_wt = np.mean(weights)
std_wt = np.std(weights, ddof=1)
print(f"Mean Weight: {mean_wt:.2f} mg | SD: {std_wt:.2f} mg")
print(f"Min: {min(weights)} mg | Max: {max(weights)} mg")

plt.figure(figsize=(7.5, 4.2))
plt.hist(weights, bins=6, color='#0d9488', edgecolor='#0f2b4c', alpha=0.85)
plt.axvline(mean_wt, color='#dc2626', linestyle='--', linewidth=1.8, label=f'Mean = {mean_wt:.2f} mg')

plt.xlabel("Tablet Weight (mg)")
plt.ylabel("Frequency (Number of Tablets)")
plt.title("Tablet Weight Distribution (QC Histogram)")
plt.legend()
plt.grid(axis='y', linestyle='--', alpha=0.5)
plt.show()`,
  },
  {
    id: 'uv-absorbance-conc',
    name: 'UV-Vis Absorbance vs. Concentration (Beer-Lambert Law)',
    category: 'Analytical Chemistry',
    description:
      'Calibration standard solutions measured at lambda_max = 257 nm to demonstrate linear correlation between concentration and absorbance.',
    sourceNotice: 'Synthetic educational dataset illustrating Beer-Lambert calibration curves (not actual laboratory instrument data).',
    unitSummary: 'Standard Concentration in ug/mL; Absorbance (AU)',
    columns: ['Concentration (ug/mL)', 'Absorbance (AU)'],
    rows: [
      [2, 0.112],
      [4, 0.228],
      [6, 0.341],
      [8, 0.455],
      [10, 0.572],
      [12, 0.684],
      [14, 0.798],
    ],
    pythonStarterCode: `import numpy as np
import matplotlib.pyplot as plt

# Synthetic educational dataset: UV-Vis Calibration Curve
conc = np.array([2, 4, 6, 8, 10, 12, 14])
absorbance = np.array([0.112, 0.228, 0.341, 0.455, 0.572, 0.684, 0.798])

slope, intercept = np.polyfit(conc, absorbance, 1)
r_value = np.corrcoef(conc, absorbance)[0, 1]
print(f"Linear Fit: A = {slope:.4f} * C + {intercept:.4f}")
print(f"Correlation Coefficient (r): {r_value:.5f} | R^2: {r_value**2:.5f}")

plt.figure(figsize=(7.5, 4.3))
plt.scatter(conc, absorbance, color='#0f2b4c', s=65, label='Measured Standards')
plt.plot(conc, slope * conc + intercept, color='#0d9488', linestyle='--', linewidth=2, label=f'Best Fit (R²={r_value**2:.4f})')

plt.xlabel("Standard Concentration (µg/mL)")
plt.ylabel("UV Absorbance (AU)")
plt.title("Beer-Lambert Calibration Curve (λmax = 257 nm)")
plt.legend()
plt.grid(True, linestyle=':', alpha=0.6)
plt.show()`,
  },
  {
    id: 'adr-reporting',
    name: 'ADR Reports & Exposed Patient Populations',
    category: 'Pharmacovigilance',
    description:
      'Comparison of raw Adverse Drug Reaction (ADR) report counts versus normalized ADR reporting rates per 1,000 exposed patients across five drugs.',
    sourceNotice: 'Synthetic educational dataset demonstrating why raw ADR counts can mislead without denominator normalization.',
    unitSummary: 'Raw Reports (count); Exposed Patients (count); Rate (per 1,000 exposed)',
    columns: ['Drug', 'Raw ADR Reports', 'Exposed Patients', 'Rate / 1,000 Patients'],
    rows: [
      ['Drug A', 180, 90000, 2.0],
      ['Drug B', 95, 19000, 5.0],
      ['Drug C', 60, 7500, 8.0],
      ['Drug D', 210, 140000, 1.5],
      ['Drug E', 45, 5000, 9.0],
    ],
    pythonStarterCode: `import matplotlib.pyplot as plt

# Synthetic educational pharmacovigilance dataset
drugs = ['Drug A', 'Drug B', 'Drug C', 'Drug D', 'Drug E']
raw_reports = [180, 95, 60, 210, 45]
exposed_patients = [90000, 19000, 7500, 140000, 5000]

# Normalize per 1,000 exposed patients
adr_rate_per_1000 = [(r / e) * 1000 for r, e in zip(raw_reports, exposed_patients)]

for d, r, e, rate in zip(drugs, raw_reports, exposed_patients, adr_rate_per_1000):
    print(f"{d}: {r} reports / {e:,} exposed => {rate:.2f} per 1,000 patients")

fig, axes = plt.subplots(1, 2, figsize=(10.5, 4.2))

axes[0].bar(drugs, raw_reports, color='#64748b')
axes[0].set_title("Raw ADR Report Counts (Misleading)")
axes[0].set_ylabel("Number of ADR Reports")
axes[0].grid(axis='y', linestyle='--', alpha=0.5)

axes[1].bar(drugs, adr_rate_per_1000, color='#0d9488')
axes[1].set_title("Normalized ADR Rate (per 1,000 Exposed)")
axes[1].set_ylabel("ADRs per 1,000 Exposed Patients")
axes[1].grid(axis='y', linestyle='--', alpha=0.5)

plt.tight_layout()
plt.show()`,
  },
  {
    id: 'dissolution-profiles',
    name: 'Drug Dissolution Profiles (Formulation A vs. Formulation B)',
    category: 'Biopharmaceutics',
    description:
      'Cumulative percentage of active pharmaceutical ingredient (API) dissolved over 60 minutes comparing an immediate-release test tablet vs. reference formulation.',
    sourceNotice: 'Synthetic educational dataset for in-vitro dissolution curve visualization and 80% threshold evaluation.',
    unitSummary: 'Time in minutes (min); Cumulative Drug Dissolved in %',
    columns: ['Time (min)', 'Formulation A (%)', 'Formulation B (%)', 'Difference (A - B %)'],
    rows: [
      [0, 0, 0, 0],
      [5, 24, 14, 10],
      [10, 48, 29, 19],
      [15, 68, 44, 24],
      [30, 86, 65, 21],
      [45, 94, 79, 15],
      [60, 97, 88, 9],
    ],
    pythonStarterCode: `import matplotlib.pyplot as plt

# Synthetic educational dissolution dataset
time_min = [0, 5, 10, 15, 30, 45, 60]
form_a = [0, 24, 48, 68, 86, 94, 97]
form_b = [0, 14, 29, 44, 65, 79, 88]

print("Time (min) | Form A (%) | Form B (%) | Diff (A - B)")
for t, a, b in zip(time_min, form_a, form_b):
    print(f"{t:>10} | {a:>10} | {b:>10} | {a - b:>+11}%")

plt.figure(figsize=(8, 4.5))
plt.plot(time_min, form_a, marker='o', color='#0d9488', linewidth=2.2, label='Formulation A (Fast Release)')
plt.plot(time_min, form_b, marker='^', linestyle='--', color='#0f2b4c', linewidth=2.2, label='Formulation B (Slower Release)')
plt.axhline(80, color='#dc2626', linestyle=':', linewidth=1.8, label='80% Dissolution Reference')

plt.xlabel("Time (minutes)")
plt.ylabel("Cumulative Drug Dissolved (%)")
plt.title("In-Vitro Dissolution Profiles: Formulation A vs. B")
plt.ylim(0, 105)
plt.legend(loc='lower right')
plt.grid(True, linestyle='--', alpha=0.5)
plt.show()`,
  },
  {
    id: 'disintegration-times',
    name: 'Tablet Disintegration Times Across 3 Batches',
    category: 'Quality Control',
    description:
      'Disintegration time measurements (in minutes) across three tablet batches, including a potential outlier in Batch C for box plot IQR analysis.',
    sourceNotice: 'Synthetic educational dataset for box plot quartiles, IQR, and outlier detection.',
    unitSummary: 'Disintegration Time in minutes (min) for Batches A, B, and C',
    columns: ['Sample #', 'Batch A (min)', 'Batch B (min)', 'Batch C (min)'],
    rows: [
      [1, 6.2, 7.8, 8.1],
      [2, 6.5, 8.1, 8.4],
      [3, 6.8, 8.5, 8.7],
      [4, 7.0, 8.9, 9.0],
      [5, 7.1, 9.2, 9.2],
      [6, 7.4, 9.5, 9.6],
      [7, 7.6, 9.8, 14.8],
    ],
    pythonStarterCode: `import numpy as np
import matplotlib.pyplot as plt

# Synthetic educational dataset: Tablet disintegration times (minutes)
batch_a = [6.2, 6.5, 6.8, 7.0, 7.1, 7.4, 7.6]
batch_b = [7.8, 8.1, 8.5, 8.9, 9.2, 9.5, 9.8]
batch_c = [8.1, 8.4, 8.7, 9.0, 9.2, 9.6, 14.8]  # 14.8 min is an outlier

for name, data in [("Batch A", batch_a), ("Batch B", batch_b), ("Batch C", batch_c)]:
    q1, med, q3 = np.percentile(data, [25, 50, 75])
    iqr = q3 - q1
    print(f"{name}: Q1={q1:.2f}, Median={med:.2f}, Q3={q3:.2f}, IQR={iqr:.2f}")

plt.figure(figsize=(7.5, 4.4))
plt.boxplot([batch_a, batch_b, batch_c], labels=['Batch A', 'Batch B', 'Batch C'], patch_artist=True,
            boxprops=dict(facecolor='#ccfbf1', color='#0f2b4c'),
            medianprops=dict(color='#dc2626', linewidth=2))

plt.ylabel("Disintegration Time (minutes)")
plt.title("Tablet Disintegration Time Comparison (Box Plot)")
plt.grid(axis='y', linestyle='--', alpha=0.5)
plt.show()`,
  },
];
