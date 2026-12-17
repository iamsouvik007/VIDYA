import React, { useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Code2,
  FileText,
  FolderKanban,
  GitBranch,
  GraduationCap,
  Layers,
  Mic,
  Sparkles,
} from 'lucide-react';
import FeatureCard, { type FeatureCategory, type RaycastFeatureItem } from './FeatureCard';

const FILTER_TABS: Array<'All' | FeatureCategory> = [
  'All',
  'Learn',
  'Practice',
  'AI Tools',
  'Career',
];

const FEATURE_CATALOG: RaycastFeatureItem[] = [
  {
    id: 'structured-learning',
    title: 'Structured Learning',
    description:
      'University-aligned CS modules combining interactive diagrams, simulators, and distraction-free Book Mode.',
    icon: BookOpen,
    categories: ['Learn'],
    status: 'Active',
    href: '/learn/operating-systems',
    surfaceTint: 'linear-gradient(160deg, #111C32 0%, #0F172A 58%, #080D1A 100%)',
  },
  {
    id: 'coding-practice',
    title: 'Coding Practice',
    description:
      'Solve systems exercises and SQL queries in a syntax-highlighted editor backed by automated test suites.',
    icon: Code2,
    categories: ['Practice'],
    status: 'Coming Soon',
    surfaceTint: 'linear-gradient(160deg, #0F172A 0%, #0B1222 65%, #070B14 100%)',
  },
  {
    id: 'ai-tutor',
    title: 'AI Tutor',
    description:
      'Context-aware concept explanations that connect theory questions directly to diagrams and practice problems.',
    icon: Sparkles,
    categories: ['AI Tools', 'Learn'],
    status: 'Coming Soon',
    surfaceTint: 'linear-gradient(160deg, #131B33 0%, #0F172A 62%, #080D1A 100%)',
  },
  {
    id: 'interview-studio',
    title: 'Interview Studio',
    description:
      'Timed technical and systems mock interviews with structured rubric feedback across core CS rounds.',
    icon: Mic,
    categories: ['AI Tools', 'Career'],
    status: 'Coming Soon',
    surfaceTint: 'linear-gradient(160deg, #0F1930 0%, #0B1324 65%, #070B14 100%)',
  },
  {
    id: 'resume-builder',
    title: 'Resume Builder',
    description:
      'Translate completed CS milestones, skills, and project metrics into clean, developer-ready resume blocks.',
    icon: FileText,
    categories: ['Career'],
    status: 'Coming Soon',
    surfaceTint: 'linear-gradient(160deg, #101A2E 0%, #0D1526 65%, #070B14 100%)',
  },
  {
    id: 'roadmap-builder',
    title: 'Roadmap Builder',
    description:
      'Prerequisite-aware dependency paths showing how fundamentals unlock concurrency, virtual memory, and storage.',
    icon: GitBranch,
    categories: ['Learn', 'Career'],
    status: 'Coming Soon',
    surfaceTint: 'linear-gradient(160deg, #111C32 0%, #0F172A 62%, #080D1A 100%)',
  },
  {
    id: 'assessments',
    title: 'Assessments',
    description:
      'Lesson quizzes, Knowledge Quest stages, and university PYQs with instant answer explanations.',
    icon: GraduationCap,
    categories: ['Practice'],
    status: 'Active',
    href: '/learn/operating-systems?tab=quiz',
    surfaceTint: 'linear-gradient(160deg, #0F1A33 0%, #0E162B 65%, #080D1A 100%)',
  },
  {
    id: 'projects',
    title: 'Projects',
    description:
      'Guided systems and software engineering builds broken into clear technical milestones and stack checks.',
    icon: FolderKanban,
    categories: ['Practice', 'Career'],
    status: 'Coming Soon',
    surfaceTint: 'linear-gradient(160deg, #0F172A 0%, #0B1222 65%, #070B14 100%)',
  },
];

export default function FeatureCarousel() {
  const [activeCategory, setActiveCategory] = useState<'All' | FeatureCategory>('All');
  const [startIndex, setStartIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return FEATURE_CATALOG;
    return FEATURE_CATALOG.filter((f) => f.categories.includes(activeCategory));
  }, [activeCategory]);

  const maxDesktopIndex = Math.max(0, filtered.length - 3);
  const clampedStart = Math.min(startIndex, maxDesktopIndex);

  const handleCategorySelect = (cat: 'All' | FeatureCategory) => {
    setActiveCategory(cat);
    setStartIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(0, prev - 1));
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: -340, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(maxDesktopIndex, prev + 1));
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: 340, behavior: 'smooth' });
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = touchStartXRef.current - endX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) handleNext();
      else handlePrev();
    }
    touchStartXRef.current = null;
  };

  // Three cards visible on desktop; if filtered list has <=3 items show all directly cleanly
  const desktopSlice =
    filtered.length <= 3 ? filtered : filtered.slice(clampedStart, clampedStart + 3);

  return (
    <section
      id="features"
      className="py-20 sm:py-28 relative bg-[#070B14] border-t border-[#1E293B] scroll-mt-24 overflow-hidden"
    >
      {/* Subtle Top Blue Atmosphere */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[920px] h-[360px] rounded-full blur-[120px] opacity-20"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(59, 130, 246, 0.45) 0%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Raycast-Inspired Section Header + Category Navigation Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F172A] border border-[#1E293B] text-[11px] font-mono tracking-[0.14em] uppercase text-[#60A5FA]">
              <Layers size={12} />
              <span>THE VIDYA ECOSYSTEM</span>
            </div>

            <h2
              className="font-display font-bold text-[#F8FAFC] tracking-[-0.03em] leading-[1.06]"
              style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3.25rem)' }}
            >
              Everything you need{' '}
              <span className="bg-gradient-to-r from-[#60A5FA] to-[#93C5FD] bg-clip-text text-transparent">
                to grow.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
              From mastering computer science fundamentals to developing career-ready skills, everything comes together in one learning ecosystem.
            </p>
          </div>

          {/* Functional Category Filter Tabs + Carousel Arrows */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 shrink-0">
            <div
              role="tablist"
              aria-label="Filter VIDYA ecosystem modules"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#0F172A] border border-[#1E293B]"
            >
              {FILTER_TABS.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => handleCategorySelect(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#3B82F6] text-[#F8FAFC] shadow-[0_2px_12px_rgba(59,130,246,0.35)]'
                        : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {filtered.length > 3 && (
              <div className="hidden lg:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={clampedStart === 0}
                  aria-label="Previous feature cards"
                  className="w-9 h-9 rounded-full border border-[#1E293B] bg-[#0F172A] hover:border-[#3B82F6]/60 text-[#CBD5E1] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={clampedStart >= maxDesktopIndex}
                  aria-label="Next feature cards"
                  className="w-9 h-9 rounded-full border border-[#1E293B] bg-[#0F172A] hover:border-[#3B82F6]/60 text-[#CBD5E1] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Desktop (lg+): Exact 3 Large Raycast-Style Cards Visible at Once */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6 items-stretch">
          {desktopSlice.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>

        {/* Tablet (sm-md: 2 cards visible) & Mobile (<sm: 1 card + peek of next card, swipeable) */}
        <div
          ref={trackRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="lg:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 sm:-mx-6 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {filtered.map((feature) => (
            <div
              key={feature.id}
              className="snap-start shrink-0 w-[86%] sm:w-[calc(50%-8px)]"
            >
              <FeatureCard feature={feature} />
            </div>
          ))}
        </div>

        {/* Pagination Indicator & Counter */}
        {filtered.length > 3 && (
          <div className="hidden lg:flex items-center justify-between mt-7 pt-4 border-t border-[#1E293B]/70 text-xs font-mono text-[#64748B]">
            <span>
              Showing cards {clampedStart + 1}–{Math.min(clampedStart + 3, filtered.length)} of{' '}
              {filtered.length} modules
            </span>

            <div className="flex items-center gap-1.5" role="group" aria-label="Feature pages">
              {Array.from({ length: maxDesktopIndex + 1 }).map((_, idx) => {
                const isActive = idx === clampedStart;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`View cards starting at ${idx + 1}`}
                    onClick={() => setStartIndex(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      isActive
                        ? 'w-7 bg-[#60A5FA]'
                        : 'w-2 bg-[#1E293B] hover:bg-[#334155]'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
