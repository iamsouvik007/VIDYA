import React from 'react';
import { Layers } from 'lucide-react';
import { FEATURE_BOARD_ITEMS } from './featureBoardData';
import FeatureCard from './FeatureCard';

export default function FeatureBoard() {
  return (
    <section
      id="features"
      className="py-20 sm:py-28 lg:py-32 relative bg-[#080B14] border-t border-[#1E293B] scroll-mt-28 overflow-x-clip"
    >
      {/* Top Deep-Teal Atmospheric Light */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1120px] h-[420px] rounded-full blur-[150px] opacity-20 z-0"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(59, 130, 246, 0.32) 0%, rgba(167, 139, 250, 0.12) 48%, transparent 76%)',
        }}
        aria-hidden="true"
      />

      {/* Side Edge Vignette on Background Layer Only */}
      <div className="lp-edge-vignette pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      {/* Wide Desktop Container */}
      <div className="w-[calc(100%-32px)] sm:w-[calc(100%-48px)] lg:w-[calc(100%-64px)] max-w-[1400px] mx-auto relative z-10">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111827]/90 border border-[#273449] text-[11px] font-mono tracking-[0.16em] uppercase text-[#60A5FA]">
              <Layers size={12} className="text-[#93C5FD]" />
              <span>The VIDYA Ecosystem</span>
            </div>

            <h2
              className="font-display font-bold text-[#F8FAFC] tracking-[-0.035em] leading-[1.04]"
              style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.6rem)' }}
            >
              Everything you need{' '}
              <span className="text-[#60A5FA]">to grow.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl">
              From mastering computer science fundamentals to developing career-ready skills, everything comes together in one learning ecosystem.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-[#111827]/80 border border-[#273449] text-[11px] font-mono text-[#CBD5E1] shrink-0 self-start lg:self-auto">
            <span className="inline-flex items-center gap-1.5 text-[#93C5FD]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" />
              <span>2 Live Modules</span>
            </span>
            <span className="text-[#334155]">·</span>
            <span className="text-[#94A3B8]">6 Roadmap Previews</span>
          </div>
        </div>

        {/* 2 + 3 + 3 Bento Board on Desktop, 2 Columns on Tablet, 1 Column on Mobile */}
        <div className="lp-bento-grid">
          {FEATURE_BOARD_ITEMS.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
