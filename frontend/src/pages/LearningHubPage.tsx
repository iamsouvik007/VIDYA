import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  ArrowRight,
  BookOpen,
  Search,
  Info,
  X,
  CheckCircle2,
} from 'lucide-react';
import StudentLayout from '../components/dashboard/StudentLayout';
import LiquidGlassCard from '../components/ui/LiquidGlassCard';
import { SUBJECTS_CATALOG, SubjectItem } from '../data/subjectsCatalog';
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
    <StudentLayout activeModule="learn" breadcrumbs={[{ label: 'Learn' }, { label: 'Choose Your Subject' }]}>
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142021] border border-[rgba(32,201,183,0.3)] text-xs font-mono text-[#20C9B7]">
            <BookOpen size={14} />
            <span>LEARNING HUB</span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F7F7] tracking-tight">
            Choose Your Subject
          </h1>

          <p className="text-sm sm:text-base text-[#A3B1B0] leading-relaxed">
            Explore your Computer Science subjects and continue your learning journey.
          </p>

          <div className="pt-2 relative max-w-md">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#748483]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter subjects by name or course code (e.g. CS-301)..."
              aria-label="Filter subjects by name or course code"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0D1415] border border-[rgba(150,190,185,0.16)] text-xs text-[#F5F7F7] placeholder-[#748483] focus:outline-hidden focus:border-[#20C9B7] transition-colors"
            />
          </div>
        </div>

        {/* Locked Subject Notification Banner */}
        {lockedNotice && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#142021] border border-[rgba(244,162,97,0.35)] text-xs text-[#F5F7F7]"
          >
            <div className="flex items-center gap-2.5">
              <Info size={15} className="text-[#F4A261] shrink-0" />
              <span>{lockedNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setLockedNotice(null)}
              aria-label="Dismiss notification"
              className="p-1 rounded-md text-[#A3B1B0] hover:text-[#F5F7F7] cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {filteredSubjects.length === 0 ? (
          <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-10 text-center space-y-2">
            <p className="text-sm font-medium text-[#F5F7F7]">No subjects match &ldquo;{searchQuery}&rdquo;</p>
            <p className="text-xs text-[#748483]">Try searching for Operating Systems or course codes like CS-301.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {filteredSubjects.map((subject) => {
              const Icon = subject.icon;
              const isUnlocked = subject.status === 'unlocked';

              if (isUnlocked) {
                return (
                  <Link
                    key={subject.id}
                    to={subject.path}
                    className="group relative block focus:outline-hidden"
                  >
                    <LiquidGlassCard
                      colorVariant={subject.colorVariant}
                      className="p-6 h-full flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="w-12 h-12 rounded-xl bg-[#192728] border border-[rgba(32,201,183,0.35)] flex items-center justify-center text-[#20C9B7] group-hover:scale-105 transition-transform">
                            <Icon size={24} />
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#36E0CC] font-bold px-2.5 py-0.5 rounded-full bg-[#20C9B7]/15 border border-[rgba(32,201,183,0.3)]">
                              <CheckCircle2 size={10} />
                              <span>Active</span>
                            </span>
                            <span className="font-mono text-xs text-[#A3B1B0]">{subject.code}</span>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <h2 className="font-display font-bold text-lg text-[#F5F7F7] group-hover:text-[#36E0CC] transition-colors">
                            {subject.title}
                          </h2>
                          <div className="text-xs font-mono text-[#20C9B7]">{subject.subtitle}</div>
                          <p className="text-xs text-[#A3B1B0] leading-relaxed pt-1">
                            {subject.description}
                          </p>
                        </div>

                        <div className="space-y-1.5 pt-1">
                          <div className="flex items-center justify-between text-[11px] font-mono text-[#A3B1B0]">
                            <span>{completedCount} / {totalLessons} Lessons Completed</span>
                            <span className="text-[#36E0CC] font-semibold tabular-nums">
                              {overallProgressPct}%
                            </span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-[#080D0E] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#0D9488] to-[#36E0CC] transition-all duration-300"
                              style={{ width: `${overallProgressPct}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="pt-5 mt-5 border-t border-[rgba(150,190,185,0.13)] flex items-center justify-between text-xs font-display font-bold text-[#20C9B7] group-hover:text-[#F5F7F7] transition-colors">
                        <div className="flex items-center gap-1.5 text-[#34D399]">
                          <CheckCircle2 size={13} />
                          <span>Ready to Study</span>
                        </div>
                        <div className="flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                          <span>{completedCount > 0 ? 'Continue Learning' : 'Start Learning'}</span>
                          <ArrowRight size={14} />
                        </div>
                      </div>
                    </LiquidGlassCard>
                  </Link>
                );
              }

              return (
                <button
                  key={subject.id}
                  type="button"
                  onClick={() => handleLockedClick(subject)}
                  className="text-left rounded-2xl bg-[#0D1415]/90 border border-[rgba(150,190,185,0.12)] hover:border-[rgba(150,190,185,0.22)] p-6 flex flex-col justify-between opacity-75 cursor-not-allowed select-none relative overflow-hidden transition-colors"
                >
                  <div className="space-y-4 w-full">
                    <div className="flex items-center justify-between">
                      <div
                        className="w-12 h-12 rounded-xl bg-[#101819] border border-[rgba(150,190,185,0.14)] flex items-center justify-center"
                        style={{ color: subject.accentColor, opacity: 0.7 }}
                      >
                        <Icon size={22} />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1 font-mono text-[10px] text-[#748483] px-2.5 py-0.5 rounded-full bg-[#142021] border border-[rgba(150,190,185,0.13)]">
                          <Lock size={10} />
                          <span>Coming Soon</span>
                        </span>
                        <span className="font-mono text-xs text-[#515F5E]">{subject.code}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="font-display font-bold text-lg text-[#A3B1B0]">{subject.title}</h2>
                      <div className="text-xs font-mono text-[#748483]">{subject.subtitle}</div>
                      <p className="text-xs text-[#748483] leading-relaxed pt-1">
                        {subject.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 mt-5 w-full border-t border-[rgba(150,190,185,0.1)] flex items-center justify-between text-xs font-mono text-[#515F5E]">
                    <span>Curriculum in development</span>
                    <div className="flex items-center gap-1">
                      <Lock size={12} />
                      <span>Locked</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
