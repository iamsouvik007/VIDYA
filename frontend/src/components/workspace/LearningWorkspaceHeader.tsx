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
    <header className="h-14 bg-[#0D1415]/95 backdrop-blur-md border-b border-[rgba(150,190,185,0.14)] px-3 sm:px-5 flex items-center justify-between gap-3 shrink-0 select-none z-30">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        {!focusMode && (
          <button
            type="button"
            onClick={onToggleSidebar}
            title={sidebarOpen ? 'Hide curriculum sidebar' : 'Show curriculum sidebar'}
            aria-label={sidebarOpen ? 'Hide curriculum sidebar' : 'Show curriculum sidebar'}
            className="p-1.5 rounded-lg text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#142021] border border-[rgba(150,190,185,0.14)] transition-colors cursor-pointer shrink-0"
          >
            {sidebarOpen ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
          </button>
        )}

        <Link to="/" className="flex items-center gap-2 shrink-0">
          <VidyaLogo size={23} showWordmark={true} wordmarkHeight={14} />
          <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[9px] font-mono tracking-wider uppercase text-[#20C9B7] bg-[#20C9B7]/10 border border-[rgba(32,201,183,0.28)] font-bold">
            STUDENT APP
          </span>
        </Link>

        {/* Functional Breadcrumb Hierarchy */}
        <nav
          aria-label="Breadcrumb"
          className="hidden md:flex items-center gap-1.5 text-[11px] font-mono pl-3 border-l border-[rgba(150,190,185,0.14)] min-w-0"
        >
          <Link to="/dashboard" className="text-[#A3B1B0] hover:text-[#F5F7F7] transition-colors shrink-0">
            Dashboard
          </Link>
          <ChevronRight size={11} className="text-[#515F5E] shrink-0" />
          <Link to="/learn" className="text-[#A3B1B0] hover:text-[#F5F7F7] transition-colors shrink-0">
            Learn
          </Link>
          <ChevronRight size={11} className="text-[#515F5E] shrink-0" />
          <button
            type="button"
            onClick={onSelectSubjectOverview}
            className="text-[#A3B1B0] hover:text-[#36E0CC] transition-colors shrink-0 cursor-pointer"
          >
            {subjectTitle}
          </button>
          <ChevronRight size={11} className="text-[#515F5E] shrink-0 hidden xl:block" />
          <span className="text-[#748483] truncate hidden xl:block max-w-[170px]">{moduleTitle}</span>
          <ChevronRight size={11} className="text-[#515F5E] shrink-0" />
          <span className="text-[#36E0CC] font-semibold truncate max-w-[200px] lg:max-w-[260px]">
            {lessonTitle}
          </span>
        </nav>
      </div>

      {/* Right Workspace Controls */}
      <div className="flex items-center gap-2 shrink-0">
        <div
          className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-mono tabular-nums ${
            isCompleted
              ? 'bg-[#34D399]/10 border-[rgba(52,211,153,0.3)] text-[#34D399]'
              : 'bg-[#101819] border-[rgba(150,190,185,0.14)] text-[#A3B1B0]'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 size={12} />
              <span>Completed</span>
            </>
          ) : (
            <span>{lessonProgressPct}% Read</span>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleBookmark}
          title={isBookmarked ? 'Remove bookmark' : 'Bookmark this lesson'}
          aria-pressed={isBookmarked}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
            isBookmarked
              ? 'bg-[#142021] text-[#36E0CC] border-[rgba(32,201,183,0.38)]'
              : 'text-[#A3B1B0] border-[rgba(150,190,185,0.14)] hover:text-[#F5F7F7] hover:bg-[#142021]'
          }`}
        >
          <Bookmark size={13} fill={isBookmarked ? 'currentColor' : 'none'} />
          <span className="hidden lg:inline">{isBookmarked ? 'Saved' : 'Bookmark'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleFocusMode}
          title={focusMode ? 'Exit focus mode' : 'Enter focus mode'}
          aria-label={focusMode ? 'Exit focus mode' : 'Enter focus mode'}
          className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
            focusMode
              ? 'bg-[#20C9B7]/15 text-[#36E0CC] border-[rgba(32,201,183,0.4)]'
              : 'text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#142021] border-[rgba(150,190,185,0.14)]'
          }`}
        >
          {focusMode ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>

        <Link
          to="/"
          className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#101819] border border-[rgba(150,190,185,0.14)] text-[11px] font-medium text-[#A3B1B0] hover:text-[#F5F7F7] transition-colors"
        >
          <ArrowLeft size={12} />
          <span>Site</span>
        </Link>

        <Link
          to="/dashboard"
          title="Back to Student Dashboard"
          className="w-8 h-8 rounded-full bg-[#142021] border border-[rgba(32,201,183,0.3)] flex items-center justify-center text-[#20C9B7] hover:brightness-110 transition-all"
        >
          <User size={14} />
        </Link>
      </div>
    </header>
  );
}
