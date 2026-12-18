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
      <circle cx="9" cy="9" r={r} fill="none" stroke="rgba(130, 147, 154, 0.25)" strokeWidth="2.2" />
      <circle
        cx="9"
        cy="9"
        r={r}
        fill="none"
        stroke="#35B4A5"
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
    <header className="min-h-[64px] py-2 bg-[#0A1419] border-b border-[#243840] px-3 sm:px-5 lg:px-6 flex items-center justify-between gap-3 shrink-0 select-none z-30">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        {!focusMode && (
          <button
            type="button"
            onClick={onToggleSidebar}
            title={sidebarOpen ? 'Hide curriculum sidebar' : 'Show curriculum sidebar'}
            aria-label={sidebarOpen ? 'Hide curriculum sidebar' : 'Show curriculum sidebar'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[11px] bg-[#111F25] hover:bg-[#1A2D34] text-[#B3C0C5] hover:text-[#E8EFF1] border border-[#243840] hover:border-[#30464D] transition-colors cursor-pointer shrink-0"
          >
            {sidebarOpen ? <PanelLeftClose size={19} /> : <PanelLeftOpen size={19} />}
          </button>
        )}

        <Link to="/" className="flex items-center gap-2 shrink-0">
          <VidyaLogo size={22} showWordmark={true} wordmarkHeight={14} />
          <span className="hidden sm:inline-block px-2 py-0.5 rounded-md bg-[#111F25] border border-[#243840] text-[10px] font-mono font-medium tracking-wider uppercase text-[#82939A]">
            Workspace
          </span>
        </Link>

        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="hidden md:flex items-center gap-1.5 text-[11.5px] font-mono font-normal pl-3 border-l border-[#243840] min-w-0"
        >
          <Link to="/dashboard" className="text-[#82939A] hover:text-[#E8EFF1] transition-colors shrink-0">
            Dashboard
          </Link>
          <ChevronRight size={12} className="text-[#627178] shrink-0" />
          <Link to="/learn" className="text-[#82939A] hover:text-[#E8EFF1] transition-colors shrink-0">
            Learn
          </Link>
          <ChevronRight size={12} className="text-[#627178] shrink-0" />
          <button
            type="button"
            onClick={onSelectSubjectOverview}
            className="text-[#82939A] hover:text-[#63C8B9] transition-colors shrink-0 cursor-pointer"
          >
            {subjectTitle}
          </button>
          <ChevronRight size={12} className="text-[#627178] shrink-0 hidden xl:block" />
          <span className="text-[#82939A] truncate hidden xl:block max-w-[155px]">{moduleTitle}</span>
          <ChevronRight size={12} className="text-[#627178] shrink-0" />
          <span className="text-[#63C8B9] font-medium truncate max-w-[180px] lg:max-w-[230px]">
            {lessonTitle}
          </span>
        </nav>
      </div>

      {/* Workspace Utilities Group (44px consistent hit targets) */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <div
          aria-label={isCompleted ? 'Lesson completed' : `Reading progress: ${lessonProgressPct}% read`}
          className={`hidden sm:inline-flex h-11 items-center gap-2 px-3.5 rounded-[11px] border text-xs font-mono font-medium tabular-nums ${
            isCompleted
              ? 'bg-[#269B8D]/16 border-[#269B8D]/45 text-[#63C8B9]'
              : 'bg-[#111F25] border-[#243840] text-[#B3C0C5]'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 size={18} className="text-[#35B4A5] shrink-0" />
              <span>Completed</span>
            </>
          ) : (
            <>
              <ProgressRing pct={lessonProgressPct} />
              <span>
                <strong className="text-[#E8EFF1] font-semibold">{lessonProgressPct}%</strong>{' '}
                <span className="text-[#82939A]">read</span>
              </span>
            </>
          )}
        </div>

        {/* Bookmark */}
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
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[11px] border transition-colors cursor-pointer ${
              isBookmarked
                ? 'bg-[#15262D] text-[#63C8B9] border-[#269B8D]/55'
                : 'bg-[#111F25] text-[#B3C0C5] border-[#243840] hover:bg-[#1A2D34] hover:text-[#E8EFF1] hover:border-[#30464D]'
            }`}
          >
            <Bookmark size={18} fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>
          {hoveredTip === 'bookmark' && (
            <div
              role="tooltip"
              className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#30464D] bg-[#0A1419] px-2.5 py-1 text-[11px] font-medium text-[#E8EFF1] shadow-lg"
            >
              {isBookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
            </div>
          )}
        </div>

        {/* Fullscreen / Focus */}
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
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[11px] border transition-colors cursor-pointer ${
              focusMode
                ? 'bg-[#15262D] text-[#63C8B9] border-[#269B8D]/55'
                : 'bg-[#111F25] text-[#B3C0C5] border-[#243840] hover:bg-[#1A2D34] hover:text-[#E8EFF1] hover:border-[#30464D]'
            }`}
          >
            {focusMode ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>
          {hoveredTip === 'focus' && (
            <div
              role="tooltip"
              className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#30464D] bg-[#0A1419] px-2.5 py-1 text-[11px] font-medium text-[#E8EFF1] shadow-lg"
            >
              {focusMode ? 'Exit focus mode' : 'Focus mode'}
            </div>
          )}
        </div>

        {/* Back to Site */}
        <div className="relative">
          <Link
            to="/"
            onMouseEnter={() => setHoveredTip('site')}
            onMouseLeave={() => setHoveredTip((c) => (c === 'site' ? null : c))}
            onFocus={() => setHoveredTip('site')}
            onBlur={() => setHoveredTip((c) => (c === 'site' ? null : c))}
            aria-label="Back to Public Website"
            className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 px-2.5 sm:px-3.5 rounded-[11px] bg-[#111F25] hover:bg-[#1A2D34] border border-[#243840] hover:border-[#30464D] text-xs font-medium text-[#B3C0C5] hover:text-[#E8EFF1] transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="hidden md:inline">Site</span>
          </Link>
          {hoveredTip === 'site' && (
            <div
              role="tooltip"
              className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#30464D] bg-[#0A1419] px-2.5 py-1 text-[11px] font-medium text-[#E8EFF1] shadow-lg"
            >
              Back to Public Website
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative">
          <Link
            to="/dashboard"
            onMouseEnter={() => setHoveredTip('profile')}
            onMouseLeave={() => setHoveredTip((c) => (c === 'profile' ? null : c))}
            onFocus={() => setHoveredTip('profile')}
            onBlur={() => setHoveredTip((c) => (c === 'profile' ? null : c))}
            aria-label="Student Dashboard Profile"
            className="inline-flex h-11 w-11 rounded-[11px] bg-[#15262D] hover:bg-[#1A2D34] border border-[#30464D] hover:border-[#269B8D]/55 items-center justify-center text-[#35B4A5] transition-colors"
          >
            <User size={18} />
          </Link>
          {hoveredTip === 'profile' && (
            <div
              role="tooltip"
              className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#30464D] bg-[#0A1419] px-2.5 py-1 text-[11px] font-medium text-[#E8EFF1] shadow-lg"
            >
              Student Dashboard
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
