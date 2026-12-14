import React, { useState } from 'react';
import { Info } from 'lucide-react';

interface AnatomyPart {
  id: string;
  label: string;
  code: string;
  description: string;
}

const PARTS: AnatomyPart[] = [
  {
    id: 'figure',
    label: 'Figure (Outer Canvas)',
    code: 'plt.figure(figsize=(8, 4.5))',
    description:
      'The top-level container holding the entire image canvas, margins, and one or more Axes (subplots).',
  },
  {
    id: 'axes',
    label: 'Axes (Plot Area)',
    code: 'fig, ax = plt.subplots()',
    description:
      'The bounded coordinate region inside the Figure where data curves, markers, bars, and grid lines are drawn.',
  },
  {
    id: 'title',
    label: 'Title',
    code: 'plt.title("Drug Concentration-Time Profile")',
    description: 'Concise descriptive heading above the Axes summarizing the experiment or dataset.',
  },
  {
    id: 'xaxis',
    label: 'X-Axis & Label',
    code: 'plt.xlabel("Time (hours)")',
    description:
      'Horizontal number line representing the independent variable (e.g., Time, Dose) with tick marks and units.',
  },
  {
    id: 'yaxis',
    label: 'Y-Axis & Label',
    code: 'plt.ylabel("Concentration (mg/L)")',
    description:
      'Vertical number line representing the dependent variable (e.g., Plasma Concentration, % Dissolved) with units.',
  },
  {
    id: 'legend',
    label: 'Legend',
    code: 'plt.legend(loc="upper right")',
    description:
      'Reference box identifying each plotted series using the label="..." keyword passed to plt.plot().',
  },
  {
    id: 'grid',
    label: 'Grid Lines',
    code: 'plt.grid(True, linestyle="--", alpha=0.5)',
    description:
      'Subtle horizontal and vertical reference lines aligned with tick values to assist precise visual reading.',
  },
  {
    id: 'series',
    label: 'Plotted Line & Markers',
    code: 'plt.plot(time, conc, marker="o", label="Oral")',
    description:
      'The actual visual representation of the pharmaceutical dataset connecting measured coordinate points.',
  },
];

export const AnatomyDiagram: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('figure');
  const activePart = PARTS.find((p) => p.id === activeId) || PARTS[0];

  const isSelected = (id: string) => activeId === id;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Interactive Matplotlib Anatomy Explorer
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Click any component button or region on the diagram to inspect its Python command and role.
          </p>
        </div>
      </div>

      {/* Part Selector Pills */}
      <div className="flex flex-wrap gap-1.5">
        {PARTS.map((part) => (
          <button
            key={part.id}
            onClick={() => setActiveId(part.id)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition cursor-pointer ${
              activeId === part.id
                ? 'bg-[#0B2545] text-white border-[#0B2545] dark:bg-teal-600 dark:border-teal-600'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
            }`}
          >
            {part.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Interactive SVG Figure */}
        <div className="lg:col-span-8 bg-slate-50 dark:bg-slate-950 rounded-xl p-3 border border-slate-200 dark:border-slate-800">
          <svg
            viewBox="0 0 560 320"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Interactive Anatomy of a Matplotlib Figure"
          >
            {/* Outer Figure */}
            <rect
              x="12"
              y="12"
              width="536"
              height="296"
              rx="10"
              fill={isSelected('figure') ? '#f0fdfa' : '#ffffff'}
              stroke={isSelected('figure') ? '#0d9488' : '#94a3b8'}
              strokeWidth={isSelected('figure') ? '3' : '1.5'}
              strokeDasharray="6 4"
              className="cursor-pointer transition-all"
              onClick={() => setActiveId('figure')}
            />
            <text
              x="24"
              y="30"
              fontSize="11"
              fontWeight="700"
              fill={isSelected('figure') ? '#0d9488' : '#64748b'}
              className="cursor-pointer"
              onClick={() => setActiveId('figure')}
            >
              FIGURE (Canvas)
            </text>

            {/* Title */}
            <g className="cursor-pointer" onClick={() => setActiveId('title')}>
              <rect
                x="145"
                y="24"
                width="290"
                height="26"
                rx="6"
                fill={isSelected('title') ? '#ccfbf1' : 'transparent'}
                stroke={isSelected('title') ? '#0d9488' : 'transparent'}
                strokeWidth="1.5"
              />
              <text
                x="290"
                y="42"
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill={isSelected('title') ? '#0f766e' : '#0f172a'}
              >
                Drug Concentration-Time Profile
              </text>
            </g>

            {/* Axes Area */}
            <rect
              x="95"
              y="58"
              width="415"
              height="196"
              fill={isSelected('axes') ? '#e0f2fe' : '#f8fafc'}
              stroke={isSelected('axes') ? '#0284c7' : '#334155'}
              strokeWidth={isSelected('axes') ? '2.5' : '1.5'}
              className="cursor-pointer"
              onClick={() => setActiveId('axes')}
            />

            {/* Grid Lines */}
            <g className="cursor-pointer" onClick={() => setActiveId('grid')}>
              {[107, 156, 205].map((y) => (
                <line
                  key={`gh-${y}`}
                  x1="95"
                  y1={y}
                  x2="510"
                  y2={y}
                  stroke={isSelected('grid') ? '#0d9488' : '#cbd5e1'}
                  strokeWidth={isSelected('grid') ? '2' : '1'}
                  strokeDasharray="4 4"
                />
              ))}
              {[178, 261, 344, 427].map((x) => (
                <line
                  key={`gv-${x}`}
                  x1={x}
                  y1="58"
                  x2={x}
                  y2="254"
                  stroke={isSelected('grid') ? '#0d9488' : '#cbd5e1'}
                  strokeWidth={isSelected('grid') ? '2' : '1'}
                  strokeDasharray="4 4"
                />
              ))}
            </g>

            {/* Plotted Series */}
            <g className="cursor-pointer" onClick={() => setActiveId('series')}>
              <polyline
                fill="none"
                stroke={isSelected('series') ? '#dc2626' : '#0d9488'}
                strokeWidth={isSelected('series') ? '4' : '2.8'}
                points="95,254 178,164 261,84 344,114 427,164 510,224"
              />
              {[
                [95, 254],
                [178, 164],
                [261, 84],
                [344, 114],
                [427, 164],
                [510, 224],
              ].map(([cx, cy], i) => (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={isSelected('series') ? 6 : 4.5}
                  fill={isSelected('series') ? '#dc2626' : '#0B2545'}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              ))}
            </g>

            {/* Legend */}
            <g className="cursor-pointer" onClick={() => setActiveId('legend')}>
              <rect
                x="375"
                y="70"
                width="124"
                height="34"
                rx="5"
                fill={isSelected('legend') ? '#ccfbf1' : '#ffffff'}
                stroke={isSelected('legend') ? '#0d9488' : '#94a3b8'}
                strokeWidth={isSelected('legend') ? '2' : '1'}
              />
              <line x1="386" y1="87" x2="412" y2="87" stroke="#0d9488" strokeWidth="2.5" />
              <circle cx="399" cy="87" r="3.5" fill="#0B2545" />
              <text x="420" y="91" fontSize="11" fontWeight="600" fill="#0f172a">
                Oral Dose
              </text>
            </g>

            {/* X-Axis */}
            <g className="cursor-pointer" onClick={() => setActiveId('xaxis')}>
              <line
                x1="95"
                y1="254"
                x2="510"
                y2="254"
                stroke={isSelected('xaxis') ? '#dc2626' : '#0f172a'}
                strokeWidth={isSelected('xaxis') ? '3.5' : '1.5'}
              />
              {[0, 1, 2, 3, 4, 5].map((tick, i) => (
                <text
                  key={tick}
                  x={95 + i * 83}
                  y="270"
                  textAnchor="middle"
                  fontSize="11"
                  fill={isSelected('xaxis') ? '#dc2626' : '#475569'}
                >
                  {tick}
                </text>
              ))}
              <text
                x="302"
                y="293"
                textAnchor="middle"
                fontSize="12.5"
                fontWeight="700"
                fill={isSelected('xaxis') ? '#dc2626' : '#0f172a'}
              >
                Time (hours) — X-Axis
              </text>
            </g>

            {/* Y-Axis */}
            <g className="cursor-pointer" onClick={() => setActiveId('yaxis')}>
              <line
                x1="95"
                y1="58"
                x2="95"
                y2="254"
                stroke={isSelected('yaxis') ? '#dc2626' : '#0f172a'}
                strokeWidth={isSelected('yaxis') ? '3.5' : '1.5'}
              />
              {[0, 2, 4, 6].map((tick, i) => (
                <text
                  key={tick}
                  x="84"
                  y={258 - i * 60}
                  textAnchor="end"
                  fontSize="11"
                  fill={isSelected('yaxis') ? '#dc2626' : '#475569'}
                >
                  {tick}
                </text>
              ))}
              <text
                x="42"
                y="156"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill={isSelected('yaxis') ? '#dc2626' : '#0f172a'}
                transform="rotate(-90 42 156)"
              >
                Concentration (mg/L)
              </text>
            </g>
          </svg>
        </div>

        {/* Selected Component Detail Card */}
        <div className="lg:col-span-4 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/30 p-4 space-y-3">
          <div className="flex items-center gap-2 text-teal-800 dark:text-teal-300">
            <Info className="w-4 h-4 shrink-0" />
            <span className="text-xs font-bold uppercase tracking-wider">Selected Component</span>
          </div>
          <h5 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {activePart.label}
          </h5>
          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {activePart.description}
          </p>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Python Syntax
            </div>
            <pre className="p-2.5 rounded-lg bg-slate-900 text-teal-300 font-mono text-xs overflow-x-auto">
              {activePart.code}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
