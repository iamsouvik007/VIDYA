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
  const r = 6.5;
  const circ = 2 * Math.PI * r;
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" className="-rotate-90 shrink-0" aria-hidden="true">
      <circle cx="8" cy="8" r={r} fill="none" stroke="rgba(148, 163, 184, 0.22)" strokeWidth="2" />
      <circle
        cx="8"
        cy="8"
        r={r}
        fill="none"
        stroke="#3B82F6"
        strokeWidth="2"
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
    <header className="min-h-[60px] py-2 bg-[#080D17] border-b border-[#1E293B]/75 px-3 sm:px-5 lg:px-6 flex items-center justify-between gap-3 shrink-0 select-none z-30">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        {!focusMode && (
          <button
            type="button"
            onClick={onToggleSidebar}
            title={sidebarOpen ? 'Hide curriculum sidebar' : 'Show curriculum sidebar'}
            aria-label={sidebarOpen ? 'Hide curriculum sidebar' : 'Show curriculum sidebar'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-transparent hover:bg-[#172033]/80 text-[#94A3B8] hover:text-[#F1F5F9] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] cursor-pointer shrink-0"
          >
            {sidebarOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
          </button>
        )}

        <Link to="/" className="flex items-center gap-2 shrink-0">
          <VidyaLogo size={22} showWordmark={true} wordmarkHeight={14} />
          <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-[#111827]/90 border border-[#1E293B] text-[9.5px] font-mono font-medium tracking-wider uppercase text-[#94A3B8]">
            Workspace
          </span>
        </Link>

        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="hidden lg:flex items-center gap-1.5 text-[11.5px] font-mono font-normal pl-3 border-l border-[#1E293B] min-w-0"
        >
          <Link to="/dashboard" className="text-[#94A3B8] hover:text-[#F1F5F9] transition-colors shrink-0">
            Dashboard
          </Link>
          <ChevronRight size={12} className="text-[#475569] shrink-0" />
          <Link to="/learn" className="text-[#94A3B8] hover:text-[#F1F5F9] transition-colors shrink-0">
            Learn
          </Link>
          <ChevronRight size={12} className="text-[#475569] shrink-0" />
          <button
            type="button"
            onClick={onSelectSubjectOverview}
            className="text-[#94A3B8] hover:text-[#60A5FA] transition-colors shrink-0 cursor-pointer"
          >
            {subjectTitle}
          </button>
          <ChevronRight size={12} className="text-[#475569] shrink-0 hidden xl:block" />
          <span className="text-[#64748B] truncate hidden xl:block max-w-[155px]">{moduleTitle}</span>
          <ChevronRight size={12} className="text-[#475569] shrink-0" />
          <span className="text-[#F1F5F9] font-medium truncate max-w-[180px] lg:max-w-[230px]">
            {lessonTitle}
          </span>
        </nav>
      </div>

      {/* Linear/Raycast-Inspired Minimal Floating Control Group */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* 1. Reading Progress Pill — Electric Blue Ring (Emerald when completed) */}
        <div
          aria-label={isCompleted ? 'Lesson completed' : `Reading progress: ${lessonProgressPct}% read`}
          className={`hidden sm:inline-flex h-10 items-center gap-2 px-3.5 rounded-full text-xs font-mono font-medium tabular-nums transition-colors ${
            isCompleted
              ? 'bg-[#34D399]/12 border border-[#34D399]/30 text-[#6EE7B7]'
              : 'bg-[#0F172A]/85 border border-[#1E293B] text-[#94A3B8]'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 size={15} className="text-[#34D399] shrink-0" />
              <span>Completed</span>
            </>
          ) : (
            <>
              <ProgressRing pct={lessonProgressPct} />
              <span>
                <strong className="text-[#F1F5F9] font-semibold">{lessonProgressPct}%</strong>{' '}
                <span className="text-[#64748B]">read</span>
              </span>
            </>
          )}
        </div>

        {/* 2 & 3. Shared Translucent Capsule: Bookmark (Amber) + Fullscreen (Soft Blue) */}
        <div className="inline-flex items-center rounded-full bg-[#0F172A]/75 border border-[#1E293B]/90 p-0.5 gap-0.5">
          {/* Bookmark — muted Amber circular button */}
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
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] cursor-pointer ${
                isBookmarked
                  ? 'bg-[#F59E0B]/16 text-[#F59E0B]'
                  : 'bg-transparent text-[#F59E0B]/78 hover:bg-[#1E293B]/75 hover:text-[#FBBF24]'
              }`}
            >
              <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} className="transition-transform duration-150 hover:scale-105" />
            </button>
            {hoveredTip === 'bookmark' && (
              <div
                role="tooltip"
                className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#273449] bg-[#080D17]/95 px-2.5 py-1 text-[11px] font-medium text-[#F1F5F9] shadow-lg"
              >
                {isBookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
              </div>
            )}
          </div>

          {/* Subtle vertical hairline separator */}
          <span aria-hidden="true" className="h-4 w-px bg-[#1E293B]" />

          {/* Fullscreen / Focus — soft Blue circular button */}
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
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] cursor-pointer ${
                focusMode
                  ? 'bg-[#3B82F6]/18 text-[#93C5FD]'
                  : 'bg-transparent text-[#60A5FA]/80 hover:bg-[#1E293B]/75 hover:text-[#93C5FD]'
              }`}
            >
              {focusMode ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
            {hoveredTip === 'focus' && (
              <div
                role="tooltip"
                className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#273449] bg-[#080D17]/95 px-2.5 py-1 text-[11px] font-medium text-[#F1F5F9] shadow-lg"
              >
                {focusMode ? 'Exit focus mode' : 'Focus mode'}
              </div>
            )}
          </div>
        </div>

        {/* 4. Back to Site — lightweight rounded pill */}
        <div className="relative">
          <Link
            to="/"
            onMouseEnter={() => setHoveredTip('site')}
            onMouseLeave={() => setHoveredTip((c) => (c === 'site' ? null : c))}
            onFocus={() => setHoveredTip('site')}
            onBlur={() => setHoveredTip((c) => (c === 'site' ? null : c))}
            aria-label="Back to Public Website"
            className="inline-flex h-10 min-w-[40px] items-center justify-center gap-1.5 px-3 sm:px-3.5 rounded-full bg-[#0F172A]/82 hover:bg-[#172033] border border-[#1E293B]/90 hover:border-[#334155] text-xs font-medium text-[#CBD5E1] hover:text-[#F1F5F9] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
          >
            <ArrowLeft size={15} className="text-[#94A3B8]" />
            <span className="hidden md:inline">Site</span>
          </Link>
          {hoveredTip === 'site' && (
            <div
              role="tooltip"
              className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#273449] bg-[#080D17]/95 px-2.5 py-1 text-[11px] font-medium text-[#F1F5F9] shadow-lg"
            >
              Back to Public Website
            </div>
          )}
        </div>

        {/* 5. User Profile — circular dark indigo control with subtle Violet icon */}
        <div className="relative">
          <Link
            to="/dashboard"
            onMouseEnter={() => setHoveredTip('profile')}
            onMouseLeave={() => setHoveredTip((c) => (c === 'profile' ? null : c))}
            onFocus={() => setHoveredTip('profile')}
            onBlur={() => setHoveredTip((c) => (c === 'profile' ? null : c))}
            aria-label="Student Dashboard Profile"
            className="inline-flex h-10 w-10 rounded-full bg-[#16152F]/90 hover:bg-[#201D42] border border-[#6366F1]/32 hover:border-[#8B5CF6]/55 items-center justify-center text-[#A78BFA] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
          >
            <User size={16} />
          </Link>
          {hoveredTip === 'profile' && (
            <div
              role="tooltip"
              className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#273449] bg-[#080D17]/95 px-2.5 py-1 text-[11px] font-medium text-[#F1F5F9] shadow-lg"
            >
              Student Dashboard
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
