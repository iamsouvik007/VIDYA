import React from 'react';
import { SUGGESTED_PROMPTS } from './aiAssistant.service';
import { useChatAssistant } from './ChatContext';

export default function SuggestedPrompts() {
  const { sendMessage, isProcessing } = useChatAssistant();

  return (
    <div className="space-y-2">
      <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#82919D]">
        Suggested prompts
      </div>
      <div className="flex flex-col gap-1.5">
        {SUGGESTED_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isProcessing}
            onClick={() => void sendMessage(prompt)}
            className="min-h-[40px] w-full rounded-xl border border-[#293A48] bg-[#131E29] px-3 py-2 text-left text-[12.5px] text-[#AEBBC5] transition-colors hover:border-[#9B8AE5]/48 hover:bg-[#182735] hover:text-[#E8EEF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8AE5] disabled:opacity-50 cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
