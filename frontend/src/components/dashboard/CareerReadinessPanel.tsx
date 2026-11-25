import React from 'react';
import { ShieldCheck, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const READINESS_PILLARS = [
  { label: 'DSA Readiness', score: 94, tag: 'Optimal' },
  { label: 'System Design Readiness', score: 89, tag: 'Strong' },
  { label: 'SQL Readiness', score: 87, tag: 'Strong' },
  { label: 'Core CS Readiness', score: 93, tag: 'Optimal' },
];

export default function CareerReadinessPanel() {
  return (
    <div className="rounded-2xl bg-[#080D0E]/90 border border-[rgba(150,190,185,0.13)] p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.1)]">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#F5F7F7]">
          <ShieldCheck size={15} className="text-[#20C9B7]" />
          <span>Career Benchmark</span>
        </div>
        <span className="text-[11px] font-mono text-[#34D399] font-semibold">
          SDE-1 / L4 Ready
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {READINESS_PILLARS.map((item) => (
          <div
            key={item.label}
            className="p-3 rounded-xl bg-[#0D1415] border border-[rgba(150,190,185,0.1)] space-y-2"
          >
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-[#A3B1B0] truncate">{item.label}</span>
              <span className="text-[#F5F7F7] font-bold">{item.score}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#142021] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0D9488] to-[#36E0CC]"
                style={{ width: `${item.score}%` }}
              />
            </div>
            <div className="text-[11px] font-mono text-[#20C9B7]">{item.tag}</div>
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-[rgba(150,190,185,0.1)] flex items-center justify-between">
        <span className="text-xs font-mono text-[#748483]">
          Illustrative benchmark profile
        </span>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#20C9B7] hover:text-[#36E0CC] transition-colors"
        >
          <span>Open Dashboard</span>
          <ChevronRight size={13} />
        </Link>
      </div>
    </div>
  );
}
