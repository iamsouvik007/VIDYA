import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Sparkles, Network } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface GraphNode {
  id: string;
  label: string;
  short: string;
  status: 'completed' | 'current' | 'upcoming';
  progressPct: number;
  x: number;
  y: number;
}

const NODES: GraphNode[] = [
  { id: 'os-fund', label: 'OS Fundamentals', short: 'Mastered', status: 'completed', progressPct: 100, x: 86, y: 62 },
  { id: 'processes', label: 'Processes', short: 'Mastered', status: 'completed', progressPct: 100, x: 244, y: 62 },
  { id: 'scheduling', label: 'CPU Scheduling', short: 'Active · 68%', status: 'current', progressPct: 68, x: 152, y: 170 },
  { id: 'concurrency', label: 'Concurrency', short: 'Next Track', status: 'upcoming', progressPct: 0, x: 304, y: 170 },
];

export default function SkillDependencyGraph() {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>('scheduling');
  const activeNode = NODES.find((n) => n.id === selectedId) ?? NODES[2];

  return (
    <div className="flex flex-col justify-between h-full gap-5">
      {/* Top Production Card Header with Bold Feature Copy */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#38BDF8]/12 border border-[#7DD3FC]/28 text-[#7DD3FC] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] flex items-center justify-center shrink-0">
            <GitBranch size={18} />
          </div>
          <div className="min-w-0">
            <h3 className="text-[19px] sm:text-[21px] font-display font-bold text-[#F5F7F7] tracking-[-0.025em] leading-tight">
              Personalized Roadmaps
            </h3>
            <p className="mt-1 text-[13px] sm:text-[13.5px] font-bold text-[#CBD8D7] leading-snug">
              Dynamic prerequisite paths mapped around your skill graph.
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#38BDF8]/10 border border-[#7DD3FC]/25 text-[11px] font-mono font-semibold text-[#7DD3FC] shrink-0">
          <Sparkles size={11} />
          <span>AI Path</span>
        </span>
      </div>

      {/* Recessed Product Instrument Canvas */}
      <div className="rounded-2xl bg-[#070B0C]/88 border border-white/[0.075] shadow-[inset_0_2px_12px_rgba(0,0,0,0.45)] p-4 sm:p-5 space-y-4 flex-1 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="inline-flex items-center gap-1.5 text-[#7DD3FC] font-semibold tracking-wide">
            <Network size={13} className="shrink-0" />
            <span>OS DEPENDENCY GRAPH</span>
          </span>
          <span className="text-[#839594]">4 Core Nodes</span>
        </div>

        {/* SVG Skill Dependency Graph with Precision Dot Grid */}
        <div className="relative w-full h-[228px] rounded-xl bg-[#0A1012] border border-white/[0.06] overflow-hidden">
          <svg
            viewBox="0 0 390 230"
            className="w-full h-full"
            role="img"
            aria-label="Skill dependency graph: OS Fundamentals to Concurrency"
          >
            <defs>
              <pattern id="dag-grid-dots" width="18" height="18" patternUnits="userSpaceOnUse">
                <circle cx="9" cy="9" r="0.9" fill="rgba(125, 211, 252, 0.14)" />
              </pattern>
              <linearGradient id="dag-edge-done" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
              <linearGradient id="dag-edge-active" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#7DD3FC" />
              </linearGradient>
            </defs>

            <rect width="390" height="230" fill="url(#dag-grid-dots)" />

            <path d="M 142 62 L 188 62" stroke="url(#dag-edge-done)" strokeWidth="2.4" strokeLinecap="round" />

            <path
              d="M 244 84 C 244 124, 152 114, 152 148"
              stroke="url(#dag-edge-active)"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="5 4"
            />
            {!reducedMotion && (
              <circle r="3.6" fill="#7DD3FC">
                <animateMotion dur="2.6s" repeatCount="indefinite" path="M 244 84 C 244 124, 152 114, 152 148" />
              </circle>
            )}

            <path
              d="M 210 170 L 246 170"
              stroke="rgba(125, 211, 252, 0.36)"
              strokeWidth="1.8"
              strokeDasharray="4 4"
              fill="none"
            />
            <path
              d="M 276 84 C 300 100, 304 122, 304 148"
              stroke="rgba(148, 163, 184, 0.24)"
              strokeWidth="1.4"
              strokeDasharray="3 5"
              fill="none"
            />

            {NODES.map((node) => {
              const isSelected = node.id === selectedId;
              const fill =
                node.status === 'completed'
                  ? '#0B1F1A'
                  : node.status === 'current'
                  ? '#0C1E2B'
                  : '#0E1519';
              const stroke = isSelected
                ? '#7DD3FC'
                : node.status === 'completed'
                ? 'rgba(52, 211, 153, 0.52)'
                : node.status === 'current'
                ? 'rgba(56, 189, 248, 0.65)'
                : 'rgba(148, 163, 184, 0.30)';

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
                  aria-label={`${node.label}: ${node.short}`}
                >
                  {node.status === 'current' && !reducedMotion && (
                    <motion.rect
                      x={node.x - 62}
                      y={node.y - 25}
                      width="124"
                      height="50"
                      rx="13"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="1.2"
                      animate={{ opacity: [0.65, 0.15, 0.65] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  )}
                  <rect
                    x={node.x - 58}
                    y={node.y - 21}
                    width="116"
                    height="42"
                    rx="11"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isSelected ? '2' : '1.3'}
                  />
                  <text
                    x={node.x}
                    y={node.y - 2}
                    textAnchor="middle"
                    fill="#F5F7F7"
                    fontSize="11.5"
                    fontWeight="600"
                    fontFamily="Inter, sans-serif"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + 13}
                    textAnchor="middle"
                    fill={
                      node.status === 'completed'
                        ? '#6EE7B7'
                        : node.status === 'current'
                        ? '#7DD3FC'
                        : '#94A3B8'
                    }
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.short}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Synchronized Track Mastery Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-semibold text-[#F5F7F7]">{activeNode.label}</span>
            <span className="text-[#7DD3FC] font-semibold tabular-nums">
              {activeNode.progressPct}% Mastery
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
            <motion.div
              initial={reducedMotion ? { width: `${activeNode.progressPct}%` } : { width: 0 }}
              whileInView={{ width: `${activeNode.progressPct}%` }}
              animate={{ width: `${activeNode.progressPct}%` }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-[#34D399] via-[#38BDF8] to-[#7DD3FC]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
