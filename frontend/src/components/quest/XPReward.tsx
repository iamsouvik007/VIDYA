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
          ? 'bg-[#142021] border-[rgba(150,190,185,0.22)] text-[#889B9A]'
          : 'bg-[#20C9B7]/14 border-[rgba(32,201,183,0.38)] text-[#5EEAD4]'
      } ${size === 'md' ? 'px-3 py-1 text-xs' : 'px-2 py-0.5 text-[10.5px]'}`}
    >
      <Zap size={size === 'md' ? 13 : 11} className={alreadyClaimed ? 'text-[#748483]' : 'text-[#36E0CC]'} />
      <span>{label ?? (alreadyClaimed ? `${xp} XP Claimed` : `+${xp} XP`)}</span>
    </span>
  );
}
