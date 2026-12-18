import React from 'react';
import { BookOpen, ServerOff, Trash2, X } from 'lucide-react';
import VidyaRobotIcon from '../workspace/VidyaRobotIcon';
import { useChatAssistant } from './ChatContext';

export default function ChatHeader() {
  const { lesson, activeTab, messages, clearMessages, close } = useChatAssistant();

  return (
    <div className="shrink-0 border-b border-[#243840] bg-[#0A1419]">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#243840] bg-[#15262D]">
            <VidyaRobotIcon size={24} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-display text-[14.5px] font-semibold leading-tight text-[#E8EFF1]">
                Ask VIDYA
              </h2>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#D1965C]/30 bg-[#D1965C]/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#D1965C]">
                <ServerOff size={10} aria-hidden="true" />
                <span>API Pending</span>
              </span>
            </div>
            <p className="truncate text-[12px] text-[#82939A]">
              Contextual lesson assistant
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearMessages}
              title="Clear conversation"
              aria-label="Clear conversation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[#82939A] transition-colors hover:border-[#243840] hover:bg-[#15262D] hover:text-[#E8EFF1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35B4A5] cursor-pointer"
            >
              <Trash2 size={16} />
            </button>
          )}
          <button
            type="button"
            onClick={close}
            title="Close Ask VIDYA (Esc)"
            aria-label="Close Ask VIDYA panel"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[#B3C0C5] transition-colors hover:border-[#243840] hover:bg-[#15262D] hover:text-[#E8EFF1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35B4A5] cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="border-t border-[#243840]/80 bg-[#080F13] px-4 py-2.5">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-[#63C8B9]">
            <BookOpen size={12} className="shrink-0 text-[#35B4A5]" />
            <span className="truncate">
              CS-301 · L{lesson.lessonNumber} · {activeTab.toUpperCase()}
            </span>
          </span>
          <span className="shrink-0 text-[#82939A]">Lesson Context</span>
        </div>
        <p className="mt-1 text-[11.5px] leading-snug text-[#82939A]">
          Live LLM chat requires an authenticated endpoint in{' '}
          <code className="font-mono text-[11px] text-[#B3C0C5]">backend/</code>. Verified note excerpts remain available below.
        </p>
      </div>
    </div>
  );
}
