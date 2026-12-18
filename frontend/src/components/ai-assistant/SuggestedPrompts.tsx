import React from 'react';
import { SUGGESTED_PROMPTS } from './aiAssistant.service';
import { useChatAssistant } from './ChatContext';

export default function SuggestedPrompts() {
  const { sendMessage, isProcessing } = useChatAssistant();

  return (
    <div className="space-y-2">
      <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#94A3B8]">
        Suggested prompts
      </div>
      <div className="flex flex-col gap-1.5">
        {SUGGESTED_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isProcessing}
            onClick={() => void sendMessage(prompt)}
            className="min-h-[40px] w-full rounded-xl border border-[#273449] bg-[#111827] px-3 py-2 text-left text-[12.5px] text-[#94A3B8] transition-colors hover:border-[#8B5CF6]/48 hover:bg-[#172033] hover:text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] disabled:opacity-50 cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
