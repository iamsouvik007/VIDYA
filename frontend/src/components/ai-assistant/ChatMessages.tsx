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
      className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#0B1120]"
      aria-live="polite"
    >
      {messages.length === 0 ? (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#8B5CF6]/26 bg-[#111827] p-4 space-y-2">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#8B5CF6]">
              <Sparkles size={13} aria-hidden="true" />
              <span>Active topic</span>
            </div>
            <div className="text-[14px] font-semibold leading-snug text-[#F8FAFC]">
              {lesson.title}
            </div>
            <p className="text-[12.5px] leading-relaxed text-[#94A3B8]">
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
        <div className="inline-flex items-center gap-2 rounded-xl border border-[#8B5CF6]/30 bg-[#111827] px-3 py-2 font-mono text-[11.5px] text-[#C4B5FD]">
          <Loader2 size={13} className="animate-spin motion-reduce:animate-none" />
          <span>Checking loaded lesson context...</span>
        </div>
      )}

      {errorText && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-[#F59E0B]/35 bg-[#F59E0B]/10 p-3 text-[12px] text-[#F8FAFC]"
        >
          <AlertCircle size={15} className="mt-0.5 shrink-0 text-[#F59E0B]" />
          <span>{errorText}</span>
        </div>
      )}

      <div ref={scrollEndRef} />
    </div>
  );
}
