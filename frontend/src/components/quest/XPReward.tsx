import React from 'react';
import { Zap } from 'lucide-react';

interface XPRewardProps {
  xp: number;
  alreadyClaimed?: boolean;
  label?: string;
  size?: 'sm' | 'md';
}

export default function XPReward({
  xp,
  alreadyClaimed = false,
  label,
  size = 'sm',
}: XPRewardProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-mono font-bold tabular-nums border ${
        alreadyClaimed
          ? 'bg-[#0F172A] border-[rgba(148,163,184,0.22)] text-[#94A3B8]'
          : 'bg-[#3B82F6]/14 border-[rgba(59,130,246,0.38)] text-[#93C5FD]'
      } ${size === 'md' ? 'px-3 py-1 text-xs' : 'px-2 py-0.5 text-[10.5px]'}`}
    >
      <Zap size={size === 'md' ? 13 : 11} className={alreadyClaimed ? 'text-[#64748B]' : 'text-[#60A5FA]'} />
      <span>{label ?? (alreadyClaimed ? `${xp} XP Claimed` : `+${xp} XP`)}</span>
    </span>
  );
}
