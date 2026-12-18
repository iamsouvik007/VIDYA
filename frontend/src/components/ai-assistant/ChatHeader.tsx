import React from 'react';
import { BookOpen, ServerOff, Trash2, X } from 'lucide-react';
import VidyaRobotIcon from '../workspace/VidyaRobotIcon';
import { useChatAssistant } from './ChatContext';

export default function ChatHeader() {
  const { lesson, activeTab, messages, clearMessages, close } = useChatAssistant();

  return (
    <div className="shrink-0 border-b border-[#1C2633] bg-[#05080C]">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          {/* Subtle purple glow strictly around the header AI icon */}
          <div className="app-ai-icon-glow flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#9687DC]/48 bg-[#17192B]">
            <VidyaRobotIcon size={24} variant="violet" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-display text-[14.5px] font-semibold leading-tight text-[#EEF2F6]">
                Ask VIDYA
              </h2>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#CCA068]/35 bg-[#CCA068]/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#CCA068]">
                <ServerOff size={10} aria-hidden="true" />
                <span>API Pending</span>
              </span>
            </div>
            <p className="truncate text-[12px] text-[#6C7A89]">
              Contextual AI assistant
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[#94A3B8] transition-colors hover:border-[#273449] hover:bg-[#111827] hover:text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] cursor-pointer"
            >
              <Trash2 size={16} />
            </button>
          )}
          <button
            type="button"
            onClick={close}
            title="Close Ask VIDYA (Esc)"
            aria-label="Close Ask VIDYA panel"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[#94A3B8] transition-colors hover:border-[#273449] hover:bg-[#111827] hover:text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="border-t border-[#1C2633]/80 bg-[#040608] px-4 py-2.5">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-[#6D98BC]">
            <BookOpen size={12} className="shrink-0 text-[#6D98BC]" />
            <span className="truncate">
              CS-301 · L{lesson.lessonNumber} · {activeTab.toUpperCase()}
            </span>
          </span>
          <span className="shrink-0 text-[#94A3B8]">Lesson Context</span>
        </div>
        <p className="mt-1 text-[11.5px] leading-snug text-[#94A3B8]">
          Live LLM chat requires an authenticated endpoint in{' '}
          <code className="font-mono text-[11px] text-[#94A3B8]">backend/</code>. Verified note excerpts remain available below.
        </p>
      </div>
    </div>
  );
}
