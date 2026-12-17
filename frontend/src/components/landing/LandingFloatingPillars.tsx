import React from 'react';
import { TrendingUp, GitBranch, Sparkles } from 'lucide-react';

export default function LandingFloatingPillars() {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden hidden lg:block"
      aria-hidden="true"
    >
      {/* AI LEARNING ACTIVE (Minimal Pink AI Sparkle Highlight) */}
      <div className="absolute top-[18%] xl:top-[17%] right-[6%] xl:right-[8%] animate-pulse-glow">
        <div className="px-3.5 py-1.5 rounded-full bg-[#0F172A]/88 backdrop-blur-md border border-[rgba(244,114,182,0.3)] shadow-[0_8px_24px_rgba(2,6,23,0.65)] flex items-center gap-2">
          <Sparkles size={11} className="text-[#F472B6] shrink-0" />
          <span className="text-[10px] font-mono tracking-wider uppercase text-[#F8FAFC] font-semibold">
            AI LEARNING ACTIVE
          </span>
        </div>
      </div>

      {/* SKILL PROGRESS (Midnight Teal Telemetry Accent) */}
      <div className="absolute bottom-[22%] right-[32%] xl:right-[34%]">
        <div className="px-3.5 py-2 rounded-xl bg-[#0F172A]/92 backdrop-blur-md border border-[rgba(32,201,183,0.34)] shadow-[0_8px_24px_rgba(2,6,23,0.68)] flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-[#111C32] border border-[rgba(54,224,204,0.35)] flex items-center justify-center text-[#36E0CC]">
            <TrendingUp size={12} />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-[#80E8DA]">
              SKILL PROGRESS · OS CORE
            </div>
            <div className="text-[9.5px] text-[#94A3B8] font-mono">
              Kernel Synchronization
            </div>
          </div>
        </div>
      </div>

      {/* NEXT MODULE BADGE (Slate + Teal) */}
      <div className="absolute bottom-[16%] right-[4%] xl:right-[6%]">
        <div className="px-3.5 py-1.5 rounded-full bg-[#0F172A]/90 backdrop-blur-md border border-[#334155] shadow-[0_8px_24px_rgba(2,6,23,0.68)] flex items-center gap-2 text-[10px] font-mono text-[#94A3B8]">
          <GitBranch size={11} className="text-[#36E0CC]" />
          <span>
            TRACK: <strong className="text-[#F8FAFC]">DATA STRUCTURES</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
