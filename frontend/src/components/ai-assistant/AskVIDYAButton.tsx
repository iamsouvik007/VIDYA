import React, { useState } from 'react';
import VidyaRobotMascot from '../workspace/VidyaRobotMascot';

interface AskVIDYAButtonProps {
  isOpen: boolean;
  onClick: () => void;
  variant?: 'toolbar' | 'fab';
  buttonRef?: React.Ref<HTMLButtonElement>;
}

/**
 * Standalone floating AI companion trigger (bottom-right viewport) featuring the
 * animated Electric Blue robot-with-open-book SVG mascot and hover tooltip.
 */
export default function AskVIDYAButton({
  isOpen,
  onClick,
  variant = 'fab',
  buttonRef,
}: AskVIDYAButtonProps) {
  const [hovered, setHovered] = useState(false);

  if (variant === 'toolbar') {
    return (
      <button
        ref={buttonRef}
        type="button"
        onClick={onClick}
        aria-expanded={isOpen}
        aria-controls="ask-vidya-sidebar"
        aria-label={isOpen ? 'Close Ask VIDYA assistant' : 'Open Ask VIDYA'}
        className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-3 text-[13px] font-medium whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] cursor-pointer ${
          isOpen
            ? 'border-[#8B5CF6]/55 bg-[#191630] text-[#F1F5F9]'
            : 'border-[#273449] bg-[#0F172A]/85 text-[#CBD5E1] hover:border-[#8B5CF6]/50 hover:bg-[#172033] hover:text-[#F1F5F9]'
        }`}
      >
        <VidyaRobotMascot size={22} variant="violet" animated={false} className="shrink-0" />
        <span className="hidden sm:inline">Ask VIDYA</span>
      </button>
    );
  }

  return (
    <div className="relative flex items-center">
      {/* Elegant Left-Aligned Hover / Focus Tooltip */}
      {hovered && (
        <div
          role="tooltip"
          className="pointer-events-none hidden sm:flex flex-col items-end mr-3 whitespace-nowrap rounded-xl border border-[#273449] bg-[#0B1120]/95 backdrop-blur-md px-3 py-1.5 shadow-[0_12px_28px_rgba(2,6,23,0.65)]"
        >
          <span className="font-display text-[12.5px] font-semibold text-[#F1F5F9] leading-tight">
            Ask VIDYA
          </span>
          <span className="text-[10.5px] font-mono text-[#94A3B8] leading-tight mt-0.5">
            Your AI study companion
          </span>
        </div>
      )}

      <button
        ref={buttonRef}
        type="button"
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-expanded={isOpen}
        aria-controls="ask-vidya-sidebar"
        aria-label={isOpen ? 'Close Ask VIDYA' : 'Open Ask VIDYA'}
        className="group relative inline-flex h-[58px] w-[58px] md:h-[64px] md:w-[64px] lg:h-[68px] lg:w-[68px] items-center justify-center rounded-full border border-[#3B82F6]/52 bg-[#0B1222]/94 backdrop-blur-md shadow-[0_14px_34px_rgba(2,6,23,0.72),0_0_22px_rgba(59,130,246,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#60A5FA]/88 hover:bg-[#111C33] hover:shadow-[0_18px_38px_rgba(2,6,23,0.78),0_0_28px_rgba(59,130,246,0.36)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080D17] cursor-pointer"
      >
        {/* Mild breathing outer blue edge highlight */}
        <span
          aria-hidden="true"
          className="vidya-bot-glow pointer-events-none absolute -inset-px rounded-full border border-[#60A5FA]/28 opacity-80"
        />

        {/* Animated Electric Blue Robot-with-Open-Book Mascot (single instance, responsive size) */}
        <VidyaRobotMascot
          size={48}
          variant="blue"
          animated={true}
          className="pointer-events-none h-[44px] w-[44px] md:h-[50px] md:w-[50px]"
        />

        {/* Secondary Violet Availability Indicator Dot */}
        <span
          aria-hidden="true"
          className="vidya-bot-dot pointer-events-none absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-[#A78BFA] ring-2 ring-[#080D17] shadow-[0_0_10px_rgba(167,139,250,0.7)]"
        />
      </button>
    </div>
  );
}
