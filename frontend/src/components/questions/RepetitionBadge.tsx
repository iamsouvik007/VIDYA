import React from 'react';
import { Repeat } from 'lucide-react';

interface RepetitionBadgeProps {
  isRepeated: boolean;
  referenceCount: number;
}

export const RepetitionBadge: React.FC<RepetitionBadgeProps> = ({
  isRepeated,
  referenceCount,
}) => {
  if (!isRepeated) return null;

  const label =
    referenceCount > 1
      ? `Repeated (${referenceCount} records)`
      : 'Repeated in multiple papers';

  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-[#F4A261]/40 bg-[#F4A261]/12 px-2 py-0.5 text-[10.5px] font-semibold text-[#FDBA74]">
      <Repeat className="h-3 w-3 shrink-0" />
      <span>{label}</span>
    </span>
  );
};
