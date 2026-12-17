import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ClipboardCheck,
  FileText,
  GraduationCap,
  Layers,
  NotebookPen,
} from 'lucide-react';

export type WorkspaceTab = 'theory' | 'quiz' | 'revision' | 'qa' | 'notes';

interface LearningModeCapsuleProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  quizCount: number;
  qaCount: number;
  notesCount?: number;
  unitNumber?: string;
  onOpenQuest?: () => void;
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
    <nav
      aria-label="Lesson learning modes"
      role="tablist"
      className="inline-flex items-center gap-0.5 rounded-full border border-white/[0.08] bg-[#0A0D0E] p-0.5"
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
              className={`relative flex h-7 min-w-[32px] items-center justify-center rounded-full px-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20C9B7] cursor-pointer ${
                isActive ? 'text-[#36E0CC]' : 'text-[#748483] hover:text-[#E2ECEB]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={prefersReduced ? undefined : 'vidya-mode-capsule-pill'}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full border border-[#20C9B7]/35 bg-[#20C9B7]/12"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10 flex items-center gap-1">
                <Icon size={14} />
                {mode.count !== undefined && (
                  <span
                    aria-hidden="true"
                    className={`font-mono text-[9.5px] font-normal leading-none tabular-nums ${
                      isActive ? 'text-[#5EEAD4]' : 'text-[#5B6968]'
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
                className="pointer-events-none absolute right-0 top-full z-40 mt-1.5 whitespace-nowrap rounded-lg border border-white/[0.12] bg-[#0A0D0E] px-2.5 py-1 text-[11px] font-normal text-[#F5F7F7] shadow-lg"
              >
                {fullLabel}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
};
