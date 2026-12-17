import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Layers, Sparkles, Terminal } from 'lucide-react';

interface AIExample {
  id: string;
  chipLabel: string;
  topicTag: string;
  question: string;
  answer: string;
  keyTakeaway: string;
  nextActionLabel: string;
  nextActionHref: string;
}

const AI_EXAMPLES: AIExample[] = [
  {
    id: 'cpu-scheduling',
    chipLabel: 'CPU Scheduling',
    topicTag: 'Operating Systems · Unit 02',
    question: 'Why does an operating system use CPU scheduling?',
    answer:
      'CPU scheduling determines which ready process gets CPU time next. Whenever processes wait on slower disk or network I/O, the scheduler keeps the CPU productively busy—improving utilization, enforcing fairness, and lowering interactive response time.',
    keyTakeaway: 'Compare FCFS, SJF, SRTF & Round Robin metrics dynamically.',
    nextActionLabel: 'Try the CPU Scheduling Simulator',
    nextActionHref: '/learn/operating-systems?lesson=os-u02-l09',
  },
  {
    id: 'semaphores',
    chipLabel: 'Synchronization',
    topicTag: 'Operating Systems · Unit 03',
    question: 'How do semaphores eliminate producer-consumer race conditions?',
    answer:
      'By pairing a binary mutex semaphore for buffer access with counting semaphores (empty and full), producers sleep atomically when slots run out instead of losing wakeups or corrupting shared indices.',
    keyTakeaway: 'Step through mutex, empty, and full counters interactively.',
    nextActionLabel: 'Open Producer-Consumer Visualizer',
    nextActionHref: '/learn/operating-systems?lesson=os-u03-l04',
  },
  {
    id: 'paging',
    chipLabel: 'Virtual Memory',
    topicTag: 'Operating Systems · Unit 05',
    question: 'Why does paging eliminate external fragmentation?',
    answer:
      'Paging divides logical memory into fixed-size pages and physical RAM into identical frames. Because any page can occupy any free frame non-contiguously via the Page Table, scattered memory holes never block allocation.',
    keyTakeaway: 'Trace FIFO vs LRU page faults step by step.',
    nextActionLabel: 'Launch Page Replacement Analyzer',
    nextActionHref: '/learn/operating-systems?lesson=os-u05-l09',
  },
];

export default function AITutorShowcase() {
  const [selectedId, setSelectedId] = useState<string>('cpu-scheduling');
  const active = AI_EXAMPLES.find((ex) => ex.id === selectedId) ?? AI_EXAMPLES[0];

  return (
    <section
      id="ai-tutor"
      className="py-24 sm:py-32 relative bg-[#070B14] border-t border-[#1E293B] scroll-mt-28 overflow-x-clip"
    >
      {/* Restrained Teal + Minimal Pink Radial Glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[380px] rounded-full blur-[130px] opacity-16 z-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(32, 201, 183, 0.34) 0%, rgba(244, 114, 182, 0.14) 52%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      {/* Side Edge Vignette on Background Layer */}
      <div className="lp-edge-vignette pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Context (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F172A] border border-[#1E293B] text-[11px] font-mono tracking-[0.14em] uppercase text-[#80E8DA]">
              <Sparkles size={12} className="text-[#F472B6]" />
              <span>AI-POWERED LEARNING</span>
            </div>

            <h2
              className="font-display font-bold text-[#F8FAFC] tracking-[-0.03em] leading-[1.06]"
              style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.15rem)' }}
            >
              Ask technical questions.{' '}
              <span className="text-[#36E0CC]">Turn confusion into practice.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              Instead of stopping at generic definitions, VIDYA is designed to connect every concept directly to the matching diagram and interactive lab inside the syllabus.
            </p>

            {/* Sample Question Selector */}
            <div className="space-y-2 pt-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                Select sample scenario (Demonstration Preview)
              </div>
              <div className="flex flex-wrap gap-2">
                {AI_EXAMPLES.map((ex) => {
                  const isCurrent = ex.id === active.id;
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => setSelectedId(ex.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#111C32] border-[#20C9B7]/60 text-[#F8FAFC]'
                          : 'bg-[#0F172A] border-[#1E293B] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#334155]'
                      }`}
                    >
                      {ex.chipLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Product Interface Preview (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#1E293B] bg-[#020617] shadow-[0_24px_70px_rgba(2,6,23,0.85),inset_0_1px_0_rgba(248,250,252,0.06)] overflow-hidden">
              {/* Interface Titlebar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#1E293B] bg-[#070B14]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#CBD5E1]">
                  <span className="w-2 h-2 rounded-full bg-[#F472B6]" />
                  <span>VIDYA Concept Companion</span>
                  <span className="text-[#334155]">·</span>
                  <span className="text-[#36E0CC]">{active.topicTag}</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#0F172A] border border-[#1E293B] font-mono text-[10px] text-[#64748B]">
                  Demonstration Preview
                </span>
              </div>

              {/* Conversation Body */}
              <div className="p-5 sm:p-6 space-y-5">
                {/* Student Prompt */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-[#111C32] border border-[#334155] flex items-center justify-center font-mono text-[10px] font-bold text-[#80E8DA] shrink-0">
                      YOU
                    </div>
                    <div className="space-y-1">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                        Student Question
                      </div>
                      <p className="font-display font-semibold text-sm sm:text-base text-[#F8FAFC]">
                        {active.question}
                      </p>
                    </div>
                  </div>
                </div>

                {/* VIDYA Structured Explanation */}
                <div className="rounded-xl bg-[#0F172A] border border-[#1E293B] p-4 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#F8FAFC]">
                      <Sparkles size={12} className="text-[#F472B6]" />
                      <span>VIDYA Explanation</span>
                    </div>
                    <span className="font-mono text-[10px] text-[#36E0CC]">Verified Syllabus Mapping</span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                    {active.answer}
                  </p>

                  {/* Suggested Practice Strip */}
                  <div className="pt-3 border-t border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-[11px] text-[#94A3B8]">
                      <Terminal size={13} className="text-[#36E0CC] shrink-0" />
                      <span>
                        <strong className="text-[#F8FAFC]">Next step:</strong> {active.keyTakeaway}
                      </span>
                    </div>

                    <Link
                      to={active.nextActionHref}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#20C9B7] hover:bg-[#36E0CC] text-xs font-semibold text-[#080D0E] transition-colors shrink-0 group"
                    >
                      <Cpu size={12} />
                      <span>{active.nextActionLabel}</span>
                      <ArrowRight
                        size={12}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>

                {/* Footer Attribution Note */}
                <div className="flex items-center justify-between text-[10.5px] font-mono text-[#64748B]">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers size={11} className="text-[#20C9B7]" />
                    <span>Static preview illustrating AI Tutor workflow; live OS simulators work today.</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
