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
        className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#9687DC]/48 bg-[#0B1017] text-[#EEF2F6] shadow-[0_12px_30px_rgba(3,8,12,0.56),0_0_18px_rgba(155,138,229,0.2)] transition-colors hover:border-[#9687DC] hover:bg-[#101722] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9687DC] cursor-pointer"
      >
        <VidyaRobotIcon size={25} variant="violet" />
        <span
          className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#040608] bg-[#9687DC]"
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
      className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-xl border px-3 text-[13px] font-medium whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6FB2AE] cursor-pointer ${
        isOpen
          ? 'border-[#6FB2AE]/58 bg-[#15282D] text-[#EEF2F6]'
          : 'border-[#6FB2AE]/30 bg-[#0B1017] text-[#CBD3DC] hover:border-[#6FB2AE]/55 hover:bg-[#101722] hover:text-[#EEF2F6]'
      }`}
    >
      <VidyaRobotIcon size={20} variant="teal" className="shrink-0" />
      <span className={isOpen ? 'hidden 2xl:inline' : 'hidden sm:inline'}>Ask VIDYA</span>
    </button>
  );
}
