import React from 'react';

export function DiagramArrowDefs({ prefix }: { prefix: string }) {
  const colors = [
    { name: 'blue', hex: '#60A5FA' },
    { name: 'cyan', hex: '#22D3EE' },
    { name: 'violet', hex: '#A78BFA' },
    { name: 'emerald', hex: '#34D399' },
    { name: 'amber', hex: '#F59E0B' },
    { name: 'rose', hex: '#F87171' },
    { name: 'slate', hex: '#94A3B8' },
  ];
  return (
    <defs>
      {colors.map((c) => (
        <marker
          key={c.name}
          id={`${prefix}-${c.name}`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill={c.hex} />
        </marker>
      ))}
    </defs>
  );
}

export function SvgNode({
  x,
  y,
  w,
  h,
  title,
  sub,
  sub2,
  stroke = '#60A5FA',
  fill = '#111827',
  titleColor = '#F1F5F9',
  accentBar = true,
  fontSize = 11.5,
  dashed = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  sub2?: string;
  stroke?: string;
  fill?: string;
  titleColor?: string;
  accentBar?: boolean;
  fontSize?: number;
  dashed?: boolean;
}) {
  const lineCount = 1 + (sub ? 1 : 0) + (sub2 ? 1 : 0);
  const titleY =
    lineCount === 1
      ? y + h / 2 + 4
      : lineCount === 2
      ? y + h / 2 - 3
      : y + h / 2 - 11;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={9}
        fill={fill}
        stroke={stroke}
        strokeWidth={1.35}
        strokeDasharray={dashed ? '4 3' : undefined}
      />
      {accentBar && !dashed && (
        <rect
          x={x + 1}
          y={y + 1}
          width={Math.max(4, w - 2)}
          height={3.2}
          rx={2}
          fill={stroke}
          opacity={0.78}
        />
      )}
      <text
        x={x + w / 2}
        y={titleY}
        textAnchor="middle"
        fill={titleColor}
        fontSize={fontSize}
        fontWeight={650}
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={titleY + 14.5}
          textAnchor="middle"
          fill="#94A3B8"
          fontSize={9.6}
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        >
          {sub}
        </text>
      )}
      {sub2 && (
        <text
          x={x + w / 2}
          y={titleY + 27.5}
          textAnchor="middle"
          fill="#CBD5E1"
          fontSize={9.2}
        >
          {sub2}
        </text>
      )}
    </g>
  );
}

export function SvgPill({
  x,
  y,
  w,
  text,
  color = '#60A5FA',
}: {
  x: number;
  y: number;
  w: number;
  text: string;
  color?: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={18}
        rx={9}
        fill={`${color}1F`}
        stroke={`${color}60`}
        strokeWidth={1}
      />
      <text
        x={x + w / 2}
        y={y + 12.2}
        textAnchor="middle"
        fill={color}
        fontSize={8.8}
        fontWeight={600}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        {text}
      </text>
    </g>
  );
}
