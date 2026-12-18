import React, { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ClipboardCheck,
  FileText,
  GraduationCap,
  Layers,
  MoreHorizontal,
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
  compact?: boolean;
}

interface ModeItem {
  id: WorkspaceTab;
  label: string;
  shortLabel: string;
  icon: React.FC<{ size?: number; className?: string }>;
  count?: number;
  iconColorClass: string;
  activeBorderClass: string;
  activeBgClass: string;
  badgeActiveClass: string;
}

export const LearningModeCapsule: React.FC<LearningModeCapsuleProps> = ({
  activeTab,
  onSelectTab,
  quizCount,
  qaCount,
  notesCount,
  compact = false,
}) => {
  const prefersReduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<WorkspaceTab | null>(null);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const mobileMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileMoreOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (mobileMoreRef.current && !mobileMoreRef.current.contains(e.target as Node)) {
        setMobileMoreOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMoreOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMoreOpen]);

  const modes: ModeItem[] = [
    {
      id: 'theory',
      label: 'Theory',
      shortLabel: 'Theory',
      icon: FileText,
      iconColorClass: 'text-[#6FB2AE]',
      activeBorderClass: 'border-[#2D7D7B]/55',
      activeBgClass: 'bg-[#0E1B1E]',
      badgeActiveClass: 'bg-[#2D7D7B]/20 text-[#8CC8C4] border-[#6FB2AE]/36',
    },
    {
      id: 'quiz',
      label: 'Quiz',
      shortLabel: 'Quiz',
      icon: ClipboardCheck,
      count: quizCount,
      iconColorClass: 'text-[#CCA068]',
      activeBorderClass: 'border-[#CCA068]/46',
      activeBgClass: 'bg-[#171516]',
      badgeActiveClass: 'bg-[#CCA068]/14 text-[#DDB788] border-[#CCA068]/34',
    },
    {
      id: 'revision',
      label: 'Revision',
      shortLabel: 'Revision',
      icon: Layers,
      iconColorClass: 'text-[#8A9AD8]',
      activeBorderClass: 'border-[#4C5E9B]/58',
      activeBgClass: 'bg-[#111626]',
      badgeActiveClass: 'bg-[#4C5E9B]/22 text-[#A6B3E5] border-[#8A9AD8]/36',
    },
    {
      id: 'qa',
      label: 'Questions & Answers',
      shortLabel: 'Q&A',
      icon: GraduationCap,
      count: qaCount,
      iconColorClass: 'text-[#9687DC]',
      activeBorderClass: 'border-[#9687DC]/50',
      activeBgClass: 'bg-[#141323]',
      badgeActiveClass: 'bg-[#9687DC]/16 text-[#B8ADEA] border-[#9687DC]/36',
    },
    {
      id: 'notes',
      label: 'My Notes',
      shortLabel: 'Notes',
      icon: NotebookPen,
      count: notesCount && notesCount > 0 ? notesCount : undefined,
      iconColorClass: 'text-[#72A386]',
      activeBorderClass: 'border-[#72A386]/46',
      activeBgClass: 'bg-[#0F1A17]',
      badgeActiveClass: 'bg-[#72A386]/14 text-[#94C0A6] border-[#72A386]/34',
    },
  ];

  const primaryMobileModes = modes.slice(0, 2);
  const overflowMobileModes = modes.slice(2);
  const isOverflowActive = overflowMobileModes.some((m) => m.id === activeTab);

  return (
    <>
      {/* Tablet & Desktop Multi-Accent Segmented Lesson Mode Toolbar (44px controls) */}
      <nav
        aria-label="Lesson learning modes"
        role="tablist"
        className="hidden md:inline-flex items-center gap-1 rounded-[13px] border border-[#1C2633] bg-[#040608] p-1"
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
                className={`relative flex h-11 min-w-[44px] items-center justify-center rounded-[9px] px-3 xl:px-3.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6FB2AE] cursor-pointer ${isActive
                  ? 'text-[#EEF2F6]'
                  : 'text-[#95A2B0] hover:text-[#EEF2F6] hover:bg-[#0B1017]'
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'vidya-mode-capsule-pill'}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-0 rounded-[9px] border ${mode.activeBorderClass} ${mode.activeBgClass}`}
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon
                    size={18}
                    className={`${mode.iconColorClass} ${isActive ? 'opacity-100' : 'opacity-82'}`}
                  />
                  <span
                    className={`${compact ? 'hidden 2xl:inline' : 'hidden lg:inline'
                      } tracking-[-0.01em] whitespace-nowrap`}
                  >
                    {mode.shortLabel}
                  </span>
                  {mode.count !== undefined && (
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-md border px-1.5 font-mono text-[11px] font-semibold leading-none tabular-nums ${isActive
                        ? mode.badgeActiveClass
                        : 'bg-[#111827] text-[#94A3B8] border-[#273449]'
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
                  className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#334155] bg-[#080B14] px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC] shadow-lg"
                >
                  {fullLabel}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Mobile (< md) Grouped Controls + Solid Opaque Overflow Menu */}
      <div className="flex md:hidden items-center gap-2" ref={mobileMoreRef}>
        <nav
          aria-label="Primary lesson modes"
          role="tablist"
          className="inline-flex items-center gap-1 rounded-[12px] border border-[#273449] bg-[#080B14] p-1"
        >
          {primaryMobileModes.map((mode) => {
            const Icon = mode.icon;
            const isActive = activeTab === mode.id;
            const fullLabel =
              mode.count !== undefined ? `${mode.label} (${mode.count})` : mode.label;

            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={fullLabel}
                onClick={() => onSelectTab(mode.id)}
                className={`flex h-11 min-w-[44px] items-center justify-center gap-1 rounded-[9px] px-2 text-xs font-medium transition-colors cursor-pointer ${isActive
                  ? `${mode.activeBgClass} border ${mode.activeBorderClass} text-[#F8FAFC]`
                  : 'text-[#94A3B8] hover:bg-[#111827]'
                  }`}
              >
                <Icon size={18} className={mode.iconColorClass} />
                <span className="text-[11.5px]">{mode.shortLabel}</span>
                {mode.count !== undefined && (
                  <span className="rounded bg-[#111827] border border-[#273449] px-1.5 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums text-[#94A3B8]">
                    {mode.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMobileMoreOpen((v) => !v)}
            aria-expanded={mobileMoreOpen}
            aria-haspopup="menu"
            aria-label="More lesson tools (Revision, Questions & Answers, My Notes)"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[11px] border transition-colors cursor-pointer ${mobileMoreOpen || isOverflowActive
              ? 'bg-[#172033] border-[#8B5CF6]/45 text-[#F8FAFC]'
              : 'bg-[#111827] border-[#273449] text-[#94A3B8] hover:bg-[#172033]'
              }`}
          >
            <MoreHorizontal size={19} />
          </button>

          {mobileMoreOpen && (
            <div
              role="menu"
              aria-label="Additional lesson modes"
              className="absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-[#334155] bg-[#0B1120] p-2 space-y-1 shadow-[0_20px_50px_rgba(2,6,23,0.88)]"
            >
              {overflowMobileModes.map((mode) => {
                const Icon = mode.icon;
                const isActive = activeTab === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isActive}
                    onClick={() => {
                      onSelectTab(mode.id);
                      setMobileMoreOpen(false);
                    }}
                    className={`flex w-full h-11 items-center justify-between gap-2 rounded-xl px-3 text-xs font-medium transition-colors cursor-pointer ${isActive
                      ? `${mode.activeBgClass} border ${mode.activeBorderClass} text-[#F8FAFC]`
                      : 'text-[#94A3B8] hover:bg-[#172033] hover:text-[#F8FAFC]'
                      }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon size={18} className={mode.iconColorClass} />
                      <span>{mode.label}</span>
                    </span>
                    {mode.count !== undefined && (
                      <span
                        className={`rounded-md border px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${isActive
                          ? mode.badgeActiveClass
                          : 'bg-[#111827] border-[#273449] text-[#94A3B8]'
                          }`}
                      >
                        {mode.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
