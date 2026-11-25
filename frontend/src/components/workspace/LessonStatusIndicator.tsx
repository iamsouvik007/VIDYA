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
        className={`w-[18px] h-[18px] rounded-full bg-[#22C55E] text-[#05120A] shadow-[0_0_8px_rgba(52,211,153,0.28)] flex items-center justify-center shrink-0 transition-transform duration-200 motion-reduce:transition-none ${className}`}
      >
        <Check size={11} strokeWidth={3} />
      </span>
    );
  }

  if (status === 'active') {
    return (
      <span
        aria-label="Active lesson"
        title="Active lesson"
        className={`w-[18px] h-[18px] rounded-full bg-[#20C9B7]/20 border-[1.5px] border-[#36E0CC] text-[#36E0CC] shadow-[0_0_10px_rgba(54,224,204,0.35)] flex items-center justify-center shrink-0 transition-all duration-200 motion-reduce:transition-none ${className}`}
      >
        <Play size={8.5} className="translate-x-[0.5px]" fill="currentColor" />
      </span>
    );
  }

  if (status === 'locked') {
    return (
      <span
        aria-label="Locked"
        title="Locked"
        className={`w-[18px] h-[18px] rounded-full bg-[#101819] border border-[rgba(150,190,185,0.18)] text-[#515F5E] flex items-center justify-center shrink-0 ${className}`}
      >
        <Lock size={9.5} />
      </span>
    );
  }

  return (
    <span
      aria-label="Not started"
      title="Not started"
      className={`w-[18px] h-[18px] rounded-full border-[1.5px] border-[#4A5B5A] bg-[#080D0E]/60 group-hover:border-[#20C9B7]/55 transition-colors duration-200 motion-reduce:transition-none shrink-0 ${className}`}
    />
  );
}

