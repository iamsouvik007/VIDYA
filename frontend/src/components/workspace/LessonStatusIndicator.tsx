import React from 'react';
import { Check, Play, Lock } from 'lucide-react';

export type LessonNodeStatus = 'active' | 'completed' | 'not-started' | 'locked';

interface LessonStatusIndicatorProps {
  status: LessonNodeStatus;
  className?: string;
}

/**
 * Accessible lesson progression badge pairing clear iconography with Obsidian Carbon semantics.
 * Completed uses Sage Green (#72A386); Active uses crisp white/metallic-teal emphasis.
 */
export default function LessonStatusIndicator({
  status,
  className = '',
}: LessonStatusIndicatorProps) {
  if (status === 'completed') {
    return (
      <span
        aria-label="Completed"
        title="Completed"
        className={`w-4 h-4 rounded-full bg-[#72A386] text-[#040608] flex items-center justify-center shrink-0 transition-transform duration-150 motion-reduce:transition-none ${className}`}
      >
        <Check size={10} strokeWidth={2.75} />
      </span>
    );
  }

  if (status === 'active') {
    return (
      <span
        aria-label="Active lesson"
        title="Active lesson"
        className={`w-4 h-4 rounded-full bg-[#2D7D7B]/24 border border-[#6FB2AE]/92 text-[#8CC8C4] shadow-[0_0_8px_rgba(111,178,174,0.38),0_0_12px_rgba(45,125,123,0.22)] flex items-center justify-center shrink-0 transition-colors duration-150 motion-reduce:transition-none ${className}`}
      >
        <Play size={7.5} className="translate-x-[0.5px]" fill="currentColor" />
      </span>
    );
  }

  if (status === 'locked') {
    return (
      <span
        aria-label="Locked"
        title="Locked"
        className={`w-4 h-4 rounded-full bg-[#0B1017] border border-[#1C2633] text-[#4E5A68] flex items-center justify-center shrink-0 ${className}`}
      >
        <Lock size={8.5} />
      </span>
    );
  }

  return (
    <span
      aria-label="Not started"
      title="Not started"
      className={`w-4 h-4 rounded-full border border-[#273545] bg-transparent group-hover:border-[#6D98BC]/70 transition-colors duration-150 motion-reduce:transition-none shrink-0 ${className}`}
    />
  );
}

