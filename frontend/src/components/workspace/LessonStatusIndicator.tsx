import React from 'react';
import { Check, Play, Lock } from 'lucide-react';

export type LessonNodeStatus = 'active' | 'completed' | 'not-started' | 'locked';

interface LessonStatusIndicatorProps {
  status: LessonNodeStatus;
  className?: string;
}

/**
 * Minimal IDE-grade lesson progression node:
 * Completed = Emerald (#34D399), Active = crisp Electric Blue (#3B82F6 / #93C5FD), Neutral = Slate.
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
        className={`w-4 h-4 rounded-full bg-[#34D399]/18 border border-[#34D399]/60 text-[#34D399] flex items-center justify-center shrink-0 transition-transform duration-150 motion-reduce:transition-none ${className}`}
      >
        <Check size={9.5} strokeWidth={2.75} />
      </span>
    );
  }

  if (status === 'active') {
    return (
      <span
        aria-label="Active lesson"
        title="Active lesson"
        className={`w-4 h-4 rounded-full bg-[#2563EB]/22 border border-[#60A5FA] text-[#93C5FD] flex items-center justify-center shrink-0 transition-colors duration-150 motion-reduce:transition-none ${className}`}
      >
        <Play size={7} className="translate-x-[0.5px]" fill="currentColor" />
      </span>
    );
  }

  if (status === 'locked') {
    return (
      <span
        aria-label="Locked"
        title="Locked"
        className={`w-4 h-4 rounded-full bg-[#0F172A] border border-[#273449] text-[#475569] flex items-center justify-center shrink-0 ${className}`}
      >
        <Lock size={8.5} />
      </span>
    );
  }

  return (
    <span
      aria-label="Not started"
      title="Not started"
      className={`w-4 h-4 rounded-full border border-[#334155] bg-transparent group-hover:border-[#60A5FA]/65 transition-colors duration-150 motion-reduce:transition-none shrink-0 ${className}`}
    />
  );
}
