import React from 'react';
import {
  Layers,
  Compass,
  BookOpen,
  Code2,
  Target,
  TrendingUp,
  Rocket,
  ArrowRight,
} from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import FeatureBentoGrid from './FeatureBentoGrid';

const ECOSYSTEM_PILLARS = [
  { label: 'Discover', icon: Compass },
  { label: 'Learn', icon: BookOpen },
  { label: 'Practice', icon: Code2 },
  { label: 'Evaluate', icon: Target },
  { label: 'Improve', icon: TrendingUp },
  { label: 'Grow', icon: Rocket },
];

export default function FeatureBento() {
  return (
    <section
      id="features"
      className="py-20 sm:py-28 relative bg-[#080D0E] border-t border-[rgba(150,190,185,0.13)] scroll-mt-24 overflow-hidden"
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[980px] h-[380px] pointer-events-none opacity-70"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(32, 201, 183, 0.1) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          align="split"
          eyebrow="Interactive Feature Gallery"
          eyebrowIcon={<Layers size={12} />}
          title="Everything you need"
          accentTitle="to grow."
          subtitle="One intelligent ecosystem. Every step of your growth."
          subtitleClassName="font-bold text-[#DCE6E5]"
          rightSlot={
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {ECOSYSTEM_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <React.Fragment key={pillar.label}>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.07] text-[11px] font-mono font-bold text-[#DCE6E5]">
                      <Icon size={11} className="text-[#5EEAD4]" />
                      <span>{pillar.label}</span>
                    </span>
                    {idx < ECOSYSTEM_PILLARS.length - 1 && (
                      <ArrowRight size={11} className="text-[#5EEAD4]/75 shrink-0" aria-hidden="true" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          }
        />

        <FeatureBentoGrid />
      </div>
    </section>
  );
}
