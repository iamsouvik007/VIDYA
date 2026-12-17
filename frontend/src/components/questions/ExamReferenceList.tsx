import React from 'react';
import { Calendar } from 'lucide-react';
import type { ExamReference } from '../../content/operating-systems/types';

interface ExamReferenceListProps {
  references: ExamReference[];
  compact?: boolean;
}

export const ExamReferenceList: React.FC<ExamReferenceListProps> = ({
  references,
  compact = false,
}) => {
  if (!references.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {references.map((ref, idx) => {
        const isVidya = ref.university === 'VIDYA';
        return (
          <span
            key={`${ref.rawLabel}-${idx}`}
            className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10.5px] ${
              isVidya
                ? 'border-[#A78BFA]/35 bg-[#A78BFA]/10 text-[#C4B5FD]'
                : ref.university === 'MAKAUT'
                ? 'border-[#20C9B7]/35 bg-[#20C9B7]/10 text-[#5EEAD4]'
                : 'border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#7DD3FC]'
            }`}
          >
            {!compact && <Calendar className="h-2.5 w-2.5 shrink-0" />}
            <span>{ref.rawLabel}</span>
          </span>
        );
      })}
    </div>
  );
};
