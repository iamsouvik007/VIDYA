import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Flame, Clock, Brain, TrendingUp } from 'lucide-react';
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

  // Retention ring geometry
  const ringR = 16;
  const ringCirc = 2 * Math.PI * ringR;
  const ringOffset = ringCirc * (1 - 0.948);

  // Career readiness arc
  const arcR = 16;
  const arcCirc = Math.PI * arcR;
  const arcOffset = arcCirc * (1 - 0.91);

  return (
    <div
      ref={dashboardRef}
      className="relative rounded-3xl bg-gradient-to-b from-[#142021]/90 to-[#0D1415]/96 border border-[rgba(150,190,185,0.14)] p-5 sm:p-7 lg:p-8 space-y-6 shadow-[0_28px_72px_rgba(0,0,0,0.72)] overflow-hidden"
    >
      {/* Top specular hairline */}
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#20C9B7]/45 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Dashboard Chrome / Sample Telemetry Notice + Range Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[rgba(150,190,185,0.12)]">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#080D0E] border border-[rgba(150,190,185,0.16)] text-[11px] font-mono uppercase tracking-[0.12em] text-[#20C9B7]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#20C9B7]" />
            <span>Demo Telemetry Preview</span>
          </span>
          <span className="text-xs font-mono text-[#748483]">
            Sample Student Profile · CS Systems Track
          </span>
        </div>

        <div
          className="inline-flex items-center p-0.5 rounded-lg bg-[#080D0E] border border-[rgba(150,190,185,0.14)]"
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
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                range === item
                  ? 'bg-[#142021] text-[#36E0CC] font-semibold'
                  : 'text-[#748483] hover:text-[#F5F7F7]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* A. Top Statistics Row (4 Distinct KPI MetricCards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Study Streak */}
        <MetricCard
          label="Study Streak"
          value={18}
          suffix="days"
          sublabel="Consistent weekly rhythm"
          accentColor="#20C9B7"
          icon={<Flame size={16} />}
          inView={isInView}
          delay={0}
          visual={
            <div className="flex items-center gap-1 pb-1" aria-label="7 day streak indicators">
              {[1, 1, 1, 1, 1, 1, 1].map((_, i) => (
                <span
                  key={i}
                  className="w-1.5 h-5 rounded-full bg-[#20C9B7]"
                  style={{ opacity: 0.45 + i * 0.08 }}
                />
              ))}
            </div>
          }
        />

        {/* 2. Learning Hours */}
        <MetricCard
          label="Learning Hours"
          value={42.5}
          decimals={1}
          suffix="hrs"
          sublabel="+8.2 hrs this month"
          accentColor="#38BDF8"
          icon={<Clock size={16} />}
          inView={isInView}
          delay={0.06}
          visual={
            <svg viewBox="0 0 64 28" className="w-16 h-7" aria-hidden="true">
              <polyline
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="2,22 14,18 26,20 38,11 50,13 62,4"
              />
            </svg>
          }
        />

        {/* 3. Knowledge Retention */}
        <MetricCard
          label="Knowledge Retention"
          value={94.8}
          decimals={1}
          suffix="%"
          sublabel="Spaced repetition active"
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
                stroke="rgba(150,190,185,0.14)"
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

        {/* 4. Career Readiness */}
        <MetricCard
          label="Career Readiness"
          value={91}
          suffix="/ 100"
          sublabel="Engineering threshold met"
          accentColor="#34D399"
          icon={<TrendingUp size={16} />}
          inView={isInView}
          delay={0.18}
          visual={
            <svg viewBox="0 0 44 26" className="w-11 h-7" aria-hidden="true">
              <path
                d="M 6 22 A 16 16 0 0 1 38 22"
                fill="none"
                stroke="rgba(150,190,185,0.16)"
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

      {/* B–E. Lower Multi-Layer Analytics Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Competency Matrix + Velocity Chart (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <SkillCompetencyMatrix inView={isInView} />

          {/* Weekly Learning Velocity & Retention Curve */}
          <div className="rounded-2xl bg-[#080D0E]/90 border border-[rgba(150,190,185,0.13)] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#F5F7F7]">
                  Learning Velocity & Retention
                </h3>
                <p className="text-[11px] text-[#748483] mt-0.5">
                  Hover any point to inspect study output and recall stability
                </p>
              </div>

              <div className="px-3 py-1.5 rounded-lg bg-[#0D1415] border border-[rgba(150,190,185,0.14)] font-mono text-xs">
                <span className="text-[#748483] mr-2">{activePoint.label}:</span>
                <span className="text-[#36E0CC] font-bold">{activePoint.hours}h</span>
                <span className="text-[#748483] mx-1.5">·</span>
                <span className="text-[#A78BFA] font-semibold">
                  {activePoint.retention}% recall
                </span>
              </div>
            </div>

            <div className="w-full overflow-hidden">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full h-36 overflow-visible"
                role="img"
                aria-label="Learning activity velocity chart"
              >
                <defs>
                  <linearGradient id="velocity-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#20C9B7" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#20C9B7" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Gridlines */}
                {[0.25, 0.55, 0.85].map((ratio, idx) => (
                  <line
                    key={idx}
                    x1={padX}
                    y1={chartH * ratio}
                    x2={chartW - padX}
                    y2={chartH * ratio}
                    stroke="rgba(150,190,185,0.08)"
                    strokeDasharray="3 4"
                  />
                ))}

                {/* Shaded Area */}
                <path d={areaPath} fill="url(#velocity-fill)" />

                {/* Animated Line */}
                <motion.path
                  key={range}
                  d={linePath}
                  fill="none"
                  stroke="#36E0CC"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reducedMotion ? false : { pathLength: 0 }}
                  animate={isInView || reducedMotion ? { pathLength: 1 } : undefined}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Interactive Data Points */}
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
                        fill={isActive ? '#36E0CC' : '#080D0E'}
                        stroke="#36E0CC"
                        strokeWidth="2"
                      />
                      <text
                        x={pt.x}
                        y={chartH - 2}
                        textAnchor="middle"
                        fill={isActive ? '#F5F7F7' : '#748483'}
                        fontSize="10"
                        fontFamily="Geist Mono, monospace"
                      >
                        {pt.label}
                      </text>
                      {/* Invisible larger hit target */}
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

        {/* Right Column: AI Insight + Career Benchmark (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <AIInsightPanel />
          <CareerReadinessPanel />
        </div>
      </div>
    </div>
  );
}
