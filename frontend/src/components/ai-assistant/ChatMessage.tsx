import React from 'react';
import { RotateCcw, ServerOff } from 'lucide-react';
import type { ChatMessageItem } from './ChatContext';

interface ChatMessageProps {
  message: ChatMessageItem;
  onRetry?: (query: string) => void;
  disabled?: boolean;
}

export default function ChatMessage({
  message,
  onRetry,
  disabled = false,
}: ChatMessageProps) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[88%] rounded-2xl rounded-br-sm border border-[#9687DC]/38 bg-[#101722] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#EEF2F6]">
          {message.text}
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <div className="w-full max-w-[96%] space-y-2.5 rounded-2xl rounded-bl-sm border border-[#1C2633] bg-[#0B1017] p-3.5 text-[12.5px] leading-relaxed text-[#95A2B0]">
        {message.contextBadge && (
          <div className="flex items-center justify-between gap-2 border-b border-[#1C2633]/80 pb-2 font-mono text-[10.5px]">
            <span className="truncate text-[#6D98BC]">{message.contextBadge}</span>
            {message.status === 'backend_unavailable' && (
              <span className="inline-flex shrink-0 items-center gap-1 text-[#CCA068]">
                <ServerOff size={11} aria-hidden="true" />
                <span>Offline</span>
              </span>
            )}
          </div>
        )}

        {message.heading && (
          <div className="text-[13px] font-semibold text-[#EEF2F6]">
            {message.heading}
          </div>
        )}

        <p className="whitespace-pre-line text-[#95A2B0]">{message.text}</p>

        {message.excerpt && (
          <div className="rounded-xl border border-[#6D98BC]/25 bg-[#060A0E] p-3 space-y-1">
            {message.excerptLabel && (
              <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#6D98BC]">
                {message.excerptLabel}
              </div>
            )}
            <p className="text-[12.5px] leading-relaxed text-[#EEF2F6]">
              {message.excerpt}
            </p>
          </div>
        )}

        {message.codeSnippet && (
          <pre className="overflow-x-auto rounded-xl border border-[#1C2633] bg-[#0A1118] p-3 font-mono text-[11.5px] leading-relaxed text-[#EEF2F6]">
            <code>{message.codeSnippet}</code>
          </pre>
        )}

        {message.retryQuery && onRetry && (
          <div className="pt-0.5">
            <button
              type="button"
              disabled={disabled}
              onClick={() => onRetry(message.retryQuery!)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#1C2633] bg-[#060A0E] px-2.5 text-[11.5px] font-medium text-[#95A2B0] transition-colors hover:border-[#9687DC]/45 hover:bg-[#101722] hover:text-[#EEF2F6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9687DC] disabled:opacity-50 cursor-pointer"
            >
              <RotateCcw size={12} />
              <span>Retry</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
