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
    <div className="my-5 overflow-hidden rounded-xl border border-[#243840] bg-[#101E24] transition-colors">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-[#15262D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35B4A5] cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          {resolved || isCorrect ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#35B4A5]" />
          ) : (
            <HelpCircle className="h-4 w-4 shrink-0 text-[#35B4A5]" />
          )}
          <span className="text-[11px] font-mono font-medium uppercase tracking-wider text-[#63C8B9]">
            Quick Check
          </span>
          <span className="hidden text-xs text-[#B3C0C5] sm:inline">
            — {item.question.slice(0, 72)}
            {item.question.length > 72 ? '...' : ''}
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#82939A] transition-transform ${
            expanded ? 'rotate-180 text-[#63C8B9]' : ''
          }`}
        />
      </button>

      {expanded && (
        <div className="border-t border-[#243840] px-4 py-3.5">
          <p className="text-sm font-normal text-[#E8EFF1]">{item.question}</p>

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
                      ? 'border-[#35B4A5]/60 bg-[#269B8D]/16 text-[#E8EFF1]'
                      : showWrong
                      ? 'border-[#D1965C]/60 bg-[#D1965C]/14 text-[#E8EFF1]'
                      : isSelected
                      ? 'border-[#35B4A5]/55 bg-[#15262D] text-[#E8EFF1]'
                      : 'border-[#243840] bg-[#0B1519] text-[#B3C0C5] hover:border-[#30464D] hover:text-[#E8EFF1]'
                  }`}
                >
                  <span>{opt}</span>
                  {showRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#35B4A5]" />}
                  {showWrong && <XCircle className="h-4 w-4 shrink-0 text-[#D9A773]" />}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              disabled={selectedIdx === null}
              onClick={handleSubmit}
              className="rounded-lg bg-[#269B8D] px-3.5 py-1.5 text-xs font-semibold text-[#081214] transition hover:bg-[#21877C] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check Answer
            </button>

            {submitted && (
              <span
                className={`text-xs font-medium ${
                  isCorrect ? 'text-[#63C8B9]' : 'text-[#D9A773]'
                }`}
              >
                {isCorrect ? 'Spot on!' : 'Review the explanation below:'}
              </span>
            )}
          </div>

          {submitted && (
            <div className="mt-3 rounded-lg border border-[#243840] bg-[#0B1519] p-3 text-xs leading-relaxed text-[#B3C0C5]">
              <strong className="text-[#E8EFF1]">Explanation: </strong>
              {item.explanation}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
