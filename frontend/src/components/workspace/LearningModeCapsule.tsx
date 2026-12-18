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
    { id: 'theory', label: 'Theory', shortLabel: 'Theory', icon: FileText },
    { id: 'quiz', label: 'Quiz', shortLabel: 'Quiz', icon: ClipboardCheck, count: quizCount },
    { id: 'revision', label: 'Revision', shortLabel: 'Revision', icon: Layers },
    { id: 'qa', label: 'Questions & Answers', shortLabel: 'Q&A', icon: GraduationCap, count: qaCount },
    {
      id: 'notes',
      label: 'My Notes',
      shortLabel: 'Notes',
      icon: NotebookPen,
      count: notesCount && notesCount > 0 ? notesCount : undefined,
    },
  ];

  const primaryMobileModes = modes.slice(0, 2);
  const overflowMobileModes = modes.slice(2);
  const isOverflowActive = overflowMobileModes.some((m) => m.id === activeTab);

  return (
    <>
      {/* Tablet & Desktop Segmented Lesson Mode Toolbar (44px interactive controls) */}
      <nav
        aria-label="Lesson learning modes"
        role="tablist"
        className="hidden md:inline-flex items-center gap-1 rounded-[13px] border border-[#243840] bg-[#080F13] p-1"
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
                className={`relative flex h-11 min-w-[44px] items-center justify-center rounded-[9px] px-3 xl:px-3.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35B4A5] cursor-pointer ${
                  isActive
                    ? 'text-[#E8EFF1]'
                    : 'text-[#82939A] hover:text-[#E8EFF1] hover:bg-[#111F25]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'vidya-mode-capsule-pill'}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-[9px] border border-[#269B8D]/45 bg-[#15262D]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon
                    size={18}
                    className={isActive ? 'text-[#35B4A5]' : 'text-current'}
                  />
                  <span
                    className={`${
                      compact ? 'hidden 2xl:inline' : 'hidden lg:inline'
                    } tracking-[-0.01em] whitespace-nowrap`}
                  >
                    {mode.shortLabel}
                  </span>
                  {mode.count !== undefined && (
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-md px-1.5 font-mono text-[11px] font-semibold leading-none tabular-nums ${
                        isActive
                          ? 'bg-[#269B8D]/18 text-[#63C8B9] border border-[#269B8D]/35'
                          : 'bg-[#111F25] text-[#B3C0C5] border border-[#243840]'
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
                  className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#30464D] bg-[#0A1419] px-2.5 py-1 text-[11px] font-medium text-[#E8EFF1] shadow-lg"
                >
                  {fullLabel}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Mobile (< md) Grouped Controls + Overflow Menu */}
      <div className="flex md:hidden items-center gap-2" ref={mobileMoreRef}>
        <nav
          aria-label="Primary lesson modes"
          role="tablist"
          className="inline-flex items-center gap-1 rounded-[12px] border border-[#243840] bg-[#080F13] p-1"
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
                    ? 'bg-[#15262D] border border-[#269B8D]/45 text-[#E8EFF1]'
                    : 'text-[#B3C0C5] hover:bg-[#111F25]'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-[#35B4A5]' : 'text-current'} />
                <span className="text-[11.5px]">{mode.shortLabel}</span>
                {mode.count !== undefined && (
                  <span className="rounded bg-[#111F25] border border-[#243840] px-1.5 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums text-[#B3C0C5]">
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
                ? 'bg-[#15262D] border-[#269B8D]/45 text-[#63C8B9]'
                : 'bg-[#111F25] border-[#243840] text-[#B3C0C5] hover:bg-[#1A2D34]'
            }`}
          >
            <MoreHorizontal size={19} />
          </button>

          {mobileMoreOpen && (
            <div
              role="menu"
              aria-label="Additional lesson modes"
              className="absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-[#30464D] bg-[#0D181D] p-2 space-y-1 shadow-[0_18px_46px_rgba(3,9,13,0.78)]"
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
                        ? 'bg-[#15262D] border border-[#269B8D]/40 text-[#63C8B9]'
                        : 'text-[#B3C0C5] hover:bg-[#1A2D34] hover:text-[#E8EFF1]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon size={18} className={isActive ? 'text-[#35B4A5]' : 'text-[#82939A]'} />
                      <span>{mode.label}</span>
                    </span>
                    {mode.count !== undefined && (
                      <span className="rounded-md bg-[#111F25] border border-[#243840] px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#B3C0C5]">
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
