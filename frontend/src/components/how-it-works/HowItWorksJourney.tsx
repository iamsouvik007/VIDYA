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
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.08]"
        aria-hidden="true"
      >
        <circle
          cx="22%"
          cy="55%"
          r="340"
          fill="none"
          stroke="#20C9B7"
          strokeWidth="0.75"
          strokeDasharray="4 8"
        />
      </svg>

      {/* Learning journey composition width: 1080px (950-1100px target) */}
      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          align="center"
          eyebrow="Continuous Learning Engine"
          eyebrowIcon={<RotateCcw size={12} />}
          title={
            <>
              <span className="block">ONE ECOSYSTEM.</span>
            </>
          }
          accentTitle={<span className="block mt-1">Every step towards mastery.</span>}
          subtitle="From discovering your strengths to mastering new skills, VIDYA connects every stage of your learning journey through intelligent guidance and continuous improvement."
        />

        <LearningJourney />
      </div>
    </section>
  );
}
