import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Clock, Lock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CourseModule {
  id: string;
  code: string;
  title: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  progress: number;
  excerptTitle: string;
  excerpt: string;
}

const MODULES: CourseModule[] = [
  {
    id: 'processes',
    code: '01',
    title: 'Processes',
    status: 'Completed',
    progress: 100,
    excerptTitle: 'PCB & Context Switch Overhead',
    excerpt: 'Hardware saves register frames onto the kernel stack before swapping CR3 address tables.',
  },
  {
    id: 'scheduling',
    code: '02',
    title: 'CPU Scheduling',
    status: 'In Progress',
    progress: 68,
    excerptTitle: 'Multi-Level Feedback Queue (MLFQ)',
    excerpt: 'Rule 5: Periodically boost all jobs to the topmost queue to prevent CPU starvation.',
  },
  {
    id: 'synchronization',
    code: '03',
    title: 'Synchronization',
    status: 'Upcoming',
    progress: 0,
    excerptTitle: 'Locks, Condition Variables & Futex',
    excerpt: 'Atomic test-and-set instructions paired with kernel sleep queues avoid wasteful spinning.',
  },
];

export default function LearningCoursePreview() {
  const [activeId, setActiveId] = useState<string>('scheduling');
  const active = MODULES.find((m) => m.id === activeId) ?? MODULES[1];

  return (
    <div className="flex flex-col justify-between h-full gap-6">
      <div className="rounded-2xl bg-[#080D0E]/92 border border-[rgba(150,190,185,0.14)] p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between pb-2.5 border-b border-[rgba(150,190,185,0.11)] text-xs font-mono">
          <span className="text-[#38BDF8] font-semibold">OPERATING SYSTEMS</span>
          <span className="text-[#748483]">CS-301</span>
        </div>

        <div className="space-y-2" role="listbox" aria-label="Course modules">
          {MODULES.map((mod) => {
            const isActive = mod.id === activeId;
            return (
              <button
                key={mod.id}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => setActiveId(mod.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#142021] border-[rgba(32,201,183,0.38)] text-[#F5F7F7]'
                    : 'bg-[#0D1415] border-[rgba(150,190,185,0.09)] text-[#A3B1B0] hover:border-[rgba(150,190,185,0.22)]'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {mod.status === 'Completed' && (
                    <CheckCircle2 size={14} className="text-[#34D399] shrink-0" />
                  )}
                  {mod.status === 'In Progress' && (
                    <Clock size={14} className="text-[#20C9B7] shrink-0" />
                  )}
                  {mod.status === 'Upcoming' && (
                    <Lock size={14} className="text-[#38BDF8] shrink-0" />
                  )}
                  <span className="text-[13px] font-medium truncate">
                    {mod.code}. {mod.title}
                  </span>
                </div>

                <span
                  className={`text-[11px] font-mono shrink-0 ml-2 ${
                    mod.status === 'Completed'
                      ? 'text-[#34D399]'
                      : mod.status === 'In Progress'
                      ? 'text-[#36E0CC]'
                      : 'text-[#38BDF8]'
                  }`}
                >
                  {mod.status}
                </span>
              </button>
            );
          })}
        </div>

        <div className="p-3.5 rounded-xl bg-[#142021] border border-[rgba(150,190,185,0.13)] space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-[#38BDF8] truncate">{active.excerptTitle}</span>
            <span className="text-[#20C9B7] font-semibold">{active.progress}%</span>
          </div>
          <p className="text-xs text-[#A3B1B0] leading-relaxed">{active.excerpt}</p>
          <div className="w-full h-1.5 rounded-full bg-[#080D0E] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0D9488] to-[#20C9B7] transition-all duration-300"
              style={{ width: `${active.progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-end justify-between gap-2">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#142021] border border-[rgba(56,189,248,0.28)] text-[#38BDF8] flex items-center justify-center">
              <BookOpen size={15} />
            </div>
            <h3 className="text-[18px] sm:text-[19px] font-display font-bold text-[#F5F7F7]">
              Structured CS Learning
            </h3>
          </div>
          <p className="text-[13px] text-[#A3B1B0] leading-relaxed">
            First-principles modules across OS, DBMS, Networks, and Algorithms.
          </p>
        </div>

        <Link
          to="/learn/operating-systems"
          className="inline-flex items-center gap-1 text-xs font-mono text-[#20C9B7] hover:text-[#36E0CC] transition-colors shrink-0 pb-0.5"
          aria-label="Open Operating Systems course"
        >
          <span>Study</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
