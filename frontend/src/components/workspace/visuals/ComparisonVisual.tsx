import React from 'react';

export interface ComparisonCardItem {
  title: string;
  tag?: string;
  accent: string;
  points: string[];
  footer?: string;
}

export const ComparisonVisual: React.FC<{
  items: ComparisonCardItem[];
}> = ({ items }) => {
  const cols =
    items.length === 2
      ? 'md:grid-cols-2'
      : items.length === 3
      ? 'md:grid-cols-3'
      : 'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <div className={`grid gap-3 ${cols}`}>
      {items.map((item, idx) => (
        <div
          key={idx}
          className="flex flex-col justify-between rounded-xl border bg-[#0B1120] p-3.5"
          style={{
            borderColor: `${item.accent}42`,
            boxShadow: `inset 0 2px 0 ${item.accent}90`,
          }}
        >
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div
                className="font-display text-[13px] font-semibold leading-snug"
                style={{ color: '#F1F5F9' }}
              >
                {item.title}
              </div>
              {item.tag && (
                <span
                  className="shrink-0 rounded border px-1.5 py-0.5 font-mono text-[9.5px] font-medium"
                  style={{
                    borderColor: `${item.accent}45`,
                    backgroundColor: `${item.accent}18`,
                    color: item.accent,
                  }}
                >
                  {item.tag}
                </span>
              )}
            </div>
            <ul className="space-y-1.5">
              {item.points.map((pt, pIdx) => (
                <li
                  key={pIdx}
                  className="flex items-start gap-2 text-[11.5px] leading-snug text-[#CBD5E1]"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.accent }}
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          {item.footer && (
            <div
              className="mt-3 border-t border-[#1E293B] pt-2 font-mono text-[10px]"
              style={{ color: item.accent }}
            >
              {item.footer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
