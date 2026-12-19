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
  iconHoverClass: string;
  activePillClass: string;
  badgeActiveClass: string;
}

/**
 * Refined Linear / Raycast / macOS-inspired segmented control for lesson modes.
 * Exact 46px outer height (p-[3px] + 1px border top/bottom + 38px inner tab) matches Book Mode pill.
 */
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
      iconColorClass: 'text-[#3B82F6]',
      iconHoverClass: 'group-hover:text-[#60A5FA]',
      activePillClass:
        'bg-[#12203A]/95 border-[#3B82F6]/52 shadow-[inset_0_1px_0_rgba(147,197,253,0.16)]',
      badgeActiveClass: 'bg-[#3B82F6]/18 text-[#93C5FD] border-[#60A5FA]/38',
    },
    {
      id: 'quiz',
      label: 'Quiz',
      shortLabel: 'Quiz',
      icon: ClipboardCheck,
      count: quizCount,
      iconColorClass: 'text-[#F59E0B]',
      iconHoverClass: 'group-hover:text-[#FBBF24]',
      activePillClass:
        'bg-[#1F1A18]/95 border-[#F59E0B]/48 shadow-[inset_0_1px_0_rgba(252,211,77,0.14)]',
      badgeActiveClass: 'bg-[#F59E0B]/16 text-[#FCD34D] border-[#F59E0B]/38',
    },
    {
      id: 'revision',
      label: 'Revision',
      shortLabel: 'Revision',
      icon: Layers,
      iconColorClass: 'text-[#818CF8]',
      iconHoverClass: 'group-hover:text-[#A5B4FC]',
      activePillClass:
        'bg-[#161B36]/95 border-[#6366F1]/52 shadow-[inset_0_1px_0_rgba(165,180,252,0.15)]',
      badgeActiveClass: 'bg-[#6366F1]/20 text-[#A5B4FC] border-[#818CF8]/38',
    },
    {
      id: 'qa',
      label: 'Questions & Answers',
      shortLabel: 'Q&A',
      icon: GraduationCap,
      count: qaCount,
      iconColorClass: 'text-[#A78BFA]',
      iconHoverClass: 'group-hover:text-[#C4B5FD]',
      activePillClass:
        'bg-[#1A1634]/95 border-[#8B5CF6]/52 shadow-[inset_0_1px_0_rgba(196,181,253,0.15)]',
      badgeActiveClass: 'bg-[#8B5CF6]/18 text-[#C4B5FD] border-[#A78BFA]/38',
    },
    {
      id: 'notes',
      label: 'My Notes',
      shortLabel: 'Notes',
      icon: NotebookPen,
      count: notesCount && notesCount > 0 ? notesCount : undefined,
      iconColorClass: 'text-[#34D399]',
      iconHoverClass: 'group-hover:text-[#6EE7B7]',
      activePillClass:
        'bg-[#102226]/95 border-[#34D399]/46 shadow-[inset_0_1px_0_rgba(110,231,183,0.14)]',
      badgeActiveClass: 'bg-[#34D399]/14 text-[#6EE7B7] border-[#34D399]/36',
    },
  ];

  const primaryMobileModes = modes.slice(0, 2);
  const overflowMobileModes = modes.slice(2);
  const isOverflowActive = overflowMobileModes.some((m) => m.id === activeTab);

  return (
    <>
      {/* Tablet & Desktop Unified Dark Glass Segmented Control (46px outer height) */}
      <nav
        aria-label="Lesson learning modes"
        role="tablist"
        className="hidden md:inline-flex h-[46px] items-center gap-1 rounded-[13px] border border-[#273449] bg-[#0B1120]/84 sm:backdrop-blur-md p-[3px] shadow-[inset_0_1px_0_rgba(241,245,249,0.05),0_8px_24px_rgba(2,6,23,0.34)]"
      >
        {modes.map((mode) => {
          const Icon = mode.icon;
          const isActive = activeTab === mode.id;
          const showTooltip = hoveredId === mode.id;
          const fullLabel =
            mode.count !== undefined ? `${mode.label} (${mode.count})` : mode.label;

          return (
            <div key={mode.id} className="relative h-full flex items-center">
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
                className={`group relative flex h-[38px] min-w-[42px] items-center justify-center rounded-[9px] px-2.5 lg:px-3.5 xl:px-4 text-[13px] font-medium transition-[color,background-color] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] cursor-pointer ${
                  isActive
                    ? 'text-[#F1F5F9]'
                    : 'text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[#172033]/60'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'vidya-mode-capsule-pill'}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className={`absolute inset-0 rounded-[9px] border ${mode.activePillClass}`}
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon
                    size={18}
                    className={`${mode.iconColorClass} transition-[opacity,color] duration-150 ${
                      isActive ? 'opacity-100' : `opacity-80 group-hover:opacity-100 ${mode.iconHoverClass}`
                    }`}
                  />
                  <span
                    className={`${
                      compact ? 'hidden xl:inline' : 'hidden md:inline'
                    } tracking-[-0.01em] whitespace-nowrap leading-none`}
                  >
                    {mode.shortLabel}
                  </span>
                  {mode.count !== undefined && (
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-[20px] min-w-[20px] items-center justify-center rounded-full border px-1.5 font-mono text-[10.5px] font-semibold leading-none tabular-nums transition-colors duration-200 ${
                        isActive
                          ? mode.badgeActiveClass
                          : 'bg-[#172033]/90 text-[#94A3B8] border-[#334155]/75 group-hover:text-[#CBD5E1] group-hover:border-[#475569]/80'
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
                  className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#273449] bg-[#080D17]/95 px-2.5 py-1 text-[11px] font-medium text-[#F1F5F9] shadow-lg"
                >
                  {fullLabel}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Mobile (< md) Matching 46px Segmented Control + Solid Opaque Overflow Menu */}
      <div className="flex md:hidden items-center gap-2" ref={mobileMoreRef}>
        <nav
          aria-label="Primary lesson modes"
          role="tablist"
          className="inline-flex h-[46px] items-center gap-1 rounded-[13px] border border-[#273449] bg-[#0B1120]/88 p-[3px] shadow-[inset_0_1px_0_rgba(241,245,249,0.05)]"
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
                className={`flex h-[38px] min-w-[44px] items-center justify-center gap-1.5 rounded-[9px] px-2.5 text-[12.5px] font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] cursor-pointer ${
                  isActive
                    ? `border ${mode.activePillClass} text-[#F1F5F9]`
                    : 'text-[#94A3B8] hover:bg-[#172033]/65'
                }`}
              >
                <Icon size={18} className={mode.iconColorClass} />
                <span className="leading-none">{mode.shortLabel}</span>
                {mode.count !== undefined && (
                  <span
                    className={`inline-flex h-[19px] min-w-[19px] items-center justify-center rounded-full border px-1.5 font-mono text-[10px] font-semibold leading-none tabular-nums ${
                      isActive
                        ? mode.badgeActiveClass
                        : 'bg-[#172033] border-[#334155]/80 text-[#94A3B8]'
                    }`}
                  >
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
            className={`inline-flex h-[46px] w-[46px] items-center justify-center rounded-[13px] border transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] cursor-pointer ${
              mobileMoreOpen || isOverflowActive
                ? 'bg-[#172033] border-[#8B5CF6]/48 text-[#F1F5F9]'
                : 'bg-[#0B1120]/88 border-[#273449] text-[#94A3B8] hover:bg-[#172033]'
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
                    className={`flex w-full h-11 items-center justify-between gap-2 rounded-xl px-3 text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? `border ${mode.activePillClass} text-[#F1F5F9]`
                        : 'text-[#94A3B8] hover:bg-[#172033] hover:text-[#F1F5F9]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon size={18} className={mode.iconColorClass} />
                      <span>{mode.label}</span>
                    </span>
                    {mode.count !== undefined && (
                      <span
                        className={`inline-flex h-[20px] min-w-[20px] items-center justify-center rounded-full border px-1.5 font-mono text-[10.5px] font-semibold tabular-nums ${
                          isActive
                            ? mode.badgeActiveClass
                            : 'bg-[#172033] border-[#334155] text-[#94A3B8]'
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
