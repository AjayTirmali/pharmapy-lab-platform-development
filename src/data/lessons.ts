import type { Chapter } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    id: 'ch-1',
    number: 1,
    title: 'Introduction to Matplotlib',
    summary:
      'Foundations of Python data visualization using matplotlib.pyplot, understanding Figure/Axes anatomy, and building your first drug concentration plot.',
    lessons: [
      {
        id: 'ch1-l1',
        chapterId: 'ch-1',
        chapterNumber: 1,
        title: 'What is Matplotlib & Why Use It?',
        subtitle: 'Understanding matplotlib.pyplot, installation, and importing conventions',
        estimatedMinutes: 6,
        definition:
          'Matplotlib is an open-source, comprehensive 2D (and basic 3D) plotting library for Python that enables scientists, pharmacists, and data analysts to create publication-quality static, animated, and interactive visualizations.',
        simpleExplanation: [
          'Raw pharmaceutical datasets—such as plasma drug levels, tablet weight measurements, or adverse event reports—are difficult to interpret as long columns of numbers. Matplotlib converts numerical lists and NumPy arrays into clear visual charts.',
          'The submodule matplotlib.pyplot provides a simple, state-based plotting interface (similar to MATLAB) where sequential function calls build a chart step by step: plot data, label axes, add a title, enable a grid, and display the figure.',
          'By universal convention in Python data science, we import the plotting interface using the alias plt: import matplotlib.pyplot as plt. Inside PharmaPy Lab, Matplotlib runs directly inside your web browser via WebAssembly—no local pip installation is needed!',
        ],
        whenAndWhy: [
          'Visualizing pharmacokinetic trends (e.g., drug absorption and elimination over time).',
          'Checking quality control distributions (e.g., tablet weight uniformity across a batch).',
          'Detecting measurement outliers, calibration linearity, and formulation differences rapidly.',
          'Exporting crisp, high-resolution figures (PNG, SVG, PDF) for laboratory reports and research papers.',
        ],
        syntax: `# Local Python terminal installation (not required in PharmaPy Lab):
# pip install matplotlib

# Standard Python import statement:
import matplotlib.pyplot as plt`,
        parameters: [
          {
            parameter: 'import matplotlib.pyplot as plt',
            description: 'Imports the pyplot module using the standard short alias plt.',
            example: 'plt.plot(x, y)',
          },
          {
            parameter: 'pip install matplotlib',
            description: 'Command-line instruction used on desktop computers to install Matplotlib.',
            example: 'pip install matplotlib numpy',
          },
        ],
        pharmaceuticalApplication:
          'Used across pharmaceutics, pharmacology, pharmacovigilance, and analytical chemistry to visualize concentration-time curves, dissolution kinetics, UV-Vis calibration curves, and quality control batch statistics.',
        examPoints: [
          'Matplotlib was originally developed by John D. Hunter in 2003.',
          'matplotlib.pyplot is the primary procedural interface imported with alias plt.',
          'Always import matplotlib.pyplot as plt at the top of your script before calling plt.plot(), plt.hist(), etc.',
          'In desktop Python environments, missing Matplotlib triggers a ModuleNotFoundError until installed via pip.',
        ],
        codeExamples: [
          {
            id: 'ch1-l1-ex1',
            title: 'Verify Matplotlib & Plot Simple Dose-Response Points',
            description: 'Run this snippet in your browser to verify Matplotlib version and generate a clean introductory graph.',
            code: `import matplotlib
import matplotlib.pyplot as plt

print("Matplotlib version:", matplotlib.__version__)

# Synthetic educational dataset: Dose vs Response
dose_mg = [10, 20, 40, 80, 160]
response_pct = [15, 38, 66, 85, 92]

plt.plot(dose_mg, response_pct, marker='o', color='#0d9488')
plt.xlabel("Dose (mg)")
plt.ylabel("Therapeutic Response (%)")
plt.title("Basic Dose-Response Curve (Synthetic Data)")
plt.grid(True)
plt.show()`,
            expectedOutput:
              'Prints the installed Matplotlib version and displays a teal line chart with circular markers rising steeply from 15% at 10 mg and plateauing near 92% at 160 mg.',
            lineExplanations: [
              { line: 'import matplotlib', explanation: 'Imports the top-level Matplotlib package so we can check its version.' },
              { line: 'import matplotlib.pyplot as plt', explanation: 'Imports the pyplot interface under the conventional alias plt.' },
              { line: 'dose_mg = [10, 20, 40, 80, 160]', explanation: 'Defines a Python list representing X-axis drug doses in milligrams.' },
              { line: 'response_pct = [15, 38, 66, 85, 92]', explanation: 'Defines the matching Y-axis percentage response values.' },
              { line: "plt.plot(dose_mg, response_pct, marker='o', color='#0d9488')", explanation: 'Plots a line connecting each (dose, response) coordinate with circular data markers.' },
              { line: 'plt.xlabel(...) / plt.ylabel(...) / plt.title(...)', explanation: 'Adds descriptive axis labels (including units) and a chart title.' },
              { line: 'plt.grid(True)', explanation: 'Turns on background grid lines to help read numerical values accurately.' },
              { line: 'plt.show()', explanation: 'Renders and displays the finished figure.' },
            ],
          },
        ],
      },
      {
        id: 'ch1-l2',
        chapterId: 'ch-1',
        chapterNumber: 1,
        title: 'Anatomy of a Matplotlib Figure',
        subtitle: 'Understanding Figure, Axes, Axis, Title, Legend, and Grid hierarchy',
        estimatedMinutes: 7,
        specialWidget: 'anatomy-diagram',
        definition:
          'Every Matplotlib visualization is organized in an object hierarchy: the Figure is the entire canvas/window, the Axes is the individual plotting region inside the Figure, and the Axis objects control the X and Y number lines, ticks, and scales.',
        simpleExplanation: [
          'Beginners often confuse Axes (plural spelling, singular plotting area!) with Axis (a single X or Y number line). Remember: one Figure can hold one or more Axes (subplots), and each Axes has two (or three) Axis objects (X-axis and Y-axis).',
          'The Title sits above the Axes to summarize what the chart shows. The Legend identifies multiple plotted series by their color, line style, or marker symbol.',
          'Explore the interactive anatomy diagram below—click any label to inspect its role and exact Python command.',
        ],
        whenAndWhy: [
          'Knowing the Figure vs. Axes distinction is essential when creating multi-panel comparison plots (e.g., Raw vs. Normalized ADR charts side by side).',
          'Helps debug layout problems such as clipped labels, missing legends, or overlapping subplots.',
        ],
        syntax: `fig, ax = plt.subplots(figsize=(7, 4))
ax.plot(x, y, label="Series A")
ax.set_title("Chart Title")
ax.set_xlabel("X-Axis Label (units)")
ax.set_ylabel("Y-Axis Label (units)")
ax.legend()
ax.grid(True)
plt.show()`,
        parameters: [
          { parameter: 'Figure', description: 'The top-level container holding all subplots, titles, and canvas dimensions.', example: 'plt.figure(figsize=(8, 4))' },
          { parameter: 'Axes', description: 'The actual plot area where data curves, bars, or points are drawn.', example: 'fig, ax = plt.subplots()' },
          { parameter: 'Axis', description: 'The X-axis or Y-axis number line managing ticks, limits, and scales.', example: 'plt.xlabel("Time (h)")' },
          { parameter: 'Title', description: 'Descriptive heading placed at the top of the Axes.', example: 'plt.title("PK Profile")' },
          { parameter: 'Legend', description: 'Key box mapping curve colors/markers to dataset names.', example: 'plt.legend()' },
        ],
        pharmaceuticalApplication:
          'In laboratory publications, a single Figure often contains multiple Axes—for example, Panel A showing Oral plasma concentration and Panel B showing Urinary drug excretion.',
        examPoints: [
          'Distinguish clearly between Figure (entire window/image), Axes (plot area), and Axis (X or Y number line).',
          'A Figure can contain multiple Axes created with plt.subplots(rows, cols).',
          'plt.legend() only displays entries for plots that include a label="..." argument.',
        ],
        codeExamples: [
          {
            id: 'ch1-l2-ex1',
            title: 'Figure, Axes, Title, Legend & Grid in Action',
            code: `import matplotlib.pyplot as plt

time = [0, 1, 2, 4, 6, 8]
batch_1 = [0, 2.8, 5.4, 3.9, 2.1, 1.0]
batch_2 = [0, 2.1, 4.3, 4.6, 3.0, 1.6]

fig, ax = plt.subplots(figsize=(7.5, 4.2))
ax.plot(time, batch_1, marker='o', color='#0d9488', label='Immediate Release')
ax.plot(time, batch_2, marker='s', linestyle='--', color='#0f2b4c', label='Sustained Release')

ax.set_title("Comparison of Two Tablet Release Profiles")
ax.set_xlabel("Time (hours)")
ax.set_ylabel("Plasma Drug Concentration (mg/L)")
ax.legend()
ax.grid(True, linestyle=':', alpha=0.6)
plt.show()`,
            expectedOutput:
              'Displays a single Figure containing one Axes with two labeled curves, a legend box, grid lines, and labeled X and Y axes.',
            lineExplanations: [
              { line: 'fig, ax = plt.subplots(figsize=(7.5, 4.2))', explanation: 'Creates a Figure of width 7.5 inches by height 4.2 inches and one Axes object.' },
              { line: "ax.plot(..., label='Immediate Release')", explanation: 'Draws the first data series and assigns a legend label.' },
              { line: "ax.plot(..., label='Sustained Release')", explanation: 'Draws the second series with square markers and a dashed line.' },
              { line: 'ax.set_title / set_xlabel / set_ylabel', explanation: 'Sets the title and axis descriptions on the Axes object.' },
              { line: 'ax.legend()', explanation: 'Displays the legend using the labels provided in ax.plot().' },
            ],
          },
        ],
      },
      {
        id: 'ch1-l3',
        chapterId: 'ch-1',
        chapterNumber: 1,
        title: 'Basic Plotting Program',
        subtitle: 'Step-by-step walkthrough of a complete drug concentration-time script',
        estimatedMinutes: 5,
        definition:
          'A basic Matplotlib program follows a five-step workflow: (1) Import pyplot, (2) Prepare matching X and Y data sequences, (3) Call a plotting function such as plt.plot(), (4) Annotate with labels, title, and grid, and (5) Display the output using plt.show().',
        simpleExplanation: [
          'Notice how readable Python plotting code is: in just ten lines, we transform six pharmacokinetic sampling points into a clear scientific graph.',
          'Try modifying the concentration values or changing marker="o" to marker="s" directly in the code editor below and click Run Code to see the live graph update.',
        ],
        pharmaceuticalApplication:
          'Plotting plasma concentration versus time after drug administration lets pharmacists immediately identify the absorption phase (rising curve), peak concentration (Cmax at Tmax), and elimination phase (declining curve).',
        examPoints: [
          'Always verify that len(time) == len(concentration); mismatched list lengths raise a ValueError.',
          'Always include measurement units in axis labels—for example, "Time (hours)" and "Drug Concentration (mg/L)".',
          'Call plt.show() at the end of the script to render the figure.',
        ],
        codeExamples: [
          {
            id: 'ch1-l3-ex1',
            title: 'Standard Drug Concentration-Time Profile',
            description: 'Edit the numbers in the concentration list and click Run Code to observe how the curve responds.',
            code: `import matplotlib.pyplot as plt

time = [0, 1, 2, 3, 4, 5]
concentration = [0, 3, 6, 5, 3, 1]

plt.plot(time, concentration, marker='o')

plt.xlabel("Time (hours)")
plt.ylabel("Drug Concentration (mg/L)")
plt.title("Drug Concentration-Time Profile")

plt.grid(True)
plt.show()`,
            expectedOutput:
              'A line plot rising from (0, 0) to a peak of 6 mg/L at 2 hours, then falling steadily to 1 mg/L at 5 hours, with circular markers and background grid lines.',
            lineExplanations: [
              { line: 'import matplotlib.pyplot as plt', explanation: 'Loads the pyplot plotting toolkit as plt.' },
              { line: 'time = [0, 1, 2, 3, 4, 5]', explanation: 'Stores six sampling time points (in hours) for the X-axis.' },
              { line: 'concentration = [0, 3, 6, 5, 3, 1]', explanation: 'Stores six measured plasma drug concentrations (in mg/L) for the Y-axis.' },
              { line: "plt.plot(time, concentration, marker='o')", explanation: 'Creates a connected line plot with circular markers at each measured time point.' },
              { line: 'plt.xlabel("Time (hours)")', explanation: 'Labels the horizontal X-axis with variable name and unit.' },
              { line: 'plt.ylabel("Drug Concentration (mg/L)")', explanation: 'Labels the vertical Y-axis with variable name and unit.' },
              { line: 'plt.title("Drug Concentration-Time Profile")', explanation: 'Displays the descriptive title above the chart.' },
              { line: 'plt.grid(True)', explanation: 'Enables horizontal and vertical grid lines for easier visual reading.' },
              { line: 'plt.show()', explanation: 'Renders the completed graph onto the screen.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ch-2',
    number: 2,
    title: 'Types of Plots',
    summary:
      'Master the core Unit V plot types—Line Plot, Histogram, Scatter Plot, Box Plot (with quartiles & IQR), plus Bar Chart—with syntax, parameters, and pharmaceutical use cases.',
    lessons: [
      {
        id: 'ch2-l1',
        chapterId: 'ch-2',
        chapterNumber: 2,
        title: 'Line Plot — plt.plot()',
        subtitle: 'Visualizing continuous trends and time-series pharmaceutical profiles',
        estimatedMinutes: 8,
        definition:
          'A Line Plot displays data points connected by straight line segments in ordered sequence, typically showing how a continuous dependent variable (Y) changes with respect to an independent ordered variable (X) such as time.',
        simpleExplanation: [
          'Think of a line plot as connecting sequential laboratory measurements over time. Because the points are joined in order, your eye instantly perceives upward slopes (absorption or dissolution), peaks (maximum concentration), and downward slopes (elimination or degradation).',
          'Never use a line plot for unordered categorical labels (such as independent drug names); lines imply continuity between adjacent X values.',
        ],
        whenAndWhy: [
          'Showing changes over continuous time intervals (pharmacokinetic curves, stability degradation curves, dissolution profiles).',
          'Comparing two or more continuous trends on the same coordinate plane (e.g., Oral vs. IV drug profiles).',
          'Observing rates of change (steepness of slope) and peak values (Cmax, Tmax).',
        ],
        syntax: `plt.plot(x, y, color='teal', linestyle='-', marker='o', linewidth=2, label='Series Name')`,
        parameters: [
          { parameter: 'x, y', description: 'Equal-length sequences (lists or NumPy arrays) of horizontal and vertical coordinates.', example: 'time, concentration' },
          { parameter: 'color', description: 'Sets line color using named colors, shortcuts ("r", "b"), or hex codes.', example: "color='#0d9488'" },
          { parameter: 'linestyle', description: 'Line pattern: "-" solid, "--" dashed, ":" dotted, "-." dash-dot.', example: "linestyle='--'" },
          { parameter: 'marker', description: 'Symbol drawn at each data point: "o" circle, "s" square, "^" triangle, "D" diamond.', example: "marker='o'" },
          { parameter: 'linewidth', description: 'Thickness of the line in typographic points.', example: 'linewidth=2.2' },
          { parameter: 'label', description: 'Text label used by plt.legend() to identify the curve.', example: "label='Formulation A'" },
        ],
        pharmaceuticalApplication:
          'Essential for plotting plasma drug concentration-time curves, drug stability shelf-life decay, and cumulative percentage drug release in dissolution testing.',
        examPoints: [
          'plt.plot() is the default Matplotlib function for continuous sequential data.',
          'If only one list plt.plot(y) is passed, Matplotlib automatically uses indices [0, 1, 2, ...] for X.',
          'Always use markers alongside lines when sampling points are sparse so readers know where actual measurements occurred.',
        ],
        codeExamples: [
          {
            id: 'ch2-l1-ex1',
            title: 'Line Plot: Drug Stability Degradation Over Months',
            code: `import matplotlib.pyplot as plt

# Synthetic educational stability study: % Potency remaining at 25°C vs 40°C
months = [0, 3, 6, 9, 12, 18, 24]
potency_25c = [100.0, 99.4, 98.7, 98.1, 97.4, 96.2, 95.1]
potency_40c = [100.0, 97.5, 94.8, 92.0, 89.2, 84.5, 79.8]

plt.figure(figsize=(7.5, 4.2))
plt.plot(months, potency_25c, color='#0d9488', marker='o', linewidth=2, label='25°C / 60% RH')
plt.plot(months, potency_40c, color='#dc2626', marker='s', linestyle='--', linewidth=2, label='40°C / 75% RH (Accelerated)')
plt.axhline(90, color='#64748b', linestyle=':', label='90% Specification Limit')

plt.xlabel("Storage Time (months)")
plt.ylabel("Remaining Potency (%)")
plt.title("Tablet Stability Profile Under Two Storage Conditions")
plt.legend()
plt.grid(True, alpha=0.5)
plt.show()`,
            expectedOutput:
              'Two line curves starting at 100% potency: the 25°C storage curve stays safely above 95%, whereas the accelerated 40°C curve drops below the 90% specification limit near 12 months.',
            lineExplanations: [
              { line: 'months = [0, 3, 6, 9, 12, 18, 24]', explanation: 'Sampling intervals in months along the X-axis.' },
              { line: 'plt.plot(months, potency_25c, ...)', explanation: 'Plots standard room-temperature stability with solid teal line and circle markers.' },
              { line: 'plt.plot(months, potency_40c, ...)', explanation: 'Plots accelerated stability with dashed red line and square markers.' },
              { line: 'plt.axhline(90, ...)', explanation: 'Adds a horizontal reference threshold line at 90% minimum potency.' },
              { line: 'plt.legend()', explanation: 'Displays legend identifying all three plotted elements.' },
            ],
          },
        ],
      },
      {
        id: 'ch2-l2',
        chapterId: 'ch-2',
        chapterNumber: 2,
        title: 'Histogram — plt.hist()',
        subtitle: 'Examining frequency distributions of continuous laboratory measurements',
        estimatedMinutes: 8,
        definition:
          'A Histogram groups continuous numerical observations into contiguous intervals called bins and displays the frequency (count) of observations falling inside each bin using adjacent vertical bars.',
        simpleExplanation: [
          'Unlike a bar chart (which compares separate named categories with gaps between bars), a histogram shows the shape, center, and spread of ONE continuous variable—such as the weights of 20 tablets from a single production batch.',
          'The bins parameter controls how many intervals divide the data range. Too few bins hide detail; too many bins make the distribution look jagged and noisy.',
        ],
        whenAndWhy: [
          'Checking whether manufacturing measurements (tablet weight, hardness, assay %) follow a symmetric bell-shaped distribution or are skewed.',
          'Spotting bimodal distributions (two peaks), which can indicate two uncalibrated tablet press stations.',
          'Summarizing large continuous datasets quickly before parametric statistical testing.',
        ],
        syntax: `plt.hist(data, bins=8, color='#0d9488', edgecolor='black', alpha=0.8)`,
        parameters: [
          { parameter: 'x (data)', description: '1D list or NumPy array of continuous numerical measurements.', example: 'tablet_weights' },
          { parameter: 'bins', description: 'Number of equal-width intervals (integer) or explicit bin edges list.', example: 'bins=6' },
          { parameter: 'color', description: 'Fill color of the histogram bars.', example: "color='#0d9488'" },
          { parameter: 'edgecolor', description: 'Border color around each bar to visually separate adjacent bins.', example: "edgecolor='#0f2b4c'" },
          { parameter: 'alpha', description: 'Bar opacity from 0.0 (transparent) to 1.0 (opaque); useful for overlapping histograms.', example: 'alpha=0.8' },
          { parameter: 'density', description: 'If True, normalizes heights so total area equals 1 (probability density).', example: 'density=False' },
        ],
        pharmaceuticalApplication:
          'Used in Pharmaceutical Quality Control (QC) to assess tablet weight variation, capsule fill uniformity, particle size distribution, and patient serum creatinine distributions in clinical cohorts.',
        examPoints: [
          'Histograms represent continuous quantitative data; bars touch each other because bins are contiguous intervals.',
          'Bar charts represent discrete categorical data; bars are separated by gaps.',
          'Always specify edgecolor so individual bins remain clearly distinguishable.',
          'The choice of bins affects visual appearance—choose bins proportional to sample size.',
        ],
        codeExamples: [
          {
            id: 'ch2-l2-ex1',
            title: 'Histogram: Tablet Weight Variation (500 mg Batch)',
            code: `import numpy as np
import matplotlib.pyplot as plt

# Synthetic educational QC dataset: 20 tablet weights (mg)
weights = [
    498.2, 501.4, 499.6, 503.1, 496.8,
    500.5, 502.2, 497.9, 504.0, 499.1,
    501.0, 495.5, 500.8, 502.7, 498.6,
    499.9, 503.5, 497.2, 501.8, 500.2
]

print(f"Mean: {np.mean(weights):.2f} mg | Std Dev: {np.std(weights, ddof=1):.2f} mg")

plt.figure(figsize=(7.5, 4.2))
plt.hist(weights, bins=6, color='#0d9488', edgecolor='#0f2b4c', alpha=0.85)
plt.axvline(500, color='#dc2626', linestyle='--', linewidth=1.8, label='Target Weight (500 mg)')

plt.xlabel("Tablet Weight (mg)")
plt.ylabel("Frequency (Number of Tablets)")
plt.title("Distribution of Tablet Weights in QC Sample")
plt.legend()
plt.grid(axis='y', linestyle='--', alpha=0.5)
plt.show()`,
            expectedOutput:
              'Prints Mean ≈ 500.20 mg and SD ≈ 2.29 mg, then renders a 6-bin frequency histogram centered tightly around the dashed 500 mg target line.',
            lineExplanations: [
              { line: 'import numpy as np', explanation: 'Imports NumPy to compute sample mean and standard deviation.' },
              { line: 'weights = [...]', explanation: 'Stores 20 individual tablet mass readings in milligrams.' },
              { line: "plt.hist(weights, bins=6, color='#0d9488', edgecolor='#0f2b4c', alpha=0.85)", explanation: 'Divides tablet weights into 6 contiguous intervals and plots the count per bin.' },
              { line: 'plt.axvline(500, ...)', explanation: 'Draws a vertical dashed reference line at the 500 mg label claim.' },
              { line: "plt.grid(axis='y', ...)", explanation: 'Adds horizontal grid lines only along the Y-axis for clean count estimation.' },
            ],
          },
        ],
      },
      {
        id: 'ch2-l3',
        chapterId: 'ch-2',
        chapterNumber: 2,
        title: 'Scatter Plot — plt.scatter()',
        subtitle: 'Exploring correlation and relationships between two continuous variables',
        estimatedMinutes: 8,
        definition:
          'A Scatter Plot represents pairs of numerical variables (x, y) as individual unconnected points on a Cartesian plane to reveal correlation direction, linearity, clustering, or anomalous measurements.',
        simpleExplanation: [
          'Use a scatter plot whenever you want to ask: "As Variable X increases, does Variable Y increase (positive correlation), decrease (negative correlation), or show no relationship?"',
          'Because scatter plots do not connect consecutive points with lines, individual observations and unusual outliers stand out unmistakably.',
        ],
        whenAndWhy: [
          'Verifying linear calibration curves (e.g., Beer-Lambert UV absorbance vs. standard concentration).',
          'Evaluating relationships between drug dose, plasma trough levels, and clinical biomarker response.',
          'Inspecting tablet compression force versus tablet hardness or disintegration time.',
        ],
        syntax: `plt.scatter(x, y, color='#0f2b4c', s=60, marker='o', alpha=0.85, label='Observations')`,
        parameters: [
          { parameter: 'x, y', description: 'Equal-length numeric sequences representing paired measurements.', example: 'conc, absorbance' },
          { parameter: 's', description: 'Marker area size in points squared (scalar or array for bubble plots).', example: 's=70' },
          { parameter: 'c / color', description: 'Point color or array of values mapped to a colormap.', example: "color='#0f2b4c'" },
          { parameter: 'marker', description: 'Shape of scatter symbols ("o", "^", "s", "x").', example: "marker='o'" },
          { parameter: 'alpha', description: 'Transparency level to reveal overlapping points in dense datasets.', example: 'alpha=0.8' },
        ],
        pharmaceuticalApplication:
          'Core tool for UV-Vis spectrophotometry calibration curves (Absorbance vs. Concentration), HPLC peak-area linearity checks, and pharmacokinetic dose-exposure correlation studies.',
        examPoints: [
          'Scatter plots assess correlation between two continuous variables—remember that correlation does NOT prove causation!',
          'Positive correlation slopes upward left-to-right; negative correlation slopes downward; zero correlation appears as a random cloud.',
          'In plt.scatter(), marker size is controlled by s (not markersize as in plt.plot()).',
        ],
        codeExamples: [
          {
            id: 'ch2-l3-ex1',
            title: 'Scatter Plot: UV-Vis Absorbance vs. Concentration',
            code: `import numpy as np
import matplotlib.pyplot as plt

# Synthetic educational Beer-Lambert calibration data
conc = np.array([2, 4, 6, 8, 10, 12, 14])
absorbance = np.array([0.112, 0.228, 0.341, 0.455, 0.572, 0.684, 0.798])

r = np.corrcoef(conc, absorbance)[0, 1]
print(f"Pearson correlation r = {r:.5f} (R² = {r**2:.5f})")

plt.figure(figsize=(7.5, 4.2))
plt.scatter(conc, absorbance, color='#0f2b4c', s=75, alpha=0.9, label='Standard Solutions')

plt.xlabel("Drug Concentration (µg/mL)")
plt.ylabel("UV Absorbance (AU)")
plt.title("UV Absorbance vs. Concentration (Beer-Lambert Scatter Plot)")
plt.legend()
plt.grid(True, linestyle=':', alpha=0.6)
plt.show()`,
            expectedOutput:
              'Prints r ≈ 0.99999 and renders 7 tightly aligned points forming a strong positive linear relationship from (2, 0.112) to (14, 0.798).',
            lineExplanations: [
              { line: 'conc = np.array([...])', explanation: 'Creates a NumPy array of standard concentrations in µg/mL.' },
              { line: 'r = np.corrcoef(conc, absorbance)[0, 1]', explanation: 'Computes the Pearson correlation coefficient quantifying linear strength.' },
              { line: "plt.scatter(conc, absorbance, color='#0f2b4c', s=75, alpha=0.9)", explanation: 'Plots each concentration-absorbance pair as an unconnected navy dot of area 75.' },
              { line: 'plt.grid(True, linestyle=":", alpha=0.6)', explanation: 'Adds subtle dotted grid lines to read coordinate pairs clearly.' },
            ],
          },
        ],
      },
      {
        id: 'ch2-l4',
        chapterId: 'ch-2',
        chapterNumber: 2,
        title: 'Box Plot — plt.boxplot()',
        subtitle: 'Summarizing quartiles (Q1, Median, Q3), IQR, whiskers, and outliers',
        estimatedMinutes: 9,
        definition:
          'A Box Plot (box-and-whisker plot) provides a standardized five-number summary of a numerical dataset: lower whisker, first quartile (Q1, 25th percentile), median (Q2, 50th percentile), third quartile (Q3, 75th percentile), upper whisker, plus individual outlier points.',
        simpleExplanation: [
          'The central rectangular box spans from Q1 (bottom edge) to Q3 (top edge), capturing the middle 50% of all observations. The height of this box is the Interquartile Range: IQR = Q3 − Q1.',
          'The horizontal line inside the box marks the Median (Q2). Whiskers typically extend up to 1.5 × IQR beyond Q1 and Q3 to the most extreme non-outlier values. Any point lying beyond 1.5 × IQR from the box edges is plotted individually as a statistical outlier.',
          'Box plots excel at comparing spread, symmetry, and outliers across multiple pharmaceutical batches or formulation groups side by side.',
        ],
        keyFormula: {
          title: 'Box Plot Quartiles, IQR & Outlier Fences',
          formula: 'IQR = Q3 − Q1   |   Lower Fence = Q1 − 1.5 × IQR   |   Upper Fence = Q3 + 1.5 × IQR',
          notes: 'Any measurement below the Lower Fence or above the Upper Fence is flagged as a potential outlier by Matplotlib plt.boxplot().',
        },
        whenAndWhy: [
          'Comparing variability and medians across 2 or more batches (e.g., tablet disintegration times of Batch A, B, and C).',
          'Quickly detecting outliers (defective tablets, assay errors, or anomalous patient responses).',
          'Assessing skewness: if the median sits closer to Q1 and the upper whisker is longer, the distribution is right-skewed.',
        ],
        syntax: `plt.boxplot([group1, group2], labels=['Batch A', 'Batch B'], patch_artist=True, vert=True)`,
        parameters: [
          { parameter: 'x', description: 'Single 1D array or list of 1D arrays (one box drawn per group).', example: '[batch_a, batch_b, batch_c]' },
          { parameter: 'labels', description: 'Category labels displayed underneath each box.', example: "labels=['Batch A', 'Batch B']" },
          { parameter: 'patch_artist', description: 'Set True to fill boxes with color using boxprops.', example: 'patch_artist=True' },
          { parameter: 'vert', description: 'True (default) for vertical boxes; False for horizontal boxes.', example: 'vert=True' },
          { parameter: 'showmeans', description: 'Optional boolean to display the arithmetic mean alongside the median.', example: 'showmeans=True' },
        ],
        pharmaceuticalApplication:
          'Widely used in Quality Control and Bioequivalence testing to compare disintegration times, dissolution variability, or plasma AUC spread across manufacturing batches while immediately spotlighting out-of-trend units.',
        examPoints: [
          'Memorize the five components: Minimum (within whisker), Q1 (25%), Median/Q2 (50%), Q3 (75%), Maximum (within whisker), plus Outliers.',
          'IQR = Q3 − Q1 represents the spread of the central 50% of data and is robust against extreme outliers.',
          'Points plotted as circles beyond Q1 − 1.5×IQR or Q3 + 1.5×IQR are statistical outliers that warrant scientific investigation—never delete outliers without investigating their root cause.',
        ],
        codeExamples: [
          {
            id: 'ch2-l4-ex1',
            title: 'Box Plot: Tablet Disintegration Times & Outlier Detection',
            code: `import numpy as np
import matplotlib.pyplot as plt

# Synthetic educational QC dataset: Disintegration time (minutes)
batch_a = [6.2, 6.5, 6.8, 7.0, 7.1, 7.4, 7.6]
batch_b = [7.8, 8.1, 8.5, 8.9, 9.2, 9.5, 9.8]
batch_c = [8.1, 8.4, 8.7, 9.0, 9.2, 9.6, 14.8]  # Notice 14.8 min outlier

for label, vals in [("Batch A", batch_a), ("Batch B", batch_b), ("Batch C", batch_c)]:
    q1, med, q3 = np.percentile(vals, [25, 50, 75])
    iqr = q3 - q1
    upper_fence = q3 + 1.5 * iqr
    print(f"{label}: Q1={q1:.2f}, Median={med:.2f}, Q3={q3:.2f}, IQR={iqr:.2f}, Upper Fence={upper_fence:.2f}")

plt.figure(figsize=(7.5, 4.4))
plt.boxplot(
    [batch_a, batch_b, batch_c],
    labels=['Batch A', 'Batch B', 'Batch C'],
    patch_artist=True,
    boxprops=dict(facecolor='#ccfbf1', color='#0f2b4c', linewidth=1.4),
    medianprops=dict(color='#dc2626', linewidth=2),
    flierprops=dict(marker='o', markerfacecolor='#dc2626', markersize=8)
)

plt.ylabel("Disintegration Time (minutes)")
plt.title("Tablet Disintegration Variability Across Three Batches")
plt.grid(axis='y', linestyle='--', alpha=0.5)
plt.show()`,
            expectedOutput:
              'Prints Q1, Median, Q3, IQR, and Upper Fence for each batch, and renders three side-by-side teal box plots with a prominent red outlier dot at 14.8 minutes above Batch C.',
            lineExplanations: [
              { line: 'q1, med, q3 = np.percentile(vals, [25, 50, 75])', explanation: 'Calculates the 25th, 50th (median), and 75th percentiles.' },
              { line: 'iqr = q3 - q1', explanation: 'Computes the Interquartile Range measuring the middle 50% spread.' },
              { line: 'plt.boxplot([batch_a, batch_b, batch_c], ...)', explanation: 'Draws one box-and-whisker diagram for each batch list.' },
              { line: 'patch_artist=True, boxprops=...', explanation: 'Enables shaded box fills with dark navy borders.' },
              { line: 'flierprops=...', explanation: 'Styles outlier points ("fliers") as solid red circles so anomalies stand out.' },
            ],
          },
        ],
      },
      {
        id: 'ch2-l5',
        chapterId: 'ch-2',
        chapterNumber: 2,
        title: 'Bar Chart — plt.bar()',
        subtitle: 'Comparing discrete categorical metrics across drugs or formulations',
        estimatedMinutes: 6,
        isAdditionalMaterial: true,
        definition:
          'A Bar Chart uses separated rectangular bars whose heights (or lengths for horizontal plt.barh()) are proportional to numerical values across distinct discrete categories.',
        simpleExplanation: [
          'Additional Learning Material: While Unit V focuses on Line, Histogram, Scatter, and Box plots, Bar Charts (plt.bar()) are indispensable in Chapter 4 (Experiment 2: ADR Reporting Rates) and pharmacy reporting whenever comparing discrete drug names or categories.',
          'Always start the Y-axis of a bar chart at zero (0) so visual bar heights remain strictly proportional to actual numerical values—truncating the Y-axis exaggerates small differences and misleads readers.',
        ],
        whenAndWhy: [
          'Comparing normalized Adverse Drug Reaction (ADR) rates across different drug classes.',
          'Comparing mean tablet assay percentages or total prescription counts across discrete clinic sites.',
        ],
        syntax: `plt.bar(categories, values, color='#0d9488', width=0.6, edgecolor='#0f2b4c')`,
        parameters: [
          { parameter: 'x (categories)', description: 'List of category names or numeric bar positions.', example: "['Drug A', 'Drug B', 'Drug C']" },
          { parameter: 'height (values)', description: 'Numerical height of each bar corresponding to its category.', example: '[2.0, 5.0, 8.0]' },
          { parameter: 'color', description: 'Single color or list of colors (one per bar).', example: "color='#0d9488'" },
          { parameter: 'width', description: 'Width of each bar (default 0.8).', example: 'width=0.55' },
        ],
        pharmaceuticalApplication:
          'Primary visualization for pharmacovigilance ADR reporting rates per 1,000 exposed patients and categorical formulation summaries.',
        examPoints: [
          'Distinguish plt.bar() (categorical data, gaps between bars) from plt.hist() (continuous data, touching bins).',
          'Start the numerical value axis at 0 to avoid visual distortion.',
          'Use plt.barh() when category names (such as long generic drug names) are easier to read horizontally.',
        ],
        codeExamples: [
          {
            id: 'ch2-l5-ex1',
            title: 'Bar Chart: Normalized ADR Rate by Drug Class',
            code: `import matplotlib.pyplot as plt

# Synthetic educational pharmacovigilance example
drugs = ['Drug A', 'Drug B', 'Drug C', 'Drug D', 'Drug E']
adr_per_1000 = [2.0, 5.0, 8.0, 1.5, 9.0]

plt.figure(figsize=(7.5, 4.2))
bars = plt.bar(drugs, adr_per_1000, color='#0d9488', edgecolor='#0f2b4c', width=0.58)

for bar, val in zip(bars, adr_per_1000):
    plt.text(bar.get_x() + bar.get_width()/2, val + 0.25, f"{val:.1f}", ha='center', fontsize=9, fontweight='bold')

plt.xlabel("Drug Name")
plt.ylabel("ADR Rate (per 1,000 Exposed Patients)")
plt.title("Normalized ADR Reporting Rate Across Five Drugs")
plt.ylim(0, 10.5)
plt.grid(axis='y', linestyle='--', alpha=0.5)
plt.show()`,
            expectedOutput:
              'Displays five vertical teal bars with value labels printed above each bar, clearly showing Drug E (9.0) and Drug C (8.0) have the highest reporting rates per 1,000 exposed patients.',
            lineExplanations: [
              { line: 'bars = plt.bar(drugs, adr_per_1000, ...)', explanation: 'Draws vertical bars and stores the bar objects so we can annotate exact values above them.' },
              { line: 'plt.text(..., f"{val:.1f}", ha="center")', explanation: 'Places centered numeric data labels neatly above each bar.' },
              { line: 'plt.ylim(0, 10.5)', explanation: 'Starts the Y-axis cleanly at 0 with breathing room above the tallest bar.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ch-3',
    number: 3,
    title: 'Plot Customization',
    summary:
      'Transform plain graphs into publication-grade scientific charts using labels, titles, legends, grids, colors, line styles, markers, figure sizing, and plt.savefig().',
    lessons: [
      {
        id: 'ch3-l1',
        chapterId: 'ch-3',
        chapterNumber: 3,
        title: 'Labels, Titles, Legends, Grids & Visual Styling',
        subtitle: 'Controlling colors, line styles, markers, figure size, and savefig()/show() order',
        estimatedMinutes: 10,
        specialWidget: 'plot-customizer',
        definition:
          'Plot customization refines the visual clarity and scientific completeness of a graph by configuring axis labels with units, descriptive titles, legends, grid lines, accessible color palettes, line styles, data markers, canvas dimensions, and file export.',
        simpleExplanation: [
          'A scientific graph without axis labels and units is scientifically incomplete—a reader cannot tell whether time is in minutes or hours, or whether concentration is in ng/mL or mg/L.',
          'Combining distinct colors WITH distinct line styles (solid vs. dashed) and distinct markers (circle vs. square) ensures your charts remain readable even when printed in black-and-white or viewed by readers with color-vision deficiency.',
          'CRITICAL RULE FOR SAVING FIGURES: Always call plt.savefig("filename.png", dpi=300) BEFORE plt.show(). Calling plt.show() displays and clears the active figure buffer, so calling plt.savefig() afterward writes a blank white image!',
        ],
        whenAndWhy: [
          'Preparing laboratory report figures that remain clear in grayscale printing.',
          'Controlling aspect ratio via plt.figure(figsize=(width, height)) so dense labels never collide.',
          'Exporting high-resolution images (dpi=300) for academic theses and publications.',
        ],
        syntax: `plt.figure(figsize=(8, 4.5))
plt.plot(x, y, color='#0d9488', linestyle='--', marker='o', linewidth=2, label='Oral')
plt.xlabel("Time (hours)")
plt.ylabel("Concentration (mg/L)")
plt.title("Customized PK Plot")
plt.legend(loc='upper right')
plt.grid(True, linestyle=':', alpha=0.6)
plt.savefig("pk_curve.png", dpi=300, bbox_inches='tight')
plt.show()`,
        parameters: [
          { parameter: 'figsize=(w, h)', description: 'Canvas width and height in inches inside plt.figure().', example: 'plt.figure(figsize=(8, 4.5))' },
          { parameter: 'color', description: 'Line/marker color ("blue", "#0d9488", "tab:orange").', example: "color='#0d9488'" },
          { parameter: 'linestyle', description: '"-" solid, "--" dashed, ":" dotted, "-." dash-dot.', example: "linestyle='--'" },
          { parameter: 'marker', description: '"o" circle, "s" square, "^" triangle, "d" diamond, "*" star.', example: "marker='^'" },
          { parameter: 'plt.savefig()', description: 'Exports the active figure to PNG/SVG/PDF. MUST precede plt.show().', example: 'plt.savefig("out.png", dpi=300)' },
        ],
        pharmaceuticalApplication:
          'Pharmaceutical manuscripts and regulatory submissions require legible multi-series charts with units, legends, and 300 DPI exports saved cleanly before display.',
        examPoints: [
          'Always call plt.savefig() BEFORE plt.show(); reversing the order saves a blank image.',
          'Use bbox_inches="tight" inside plt.savefig() to prevent axis labels from getting clipped.',
          'Use both linestyle and marker differences alongside color for grayscale/accessibility clarity.',
          'Use plt.figure(figsize=(w, h)) BEFORE calling plt.plot(), otherwise a default-sized figure is created first.',
        ],
        codeExamples: [
          {
            id: 'ch3-l1-ex1',
            title: 'Full Publication-Style Customization & Saving to PNG',
            description: 'Run this script to render the chart AND generate a downloadable saved PNG file ("oral_pk_customized.png") directly from Pyodide.',
            code: `import matplotlib.pyplot as plt

time = [0, 1, 2, 3, 4, 6, 8]
conc = [0.0, 3.5, 6.8, 6.1, 4.5, 2.3, 1.1]

# 1. Set figure dimensions BEFORE plotting
plt.figure(figsize=(8, 4.4))

# 2. Customize color, line style, marker, width, and legend label
plt.plot(
    time, conc,
    color='#0f2b4c',
    linestyle='-.',
    marker='D',
    markersize=7,
    markerfacecolor='#0d9488',
    linewidth=2.2,
    label='Oral Tablet (500 mg)'
)

# 3. Scientific annotations
plt.xlabel("Time Post-Dose (hours)", fontsize=11)
plt.ylabel("Plasma Concentration (mg/L)", fontsize=11)
plt.title("Customized Concentration-Time Profile", fontsize=13, fontweight='bold')
plt.legend(loc='upper right')
plt.grid(True, linestyle='--', alpha=0.5)

# 4. Save BEFORE plt.show()
plt.savefig("oral_pk_customized.png", dpi=200, bbox_inches='tight')
print("Saved high-resolution figure: oral_pk_customized.png")

# 5. Display on screen
plt.show()`,
            expectedOutput:
              'Displays a dark navy dash-dot curve with teal diamond markers, prints confirmation, and creates a downloadable "oral_pk_customized.png" artifact.',
            lineExplanations: [
              { line: 'plt.figure(figsize=(8, 4.4))', explanation: 'Sets canvas size to 8 inches wide by 4.4 inches tall before plotting.' },
              { line: "linestyle='-.', marker='D', markerfacecolor='#0d9488'", explanation: 'Combines dash-dot line styling with teal-filled diamond data markers.' },
              { line: 'plt.savefig("oral_pk_customized.png", dpi=200, bbox_inches="tight")', explanation: 'Exports the plot to a PNG image BEFORE plt.show() clears the figure.' },
              { line: 'plt.show()', explanation: 'Renders the figure to the output panel.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ch-4',
    number: 4,
    title: 'Pharmaceutical Dataset Visualization',
    summary:
      'Three core Unit V laboratory experiments: Oral vs. IV Concentration-Time Curves, Normalized ADR Reporting Rates, and Comparative Drug Dissolution Profiles.',
    lessons: [
      {
        id: 'ch4-l1',
        chapterId: 'ch-4',
        chapterNumber: 4,
        title: 'Experiment 1: Concentration-Time Curves (Oral vs. IV)',
        subtitle: 'Comparing routes of administration, calculating observed Cmax & Tmax, and annotating peaks',
        estimatedMinutes: 10,
        definition:
          'A Concentration-Time Curve plots systemic drug plasma concentration against time after administration, revealing absorption kinetics, peak exposure (Cmax), time to peak (Tmax), and elimination decline.',
        simpleExplanation: [
          'After an Intravenous (IV) Bolus injection, the entire dose enters the bloodstream instantaneously: concentration starts at its maximum (Cmax at Tmax = 0 hours) and declines monotonically via distribution and elimination.',
          'After Oral administration, the drug must dissolve and be absorbed across the gastrointestinal tract: concentration begins at 0 mg/L, rises during the absorption-dominant phase to a peak (Cmax at Tmax > 0), and then declines once elimination dominates.',
          'In Python, we find observed Cmax with max(conc) and observed Tmax by indexing the corresponding time point: time[conc.index(cmax)].',
        ],
        keyFormula: {
          title: 'Observed Pharmacokinetic Peak Parameters',
          formula: 'Cmax = max(concentration)   |   Tmax = time[concentration.index(Cmax)]',
          notes: 'Observed Cmax and Tmax depend on the discrete blood sampling schedule in the study.',
        },
        pharmaceuticalApplication:
          'Core pharmacokinetic analysis used to assess onset of action, therapeutic window attainment (MEC vs. MTC), and bioavailability differences between oral and parenteral dosage forms.',
        examPoints: [
          'IV bolus exhibits immediate maximum plasma concentration at t = 0 h (no absorption phase).',
          'Oral curves begin at 0 mg/L, rise to Cmax at Tmax, then decay during the elimination phase.',
          'Always annotate Cmax and Tmax clearly on the graph and include units (mg/L and hours).',
        ],
        codeExamples: [
          {
            id: 'ch4-l1-ex1',
            title: 'Experiment 1: Oral vs. IV Bolus with Observed Cmax & Tmax',
            code: `import matplotlib.pyplot as plt

# Synthetic educational pharmacokinetic dataset
time = [0, 1, 2, 3, 4, 6, 8]
oral_conc = [0.0, 3.5, 6.8, 6.1, 4.5, 2.3, 1.1]
iv_conc = [12.0, 9.2, 7.1, 5.4, 4.1, 2.4, 1.4]

# Calculate observed Cmax and Tmax
oral_cmax = max(oral_conc)
oral_tmax = time[oral_conc.index(oral_cmax)]

iv_cmax = max(iv_conc)
iv_tmax = time[iv_conc.index(iv_cmax)]

print("=== Pharmacokinetic Peak Summary (Synthetic Data) ===")
print(f"Oral Route     -> Observed Cmax = {oral_cmax} mg/L | Tmax = {oral_tmax} h")
print(f"IV Bolus Route -> Observed Cmax = {iv_cmax} mg/L | Tmax = {iv_tmax} h")

plt.figure(figsize=(8.2, 4.6))
plt.plot(time, oral_conc, marker='o', color='#0d9488', linewidth=2.2, label='Oral Administration')
plt.plot(time, iv_conc, marker='s', linestyle='--', color='#0f2b4c', linewidth=2.2, label='IV Bolus Administration')

# Highlight peak concentrations
plt.scatter([oral_tmax], [oral_cmax], color='#dc2626', s=85, zorder=5)
plt.annotate(
    f"Oral Peak\\nCmax = {oral_cmax} mg/L\\nTmax = {oral_tmax} h",
    xy=(oral_tmax, oral_cmax),
    xytext=(oral_tmax + 1.1, oral_cmax + 1.8),
    arrowprops=dict(arrowstyle='->', color='#dc2626', lw=1.4),
    fontsize=9,
    bbox=dict(boxstyle='round,pad=0.3', facecolor='#fef2f2', edgecolor='#dc2626')
)

plt.scatter([iv_tmax], [iv_cmax], color='#0f2b4c', s=85, zorder=5)
plt.annotate(
    f"IV Cmax = {iv_cmax} mg/L (t=0)",
    xy=(iv_tmax, iv_cmax),
    xytext=(1.4, 11.4),
    arrowprops=dict(arrowstyle='->', color='#0f2b4c', lw=1.3),
    fontsize=9
)

plt.xlabel("Time (hours)")
plt.ylabel("Plasma Concentration (mg/L)")
plt.title("Experiment 1: Oral vs. IV Bolus Concentration-Time Curves")
plt.legend(loc='upper right')
plt.grid(True, linestyle=':', alpha=0.6)
plt.show()`,
            expectedOutput:
              'Prints Oral Cmax = 6.8 mg/L at Tmax = 2 h and IV Cmax = 12.0 mg/L at Tmax = 0 h, and displays both curves with annotated peak callouts.',
            lineExplanations: [
              { line: 'oral_cmax = max(oral_conc)', explanation: 'Finds the highest observed plasma concentration for the oral curve.' },
              { line: 'oral_tmax = time[oral_conc.index(oral_cmax)]', explanation: 'Locates the list index of Cmax and fetches the matching sampling time.' },
              { line: 'plt.annotate(..., xy=(oral_tmax, oral_cmax), ...)', explanation: 'Draws an arrow pointing precisely to the observed oral peak concentration.' },
            ],
          },
        ],
      },
      {
        id: 'ch4-l2',
        chapterId: 'ch-4',
        chapterNumber: 4,
        title: 'Experiment 2: ADR Reporting Rates',
        subtitle: 'Normalizing adverse drug reaction reports per 1,000 exposed patients',
        estimatedMinutes: 9,
        definition:
          'Adverse Drug Reaction (ADR) Reporting Rate normalizes raw spontaneous or surveillance ADR counts by the total number of patients exposed to each drug, typically expressed per 1,000 exposed patients.',
        simpleExplanation: [
          'A classic pharmacovigilance trap is comparing raw ADR report totals directly. A widely prescribed medication (such as Drug D taken by 140,000 patients) naturally generates more total reports (210 reports) than a niche drug taken by only 5,000 patients (45 reports).',
          'When we divide raw reports by exposed patients and multiply by 1,000, the picture flips completely: Drug D has the LOWEST reporting rate (1.5 per 1,000 exposed), whereas Drug E has the HIGHEST reporting rate (9.0 per 1,000 exposed)—six times higher!',
          'Note on scientific interpretation: Even normalized reporting rates reflect reporting frequency (which can be influenced by media attention, disease severity, or under-reporting) and do not alone prove true clinical incidence or causality.',
        ],
        keyFormula: {
          title: 'Normalized ADR Reporting Rate',
          formula: 'ADR Rate (per 1,000 exposed) = (Raw ADR Reports ÷ Total Exposed Patients) × 1,000',
          notes: 'Always include the exposure denominator when comparing drug safety signals across medicines with different prescribing volumes.',
        },
        pharmaceuticalApplication:
          'Fundamental pharmacovigilance workflow used by regulatory agencies (e.g., PvPI, FDA FAERS, WHO VigiBase analysts) to screen safety signals without prescription-volume bias.',
        examPoints: [
          'Raw ADR counts are misleading because they ignore the number of exposed patients (denominator bias).',
          'Formula: (raw_reports / exposed_patients) * 1000.',
          'A bar chart with Y-axis starting at 0 clearly compares normalized ADR rates across discrete drugs.',
          'Elevated reporting rates indicate a safety signal requiring further clinical investigation, not automatic proof of causation.',
        ],
        codeExamples: [
          {
            id: 'ch4-l2-ex1',
            title: 'Experiment 2: Raw Counts vs. Normalized ADR Rate per 1,000 Exposed',
            code: `import matplotlib.pyplot as plt

# Synthetic educational pharmacovigilance dataset
drugs = ['Drug A', 'Drug B', 'Drug C', 'Drug D', 'Drug E']
raw_reports = [180, 95, 60, 210, 45]
exposed_patients = [90000, 19000, 7500, 140000, 5000]

# Normalize per 1,000 exposed patients
adr_rate = [(r / e) * 1000 for r, e in zip(raw_reports, exposed_patients)]

print(f"{'Drug':<8} | {'Raw ADRs':>8} | {'Exposed':>10} | {'Rate / 1,000':>12}")
print("-" * 48)
for d, r, e, rate in zip(drugs, raw_reports, exposed_patients, adr_rate):
    print(f"{d:<8} | {r:>8} | {e:>10,} | {rate:>12.2f}")

fig, axes = plt.subplots(1, 2, figsize=(10.5, 4.2))

# Left panel: Raw counts
axes[0].bar(drugs, raw_reports, color='#64748b', edgecolor='#1e293b')
axes[0].set_title("Raw ADR Reports (Ignores Exposure)")
axes[0].set_ylabel("Total ADR Reports")
axes[0].grid(axis='y', linestyle='--', alpha=0.5)

# Right panel: Normalized rates
bars = axes[1].bar(drugs, adr_rate, color='#0d9488', edgecolor='#0f2b4c')
axes[1].set_title("Normalized ADR Rate (per 1,000 Exposed)")
axes[1].set_ylabel("ADRs per 1,000 Exposed Patients")
axes[1].set_ylim(0, 10.5)
axes[1].grid(axis='y', linestyle='--', alpha=0.5)

for bar, val in zip(bars, adr_rate):
    axes[1].text(bar.get_x() + bar.get_width()/2, val + 0.25, f"{val:.1f}", ha='center', fontsize=9, fontweight='bold')

plt.tight_layout()
plt.show()`,
            expectedOutput:
              'Prints a formatted comparison table and displays two side-by-side bar charts proving how Drug D leads in raw reports (210) yet has the lowest normalized rate (1.5/1,000), while Drug E leads in normalized rate (9.0/1,000).',
            lineExplanations: [
              { line: 'adr_rate = [(r / e) * 1000 for r, e in zip(raw_reports, exposed_patients)]', explanation: 'Uses a Python list comprehension to normalize every drug count per 1,000 exposed patients.' },
              { line: 'fig, axes = plt.subplots(1, 2, figsize=(10.5, 4.2))', explanation: 'Creates a side-by-side 1-row, 2-column layout to contrast raw vs. normalized views.' },
              { line: 'plt.tight_layout()', explanation: 'Automatically adjusts spacing between subplots so labels do not overlap.' },
            ],
          },
        ],
      },
      {
        id: 'ch4-l3',
        chapterId: 'ch-4',
        chapterNumber: 4,
        title: 'Experiment 3: Dissolution Profiles',
        subtitle: 'Comparing two formulations against an 80% dissolution reference line',
        estimatedMinutes: 10,
        definition:
          'A Dissolution Profile plots the cumulative percentage of active drug dissolved into a standardized dissolution medium versus time, serving as a critical in-vitro quality test for solid oral dosage forms.',
        simpleExplanation: [
          'Before an oral tablet can be absorbed across the intestinal wall, its active drug must dissolve into gastrointestinal fluids. Plotting cumulative % dissolved against time lets formulators compare a Test batch (Formulation A) against a Reference or alternate formulation (Formulation B).',
          'Adding a horizontal reference line at 80% dissolved (plt.axhline(80, ...)) immediately shows which formulation achieves rapid immediate-release dissolution thresholds first (e.g., Formulation A crosses 80% before 30 minutes, whereas Formulation B reaches 80% only after 45 minutes).',
          'Calculating point-by-point differences (Form A − Form B) at key intervals (15 min, 30 min, 45 min) quantifies the dissolution gap.',
        ],
        keyFormula: {
          title: 'Point-by-Point Dissolution Difference',
          formula: 'ΔDissolution(t) = % Dissolved_A(t) − % Dissolved_B(t)',
          notes: 'An 80% horizontal reference line highlights rapid-release attainment (often compared at 30 or 45 minutes in pharmacopeial monographs).',
        },
        pharmaceuticalApplication:
          'Essential in formulation R&D, batch-to-batch quality release, and biowaiver dissolution similarity studies.',
        examPoints: [
          'Use plt.axhline(80, linestyle="--") to draw the 80% dissolution reference line.',
          'Set plt.ylim(0, 105) so the full 0–100% dissolution scale is accurately represented.',
          'Quantify differences at key time points (e.g., 15 min, 30 min, 45 min) alongside visual curve interpretation.',
        ],
        codeExamples: [
          {
            id: 'ch4-l3-ex1',
            title: 'Experiment 3: Formulation A vs. Formulation B Dissolution Profile',
            code: `import matplotlib.pyplot as plt

# Synthetic educational dissolution profile dataset
time_min = [0, 5, 10, 15, 30, 45, 60]
form_a = [0, 24, 48, 68, 86, 94, 97]
form_b = [0, 14, 29, 44, 65, 79, 88]

print("Selected Time-Point Comparison (Formulation A vs. B):")
for t in [15, 30, 45, 60]:
    idx = time_min.index(t)
    diff = form_a[idx] - form_b[idx]
    print(f"  At {t:>2} min: Form A = {form_a[idx]}%, Form B = {form_b[idx]}%, Difference = {diff:+d}%")

plt.figure(figsize=(8.2, 4.6))
plt.plot(time_min, form_a, marker='o', color='#0d9488', linewidth=2.3, label='Formulation A')
plt.plot(time_min, form_b, marker='^', linestyle='--', color='#0f2b4c', linewidth=2.3, label='Formulation B')

# 80% dissolution reference line
plt.axhline(80, color='#dc2626', linestyle=':', linewidth=1.9, label='80% Dissolution Reference')

plt.xlabel("Time (minutes)")
plt.ylabel("Cumulative Drug Dissolved (%)")
plt.title("Experiment 3: Comparative Drug Dissolution Profiles")
plt.ylim(0, 105)
plt.xlim(0, 62)
plt.legend(loc='lower right')
plt.grid(True, linestyle='--', alpha=0.5)
plt.show()`,
            expectedOutput:
              'Prints dissolution differences (+24% at 15 min, +21% at 30 min, +15% at 45 min, +9% at 60 min) and displays both curves with the horizontal 80% reference line clearly crossed first by Formulation A.',
            lineExplanations: [
              { line: 'idx = time_min.index(t)', explanation: 'Finds the list index for each selected evaluation time point (15, 30, 45, 60 min).' },
              { line: 'diff = form_a[idx] - form_b[idx]', explanation: 'Computes the percentage-point difference between Formulation A and Formulation B.' },
              { line: "plt.axhline(80, color='#dc2626', linestyle=':', ...)", explanation: 'Draws a horizontal dotted reference line across the chart at 80% dissolved.' },
              { line: 'plt.ylim(0, 105)', explanation: 'Fixes the Y-axis range cleanly from 0% to 105% so curves are never truncated.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ch-5',
    number: 5,
    title: 'Scientific Interpretation of Plots',
    summary:
      'Apply a structured five-step protocol to read graphs rigorously, spot trends and outliers, and separate evidence-backed statements from unsupported claims.',
    lessons: [
      {
        id: 'ch5-l1',
        chapterId: 'ch-5',
        chapterNumber: 5,
        title: 'Five-Step Protocol & Evidence-Based Interpretation',
        subtitle: 'Reading graphs systematically and avoiding over-claiming',
        estimatedMinutes: 9,
        specialWidget: 'claim-evaluator',
        definition:
          'Scientific graph interpretation is the disciplined process of extracting accurate quantitative observations from a visual plot while strictly bounding conclusions to what the study design and data actually support.',
        simpleExplanation: [
          'Step 1 — Inspect Axes, Units & Scale: Read the title, X-axis, Y-axis, measurement units, and whether axes start at zero or use linear vs. logarithmic scales.',
          'Step 2 — Identify Overall Trend & Pattern: Note whether values rise, peak, plateau, decline, cluster linearly, or distribute symmetrically/skewed.',
          'Step 3 — Quantify Key Features & Compare Datasets: Read concrete numbers (Cmax, Tmax, medians, IQRs, 80% crossover times, relative differences) rather than vague words like "better".',
          'Step 4 — Check Variability & Outliers: Look for wide boxes/whiskers, scattered anomalies, or out-of-trend batches that demand root-cause investigation.',
          'Step 5 — Distinguish Supported Conclusions from Unsupported Claims: State what the plotted data show without jumping to unproven clinical efficacy, toxicity causation, or extrapolation beyond measured ranges.',
        ],
        comparisonTable: {
          headers: ['Step', 'Core Question to Ask', 'Pharmaceutical Example'],
          rows: [
            ['1. Axes & Scale', 'What variables, units, and ranges are plotted?', 'Time (min) vs. Cumulative Dissolved (%) on a 0–100% scale'],
            ['2. Trends & Shape', 'What is the overall trajectory or distribution shape?', 'Oral curve rises to peak at 2 h then decays exponentially'],
            ['3. Compare Datasets', 'How do two groups differ quantitatively?', 'Formulation A reaches 86% at 30 min vs. 65% for Formulation B (+21%)'],
            ['4. Outliers & Spread', 'Are there extreme points or wide variability?', 'Batch C shows an outlier tablet at 14.8 min (> Q3 + 1.5×IQR)'],
            ['5. Evidence Bounds', 'Is this claim directly proven by the chart?', 'Higher dissolution rate in vitro does not automatically prove superior clinical cure rate'],
          ],
        },
        pharmaceuticalApplication:
          'Protects healthcare and pharmaceutical scientists from misinterpreting raw ADR counts as clinical incidence, mistaking correlation for causation, or extrapolating shelf-life beyond tested time points.',
        examPoints: [
          'Memorize all 5 steps of the scientific graph-reading protocol in exact logical order.',
          'Always verify axis origin and scale before comparing bar heights or slopes.',
          'Supported conclusions stick to observed data ("Drug E had 9.0 ADR reports per 1,000 exposed patients"); unsupported claims over-reach ("Drug E is the most dangerous drug in hospitals").',
          'Correlation on a scatter plot never by itself proves cause and effect.',
        ],
        codeExamples: [
          {
            id: 'ch5-l1-ex1',
            title: 'Detecting Outliers Programmatically Using the 1.5 × IQR Rule',
            code: `import numpy as np
import matplotlib.pyplot as plt

# Synthetic educational tablet hardness dataset (kp)
hardness = [7.1, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 8.0, 11.4]

q1, median, q3 = np.percentile(hardness, [25, 50, 75])
iqr = q3 - q1
lower_fence = q1 - 1.5 * iqr
upper_fence = q3 + 1.5 * iqr
outliers = [x for x in hardness if x < lower_fence or x > upper_fence]

print(f"Q1={q1:.2f}, Median={median:.2f}, Q3={q3:.2f}, IQR={iqr:.2f}")
print(f"Fences: [{lower_fence:.2f}, {upper_fence:.2f}]")
print(f"Detected Outliers: {outliers}")

plt.figure(figsize=(6.8, 3.8))
plt.boxplot(hardness, vert=False, patch_artist=True,
            boxprops=dict(facecolor='#ccfbf1', color='#0f2b4c'),
            medianprops=dict(color='#dc2626', linewidth=2),
            flierprops=dict(marker='o', markerfacecolor='#dc2626', markersize=9))
plt.xlabel("Tablet Hardness (kp)")
plt.title("Horizontal Box Plot Highlighting Statistical Outlier")
plt.grid(axis='x', linestyle='--', alpha=0.5)
plt.show()`,
            expectedOutput:
              'Calculates IQR = 0.45, Upper Fence = 8.55 kp, programmatically identifies [11.4] as an outlier, and plots a horizontal box plot with a red outlier circle.',
            lineExplanations: [
              { line: 'lower_fence = q1 - 1.5 * iqr / upper_fence = q3 + 1.5 * iqr', explanation: 'Computes Tukey fences used by standard box plots.' },
              { line: 'outliers = [x for x in hardness if x < lower_fence or x > upper_fence]', explanation: 'Filters any observation outside the Tukey fences.' },
              { line: 'plt.boxplot(hardness, vert=False, ...)', explanation: 'Draws a horizontal box plot ideal for single-variable inspection.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ch-6',
    number: 6,
    title: 'Common Programming Errors',
    summary:
      'Diagnose and fix real Python & Matplotlib errors: ModuleNotFoundError, NameError, ValueError, TypeError, list dimension mismatches, missing legends, and savefig/show ordering.',
    lessons: [
      {
        id: 'ch6-l1',
        chapterId: 'ch-6',
        chapterNumber: 6,
        title: 'Python Exceptions in Matplotlib Scripts',
        subtitle: 'Understanding ModuleNotFoundError, NameError, ValueError, and TypeError',
        estimatedMinutes: 8,
        definition:
          'Runtime exceptions occur when Python encounters invalid imports, undefined identifiers, incompatible argument values (such as mismatched X and Y lengths), or invalid data types during execution.',
        simpleExplanation: [
          'Reading a Python traceback from the BOTTOM line upward is the fastest way to debug: the final line tells you the exact Error Type and Message, while the line above tells you the exact line number.',
          'Run the intentionally broken examples below to see authentic Python tracebacks, then click "Load Fixed Code" to compare and verify the corrected script!',
        ],
        comparisonTable: {
          headers: ['Error Type', 'Common Cause in Matplotlib', 'How to Fix'],
          rows: [
            ['ModuleNotFoundError', 'Misspelling matplotlib (e.g., import matplotlb) or package not installed locally', 'Fix spelling to import matplotlib.pyplot as plt (or run pip install matplotlib)'],
            ['NameError', 'Using plt or a variable name before defining/importing it, or typos (concntration)', 'Import plt at top and match exact variable spelling (case-sensitive)'],
            ['ValueError', 'X and Y lists have different lengths (e.g., 6 time points vs 5 concentrations)', 'Ensure len(x) == len(y) before calling plt.plot(x, y)'],
            ['TypeError', 'Passing wrong data types or invalid keyword arguments (e.g., adding string + float)', 'Convert strings to float/int and verify parameter names'],
          ],
        },
        examPoints: [
          'ValueError: x and y must have same first dimension is the #1 plotting bug among beginners.',
          'Python variable names are strictly case-sensitive: Time and time are two different variables (causing NameError).',
          'ModuleNotFoundError occurs on local machines if Matplotlib is not installed or misspelled in the import statement.',
        ],
        codeExamples: [
          {
            id: 'ch6-l1-ex1',
            title: 'Bug Demo 1: ValueError (Mismatched List Dimensions)',
            description: 'Run this broken code first to inspect the genuine ValueError traceback, then click "Load Fixed Code" or fix it yourself!',
            code: `import matplotlib.pyplot as plt

# BUG: time has 6 elements, concentration has only 5 elements!
time = [0, 1, 2, 3, 4, 5]
concentration = [0, 3, 6, 5, 3]

plt.plot(time, concentration, marker='o')
plt.xlabel("Time (hours)")
plt.ylabel("Concentration (mg/L)")
plt.show()`,
            fixedCode: `import matplotlib.pyplot as plt

# FIXED: Both lists now have 6 matching elements
time = [0, 1, 2, 3, 4, 5]
concentration = [0, 3, 6, 5, 3, 1]

plt.plot(time, concentration, marker='o', color='#0d9488')
plt.xlabel("Time (hours)")
plt.ylabel("Concentration (mg/L)")
plt.title("Fixed Concentration-Time Curve")
plt.grid(True)
plt.show()`,
            expectedOutput:
              'Broken version raises ValueError: x and y must have same first dimension, but have shapes (6,) and (5,). Fixed version renders cleanly.',
            lineExplanations: [
              { line: 'time = [0, 1, 2, 3, 4, 5]', explanation: 'Has length 6.' },
              { line: 'concentration = [0, 3, 6, 5, 3]', explanation: 'Has length 5 — mismatch triggers ValueError inside plt.plot().' },
            ],
          },
          {
            id: 'ch6-l1-ex2',
            title: 'Bug Demo 2: NameError & TypeError',
            description: 'Run to see a NameError caused by variable typo, then fix it or click "Load Fixed Code".',
            code: `import matplotlib.pyplot as plt

doses = [10, 20, 40, 80]
response = [18, 42, 70, 88]

# BUG: Variable 'dose' is misspelled (should be 'doses')
plt.plot(dose, response, marker='o')
plt.show()`,
            fixedCode: `import matplotlib.pyplot as plt

doses = [10, 20, 40, 80]
response = [18, 42, 70, 88]

# FIXED: Exact variable name 'doses' used
plt.plot(doses, response, marker='o', color='#0f2b4c')
plt.xlabel("Dose (mg)")
plt.ylabel("Response (%)")
plt.title("Fixed Dose-Response Plot")
plt.grid(True)
plt.show()`,
            expectedOutput:
              "Broken version raises NameError: name 'dose' is not defined. Fixed version renders the dose-response line plot.",
            lineExplanations: [
              { line: 'plt.plot(dose, response, ...)', explanation: "Python raises NameError because 'doses' was defined, not 'dose'." },
            ],
          },
        ],
      },
      {
        id: 'ch6-l2',
        chapterId: 'ch-6',
        chapterNumber: 6,
        title: 'Plotting Logic Mistakes & savefig()/show() Order',
        subtitle: 'Fixing missing legends, incorrect plotting sequences, and blank saved PNGs',
        estimatedMinutes: 7,
        definition:
          'Logical plotting errors do not always crash Python with an exception—instead, they silently produce incomplete or blank visualizations such as missing legends, wrong axis orientations, or empty saved image files.',
        simpleExplanation: [
          '1. Missing Legends: Calling plt.legend() without specifying label="..." inside plt.plot() produces an empty legend or warning ("No artists with labels found").',
          '2. Incorrect Plotting Sequence: Calling plt.figure(figsize=(8,4)) AFTER plt.plot() opens a second empty canvas instead of resizing your plot. Similarly, swapping X and Y arguments plots Concentration on the X-axis and Time on the Y-axis!',
          '3. Incorrect savefig()/show() Order: Calling plt.show() first displays and clears the current figure. A subsequent plt.savefig("chart.png") writes a completely blank white image! Always place plt.savefig() BEFORE plt.show().',
        ],
        examPoints: [
          'Always pass label="..." to every series before calling plt.legend().',
          'Call plt.figure(figsize=...) FIRST, then plt.plot(...), then labels/legend, then plt.savefig(...), and plt.show() LAST.',
          'Verify independent variable (Time, Dose) is the 1st argument (X) and dependent variable (Concentration, Absorbance) is the 2nd argument (Y).',
        ],
        codeExamples: [
          {
            id: 'ch6-l2-ex1',
            title: 'Bug Demo 3: Incorrect savefig()/show() Order & Missing Legend',
            description: 'Observe how calling plt.savefig() after plt.show() saves a blank PNG file! Then click "Load Fixed Code" and re-run to inspect the properly saved PNG.',
            code: `import matplotlib.pyplot as plt

time = [0, 1, 2, 3, 4]
conc = [0, 4, 7, 5, 2]

# BUG 1: No label="..." provided, so plt.legend() has nothing to show
plt.plot(time, conc, marker='o')
plt.legend()
plt.title("Demo: Missing Legend & Wrong savefig Order")

# BUG 2: plt.show() clears the figure BEFORE savefig() runs!
plt.show()
plt.savefig("broken_blank_output.png")
print("Notice broken_blank_output.png below is blank because savefig ran AFTER show()!")`,
            fixedCode: `import matplotlib.pyplot as plt

time = [0, 1, 2, 3, 4]
conc = [0, 4, 7, 5, 2]

plt.figure(figsize=(7.2, 4.0))
# FIXED 1: Added label="..." for plt.legend()
plt.plot(time, conc, marker='o', color='#0d9488', linewidth=2, label='Oral Concentration')
plt.xlabel("Time (hours)")
plt.ylabel("Concentration (mg/L)")
plt.title("Fixed: Proper Legend & savefig() Before show()")
plt.legend()
plt.grid(True, alpha=0.5)

# FIXED 2: Save BEFORE plt.show()
plt.savefig("correct_saved_output.png", dpi=180, bbox_inches='tight')
print("Saved correct_saved_output.png properly BEFORE plt.show()!")
plt.show()`,
            expectedOutput:
              'Broken code triggers a missing-legend warning and saves a blank white PNG. Fixed code renders a labeled plot with legend and saves a crisp non-blank PNG artifact.',
            lineExplanations: [
              { line: 'plt.plot(time, conc, ... label="Oral Concentration")', explanation: 'Provides the text label required by plt.legend().' },
              { line: 'plt.savefig("correct_saved_output.png", ...)', explanation: 'Saves the active populated canvas BEFORE plt.show() clears it.' },
              { line: 'plt.show()', explanation: 'Always called last to display the chart.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ch-7',
    number: 7,
    title: 'Examination Preparation',
    summary:
      'Consolidated Unit V exam definitions, short-answer questions, long-answer structured guides, Python programming exam tasks, and quick revision checklists.',
    lessons: [
      {
        id: 'ch7-l1',
        chapterId: 'ch-7',
        chapterNumber: 7,
        title: 'Unit V Exam Question Bank & Programming Testbed',
        subtitle: 'Definitions, Short-Answer, Long-Answer, and Python Coding Exam Practice',
        estimatedMinutes: 12,
        specialWidget: 'exam-qa',
        definition:
          'Unit V university assessments evaluate both theoretical mastery of data visualization concepts (plot selection, quartiles/IQR, ADR normalization, 5-step interpretation) and practical ability to write syntactically valid Matplotlib Python scripts.',
        simpleExplanation: [
          'In written examinations, always include: (1) Correct import statement (import matplotlib.pyplot as plt), (2) Matching X and Y data lists, (3) Appropriate plot function, (4) Axis labels with units + Title + Legend where applicable, and (5) plt.show().',
          'Use the interactive Q&A cards below to rehearse definitions, short-answer, and long-answer questions, then practice writing a complete exam-style Python program directly in the editor.',
        ],
        examPoints: [
          'Always specify units inside plt.xlabel() and plt.ylabel() for full marks.',
          'Know exact differences between Histogram vs. Bar Chart and Line Plot vs. Scatter Plot.',
          'Be able to write the ADR normalization formula and IQR/outlier fence formulas from memory.',
          'Explain why raw ADR counts mislead without denominator exposure.',
        ],
        codeExamples: [
          {
            id: 'ch7-l1-ex1',
            title: 'University Exam Programming Model Answer (Complete PK + Cmax Plot)',
            description: 'Classic 10-mark exam programming question: Plot an oral drug concentration-time dataset, compute Cmax and Tmax, label axes, add grid, and save the figure.',
            code: `import matplotlib.pyplot as plt

# Given synthetic exam dataset
time_hr = [0, 0.5, 1, 2, 4, 6, 8]
conc_mg_l = [0.0, 2.4, 5.1, 7.6, 5.2, 2.9, 1.3]

# 1. Compute observed Cmax and Tmax
cmax = max(conc_mg_l)
tmax = time_hr[conc_mg_l.index(cmax)]
print(f"Observed Cmax = {cmax} mg/L")
print(f"Observed Tmax = {tmax} hours")

# 2. Construct labeled figure
plt.figure(figsize=(7.5, 4.3))
plt.plot(time_hr, conc_mg_l, color='#0f2b4c', marker='o', linewidth=2, label='Oral Formulation')
plt.scatter([tmax], [cmax], color='#dc2626', s=80, zorder=5, label=f'Peak (Cmax={cmax} mg/L)')

plt.xlabel("Time (hours)")
plt.ylabel("Plasma Concentration (mg/L)")
plt.title("Oral Drug Concentration-Time Profile")
plt.legend()
plt.grid(True, linestyle='--', alpha=0.5)

# 3. Save BEFORE show
plt.savefig("exam_pk_profile.png", dpi=200, bbox_inches='tight')
plt.show()`,
            expectedOutput:
              'Prints Observed Cmax = 7.6 mg/L and Observed Tmax = 2 hours, renders a clean annotated curve, and saves exam_pk_profile.png.',
            lineExplanations: [
              { line: 'cmax = max(conc_mg_l)', explanation: 'Computes the observed peak plasma concentration.' },
              { line: 'tmax = time_hr[conc_mg_l.index(cmax)]', explanation: 'Finds the corresponding time of peak concentration.' },
              { line: 'plt.savefig("exam_pk_profile.png", ...)', explanation: 'Demonstrates proper export order prior to plt.show().' },
            ],
          },
        ],
      },
    ],
  },
];

export const ALL_LESSONS = CHAPTERS.flatMap((c) => c.lessons);
