import React from 'react';

export interface GanttSlice {
  label: string;
  start: number;
  end: number;
  color?: string;
  note?: string;
  idle?: boolean;
}

export interface GanttRow {
  heading: string;
  sublabel?: string;
  accent?: string;
  slices: GanttSlice[];
  summaryPill?: string;
}

export interface GanttMetricRow {
  process: string;
  at?: string | number;
  bt?: string | number;
  ct?: string | number;
  tat?: string | number;
  wt?: string | number;
  rt?: string | number;
}

const DEFAULT_PROC_COLORS: Record<string, string> = {
  P1: '#3B82F6',
  P2: '#22D3EE',
  P3: '#8B5CF6',
  P4: '#34D399',
  P5: '#F59E0B',
  T1: '#3B82F6',
  T2: '#F472B6',
  T3: '#34D399',
  IDLE: '#334155',
};

function resolveColor(slice: GanttSlice): string {
  if (slice.color) return slice.color;
  if (slice.idle) return '#1E293B';
  return DEFAULT_PROC_COLORS[slice.label.toUpperCase()] ?? '#6366F1';
}

export const GanttChartVisual: React.FC<{
  rows: GanttRow[];
  metrics?: GanttMetricRow[];
  metricsTitle?: string;
  unit?: string;
  maxTime?: number;
}> = ({ rows, metrics, metricsTitle, unit = '', maxTime }) => {
  const computedMax =
    maxTime ??
    Math.max(
      1,
      ...rows.flatMap((r) => r.slices.map((s) => s.end))
    );

  const svgW = 680;
  const padL = 18;
  const padR = 18;
  const chartW = svgW - padL - padR;

  const toX = (t: number) => padL + (t / computedMax) * chartW;

  return (
    <div className="space-y-4">
      {rows.map((row, rIdx) => {
        const ticks = Array.from(
          new Set(row.slices.flatMap((s) => [s.start, s.end]))
        ).sort((a, b) => a - b);

        return (
          <div key={rIdx} className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: row.accent ?? '#60A5FA' }}
                />
                <span className="font-mono text-[11px] font-semibold text-[#E2E8F0]">
                  {row.heading}
                </span>
                {row.sublabel && (
                  <span className="text-[10.5px] text-[#94A3B8]">{row.sublabel}</span>
                )}
              </div>
              {row.summaryPill && (
                <span
                  className="rounded border px-2 py-0.5 font-mono text-[10px] font-medium"
                  style={{
                    borderColor: `${row.accent ?? '#60A5FA'}40`,
                    backgroundColor: `${row.accent ?? '#60A5FA'}14`,
                    color: row.accent ?? '#93C5FD',
                  }}
                >
                  {row.summaryPill}
                </span>
              )}
            </div>

            <svg
              viewBox={`0 0 ${svgW} 88`}
              className="w-full min-w-[460px]"
              role="img"
              aria-label={`Gantt chart for ${row.heading}`}
            >
              {/* Baseline */}
              <rect
                x={padL}
                y={16}
                width={chartW}
                height={40}
                rx={7}
                fill="#0D1424"
                stroke="#1E293B"
                strokeWidth={1}
              />

              {row.slices.map((s, sIdx) => {
                const x = toX(s.start);
                const w = Math.max(2, toX(s.end) - x);
                const c = resolveColor(s);
                const dur = s.end - s.start;
                const isNarrow = w < 30;
                return (
                  <g key={sIdx}>
                    <rect
                      x={x + 0.75}
                      y={17.5}
                      width={Math.max(1, w - 1.5)}
                      height={37}
                      rx={5}
                      fill={s.idle ? '#141C2B' : `${c}28`}
                      stroke={s.idle ? '#334155' : c}
                      strokeWidth={1.35}
                      strokeDasharray={s.idle ? '3 2' : undefined}
                    />
                    {!s.idle && (
                      <rect
                        x={x + 2}
                        y={18.5}
                        width={Math.max(1, w - 4)}
                        height={3.5}
                        rx={2}
                        fill={c}
                        opacity={0.85}
                      />
                    )}
                    <text
                      x={x + w / 2}
                      y={s.note && !isNarrow ? 36 : 40}
                      textAnchor="middle"
                      fill={s.idle ? '#64748B' : '#F8FAFC'}
                      fontSize={isNarrow ? 9 : 11.5}
                      fontWeight={700}
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {s.label}
                    </text>
                    {!isNarrow && (
                      <text
                        x={x + w / 2}
                        y={50}
                        textAnchor="middle"
                        fill="#CBD5E1"
                        fontSize={8.7}
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      >
                        {s.note ?? `(${dur}${unit})`}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Ticks */}
              {ticks.map((t, tIdx) => {
                const tx = toX(t);
                // Skip cramped intermediate label only if extremely close to previous tick
                const prev = ticks[tIdx - 1];
                const tooClose = prev !== undefined && toX(t) - toX(prev) < 16;
                return (
                  <g key={tIdx}>
                    <line
                      x1={tx}
                      y1={56}
                      x2={tx}
                      y2={63}
                      stroke="#475569"
                      strokeWidth={1.1}
                    />
                    {!tooClose && (
                      <text
                        x={tx}
                        y={76}
                        textAnchor={
                          tIdx === 0
                            ? 'start'
                            : tIdx === ticks.length - 1
                            ? 'end'
                            : 'middle'
                        }
                        fill="#94A3B8"
                        fontSize={9.5}
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      >
                        {t}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        );
      })}

      {metrics && metrics.length > 0 && (
        <div className="overflow-x-auto rounded-lg border border-[#1E293B] bg-[#0B1120]">
          {metricsTitle && (
            <div className="border-b border-[#1E293B] bg-[#0F172A] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
              {metricsTitle}
            </div>
          )}
          <table className="w-full min-w-[380px] border-collapse text-center font-mono text-[11px]">
            <thead>
              <tr className="border-b border-[#1E293B] text-[#94A3B8]">
                <th className="px-2.5 py-1.5 text-left font-medium">Process</th>
                {metrics[0].at !== undefined && <th className="px-2 py-1.5 font-medium">AT</th>}
                {metrics[0].bt !== undefined && <th className="px-2 py-1.5 font-medium">BT</th>}
                {metrics[0].ct !== undefined && <th className="px-2 py-1.5 font-medium">CT</th>}
                {metrics[0].tat !== undefined && (
                  <th className="px-2 py-1.5 font-medium text-[#60A5FA]">TAT</th>
                )}
                {metrics[0].wt !== undefined && (
                  <th className="px-2 py-1.5 font-medium text-[#34D399]">WT</th>
                )}
                {metrics[0].rt !== undefined && (
                  <th className="px-2 py-1.5 font-medium text-[#C4B5FD]">RT</th>
                )}
              </tr>
            </thead>
            <tbody>
              {metrics.map((m, idx) => (
                <tr
                  key={idx}
                  className={
                    m.process.toLowerCase().includes('avg')
                      ? 'border-t border-[#273449] bg-[#111827] font-semibold text-[#F8FAFC]'
                      : 'border-t border-[#1E293B]/60 text-[#CBD5E1]'
                  }
                >
                  <td className="px-2.5 py-1.5 text-left font-semibold text-[#F1F5F9]">
                    {m.process}
                  </td>
                  {m.at !== undefined && <td className="px-2 py-1.5">{m.at}</td>}
                  {m.bt !== undefined && <td className="px-2 py-1.5">{m.bt}</td>}
                  {m.ct !== undefined && <td className="px-2 py-1.5">{m.ct}</td>}
                  {m.tat !== undefined && (
                    <td className="px-2 py-1.5 text-[#93C5FD]">{m.tat}</td>
                  )}
                  {m.wt !== undefined && (
                    <td className="px-2 py-1.5 text-[#6EE7B7]">{m.wt}</td>
                  )}
                  {m.rt !== undefined && (
                    <td className="px-2 py-1.5 text-[#C4B5FD]">{m.rt}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
