import React from 'react';

export interface DiskSeriesPoint {
  cylinder: number;
  jump?: boolean;
  label?: string;
}

export const DiskTrackChartVisual: React.FC<{
  title: string;
  points: DiskSeriesPoint[];
  minCyl?: number;
  maxCyl?: number;
  totalMovement: number;
  accent?: string;
  formula?: string;
}> = ({
  title,
  points,
  minCyl = 0,
  maxCyl = 199,
  totalMovement,
  accent = '#60A5FA',
  formula,
}) => {
  const svgW = 680;
  const padL = 28;
  const padR = 28;
  const axisY = 30;
  const startY = 52;
  const stepY = 23;
  const svgH = startY + points.length * stepY + 14;
  const range = Math.max(1, maxCyl - minCyl);
  const toX = (c: number) => padL + ((c - minCyl) / range) * (svgW - padL - padR);

  const uniqueTicks = Array.from(
    new Set([minCyl, maxCyl, ...points.map((p) => p.cylinder)])
  ).sort((a, b) => a - b);

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <span className="font-mono text-[11px] font-semibold text-[#E2E8F0]">
            {title}
          </span>
        </div>
        <span
          className="rounded border px-2 py-0.5 font-mono text-[10px] font-semibold"
          style={{
            borderColor: `${accent}45`,
            backgroundColor: `${accent}16`,
            color: accent,
          }}
        >
          Total Seek: {totalMovement} cylinders
        </span>
      </div>

      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        className="w-full min-w-[460px] rounded-lg border border-[#1E293B] bg-[#0B1120]"
        role="img"
        aria-label={`Disk scheduling head trajectory for ${title}`}
      >
        {/* Cylinder axis */}
        <line
          x1={padL}
          y1={axisY}
          x2={svgW - padR}
          y2={axisY}
          stroke="#334155"
          strokeWidth={1.6}
        />

        {/* Grid ticks & axis labels */}
        {uniqueTicks.map((cyl, idx) => {
          const x = toX(cyl);
          const prev = uniqueTicks[idx - 1];
          const cramped = prev !== undefined && x - toX(prev) < 20;
          return (
            <g key={cyl}>
              <line
                x1={x}
                y1={axisY - 4}
                x2={x}
                y2={svgH - 12}
                stroke="#1E293B"
                strokeDasharray="2 3"
                strokeWidth={0.9}
              />
              {!cramped && (
                <text
                  x={x}
                  y={axisY - 9}
                  textAnchor="middle"
                  fill={cyl === minCyl || cyl === maxCyl ? '#CBD5E1' : '#64748B'}
                  fontSize={8.8}
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {cyl}
                </text>
              )}
            </g>
          );
        })}

        {/* Segments */}
        {points.slice(0, -1).map((p, idx) => {
          const next = points[idx + 1];
          const x1 = toX(p.cylinder);
          const y1 = startY + idx * stepY;
          const x2 = toX(next.cylinder);
          const y2 = startY + (idx + 1) * stepY;
          return (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={next.jump ? '#F59E0B' : accent}
              strokeWidth={next.jump ? 1.5 : 2.1}
              strokeDasharray={next.jump ? '5 4' : undefined}
              opacity={next.jump ? 0.8 : 0.95}
            />
          );
        })}

        {/* Nodes */}
        {points.map((p, idx) => {
          const x = toX(p.cylinder);
          const y = startY + idx * stepY;
          const isStart = idx === 0;
          const placeLeft = x > svgW - 95;
          return (
            <g key={idx}>
              <circle
                cx={x}
                cy={y}
                r={isStart ? 5.5 : 4.2}
                fill={isStart ? '#F8FAFC' : p.jump ? '#F59E0B' : accent}
                stroke="#0B1120"
                strokeWidth={1.5}
              />
              <text
                x={placeLeft ? x - 9 : x + 9}
                y={y + 3.5}
                textAnchor={placeLeft ? 'end' : 'start'}
                fill={isStart ? '#F8FAFC' : '#E2E8F0'}
                fontSize={9.4}
                fontWeight={isStart ? 700 : 600}
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                stroke="#0B1120"
                strokeWidth={4}
                strokeLinejoin="round"
                style={{ paintOrder: 'stroke' }}
              >
                {p.label ?? (isStart ? `Start (${p.cylinder})` : `${p.cylinder}`)}
              </text>
            </g>
          );
        })}
      </svg>

      {formula && (
        <div className="rounded-md border border-[#1E293B] bg-[#080D17] px-3 py-1.5 font-mono text-[10px] text-[#94A3B8]">
          {formula}
        </div>
      )}
    </div>
  );
};
