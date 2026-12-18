import React, { useState } from 'react';
import { BookOpen, Search, Info, X } from 'lucide-react';
import StudentLayout from '../components/dashboard/StudentLayout';
import SubjectLibrary from '../components/learning/SubjectLibrary';
import { SUBJECTS_CATALOG, type SubjectItem } from '../data/subjectsCatalog';
import { useLearningProgress } from '../services/learningProgress';

export default function LearningHubPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const { totalLessons, completedCount, overallProgressPct } = useLearningProgress();

  const filteredSubjects = SUBJECTS_CATALOG.filter(
    (subj) =>
      subj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subj.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subj.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLockedClick = (subject: SubjectItem) => {
    setLockedNotice(
      `${subject.title} (${subject.code}) is Coming Soon. Currently only Operating Systems (CS-301) is unlocked.`
    );
  };

  return (
    <StudentLayout
      activeModule="learn"
      breadcrumbs={[{ label: 'Learn' }, { label: 'Choose Your Subject' }]}
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-9 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#243840]">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#111F25] border border-[#243840] text-[11px] font-mono font-medium uppercase tracking-wider text-[#35B4A5]">
              <BookOpen size={13.5} />
              <span>Learning Hub · Digital Library</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#E8EFF1] tracking-tight">
              Choose Your Subject
            </h1>

            <p className="text-sm sm:text-[15px] text-[#B3C0C5] leading-relaxed">
              Browse the Computer Science textbook collection and open your active study workspace.
            </p>
          </div>

          <div className="relative w-full lg:w-[340px] shrink-0">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#82939A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter subjects or code (e.g. CS-301)..."
              aria-label="Filter subjects by name or course code"
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#111F25] border border-[#243840] text-xs text-[#E8EFF1] placeholder-[#82939A] focus:outline-hidden focus:border-[#269B8D] transition-colors"
            />
          </div>
        </div>

        {/* Locked Subject Notification Banner */}
        {lockedNotice && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#15262D] border border-[#D1965C]/40 text-xs text-[#E8EFF1]"
          >
            <div className="flex items-center gap-2.5">
              <Info size={15} className="text-[#D9A773] shrink-0" />
              <span>{lockedNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setLockedNotice(null)}
              aria-label="Dismiss notification"
              className="p-1 rounded-md text-[#B3C0C5] hover:text-[#E8EFF1] cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {filteredSubjects.length === 0 ? (
          <div className="app-card rounded-2xl p-10 text-center space-y-2">
            <p className="text-sm font-medium text-[#E8EFF1]">
              No subjects match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-xs text-[#82939A]">
              Try searching for Operating Systems or course codes like CS-301.
            </p>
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
