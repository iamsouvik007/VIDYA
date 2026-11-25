import React from 'react';
import { useTypewriter } from '../../hooks/useTypewriter';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Terminal } from 'lucide-react';

const PHRASES = [
  'Learn computer science with clarity.',
  'Practice coding and SQL with purpose.',
  'Understand difficult concepts with AI.',
  'Discover your strengths and knowledge gaps.',
  'Prepare for technical interviews.',
  'Build skills. Become career-ready.',
] as const;

export default function TypewriterText() {
  const reducedMotion = useReducedMotion();
  const { displayText, currentPhrase } = useTypewriter(PHRASES, 50, 2200, 22, 350);

  if (reducedMotion) {
    return (
      <div className="min-h-[38px] flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#0D1415]/80 border border-[rgba(150,190,185,0.16)] text-xs sm:text-[13px] font-mono text-[#A3B1B0] w-full max-w-lg select-none">
        <Terminal size={13} className="text-[#20C9B7] shrink-0" />
        <span className="text-[#36E0CC] font-medium">Learn computer science with clarity.</span>
      </div>
    );
  }

  return (
    <div
      className="min-h-[38px] flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#0D1415]/80 border border-[rgba(150,190,185,0.16)] text-xs sm:text-[13px] font-mono w-full max-w-lg select-none"
      aria-label={`VIDYA capability: ${currentPhrase}`}
      aria-live="polite"
    >
      <Terminal size={13} className="text-[#20C9B7] shrink-0" />
      <div className="flex items-center overflow-hidden">
        <span className="text-[#36E0CC] font-medium tracking-tight">{displayText}</span>
        <span
          className="inline-block w-1.5 h-3.5 ml-1 bg-[#20C9B7] rounded-xs animate-cursor-blink shrink-0"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
