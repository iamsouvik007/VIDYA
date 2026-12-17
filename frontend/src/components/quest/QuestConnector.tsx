import React from 'react';
import { motion } from 'framer-motion';
import type { QuestNodeState } from '../../content/operating-systems/knowledgeQuest';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface ConnectorSegmentPoint {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  completed: boolean;
  unlockedTarget: boolean;
  targetState: QuestNodeState;
}

interface QuestConnectorProps {
  segments: ConnectorSegmentPoint[];
  totalHeight: number;
}

/**
 * Continuous SVG Bezier path layer connecting winding QuestNodes with animated teal/emerald progress lines.
 * Uses viewBox width 400 scaled fluidly while preserving vertical pixel exactness.
 */
export default function QuestConnector({ segments, totalHeight }: QuestConnectorProps) {
  const reducedMotion = useReducedMotion();

  return (
    <svg
      viewBox={`0 0 400 ${totalHeight}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    >
      <defs>
        <linearGradient id="vidya-quest-completed-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="50%" stopColor="#20C9B7" />
          <stop offset="100%" stopColor="#36E0CC" />
        </linearGradient>
      </defs>

      {segments.map((seg, idx) => {
        const midY = (seg.fromY + seg.toY) / 2;
        const d = `M ${seg.fromX} ${seg.fromY} C ${seg.fromX} ${midY}, ${seg.toX} ${midY}, ${seg.toX} ${seg.toY}`;

        return (
          <g key={idx}>
            {/* Base Dashed Muted Guide Path */}
            <path
              d={d}
              fill="none"
              stroke="rgba(150,190,185,0.16)"
              strokeWidth="4"
              strokeDasharray={seg.unlockedTarget ? undefined : '7 7'}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />

            {/* Animated Teal/Emerald Active/Completed Progress Overlay */}
            {(seg.completed || seg.unlockedTarget) && (
              <motion.path
                d={d}
                fill="none"
                stroke={
                  seg.completed ? 'url(#vidya-quest-completed-grad)' : 'rgba(54, 224, 204, 0.55)'
                }
                strokeWidth={seg.completed ? '4.5' : '3.5'}
                strokeDasharray={seg.completed ? undefined : '6 6'}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={reducedMotion ? false : { pathLength: 0, opacity: 0.25 }}
                whileInView={reducedMotion ? {} : { pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
