import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, ArrowUpRight, RotateCcw, Cpu, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface TutorTopic {
  id: string;
  label: string;
  contextTag: string;
  question: string;
  answer: string;
  chips: string[];
  frames: Array<{
    vpn: string;
    pfn: string;
    active: boolean;
  }>;
}

const TOPICS: TutorTopic[] = [
  {
    id: 'paging',
    label: 'Virtual Memory',
    contextTag: 'OSTEP §18',
    question: 'Why does virtual memory use paging?',
    answer:
      'Fixed 4KB page frames let the MMU map non-contiguous RAM blocks seamlessly, eliminating external fragmentation.',
    chips: ['4KB Frames', 'Page Tables', 'TLB Hit', 'Zero Compaction'],
    frames: [
      { vpn: 'VPN 00', pfn: 'Frame 07', active: true },
      { vpn: 'VPN 01', pfn: 'Frame 19', active: true },
      { vpn: 'VPN 02', pfn: 'Free Pool', active: false },
      { vpn: 'VPN 03', pfn: 'Frame 02', active: true },
    ],
  },
  {
    id: 'btree',
    label: 'B+Tree Index',
    contextTag: 'DBMS §10',
    question: 'Why index disks with B+Trees instead of hash maps?',
    answer:
      'Sorted linked leaf pages keep tree height under 4 while scanning contiguous disk ranges quickly.',
    chips: ['High Fan-Out', 'Linked Leaves', 'O(log N)', 'Range Scan'],
    frames: [
      { vpn: 'Root [40]', pfn: 'Node 01', active: true },
      { vpn: 'Leaf [44]', pfn: 'Block 08', active: true },
      { vpn: 'Leaf [52]', pfn: 'Block 09', active: true },
      { vpn: 'Unused', pfn: 'Free Page', active: false },
    ],
  },
];

export default function AITutorPreview() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });

  const [topicIndex, setTopicIndex] = useState(0);
  const [phase, setPhase] = useState<'thinking' | 'streaming' | 'done'>('thinking');
  const [visibleWords, setVisibleWords] = useState<number>(0);

  const topic = TOPICS[topicIndex];
  const words = topic.answer.split(' ');
  const activePhase = reducedMotion ? 'done' : phase;

  useEffect(() => {
    if (!isInView || reducedMotion || phase !== 'thinking') return;
    const thinkTimer = window.setTimeout(() => setPhase('streaming'), 420);
    return () => window.clearTimeout(thinkTimer);
  }, [isInView, phase, reducedMotion]);

  useEffect(() => {
    if (!isInView || reducedMotion || phase !== 'streaming') return;
    const stepTimer = window.setTimeout(() => {
      setVisibleWords((prev) => {
        const next = Math.min(prev + 2, words.length);
        if (next >= words.length) {
          setPhase('done');
        }
        return next;
      });
    }, 40);
    return () => window.clearTimeout(stepTimer);
  }, [isInView, phase, visibleWords, words.length, reducedMotion]);

  const handleSelectTopic = (idx: number) => {
    setTopicIndex(idx);
    setVisibleWords(0);
    setPhase(reducedMotion ? 'done' : 'thinking');
  };

  const displayedAnswer =
    activePhase === 'done' ? topic.answer : words.slice(0, visibleWords).join(' ');

  return (
    <div ref={containerRef} className="flex flex-col justify-between h-full gap-5">
      {/* Top Production Card Header with Bold Feature Copy */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/12 border border-[#93C5FD]/28 text-[#93C5FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] flex items-center justify-center shrink-0">
            <Sparkles size={18} />
          </div>
          <div className="min-w-0">
            <h3 className="text-[19px] sm:text-[21px] font-display font-bold text-[#F8FAFC] tracking-[-0.025em] leading-tight">
              AI Learning Companion
            </h3>
            <p className="mt-1 text-[13px] sm:text-[13.5px] font-bold text-[#CBD8D7] leading-snug">
              Visual first-principles guidance synced to every concept.
            </p>
          </div>
        </div>

        <Link
          to="/learn/operating-systems"
          className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] hover:border-[#93C5FD]/40 text-[11px] font-mono font-semibold text-[#93C5FD] transition-all shrink-0"
        >
          <span>Open Lab</span>
          <ArrowUpRight size={13} />
        </Link>
      </div>

      {/* Recessed Product Instrument Canvas */}
      <div className="rounded-2xl bg-[#070B0C]/88 border border-white/[0.075] shadow-[inset_0_2px_12px_rgba(2,6,23,0.45)] overflow-hidden flex-1 flex flex-col justify-between">
        {/* Subtle Toolbar Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-white/[0.02] border-b border-white/[0.06]">
          <div className="flex items-center gap-2">
            <Bot size={14} className="text-[#93C5FD] shrink-0" />
            <span className="text-xs font-mono font-semibold text-[#F8FAFC]">VIDYA AI Tutor</span>
            <span className="px-2 py-0.5 rounded-md bg-[#3B82F6]/10 border border-[#93C5FD]/25 text-[11px] font-mono font-medium text-[#93C5FD]">
              {topic.contextTag}
            </span>
          </div>

          <div
            className="flex items-center gap-1 p-0.5 rounded-full bg-black/30 border border-white/[0.06]"
            role="tablist"
            aria-label="AI Tutor topic"
          >
            {TOPICS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={idx === topicIndex}
                onClick={() => handleSelectTopic(idx)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-medium transition-all cursor-pointer ${
                  idx === topicIndex
                    ? 'bg-[#3B82F6]/18 text-[#93C5FD] border border-[#93C5FD]/30'
                    : 'text-[#839594] hover:text-[#F8FAFC] border border-transparent'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {/* Prompt Bubble */}
          <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
            <div className="text-sm font-semibold text-[#F8FAFC]">
              <span className="font-mono font-bold text-[#93C5FD] mr-2">Q:</span>
              {topic.question}
            </div>
            <button
              type="button"
              onClick={() => handleSelectTopic(topicIndex)}
              className="p-1.5 rounded-lg text-[#839594] hover:text-[#93C5FD] hover:bg-white/[0.06] transition-colors shrink-0 cursor-pointer"
              aria-label="Replay AI explanation"
            >
              <RotateCcw size={14} />
            </button>
          </div>

          {/* Interactive Memory Frame Visualization */}
          <div className="rounded-xl bg-[#0B1214]/90 border border-white/[0.065] p-3.5 sm:p-4 space-y-3.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="inline-flex items-center gap-2 text-[#93C5FD] font-semibold">
                <Cpu size={13} />
                <span>{activePhase === 'thinking' ? 'Mapping memory frames...' : 'Visual Mental Model'}</span>
              </span>
              {activePhase === 'thinking' && !reducedMotion && (
                <div className="flex items-center gap-1" aria-hidden="true">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#93C5FD] animate-bounce [animation-delay:0ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#93C5FD] animate-bounce [animation-delay:120ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#93C5FD] animate-bounce [animation-delay:240ms]" />
                </div>
              )}
            </div>

            <motion.div
              initial={false}
              animate={{ opacity: activePhase === 'thinking' ? 0.35 : 1 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
            >
              {topic.frames.map((frame) => (
                <div
                  key={frame.vpn}
                  className={`p-3 rounded-xl border font-mono transition-colors ${
                    frame.active
                      ? 'bg-[#0D1E20] border-[#3B82F6]/32 shadow-[inset_0_1px_0_rgba(147,197,253,0.12)]'
                      : 'bg-[#080C0D] border-white/[0.06] opacity-55'
                  }`}
                >
                  <div className="text-[11px] font-medium text-[#93C5FD]">{frame.vpn}</div>
                  <div className="my-1.5 h-1.5 rounded-full bg-[#152426] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        frame.active
                          ? 'w-full bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#93C5FD]'
                          : 'w-0'
                      }`}
                    />
                  </div>
                  <div className="text-xs font-semibold text-[#F8FAFC] tabular-nums">{frame.pfn}</div>
                </div>
              ))}
            </motion.div>

            {/* Concise AI Synthesis Line */}
            <p className="text-[13px] sm:text-sm font-medium text-[#E5EEED] leading-relaxed min-h-[42px]">
              {activePhase === 'thinking' ? (
                <span className="text-[#839594] font-mono text-xs">Synthesizing MMU frame mapping...</span>
              ) : (
                <>
                  {displayedAnswer}
                  {activePhase === 'streaming' && !reducedMotion && (
                    <span
                      className="inline-block w-1.5 h-4 ml-1 align-middle bg-[#93C5FD] animate-cursor-blink"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </p>

            {/* Calibrated Knowledge Tags */}
            <div className="flex flex-wrap items-center gap-1.5">
              {topic.chips.map((chip) => (
                <span
                  key={chip}
                  className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono font-medium text-[#C2D1D0]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
