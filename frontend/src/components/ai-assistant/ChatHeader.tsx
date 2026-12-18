import React from 'react';
import { BookOpen, ServerOff, Trash2, X } from 'lucide-react';
import VidyaRobotIcon from '../workspace/VidyaRobotIcon';
import { useChatAssistant } from './ChatContext';

export default function ChatHeader() {
  const { lesson, activeTab, messages, clearMessages, close } = useChatAssistant();

  return (
    <div className="shrink-0 border-b border-[#293A48] bg-[#09131A]">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          {/* Subtle purple glow strictly around the header AI icon */}
          <div className="app-ai-icon-glow flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#9B8AE5]/48 bg-[#17192B]">
            <VidyaRobotIcon size={24} variant="violet" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-display text-[14.5px] font-semibold leading-tight text-[#E8EEF2]">
                Ask VIDYA
              </h2>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#D9A66C]/35 bg-[#D9A66C]/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#D9A66C]">
                <ServerOff size={10} aria-hidden="true" />
                <span>API Pending</span>
              </span>
            </div>
            <p className="truncate text-[12px] text-[#82919D]">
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[#82919D] transition-colors hover:border-[#293A48] hover:bg-[#131E29] hover:text-[#E8EEF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8AE5] cursor-pointer"
            >
              <Trash2 size={16} />
            </button>
          )}
          <button
            type="button"
            onClick={close}
            title="Close Ask VIDYA (Esc)"
            aria-label="Close Ask VIDYA panel"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[#AEBBC5] transition-colors hover:border-[#293A48] hover:bg-[#131E29] hover:text-[#E8EEF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B8AE5] cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="border-t border-[#293A48]/80 bg-[#080E14] px-4 py-2.5">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-[#75A8CC]">
            <BookOpen size={12} className="shrink-0 text-[#75A8CC]" />
            <span className="truncate">
              CS-301 · L{lesson.lessonNumber} · {activeTab.toUpperCase()}
            </span>
          </span>
          <span className="shrink-0 text-[#82919D]">Lesson Context</span>
        </div>
        <p className="mt-1 text-[11.5px] leading-snug text-[#82919D]">
          Live LLM chat requires an authenticated endpoint in{' '}
          <code className="font-mono text-[11px] text-[#AEBBC5]">backend/</code>. Verified note excerpts remain available below.
        </p>
      </div>
    </div>
  );
}
