import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, HelpCircle, XCircle } from 'lucide-react';
import type { InlineQuickCheckItem } from '../../content/operating-systems/types';

interface InlineQuickCheckProps {
  item: InlineQuickCheckItem;
  resolved?: boolean;
  onMarkResolved?: (checkId: string) => void;
}

export const InlineQuickCheck: React.FC<InlineQuickCheckProps> = ({
  item,
  resolved = false,
  onMarkResolved,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const isCorrect = submitted && selectedIdx === item.correctIndex;

  const handleSubmit = () => {
    if (selectedIdx === null) return;
    setSubmitted(true);
    if (selectedIdx === item.correctIndex && onMarkResolved) {
      onMarkResolved(item.id);
    }
  };

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-white/[0.08] bg-[#090C0D] transition-colors">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition hover:bg-white/[0.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20C9B7] cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          {resolved || isCorrect ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#34D399]" />
          ) : (
            <HelpCircle className="h-4 w-4 shrink-0 text-[#20C9B7]" />
          )}
          <span className="text-[11px] font-mono font-medium uppercase tracking-wider text-[#20C9B7]">
            Quick Check
          </span>
          <span className="hidden text-xs text-[#8E9F9E] sm:inline">
            — {item.question.slice(0, 72)}
            {item.question.length > 72 ? '...' : ''}
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#6B7A79] transition-transform ${
            expanded ? 'rotate-180 text-[#36E0CC]' : ''
          }`}
        />
      </button>

      {expanded && (
        <div className="border-t border-white/[0.07] px-4 py-3.5">
          <p className="text-sm font-normal text-[#F5F7F7]">{item.question}</p>

          <div className="mt-3 space-y-2">
            {item.options.map((opt, idx) => {
              const isSelected = selectedIdx === idx;
              const showRight = submitted && idx === item.correctIndex;
              const showWrong = submitted && isSelected && idx !== item.correctIndex;

              return (
                <button
                  key={`${item.id}-opt-${idx}`}
                  type="button"
                  onClick={() => {
                    if (submitted) setSubmitted(false);
                    setSelectedIdx(idx);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition cursor-pointer ${
                    showRight
                      ? 'border-[#34D399]/50 bg-[#34D399]/10 text-[#F5F7F7]'
                      : showWrong
                      ? 'border-[#FB7185]/50 bg-[#FB7185]/10 text-[#FDA4AF]'
                      : isSelected
                      ? 'border-[#20C9B7]/55 bg-[#20C9B7]/10 text-[#F5F7F7]'
                      : 'border-white/[0.08] bg-[#050606] text-[#A3B1B0] hover:border-white/[0.16] hover:text-[#F5F7F7]'
                  }`}
                >
                  <span>{opt}</span>
                  {showRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#34D399]" />}
                  {showWrong && <XCircle className="h-4 w-4 shrink-0 text-[#FB7185]" />}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              disabled={selectedIdx === null}
              onClick={handleSubmit}
              className="rounded-lg bg-[#20C9B7] px-3.5 py-1.5 text-xs font-semibold text-[#080D0E] transition hover:bg-[#36E0CC] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check Answer
            </button>

            {submitted && (
              <span
                className={`text-xs font-medium ${
                  isCorrect ? 'text-[#34D399]' : 'text-[#FB7185]'
                }`}
              >
                {isCorrect ? 'Spot on!' : 'Review the explanation below:'}
              </span>
            )}
          </div>

          {submitted && (
            <div className="mt-3 rounded-lg border border-white/10 bg-[#080D0E]/80 p-3 text-xs leading-relaxed text-[#A3B1B0]">
              <strong className="text-[#F5F7F7]">Explanation: </strong>
              {item.explanation}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
