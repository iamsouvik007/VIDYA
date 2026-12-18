import React from 'react';
import VidyaRobotIcon from '../workspace/VidyaRobotIcon';

interface AskVIDYAButtonProps {
  isOpen: boolean;
  onClick: () => void;
  variant?: 'toolbar' | 'fab';
}

export default function AskVIDYAButton({
  isOpen,
  onClick,
  variant = 'toolbar',
}: AskVIDYAButtonProps) {
  if (variant === 'fab') {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-expanded={isOpen}
        aria-controls="ask-vidya-sidebar"
        aria-label={isOpen ? 'Close Ask VIDYA assistant' : 'Open Ask VIDYA assistant'}
        title="Ask VIDYA — Contextual study assistant"
        className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#269B8D]/45 bg-[#15262D] text-[#E8EFF1] shadow-[0_12px_30px_rgba(0,0,0,0.5)] transition-colors hover:border-[#35B4A5] hover:bg-[#1A2D34] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35B4A5] cursor-pointer"
      >
        <VidyaRobotIcon size={25} />
        <span
          className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0A1216] bg-[#35B4A5]"
          aria-hidden="true"
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={isOpen}
      aria-controls="ask-vidya-sidebar"
      aria-label={isOpen ? 'Close Ask VIDYA assistant' : 'Ask VIDYA'}
      title="Ask VIDYA (Contextual study sidebar)"
      className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-xl border px-3 text-[13px] font-medium whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35B4A5] cursor-pointer ${
        isOpen
          ? 'border-[#269B8D]/55 bg-[#15262D] text-[#63C8B9]'
          : 'border-[#243840] bg-[#101E24] text-[#E8EFF1] hover:border-[#30464D] hover:bg-[#1A2D34] hover:text-[#63C8B9]'
      }`}
    >
      <VidyaRobotIcon size={20} className="shrink-0" />
      <span className={isOpen ? 'hidden 2xl:inline' : 'hidden sm:inline'}>Ask VIDYA</span>
    </button>
  );
}
