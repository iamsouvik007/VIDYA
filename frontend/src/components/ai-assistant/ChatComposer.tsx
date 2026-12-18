import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { useChatAssistant } from './ChatContext';

export default function ChatComposer() {
  const { isProcessing, sendMessage } = useChatAssistant();
  const [value, setValue] = useState('');

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed || isProcessing) return;
    setValue('');
    void sendMessage(trimmed);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="shrink-0 border-t border-[#273449] bg-[#080B14] p-3"
    >
      <div className="flex items-end gap-2">
        <textarea
          rows={1}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
          placeholder="Ask about this lesson..."
          aria-label="Ask VIDYA a question about this lesson"
          className={`min-h-[44px] max-h-[120px] flex-1 resize-none rounded-xl border border-[#273449] bg-[#0B1120] px-3.5 py-2.5 text-[13px] leading-[1.4] text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#8B5CF6]/65 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8B5CF6] transition-colors ${
            value.includes('\n') || value.length > 48 ? 'overflow-y-auto' : 'overflow-hidden'
          }`}
        />
        <button
          type="submit"
          disabled={!value.trim() || isProcessing}
          aria-label="Send message"
          title="Send message"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#8B5CF6] text-[#080B14] transition-colors hover:bg-[#B2A5EC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9BFF4] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          <Send size={16} />
        </button>
      </div>
      <div className="mt-1.5 flex items-center justify-between px-1 text-[10.5px] text-[#64748B]">
        <span>Enter to send · Shift+Enter for newline</span>
        <span>Esc to close</span>
      </div>
    </form>
  );
}
