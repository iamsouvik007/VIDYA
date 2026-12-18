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
      iconColorClass: 'text-[#63BFB2]',
      activeBorderClass: 'border-[#379E91]/55',
      activeBgClass: 'bg-[#16282E]',
      badgeActiveClass: 'bg-[#379E91]/18 text-[#63BFB2] border-[#379E91]/38',
    },
    {
      id: 'quiz',
      label: 'Quiz',
      shortLabel: 'Quiz',
      icon: ClipboardCheck,
      count: quizCount,
      iconColorClass: 'text-[#D9A66C]',
      activeBorderClass: 'border-[#D9A66C]/52',
      activeBgClass: 'bg-[#212026]',
      badgeActiveClass: 'bg-[#D9A66C]/16 text-[#D9A66C] border-[#D9A66C]/36',
    },
    {
      id: 'revision',
      label: 'Revision',
      shortLabel: 'Revision',
      icon: Layers,
      iconColorClass: 'text-[#8E9FE0]',
      activeBorderClass: 'border-[#5368AA]/62',
      activeBgClass: 'bg-[#182136]',
      badgeActiveClass: 'bg-[#5368AA]/22 text-[#A7B5EA] border-[#5368AA]/42',
    },
    {
      id: 'qa',
      label: 'Questions & Answers',
      shortLabel: 'Q&A',
      icon: GraduationCap,
      count: qaCount,
      iconColorClass: 'text-[#9B8AE5]',
      activeBorderClass: 'border-[#9B8AE5]/55',
      activeBgClass: 'bg-[#1D1C31]',
      badgeActiveClass: 'bg-[#9B8AE5]/18 text-[#B8ABF0] border-[#9B8AE5]/38',
    },
    {
      id: 'notes',
      label: 'My Notes',
      shortLabel: 'Notes',
      icon: NotebookPen,
      count: notesCount && notesCount > 0 ? notesCount : undefined,
      iconColorClass: 'text-[#78AE8D]',
      activeBorderClass: 'border-[#78AE8D]/52',
      activeBgClass: 'bg-[#152526]',
      badgeActiveClass: 'bg-[#78AE8D]/16 text-[#96C7A9] border-[#78AE8D]/36',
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
        className="hidden md:inline-flex items-center gap-1 rounded-[13px] border border-[#293A48] bg-[#080E14] p-1"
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
                className={`relative flex h-11 min-w-[44px] items-center justify-center rounded-[9px] px-3 xl:px-3.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#63BFB2] cursor-pointer ${
                  isActive
                    ? 'text-[#E8EEF2]'
                    : 'text-[#AEBBC5] hover:text-[#E8EEF2] hover:bg-[#131E29]'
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
                      className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-md border px-1.5 font-mono text-[11px] font-semibold leading-none tabular-nums ${
                        isActive
                          ? mode.badgeActiveClass
                          : 'bg-[#101B25] text-[#AEBBC5] border-[#293A48]'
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
                  className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#344653] bg-[#09131A] px-2.5 py-1 text-[11px] font-medium text-[#E8EEF2] shadow-lg"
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
          className="inline-flex items-center gap-1 rounded-[12px] border border-[#293A48] bg-[#080E14] p-1"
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
                className={`flex h-11 min-w-[44px] items-center justify-center gap-1 rounded-[9px] px-2 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? `${mode.activeBgClass} border ${mode.activeBorderClass} text-[#E8EEF2]`
                    : 'text-[#AEBBC5] hover:bg-[#131E29]'
                }`}
              >
                <Icon size={18} className={mode.iconColorClass} />
                <span className="text-[11.5px]">{mode.shortLabel}</span>
                {mode.count !== undefined && (
                  <span className="rounded bg-[#101B25] border border-[#293A48] px-1.5 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums text-[#AEBBC5]">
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
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[11px] border transition-colors cursor-pointer ${
              mobileMoreOpen || isOverflowActive
                ? 'bg-[#182735] border-[#9B8AE5]/50 text-[#E8EEF2]'
                : 'bg-[#101B25] border-[#293A48] text-[#AEBBC5] hover:bg-[#1D2E3D]'
            }`}
          >
            <MoreHorizontal size={19} />
          </button>

          {mobileMoreOpen && (
            <div
              role="menu"
              aria-label="Additional lesson modes"
              className="absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-[#344653] bg-[#0B131B] p-2 space-y-1 shadow-[0_18px_46px_rgba(3,8,12,0.82)]"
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
                        ? `${mode.activeBgClass} border ${mode.activeBorderClass} text-[#E8EEF2]`
                        : 'text-[#AEBBC5] hover:bg-[#182735] hover:text-[#E8EEF2]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon size={18} className={mode.iconColorClass} />
                      <span>{mode.label}</span>
                    </span>
                    {mode.count !== undefined && (
                      <span
                        className={`rounded-md border px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                          isActive
                            ? mode.badgeActiveClass
                            : 'bg-[#101B25] border-[#293A48] text-[#AEBBC5]'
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
