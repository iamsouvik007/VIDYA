import React from 'react';
import { TrendingUp, GitBranch } from 'lucide-react';

export default function FloatingPillars() {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden hidden lg:block"
      aria-hidden="true"
    >
      {/* AI LEARNING ACTIVE (Violet AI Accent) */}
      <div className="absolute top-[16%] right-[6%] xl:right-[8%] animate-pulse-glow">
        <div className="px-3.5 py-1.5 rounded-full bg-[#0D1415]/88 backdrop-blur-md border border-[rgba(167,139,250,0.28)] shadow-[0_8px_24px_rgba(0,0,0,0.6)] flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] animate-pulse" />
          <span className="text-[10px] font-mono tracking-wider uppercase text-[#F5F7F7] font-semibold">
            AI LEARNING ACTIVE
          </span>
        </div>
      </div>

      {/* SKILL PROGRESS +12% (Midnight Teal + Green Success) */}
      <div className="absolute bottom-[22%] right-[32%] xl:right-[34%]">
        <div className="px-3.5 py-2 rounded-xl bg-[#0D1415]/90 backdrop-blur-md border border-[rgba(32,201,183,0.26)] shadow-[0_8px_24px_rgba(0,0,0,0.6)] flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-[#142021] border border-[rgba(52,211,153,0.3)] flex items-center justify-center text-[#34D399]">
            <TrendingUp size={12} />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-[#36E0CC]">
              SKILL PROGRESS +12%
            </div>
            <div className="text-[9.5px] text-[#A3B1B0] font-mono">
              Kernel Synchronization
            </div>
          </div>
        </div>
      </div>

      {/* NEXT: DATA STRUCTURES (Blue Technical Accent) */}
      <div className="absolute bottom-[16%] right-[4%] xl:right-[6%]">
        <div className="px-3.5 py-1.5 rounded-full bg-[#0D1415]/88 backdrop-blur-md border border-[rgba(56,189,248,0.26)] shadow-[0_8px_24px_rgba(0,0,0,0.6)] flex items-center gap-2 text-[10px] font-mono text-[#A3B1B0]">
          <GitBranch size={11} className="text-[#38BDF8]" />
          <span>
            NEXT: <strong className="text-[#F5F7F7]">DATA STRUCTURES</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
