import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Circle,
  Cpu,
  FileCode2,
  GitBranch,
  GraduationCap,
  Mic,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export type FeaturePreviewType =
  | 'structured-learning'
  | 'coding-practice'
  | 'ai-tutor'
  | 'interview-studio'
  | 'resume-builder'
  | 'roadmap-builder'
  | 'assessments'
  | 'projects';

export default function FeatureCardPreview({ type }: { type: FeaturePreviewType }) {
  const reducedMotion = useReducedMotion();
  const [codeLang, setCodeLang] = useState<'c' | 'sql'>('c');
  const [selectedQuizOption, setSelectedQuizOption] = useState<number>(1);

  if (type === 'structured-learning') {
    return (
      <div className="rounded-xl bg-[#020617]/90 border border-[#1E293B] p-3.5 space-y-2.5 text-[11px]">
        <div className="flex items-center justify-between border-b border-[#1E293B] pb-2">
          <div className="font-mono text-[10px] text-[#93C5FD] font-semibold">
            CS-301 · OPERATING SYSTEMS
          </div>
          <span className="font-mono text-[10px] text-[#64748B]">6 Units · 56 Lessons</span>
        </div>

        <div className="space-y-1.5">
          {[
            { label: '01. Process Control Block', done: true },
            { label: '02. Context Switching Flow', done: true },
            { label: '03. SJF & SRTF Scheduling', active: true },
          ].map((item) => (
            <div
              key={item.label}
              className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 border ${
                item.active
                  ? 'bg-[#111C32] border-[#3B82F6]/45 text-[#F8FAFC]'
                  : 'bg-[#080D1A] border-[#1E293B] text-[#94A3B8]'
              }`}
            >
              <span className="flex items-center gap-2 truncate">
                {item.done ? (
                  <CheckCircle2 size={12} className="text-[#60A5FA] shrink-0" />
                ) : (
                  <Circle size={12} className="text-[#3B82F6] shrink-0" />
                )}
                <span className="truncate">{item.label}</span>
              </span>
              {item.active && (
                <span className="text-[9px] font-mono text-[#93C5FD] shrink-0">Active</span>
              )}
            </div>
          ))}
        </div>

        <div className="pt-1 space-y-1">
          <div className="flex justify-between font-mono text-[9.5px] text-[#64748B]">
            <span>Unit 02 Progress</span>
            <span className="text-[#93C5FD]">68%</span>
          </div>
          <div className="h-1.5 rounded-full bg-[#0F172A] overflow-hidden">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA]" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'coding-practice') {
    return (
      <div className="rounded-xl bg-[#020617]/95 border border-[#1E293B] overflow-hidden text-[10.5px] font-mono">
        <div className="flex items-center justify-between px-3 py-2 border-b border-[#1E293B] bg-[#070B14]">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCodeLang('c')}
              className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer ${
                codeLang === 'c'
                  ? 'bg-[#111C32] text-[#93C5FD] border border-[#3B82F6]/40'
                  : 'text-[#64748B] hover:text-[#CBD5E1]'
              }`}
            >
              scheduler.c
            </button>
            <button
              type="button"
              onClick={() => setCodeLang('sql')}
              className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer ${
                codeLang === 'sql'
                  ? 'bg-[#111C32] text-[#93C5FD] border border-[#3B82F6]/40'
                  : 'text-[#64748B] hover:text-[#CBD5E1]'
              }`}
            >
              query.sql
            </button>
          </div>
          <span className="text-[9px] text-[#64748B]">Preview</span>
        </div>

        <div className="p-3 space-y-1 text-[10.5px] leading-relaxed text-[#CBD5E1]">
          {codeLang === 'c' ? (
            <>
              <div>
                <span className="text-[#64748B] mr-2.5">1</span>
                <span className="text-[#60A5FA]">int</span>{' '}
                <span className="text-[#F8FAFC]">turnaround</span>
                <span className="text-[#94A3B8]">(ct, at) {'{'}</span>
              </div>
              <div>
                <span className="text-[#64748B] mr-2.5">2</span>
                <span className="pl-3 text-[#F472B6]">return</span>{' '}
                <span className="text-[#93C5FD]">ct - at</span>;
              </div>
              <div>
                <span className="text-[#64748B] mr-2.5">3</span>
                <span className="text-[#94A3B8]">{'}'}</span>
              </div>
            </>
          ) : (
            <>
              <div>
                <span className="text-[#64748B] mr-2.5">1</span>
                <span className="text-[#60A5FA]">SELECT</span>{' '}
                <span className="text-[#F8FAFC]">topic, score</span>
              </div>
              <div>
                <span className="text-[#64748B] mr-2.5">2</span>
                <span className="text-[#60A5FA]">FROM</span>{' '}
                <span className="text-[#93C5FD]">assessments</span>
              </div>
              <div>
                <span className="text-[#64748B] mr-2.5">3</span>
                <span className="text-[#F472B6]">ORDER BY</span>{' '}
                <span className="text-[#94A3B8]">score DESC;</span>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center justify-between px-3 py-1.5 border-t border-[#1E293B] bg-[#080D1A] text-[9.5px]">
          <span className="flex items-center gap-1.5 text-[#93C5FD]">
            <Terminal size={10} />
            <span>AST checks queued · Sandbox lab</span>
          </span>
          <span className="text-[#64748B]">C / SQL</span>
        </div>
      </div>
    );
  }

  if (type === 'ai-tutor') {
    return (
      <div className="rounded-xl bg-[#020617]/90 border border-[#1E293B] p-3.5 space-y-2.5 text-[11px]">
        <div className="flex justify-end">
          <div className="rounded-lg rounded-br-xs bg-[#111C32] border border-[#334155] px-2.5 py-1.5 text-[#F8FAFC] max-w-[88%]">
            Why does thrashing collapse CPU utilization?
          </div>
        </div>

        <div className="rounded-lg bg-[#080D1A] border border-[#1E293B] p-2.5 space-y-1.5">
          <div className="flex items-center justify-between text-[9.5px] font-mono">
            <span className="inline-flex items-center gap-1 text-[#F472B6] font-semibold">
              <Sparkles size={10} />
              VIDYA AI Concept Aid
            </span>
            <span className="text-[#64748B]">Unit 05 · VM</span>
          </div>
          <p className="text-[11px] text-[#CBD5E1] leading-relaxed">
            Processes spend more time swapping <code className="text-[#93C5FD]">pages</code> to disk than executing instructions, leaving the CPU idle waiting on disk I/O.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-[9.5px] font-mono text-[#60A5FA]">
          <span className="px-2 py-0.5 rounded bg-[#111C32] border border-[#1E293B]">
            Working Set Window Δ
          </span>
          <span className="px-2 py-0.5 rounded bg-[#111C32] border border-[#1E293B]">
            Page Fault Frequency
          </span>
        </div>
      </div>
    );
  }

  if (type === 'interview-studio') {
    const heights = [38, 65, 92, 54, 84, 96, 48, 72, 60, 88, 42, 70];
    return (
      <div className="rounded-xl bg-[#020617]/90 border border-[#1E293B] p-3.5 space-y-3 text-[11px]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#111C32] border border-[#334155] font-mono text-[9.5px] text-[#93C5FD]">
            <Mic size={10} className="text-[#F472B6]" />
            Concurrency · OS
          </span>
          <span className="font-mono text-[9.5px] text-[#64748B]">Mock Preview</span>
        </div>

        <div className="font-medium text-[#F8FAFC] leading-snug">
          &ldquo;How do monitors avoid lost wakeups compared to sleep &amp; wakeup?&rdquo;
        </div>

        {/* Audio Waveform Bars */}
        <div className="flex items-end justify-between gap-1 h-9 px-2 py-1.5 rounded-lg bg-[#080D1A] border border-[#1E293B]">
          {heights.map((h, idx) => (
            <span
              key={idx}
              className={`w-1.5 rounded-full bg-gradient-to-t from-[#2563EB] to-[#93C5FD] ${
                reducedMotion ? '' : 'lp-wave-bar'
              }`}
              style={{
                height: `${h}%`,
                animationDelay: `${idx * 0.09}s`,
              }}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 font-mono text-[9.5px]">
          <div className="px-2 py-1 rounded bg-[#080D1A] border border-[#1E293B] text-[#94A3B8]">
            Clarity: <span className="text-[#60A5FA]">Sample</span>
          </div>
          <div className="px-2 py-1 rounded bg-[#080D1A] border border-[#1E293B] text-[#94A3B8]">
            Depth: <span className="text-[#93C5FD]">Rubric</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'resume-builder') {
    return (
      <div className="rounded-xl bg-[#020617]/90 border border-[#1E293B] p-3.5 space-y-2.5 text-[10.5px]">
        <div className="flex items-center justify-between border-b border-[#1E293B] pb-2">
          <div>
            <div className="font-display font-bold text-xs text-[#F8FAFC]">
              A. SHARMA · B.TECH CSE
            </div>
            <div className="font-mono text-[9.5px] text-[#64748B]">Systems &amp; Backend Track</div>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#111C32] border border-[#3B82F6]/35 font-mono text-[9px] text-[#93C5FD]">
            ATS Export
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="font-mono text-[9px] uppercase tracking-wider text-[#60A5FA]">
            Education &amp; Core Coursework
          </div>
          <div className="rounded-lg bg-[#080D1A] border border-[#1E293B] px-2.5 py-1.5 text-[#CBD5E1]">
            MAKAUT B.Tech CSE — Operating Systems, DBMS, Algorithms
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="font-mono text-[9px] uppercase tracking-wider text-[#60A5FA]">
            Skills &amp; Project Impact
          </div>
          <div className="flex flex-wrap gap-1">
            {['C / POSIX', 'SQL Indexing', 'React / TS', 'Linux'].map((skill) => (
              <span
                key={skill}
                className="px-1.5 py-0.5 rounded bg-[#111C32] border border-[#1E293B] font-mono text-[9px] text-[#94A3B8]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'roadmap-builder') {
    return (
      <div className="rounded-xl bg-[#020617]/90 border border-[#1E293B] p-3.5 space-y-2.5 text-[10.5px]">
        <div className="flex items-center justify-between font-mono text-[9.5px]">
          <span className="flex items-center gap-1 text-[#93C5FD]">
            <GitBranch size={11} />
            Dependency Path
          </span>
          <span className="text-[#64748B]">Systems Graph</span>
        </div>

        <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
          <line x1="56" y1="48" x2="114" y2="28" stroke="#334155" strokeWidth="1.5" />
          <line x1="56" y1="48" x2="114" y2="68" stroke="#3B82F6" strokeWidth="1.6" />
          <line x1="168" y1="68" x2="218" y2="48" stroke="#3B82F6" strokeWidth="1.6" />
          <line x1="168" y1="28" x2="218" y2="48" stroke="#334155" strokeWidth="1.5" />

          <rect x="8" y="34" width="54" height="28" rx="7" fill="#0F172A" stroke="#334155" />
          <text x="35" y="51" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="monospace">
            OS Core
          </text>

          <rect x="112" y="14" width="60" height="28" rx="7" fill="#0F172A" stroke="#334155" />
          <text x="142" y="31" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
            IPC Sync
          </text>

          <rect
            x="112"
            y="54"
            width="60"
            height="28"
            rx="7"
            fill="#111C32"
            stroke="#60A5FA"
            strokeWidth="1.6"
          />
          <text x="142" y="71" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="monospace">
            Memory VM
          </text>

          <rect x="216" y="34" width="56" height="28" rx="7" fill="#0F172A" stroke="#3B82F6" />
          <text x="244" y="51" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontFamily="monospace">
            Storage
          </text>
        </svg>

        <div className="flex items-center justify-between font-mono text-[9.5px] text-[#94A3B8]">
          <span>Current Milestone:</span>
          <span className="text-[#60A5FA]">Paging &amp; Replacement</span>
        </div>
      </div>
    );
  }

  if (type === 'assessments') {
    const options = ['Shortest Job First', 'FIFO Replacement', 'Round Robin'];
    return (
      <div className="rounded-xl bg-[#020617]/90 border border-[#1E293B] p-3.5 space-y-2.5 text-[11px]">
        <div className="flex items-center justify-between font-mono text-[9.5px]">
          <span className="inline-flex items-center gap-1 text-[#93C5FD]">
            <GraduationCap size={11} />
            Lesson Quiz · Q 3/5
          </span>
          <span className="text-[#64748B]">Immediate Feedback</span>
        </div>

        <div className="font-medium text-[#F8FAFC] leading-snug">
          Which page replacement policy can suffer Belady&apos;s Anomaly?
        </div>

        <div className="space-y-1.5">
          {options.map((opt, idx) => {
            const isPicked = selectedQuizOption === idx;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedQuizOption(idx)}
                className={`w-full flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left border transition-colors cursor-pointer ${
                  isPicked
                    ? 'bg-[#111C32] border-[#3B82F6]/60 text-[#F8FAFC]'
                    : 'bg-[#080D1A] border-[#1E293B] text-[#94A3B8] hover:border-[#334155]'
                }`}
              >
                <span className="truncate">{opt}</span>
                {isPicked && <Check size={11} className="text-[#60A5FA] shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Projects card preview
  return (
    <div className="rounded-xl bg-[#020617]/90 border border-[#1E293B] p-3.5 space-y-2.5 text-[11px]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#93C5FD]">
          <FileCode2 size={11} />
          <span>Custom UNIX Shell</span>
        </div>
        <span className="px-2 py-0.5 rounded bg-[#111C32] border border-[#334155] font-mono text-[9px] text-[#CBD5E1]">
          Milestone 2 / 4
        </span>
      </div>

      <div className="space-y-1.5">
        {[
          { task: 'fork() + execvp() command runner', done: true },
          { task: 'Pipe chains & I/O redirection', done: true },
          { task: 'SIGINT / SIGCHLD signal handling', done: false },
        ].map((item) => (
          <div
            key={item.task}
            className="flex items-center gap-2 rounded-lg bg-[#080D1A] border border-[#1E293B] px-2.5 py-1.5 text-[#CBD5E1]"
          >
            {item.done ? (
              <CheckCircle2 size={11} className="text-[#60A5FA] shrink-0" />
            ) : (
              <Cpu size={11} className="text-[#64748B] shrink-0" />
            )}
            <span className={item.done ? 'truncate' : 'truncate text-[#64748B]'}>{item.task}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 font-mono text-[9px] text-[#94A3B8]">
        <span className="px-1.5 py-0.5 rounded bg-[#0F172A] border border-[#1E293B]">C</span>
        <span className="px-1.5 py-0.5 rounded bg-[#0F172A] border border-[#1E293B]">POSIX</span>
        <span className="px-1.5 py-0.5 rounded bg-[#0F172A] border border-[#1E293B]">Linux</span>
      </div>
    </div>
  );
}
