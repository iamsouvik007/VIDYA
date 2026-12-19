import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  FileCode2,
  GitBranch,
  GraduationCap,
  Mic,
  Sparkles,
  Terminal,
  XCircle,
} from 'lucide-react';
import type { FeatureId } from './featureBoardData';

interface FeaturePreviewProps {
  featureId: FeatureId;
  wide?: boolean;
}

function StructuredLearningPreview({ wide }: { wide?: boolean }) {
  const lessons = [
    { label: '01. Process Control Block (PCB)', done: true, active: false },
    { label: '02. Context Switching Anatomy', done: true, active: false },
    { label: '03. SJF & SRTF Scheduling', done: false, active: true },
    { label: '04. Round Robin Time Quantum', done: false, active: false },
  ];

  return (
    <div className="rounded-xl border border-[#60A5FA]/30 bg-[#080B14]/92 p-3.5 sm:p-4 shadow-[0_16px_34px_rgba(2,6,23,0.68)]">
      <div className={wide ? 'grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch' : 'space-y-3'}>
        {/* Left: Operating Systems Curriculum List */}
        <div className={wide ? 'lg:col-span-6 space-y-2' : 'space-y-2'}>
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#273449]/85 font-mono text-[10.5px]">
            <span className="inline-flex items-center gap-1.5 text-[#60A5FA] font-semibold truncate">
              <BookOpen size={12} className="shrink-0" />
              <span className="truncate">Operating Systems · Unit 02</span>
            </span>
            <span className="text-[#94A3B8] shrink-0">15 / 56</span>
          </div>

          <div className="space-y-1.5">
            {lessons.map((item) => (
              <div
                key={item.label}
                className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[11.5px] border transition-colors ${
                  item.active
                    ? 'bg-[#172033] border-[#60A5FA]/55 text-[#F8FAFC] shadow-[0_0_18px_rgba(59,130,246,0.14)]'
                    : 'bg-[#0F172A]/85 border-transparent text-[#94A3B8]'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  {item.done ? (
                    <CheckCircle2 size={12} className="text-[#60A5FA] shrink-0" />
                  ) : (
                    <Circle
                      size={12}
                      className={item.active ? 'text-[#93C5FD] shrink-0' : 'text-[#475569] shrink-0'}
                    />
                  )}
                  <span className="truncate font-medium">{item.label}</span>
                </span>
                {item.active && (
                  <span className="px-1.5 py-0.5 rounded bg-[#60A5FA]/18 border border-[#60A5FA]/40 font-mono text-[9.5px] text-[#93C5FD] shrink-0">
                    Active
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Inline Gantt Diagram + Progress */}
        <div
          className={`${
            wide ? 'lg:col-span-6' : ''
          } rounded-lg bg-[#0F172A] border border-[#273449] p-3 flex flex-col justify-between gap-3`}
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="text-[#94A3B8] uppercase tracking-wider">CS-301 · Lesson 11</span>
              <span className="text-[#60A5FA] font-semibold">Diagram + Book Mode</span>
            </div>

            <div className="rounded-lg bg-[#111827] border border-[#273449] p-2.5 space-y-2">
              <div className="text-[11.5px] font-medium text-[#F8FAFC]">
                Ready Queue → Dispatch Gantt
              </div>
              <div className="grid grid-cols-4 gap-1.5 font-mono text-[9.5px] text-center">
                <span className="py-1.5 rounded bg-[#2563EB]/25 border border-[#60A5FA]/35 text-[#93C5FD]">
                  P1 4ms
                </span>
                <span className="py-1.5 rounded bg-[#60A5FA]/30 border border-[#93C5FD]/50 text-[#F8FAFC]">
                  P2 2ms
                </span>
                <span className="py-1.5 rounded bg-[#2563EB]/30 border border-[#60A5FA]/35 text-[#93C5FD]">
                  P3 3ms
                </span>
                <span className="py-1.5 rounded bg-[#0F172A] border border-[#334155] text-[#CBD5E1]">
                  Idle
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#94A3B8]">
              <span>Unit 02 Progress</span>
              <span className="text-[#60A5FA] font-semibold">68%</span>
            </div>
            <div className="h-1.5 rounded-full bg-[#111827] border border-[#273449]/80 overflow-hidden">
              <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-[#2563EB] to-[#93C5FD]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AITutorPreview({ wide }: { wide?: boolean }) {
  return (
    <div
      className="rounded-xl border border-[#A78BFA]/30 p-3.5 sm:p-4 space-y-3 shadow-[0_16px_34px_rgba(2,6,23,0.7)]"
      style={{
        background:
          'linear-gradient(145deg, rgba(24, 24, 58, 0.85) 0%, rgba(14, 17, 38, 0.94) 55%, rgba(9, 13, 24, 0.96) 100%)',
      }}
    >
      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-[#A78BFA] font-semibold">
          <Sparkles size={12} className="text-[#E879F9]" />
          <span>VIDYA AI CONCEPT MENTOR</span>
        </span>
        <span className="text-[#94A3B8]">OS Unit 05 · Virtual Memory · Preview</span>
      </div>

      <div className="flex justify-end">
        <div
          className={`rounded-xl rounded-br-sm bg-[#232154]/90 border border-[#A78BFA]/45 px-3.5 py-2 text-[12px] text-[#F8FAFC] leading-snug ${
            wide ? 'max-w-[78%]' : 'max-w-[92%]'
          }`}
        >
          Why does thrashing cause CPU utilization to drop sharply?
        </div>
      </div>

      <div className="rounded-xl bg-[#090D1C]/90 border border-[#A78BFA]/28 p-3.5 space-y-2.5">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-[#C4B5FD]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E879F9]" />
            <span>VIDYA Explanation</span>
          </span>
          <span className="text-[#A78BFA]">Context: Lesson 08</span>
        </div>

        <p className="text-[12px] text-[#CBD5E1] leading-relaxed">
          When active working sets exceed physical frames, processes spend nearly every quantum swapping{' '}
          <span className="px-1.5 py-0.5 rounded bg-[#E879F9]/15 border border-[#E879F9]/30 text-[#F5D0FE] font-medium">
            pages to disk
          </span>
          , leaving the ready queue starved of runnable threads.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#1E2242] font-mono text-[10px]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2 py-0.5 rounded bg-[#151836] border border-[#A78BFA]/30 text-[#C4B5FD]">
              Working Set Window
            </span>
            <span className="px-2 py-0.5 rounded bg-[#0F172A] border border-[#1E293B] text-[#94A3B8]">
              Suggested: Unit 05 Lesson 08
            </span>
          </div>
          <span className="text-[#94A3B8]">Preview</span>
        </div>
      </div>
    </div>
  );
}

function CodingPracticePreview() {
  const [lang, setLang] = useState<'ts' | 'sql'>('ts');

  return (
    <div className="rounded-xl border border-[#38BDF8]/28 bg-[#060E15]/95 overflow-hidden font-mono shadow-[0_16px_32px_rgba(2,6,23,0.68)]">
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#162C3C] bg-[#07131D]">
        <div className="flex items-center gap-1.5 relative z-20">
          <button
            type="button"
            onClick={() => setLang('ts')}
            className={`px-2.5 py-0.5 rounded text-[10.5px] transition-colors cursor-pointer ${
              lang === 'ts'
                ? 'bg-[#0F2636] text-[#38BDF8] border border-[#38BDF8]/45'
                : 'text-[#64748B] hover:text-[#CBD5E1] border border-transparent'
            }`}
          >
            lruCache.ts
          </button>
          <button
            type="button"
            onClick={() => setLang('sql')}
            className={`px-2.5 py-0.5 rounded text-[10.5px] transition-colors cursor-pointer ${
              lang === 'sql'
                ? 'bg-[#0F2636] text-[#38BDF8] border border-[#38BDF8]/45'
                : 'text-[#64748B] hover:text-[#CBD5E1] border border-transparent'
            }`}
          >
            queries.sql
          </button>
        </div>
        <span className="text-[9.5px] text-[#64748B]">Preview</span>
      </div>

      <div className="px-3.5 py-3 space-y-1.5 text-[11.5px] leading-[1.5] text-[#CBD5E1]">
        {lang === 'ts' ? (
          <>
            <div className="flex items-baseline gap-3 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-3">1</span>
              <span>
                <span className="text-[#38BDF8]">function</span>{' '}
                <span className="text-[#F8FAFC]">evictLRU</span>
                <span className="text-[#94A3B8]">(lru: Map) {'{'}</span>
              </span>
            </div>
            <div className="flex items-baseline gap-3 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-3">2</span>
              <span className="pl-2">
                <span className="text-[#818CF8]">const</span> top = lru.keys().next();
              </span>
            </div>
            <div className="flex items-baseline gap-3 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-3">3</span>
              <span className="pl-2">
                <span className="text-[#E879F9]">if</span> (!top.done){' '}
                <span className="text-[#38BDF8]">lru.delete(top.value)</span>;
              </span>
            </div>
            <div className="flex items-baseline gap-3 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-3">4</span>
              <span className="pl-2">
                <span className="text-[#E879F9]">return</span> lru.size;
              </span>
            </div>
            <div className="flex items-baseline gap-3 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-3">5</span>
              <span className="text-[#94A3B8]">{'}'}</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-baseline gap-3 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-3">1</span>
              <span>
                <span className="text-[#38BDF8]">SELECT</span> unit_id,{' '}
                <span className="text-[#93C5FD]">AVG</span>(score)
              </span>
            </div>
            <div className="flex items-baseline gap-3 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-3">2</span>
              <span>
                <span className="text-[#38BDF8]">FROM</span> quiz_attempts
              </span>
            </div>
            <div className="flex items-baseline gap-3 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-3">3</span>
              <span>
                <span className="text-[#818CF8]">WHERE</span> completed = true
              </span>
            </div>
            <div className="flex items-baseline gap-3 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-3">4</span>
              <span>
                <span className="text-[#E879F9]">GROUP BY</span> unit_id
              </span>
            </div>
            <div className="flex items-baseline gap-3 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-3">5</span>
              <span className="text-[#64748B]">-- Indexed scan preview</span>
            </div>
          </>
        )}
      </div>

      <div className="flex items-center justify-between px-3.5 py-2 border-t border-[#162C3C] bg-[#071118] text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
          <Terminal size={11} />
          <span>Sample check: 4 / 4 passed</span>
        </span>
        <span className="text-[#64748B] uppercase">TS · SQL</span>
      </div>
    </div>
  );
}

const SPECTRUM_BARS = [
  { base: 24, variant: 'a', delay: '0.00s', peak: false },
  { base: 38, variant: 'b', delay: '0.14s', peak: false },
  { base: 56, variant: 'c', delay: '0.28s', peak: false },
  { base: 42, variant: 'a', delay: '0.42s', peak: false },
  { base: 74, variant: 'b', delay: '0.56s', peak: true },
  { base: 52, variant: 'c', delay: '0.70s', peak: false },
  { base: 86, variant: 'a', delay: '0.84s', peak: true },
  { base: 64, variant: 'b', delay: '0.98s', peak: false },
  { base: 94, variant: 'c', delay: '1.12s', peak: true },
  { base: 100, variant: 'a', delay: '1.26s', peak: true },
  { base: 78, variant: 'b', delay: '1.40s', peak: true },
  { base: 92, variant: 'c', delay: '1.54s', peak: true },
  { base: 60, variant: 'a', delay: '1.68s', peak: false },
  { base: 82, variant: 'b', delay: '1.82s', peak: true },
  { base: 48, variant: 'c', delay: '1.96s', peak: false },
  { base: 68, variant: 'a', delay: '2.10s', peak: false },
  { base: 36, variant: 'b', delay: '2.24s', peak: false },
  { base: 50, variant: 'c', delay: '2.38s', peak: false },
  { base: 28, variant: 'a', delay: '2.52s', peak: false },
  { base: 20, variant: 'b', delay: '2.66s', peak: false },
] as const;

function InterviewStudioPreview() {
  return (
    <div className="rounded-xl border border-[#818CF8]/26 bg-[#060D1D]/95 p-3.5 space-y-3 shadow-[0_16px_32px_rgba(2,6,23,0.68)]">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#111936] border border-[#818CF8]/35 text-[#C7D2FE]">
          <Mic size={11} className="text-[#818CF8]" />
          <span>Systems · Concurrency</span>
        </span>
        <span className="text-[#64748B]">Preview</span>
      </div>

      <p className="text-[12px] font-medium text-[#F8FAFC] leading-snug">
        &ldquo;How do monitors prevent lost wakeups compared to raw semaphores?&rdquo;
      </p>

      {/* Deep-Blue Elevated Voice Spectrum Container */}
      <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#07132A] border border-[#38BDF8]/28 shadow-[inset_0_1px_0_rgba(125,211,252,0.08)]">
        <div
          className="w-7 h-7 rounded-lg bg-[#0D2144] border border-[#38BDF8]/45 flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <Mic size={13} className="text-[#38BDF8]" />
        </div>

        <div
          className="flex-1 flex items-center justify-between gap-[4px] h-10"
          aria-label="Illustrative voice spectrum animation"
        >
          {SPECTRUM_BARS.map((bar, idx) => (
            <span
              key={idx}
              className={`lp-voice-bar lp-voice-bar-${bar.variant} flex-1 rounded-full`}
              style={{
                height: `${bar.base}%`,
                animationDelay: bar.delay,
                background: bar.peak
                  ? 'linear-gradient(180deg, #E0F2FE 0%, #38BDF8 40%, #818CF8 100%)'
                  : 'linear-gradient(180deg, #7DD3FC 0%, #38BDF8 55%, #6366F1 100%)',
                boxShadow: bar.peak ? '0 0 10px rgba(56, 189, 248, 0.45)' : undefined,
              }}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="px-2.5 py-1.5 rounded-lg bg-[#0A1630] border border-[#1E2E52] text-[#94A3B8] flex items-center justify-between">
          <span>Clarity</span>
          <span className="text-[#38BDF8]">Rubric</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-lg bg-[#0A1630] border border-[#1E2E52] text-[#94A3B8] flex items-center justify-between">
          <span>Rubric</span>
          <span className="text-[#A5B4FC]">Guide</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-lg bg-[#0A1630] border border-[#1E2E52] text-[#94A3B8] flex items-center justify-between">
          <span>Pacing</span>
          <span className="text-[#818CF8]">Preview</span>
        </div>
      </div>
    </div>
  );
}

function RoadmapBuilderPreview() {
  return (
    <div className="rounded-xl border border-[#22D3EE]/26 bg-[#071117]/95 p-3.5 space-y-2.5 shadow-[0_16px_32px_rgba(2,6,23,0.68)]">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-[#22D3EE] font-semibold">
          <GitBranch size={12} />
          <span>Skill Dependency Graph</span>
        </span>
        <span className="text-[#64748B]">Preview</span>
      </div>

      <svg viewBox="0 0 280 120" className="w-full h-[120px]" aria-hidden="true">
        <defs>
          <marker
            id="rm-arrow-cyan"
            viewBox="0 0 6 6"
            refX="5"
            refY="3"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M 0 0 L 6 3 L 0 6 z" fill="#22D3EE" />
          </marker>
          <marker
            id="rm-arrow-teal"
            viewBox="0 0 6 6"
            refX="5"
            refY="3"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M 0 0 L 6 3 L 0 6 z" fill="#60A5FA" />
          </marker>
        </defs>

        <path
          d="M 70 60 C 94 60, 96 28, 116 28"
          fill="none"
          stroke="#60A5FA"
          strokeWidth="1.7"
          markerEnd="url(#rm-arrow-teal)"
        />
        <path
          d="M 70 60 C 94 60, 96 92, 116 92"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="1.8"
          markerEnd="url(#rm-arrow-cyan)"
        />
        <path
          d="M 190 28 C 206 28, 206 60, 218 60"
          fill="none"
          stroke="#334155"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <path
          d="M 190 92 C 206 92, 206 60, 218 60"
          fill="none"
          stroke="#22D3EE"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />

        {/* Completed Node */}
        <rect x="6" y="44" width="64" height="32" rx="8" fill="#172033" stroke="#60A5FA" strokeWidth="1.4" />
        <circle cx="62" cy="52" r="2.8" fill="#60A5FA" />
        <text x="36" y="64" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="monospace">
          OS Core
        </text>

        {/* Completed Prereq Branch */}
        <rect x="118" y="12" width="72" height="32" rx="8" fill="#172033" stroke="#2563EB" strokeWidth="1.3" />
        <circle cx="182" cy="20" r="2.8" fill="#60A5FA" />
        <text x="152" y="32" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="monospace">
          IPC Sync
        </text>

        {/* Current Active Stage */}
        <rect x="118" y="76" width="72" height="32" rx="8" fill="#0E2532" stroke="#22D3EE" strokeWidth="1.8" />
        <circle cx="182" cy="84" r="3" fill="#22D3EE" />
        <text x="152" y="96" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="monospace" fontWeight="600">
          Paging VM
        </text>

        {/* Upcoming Milestone */}
        <rect
          x="220"
          y="44"
          width="54"
          height="32"
          rx="8"
          fill="#0B131C"
          stroke="#475569"
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
        <text x="247" y="64" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
          File I/O
        </text>
      </svg>

      <div className="flex items-center justify-between font-mono text-[10px] text-[#94A3B8]">
        <span>Current Stage: Paging VM</span>
        <span className="text-[#22D3EE]">Next: File I/O →</span>
      </div>
    </div>
  );
}

function ResumeBuilderPreview() {
  return (
    <div className="rounded-xl border border-[#C4B5FD]/26 bg-[#0B0D18]/92 p-3 shadow-[0_16px_32px_rgba(2,6,23,0.72)]">
      <div className="rounded-lg bg-[#F8FAFC] text-[#0F172A] p-3.5 space-y-2 border border-white/85 shadow-md">
        <div className="flex items-start justify-between gap-2 pb-1.5 border-b border-[#E2E8F0]">
          <div>
            <div className="font-display font-bold text-[12.5px] tracking-tight text-[#0F172A]">
              A. SHARMA
            </div>
            <div className="text-[9.5px] font-medium text-[#475569]">
              B.Tech Computer Science · Systems Track
            </div>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#EDE9FE] text-[#6D28D9] font-mono text-[8.5px] font-semibold shrink-0">
            Draft Preview
          </span>
        </div>

        <div className="grid grid-cols-1 gap-1.5">
          <div>
            <div className="font-mono text-[8.5px] font-bold uppercase tracking-wider text-[#2563EB]">
              Education
            </div>
            <div className="text-[10px] font-medium text-[#1E293B] truncate">
              MAKAUT CSE — Operating Systems, DBMS &amp; Algorithms
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="min-w-0">
              <div className="font-mono text-[8.5px] font-bold uppercase tracking-wider text-[#2563EB]">
                Experience
              </div>
              <div className="text-[9.5px] text-[#334155] truncate">
                Systems Lab Intern
              </div>
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[8.5px] font-bold uppercase tracking-wider text-[#2563EB]">
                Projects
              </div>
              <div className="text-[9.5px] text-[#334155] truncate">
                Custom POSIX Shell
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <div className="font-mono text-[8.5px] font-bold uppercase tracking-wider text-[#2563EB]">
            Technical Skills
          </div>
          <div className="flex flex-wrap gap-1">
            {['C / POSIX', 'OS Internals', 'SQL', 'TypeScript'].map((skill) => (
              <span
                key={skill}
                className="px-1.5 py-0.5 rounded bg-[#F1F5F9] border border-[#CBD5E1] font-mono text-[8.5px] font-medium text-[#334155]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AssessmentsPreview() {
  const [selectedIdx, setSelectedIdx] = useState<number>(1);

  const options = [
    { key: 'A', label: 'Shortest Job First', correct: false },
    { key: 'B', label: 'FIFO Replacement', correct: true },
    { key: 'C', label: 'Round Robin Quantum', correct: false },
  ];

  const picked = options[selectedIdx];

  return (
    <div className="rounded-xl border border-[#EC4899]/28 bg-[#0C0B18]/95 p-3.5 space-y-2.5 shadow-[0_16px_32px_rgba(2,6,23,0.68)]">
      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-[#F472B6] font-semibold">
          <GraduationCap size={12} />
          <span>Unit 05 Quiz · Q 3/5</span>
        </span>
        <div className="flex items-center gap-1" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((step) => (
            <span
              key={step}
              className={`h-1 w-3 rounded-full ${
                step < 3 ? 'bg-[#EC4899]' : 'bg-[#1E293B]'
              }`}
            />
          ))}
        </div>
      </div>

      <p className="text-[12px] font-medium text-[#F8FAFC] leading-snug">
        Which page replacement policy exhibits Belady&apos;s Anomaly?
      </p>

      <div className="space-y-1.5 relative z-20">
        {options.map((opt, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`w-full flex items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-[11.5px] text-left border transition-colors cursor-pointer ${
                isSelected
                  ? opt.correct
                    ? 'bg-[#241226] border-[#EC4899]/55 text-[#F8FAFC]'
                    : 'bg-[#2C1324] border-[#EC4899]/55 text-[#F8FAFC]'
                  : 'bg-[#080B14] border-[#1E293B] text-[#94A3B8] hover:border-[#334155]'
              }`}
            >
              <span className="truncate">
                <span className="font-mono text-[10px] opacity-75 mr-1.5">{opt.key}.</span>
                {opt.label}
              </span>
              {isSelected &&
                (opt.correct ? (
                  <Check size={12} className="text-[#34D399] shrink-0" />
                ) : (
                  <XCircle size={12} className="text-[#F472B6] shrink-0" />
                ))}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between font-mono text-[9.5px] pt-0.5">
        <span className={picked.correct ? 'text-[#34D399]' : 'text-[#F472B6]'}>
          {picked.correct ? 'Correct · Explanation ready' : 'Hint: Try FIFO order'}
        </span>
        <span className="text-[#64748B]">Interactive</span>
      </div>
    </div>
  );
}

function ProjectsPreview() {
  const tasks = [
    { label: 'fork() + execvp() command runner', done: true },
    { label: 'Pipe chains & I/O redirection', done: true },
    { label: 'SIGINT / SIGCHLD signal handling', done: false },
  ];

  return (
    <div className="rounded-xl border border-[#34D399]/28 bg-[#0B1120]/95 p-3.5 space-y-3 shadow-[0_16px_32px_rgba(2,6,23,0.68)]">
      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-[#34D399] font-semibold truncate">
          <FileCode2 size={12} className="shrink-0" />
          <span className="truncate">Custom UNIX Shell Build</span>
        </span>
        <span className="px-2 py-0.5 rounded bg-[#0F2420] border border-[#273449] text-[#CBD5E1] shrink-0">
          Milestone 2 / 4
        </span>
      </div>

      <div className="h-1.5 rounded-full bg-[#111827] border border-[#273449]/80 overflow-hidden">
        <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#22C55E] via-[#22D3EE] to-[#34D399]" />
      </div>

      <div className="space-y-1.5">
        {tasks.map((task) => (
          <div
            key={task.label}
            className="flex items-center gap-2 rounded-lg bg-[#0F172A] border border-[#273449]/80 px-2.5 py-1.5 text-[11.5px]"
          >
            {task.done ? (
              <CheckCircle2 size={12} className="text-[#34D399] shrink-0" />
            ) : (
              <Circle size={12} className="text-[#22D3EE]/70 shrink-0" />
            )}
            <span className={task.done ? 'truncate text-[#CBD5E1]' : 'truncate text-[#64748B]'}>
              {task.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2 font-mono text-[9.5px]">
        <div className="flex items-center gap-1.5 text-[#94A3B8]">
          {['C', 'POSIX', 'Linux'].map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded bg-[#111827] border border-[#273449]"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="text-[#64748B]">Preview</span>
      </div>
    </div>
  );
}

export default function FeaturePreview({ featureId, wide }: FeaturePreviewProps) {
  switch (featureId) {
    case 'structured-learning':
      return <StructuredLearningPreview wide={wide} />;
    case 'ai-tutor':
      return <AITutorPreview wide={wide} />;
    case 'coding-practice':
      return <CodingPracticePreview />;
    case 'interview-studio':
      return <InterviewStudioPreview />;
    case 'roadmap-builder':
      return <RoadmapBuilderPreview />;
    case 'resume-builder':
      return <ResumeBuilderPreview />;
    case 'assessments':
      return <AssessmentsPreview />;
    case 'projects':
      return <ProjectsPreview />;
  }
}
