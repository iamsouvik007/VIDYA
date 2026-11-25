import React from 'react';
import { ShieldCheck, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const READINESS_PILLARS = [
  { label: 'DSA', score: 94, color: '#20C9B7' },
  { label: 'SQL', score: 87, color: '#38BDF8' },
  { label: 'System Design', score: 89, color: '#A78BFA' },
  { label: 'Core CS', score: 93, color: '#34D399' },
];

export default function CareerReadinessPanel() {
  return (
    <div className="rounded-2xl glass-l1 p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.11)]">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#F5F7F7]">
          <ShieldCheck size={15} className="text-[#34D399]" />
          <span>Career Readiness</span>
        </div>
        <span className="text-xs font-mono text-[#34D399] font-semibold">L4 Ready</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {READINESS_PILLARS.map((item) => (
          <div key={item.label} className="p-3 rounded-xl bg-[#080D0E]/65 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#A3B1B0]">{item.label}</span>
              <span className="text-[#F5F7F7] font-bold">{item.score}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#192728] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${item.score}%`, backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-[rgba(150,190,185,0.1)] flex items-center justify-between">
        <span className="text-xs font-mono text-[#748483]">Illustrative Demo</span>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#20C9B7] hover:text-[#36E0CC] transition-colors"
        >
          <span>Full Dashboard</span>
          <ChevronRight size={13} />
        </Link>
      </div>
    </div>
  );
}
