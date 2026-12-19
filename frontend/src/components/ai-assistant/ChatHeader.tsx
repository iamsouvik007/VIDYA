import React from 'react';
import { BookOpen, ServerOff, Trash2, X } from 'lucide-react';
import VidyaRobotMascot from '../workspace/VidyaRobotMascot';
import { useChatAssistant } from './ChatContext';

export default function ChatHeader() {
  const { lesson, activeTab, messages, clearMessages, close } = useChatAssistant();

  return (
    <div className="shrink-0 border-b border-[#1E293B] bg-[#080D17]">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          {/* Subtle violet-rimmed animated robot avatar echoing the floating companion */}
          <div className="app-ai-icon-glow flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#8B5CF6]/45 bg-[#15132B]">
            <VidyaRobotMascot size={30} variant="violet" animated={true} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-display text-[14.5px] font-semibold leading-tight text-[#F1F5F9]">
                Ask VIDYA
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-2 py-0.5 font-mono text-[9.5px] font-medium text-[#FCD34D]">
                <ServerOff size={9.5} aria-hidden="true" />
                <span>API Pending</span>
              </span>
            </div>
            <p className="truncate text-[12px] text-[#94A3B8]">
              Contextual AI study companion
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-[#94A3B8] transition-colors hover:bg-[#172033] hover:text-[#F1F5F9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] cursor-pointer"
            >
              <Trash2 size={15} />
            </button>
          )}
          <button
            type="button"
            onClick={close}
            title="Close Ask VIDYA (Esc)"
            aria-label="Close Ask VIDYA panel"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-[#94A3B8] transition-colors hover:bg-[#172033] hover:text-[#F1F5F9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] cursor-pointer"
          >
            <X size={17} />
          </button>
        </div>
      </div>

      <div className="border-t border-[#1E293B]/80 bg-[#0A101B] px-4 py-2.5">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-[#60A5FA]">
            <BookOpen size={12} className="shrink-0 text-[#60A5FA]" />
            <span className="truncate">
              CS-301 · L{lesson.lessonNumber} · {activeTab.toUpperCase()}
            </span>
          </span>
          <span className="shrink-0 text-[#64748B]">Lesson Context</span>
        </div>
        <p className="mt-1 text-[11.5px] leading-snug text-[#94A3B8]">
          Live LLM chat requires an authenticated endpoint in{' '}
          <code className="font-mono text-[11px] text-[#CBD5E1]">backend/</code>. Verified note excerpts remain available below.
        </p>
      </div>
    </div>
  );
}
