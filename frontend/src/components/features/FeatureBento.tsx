import React from 'react';
import { Layers } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import FeatureBentoGrid from './FeatureBentoGrid';

const ECOSYSTEM_PILLARS = ['Discover', 'Learn', 'Practice', 'Evaluate', 'Improve', 'Grow'];

export default function FeatureBento() {
  return (
    <section
      id="features"
      className="py-20 sm:py-28 relative bg-[#080D0E] border-t border-[rgba(150,190,185,0.13)] scroll-mt-24 overflow-hidden"
    >
      {/* Subtle atmospheric radial teal glow behind bento */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[920px] h-[360px] pointer-events-none opacity-65"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(32, 201, 183, 0.09) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Feature section target width: 1180px (1100-1200px) */}
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          align="split"
          eyebrow="Connected Ecosystem"
          eyebrowIcon={<Layers size={12} />}
          title="Everything you need"
          accentTitle="to grow."
          subtitle="One intelligent ecosystem to learn, practice, and build career-ready skills."
          rightSlot={
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {ECOSYSTEM_PILLARS.map((pillar, idx) => (
                <React.Fragment key={pillar}>
                  <span className="text-xs font-mono text-[#748483]">{pillar}</span>
                  {idx < ECOSYSTEM_PILLARS.length - 1 && (
                    <span className="text-[11px] text-[#20C9B7]/70" aria-hidden="true">
                      →
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          }
        />

        <FeatureBentoGrid />
      </div>
    </section>
  );
}
