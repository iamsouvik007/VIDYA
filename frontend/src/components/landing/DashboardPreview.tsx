import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  FileText,
  Flame,
  FolderKanban,
  GitBranch,
  LayoutDashboard,
  Lock,
  Mic,
  Sparkles,
  Target,
  TrendingUp,
  User,
} from 'lucide-react';
import VidyaLogo from '../ui/VidyaLogo';

type PreviewView = 'overview' | 'subjects';

const SIDEBAR_MODULES: Array<{
  id: string;
  label: string;
  icon: typeof BookOpen;
  unlocked: boolean;
}> = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard, unlocked: true },
  { id: 'learn', label: 'Learn', icon: BookOpen, unlocked: true },
  { id: 'practice', label: 'Practice', icon: Code2, unlocked: false },
  { id: 'interview', label: 'Interview', icon: Mic, unlocked: false },
  { id: 'ai-tutor', label: 'AI Tutor', icon: Sparkles, unlocked: false },
  { id: 'resume', label: 'Resume Builder', icon: FileText, unlocked: false },
  { id: 'roadmap', label: 'Roadmap Builder', icon: GitBranch, unlocked: false },
  { id: 'tests', label: 'Tests', icon: Target, unlocked: false },
  { id: 'projects', label: 'Projects', icon: FolderKanban, unlocked: false },
];

const HEATMAP_MATRIX = [
  [0, 1, 2, 1, 3, 2, 0],
  [1, 2, 0, 2, 3, 4, 2],
  [0, 2, 3, 2, 1, 2, 1],
  [2, 3, 2, 4, 3, 1, 2],
  [1, 1, 3, 2, 4, 3, 2],
  [0, 2, 2, 3, 4, 2, 3],
  [2, 3, 1, 2, 3, 4, 3],
  [1, 2, 4, 3, 2, 3, 4],
];

const HEAT_CELL_COLOR = [
  'bg-[#080D1A] border-[#1E293B]',
  'bg-[#0E3A35] border-[#0D9488]/60',
  'bg-[#0D9488]/80 border-[#20C9B7]/65',
  'bg-[#20C9B7] border-[#36E0CC]/80',
  'bg-[#36E0CC] border-[#80E8DA]',
];

export default function DashboardPreview() {
  const [activeView, setActiveView] = useState<PreviewView>('overview');

  return (
    <div className="relative rounded-t-2xl border-t border-x border-[#1E293B] bg-[#020617] shadow-[inset_0_1px_0_rgba(248,250,252,0.06)] overflow-hidden">
      {/* Subtle Top Rim Highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#36E0CC]/45 to-transparent z-20"
        aria-hidden="true"
      />

      {/* 1. VIDYA Student App Top Chrome Bar */}
      <div className="flex items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-[#1E293B] bg-[#070B14]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-1.5 mr-1 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#334155]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#334155]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#334155]" />
          </div>

          <VidyaLogo size={18} showWordmark={true} wordmarkHeight={12} variant="teal" />
          <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[9px] font-mono tracking-wider uppercase text-[#5EEAD4] bg-[#20C9B7]/12 border border-[#20C9B7]/35">
            STUDENT APP
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#0F172A] border border-[#1E293B] text-[10px] font-mono text-[#94A3B8]">
            Sample Preview
          </span>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0F172A] border border-[#1E293B] text-[10.5px] font-mono text-[#CBD5E1]">
            <User size={11} className="text-[#36E0CC]" />
            <span>Student</span>
          </div>
        </div>
      </div>

      {/* 2. Authentic Sidebar + Main Workspace Split */}
      <div className="grid grid-cols-1 md:grid-cols-[204px_1fr] bg-[#070B14]">
        {/* Left Sidebar matching real StudentLayout modules */}
        <aside className="border-b md:border-b-0 md:border-r border-[#1E293B] bg-[#080D1A] p-3 flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible">
          {SIDEBAR_MODULES.map((item) => {
            const Icon = item.icon;
            const isOverviewActive = activeView === 'overview' && item.id === 'overview';
            const isLearnActive = activeView === 'subjects' && item.id === 'learn';
            const isCurrent = isOverviewActive || isLearnActive;

            return (
              <button
                key={item.id}
                type="button"
                disabled={!item.unlocked}
                onClick={() => {
                  if (item.id === 'overview' || item.id === 'learn') {
                    setActiveView(item.id === 'learn' ? 'subjects' : 'overview');
                  }
                }}
                className={`shrink-0 md:w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[11.5px] font-medium transition-colors text-left ${
                  isCurrent
                    ? 'bg-[#111C32] text-[#F8FAFC] border border-[#20C9B7]/45 shadow-[inset_0_1px_0_rgba(128,232,218,0.14)] cursor-pointer'
                    : item.unlocked
                      ? 'text-[#CBD5E1] hover:text-[#F8FAFC] hover:bg-[#0F172A] border border-transparent cursor-pointer'
                      : 'text-[#64748B] border border-transparent opacity-75 cursor-default'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Icon
                    size={13}
                    className={
                      isCurrent
                        ? 'text-[#36E0CC]'
                        : item.unlocked
                          ? 'text-[#94A3B8]'
                          : 'text-[#475569]'
                    }
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {!item.unlocked && (
                  <Lock size={9.5} className="hidden md:inline text-[#475569] shrink-0" />
                )}
              </button>
            );
          })}
        </aside>

        {/* Main Workspace Canvas inside Preview */}
        <div className="p-4 sm:p-6 space-y-4 bg-[#070B14] min-w-0">
          {activeView === 'overview' ? (
            <>
              {/* Welcome Banner */}
              <div className="rounded-xl bg-[#0F172A] border border-[#1E293B] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <div className="inline-flex items-center gap-1.5 text-[9.5px] font-mono uppercase tracking-wider text-[#36E0CC]">
                    <Sparkles size={10} className="text-[#F472B6]" />
                    <span>Student Overview · CS-301 Active</span>
                  </div>
                  <div className="font-display font-bold text-base sm:text-lg text-[#F8FAFC]">
                    Welcome back.
                  </div>
                  <p className="text-[11px] text-[#94A3B8] truncate">
                    Sample layout showing progress metrics and recommended next study topic.
                  </p>
                </div>

                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#20C9B7] hover:bg-[#36E0CC] text-[#080D0E] font-display font-semibold text-[11px] transition-colors shrink-0"
                >
                  <span>Continue Learning</span>
                  <ArrowRight size={12} />
                </Link>
              </div>

              {/* 4 Compact Metric Tiles (Sample Values Clearly Indicated) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="rounded-xl bg-[#0F172A] border border-[#1E293B] p-3 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#64748B]">
                    <span>PROGRESS</span>
                    <TrendingUp size={11} className="text-[#36E0CC]" />
                  </div>
                  <div className="font-display font-bold text-lg text-[#F8FAFC] tabular-nums">
                    32%
                  </div>
                  <div className="h-1 w-full rounded-full bg-[#020617] overflow-hidden">
                    <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-[#0D9488] to-[#36E0CC]" />
                  </div>
                </div>

                <div className="rounded-xl bg-[#0F172A] border border-[#1E293B] p-3 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#64748B]">
                    <span>LESSONS</span>
                    <CheckCircle2 size={11} className="text-[#36E0CC]" />
                  </div>
                  <div className="font-display font-bold text-lg text-[#F8FAFC] tabular-nums">
                    18 <span className="text-[11px] text-[#64748B] font-mono">/ 56</span>
                  </div>
                  <div className="text-[10px] font-mono text-[#64748B] truncate">Operating Systems</div>
                </div>

                <div className="rounded-xl bg-[#0F172A] border border-[#1E293B] p-3 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#64748B]">
                    <span>STREAK</span>
                    <Flame size={11} className="text-[#F472B6]" />
                  </div>
                  <div className="font-display font-bold text-lg text-[#F8FAFC] tabular-nums">
                    9 days
                  </div>
                  <div className="text-[10px] font-mono text-[#64748B]">Sample activity</div>
                </div>

                <div className="rounded-xl bg-[#0F172A] border border-[#1E293B] p-3 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#64748B]">
                    <span>QUIZ AVG</span>
                    <Target size={11} className="text-[#80E8DA]" />
                  </div>
                  <div className="font-display font-bold text-lg text-[#F8FAFC] tabular-nums">
                    88%
                  </div>
                  <div className="text-[10px] font-mono text-[#64748B]">12 quizzes</div>
                </div>
              </div>

              {/* Continue Learning + Recommended Next Lesson Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                <div className="lg:col-span-7 rounded-xl bg-gradient-to-br from-[#111C32] via-[#0F172A] to-[#080D1A] border border-[#20C9B7]/35 p-3.5 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[9.5px] font-mono">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#20C9B7]/15 border border-[#36E0CC]/35 text-[#80E8DA] font-semibold">
                        <Cpu size={10} />
                        CONTINUE · CS-301
                      </span>
                      <span className="text-[#94A3B8]">Unit 02</span>
                    </div>
                    <div className="font-display font-bold text-sm text-[#F8FAFC]">
                      Lesson 11: SJF &amp; SRTF Scheduling
                    </div>
                    <div className="text-[11px] text-[#94A3B8]">
                      Process Management · Interactive Gantt Simulator
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-[#94A3B8]">Sample progress</span>
                      <span className="text-[#80E8DA] font-bold">65%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#020617] border border-[#1E293B] overflow-hidden">
                      <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#0D9488] to-[#36E0CC]" />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-xl bg-[#0F172A] border border-[#1E293B] p-3.5 flex flex-col justify-between gap-2.5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[9.5px] font-mono">
                      <span className="inline-flex items-center gap-1 text-[#36E0CC] uppercase font-bold">
                        <Compass size={10} />
                        Recommended Next
                      </span>
                      <span className="text-[#64748B]">Lesson 12</span>
                    </div>
                    <div className="font-display font-bold text-sm text-[#F8FAFC]">
                      Round Robin Scheduling
                    </div>
                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {['Time Quantum (q)', 'Context Overhead'].map((tag) => (
                        <span
                          key={tag}
                          className="px-1.5 py-0.5 rounded bg-[#080D1A] border border-[#1E293B] text-[9.5px] font-mono text-[#94A3B8]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    to="/learn/operating-systems?lesson=os-u02-l12"
                    className="w-full py-1.5 rounded-lg bg-[#111C32] hover:bg-[#1E293B] border border-[#334155] hover:border-[#20C9B7]/50 text-[10px] font-mono text-[#80E8DA] flex items-center justify-center gap-1 transition-colors"
                  >
                    <span>Open Next Lesson</span>
                    <ArrowRight size={10} />
                  </Link>
                </div>
              </div>

              {/* Weekly Learning Activity Preview Grid */}
              <div className="rounded-xl bg-[#0F172A] border border-[#1E293B] p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-[11px] font-display font-semibold text-[#F8FAFC]">
                    Weekly Learning Activity
                  </div>
                  <div className="text-[10px] font-mono text-[#64748B]">
                    Sample consistency map across 8 weeks
                  </div>
                </div>

                <div className="flex items-center gap-1" aria-label="Sample weekly activity heatmap">
                  {HEATMAP_MATRIX.map((col, cIdx) => (
                    <div key={cIdx} className="flex flex-col gap-1">
                      {col.map((lvl, rIdx) => (
                        <span
                          key={rIdx}
                          className={`w-2.5 h-2.5 rounded-[3px] border ${HEAT_CELL_COLOR[lvl]}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* Alternate View when clicking Learn in preview sidebar */
            <div className="space-y-3">
              <div className="rounded-xl bg-[#0F172A] border border-[#1E293B] p-4 flex items-center justify-between">
                <div>
                  <span className="text-[9.5px] font-mono uppercase tracking-wider text-[#36E0CC]">
                    LEARNING HUB · SUBJECT CATALOG
                  </span>
                  <h4 className="font-display font-bold text-base text-[#F8FAFC]">
                    Choose Your Subject
                  </h4>
                </div>
                <Link
                  to="/learn/operating-systems"
                  className="px-3 py-1.5 rounded-lg bg-[#20C9B7] hover:bg-[#36E0CC] text-[#080D0E] text-[11px] font-semibold transition-colors"
                >
                  Open OS
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Link
                  to="/learn/operating-systems"
                  className="rounded-xl bg-[#111C32] border border-[#20C9B7]/45 p-3.5 space-y-1.5 hover:border-[#36E0CC] transition-colors"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-[#5EEAD4]">CS-301</span>
                    <span className="px-1.5 py-0.5 rounded bg-[#20C9B7]/18 text-[#80E8DA]">
                      Active · 56 Lessons
                    </span>
                  </div>
                  <div className="font-display font-bold text-sm text-[#F8FAFC]">
                    Operating Systems
                  </div>
                  <p className="text-[11px] text-[#94A3B8]">
                    Processes, Synchronization, Deadlocks, Virtual Memory &amp; File Systems.
                  </p>
                </Link>

                {[
                  { code: 'CS-302', title: 'Database Management Systems' },
                  { code: 'CS-201', title: 'Data Structures & Algorithms' },
                  { code: 'CS-401', title: 'Computer Networks' },
                ].map((sub) => (
                  <div
                    key={sub.code}
                    className="rounded-xl bg-[#0F172A] border border-[#1E293B] p-3.5 space-y-1.5 opacity-75"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-[#64748B]">{sub.code}</span>
                      <span className="inline-flex items-center gap-1 text-[#64748B]">
                        <Lock size={9} /> Coming Soon
                      </span>
                    </div>
                    <div className="font-display font-semibold text-sm text-[#CBD5E1]">
                      {sub.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
