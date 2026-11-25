import React from 'react';
import { Sparkles, ArrowRight, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AIInsightPanel() {
  return (
    <div className="relative rounded-2xl glass-l3 border-[rgba(167,139,250,0.28)] p-5 sm:p-6 space-y-4 overflow-hidden">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A78BFA]/60 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.12em] text-[#A78BFA]">
          <Sparkles size={14} />
          <span>AI Insight</span>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#0D1415]/90 text-[#F4A261] border border-[rgba(244,162,97,0.3)]">
          Diagnostic
        </span>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center justify-between p-3 rounded-xl bg-[#0D1415]/80">
          <span className="text-xs font-mono text-[#A3B1B0]">Strength</span>
          <span className="text-sm font-medium text-[#34D399]">CPU Scheduling</span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#0D1415]/85 border border-[rgba(244,162,97,0.28)] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F4A261]">
              <AlertTriangle size={13} />
              <span>Focus</span>
            </span>
            <span className="text-sm font-medium text-[#F5F7F7]">Multi-Level Page Tables</span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#A3B1B0]">
              <span>Recall: 64%</span>
              <span className="text-[#36E0CC]">Target: 85%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#192728] overflow-hidden relative">
              <div className="h-full w-[64%] rounded-full bg-[#F4A261]" />
              <div className="absolute top-0 bottom-0 w-0.5 bg-[#36E0CC]" style={{ left: '85%' }} aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      <Link
        to="/learn/operating-systems"
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] hover:brightness-105 text-[#080D0E] text-xs font-semibold transition-all shadow-[0_6px_20px_rgba(32,201,183,0.24)]"
      >
        <span>Start Focused Revision</span>
        <ArrowRight size={13} />
      </Link>
    </div>
  );
}
