import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Flame, Clock, Brain, TrendingUp, Activity } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import MetricCard from './MetricCard';
import SkillCompetencyMatrix from './SkillCompetencyMatrix';
import AIInsightPanel from './AIInsightPanel';
import CareerReadinessPanel from './CareerReadinessPanel';

type TimeRange = '7D' | '30D' | '90D';

interface VelocityPoint {
  label: string;
  hours: number;
  retention: number;
}

const VELOCITY_DATA: Record<TimeRange, VelocityPoint[]> = {
  '7D': [
    { label: 'Mon', hours: 1.6, retention: 91.2 },
    { label: 'Tue', hours: 2.2, retention: 92.4 },
    { label: 'Wed', hours: 1.8, retention: 92.8 },
    { label: 'Thu', hours: 2.9, retention: 93.7 },
    { label: 'Fri', hours: 2.4, retention: 94.1 },
    { label: 'Sat', hours: 3.1, retention: 94.6 },
    { label: 'Sun', hours: 2.7, retention: 94.8 },
  ],
  '30D': [
    { label: 'W1', hours: 8.4, retention: 86.5 },
    { label: 'W2', hours: 9.8, retention: 89.2 },
    { label: 'W3', hours: 11.4, retention: 92.4 },
    { label: 'W4', hours: 12.9, retention: 94.8 },
  ],
  '90D': [
    { label: 'Sep', hours: 31.0, retention: 81.2 },
    { label: 'Oct', hours: 36.4, retention: 88.6 },
    { label: 'Nov', hours: 42.5, retention: 94.8 },
  ],
};

export default function AnalyticsDashboard() {
  const reducedMotion = useReducedMotion();
  const dashboardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(dashboardRef, { once: true, amount: 0.18 });

  const [range, setRange] = useState<TimeRange>('7D');
  const [hoveredPointIdx, setHoveredPointIdx] = useState<number | null>(null);

  const points = VELOCITY_DATA[range];
  const chartW = 540;
  const chartH = 140;
  const padX = 26;
  const padY = 18;
  const maxHours = Math.max(...points.map((p) => p.hours)) * 1.15;

  const coords = points.map((p, i) => {
    const x =
      points.length === 1
        ? chartW / 2
        : padX + (i * (chartW - padX * 2)) / (points.length - 1);
    const y = chartH - padY - (p.hours / maxHours) * (chartH - padY * 2);
    return { ...p, x, y };
  });

  const linePath = coords
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${
    chartH - padY
  } L ${coords[0].x.toFixed(1)} ${chartH - padY} Z`;

  const activePoint =
    hoveredPointIdx !== null ? coords[hoveredPointIdx] : coords[coords.length - 1];

  const ringR = 16;
  const ringCirc = 2 * Math.PI * ringR;
  const ringOffset = ringCirc * (1 - 0.948);

  const arcR = 16;
  const arcCirc = Math.PI * arcR;
  const arcOffset = arcCirc * (1 - 0.91);

  return (
    <div
      ref={dashboardRef}
      className="relative rounded-3xl glass-l2 p-5 sm:p-7 lg:p-8 space-y-6 overflow-hidden"
    >
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/45 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Dashboard Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[rgba(148,163,184,0.12)]">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#080B14]/80 border border-[rgba(59,130,246,0.24)] text-[11px] font-mono uppercase tracking-[0.12em] text-[#3B82F6]">
            <Activity size={12} className="shrink-0" />
            <span>Demo Telemetry</span>
          </span>
          <span className="text-xs font-mono text-[#94A3B8]">Sample Student Profile</span>
        </div>

        <div
          className="inline-flex items-center p-0.5 rounded-lg bg-[#080B14]/80 border border-[rgba(148,163,184,0.14)]"
          role="tablist"
          aria-label="Analytics timeframe"
        >
          {(['7D', '30D', '90D'] as TimeRange[]).map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={range === item}
              onClick={() => {
                setRange(item);
                setHoveredPointIdx(null);
              }}
              className={`px-3 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                range === item
                  ? 'bg-[#111827] text-[#60A5FA] font-semibold'
                  : 'text-[#748483] hover:text-[#F8FAFC]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Top 4 Visual Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Study Streak"
          value={18}
          suffix="days"
          sublabel="Weekly rhythm"
          accentColor="#3B82F6"
          icon={<Flame size={16} />}
          inView={isInView}
          delay={0}
          visual={
            <div className="flex items-center gap-1 pb-1" aria-hidden="true">
              {[1, 1, 1, 1, 1, 1, 1].map((_, i) => (
                <span
                  key={i}
                  className="w-1.5 h-5 rounded-full bg-[#3B82F6]"
                  style={{ opacity: 0.42 + i * 0.09 }}
                />
              ))}
            </div>
          }
        />

        <MetricCard
          label="Learning Hours"
          value={42.5}
          decimals={1}
          suffix="hrs"
          sublabel="+8.2 hrs month"
          accentColor="#38BDF8"
          icon={<Clock size={16} />}
          inView={isInView}
          delay={0.06}
          visual={
            <svg viewBox="0 0 64 28" className="w-16 h-7" aria-hidden="true">
              <polyline
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="2,22 14,18 26,20 38,11 50,13 62,4"
              />
            </svg>
          }
        />

        <MetricCard
          label="Knowledge Retention"
          value={94.8}
          decimals={1}
          suffix="%"
          sublabel="SM-2 active"
          accentColor="#A78BFA"
          icon={<Brain size={16} />}
          inView={isInView}
          delay={0.12}
          visual={
            <svg viewBox="0 0 42 42" className="w-10 h-10 -rotate-90" aria-hidden="true">
              <circle
                cx="21"
                cy="21"
                r={ringR}
                fill="none"
                stroke="rgba(148, 163, 184, 0.14)"
                strokeWidth="4"
              />
              <motion.circle
                cx="21"
                cy="21"
                r={ringR}
                fill="none"
                stroke="#A78BFA"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={ringCirc}
                initial={{ strokeDashoffset: ringCirc }}
                animate={{
                  strokeDashoffset: isInView || reducedMotion ? ringOffset : ringCirc,
                }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          }
        />

        <MetricCard
          label="Career Readiness"
          value={91}
          suffix="/ 100"
          sublabel="Benchmark met"
          accentColor="#34D399"
          icon={<TrendingUp size={16} />}
          inView={isInView}
          delay={0.18}
          visual={
            <svg viewBox="0 0 44 26" className="w-11 h-7" aria-hidden="true">
              <path
                d="M 6 22 A 16 16 0 0 1 38 22"
                fill="none"
                stroke="rgba(148, 163, 184, 0.16)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <motion.path
                d="M 6 22 A 16 16 0 0 1 38 22"
                fill="none"
                stroke="#34D399"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={arcCirc}
                initial={{ strokeDashoffset: arcCirc }}
                animate={{
                  strokeDashoffset: isInView || reducedMotion ? arcOffset : arcCirc,
                }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          }
        />
      </div>

      {/* Main Analytics Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-6">
          <SkillCompetencyMatrix inView={isInView} />

          {/* Weekly Learning Activity Chart */}
          <div className="rounded-2xl glass-l1 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#F8FAFC]">
                Weekly Learning Activity
              </h3>

              <div className="px-3 py-1 rounded-lg bg-[#080B14]/80 font-mono text-xs">
                <span className="text-[#748483] mr-2">{activePoint.label}:</span>
                <span className="text-[#60A5FA] font-bold">{activePoint.hours}h</span>
                <span className="text-[#748483] mx-1.5">·</span>
                <span className="text-[#A78BFA] font-semibold">{activePoint.retention}%</span>
              </div>
            </div>

            <div className="w-full overflow-hidden">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full h-36 overflow-visible"
                role="img"
                aria-label="Weekly learning activity chart"
              >
                <defs>
                  <linearGradient id="velocity-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {[0.25, 0.55, 0.85].map((ratio, idx) => (
                  <line
                    key={idx}
                    x1={padX}
                    y1={chartH * ratio}
                    x2={chartW - padX}
                    y2={chartH * ratio}
                    stroke="rgba(148, 163, 184, 0.08)"
                    strokeDasharray="3 4"
                  />
                ))}

                <path d={areaPath} fill="url(#velocity-fill)" />

                <motion.path
                  key={range}
                  d={linePath}
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reducedMotion ? false : { pathLength: 0 }}
                  animate={isInView || reducedMotion ? { pathLength: 1 } : undefined}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />

                {coords.map((pt, idx) => {
                  const isActive =
                    hoveredPointIdx === idx ||
                    (hoveredPointIdx === null && idx === coords.length - 1);
                  return (
                    <g key={pt.label}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 5 : 3.5}
                        fill={isActive ? '#60A5FA' : '#080B14'}
                        stroke="#60A5FA"
                        strokeWidth="2"
                      />
                      <text
                        x={pt.x}
                        y={chartH - 2}
                        textAnchor="middle"
                        fill={isActive ? '#F8FAFC' : '#748483'}
                        fontSize="10.5"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {pt.label}
                      </text>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="16"
                        fill="transparent"
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredPointIdx(idx)}
                        onClick={() => setHoveredPointIdx(idx)}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <AIInsightPanel />
          <CareerReadinessPanel />
        </div>
      </div>
    </div>
  );
}
