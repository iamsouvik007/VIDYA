import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PanelLeftClose,
  PanelLeftOpen,
  ArrowLeft,
  Bookmark,
  Maximize2,
  Minimize2,
  ChevronRight,
  User,
  CheckCircle2,
} from 'lucide-react';
import VidyaLogo from '../ui/VidyaLogo';

interface LearningWorkspaceHeaderProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  subjectTitle: string;
  moduleTitle: string;
  lessonTitle: string;
  lessonProgressPct: number;
  isCompleted: boolean;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  focusMode: boolean;
  onToggleFocusMode: () => void;
  onSelectSubjectOverview: () => void;
}

function ProgressRing({ pct }: { pct: number }) {
  const clamped = Math.max(0, Math.min(100, pct));
  const r = 7;
  const circ = 2 * Math.PI * r;
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" className="-rotate-90 shrink-0" aria-hidden="true">
      <circle cx="9" cy="9" r={r} fill="none" stroke="rgba(108, 122, 137, 0.24)" strokeWidth="2.2" />
      <circle
        cx="9"
        cy="9"
        r={r}
        fill="none"
        stroke="#6FB2AE"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={circ * (1 - clamped / 100)}
      />
    </svg>
  );
}

export default function LearningWorkspaceHeader({
  sidebarOpen,
  onToggleSidebar,
  subjectTitle,
  moduleTitle,
  lessonTitle,
  lessonProgressPct,
  isCompleted,
  isBookmarked,
  onToggleBookmark,
  focusMode,
  onToggleFocusMode,
  onSelectSubjectOverview,
}: LearningWorkspaceHeaderProps) {
  const [hoveredTip, setHoveredTip] = useState<string | null>(null);

  return (
    <header className="min-h-[64px] py-2 bg-[#05080C] border-b border-[#1C2633] px-3 sm:px-5 lg:px-6 flex items-center justify-between gap-3 shrink-0 select-none z-30">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        {!focusMode && (
          <button
            type="button"
            onClick={onToggleSidebar}
            title={sidebarOpen ? 'Hide curriculum sidebar' : 'Show curriculum sidebar'}
            aria-label={sidebarOpen ? 'Hide curriculum sidebar' : 'Show curriculum sidebar'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[11px] bg-[#111827] hover:bg-[#172033] text-[#94A3B8] hover:text-[#F8FAFC] border border-[#273449] hover:border-[#334155] transition-colors cursor-pointer shrink-0"
          >
            {sidebarOpen ? <PanelLeftClose size={19} /> : <PanelLeftOpen size={19} />}
          </button>
        )}

        <Link to="/" className="flex items-center gap-2 shrink-0">
          <VidyaLogo size={22} showWordmark={true} wordmarkHeight={14} />
          <span className="hidden sm:inline-block px-2 py-0.5 rounded-md bg-[#111827] border border-[#273449] text-[10px] font-mono font-medium tracking-wider uppercase text-[#94A3B8]">
            Workspace
          </span>
        </Link>

        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="hidden md:flex items-center gap-1.5 text-[11.5px] font-mono font-normal pl-3 border-l border-[#273449] min-w-0"
        >
          <Link to="/dashboard" className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors shrink-0">
            Dashboard
          </Link>
          <ChevronRight size={12} className="text-[#64748B] shrink-0" />
          <Link to="/learn" className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors shrink-0">
            Learn
          </Link>
          <ChevronRight size={12} className="text-[#64748B] shrink-0" />
          <button
            type="button"
            onClick={onSelectSubjectOverview}
            className="text-[#6C7A89] hover:text-[#6FB2AE] transition-colors shrink-0 cursor-pointer"
          >
            {subjectTitle}
          </button>
          <ChevronRight size={12} className="text-[#64748B] shrink-0 hidden xl:block" />
          <span className="text-[#94A3B8] truncate hidden xl:block max-w-[155px]">{moduleTitle}</span>
          <ChevronRight size={12} className="text-[#64748B] shrink-0" />
          <span className="text-[#F8FAFC] font-medium truncate max-w-[180px] lg:max-w-[230px]">
            {lessonTitle}
          </span>
        </nav>
      </div>

      {/* Multi-Accent Workspace Utilities (44px hit targets) */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* Reading Progress — Metallic Teal (Sage Green when completed) */}
        <div
          aria-label={isCompleted ? 'Lesson completed' : `Reading progress: ${lessonProgressPct}% read`}
          className={`hidden sm:inline-flex h-11 items-center gap-2 px-3.5 rounded-[11px] border text-xs font-mono font-medium tabular-nums ${isCompleted
            ? 'bg-[#72A386]/12 border-[#72A386]/38 text-[#94C0A6]'
            : 'bg-[#0B1017] border-[#1C2633] text-[#95A2B0]'
            }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 size={18} className="text-[#72A386] shrink-0" />
              <span>Completed</span>
            </>
          ) : (
            <>
              <ProgressRing pct={lessonProgressPct} />
              <span>
                <strong className="text-[#EEF2F6] font-semibold">{lessonProgressPct}%</strong>{' '}
                <span className="text-[#6C7A89]">read</span>
              </span>
            </>
          )}
        </div>

        {/* Bookmark — Brushed Brass Amber */}
        <div className="relative">
          <button
            type="button"
            onClick={onToggleBookmark}
            onMouseEnter={() => setHoveredTip('bookmark')}
            onMouseLeave={() => setHoveredTip((c) => (c === 'bookmark' ? null : c))}
            onFocus={() => setHoveredTip('bookmark')}
            onBlur={() => setHoveredTip((c) => (c === 'bookmark' ? null : c))}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
            aria-pressed={isBookmarked}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[11px] border transition-colors cursor-pointer ${isBookmarked
              ? 'bg-[#CCA068]/14 text-[#CCA068] border-[#CCA068]/46'
              : 'bg-[#0B1017] text-[#CCA068]/82 border-[#1C2633] hover:bg-[#101722] hover:text-[#CCA068] hover:border-[#CCA068]/42'
              }`}
          >
            <Bookmark size={18} fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>
          {hoveredTip === 'bookmark' && (
            <div
              role="tooltip"
              className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#273545] bg-[#05080C] px-2.5 py-1 text-[11px] font-medium text-[#EEF2F6] shadow-lg"
            >
              {isBookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
            </div>
          )}
        </div>

        {/* Fullscreen / Focus — Steel Blue */}
        <div className="relative">
          <button
            type="button"
            onClick={onToggleFocusMode}
            onMouseEnter={() => setHoveredTip('focus')}
            onMouseLeave={() => setHoveredTip((c) => (c === 'focus' ? null : c))}
            onFocus={() => setHoveredTip('focus')}
            onBlur={() => setHoveredTip((c) => (c === 'focus' ? null : c))}
            aria-label={focusMode ? 'Exit fullscreen focus mode' : 'Enter fullscreen focus mode'}
            aria-pressed={focusMode}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[11px] border transition-colors cursor-pointer ${focusMode
              ? 'bg-[#6D98BC]/16 text-[#96B9D6] border-[#6D98BC]/46'
              : 'bg-[#0B1017] text-[#6D98BC]/82 border-[#1C2633] hover:bg-[#101722] hover:text-[#96B9D6] hover:border-[#6D98BC]/42'
              }`}
          >
            {focusMode ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>
          {hoveredTip === 'focus' && (
            <div
              role="tooltip"
              className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#334155] bg-[#080B14] px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC] shadow-lg"
            >
              {focusMode ? 'Exit focus mode' : 'Focus mode'}
            </div>
          )}
        </div>

        {/* Back to Site — Neutral Obsidian */}
        <div className="relative">
          <Link
            to="/"
            onMouseEnter={() => setHoveredTip('site')}
            onMouseLeave={() => setHoveredTip((c) => (c === 'site' ? null : c))}
            onFocus={() => setHoveredTip('site')}
            onBlur={() => setHoveredTip((c) => (c === 'site' ? null : c))}
            aria-label="Back to Public Website"
            className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 px-2.5 sm:px-3.5 rounded-[11px] bg-[#111827] hover:bg-[#172033] border border-[#273449] hover:border-[#334155] text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="hidden md:inline">Site</span>
          </Link>
          {hoveredTip === 'site' && (
            <div
              role="tooltip"
              className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#334155] bg-[#080B14] px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC] shadow-lg"
            >
              Back to Public Website
            </div>
          )}
        </div>

        {/* User Profile — Muted Violet */}
        <div className="relative">
          <Link
            to="/dashboard"
            onMouseEnter={() => setHoveredTip('profile')}
            onMouseLeave={() => setHoveredTip((c) => (c === 'profile' ? null : c))}
            onFocus={() => setHoveredTip('profile')}
            onBlur={() => setHoveredTip((c) => (c === 'profile' ? null : c))}
            aria-label="Student Dashboard Profile"
            className="inline-flex h-11 w-11 rounded-[11px] bg-[#111827] hover:bg-[#172033] border border-[#273449] hover:border-[#8B5CF6]/45 items-center justify-center text-[#8B5CF6] transition-colors"
          >
            <User size={18} />
          </Link>
          {hoveredTip === 'profile' && (
            <div
              role="tooltip"
              className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#334155] bg-[#080B14] px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC] shadow-lg"
            >
              Student Dashboard
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
