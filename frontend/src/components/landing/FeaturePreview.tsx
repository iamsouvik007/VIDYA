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
}

function StructuredLearningPreview() {
  const lessons = [
    { label: '01. Process Control Block', done: true, active: false },
    { label: '02. SJF & SRTF Scheduling', done: false, active: true },
    { label: '03. Round Robin Quantum', done: false, active: false },
  ];

  return (
    <div className="rounded-xl border border-[#14B8A6]/30 bg-[#050C0C]/92 p-3 space-y-2.5 shadow-[0_14px_30px_rgba(2,6,23,0.65)]">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#1D3834]/80 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-[#5EEAD4] font-semibold truncate">
          <BookOpen size={11} className="shrink-0 text-[#2DD4BF]" />
          <span className="truncate">OS · Unit 02: Scheduling</span>
        </span>
        <span className="text-[#94A3B8] shrink-0">15 / 56</span>
      </div>

      <div className="space-y-1.5">
        {lessons.map((item) => (
          <div
            key={item.label}
            className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[11px] border transition-colors ${
              item.active
                ? 'bg-[#102523] border-[#2DD4BF]/50 text-[#F8FAFC] shadow-[0_0_16px_rgba(45,212,191,0.12)]'
                : 'bg-[#081312] border-transparent text-[#94A3B8]'
            }`}
          >
            <span className="flex items-center gap-2 min-w-0">
              {item.done ? (
                <CheckCircle2 size={12} className="text-[#2DD4BF] shrink-0" />
              ) : (
                <Circle
                  size={12}
                  className={item.active ? 'text-[#5EEAD4] shrink-0' : 'text-[#475569] shrink-0'}
                />
              )}
              <span className="truncate font-medium">{item.label}</span>
            </span>
            {item.active && (
              <span className="px-1.5 py-0.5 rounded bg-[#14B8A6]/20 border border-[#2DD4BF]/35 font-mono text-[9px] text-[#5EEAD4] shrink-0">
                Active
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="pt-0.5 space-y-1">
        <div className="flex items-center justify-between font-mono text-[9.5px] text-[#94A3B8]">
          <span>Unit Progress</span>
          <span className="text-[#5EEAD4] font-semibold">68%</span>
        </div>
        <div className="h-1.5 rounded-full bg-[#0D1B19] border border-[#1D3834]/70 overflow-hidden">
          <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-[#14B8A6] to-[#5EEAD4]" />
        </div>
      </div>
    </div>
  );
}

function CodingPracticePreview() {
  const [lang, setLang] = useState<'ts' | 'sql'>('ts');

  return (
    <div className="rounded-xl border border-[#22D3EE]/26 bg-[#060E14]/95 overflow-hidden font-mono shadow-[0_14px_30px_rgba(2,6,23,0.65)]">
      <div className="flex items-center justify-between px-2.5 py-2 border-b border-[#162C38] bg-[#07131B]">
        <div className="flex items-center gap-1 relative z-20">
          <button
            type="button"
            onClick={() => setLang('ts')}
            className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer ${
              lang === 'ts'
                ? 'bg-[#0F2430] text-[#67E8F9] border border-[#22D3EE]/40'
                : 'text-[#64748B] hover:text-[#CBD5E1] border border-transparent'
            }`}
          >
            lruCache.ts
          </button>
          <button
            type="button"
            onClick={() => setLang('sql')}
            className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer ${
              lang === 'sql'
                ? 'bg-[#0F2430] text-[#67E8F9] border border-[#22D3EE]/40'
                : 'text-[#64748B] hover:text-[#CBD5E1] border border-transparent'
            }`}
          >
            queries.sql
          </button>
        </div>
        <span className="text-[9px] text-[#64748B]">Preview</span>
      </div>

      <div className="px-3 py-2.5 space-y-1 text-[10.5px] leading-[1.55] text-[#CBD5E1]">
        {lang === 'ts' ? (
          <>
            <div className="flex items-baseline gap-2.5 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-2.5">1</span>
              <span>
                <span className="text-[#22D3EE]">function</span>{' '}
                <span className="text-[#F8FAFC]">evictLRU</span>
                <span className="text-[#94A3B8]">(lru: Map) {'{'}</span>
              </span>
            </div>
            <div className="flex items-baseline gap-2.5 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-2.5">2</span>
              <span className="pl-2">
                <span className="text-[#818CF8]">const</span> top = lru.keys().next();
              </span>
            </div>
            <div className="flex items-baseline gap-2.5 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-2.5">3</span>
              <span className="pl-2">
                <span className="text-[#E879F9]">if</span> (!top.done) {'{'}
              </span>
            </div>
            <div className="flex items-baseline gap-2.5 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-2.5">4</span>
              <span className="pl-4">
                <span className="text-[#5EEAD4]">lru.delete(top.value)</span>;
              </span>
            </div>
            <div className="flex items-baseline gap-2.5 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-2.5">5</span>
              <span className="pl-2 text-[#94A3B8]">{'}'}</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-baseline gap-2.5 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-2.5">1</span>
              <span>
                <span className="text-[#22D3EE]">SELECT</span> unit_id,{' '}
                <span className="text-[#5EEAD4]">AVG</span>(score)
              </span>
            </div>
            <div className="flex items-baseline gap-2.5 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-2.5">2</span>
              <span>
                <span className="text-[#22D3EE]">FROM</span> quiz_attempts
              </span>
            </div>
            <div className="flex items-baseline gap-2.5 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-2.5">3</span>
              <span>
                <span className="text-[#818CF8]">WHERE</span> completed = true
              </span>
            </div>
            <div className="flex items-baseline gap-2.5 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-2.5">4</span>
              <span>
                <span className="text-[#E879F9]">GROUP BY</span> unit_id
              </span>
            </div>
            <div className="flex items-baseline gap-2.5 whitespace-nowrap overflow-hidden">
              <span className="text-[#475569] select-none w-2.5">5</span>
              <span className="text-[#64748B]">-- Indexed scan preview</span>
            </div>
          </>
        )}
      </div>

      <div className="flex items-center justify-between px-3 py-1.5 border-t border-[#162C38] bg-[#071117] text-[9.5px]">
        <span className="inline-flex items-center gap-1.5 text-[#5EEAD4]">
          <Terminal size={10} className="text-[#22D3EE]" />
          <span>Sample check: 4 / 4 passed</span>
        </span>
        <span className="text-[#64748B] uppercase">TS · SQL</span>
      </div>
    </div>
  );
}

function AITutorPreview() {
  return (
    <div
      className="rounded-xl border border-[#8B5CF6]/30 p-3 space-y-2.5 shadow-[0_14px_32px_rgba(2,6,23,0.7)]"
      style={{
        background:
          'linear-gradient(145deg, rgba(28, 25, 66, 0.85) 0%, rgba(15, 16, 40, 0.94) 55%, rgba(10, 11, 24, 0.96) 100%)',
      }}
    >
      <div className="flex items-center justify-between font-mono text-[9.5px]">
        <span className="inline-flex items-center gap-1.5 text-[#C4B5FD]">
          <Sparkles size={11} className="text-[#E879F9]" />
          <span>VIDYA AI Tutor</span>
        </span>
        <span className="text-[#94A3B8]">Preview</span>
      </div>

      <div className="flex justify-end">
        <div className="rounded-lg rounded-br-sm bg-[#27245A]/90 border border-[#6366F1]/45 px-2.5 py-1.5 text-[11px] text-[#F8FAFC] max-w-[92%] leading-snug">
          Why does thrashing drop CPU usage?
        </div>
      </div>

      <div className="rounded-lg bg-[#080A18]/90 border border-[#8B5CF6]/30 p-2.5 space-y-2">
        <p className="text-[11px] text-[#CBD5E1] leading-[1.45]">
          Active working sets exceed RAM frames, forcing constant{' '}
          <span className="px-1 py-0.5 rounded bg-[#E879F9]/15 text-[#F0ABFC] font-medium">
            page swapping
          </span>{' '}
          instead of CPU execution.
        </p>

        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#1E2242] font-mono text-[9.5px]">
          <span className="text-[#A5B4FC] truncate">Lesson: OS Unit 05 · Working Set</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#E879F9] shrink-0" />
        </div>
      </div>
    </div>
  );
}

function InterviewStudioPreview() {
  const waveBars = [34, 58, 86, 48, 92, 68, 100, 62, 84, 50, 76, 42, 66, 38];

  return (
    <div className="rounded-xl border border-[#818CF8]/26 bg-[#070B18]/94 p-3 space-y-2.5 shadow-[0_14px_30px_rgba(2,6,23,0.65)]">
      <div className="flex items-center justify-between font-mono text-[9.5px]">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#141E3B] border border-[#60A5FA]/35 text-[#93C5FD]">
          <Mic size={10} className="text-[#60A5FA]" />
          <span>Systems · Concurrency</span>
        </span>
        <span className="text-[#64748B]">Preview</span>
      </div>

      <p className="text-[11.5px] font-medium text-[#F8FAFC] leading-snug">
        &ldquo;How do monitors prevent lost wakeups vs. raw semaphores?&rdquo;
      </p>

      <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-[#0C1326] border border-[#60A5FA]/22">
        <div className="w-6 h-6 rounded-md bg-[#1D2D57] border border-[#60A5FA]/40 flex items-center justify-center shrink-0">
          <Mic size={12} className="text-[#93C5FD]" />
        </div>

        <div className="flex-1 flex items-center justify-between gap-[3px] h-6" aria-hidden="true">
          {waveBars.map((pct, idx) => (
            <span
              key={idx}
              className="flex-1 rounded-full bg-gradient-to-t from-[#3B82F6] via-[#60A5FA] to-[#A5B4FC] transition-transform duration-300 group-hover:scale-y-110"
              style={{ height: `${pct}%`, opacity: idx % 2 === 0 ? 0.92 : 0.68 }}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 font-mono text-[9.5px]">
        <div className="px-2 py-1 rounded-md bg-[#0C1326] border border-[#1E293B] text-[#94A3B8] flex items-center justify-between">
          <span>Clarity</span>
          <span className="text-[#93C5FD]">Rubric</span>
        </div>
        <div className="px-2 py-1 rounded-md bg-[#0C1326] border border-[#1E293B] text-[#94A3B8] flex items-center justify-between">
          <span>Pacing</span>
          <span className="text-[#A5B4FC]">Preview</span>
        </div>
      </div>
    </div>
  );
}

function RoadmapBuilderPreview() {
  return (
    <div className="rounded-xl border border-[#2DD4BF]/24 bg-[#071016]/94 p-3 space-y-2 shadow-[0_14px_30px_rgba(2,6,23,0.65)]">
      <div className="flex items-center justify-between font-mono text-[9.5px]">
        <span className="inline-flex items-center gap-1.5 text-[#5EEAD4]">
          <GitBranch size={11} className="text-[#2DD4BF]" />
          <span>Skill Dependency Graph</span>
        </span>
        <span className="text-[#64748B]">Preview</span>
      </div>

      <svg viewBox="0 0 264 106" className="w-full h-[106px]" aria-hidden="true">
        <defs>
          <marker
            id="rm-arrow-teal"
            viewBox="0 0 6 6"
            refX="5"
            refY="3"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M 0 0 L 6 3 L 0 6 z" fill="#2DD4BF" />
          </marker>
          <marker
            id="rm-arrow-indigo"
            viewBox="0 0 6 6"
            refX="5"
            refY="3"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M 0 0 L 6 3 L 0 6 z" fill="#818CF8" />
          </marker>
        </defs>

        {/* Bezier Prerequisite Connectors */}
        <path
          d="M 66 53 C 88 53, 88 26, 108 26"
          fill="none"
          stroke="#2DD4BF"
          strokeWidth="1.6"
          markerEnd="url(#rm-arrow-teal)"
        />
        <path
          d="M 66 53 C 88 53, 88 80, 108 80"
          fill="none"
          stroke="#6366F1"
          strokeWidth="1.7"
          markerEnd="url(#rm-arrow-indigo)"
        />
        <path
          d="M 176 26 C 192 26, 192 53, 204 53"
          fill="none"
          stroke="#334155"
          strokeWidth="1.4"
          strokeDasharray="3 3"
        />
        <path
          d="M 176 80 C 192 80, 192 53, 204 53"
          fill="none"
          stroke="#6366F1"
          strokeOpacity="0.65"
          strokeWidth="1.4"
          strokeDasharray="3 3"
        />

        {/* Completed Node */}
        <rect x="6" y="38" width="60" height="30" rx="7" fill="#0D1F1E" stroke="#2DD4BF" strokeWidth="1.3" />
        <text x="36" y="56" textAnchor="middle" fill="#5EEAD4" fontSize="9.5" fontFamily="monospace">
          OS Core
        </text>

        {/* Completed Branch Node */}
        <rect x="110" y="11" width="66" height="30" rx="7" fill="#0D1F1E" stroke="#14B8A6" strokeWidth="1.2" />
        <text x="143" y="29" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="monospace">
          IPC Sync
        </text>

        {/* Active Milestone Node */}
        <rect
          x="110"
          y="65"
          width="66"
          height="30"
          rx="7"
          fill="#161C3D"
          stroke="#818CF8"
          strokeWidth="1.6"
        />
        <circle cx="169" cy="72" r="3" fill="#2DD4BF" />
        <text x="143" y="83" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="monospace" fontWeight="600">
          Paging VM
        </text>

        {/* Upcoming Node */}
        <rect
          x="206"
          y="38"
          width="54"
          height="30"
          rx="7"
          fill="#0B131C"
          stroke="#475569"
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
        <text x="233" y="56" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
          File I/O
        </text>
      </svg>

      <div className="flex items-center justify-between font-mono text-[9.5px] text-[#94A3B8]">
        <span>Active Milestone</span>
        <span className="text-[#A5B4FC]">Virtual Memory →</span>
      </div>
    </div>
  );
}

function ResumeBuilderPreview() {
  return (
    <div className="rounded-xl border border-[#8B5CF6]/25 bg-[#0A0C16]/90 p-2.5 shadow-[0_14px_30px_rgba(2,6,23,0.7)]">
      {/* Crisp warm-neutral miniature resume document contrasting cleanly with the dark card */}
      <div className="rounded-lg bg-[#F8FAFC] text-[#0F172A] p-3 space-y-2 border border-white/80 shadow-md">
        <div className="flex items-start justify-between gap-2 pb-1.5 border-b border-[#E2E8F0]">
          <div>
            <div className="font-display font-bold text-[12px] tracking-tight text-[#0F172A]">
              A. SHARMA
            </div>
            <div className="text-[9.5px] font-medium text-[#475569]">
              B.Tech Computer Science · Systems
            </div>
          </div>
          <span className="px-1.5 py-0.5 rounded bg-[#EDE9FE] text-[#6D28D9] font-mono text-[8.5px] font-semibold shrink-0">
            Preview
          </span>
        </div>

        <div className="space-y-0.5">
          <div className="font-mono text-[8.5px] font-bold uppercase tracking-wider text-[#6D28D9]">
            Education
          </div>
          <div className="text-[10px] font-medium text-[#1E293B] truncate">
            MAKAUT CSE — OS, DBMS &amp; Algorithms
          </div>
        </div>

        <div className="space-y-0.5">
          <div className="font-mono text-[8.5px] font-bold uppercase tracking-wider text-[#6D28D9]">
            Experience &amp; Projects
          </div>
          <div className="text-[10px] text-[#334155] truncate">
            Custom POSIX Shell · CPU Scheduler Sim
          </div>
        </div>

        <div className="space-y-1">
          <div className="font-mono text-[8.5px] font-bold uppercase tracking-wider text-[#6D28D9]">
            Skills
          </div>
          <div className="flex flex-wrap gap-1">
            {['C / POSIX', 'OS', 'SQL', 'TypeScript'].map((skill) => (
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
    <div className="rounded-xl border border-[#E879F9]/26 bg-[#0A0B18]/94 p-3 space-y-2 shadow-[0_14px_30px_rgba(2,6,23,0.65)]">
      <div className="flex items-center justify-between gap-2 font-mono text-[9.5px]">
        <span className="inline-flex items-center gap-1.5 text-[#F0ABFC]">
          <GraduationCap size={11} className="text-[#E879F9]" />
          <span>Unit 05 · Q 3/5</span>
        </span>
        <div className="flex items-center gap-1" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((step) => (
            <span
              key={step}
              className={`h-1 w-2.5 rounded-full ${
                step < 3 ? 'bg-[#E879F9]' : 'bg-[#1E293B]'
              }`}
            />
          ))}
        </div>
      </div>

      <p className="text-[11px] font-medium text-[#F8FAFC] leading-snug">
        Which page replacement policy exhibits Belady&apos;s Anomaly?
      </p>

      <div className="space-y-1 relative z-20">
        {options.map((opt, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-1 text-[10.5px] text-left border transition-colors cursor-pointer ${
                isSelected
                  ? opt.correct
                    ? 'bg-[#102523] border-[#2DD4BF]/55 text-[#F8FAFC]'
                    : 'bg-[#26142C] border-[#E879F9]/55 text-[#F8FAFC]'
                  : 'bg-[#070914] border-[#1E293B] text-[#94A3B8] hover:border-[#334155]'
              }`}
            >
              <span className="truncate">
                <span className="font-mono text-[9.5px] opacity-70 mr-1.5">{opt.key}.</span>
                {opt.label}
              </span>
              {isSelected &&
                (opt.correct ? (
                  <Check size={11} className="text-[#5EEAD4] shrink-0" />
                ) : (
                  <XCircle size={11} className="text-[#E879F9] shrink-0" />
                ))}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] pt-0.5">
        <span className={picked.correct ? 'text-[#5EEAD4]' : 'text-[#F0ABFC]'}>
          {picked.correct ? 'Correct · Explanation ready' : 'Hint: Try FIFO order'}
        </span>
        <span className="text-[#64748B]">Interactive</span>
      </div>
    </div>
  );
}

function ProjectsPreview() {
  const tasks = [
    { label: 'fork() + execvp() runner', done: true },
    { label: 'Pipe chains & I/O redirect', done: true },
    { label: 'SIGINT / SIGCHLD signals', done: false },
  ];

  return (
    <div className="rounded-xl border border-[#14B8A6]/26 bg-[#061012]/94 p-3 space-y-2.5 shadow-[0_14px_30px_rgba(2,6,23,0.65)]">
      <div className="flex items-center justify-between gap-2 font-mono text-[9.5px]">
        <span className="inline-flex items-center gap-1.5 text-[#5EEAD4] font-semibold truncate">
          <FileCode2 size={11} className="text-[#14B8A6] shrink-0" />
          <span className="truncate">Custom UNIX Shell</span>
        </span>
        <span className="px-1.5 py-0.5 rounded bg-[#102523] border border-[#1D3834] text-[#CBD5E1] shrink-0">
          2 / 4
        </span>
      </div>

      <div className="h-1.5 rounded-full bg-[#0D1B19] border border-[#1D3834]/70 overflow-hidden">
        <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#22D3EE]" />
      </div>

      <div className="space-y-1">
        {tasks.map((task) => (
          <div
            key={task.label}
            className="flex items-center gap-2 rounded-md bg-[#081517] border border-[#1D3834]/75 px-2.5 py-1 text-[10.5px]"
          >
            {task.done ? (
              <CheckCircle2 size={11} className="text-[#2DD4BF] shrink-0" />
            ) : (
              <Circle size={11} className="text-[#22D3EE]/70 shrink-0" />
            )}
            <span className={task.done ? 'truncate text-[#CBD5E1]' : 'truncate text-[#64748B]'}>
              {task.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2 font-mono text-[9px]">
        <div className="flex items-center gap-1 text-[#94A3B8]">
          {['C', 'POSIX', 'Linux'].map((tag) => (
            <span
              key={tag}
              className="px-1.5 py-0.5 rounded bg-[#0D1B19] border border-[#1D3834]"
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

export default function FeaturePreview({ featureId }: FeaturePreviewProps) {
  switch (featureId) {
    case 'structured-learning':
      return <StructuredLearningPreview />;
    case 'coding-practice':
      return <CodingPracticePreview />;
    case 'ai-tutor':
      return <AITutorPreview />;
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
