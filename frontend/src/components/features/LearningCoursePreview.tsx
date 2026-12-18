import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Clock, Lock, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CourseModule {
  id: string;
  code: string;
  title: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  progress: number;
}

const MODULES: CourseModule[] = [
  { id: 'processes', code: '01', title: 'Processes', status: 'Completed', progress: 100 },
  { id: 'scheduling', code: '02', title: 'CPU Scheduling', status: 'In Progress', progress: 68 },
  { id: 'synchronization', code: '03', title: 'Synchronization', status: 'Upcoming', progress: 0 },
];

export default function LearningCoursePreview() {
  const [activeId, setActiveId] = useState<string>('scheduling');
  const active = MODULES.find((m) => m.id === activeId) ?? MODULES[1];

  return (
    <div className="flex flex-col justify-between h-full gap-5">
      {/* Top Production Card Header with Bold Feature Copy */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#34D399]/12 border border-[#6EE7B7]/28 text-[#6EE7B7] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] flex items-center justify-center shrink-0">
            <BookOpen size={17} />
          </div>
          <div className="min-w-0">
            <h3 className="text-[18px] sm:text-[20px] font-display font-bold text-[#F8FAFC] tracking-[-0.025em] leading-tight">
              Structured CS Learning
            </h3>
            <p className="mt-1 text-[13px] font-bold text-[#CBD8D7] leading-snug">
              First-principles systems modules engineered for deep mastery.
            </p>
          </div>
        </div>

        <Link
          to="/learn/operating-systems"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] hover:border-[#6EE7B7]/40 text-[11px] font-mono font-semibold text-[#6EE7B7] transition-all shrink-0"
          aria-label="Open Operating Systems course"
        >
          <span>Study</span>
          <ArrowUpRight size={12} />
        </Link>
      </div>

      {/* Recessed Product Instrument Canvas */}
      <div className="rounded-2xl bg-[#070B0C]/88 border border-white/[0.075] shadow-[inset_0_2px_12px_rgba(2,6,23,0.45)] p-4 sm:p-5 space-y-4 flex-1 flex flex-col justify-between">
        {/* Clean Cohesive Emerald Curriculum Banner */}
        <div className="p-3.5 rounded-xl bg-[#0B1714] border border-[#34D399]/24 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-mono text-[#6EE7B7] font-semibold">CS-301 · CURRICULUM</div>
            <div className="text-base font-display font-bold text-[#F8FAFC] mt-0.5">
              Operating Systems
            </div>
          </div>
          <div className="text-right font-mono">
            <div className="text-sm font-bold text-[#6EE7B7] tabular-nums">56%</div>
            <div className="text-[10px] text-[#839594]">Track Progress</div>
          </div>
        </div>

        {/* Selectable Chapter List */}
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
                    ? 'bg-[#0F201C] border-[#34D399]/38 text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(110,231,183,0.12)]'
                    : 'bg-white/[0.025] border-white/[0.07] text-[#94A3B8] hover:border-white/[0.16]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {mod.status === 'Completed' && (
                    <CheckCircle2 size={14} className="text-[#6EE7B7] shrink-0" />
                  )}
                  {mod.status === 'In Progress' && (
                    <Clock size={14} className="text-[#34D399] shrink-0" />
                  )}
                  {mod.status === 'Upcoming' && (
                    <Lock size={14} className="text-[#64748B] shrink-0" />
                  )}
                  <span className="text-[13px] font-semibold truncate">
                    {mod.code}. {mod.title}
                  </span>
                </div>

                <span
                  className={`text-[11px] font-mono font-medium shrink-0 ml-2 ${
                    mod.status === 'Completed'
                      ? 'text-[#6EE7B7]'
                      : mod.status === 'In Progress'
                      ? 'text-[#34D399]'
                      : 'text-[#839594]'
                  }`}
                >
                  {mod.status}
                </span>
              </button>
            );
          })}
        </div>

        {/* Chapter Progression Bar */}
        <div className="space-y-1.5 pt-1">
          <div className="flex justify-between text-[11px] font-mono">
            <span className="font-semibold text-[#CBD8D7]">{active.title}</span>
            <span className="text-[#6EE7B7] font-semibold tabular-nums">{active.progress}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#059669] via-[#34D399] to-[#6EE7B7] transition-all duration-300"
              style={{ width: `${active.progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
