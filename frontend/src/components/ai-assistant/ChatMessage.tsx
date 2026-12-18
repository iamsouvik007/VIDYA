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
        <div className="max-w-[88%] rounded-2xl rounded-br-sm border border-[#8B5CF6]/38 bg-[#172033] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#F8FAFC]">
          {message.text}
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <div className="w-full max-w-[96%] space-y-2.5 rounded-2xl rounded-bl-sm border border-[#273449] bg-[#111827] p-3.5 text-[12.5px] leading-relaxed text-[#94A3B8]">
        {message.contextBadge && (
          <div className="flex items-center justify-between gap-2 border-b border-[#273449]/80 pb-2 font-mono text-[10.5px]">
            <span className="truncate text-[#60A5FA]">{message.contextBadge}</span>
            {message.status === 'backend_unavailable' && (
              <span className="inline-flex shrink-0 items-center gap-1 text-[#F59E0B]">
                <ServerOff size={11} aria-hidden="true" />
                <span>Offline</span>
              </span>
            )}
          </div>
        )}

        {message.heading && (
          <div className="text-[13px] font-semibold text-[#F8FAFC]">
            {message.heading}
          </div>
        )}

        <p className="whitespace-pre-line text-[#94A3B8]">{message.text}</p>

        {message.excerpt && (
          <div className="rounded-xl border border-[#60A5FA]/25 bg-[#0B1120] p-3 space-y-1">
            {message.excerptLabel && (
              <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#60A5FA]">
                {message.excerptLabel}
              </div>
            )}
            <p className="text-[12.5px] leading-relaxed text-[#F8FAFC]">
              {message.excerpt}
            </p>
          </div>
        )}

        {message.codeSnippet && (
          <pre className="overflow-x-auto rounded-xl border border-[#273449] bg-[#0A1118] p-3 font-mono text-[11.5px] leading-relaxed text-[#F8FAFC]">
            <code>{message.codeSnippet}</code>
          </pre>
        )}

        {message.retryQuery && onRetry && (
          <div className="pt-0.5">
            <button
              type="button"
              disabled={disabled}
              onClick={() => onRetry(message.retryQuery!)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#273449] bg-[#0B1120] px-2.5 text-[11.5px] font-medium text-[#94A3B8] transition-colors hover:border-[#8B5CF6]/45 hover:bg-[#172033] hover:text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] disabled:opacity-50 cursor-pointer"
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
