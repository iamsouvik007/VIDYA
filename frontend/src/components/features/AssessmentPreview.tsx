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
    bloom: 'Bloom L2 · Recall',
    score: 96,
    recommendation: 'Ready to advance to Analytical problems',
    topics: [
      { name: 'Process States', accuracy: 98 },
      { name: 'TCP Handshake', accuracy: 94 },
    ],
  },
  {
    id: 'medium',
    label: 'Applied',
    bloom: 'Bloom L4 · Analysis',
    score: 88,
    recommendation: 'Multi-Level Page Tables',
    topics: [
      { name: 'CPU Scheduling', accuracy: 95 },
      { name: 'Page Tables', accuracy: 66, flag: true },
    ],
  },
  {
    id: 'hard',
    label: 'Advanced',
    bloom: 'Bloom L6 · Synthesis',
    score: 84,
    recommendation: 'TLB Shootdown Latencies',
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
    <div ref={ref} className="flex flex-col justify-between h-full gap-6">
      <div className="rounded-2xl bg-[#080D0E]/92 border border-[rgba(150,190,185,0.14)] p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between pb-2.5 border-b border-[rgba(150,190,185,0.11)]">
          <span className="text-xs font-mono font-semibold text-[#A78BFA]">
            ADAPTIVE ENGINE
          </span>
          <span className="text-[11px] font-mono text-[#748483]">{tier.bloom}</span>
        </div>

        {/* Difficulty Progression Stepper */}
        <div className="grid grid-cols-3 gap-1.5" role="tablist" aria-label="Assessment difficulty tiers">
          {TIERS.map((item, idx) => {
            const active = idx === tierIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTierIdx(idx)}
                className={`py-1.5 px-2 rounded-lg text-[11px] font-mono transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#142021] text-[#F5F7F7] border-[rgba(167,139,250,0.45)]'
                    : 'bg-[#0D1415] text-[#748483] border-[rgba(150,190,185,0.09)] hover:text-[#A3B1B0]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Circular Score Ring + Topic Breakdown */}
        <div className="flex items-center gap-4 p-3.5 rounded-xl bg-[#0D1415] border border-[rgba(150,190,185,0.11)]">
          <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
              <circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke="rgba(150,190,185,0.14)"
                strokeWidth="5"
              />
              <motion.circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke="#A78BFA"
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
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-sm font-display font-bold text-[#F5F7F7]">
                {tier.score}%
              </span>
            </div>
          </div>

          <div className="flex-1 space-y-2.5 min-w-0">
            {tier.topics.map((topic) => (
              <div key={topic.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#F5F7F7] truncate flex items-center gap-1.5">
                    {topic.flag && <AlertTriangle size={11} className="text-[#FB7185] shrink-0" />}
                    <span className="truncate">{topic.name}</span>
                  </span>
                  <span className={topic.flag ? 'text-[#FB7185]' : 'text-[#34D399]'}>
                    {topic.accuracy}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#142021] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      topic.flag ? 'bg-[#FB7185]' : 'bg-[#20C9B7]'
                    }`}
                    style={{ width: `${topic.accuracy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Amber Recommendation Banner */}
        <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#142021] border border-[rgba(244,162,97,0.28)] text-[11px] font-mono">
          <span className="text-[#F4A261] font-semibold">Recommended</span>
          <span className="text-[#F5F7F7] truncate ml-2">{tier.recommendation}</span>
        </div>
      </div>

      {/* Card Identity */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#142021] border border-[rgba(167,139,250,0.3)] text-[#A78BFA] flex items-center justify-center">
            <Target size={15} />
          </div>
          <h3 className="text-[18px] sm:text-[19px] font-display font-bold text-[#F5F7F7]">
            Adaptive Assessments
          </h3>
        </div>
        <p className="text-[13px] text-[#A3B1B0] leading-relaxed">
          Diagnostic evaluations scale dynamically to surface weak spots before interviews.
        </p>
      </div>
    </div>
  );
}
