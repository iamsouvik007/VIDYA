import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Search,
  Bookmark,
  Lock,
} from 'lucide-react';
import { SubjectWorkspaceManifest, LessonItem, ModuleItem } from './workspaceManifest';

interface LessonSidebarProps {
  manifest: SubjectWorkspaceManifest;
  activeLessonId: string;
  onSelectLesson: (lesson: LessonItem, moduleTitle: string) => void;
  bookmarkedLessons: Set<string>;
  onToggleBookmark: (lessonId: string) => void;
}

export default function LessonSidebar({
  manifest,
  activeLessonId,
  onSelectLesson,
  bookmarkedLessons,
  onToggleBookmark,
}: LessonSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'module-01': true,
    'module-02': false,
    'module-03': false,
    'module-04': false,
  });

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  const filteredModules = manifest.modules
    .map((mod) => {
      const filteredLessons = mod.lessons.filter(
        (lesson) =>
          lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lesson.lessonNumber.includes(searchQuery)
      );
      return {
        ...mod,
        lessons: filteredLessons,
      };
    })
    .filter((mod) => mod.lessons.length > 0 || searchQuery === '');

  const totalLessons = manifest.modules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <aside className="w-80 shrink-0 bg-[#0D1415] border-r border-[rgba(150,190,185,0.13)] flex flex-col h-full select-none">
      <div className="p-4 border-b border-[rgba(150,190,185,0.13)] space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-sm bg-[#20C9B7]/15 text-[#36E0CC] border border-[rgba(32,201,183,0.3)] font-bold">
                {manifest.subjectCode}
              </span>
              <span className="text-[11px] font-mono text-[#748483]">CURRICULUM</span>
            </div>
            <h2 className="font-display font-bold text-sm text-[#F5F7F7] mt-1">
              {manifest.subjectTitle}
            </h2>
          </div>
          <div className="text-right">
            <span className="text-xs font-mono font-bold text-[#20C9B7]">0%</span>
            <div className="text-[10px] font-mono text-[#748483]">0 / {totalLessons} Completed</div>
          </div>
        </div>

        <div className="w-full h-1.5 bg-[#142021] rounded-full overflow-hidden border border-[rgba(150,190,185,0.12)]">
          <div className="h-full bg-gradient-to-r from-[#0D9488] to-[#20C9B7] w-0 transition-all duration-300" />
        </div>

        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#748483]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lessons..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#080D0E] border border-[rgba(150,190,185,0.15)] text-xs text-[#F5F7F7] placeholder-[#748483] focus:outline-hidden focus:border-[#20C9B7] transition-colors"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filteredModules.map((moduleItem: ModuleItem) => {
          const isExpanded = !!expandedModules[moduleItem.id] || searchQuery.length > 0;

          return (
            <div
              key={moduleItem.id}
              className="rounded-xl border border-[rgba(150,190,185,0.12)] bg-[#101819]/75 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleModule(moduleItem.id)}
                className="w-full px-3 py-2.5 flex items-center justify-between text-left hover:bg-[#142021] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  {isExpanded ? (
                    <ChevronDown size={14} className="text-[#20C9B7] shrink-0" />
                  ) : (
                    <ChevronRight size={14} className="text-[#748483] shrink-0" />
                  )}
                  <div className="truncate">
                    <span className="text-[10px] font-mono text-[#748483] block leading-none">
                      {moduleItem.moduleNumber}
                    </span>
                    <span className="font-display font-bold text-xs text-[#F5F7F7] truncate block mt-0.5">
                      {moduleItem.title}
                    </span>
                  </div>
                </div>

                <span className="text-[10px] font-mono text-[#748483] shrink-0 pl-2">
                  {moduleItem.lessons.length}
                </span>
              </button>

              {isExpanded && (
                <div className="border-t border-[rgba(150,190,185,0.11)] px-1 py-1 space-y-0.5 bg-[#080D0E]/70">
                  {moduleItem.lessons.map((lesson: LessonItem) => {
                    const isActive = lesson.id === activeLessonId;
                    const isBookmarked = bookmarkedLessons.has(lesson.id);

                    return (
                      <div
                        key={lesson.id}
                        className={`group flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-all ${
                          isActive
                            ? 'bg-[#142021] text-[#F5F7F7] border border-[rgba(32,201,183,0.38)] shadow-xs'
                            : 'text-[#A3B1B0] hover:bg-[#101819] hover:text-[#F5F7F7]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectLesson(lesson, moduleItem.title)}
                          className="flex items-center gap-2 flex-1 text-left min-w-0 cursor-pointer"
                        >
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                              isActive
                                ? 'border-[#20C9B7] text-[#20C9B7]'
                                : 'border-[rgba(150,190,185,0.2)] text-[#748483]'
                            }`}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          </span>

                          <span className="truncate font-medium">
                            <span className="font-mono text-[10px] opacity-70 mr-1.5">
                              {lesson.lessonNumber}.
                            </span>
                            {lesson.title}
                          </span>
                        </button>

                        <button
                          type="button"
                          title={isBookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleBookmark(lesson.id);
                          }}
                          className={`p-1 rounded-sm shrink-0 transition-colors cursor-pointer ${
                            isBookmarked
                              ? 'text-[#36E0CC]'
                              : 'text-[#515F5E] hover:text-[#A3B1B0]'
                          }`}
                        >
                          <Bookmark size={13} fill={isBookmarked ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        <div className="pt-2 space-y-1.5">
          <div className="px-2 text-[10px] font-mono uppercase text-[#515F5E]">
            Upcoming Modules
          </div>

          {[
            { id: 'mod-dist', title: 'Distributed Systems & Clusters' },
            { id: 'mod-sec', title: 'Kernel Security & Sandboxing' },
          ].map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-[#748483] bg-[#080D0E] border border-[rgba(150,190,185,0.1)] opacity-60 cursor-not-allowed"
            >
              <div className="flex items-center gap-2 truncate">
                <Lock size={12} className="shrink-0 text-[#515F5E]" />
                <span className="truncate">{item.title}</span>
              </div>
              <span className="text-[9px] font-mono text-[#515F5E]">SOON</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
