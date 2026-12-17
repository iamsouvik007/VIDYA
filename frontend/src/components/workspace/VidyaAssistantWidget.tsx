import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Send,
  Trash2,
  BookOpen,
  Sparkles,
  ServerOff,
} from 'lucide-react';
import VidyaRobotIcon from './VidyaRobotIcon';
import type { OSLessonMeta } from '../../content/operating-systems/types';
import { getRevisionForLesson } from '../../content/operating-systems/revisions';

interface VidyaAssistantWidgetProps {
  lesson: OSLessonMeta;
  moduleTitle: string;
  markdownContent: string;
  activeTab: 'theory' | 'quiz' | 'revision' | 'qa' | 'notes';
}

interface ChatMessageItem {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  codeSnippet?: string;
  contextBadge?: string;
  isOfflineNotice?: boolean;
}

const SUGGESTED_PROMPTS = [
  'Explain this concept simply.',
  'Give me a real-world example.',
  'Compare the core concepts here.',
  'Ask me a practice question.',
  'Explain this diagram.',
];

/**
 * Extracts grounded excerpts strictly from the loaded source MDX & revision bank
 * while candidly noting that no AI backend generation endpoint exists in backend/.
 */
function buildContextGroundedNotice(
  query: string,
  lesson: OSLessonMeta,
  moduleTitle: string,
  markdownContent: string
): Omit<ChatMessageItem, 'id' | 'role'> {
  const revision = getRevisionForLesson(lesson.id);
  const lowerQ = query.toLowerCase();

  let excerpt = '';
  if (lowerQ.includes('compare') && revision?.comparisons[0]) {
    const c = revision.comparisons[0];
    const row = c.rows[0];
    excerpt = row
      ? `${c.title} (${row.aspect}): ${c.leftHeading} (${row.left}) vs ${c.rightHeading} (${row.right})`
      : c.title;
  } else if (lowerQ.includes('question') && revision?.activeRecall[0]) {
    excerpt = `Practice Recall: "${revision.activeRecall[0].question}"`;
  } else if (revision?.quickSummary[0]) {
    excerpt = revision.quickSummary.slice(0, 2).join(' ');
  }

  const codeMatch = markdownContent.match(/```[^\n]*\n([\s\S]*?)```/);
  const snippet = codeMatch?.[1]?.trim();

  return {
    contextBadge: `${lesson.title} · ${moduleTitle}`,
    isOfflineNotice: true,
    text:
      `AI Backend Service Not Connected: No server AI chat endpoint is active in backend/ yet, so live generative answers cannot be fetched right now. Context prepared for backend integration:\n\n` +
      `• Subject: Operating Systems (CS-301)\n` +
      `• Active Topic: Lesson ${lesson.lessonNumber} — ${lesson.title}\n` +
      (excerpt ? `\nVerified Summary From Loaded Notes:\n${excerpt}` : ''),
    codeSnippet: snippet && lowerQ.includes('example') ? snippet.slice(0, 220) : undefined,
  };
}

export default function VidyaAssistantWidget({
  lesson,
  moduleTitle,
  markdownContent,
  activeTab,
}: VidyaAssistantWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [messages, setMessages] = useState<ChatMessageItem[]>([]);
  const [msgSeq, setMsgSeq] = useState(0);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = (rawPrompt?: string) => {
    const query = (rawPrompt ?? inputValue).trim();
    if (!query || isProcessing) return;

    const seqId = msgSeq + 1;
    setMsgSeq(seqId + 1);

    const userMsg: ChatMessageItem = {
      id: `u-${seqId}`,
      role: 'user',
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!rawPrompt) setInputValue('');
    setIsProcessing(true);

    window.setTimeout(() => {
      const response = buildContextGroundedNotice(query, lesson, moduleTitle, markdownContent);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${seqId + 1}`,
          role: 'assistant',
          ...response,
        },
      ]);
      setIsProcessing(false);
    }, 280);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      {/* Expanded Glass Chat Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Ask VIDYA Study Assistant"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[75vh] flex flex-col rounded-2xl border border-[rgba(32,201,183,0.34)] shadow-[0_24px_70px_rgba(0,0,0,0.75)] overflow-hidden"
          style={{
            background:
              'linear-gradient(160deg, rgba(16, 28, 30, 0.94) 0%, rgba(8, 13, 14, 0.97) 100%)',
            backdropFilter: 'blur(20px) saturate(160%)',
            WebkitBackdropFilter: 'blur(20px) saturate(160%)',
          }}
        >
          {/* Header */}
          <div className="px-4 py-3.5 border-b border-[rgba(150,190,185,0.14)] flex items-center justify-between gap-2 bg-[#0D1415]/90">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#142021] border border-[rgba(54,224,204,0.35)] flex items-center justify-center shrink-0">
                <VidyaRobotIcon size={24} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-display font-bold text-sm text-[#F5F7F7]">Ask VIDYA</h3>
                  <span className="px-1.5 py-0.5 rounded bg-[#F4A261]/15 border border-[#F4A261]/30 text-[9px] font-mono text-[#F4A261] font-semibold">
                    CONTEXT READY
                  </span>
                </div>
                <p className="text-[11px] text-[#A3B1B0] truncate">
                  Your AI study companion.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setMessages([])}
                  title="Clear conversation"
                  aria-label="Clear conversation"
                  className="p-1.5 rounded-lg text-[#748483] hover:text-[#FB7185] hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  <Trash2 size={14} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close assistant"
                aria-label="Close Ask VIDYA panel"
                className="p-1.5 rounded-lg text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Active Context Pill + Integration Honesty Notice */}
          <div className="px-4 py-2.5 border-b border-[rgba(150,190,185,0.1)] bg-[#080D0E]/85 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#5EEAD4] truncate">
                <BookOpen size={11} className="shrink-0" />
                <span className="truncate">
                  CS-301 · L{lesson.lessonNumber} · {activeTab.toUpperCase()}
                </span>
              </span>
              <span className="text-[#748483] shrink-0 inline-flex items-center gap-1">
                <ServerOff size={10} className="text-[#F4A261]" />
                <span>API Pending</span>
              </span>
            </div>
            <p className="text-[10.5px] text-[#748483] leading-snug">
              Live LLM chat requires connecting an authenticated inference endpoint in backend/. Loaded lesson metadata &amp; excerpts are wired and ready.
            </p>
          </div>

          {/* Message Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[210px] max-h-[340px]">
            {messages.length === 0 ? (
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-[#101819] border border-[rgba(150,190,185,0.12)] text-xs text-[#CBD8D7] leading-relaxed">
                  <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-[#36E0CC] font-bold mb-1">
                    <Sparkles size={11} />
                    <span>Studying: {lesson.title}</span>
                  </div>
                  Select a prompt or enter a question to inspect how active context &amp; notes excerpts map cleanly to Ask VIDYA.
                </div>

                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#748483]">
                    Suggested Prompts
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTED_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleSend(prompt)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#142021] hover:bg-[#192728] border border-[rgba(32,201,183,0.22)] text-[11px] text-[#CBD8D7] hover:text-[#5EEAD4] transition-colors text-left cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[92%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-[#20C9B7]/18 border border-[rgba(32,201,183,0.35)] text-[#F5F7F7]'
                        : 'bg-[#101819] border border-[rgba(150,190,185,0.14)] text-[#CBD8D7]'
                    }`}
                  >
                    {msg.contextBadge && (
                      <div className="text-[10px] font-mono text-[#36E0CC] font-semibold mb-1 pb-1 border-b border-white/[0.06]">
                        {msg.contextBadge}
                      </div>
                    )}
                    <div>{msg.text}</div>
                    {msg.codeSnippet && (
                      <pre className="mt-2 p-2.5 rounded-lg bg-[#070B0C] border border-white/[0.08] font-mono text-[10.5px] text-[#5EEAD4] overflow-x-auto">
                        <code>{msg.codeSnippet}</code>
                      </pre>
                    )}
                  </div>
                </div>
              ))
            )}

            {isProcessing && (
              <div className="px-3 py-2 rounded-xl bg-[#101819] border border-white/[0.08] text-xs font-mono text-[#20C9B7] inline-flex items-center gap-2">
                <span>Preparing lesson context...</span>
              </div>
            )}
            <div ref={scrollEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-[rgba(150,190,185,0.14)] bg-[#0D1415]/95 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={`Ask about ${lesson.title}...`}
              aria-label="Ask VIDYA a question about this lesson"
              className="flex-1 px-3 py-2 rounded-xl bg-[#080D0E] border border-[rgba(150,190,185,0.16)] text-xs text-[#F5F7F7] placeholder-[#748483] focus:outline-hidden focus:border-[#20C9B7] transition-colors"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isProcessing}
              aria-label="Send message"
              className="p-2 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#20C9B7] text-[#080D0E] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-all shrink-0"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      {/* Friendly Circular Floating Mascot Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close Ask VIDYA AI assistant' : 'Open Ask VIDYA AI assistant'}
          title="Ask VIDYA — Your AI study companion"
          className="group relative w-13 h-13 rounded-full bg-gradient-to-br from-[#142628] via-[#0D191B] to-[#080D0E] border border-[rgba(54,224,204,0.45)] shadow-[0_10px_28px_rgba(0,0,0,0.65),0_0_24px_rgba(32,201,183,0.22)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.75),0_0_32px_rgba(54,224,204,0.38)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
        >
          <VidyaRobotIcon size={28} />
          <span
            className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#36E0CC] border-2 border-[#080D0E] shadow-[0_0_8px_#36E0CC]"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}
