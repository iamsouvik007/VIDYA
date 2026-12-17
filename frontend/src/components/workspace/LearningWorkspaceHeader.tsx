import React from 'react';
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
  return (
    <header className="h-13 bg-[#050606]/95 backdrop-blur-md border-b border-white/[0.06] px-3 sm:px-5 flex items-center justify-between gap-3 shrink-0 select-none z-30">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        {!focusMode && (
          <button
            type="button"
            onClick={onToggleSidebar}
            title={sidebarOpen ? 'Hide curriculum sidebar' : 'Show curriculum sidebar'}
            aria-label={sidebarOpen ? 'Hide curriculum sidebar' : 'Show curriculum sidebar'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#8E9F9E] hover:text-[#F5F7F7] hover:bg-white/[0.04] border border-white/[0.08] transition-colors cursor-pointer shrink-0"
          >
            {sidebarOpen ? <PanelLeftClose size={15} /> : <PanelLeftOpen size={15} />}
          </button>
        )}

        <Link to="/" className="flex items-center gap-2 shrink-0">
          <VidyaLogo size={21} showWordmark={true} wordmarkHeight={13} />
          <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-white/[0.03] border border-white/[0.08] text-[9px] font-mono font-normal tracking-wider uppercase text-[#748483]">
            Workspace
          </span>
        </Link>

        {/* Functional Breadcrumb Hierarchy */}
        <nav
          aria-label="Breadcrumb"
          className="hidden md:flex items-center gap-1.5 text-[11px] font-mono font-normal pl-3 border-l border-white/[0.07] min-w-0"
        >
          <Link to="/dashboard" className="text-[#748483] hover:text-[#E2ECEB] transition-colors shrink-0">
            Dashboard
          </Link>
          <ChevronRight size={11} className="text-[#3E4B4A] shrink-0" />
          <Link to="/learn" className="text-[#748483] hover:text-[#E2ECEB] transition-colors shrink-0">
            Learn
          </Link>
          <ChevronRight size={11} className="text-[#3E4B4A] shrink-0" />
          <button
            type="button"
            onClick={onSelectSubjectOverview}
            className="text-[#748483] hover:text-[#36E0CC] transition-colors shrink-0 cursor-pointer"
          >
            {subjectTitle}
          </button>
          <ChevronRight size={11} className="text-[#3E4B4A] shrink-0 hidden xl:block" />
          <span className="text-[#5B6968] truncate hidden xl:block max-w-[165px]">{moduleTitle}</span>
          <ChevronRight size={11} className="text-[#3E4B4A] shrink-0" />
          <span className="text-[#36E0CC] font-medium truncate max-w-[200px] lg:max-w-[250px]">
            {lessonTitle}
          </span>
        </nav>
      </div>

      {/* Far-Right Workspace Utility Corner */}
      <div className="flex items-center gap-1.5 shrink-0">
        <div
          className={`hidden sm:inline-flex h-8 items-center gap-1.5 px-2.5 rounded-lg border text-[11px] font-mono font-normal tabular-nums ${
            isCompleted
              ? 'bg-[#34D399]/10 border-[#34D399]/25 text-[#6EE7B7]'
              : 'bg-[#0A0D0E] border-white/[0.08] text-[#8E9F9E]'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 size={12} />
              <span>Completed</span>
            </>
          ) : (
            <span>{lessonProgressPct}% read</span>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleBookmark}
          title={isBookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
          aria-pressed={isBookmarked}
          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
            isBookmarked
              ? 'bg-[#20C9B7]/12 text-[#36E0CC] border-[#20C9B7]/35'
              : 'bg-[#0A0D0E] text-[#8E9F9E] border-white/[0.08] hover:text-[#F5F7F7] hover:border-white/[0.16]'
          }`}
        >
          <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
        </button>

        <button
          type="button"
          onClick={onToggleFocusMode}
          title={focusMode ? 'Exit focus mode' : 'Focus mode'}
          aria-label={focusMode ? 'Exit focus mode' : 'Focus mode'}
          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
            focusMode
              ? 'bg-[#20C9B7]/12 text-[#36E0CC] border-[#20C9B7]/35'
              : 'bg-[#0A0D0E] text-[#8E9F9E] border-white/[0.08] hover:text-[#F5F7F7] hover:border-white/[0.16]'
          }`}
        >
          {focusMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
        </button>

        <Link
          to="/"
          title="Public Website"
          aria-label="Public Website"
          className="hidden md:inline-flex h-8 items-center gap-1 px-2.5 rounded-lg bg-[#0A0D0E] border border-white/[0.08] text-[11px] font-normal text-[#8E9F9E] hover:text-[#F5F7F7] hover:border-white/[0.16] transition-colors"
        >
          <ArrowLeft size={12} />
          <span>Site</span>
        </Link>

        <Link
          to="/dashboard"
          title="Student Dashboard"
          aria-label="Student Dashboard"
          className="inline-flex h-8 w-8 rounded-full bg-[#0A0D0E] border border-white/[0.12] hover:border-[#20C9B7]/45 items-center justify-center text-[#20C9B7] transition-colors"
        >
          <User size={13.5} />
        </Link>
      </div>
    </header>
  );
}
