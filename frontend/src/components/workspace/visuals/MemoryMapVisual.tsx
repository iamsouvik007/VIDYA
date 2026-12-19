import React from 'react';

export interface MemorySegmentSlot {
  label: string;
  size: number;
  sublabel?: string;
  used?: number;
  kind: 'os' | 'proc' | 'free' | 'waste' | 'unfit';
}

const SLOT_STYLE: Record<
  MemorySegmentSlot['kind'],
  { bg: string; border: string; text: string; bar: string }
> = {
  os: { bg: '#6366F124', border: '#818CF8', text: '#C7D2FE', bar: '#6366F1' },
  proc: { bg: '#3B82F622', border: '#60A5FA', text: '#DBEAFE', bar: '#3B82F6' },
  free: { bg: '#0F172A', border: '#334155', text: '#94A3B8', bar: '#334155' },
  waste: { bg: '#F59E0B20', border: '#F59E0B', text: '#FDE68A', bar: '#F59E0B' },
  unfit: { bg: '#F8717120', border: '#F87171', text: '#FECACA', bar: '#F87171' },
};

export const MemoryMapVisual: React.FC<{
  columns: Array<{
    title: string;
    subtitle?: string;
    badge?: string;
    accent?: string;
    slots: MemorySegmentSlot[];
  }>;
}> = ({ columns }) => {
  return (
    <div
      className={`grid gap-3.5 ${
        columns.length === 1
          ? 'grid-cols-1'
          : columns.length === 2
          ? 'md:grid-cols-2'
          : 'md:grid-cols-3'
      }`}
    >
      {columns.map((col, cIdx) => {
        const totalSize = col.slots.reduce((s, slot) => s + slot.size, 0) || 1;
        return (
          <div
            key={cIdx}
            className="flex flex-col gap-2 rounded-lg border border-[#1E293B] bg-[#0B1120] p-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-mono text-[11px] font-semibold text-[#F1F5F9]">
                  {col.title}
                </div>
                {col.subtitle && (
                  <div className="text-[10px] text-[#94A3B8]">{col.subtitle}</div>
                )}
              </div>
              {col.badge && (
                <span
                  className="shrink-0 rounded border px-1.5 py-0.5 font-mono text-[9.5px] font-medium"
                  style={{
                    borderColor: `${col.accent ?? '#60A5FA'}45`,
                    backgroundColor: `${col.accent ?? '#60A5FA'}14`,
                    color: col.accent ?? '#93C5FD',
                  }}
                >
                  {col.badge}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              {col.slots.map((slot, sIdx) => {
                const st = SLOT_STYLE[slot.kind];
                const flexPct = Math.max(12, Math.round((slot.size / totalSize) * 100));
                const usedPct =
                  slot.used !== undefined
                    ? Math.min(100, Math.round((slot.used / slot.size) * 100))
                    : undefined;
                return (
                  <div
                    key={sIdx}
                    className="relative overflow-hidden rounded-md border px-2.5 py-1.5"
                    style={{
                      backgroundColor: st.bg,
                      borderColor: st.border,
                      borderStyle: slot.kind === 'free' ? 'dashed' : 'solid',
                      minHeight: Math.max(36, Math.round(flexPct * 0.7)),
                    }}
                  >
                    {usedPct !== undefined && (
                      <div
                        className="absolute inset-y-0 left-0 opacity-28"
                        style={{
                          width: `${usedPct}%`,
                          backgroundColor: '#3B82F6',
                        }}
                        aria-hidden="true"
                      />
                    )}
                    <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[10.5px]">
                      <span className="font-semibold" style={{ color: st.text }}>
                        {slot.label}
                      </span>
                      <span className="text-[10px] text-[#94A3B8]">{slot.size} KB</span>
                    </div>
                    {slot.sublabel && (
                      <div className="relative z-10 mt-0.5 text-[9.5px] text-[#94A3B8]">
                        {slot.sublabel}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
