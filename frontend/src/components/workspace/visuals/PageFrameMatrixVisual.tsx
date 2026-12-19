import React from 'react';

export interface PageFrameStep {
  ref: number | string;
  frames: Array<number | string | null>;
  hit: boolean;
  replacedIdx?: number;
}

export const PageFrameMatrixVisual: React.FC<{
  title?: string;
  steps: PageFrameStep[];
  frameCount: number;
  faults: number;
  hits: number;
  accent?: string;
  note?: string;
}> = ({ title, steps, frameCount, faults, hits, accent = '#60A5FA', note }) => {
  const total = steps.length;
  const hitRate = total > 0 ? ((hits / total) * 100).toFixed(1) : '0.0';

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: accent }}
          />
          {title && (
            <span className="font-mono text-[11px] font-semibold text-[#E2E8F0]">
              {title}
            </span>
          )}
          {note && <span className="text-[10.5px] text-[#94A3B8]">{note}</span>}
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="rounded border border-[#F87171]/40 bg-[#F87171]/12 px-2 py-0.5 text-[#FCA5A5]">
            Faults: {faults}
          </span>
          <span className="rounded border border-[#34D399]/40 bg-[#34D399]/12 px-2 py-0.5 text-[#6EE7B7]">
            Hits: {hits} ({hitRate}%)
          </span>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#1E293B] bg-[#0B1120]">
        <table className="w-full min-w-[500px] border-collapse text-center font-mono text-[10.5px]">
          <thead>
            <tr className="border-b border-[#1E293B] bg-[#0F172A]">
              <th className="sticky left-0 bg-[#0F172A] px-2 py-1.5 text-left text-[9.5px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                Ref
              </th>
              {steps.map((s, idx) => (
                <th
                  key={idx}
                  className={`border-l border-[#1E293B] px-1.5 py-1.5 font-bold ${
                    s.hit ? 'text-[#6EE7B7]' : 'text-[#F8FAFC]'
                  }`}
                >
                  {s.ref}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: frameCount }).map((_, fIdx) => (
              <tr key={fIdx} className="border-b border-[#1E293B]/60">
                <td className="sticky left-0 bg-[#0B1120] px-2 py-1.5 text-left text-[9.5px] font-medium text-[#64748B]">
                  F{fIdx}
                </td>
                {steps.map((s, sIdx) => {
                  const val = s.frames[fIdx];
                  const isReplaced = !s.hit && s.replacedIdx === fIdx;
                  return (
                    <td
                      key={sIdx}
                      className={`border-l border-[#1E293B]/70 px-1.5 py-1.5 transition-colors ${
                        isReplaced
                          ? 'bg-[#3B82F6]/20 font-bold text-[#93C5FD]'
                          : s.hit
                          ? 'bg-[#34D399]/8 text-[#A7F3D0]'
                          : 'text-[#CBD5E1]'
                      }`}
                    >
                      {val === null || val === undefined ? '—' : val}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr>
              <td className="sticky left-0 bg-[#0B1120] px-2 py-1 text-left text-[9.5px] font-semibold uppercase text-[#64748B]">
                Res
              </td>
              {steps.map((s, sIdx) => (
                <td
                  key={sIdx}
                  className={`border-l border-[#1E293B]/70 px-1 py-1 text-[9.5px] font-bold ${
                    s.hit
                      ? 'bg-[#34D399]/14 text-[#34D399]'
                      : 'bg-[#F87171]/12 text-[#F87171]'
                  }`}
                >
                  {s.hit ? 'H' : 'F'}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
