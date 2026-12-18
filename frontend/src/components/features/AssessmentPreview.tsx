import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Target, AlertTriangle } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface DifficultyTier {
  id: 'easy' | 'medium' | 'hard';
  label: string;
  bloom: string;
  score: number;
  recommendation: string;
  topics: Array<{ name: string; accuracy: number; flag?: boolean }>;
}

const TIERS: DifficultyTier[] = [
  {
    id: 'easy',
    label: 'Foundations',
    bloom: 'Bloom L2',
    score: 96,
    recommendation: 'Advance to Applied scenarios',
    topics: [
      { name: 'Process States', accuracy: 98 },
      { name: 'TCP Handshake', accuracy: 94 },
    ],
  },
  {
    id: 'medium',
    label: 'Applied',
    bloom: 'Bloom L4',
    score: 88,
    recommendation: 'Reinforce Multi-Level Page Tables',
    topics: [
      { name: 'CPU Scheduling', accuracy: 95 },
      { name: 'Page Tables', accuracy: 66, flag: true },
    ],
  },
  {
    id: 'hard',
    label: 'Advanced',
    bloom: 'Bloom L6',
    score: 84,
    recommendation: 'Drill TLB Shootdown Latencies',
    topics: [
      { name: 'Lock-Free Queues', accuracy: 89 },
      { name: 'TLB Shootdowns', accuracy: 62, flag: true },
    ],
  },
];

export default function AssessmentPreview() {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [tierIdx, setTierIdx] = useState<number>(1);

  const tier = TIERS[tierIdx];
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - tier.score / 100);

  return (
    <div ref={ref} className="flex flex-col justify-between h-full gap-5">
      {/* Top Production Card Header with Bold Feature Copy */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#A78BFA]/12 border border-[#C4B5FD]/28 text-[#C4B5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] flex items-center justify-center shrink-0">
            <Target size={17} />
          </div>
          <div className="min-w-0">
            <h3 className="text-[18px] sm:text-[20px] font-display font-bold text-[#F8FAFC] tracking-[-0.025em] leading-tight">
              Adaptive Assessments
            </h3>
            <p className="mt-1 text-[13px] font-bold text-[#CBD8D7] leading-snug">
              Dynamic difficulty engine targeting hidden concept gaps.
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-[#A78BFA]/10 border border-[#C4B5FD]/25 text-[11px] font-mono font-semibold text-[#C4B5FD] shrink-0">
          {tier.bloom}
        </span>
      </div>

      {/* Recessed Product Instrument Canvas */}
      <div className="rounded-2xl bg-[#070B0C]/88 border border-white/[0.075] shadow-[inset_0_2px_12px_rgba(2,6,23,0.45)] p-4 sm:p-5 space-y-3.5 flex-1 flex flex-col justify-between">
        {/* Difficulty Progression Stepper */}
        <div
          className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-black/35 border border-white/[0.06]"
          role="tablist"
          aria-label="Assessment difficulty tiers"
        >
          {TIERS.map((item, idx) => {
            const active = idx === tierIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTierIdx(idx)}
                className={`py-1.5 px-2 rounded-lg text-[11px] font-mono font-semibold transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#A78BFA]/16 text-[#F8FAFC] border-[#C4B5FD]/35'
                    : 'text-[#839594] border-transparent hover:text-[#CBD8D7]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Circular Score Ring + Topic Strengths */}
        <div className="flex items-center gap-4 p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06]">
          <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
              <circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke="rgba(167,139,250,0.16)"
                strokeWidth="5"
              />
              <motion.circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke="#C4B5FD"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{
                  strokeDashoffset: isInView || reducedMotion ? dashOffset : circumference,
                }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-display font-bold text-[#F8FAFC] tabular-nums">
                {tier.score}%
              </span>
            </div>
          </div>

          <div className="flex-1 space-y-2.5 min-w-0">
            {tier.topics.map((topic) => (
              <div key={topic.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#F8FAFC] font-medium truncate flex items-center gap-1.5">
                    {topic.flag && <AlertTriangle size={11} className="text-[#FB7185] shrink-0" />}
                    <span className="truncate">{topic.name}</span>
                  </span>
                  <span className={`font-semibold tabular-nums ${topic.flag ? 'text-[#FB7185]' : 'text-[#6EE7B7]'}`}>
                    {topic.accuracy}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      topic.flag ? 'bg-[#FB7185]' : 'bg-gradient-to-r from-[#8B5CF6] to-[#C4B5FD]'
                    }`}
                    style={{ width: `${topic.accuracy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Harmonic Violet Recommendation Footer */}
        <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#A78BFA]/[0.08] border border-[#C4B5FD]/22 text-[11px] font-mono">
          <span className="text-[#C4B5FD] font-bold shrink-0">AI Focus</span>
          <span className="text-[#F8FAFC] font-medium truncate ml-2">{tier.recommendation}</span>
        </div>
      </div>
    </div>
  );
}
