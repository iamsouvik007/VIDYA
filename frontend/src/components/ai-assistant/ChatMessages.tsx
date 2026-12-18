import React, { useEffect, useRef } from 'react';
import { AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { useChatAssistant } from './ChatContext';
import ChatMessage from './ChatMessage';
import SuggestedPrompts from './SuggestedPrompts';

export default function ChatMessages() {
  const { lesson, messages, isProcessing, errorText, retryMessage } = useChatAssistant();
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, isProcessing, errorText]);

  return (
    <div
      className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#06090D]"
      aria-live="polite"
    >
      {messages.length === 0 ? (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#9687DC]/26 bg-[#0B1017] p-4 space-y-2">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#9687DC]">
              <Sparkles size={13} aria-hidden="true" />
              <span>Active topic</span>
            </div>
            <div className="text-[14px] font-semibold leading-snug text-[#EEF2F6]">
              {lesson.title}
            </div>
            <p className="text-[12.5px] leading-relaxed text-[#6C7A89]">
              Ask a question or pick a prompt below to inspect verified excerpts from the loaded lesson notes while live AI backend integration is pending.
            </p>
          </div>

          <SuggestedPrompts />
        </div>
      ) : (
        messages.map((msg) => (
          <ChatMessage
            key={msg.id}
            message={msg}
            disabled={isProcessing}
            onRetry={(q) => void retryMessage(q)}
          />
        ))
      )}

      {isProcessing && (
        <div className="inline-flex items-center gap-2 rounded-xl border border-[#9687DC]/30 bg-[#0B1017] px-3 py-2 font-mono text-[11.5px] text-[#B8ADEA]">
          <Loader2 size={13} className="animate-spin motion-reduce:animate-none" />
          <span>Checking loaded lesson context...</span>
        </div>
      )}

      {errorText && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-[#CCA068]/35 bg-[#CCA068]/10 p-3 text-[12px] text-[#EEF2F6]"
        >
          <AlertCircle size={15} className="mt-0.5 shrink-0 text-[#CCA068]" />
          <span>{errorText}</span>
        </div>
      )}

      <div ref={scrollEndRef} />
    </div>
  );
}
