import React from 'react';
import { SUGGESTED_PROMPTS } from './aiAssistant.service';
import { useChatAssistant } from './ChatContext';

export default function SuggestedPrompts() {
  const { sendMessage, isProcessing } = useChatAssistant();

  return (
    <div className="space-y-2">
      <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#6C7A89]">
        Suggested prompts
      </div>
      <div className="flex flex-col gap-1.5">
        {SUGGESTED_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isProcessing}
            onClick={() => void sendMessage(prompt)}
            className="min-h-[40px] w-full rounded-xl border border-[#1C2633] bg-[#0B1017] px-3 py-2 text-left text-[12.5px] text-[#95A2B0] transition-colors hover:border-[#9687DC]/48 hover:bg-[#101722] hover:text-[#EEF2F6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9687DC] disabled:opacity-50 cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
