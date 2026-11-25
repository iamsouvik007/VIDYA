import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, CheckCircle2, Sparkles, CircleDot } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface GraphNode {
  id: string;
  label: string;
  short: string;
  status: 'completed' | 'current' | 'upcoming';
  progress: string;
  detail: string;
  x: number;
  y: number;
}

const NODES: GraphNode[] = [
  {
    id: 'os-fund',
    label: 'OS Fundamentals',
    short: 'Kernel & Traps',
    status: 'completed',
    progress: '100% Mastered',
    detail: 'User/Kernel mode traps & interrupt vector foundations verified.',
    x: 82,
    y: 58,
  },
  {
    id: 'processes',
    label: 'Processes',
    short: 'PCB & Fork/Exec',
    status: 'completed',
    progress: '100% Mastered',
    detail: 'Context switching, address spaces & process states completed.',
    x: 222,
    y: 58,
  },
  {
    id: 'scheduling',
    label: 'CPU Scheduling',
    short: 'MLFQ & CFS',
    status: 'current',
    progress: '68% Active',
    detail: 'Currently mastering priority boost intervals and fairness invariants.',
    x: 152,
    y: 152,
  },
  {
    id: 'concurrency',
    label: 'Concurrency',
    short: 'Locks & Futex',
    status: 'upcoming',
    progress: 'Upcoming',
    detail: 'Recommended next technical node after CPU Scheduling mastery check.',
    x: 294,
    y: 152,
  },
];

export default function SkillDependencyGraph() {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>('scheduling');
  const activeNode = NODES.find((n) => n.id === selectedId) ?? NODES[2];

  return (
    <div className="flex flex-col justify-between h-full gap-6">
      <div className="rounded-2xl bg-[#080D0E]/92 border border-[rgba(150,190,185,0.14)] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between text-xs font-mono pb-2.5 border-b border-[rgba(150,190,185,0.11)]">
          <span className="text-[#20C9B7] font-semibold tracking-wider uppercase">
            Skill Dependency Graph
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#142021] border border-[rgba(167,139,250,0.28)] text-[10px] text-[#A78BFA]">
            <Sparkles size={10} />
            <span>AI Adaptive</span>
          </span>
        </div>

        {/* Enlarged Interactive SVG Graph */}
        <div className="relative w-full h-[220px] rounded-xl bg-[#0D1415]/85 border border-[rgba(150,190,185,0.1)] overflow-hidden">
          <div
            className="absolute inset-0 opacity-25 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgba(150,190,185,0.28) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
            aria-hidden="true"
          />

          <svg
            viewBox="0 0 375 210"
            className="w-full h-full"
            role="img"
            aria-label="OS skill dependency graph from OS Fundamentals to Concurrency"
          >
            <defs>
              <linearGradient id="dag-edge-done" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#20C9B7" />
              </linearGradient>
              <linearGradient id="dag-edge-active" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#20C9B7" />
                <stop offset="100%" stopColor="#36E0CC" />
              </linearGradient>
            </defs>

            {/* Edge 1: OS Fundamentals -> Processes (Green -> Teal) */}
            <path
              d="M 134 58 L 170 58"
              stroke="url(#dag-edge-done)"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />

            {/* Edge 2: Processes -> CPU Scheduling (Active Teal Animated) */}
            <path
              d="M 222 78 C 222 114, 152 104, 152 132"
              stroke="url(#dag-edge-active)"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="4 4"
            />
            {!reducedMotion && (
              <circle r="3.4" fill="#36E0CC">
                <animateMotion
                  dur="2.5s"
                  repeatCount="indefinite"
                  path="M 222 78 C 222 114, 152 104, 152 132"
                />
              </circle>
            )}

            {/* Edge 3: CPU Scheduling -> Concurrency (Blue Upcoming) */}
            <path
              d="M 206 152 L 240 152"
              stroke="rgba(56, 189, 248, 0.45)"
              strokeWidth="1.8"
              strokeDasharray="4 4"
              fill="none"
            />

            {/* Edge 4: Processes -> Concurrency */}
            <path
              d="M 255 76 C 284 92, 294 112, 294 132"
              stroke="rgba(56, 189, 248, 0.25)"
              strokeWidth="1.4"
              strokeDasharray="3 5"
              fill="none"
            />

            {NODES.map((node) => {
              const isSelected = node.id === selectedId;
              const fill =
                node.status === 'completed'
                  ? '#0F2621'
                  : node.status === 'current'
                  ? '#142B2C'
                  : '#0E1C28';
              const stroke = isSelected
                ? '#36E0CC'
                : node.status === 'completed'
                ? 'rgba(52,211,153,0.55)'
                : node.status === 'current'
                ? 'rgba(32,201,183,0.75)'
                : 'rgba(56,189,248,0.45)';

              return (
                <g
                  key={node.id}
                  className="cursor-pointer focus:outline-none"
                  onClick={() => setSelectedId(node.id)}
                  onFocus={() => setSelectedId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  aria-label={`${node.label}: ${node.progress}`}
                >
                  {node.status === 'current' && !reducedMotion && (
                    <motion.rect
                      x={node.x - 58}
                      y={node.y - 23}
                      width="116"
                      height="46"
                      rx="12"
                      fill="none"
                      stroke="#20C9B7"
                      strokeWidth="1.2"
                      animate={{ opacity: [0.65, 0.15, 0.65] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  )}
                  <rect
                    x={node.x - 54}
                    y={node.y - 19}
                    width="108"
                    height="38"
                    rx="10"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isSelected ? '1.9' : '1.3'}
                  />
                  <text
                    x={node.x}
                    y={node.y - 2}
                    textAnchor="middle"
                    fill="#F5F7F7"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="Inter, sans-serif"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + 12}
                    textAnchor="middle"
                    fill={
                      node.status === 'completed'
                        ? '#34D399'
                        : node.status === 'current'
                        ? '#36E0CC'
                        : '#38BDF8'
                    }
                    fontSize="9"
                    fontFamily="Geist Mono, monospace"
                  >
                    {node.short}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Node Details */}
        <div className="p-3.5 rounded-xl bg-[#142021] border border-[rgba(150,190,185,0.13)] flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F5F7F7]">
              {activeNode.status === 'completed' && (
                <CheckCircle2 size={14} className="text-[#34D399]" />
              )}
              {activeNode.status === 'current' && (
                <CircleDot size={14} className="text-[#20C9B7]" />
              )}
              {activeNode.status === 'upcoming' && (
                <CircleDot size={14} className="text-[#38BDF8]" />
              )}
              <span>{activeNode.label}</span>
            </div>
            <p className="text-xs text-[#A3B1B0] leading-snug">{activeNode.detail}</p>
          </div>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#080D0E] text-[#36E0CC] border border-[rgba(32,201,183,0.25)] shrink-0">
            {activeNode.progress}
          </span>
        </div>

        {/* Progress Track */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#748483]">
            <span>ROADMAP PROGRESSION</span>
            <span className="text-[#F5F7F7] font-semibold">68% Complete</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#142021] overflow-hidden">
            <motion.div
              initial={reducedMotion ? { width: '68%' } : { width: 0 }}
              whileInView={{ width: '68%' }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-[#34D399] via-[#20C9B7] to-[#38BDF8]"
            />
          </div>
        </div>
      </div>

      {/* Card Identity */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#142021] border border-[rgba(32,201,183,0.3)] text-[#20C9B7] flex items-center justify-center">
            <GitBranch size={16} />
          </div>
          <h3 className="text-[18px] sm:text-[20px] font-display font-bold text-[#F5F7F7]">
            Personalized Roadmaps
          </h3>
        </div>
        <p className="text-[13px] sm:text-sm text-[#A3B1B0] leading-relaxed">
          Skill dependency graphs map prerequisites mathematically around your target roles.
        </p>
      </div>
    </div>
  );
}
