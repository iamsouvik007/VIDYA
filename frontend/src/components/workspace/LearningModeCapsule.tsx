import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ClipboardCheck,
  FileText,
  GraduationCap,
  Layers,
  NotebookPen,
  Trophy,
} from 'lucide-react';

export type WorkspaceTab = 'theory' | 'quiz' | 'revision' | 'qa' | 'notes';

interface LearningModeCapsuleProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  quizCount: number;
  qaCount: number;
  notesCount?: number;
  unitNumber: string;
  onOpenQuest: () => void;
}

interface ModeItem {
  id: WorkspaceTab;
  label: string;
  icon: React.FC<{ size?: number; className?: string }>;
  count?: number;
}

export const LearningModeCapsule: React.FC<LearningModeCapsuleProps> = ({
  activeTab,
  onSelectTab,
  quizCount,
  qaCount,
  notesCount,
  unitNumber,
  onOpenQuest,
}) => {
  const prefersReduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<WorkspaceTab | null>(null);

  const modes: ModeItem[] = [
    { id: 'theory', label: 'Theory', icon: FileText },
    { id: 'quiz', label: 'Quiz', icon: ClipboardCheck, count: quizCount },
    { id: 'revision', label: 'Revision', icon: Layers },
    { id: 'qa', label: 'Questions & Answers', icon: GraduationCap, count: qaCount },
    {
      id: 'notes',
      label: 'My Notes',
      icon: NotebookPen,
      count: notesCount && notesCount > 0 ? notesCount : undefined,
    },
  ];

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {/* Compact 5-Mode Icon Capsule */}
      <nav
        aria-label="Lesson learning modes"
        role="tablist"
        className="inline-flex items-center gap-0.5 rounded-full border border-[rgba(150,190,185,0.18)] bg-[#0D1415]/95 p-1 shadow-[0_8px_24px_rgba(0,0,0,0.34)] backdrop-blur-md"
      >
        {modes.map((mode) => {
          const Icon = mode.icon;
          const isActive = activeTab === mode.id;
          const showTooltip = hoveredId === mode.id;
          const fullLabel =
            mode.count !== undefined ? `${mode.label} (${mode.count})` : mode.label;

          return (
            <div key={mode.id} className="relative">
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={fullLabel}
                onClick={() => onSelectTab(mode.id)}
                onMouseEnter={() => setHoveredId(mode.id)}
                onMouseLeave={() => setHoveredId((cur) => (cur === mode.id ? null : cur))}
                onFocus={() => setHoveredId(mode.id)}
                onBlur={() => setHoveredId((cur) => (cur === mode.id ? null : cur))}
                className={`relative flex h-9 min-w-[38px] items-center justify-center rounded-full px-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20C9B7] cursor-pointer ${
                  isActive
                    ? 'text-[#36E0CC]'
                    : 'text-[#889B9A] hover:text-[#F5F7F7]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'vidya-mode-capsule-pill'}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[rgba(32,201,183,0.42)] bg-[#142929] shadow-[0_0_12px_rgba(32,201,183,0.18)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1">
                  <Icon size={15} />
                  {mode.count !== undefined && (
                    <span
                      aria-hidden="true"
                      className={`font-mono text-[9.5px] font-bold leading-none tabular-nums ${
                        isActive ? 'text-[#5EEAD4]' : 'text-[#748483]'
                      }`}
                    >
                      {mode.count}
                    </span>
                  )}
                </span>
              </button>

              {showTooltip && (
                <div
                  role="tooltip"
                  className="pointer-events-none absolute left-1/2 top-full z-40 mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[rgba(32,201,183,0.3)] bg-[#080D0E]/95 px-2.5 py-1 text-[11px] font-medium text-[#F5F7F7] shadow-lg"
                >
                  {fullLabel}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Separate Knowledge Quest Action (Not a 6th mode) */}
      <button
        type="button"
        onClick={onOpenQuest}
        aria-label={`Open ${unitNumber} Knowledge Quest`}
        title={`Open ${unitNumber} Knowledge Quest`}
        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[rgba(167,139,250,0.36)] bg-gradient-to-r from-[#20C9B7]/14 to-[#A78BFA]/16 px-3.5 text-xs font-mono font-bold text-[#C4B5FD] transition-all hover:border-[#36E0CC]/55 hover:text-[#5EEAD4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] cursor-pointer"
      >
        <Trophy size={13} className="shrink-0" />
        <span className="hidden sm:inline">{unitNumber} Quest</span>
      </button>
    </div>
  );
};
