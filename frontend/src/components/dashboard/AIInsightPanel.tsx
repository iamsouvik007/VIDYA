import React from 'react';
import { Sparkles, ArrowRight, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AIInsightPanel() {
  return (
    <div className="relative rounded-2xl bg-[#080D0E]/92 border border-[rgba(244,162,97,0.3)] p-5 sm:p-6 space-y-4 overflow-hidden">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F4A261]/55 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.12em] text-[#A78BFA]">
          <Sparkles size={14} />
          <span>AI Insight</span>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#142021] text-[#F4A261] border border-[rgba(244,162,97,0.28)]">
          Diagnostic Signal
        </span>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#0D1415] border border-[rgba(52,211,153,0.22)]">
          <span className="w-2 h-2 rounded-full bg-[#34D399] mt-1.5 shrink-0" />
          <p className="text-[13px] sm:text-sm text-[#F5F7F7] font-medium leading-snug">
            Your strongest area is <span className="text-[#34D399]">CPU Scheduling</span>.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#142021] border border-[rgba(244,162,97,0.28)] space-y-2.5">
          <div className="flex items-start gap-2">
            <AlertTriangle size={15} className="text-[#F4A261] shrink-0 mt-0.5" />
            <p className="text-[13px] sm:text-sm text-[#F5F7F7] font-medium leading-snug">
              Multi-Level Page Tables need reinforcement.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#A3B1B0]">
              <span>Current Recall: 64%</span>
              <span className="text-[#36E0CC]">Target: 85%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#080D0E] overflow-hidden relative">
              <div className="h-full w-[64%] rounded-full bg-[#F4A261]" />
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-[#36E0CC]"
                style={{ left: '85%' }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-mono text-[#748483]">Est. 10 min focused revision</span>
        <Link
          to="/learn/operating-systems"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#20C9B7] hover:brightness-105 text-[#080D0E] text-xs font-semibold transition-all shadow-[0_6px_20px_rgba(32,201,183,0.24)]"
        >
          <span>Start Focused Revision</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
