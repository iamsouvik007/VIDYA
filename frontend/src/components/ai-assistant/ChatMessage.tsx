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
        <div className="max-w-[88%] rounded-2xl rounded-br-sm border border-[#269B8D]/40 bg-[#15262D] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#E8EFF1]">
          {message.text}
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <div className="w-full max-w-[96%] space-y-2.5 rounded-2xl rounded-bl-sm border border-[#243840] bg-[#111F25] p-3.5 text-[12.5px] leading-relaxed text-[#B3C0C5]">
        {message.contextBadge && (
          <div className="flex items-center justify-between gap-2 border-b border-[#243840]/80 pb-2 font-mono text-[10.5px]">
            <span className="truncate text-[#63C8B9]">{message.contextBadge}</span>
            {message.status === 'backend_unavailable' && (
              <span className="inline-flex shrink-0 items-center gap-1 text-[#D1965C]">
                <ServerOff size={11} aria-hidden="true" />
                <span>Offline</span>
              </span>
            )}
          </div>
        )}

        {message.heading && (
          <div className="text-[13px] font-semibold text-[#E8EFF1]">
            {message.heading}
          </div>
        )}

        <p className="whitespace-pre-line text-[#B3C0C5]">{message.text}</p>

        {message.excerpt && (
          <div className="rounded-xl border border-[#243840] bg-[#0D181D] p-3 space-y-1">
            {message.excerptLabel && (
              <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#35B4A5]">
                {message.excerptLabel}
              </div>
            )}
            <p className="text-[12.5px] leading-relaxed text-[#E8EFF1]">
              {message.excerpt}
            </p>
          </div>
        )}

        {message.codeSnippet && (
          <pre className="overflow-x-auto rounded-xl border border-[#243840] bg-[#0B1519] p-3 font-mono text-[11.5px] leading-relaxed text-[#E8EFF1]">
            <code>{message.codeSnippet}</code>
          </pre>
        )}

        {message.retryQuery && onRetry && (
          <div className="pt-0.5">
            <button
              type="button"
              disabled={disabled}
              onClick={() => onRetry(message.retryQuery!)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#243840] bg-[#0D181D] px-2.5 text-[11.5px] font-medium text-[#B3C0C5] transition-colors hover:border-[#30464D] hover:bg-[#15262D] hover:text-[#E8EFF1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35B4A5] disabled:opacity-50 cursor-pointer"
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
