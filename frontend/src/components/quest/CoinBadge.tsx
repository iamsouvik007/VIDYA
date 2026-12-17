import React from 'react';
import { Coins } from 'lucide-react';

interface CoinBadgeProps {
  coins: number;
  alreadyClaimed?: boolean;
  label?: string;
}

export const CoinBadge: React.FC<CoinBadgeProps> = ({
  coins,
  alreadyClaimed = false,
  label,
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10.5px] font-mono font-bold tabular-nums ${
        alreadyClaimed
          ? 'border-[#F4A261]/25 bg-[#F4A261]/10 text-[#FDBA74]/80'
          : 'border-[#F4A261]/45 bg-[#F4A261]/15 text-[#FDBA74]'
      }`}
    >
      <Coins size={11} className="text-[#F4A261]" />
      <span>+{coins} Coins</span>
      {label && <span className="text-[9.5px] opacity-80">({label})</span>}
    </span>
  );
};
