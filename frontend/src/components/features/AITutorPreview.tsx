import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, ArrowUpRight, RotateCcw, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface TutorTopic {
  id: string;
  label: string;
  contextTag: string;
  question: string;
  answer: string;
  chips: string[];
  visualTitle: string;
  blocks: Array<{
    from: string;
    via: string;
    to: string;
    status: string;
  }>;
}

const TOPICS: TutorTopic[] = [
  {
    id: 'paging',
    label: 'Virtual Memory',
    contextTag: 'OSTEP §18 · MMU',
    question: 'Why does virtual memory use paging?',
    answer:
      'Paging divides memory into uniform 4KB page frames mapped by the hardware MMU. Processes occupy non-contiguous physical frames, eliminating external fragmentation without compaction pauses.',
    chips: ['Page Tables', '4KB Frames', 'MMU Translation', 'Zero Compaction'],
    visualTitle: 'LIVE MEMORY TRANSLATION',
    blocks: [
      { from: 'VPN 0x04', via: 'Page Table', to: 'Frame 07 (4KB)', status: 'Mapped' },
      { from: 'VPN 0x05', via: 'TLB Hit · 1ns', to: 'Frame 19 (4KB)', status: 'Mapped' },
      { from: 'VPN 0x06', via: 'Page Table', to: 'Frame 02 (4KB)', status: 'Non-contiguous' },
    ],
  },
  {
    id: 'btree',
    label: 'B+Tree Index',
    contextTag: 'DBMS §10 · Storage',
    question: 'Why do databases index with B+Trees instead of hash maps?',
    answer:
      'B+Trees store sorted keys only in linked leaf pages with high fan-out, keeping depth under 4 levels for millions of rows while accelerating range scans across sequential disk blocks.',
    chips: ['High Fan-Out', 'Linked Leaves', 'O(log N) Seek', 'Range Queries'],
    visualTitle: 'PAGE TRAVERSAL PATH',
    blocks: [
      { from: 'Root [40 | 80]', via: 'Key 52', to: 'Internal [48 | 64]', status: '1 Page Read' },
      { from: 'Leaf Page 04', via: 'Ptr Next', to: 'Tuples [50..62]', status: 'Seq Scan' },
      { from: 'Buffer Pool', via: 'Pin Count 1', to: 'Cache Hit (99%)', status: 'In Memory' },
    ],
  },
  {
    id: 'locks',
    label: 'Concurrency',
    contextTag: 'CS-301 · Sync',
    question: 'How does lock ordering prevent circular deadlocks?',
    answer:
      'Deadlock requires a circular wait cycle across threads. Enforcing a strict global lock hierarchy makes cycles mathematically impossible before any thread enters a critical section.',
    chips: ['Resource Hierarchy', 'Cycle Prevention', 'Mutex Safety', 'Liveness'],
    visualTitle: 'LOCK ACQUISITION INVARIANT',
    blocks: [
      { from: 'Thread A', via: 'Acquire L1 → L2', to: 'Order Valid (1 < 2)', status: 'Safe' },
      { from: 'Thread B', via: 'Acquire L1 → L2', to: 'Waits cleanly on L1', status: 'No Cycle' },
      { from: 'Scheduler', via: 'Zero Cycle', to: 'Progress Guaranteed', status: 'Verified' },
    ],
  },
];

export default function AITutorPreview() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });

  const [topicIndex, setTopicIndex] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'thinking' | 'streaming' | 'done'>(
    reducedMotion ? 'done' : 'idle'
  );
  const [visibleWords, setVisibleWords] = useState<number>(0);

  const topic = TOPICS[topicIndex];
  const words = topic.answer.split(' ');

  useEffect(() => {
    if (!isInView) return;

    if (reducedMotion) {
      setPhase('done');
      setVisibleWords(words.length);
      return;
    }

    setPhase('thinking');
    setVisibleWords(0);

    const thinkTimer = window.setTimeout(() => {
      setPhase('streaming');
    }, 520);

    return () => window.clearTimeout(thinkTimer);
  }, [isInView, topicIndex, reducedMotion, words.length]);

  useEffect(() => {
    if (phase !== 'streaming') return;

    if (visibleWords >= words.length) {
      setPhase('done');
      return;
    }

    const stepTimer = window.setTimeout(() => {
      setVisibleWords((prev) => Math.min(prev + 2, words.length));
    }, 42);

    return () => window.clearTimeout(stepTimer);
  }, [phase, visibleWords, words.length]);

  const displayedAnswer =
    phase === 'done' || reducedMotion ? topic.answer : words.slice(0, visibleWords).join(' ');

  return (
    <div ref={containerRef} className="flex flex-col justify-between h-full gap-6">
      {/* Enlarged Interactive AI Product Preview */}
      <div className="rounded-2xl bg-[#080D0E]/92 border border-[rgba(150,190,185,0.14)] overflow-hidden shadow-inner">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3.5 bg-[#0D1415] border-b border-[rgba(150,190,185,0.11)]">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#36E0CC]" />
            <span className="text-xs sm:text-[13px] font-mono font-semibold text-[#F5F7F7]">
              VIDYA Kernel AI
            </span>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md bg-[#192728] border border-[rgba(167,139,250,0.28)] text-[11px] font-mono text-[#A78BFA]">
              RAG · {topic.contextTag}
            </span>
          </div>

          <div className="flex items-center gap-1" role="tablist" aria-label="AI Tutor sample topics">
            {TOPICS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={idx === topicIndex}
                onClick={() => setTopicIndex(idx)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors cursor-pointer ${
                  idx === topicIndex
                    ? 'bg-[#192728] text-[#36E0CC] border border-[rgba(32,201,183,0.35)]'
                    : 'text-[#748483] hover:text-[#F5F7F7] border border-transparent'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-[#142021] border border-[rgba(150,190,185,0.13)]">
            <div className="text-[13px] sm:text-sm font-medium text-[#F5F7F7] leading-snug">
              <span className="font-mono text-[#20C9B7] mr-2">Q:</span>
              {topic.question}
            </div>
            <button
              type="button"
              onClick={() => setTopicIndex(topicIndex)}
              className="p-1.5 rounded-lg text-[#748483] hover:text-[#36E0CC] hover:bg-[#192728] transition-colors shrink-0 cursor-pointer"
              title="Replay AI explanation"
              aria-label="Replay AI explanation"
            >
              <RotateCcw size={14} />
            </button>
          </div>

          <div className="p-4 rounded-xl bg-[#0D1415] border border-[rgba(167,139,250,0.22)] space-y-4 min-h-[180px]">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <div className="flex items-center gap-2 text-[#A78BFA]">
                <Cpu size={13} />
                <span>
                  {phase === 'thinking'
                    ? 'Synthesizing mental model...'
                    : 'Contextual Explanation'}
                </span>
              </div>
              {phase === 'thinking' && !reducedMotion && (
                <div className="flex items-center gap-1" aria-hidden="true">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] animate-bounce [animation-delay:0ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] animate-bounce [animation-delay:120ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] animate-bounce [animation-delay:240ms]" />
                </div>
              )}
              {phase === 'done' && (
                <span className="text-[11px] text-[#34D399]">Verified Grounding</span>
              )}
            </div>

            <p className="text-[13px] sm:text-sm text-[#E2ECEB] leading-relaxed min-h-[62px]">
              {phase === 'thinking' ? (
                <span className="text-[#748483] font-mono text-xs">
                  Retrieving relevant kernel architecture blocks...
                </span>
              ) : (
                <>
                  {displayedAnswer}
                  {phase === 'streaming' && !reducedMotion && (
                    <span
                      className="inline-block w-1.5 h-4 ml-1 align-middle bg-[#A78BFA] animate-cursor-blink"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </p>

            <motion.div
              initial={false}
              animate={{ opacity: phase === 'thinking' ? 0.35 : 1 }}
              transition={{ duration: 0.3 }}
              className="rounded-xl bg-[#080D0E] border border-[rgba(150,190,185,0.12)] p-3.5 space-y-2.5"
            >
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.12em] text-[#748483]">
                <span>{topic.visualTitle}</span>
                <span className="text-[#20C9B7]">MMU / Index Map</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                {topic.blocks.map((block, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-[#142021] border border-[rgba(150,190,185,0.12)] flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between text-[10px] text-[#748483]">
                      <span>{block.from}</span>
                      <span className="text-[#34D399]">{block.status}</span>
                    </div>
                    <div className="text-[#36E0CC] truncate font-medium">{block.to}</div>
                    <div className="text-[11px] text-[#A3B1B0] truncate">{block.via}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {topic.chips.map((chip) => (
                <span
                  key={chip}
                  className="px-2.5 py-1 rounded-md bg-[#142021] border border-[rgba(167,139,250,0.2)] text-[11px] font-mono text-[#A3B1B0]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Card Identity Footer (18-20px heading, 13-14px body) */}
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#192728] border border-[rgba(167,139,250,0.32)] text-[#A78BFA] flex items-center justify-center">
              <Sparkles size={16} />
            </div>
            <h3 className="text-[18px] sm:text-[20px] font-display font-bold text-[#F5F7F7]">
              AI Learning Companion
            </h3>
          </div>
          <p className="text-[13px] sm:text-sm text-[#A3B1B0] max-w-lg leading-relaxed">
            RAG-grounded concept explanations with visual mental models calibrated to your current module.
          </p>
        </div>

        <Link
          to="/learn/operating-systems"
          className="hidden sm:inline-flex items-center gap-1 text-xs font-mono text-[#20C9B7] hover:text-[#36E0CC] transition-colors shrink-0"
        >
          <span>Open OS Lab</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
