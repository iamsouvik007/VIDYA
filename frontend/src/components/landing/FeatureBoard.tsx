import React from 'react';
import { Layers } from 'lucide-react';
import { FEATURE_BOARD_ITEMS } from './featureBoardData';
import FeatureCard from './FeatureCard';

export default function FeatureBoard() {
  return (
    <section
      id="features"
      className="py-20 sm:py-28 lg:py-32 relative bg-[#070D11] border-t border-[#1E293B] scroll-mt-28 overflow-x-clip"
    >
      {/* Subtle Top Deep-Teal Atmospheric Light */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1120px] h-[420px] rounded-full blur-[150px] opacity-20 z-0"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(20, 184, 166, 0.34) 0%, rgba(99, 102, 241, 0.12) 48%, transparent 76%)',
        }}
        aria-hidden="true"
      />

      {/* Side Edge Vignette on Background Layer Only */}
      <div className="lp-edge-vignette pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      {/* Wide Desktop Container: up to 1400px, spacious 1920px presentation */}
      <div className="w-[calc(100%-32px)] sm:w-[calc(100%-48px)] lg:w-[calc(100%-64px)] max-w-[1400px] mx-auto relative z-10">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1B19]/90 border border-[#1D3834] text-[11px] font-mono tracking-[0.16em] uppercase text-[#2DD4BF]">
              <Layers size={12} className="text-[#5EEAD4]" />
              <span>The VIDYA Ecosystem</span>
            </div>

            <h2
              className="font-display font-bold text-[#F8FAFC] tracking-[-0.035em] leading-[1.04]"
              style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.6rem)' }}
            >
              Everything you need{' '}
              <span className="text-[#2DD4BF]">to grow.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl">
              From mastering computer science fundamentals to developing career-ready skills, everything comes together in one learning ecosystem.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-[#0D1B19]/80 border border-[#1D3834] text-[11px] font-mono text-[#CBD5E1] shrink-0 self-start lg:self-auto">
            <span className="inline-flex items-center gap-1.5 text-[#5EEAD4]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF]" />
              <span>2 Live Modules</span>
            </span>
            <span className="text-[#334155]">·</span>
            <span className="text-[#94A3B8]">6 Roadmap Previews</span>
          </div>
        </div>

        {/* Cohesive 8-Card Raycast-Inspired Board: 4-col Desktop, 2-col Tablet, 1-col Mobile */}
        <div className="lp-feature-grid">
          {FEATURE_BOARD_ITEMS.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
