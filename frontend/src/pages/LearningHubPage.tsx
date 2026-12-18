import React, { useState } from 'react';
import { BookOpen, Search, Info, X } from 'lucide-react';
import StudentLayout from '../components/dashboard/StudentLayout';
import SubjectLibrary from '../components/learning/SubjectLibrary';
import { SUBJECTS_CATALOG, type SubjectItem } from '../data/subjectsCatalog';
import { useLearningProgress } from '../services/learningProgress';

export default function LearningHubPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState<'all' | 'available' | 'upcoming'>('all');
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const { totalLessons, completedCount, overallProgressPct } = useLearningProgress();

  const availableCount = SUBJECTS_CATALOG.filter((s) => s.status === 'unlocked').length;
  const upcomingCount = SUBJECTS_CATALOG.length - availableCount;

  const filteredSubjects = SUBJECTS_CATALOG.filter((subj) => {
    const matchesStatus =
      availabilityFilter === 'all' ||
      (availabilityFilter === 'available' ? subj.status === 'unlocked' : subj.status !== 'unlocked');
    if (!matchesStatus) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      subj.title.toLowerCase().includes(q) ||
      subj.code.toLowerCase().includes(q) ||
      subj.subtitle.toLowerCase().includes(q)
    );
  });

  const handleLockedClick = (subject: SubjectItem) => {
    setLockedNotice(
      `${subject.title} (${subject.code}) is Coming Soon. Currently only Operating Systems (CS-301) is unlocked.`
    );
  };

  return (
    <StudentLayout
      activeModule="learn"
      breadcrumbs={[{ label: 'Learn' }, { label: 'Choose Your Subject' }]}
      canvasClassName="app-workspace-bg"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-9 space-y-7">
        <div className="space-y-6 pb-6 border-b border-[#1C2633]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0B1017] border border-[#1C2633] text-[11px] font-mono font-medium uppercase tracking-wider text-[#6FB2AE]">
                <BookOpen size={13.5} />
                <span>Learning Hub · Digital Library</span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#EEF2F6] tracking-tight">
                Choose Your Subject
              </h1>

              <p className="text-sm sm:text-[15px] text-[#95A2B0] leading-relaxed">
                Browse the Computer Science textbook collection and open your active study workspace.
              </p>
            </div>

            <div className="relative w-full lg:w-[340px] shrink-0">
              <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6C7A89]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter subjects or code (e.g. CS-301)..."
                aria-label="Filter subjects by name or course code"
                className="w-full h-11 pl-10 pr-9 rounded-xl bg-[#0B1017] border border-[#1C2633] text-xs text-[#EEF2F6] placeholder-[#4E5A68] focus:outline-hidden focus:border-[#6FB2AE] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear subject search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#6C7A89] hover:text-[#EEF2F6] hover:bg-[#151E2C] transition-colors cursor-pointer"
                >
                  <X size={13.5} />
                </button>
              )}
            </div>
          </div>

          {/* Filter pills + live library count */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#05080C] border border-[#1C2633]" role="tablist" aria-label="Filter subjects by availability">
              {([
                { id: 'all', label: 'All Subjects', count: SUBJECTS_CATALOG.length },
                { id: 'available', label: 'Available', count: availableCount },
                { id: 'upcoming', label: 'Coming Soon', count: upcomingCount },
              ] as const).map((tab) => {
                const active = availabilityFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setAvailabilityFilter(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11.5px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#101722] border border-[#273545] text-[#EEF2F6]'
                        : 'border border-transparent text-[#6C7A89] hover:text-[#CBD3DC]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className={`font-mono text-[10px] tabular-nums ${active ? 'text-[#6FB2AE]' : 'text-[#4E5A68]'}`}>
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-[11px] font-mono text-[#6C7A89] tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6FB2AE]" aria-hidden="true" />
                <span>{availableCount} unlocked</span>
              </span>
              <span className="text-[#273545]">·</span>
              <span>{upcomingCount} in development</span>
            </div>
          </div>
        </div>

        {/* Locked Subject Notification Banner */}
        {lockedNotice && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#0B1017] border border-[#CCA068]/38 text-xs text-[#CBD3DC]"
          >
            <div className="flex items-center gap-2.5">
              <Info size={15} className="text-[#CCA068] shrink-0" />
              <span>{lockedNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setLockedNotice(null)}
              aria-label="Dismiss notification"
              className="p-1 rounded-md text-[#6C7A89] hover:text-[#EEF2F6] cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {filteredSubjects.length === 0 ? (
          <div className="app-card rounded-2xl p-10 text-center space-y-3">
            <p className="text-sm font-medium text-[#EEF2F6]">
              No subjects match {searchQuery ? <>&ldquo;{searchQuery}&rdquo;</> : 'the current filter'}
            </p>
            <p className="text-xs text-[#6C7A89]">
              Try searching for Operating Systems or course codes like CS-301.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setAvailabilityFilter('all');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#101722] border border-[#273545] text-xs font-medium text-[#CBD3DC] hover:text-[#EEF2F6] hover:border-[#6FB2AE]/45 transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <SubjectLibrary
            subjects={filteredSubjects}
            completedCount={completedCount}
            totalLessons={totalLessons}
            overallProgressPct={overallProgressPct}
            onLockedClick={handleLockedClick}
          />
        )}
      </div>
    </StudentLayout>
  );
}
