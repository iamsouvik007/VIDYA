import React from 'react';
import { Check, Play, Lock } from 'lucide-react';

export type LessonNodeStatus = 'active' | 'completed' | 'not-started' | 'locked';

interface LessonStatusIndicatorProps {
  status: LessonNodeStatus;
  className?: string;
}

/**
 * Accessible lesson progression badge pairing clear iconography with Obsidian Carbon semantics.
 * Completed uses Sage Green (#34D399); Active uses crisp white/metallic-teal emphasis.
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
        className={`w-4 h-4 rounded-full bg-[#34D399] text-[#080B14] flex items-center justify-center shrink-0 transition-transform duration-150 motion-reduce:transition-none ${className}`}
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
        className={`w-4 h-4 rounded-full bg-[#2563EB]/24 border border-[#60A5FA]/92 text-[#93C5FD] shadow-[0_0_8px_rgba(96,165,250,0.38),0_0_12px_rgba(37,99,235,0.22)] flex items-center justify-center shrink-0 transition-colors duration-150 motion-reduce:transition-none ${className}`}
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
        className={`w-4 h-4 rounded-full bg-[#111827] border border-[#273449] text-[#64748B] flex items-center justify-center shrink-0 ${className}`}
      >
        <Lock size={8.5} />
      </span>
    );
  }

  return (
    <span
      aria-label="Not started"
      title="Not started"
      className={`w-4 h-4 rounded-full border border-[#334155] bg-transparent group-hover:border-[#60A5FA]/70 transition-colors duration-150 motion-reduce:transition-none shrink-0 ${className}`}
    />
  );
}

