import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Circle,
  Cpu,
  FileCode2,
  FileText,
  FolderOpen,
  GitBranch,
  GraduationCap,
  Mic,
  Sparkles,
  Terminal,
  XCircle,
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

interface FeatureCardPreviewProps {
  type: FeaturePreviewType;
  wide?: boolean;
  previewBorderClass?: string;
}

export default function FeatureCardPreview({
  type,
  wide = false,
  previewBorderClass = 'border-[#1E293B]',
}: FeatureCardPreviewProps) {
  const reducedMotion = useReducedMotion();
  const [codeLang, setCodeLang] = useState<'ts' | 'sql'>('ts');
  const [selectedQuizOption, setSelectedQuizOption] = useState<number>(1);

  if (type === 'structured-learning') {
    return (
      <div
        className={`rounded-t-xl border-t border-x ${previewBorderClass} bg-[#020617]/95 p-3.5 sm:p-4 text-[11px]`}
      >
        <div className={wide ? 'grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch' : 'space-y-2.5'}>
          {/* Compact Left OS Curriculum Tree */}
          <div className={wide ? 'sm:col-span-6 space-y-2' : 'space-y-1.5'}>
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 font-mono text-[10px]">
              <span className="inline-flex items-center gap-1.5 text-[#36E0CC] font-semibold">
                <FolderOpen size={11} />
                CS-301 · Unit 02
              </span>
              <span className="text-[#64748B]">15 / 56 Done</span>
            </div>

            <div className="space-y-1.5 pl-1 border-l border-[#1E293B]">
              {[
                { label: '01. Process Control Block (PCB)', done: true },
                { label: '02. Context Switching Anatomy', done: true },
                { label: '03. SJF & SRTF Scheduling', active: true },
                { label: '04. Round Robin Time Quantum', done: false },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center justify-between rounded-md px-2.5 py-1.5 border transition-colors ${
                    item.active
                      ? 'bg-[#111C32] border-[#20C9B7]/50 text-[#F8FAFC]'
                      : 'bg-[#070B14] border-transparent text-[#94A3B8]'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    {item.done ? (
                      <CheckCircle2 size={11} className="text-[#36E0CC] shrink-0" />
                    ) : (
                      <Circle
                        size={11}
                        className={item.active ? 'text-[#80E8DA] shrink-0' : 'text-[#475569] shrink-0'}
                      />
                    )}
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.active && (
                    <span className="font-mono text-[9px] text-[#80E8DA] shrink-0">Active</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Inline Diagram + Gantt Preview */}
          <div className="sm:col-span-6 rounded-lg bg-[#070B14] border border-[#1E293B] p-3 flex flex-col justify-between gap-2.5">
            <div className="space-y-2">
              <div className="flex items-center justify-between font-mono text-[9.5px]">
                <span className="text-[#94A3B8] uppercase">Inline Concept Visual</span>
                <span className="text-[#36E0CC]">Diagram + Sim</span>
              </div>

              <div className="rounded-md bg-[#0F172A]/85 border border-[#1E293B] p-2.5 space-y-2">
                <div className="text-[11px] font-medium text-[#F8FAFC]">
                  Ready Queue → Dispatch Gantt
                </div>
                <div className="grid grid-cols-4 gap-1 font-mono text-[8.5px] text-center">
                  <span className="py-1 rounded bg-[#0D9488]/25 border border-[#20C9B7]/35 text-[#80E8DA]">
                    P1 (4ms)
                  </span>
                  <span className="py-1 rounded bg-[#20C9B7]/30 border border-[#36E0CC]/45 text-[#F8FAFC]">
                    P2 (2ms)
                  </span>
                  <span className="py-1 rounded bg-[#0F766E]/30 border border-[#20C9B7]/35 text-[#80E8DA]">
                    P3 (3ms)
                  </span>
                  <span className="py-1 rounded bg-[#111C32] border border-[#334155] text-[#CBD5E1]">
                    Idle
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-mono text-[9.5px] text-[#64748B]">
                <span>Unit 02 Progress</span>
                <span className="text-[#80E8DA]">68%</span>
              </div>
              <div className="h-1 rounded-full bg-[#0F172A] overflow-hidden">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#0D9488] to-[#36E0CC]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'ai-tutor') {
    return (
      <div
        className={`rounded-t-xl border-t border-x ${previewBorderClass} bg-[#020617]/95 p-3.5 sm:p-4 space-y-3 text-[11px]`}
      >
        <div className="flex items-center justify-between gap-2 font-mono text-[9.5px]">
          <span className="inline-flex items-center gap-1.5 text-[#818CF8]">
            <Sparkles size={11} className="text-[#F472B6]" />
            <span>AI CONCEPT MENTOR · PREVIEW</span>
          </span>
          <span className="text-[#64748B]">OS Unit 05 · Virtual Memory</span>
        </div>

        <div className="flex justify-end">
          <div className="rounded-lg bg-[#111C32] border border-[#818CF8]/30 px-3 py-1.5 text-[#F8FAFC] max-w-[90%]">
            Why does thrashing cause CPU utilization to drop sharply?
          </div>
        </div>

        <div className="rounded-lg bg-[#070B14] border border-[#1E293B] p-3 space-y-2">
          <div className="flex items-center justify-between text-[9.5px] font-mono">
            <span className="inline-flex items-center gap-1.5 text-[#F472B6]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F472B6]" />
              VIDYA Explanation
            </span>
            <span className="text-[#818CF8]">Context: Lesson 08</span>
          </div>
          <p className="text-[11px] text-[#CBD5E1] leading-relaxed">
            When working sets exceed physical frames, processes spend nearly every quantum swapping{' '}
            <span className="text-[#5EEAD4]">pages to disk</span>, leaving the ready queue starved.
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1 font-mono text-[9px] text-[#64748B]">
            <span className="px-2 py-0.5 rounded bg-[#0F172A] border border-[#1E293B] text-[#5EEAD4]">
              Working Set Window
            </span>
            <span className="px-2 py-0.5 rounded bg-[#0F172A] border border-[#1E293B]">
              Planned Concept Aid
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'coding-practice') {
    return (
      <div
        className={`rounded-t-xl border-t border-x ${previewBorderClass} bg-[#020617]/95 overflow-hidden text-[10.5px] font-mono`}
      >
        <div className="flex items-center justify-between px-3 py-2 border-b border-[#1E293B] bg-[#070B14]">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCodeLang('ts')}
              className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer ${
                codeLang === 'ts'
                  ? 'bg-[#111C32] text-[#7DD3FC] border border-[#38BDF8]/40'
                  : 'text-[#64748B] hover:text-[#CBD5E1]'
              }`}
            >
              lruCache.ts
            </button>
            <button
              type="button"
              onClick={() => setCodeLang('sql')}
              className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer ${
                codeLang === 'sql'
                  ? 'bg-[#111C32] text-[#7DD3FC] border border-[#38BDF8]/40'
                  : 'text-[#64748B] hover:text-[#CBD5E1]'
              }`}
            >
              queries.sql
            </button>
          </div>
          <span className="text-[9px] text-[#64748B]">Preview</span>
        </div>

        <div className="p-3 space-y-1 text-[10.5px] leading-relaxed text-[#CBD5E1]">
          {codeLang === 'ts' ? (
            <>
              <div>
                <span className="text-[#64748B] mr-2.5">1</span>
                <span className="text-[#38BDF8]">function</span>{' '}
                <span className="text-[#F8FAFC]">evictLRU</span>
                <span className="text-[#94A3B8]">(frames: Map) {'{'}</span>
              </div>
              <div>
                <span className="text-[#64748B] mr-2.5">2</span>
                <span className="pl-3 text-[#818CF8]">const</span> oldest = frames.keys().next().value;
              </div>
              <div>
                <span className="text-[#64748B] mr-2.5">3</span>
                <span className="pl-3 text-[#F472B6]">return</span>{' '}
                <span className="text-[#7DD3FC]">frames.delete(oldest)</span>;
              </div>
              <div>
                <span className="text-[#64748B] mr-2.5">4</span>
                <span className="text-[#94A3B8]">{'}'}</span>
              </div>
            </>
          ) : (
            <>
              <div>
                <span className="text-[#64748B] mr-2.5">1</span>
                <span className="text-[#38BDF8]">SELECT</span>{' '}
                <span className="text-[#F8FAFC]">unit_id, AVG(score)</span>
              </div>
              <div>
                <span className="text-[#64748B] mr-2.5">2</span>
                <span className="text-[#38BDF8]">FROM</span>{' '}
                <span className="text-[#7DD3FC]">quiz_attempts</span>
              </div>
              <div>
                <span className="text-[#64748B] mr-2.5">3</span>
                <span className="text-[#F472B6]">GROUP BY</span>{' '}
                <span className="text-[#94A3B8]">unit_id;</span>
              </div>
              <div>
                <span className="text-[#64748B] mr-2.5">4</span>
                <span className="text-[#64748B]">-- Indexed Scan Output</span>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center justify-between px-3 py-1.5 border-t border-[#1E293B] bg-[#080D1A] text-[9.5px]">
          <span className="flex items-center gap-1.5 text-[#7DD3FC]">
            <Terminal size={10} />
            <span>Sample tests: 4 / 4 assertions passed</span>
          </span>
          <span className="text-[#64748B]">TS / SQL</span>
        </div>
      </div>
    );
  }

  if (type === 'interview-studio') {
    const heights = [38, 65, 92, 54, 84, 96, 48, 72, 60, 88, 42, 70];
    return (
      <div
        className={`rounded-t-xl border-t border-x ${previewBorderClass} bg-[#020617]/95 p-3.5 space-y-2.5 text-[11px]`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#111C32] border border-[#818CF8]/30 font-mono text-[9.5px] text-[#C7D2FE]">
            <Mic size={10} className="text-[#818CF8]" />
            Systems &amp; Concurrency
          </span>
          <span className="font-mono text-[9.5px] text-[#64748B]">Planned Preview</span>
        </div>

        <div className="font-medium text-[#F8FAFC] leading-snug">
          &ldquo;How do monitors prevent lost wakeups compared to raw semaphores?&rdquo;
        </div>

        <div className="flex items-end justify-between gap-1 h-8 px-2.5 py-1.5 rounded-lg bg-[#070B14] border border-[#1E293B]">
          {heights.map((h, idx) => (
            <span
              key={idx}
              className={`w-1.5 rounded-full bg-gradient-to-t from-[#20C9B7] to-[#A5B4FC] ${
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
          <div className="px-2 py-1 rounded bg-[#070B14] border border-[#1E293B] text-[#94A3B8]">
            Clarity: <span className="text-[#5EEAD4]">Rubric</span>
          </div>
          <div className="px-2 py-1 rounded bg-[#070B14] border border-[#1E293B] text-[#94A3B8]">
            Feedback: <span className="text-[#C7D2FE]">Planned</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'roadmap-builder') {
    return (
      <div
        className={`rounded-t-xl border-t border-x ${previewBorderClass} bg-[#020617]/95 p-3.5 space-y-2.5 text-[10.5px]`}
      >
        <div className="flex items-center justify-between font-mono text-[9.5px]">
          <span className="flex items-center gap-1.5 text-[#67E8F9]">
            <GitBranch size={11} />
            Skill Dependency Graph
          </span>
          <span className="text-[#64748B]">Preview</span>
        </div>

        <svg viewBox="0 0 280 94" className="w-full h-24" aria-hidden="true">
          <line x1="56" y1="47" x2="112" y2="27" stroke="#334155" strokeWidth="1.5" />
          <line x1="56" y1="47" x2="112" y2="67" stroke="#22D3EE" strokeWidth="1.6" />
          <line x1="170" y1="67" x2="218" y2="47" stroke="#20C9B7" strokeWidth="1.6" />
          <line x1="170" y1="27" x2="218" y2="47" stroke="#334155" strokeWidth="1.5" />

          <rect x="6" y="33" width="52" height="28" rx="6" fill="#0F172A" stroke="#334155" />
          <text x="32" y="50" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="monospace">
            OS Core
          </text>

          <rect x="110" y="13" width="62" height="28" rx="6" fill="#0F172A" stroke="#334155" />
          <text x="141" y="30" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
            IPC Sync
          </text>

          <rect
            x="110"
            y="53"
            width="62"
            height="28"
            rx="6"
            fill="#111C32"
            stroke="#22D3EE"
            strokeWidth="1.5"
          />
          <text x="141" y="70" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="monospace">
            Paging VM
          </text>

          <rect x="216" y="33" width="58" height="28" rx="6" fill="#0F172A" stroke="#20C9B7" />
          <text x="245" y="50" textAnchor="middle" fill="#80E8DA" fontSize="9.5" fontFamily="monospace">
            Disk I/O
          </text>
        </svg>

        <div className="flex items-center justify-between font-mono text-[9.5px] text-[#94A3B8]">
          <span>Next Unlocked Milestone:</span>
          <span className="text-[#67E8F9]">Virtual Memory</span>
        </div>
      </div>
    );
  }

  if (type === 'resume-builder') {
    return (
      <div
        className={`rounded-t-xl border-t border-x ${previewBorderClass} bg-[#020617]/95 p-3.5 space-y-2.5 text-[10.5px]`}
      >
        <div className="flex items-center justify-between border-b border-[#1E293B] pb-2">
          <div className="flex items-center gap-2">
            <FileText size={13} className="text-[#C4B5FD] shrink-0" />
            <div>
              <div className="font-display font-bold text-xs text-[#F8FAFC]">
                R. ROY · B.TECH CSE
              </div>
              <div className="font-mono text-[9.5px] text-[#64748B]">Systems Engineering</div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#A78BFA]/10 border border-[#A78BFA]/30 font-mono text-[9px] text-[#C4B5FD]">
            Sample Layout
          </span>
        </div>

        <div className="space-y-1">
          <div className="font-mono text-[9px] uppercase tracking-wider text-[#A78BFA]">
            Education &amp; Coursework
          </div>
          <div className="rounded bg-[#070B14] border border-[#1E293B] px-2.5 py-1.5 text-[#CBD5E1]">
            MAKAUT CSE — Operating Systems, DBMS, Algorithms
          </div>
        </div>

        <div className="space-y-1">
          <div className="font-mono text-[9px] uppercase tracking-wider text-[#A78BFA]">
            Skills Summary
          </div>
          <div className="flex flex-wrap gap-1">
            {['C / POSIX', 'Process Sync', 'SQL', 'React / TS'].map((skill) => (
              <span
                key={skill}
                className="px-1.5 py-0.5 rounded bg-[#0F172A] border border-[#1E293B] font-mono text-[9px] text-[#CBD5E1]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'assessments') {
    const options = [
      { label: 'Shortest Job First', correct: false },
      { label: 'FIFO Replacement', correct: true },
      { label: 'Round Robin Quantum', correct: false },
    ];

    return (
      <div
        className={`rounded-t-xl border-t border-x ${previewBorderClass} bg-[#020617]/95 p-3.5 space-y-2.5 text-[11px]`}
      >
        <div className="flex items-center justify-between font-mono text-[9.5px]">
          <span className="inline-flex items-center gap-1.5 text-[#F9A8D4]">
            <GraduationCap size={11} className="text-[#F472B6]" />
            Unit 05 Quiz · Q 3/5
          </span>
          <span className="text-[#64748B]">Interactive Check</span>
        </div>

        <div className="font-medium text-[#F8FAFC] leading-snug">
          Which page replacement policy exhibits Belady&apos;s Anomaly?
        </div>

        <div className="space-y-1.5">
          {options.map((opt, idx) => {
            const isPicked = selectedQuizOption === idx;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => setSelectedQuizOption(idx)}
                className={`w-full flex items-center justify-between rounded-md px-2.5 py-1.5 text-left border transition-colors cursor-pointer ${
                  isPicked
                    ? opt.correct
                      ? 'bg-[#111C32] border-[#20C9B7]/55 text-[#F8FAFC]'
                      : 'bg-[#1F1221] border-[#F472B6]/55 text-[#F8FAFC]'
                    : 'bg-[#070B14] border-[#1E293B] text-[#94A3B8] hover:border-[#334155]'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isPicked &&
                  (opt.correct ? (
                    <Check size={11} className="text-[#36E0CC] shrink-0" />
                  ) : (
                    <XCircle size={11} className="text-[#F472B6] shrink-0" />
                  ))}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Projects card preview
  return (
    <div
      className={`rounded-t-xl border-t border-x ${previewBorderClass} bg-[#020617]/95 p-3.5 space-y-2.5 text-[11px]`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#80E8DA]">
          <FileCode2 size={11} className="text-[#20C9B7]" />
          <span>Custom UNIX Shell Build</span>
        </div>
        <span className="px-2 py-0.5 rounded bg-[#111C32] border border-[#20C9B7]/30 font-mono text-[9px] text-[#CBD5E1]">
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
            className="flex items-center gap-2 rounded bg-[#070B14] border border-[#1E293B] px-2.5 py-1.5 text-[#CBD5E1]"
          >
            {item.done ? (
              <CheckCircle2 size={11} className="text-[#36E0CC] shrink-0" />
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
