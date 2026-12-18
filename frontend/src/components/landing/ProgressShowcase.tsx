import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart2, BookOpen, CheckCircle2, Compass, Layers } from 'lucide-react';

type TimeWindow = '7D' | '30D' | '90D';

const VELOCITY_SERIES: Record<
  TimeWindow,
  {
    hoursTotal: string;
    lessonsLabel: string;
    points: Array<{ label: string; value: number }>;
  }
> = {
  '7D': {
    hoursTotal: '14.5 hrs (sample)',
    lessonsLabel: '7 active days',
    points: [
      { label: 'Mon', value: 1.5 },
      { label: 'Tue', value: 2.1 },
      { label: 'Wed', value: 1.8 },
      { label: 'Thu', value: 2.6 },
      { label: 'Fri', value: 2.0 },
      { label: 'Sat', value: 2.4 },
      { label: 'Sun', value: 2.1 },
    ],
  },
  '30D': {
    hoursTotal: '46.0 hrs (sample)',
    lessonsLabel: '4 study weeks',
    points: [
      { label: 'W1', value: 8.5 },
      { label: 'W2', value: 10.4 },
      { label: 'W3', value: 12.6 },
      { label: 'W4', value: 14.5 },
    ],
  },
  '90D': {
    hoursTotal: '112.0 hrs (sample)',
    lessonsLabel: 'Full semester window',
    points: [
      { label: 'Month 1', value: 28 },
      { label: 'Month 2', value: 38 },
      { label: 'Month 3', value: 46 },
    ],
  },
};

const SUBJECT_SAMPLE_ROWS = [
  { name: 'Operating Systems (CS-301)', module: 'Unit 02 · Process Management', pct: 48, active: true },
  { name: 'Database Management (CS-302)', module: 'Relational Algebra & Indexing', pct: 0, active: false },
  { name: 'Data Structures & Algo (CS-201)', module: 'Trees & Dynamic Programming', pct: 0, active: false },
];

export default function ProgressShowcase() {
  const [windowKey, setWindowKey] = useState<TimeWindow>('7D');
  const activeSeries = VELOCITY_SERIES[windowKey];

  const chartW = 520;
  const chartH = 148;
  const padX = 28;
  const padY = 20;
  const maxVal = Math.max(...activeSeries.points.map((p) => p.value)) * 1.18;

  const coords = activeSeries.points.map((pt, idx) => {
    const x =
      activeSeries.points.length === 1
        ? chartW / 2
        : padX + (idx * (chartW - padX * 2)) / (activeSeries.points.length - 1);
    const y = chartH - padY - (pt.value / maxVal) * (chartH - padY * 2);
    return { ...pt, x, y };
  });

  const linePath = coords
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${
    chartH - padY
  } L ${coords[0].x.toFixed(1)} ${chartH - padY} Z`;

  return (
    <section
      id="analytics"
      className="py-24 sm:py-32 relative bg-[#0B1120] border-t border-[#1E293B] scroll-mt-28 overflow-x-clip"
    >
      {/* Side Edge Vignette on Background Layer */}
      <div className="lp-edge-vignette pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F172A] border border-[#1E293B] text-[11px] font-mono tracking-[0.14em] uppercase text-[#60A5FA]">
              <BarChart2 size={12} />
              <span>LEARNING ANALYTICS</span>
            </div>

            <h2
              className="font-display font-bold text-[#F8FAFC] tracking-[-0.03em] leading-[1.06]"
              style={{ fontSize: 'clamp(2.2rem, 3.7vw, 3.25rem)' }}
            >
              Measure conceptual progress{' '}
              <span className="text-[#60A5FA]">without guesswork.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              Follow module completion, study rhythm, active subjects, and recommended follow-up lessons cleanly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="px-3 py-1 rounded-full bg-[#0F172A] border border-[#1E293B] font-mono text-[10.5px] text-[#94A3B8]">
              Illustrative Sample Data
            </span>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F172A] hover:bg-[#172033] border border-[#334155] hover:border-[#3B82F6]/55 text-xs font-medium text-[#F8FAFC] transition-colors"
            >
              <span>Open Live Dashboard</span>
              <ArrowRight size={13} className="text-[#60A5FA]" />
            </Link>
          </div>
        </div>

        {/* Analytics Bento Grid (Slate surfaces + Fine Slate borders + Teal chart details) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Cols: Learning Activity & Skill Velocity Chart */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0F172A] border border-[#1E293B] p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-[0_20px_50px_rgba(2,6,23,0.55)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#60A5FA]">
                  Learning Activity
                </div>
                <div className="font-display font-bold text-lg text-[#F8FAFC] mt-0.5">
                  Study Rhythm · {activeSeries.hoursTotal}
                </div>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#070B14] border border-[#1E293B]">
                {(['7D', '30D', '90D'] as const).map((win) => (
                  <button
                    key={win}
                    type="button"
                    onClick={() => setWindowKey(win)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
                      windowKey === win
                        ? 'bg-[#3B82F6] text-[#F8FAFC]'
                        : 'text-[#64748B] hover:text-[#CBD5E1]'
                    }`}
                  >
                    {win}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#020617] border border-[#1E293B] p-3">
              <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-40">
                <defs>
                  <linearGradient id="lp-chart-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.30" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {[0.25, 0.55, 0.85].map((ratio) => (
                  <line
                    key={ratio}
                    x1={padX}
                    y1={chartH * ratio}
                    x2={chartW - padX}
                    y2={chartH * ratio}
                    stroke="#1E293B"
                    strokeDasharray="3 5"
                    strokeWidth="1"
                  />
                ))}

                <path d={areaPath} fill="url(#lp-chart-fill)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {coords.map((pt) => (
                  <g key={pt.label}>
                    <circle cx={pt.x} cy={pt.y} r="4" fill="#070B14" stroke="#93C5FD" strokeWidth="2" />
                    <text
                      x={pt.x}
                      y={chartH - 4}
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {pt.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                <Layers size={12} className="text-[#60A5FA]" />
                <span>Window: {activeSeries.lessonsLabel}</span>
              </span>
              <span className="font-mono text-[11px] text-[#64748B]">
                Live personal telemetry tracks locally inside Student Dashboard
              </span>
            </div>
          </div>

          {/* Right 5 Cols: Subject Completion + Current Module + Recommended Next Topic */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Subject Completion Card */}
            <div className="rounded-2xl bg-[#0F172A] border border-[#1E293B] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
                <div className="flex items-center gap-2 font-display font-bold text-sm text-[#F8FAFC]">
                  <BookOpen size={15} className="text-[#60A5FA]" />
                  <span>Subject &amp; Skill Progression</span>
                </div>
                <span className="font-mono text-[10px] text-[#64748B]">Sample</span>
              </div>

              <div className="space-y-3">
                {SUBJECT_SAMPLE_ROWS.map((row) => (
                  <div key={row.name} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#F8FAFC] truncate">{row.name}</span>
                      <span className="font-mono text-[11px] text-[#93C5FD] shrink-0">
                        {row.active ? `${row.pct}%` : 'Coming Soon'}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#020617] border border-[#1E293B] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA]"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                    <div className="text-[10.5px] font-mono text-[#64748B]">{row.module}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Next Topic Card */}
            <div className="flex-1 rounded-2xl bg-gradient-to-br from-[#172033] via-[#0F172A] to-[#0B1120] border border-[#3B82F6]/35 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10.5px] font-mono">
                  <span className="inline-flex items-center gap-1.5 text-[#93C5FD] uppercase font-bold">
                    <Compass size={12} />
                    <span>Recommended Next Topic</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#60A5FA]">
                    <CheckCircle2 size={11} /> Ready
                  </span>
                </div>

                <h3 className="font-display font-bold text-base sm:text-lg text-[#F8FAFC]">
                  SJF &amp; Preemptive SRTF Scheduling
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Operating Systems (CS-301) · Unit 02. Trace Convoy avoidance and test preemption live on the Gantt chart simulator.
                </p>
              </div>

              <Link
                to="/learn/operating-systems?lesson=os-u02-l11"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#070B14] hover:bg-[#0F172A] border border-[#334155] hover:border-[#60A5FA] text-xs font-semibold text-[#F8FAFC] transition-colors group"
              >
                <span>Open Lesson 11</span>
                <ArrowRight
                  size={13}
                  className="text-[#60A5FA] transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
