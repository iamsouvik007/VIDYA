import React from 'react';
import { RotateCcw } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import LearningJourney from './LearningJourney';

export default function HowItWorksJourney() {
  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-28 relative bg-[#080D0E] border-t border-[rgba(150,190,185,0.13)] scroll-mt-24 overflow-hidden"
    >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.07]"
        aria-hidden="true"
      >
        <circle
          cx="22%"
          cy="52%"
          r="380"
          fill="none"
          stroke="#20C9B7"
          strokeWidth="0.75"
          strokeDasharray="4 8"
        />
      </svg>

      {/* Learning journey composition width: 1120px (1000-1120px target) */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          align="center"
          eyebrow="Interactive Knowledge Galaxy"
          eyebrowIcon={<RotateCcw size={12} />}
          title="ONE ECOSYSTEM."
          accentTitle={<span className="block mt-1">Every step towards mastery.</span>}
          subtitle="Discover, learn, practice, and improve inside one connected intelligence engine."
        />

        <LearningJourney />
      </div>
    </section>
  );
}
