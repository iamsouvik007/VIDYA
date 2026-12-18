import React from 'react';
import { SUGGESTED_PROMPTS } from './aiAssistant.service';
import { useChatAssistant } from './ChatContext';

export default function SuggestedPrompts() {
  const { sendMessage, isProcessing } = useChatAssistant();

  return (
    <div className="space-y-2">
      <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#82939A]">
        Suggested prompts
      </div>
      <div className="flex flex-col gap-1.5">
        {SUGGESTED_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isProcessing}
            onClick={() => void sendMessage(prompt)}
            className="min-h-[40px] w-full rounded-xl border border-[#243840] bg-[#111F25] px-3 py-2 text-left text-[12.5px] text-[#B3C0C5] transition-colors hover:border-[#269B8D]/45 hover:bg-[#15262D] hover:text-[#E8EFF1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35B4A5] disabled:opacity-50 cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
