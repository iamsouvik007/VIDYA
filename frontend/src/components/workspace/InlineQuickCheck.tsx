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
    <div className="my-5 overflow-hidden rounded-xl border border-[#273449] bg-[#111827] transition-colors">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          {resolved || isCorrect ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#34D399]" />
          ) : (
            <HelpCircle className="h-4 w-4 shrink-0 text-[#60A5FA]" />
          )}
          <span className="text-[11px] font-mono font-medium uppercase tracking-wider text-[#93C5FD]">
            Quick Check
          </span>
          <span className="hidden text-xs text-[#94A3B8] sm:inline">
            — {item.question.slice(0, 72)}
            {item.question.length > 72 ? '...' : ''}
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#94A3B8] transition-transform ${expanded ? 'rotate-180 text-[#60A5FA]' : ''
            }`}
        />
      </button>

      {expanded && (
        <div className="border-t border-[#273449] px-4 py-3.5">
          <p className="text-sm font-normal text-[#F8FAFC]">{item.question}</p>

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
                  className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition cursor-pointer ${showRight
                    ? 'border-[#34D399]/55 bg-[#34D399]/14 text-[#F8FAFC]'
                    : showWrong
                      ? 'border-[#F59E0B]/55 bg-[#F59E0B]/14 text-[#F8FAFC]'
                      : isSelected
                        ? 'border-[#60A5FA]/52 bg-[#172033] text-[#F8FAFC]'
                        : 'border-[#273449] bg-[#0B1120] text-[#94A3B8] hover:border-[#334155] hover:text-[#F8FAFC]'
                    }`}
                >
                  <span>{opt}</span>
                  {showRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#34D399]" />}
                  {showWrong && <XCircle className="h-4 w-4 shrink-0 text-[#F59E0B]" />}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              disabled={selectedIdx === null}
              onClick={handleSubmit}
              className="rounded-lg btn-metallic-teal px-3.5 py-1.5 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              Check Answer
            </button>

            {submitted && (
              <span
                className={`text-xs font-medium ${isCorrect ? 'text-[#6EE7B7]' : 'text-[#FCD34D]'
                  }`}
              >
                {isCorrect ? 'Spot on!' : 'Review the explanation below:'}
              </span>
            )}
          </div>

          {submitted && (
            <div className="mt-3 rounded-lg border border-[#273449] bg-[#0B1120] p-3 text-xs leading-relaxed text-[#94A3B8]">
              <strong className="text-[#F8FAFC]">Explanation: </strong>
              {item.explanation}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
