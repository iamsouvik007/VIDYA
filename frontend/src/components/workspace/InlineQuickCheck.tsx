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
    <div className="my-5 overflow-hidden rounded-xl border border-[#1C2633] bg-[#0B1017] transition-colors">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-[#101722] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6FB2AE] cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          {resolved || isCorrect ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#72A386]" />
          ) : (
            <HelpCircle className="h-4 w-4 shrink-0 text-[#6FB2AE]" />
          )}
          <span className="text-[11px] font-mono font-medium uppercase tracking-wider text-[#8CC8C4]">
            Quick Check
          </span>
          <span className="hidden text-xs text-[#95A2B0] sm:inline">
            — {item.question.slice(0, 72)}
            {item.question.length > 72 ? '...' : ''}
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#6C7A89] transition-transform ${expanded ? 'rotate-180 text-[#6FB2AE]' : ''
            }`}
        />
      </button>

      {expanded && (
        <div className="border-t border-[#1C2633] px-4 py-3.5">
          <p className="text-sm font-normal text-[#EEF2F6]">{item.question}</p>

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
                    ? 'border-[#72A386]/55 bg-[#72A386]/14 text-[#EEF2F6]'
                    : showWrong
                      ? 'border-[#CCA068]/55 bg-[#CCA068]/14 text-[#EEF2F6]'
                      : isSelected
                        ? 'border-[#6FB2AE]/52 bg-[#101722] text-[#EEF2F6]'
                        : 'border-[#1C2633] bg-[#060A0E] text-[#95A2B0] hover:border-[#273545] hover:text-[#EEF2F6]'
                    }`}
                >
                  <span>{opt}</span>
                  {showRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#72A386]" />}
                  {showWrong && <XCircle className="h-4 w-4 shrink-0 text-[#CCA068]" />}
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
                className={`text-xs font-medium ${isCorrect ? 'text-[#94C0A6]' : 'text-[#DDB788]'
                  }`}
              >
                {isCorrect ? 'Spot on!' : 'Review the explanation below:'}
              </span>
            )}
          </div>

          {submitted && (
            <div className="mt-3 rounded-lg border border-[#1C2633] bg-[#060A0E] p-3 text-xs leading-relaxed text-[#95A2B0]">
              <strong className="text-[#EEF2F6]">Explanation: </strong>
              {item.explanation}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
