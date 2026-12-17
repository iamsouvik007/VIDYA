import React from 'react';
import { Check, Play, Lock } from 'lucide-react';

export type LessonNodeStatus = 'active' | 'completed' | 'not-started' | 'locked';

interface LessonStatusIndicatorProps {
  status: LessonNodeStatus;
  className?: string;
}

/**
 * Accessible lesson progression badge pairing clear iconography with Midnight Teal semantic colours.
 * Never relies on colour alone to distinguish lesson state.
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
        className={`w-4 h-4 rounded-full bg-[#22C55E]/90 text-[#050606] flex items-center justify-center shrink-0 transition-transform duration-150 motion-reduce:transition-none ${className}`}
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
        className={`w-4 h-4 rounded-full bg-[#20C9B7]/16 border border-[#20C9B7] text-[#36E0CC] flex items-center justify-center shrink-0 transition-colors duration-150 motion-reduce:transition-none ${className}`}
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
        className={`w-4 h-4 rounded-full bg-[#0A0D0E] border border-white/[0.12] text-[#5B6968] flex items-center justify-center shrink-0 ${className}`}
      >
        <Lock size={8.5} />
      </span>
    );
  }

  return (
    <span
      aria-label="Not started"
      title="Not started"
      className={`w-4 h-4 rounded-full border border-[#364140] bg-transparent group-hover:border-[#20C9B7]/50 transition-colors duration-150 motion-reduce:transition-none shrink-0 ${className}`}
    />
  );
}

