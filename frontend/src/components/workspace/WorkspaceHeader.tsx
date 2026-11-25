import React from 'react';
import { Link } from 'react-router-dom';
import {
  PanelLeftClose,
  PanelLeftOpen,
  ArrowLeft,
  Bookmark,
  Maximize2,
  Minimize2,
} from 'lucide-react';

interface WorkspaceHeaderProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  subjectTitle: string;
  moduleTitle: string;
  lessonTitle: string;
  lessonId: string;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  focusMode: boolean;
  onToggleFocusMode: () => void;
}

export default function WorkspaceHeader({
  sidebarOpen,
  onToggleSidebar,
  subjectTitle,
  moduleTitle,
  lessonTitle,
  isBookmarked,
  onToggleBookmark,
  focusMode,
  onToggleFocusMode,
}: WorkspaceHeaderProps) {
  return (
    <header className="h-14 bg-[#0D1415] border-b border-[rgba(150,190,185,0.13)] px-4 flex items-center justify-between shrink-0 select-none">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          className="p-1.5 rounded-lg text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#142021] border border-[rgba(150,190,185,0.14)] transition-colors cursor-pointer"
        >
          {sidebarOpen ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
        </button>

        <Link
          to="/learn"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#142021] transition-colors"
        >
          <ArrowLeft size={13} />
          <span>Subjects</span>
        </Link>

        <div className="h-4 w-px bg-[rgba(150,190,185,0.16)] hidden sm:block" />

        <div className="flex items-center gap-1.5 text-xs truncate">
          <span className="text-[#748483] font-mono hidden md:inline">{subjectTitle}</span>
          <span className="text-[#515F5E] hidden md:inline">/</span>
          <span className="text-[#A3B1B0] truncate hidden lg:inline">{moduleTitle}</span>
          <span className="text-[#515F5E] hidden lg:inline">/</span>
          <span className="text-[#36E0CC] font-semibold truncate">{lessonTitle}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onToggleBookmark}
          title={isBookmarked ? 'Bookmarked' : 'Bookmark this lesson'}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
            isBookmarked
              ? 'bg-[#142021] text-[#36E0CC] border-[rgba(32,201,183,0.38)]'
              : 'text-[#A3B1B0] border-[rgba(150,190,185,0.14)] hover:text-[#F5F7F7] hover:bg-[#142021]'
          }`}
        >
          <Bookmark size={13} fill={isBookmarked ? 'currentColor' : 'none'} />
          <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Bookmark'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleFocusMode}
          title={focusMode ? 'Exit focus mode' : 'Enter focus mode'}
          className="p-1.5 rounded-lg text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#142021] border border-[rgba(150,190,185,0.14)] transition-colors cursor-pointer"
        >
          {focusMode ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>

        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#101819] border border-[rgba(150,190,185,0.14)] text-[11px] font-mono text-[#748483]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#20C9B7]" />
          <span>In Progress</span>
        </div>
      </div>
    </header>
  );
}
