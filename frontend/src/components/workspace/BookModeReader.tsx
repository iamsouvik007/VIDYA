import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ListChecks,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import type { OSLessonMeta, OSUnitMeta } from '../../content/operating-systems/types';
import type { LessonReadingProgress } from '../../services/learningProgress';
import { OSUnitDiagram } from './OSUnitDiagrams';
import { SimulatorHost } from './simulators/SimulatorHost';
import {
  MarkdownBlockView,
  parseMarkdownBlocks,
  type MdBlock,
} from './osMarkdownBlocks';
import { paginateLessonBlocks, type ViewportBucket } from './bookPagination';

interface BookModeReaderProps {
  unit: OSUnitMeta;
  lesson: OSLessonMeta;
  markdown: string;
  readingProgress?: LessonReadingProgress;
  isCompleted: boolean;
  resolvedQuickCheckIds: string[];
  onResolveQuickCheck: (checkId: string) => void;
  onUpdateReadingProgress: (patch: {
    scrollPct?: number;
    bookPage?: number;
    totalBookPages?: number;
    lastMode?: 'scroll' | 'book';
  }) => void;
  onToggleComplete: () => void;
  onExit: () => void;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onGoToNextLesson?: () => void;
}

function detectViewportBucket(): ViewportBucket {
  if (typeof window === 'undefined') return 'desktop';
  if (window.innerWidth < 640) return 'mobile';
  if (window.innerWidth < 1024) return 'tablet';
  return 'desktop';
}

export const BookModeReader: React.FC<BookModeReaderProps> = ({
  unit,
  lesson,
  markdown,
  readingProgress,
  isCompleted,
  resolvedQuickCheckIds,
  onResolveQuickCheck,
  onUpdateReadingProgress,
  onToggleComplete,
  onExit,
  hasNextLesson,
  nextLessonTitle,
  onGoToNextLesson,
}) => {
  const prefersReduced = useReducedMotion();
  const [bucket, setBucket] = useState<ViewportBucket>(() => detectViewportBucket());

  useEffect(() => {
    const onResize = () => {
      const next = detectViewportBucket();
      setBucket((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const parsedBlocks = useMemo(() => parseMarkdownBlocks(markdown), [markdown]);
  const paginated = useMemo(
    () => paginateLessonBlocks(parsedBlocks, lesson.title, bucket),
    [parsedBlocks, lesson.title, bucket]
  );

  const totalPages = paginated.pages.length;
  const initialPage = Math.max(
    1,
    Math.min(totalPages, readingProgress?.bookPage ?? 1)
  );

  const [currentPage, setCurrentPage] = useState<number>(initialPage);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isTurning, setIsTurning] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [expandedVisual, setExpandedVisual] = useState<Extract<
    MdBlock,
    { type: 'diagram' | 'simulator' }
  > | null>(null);

  const bookShellRef = useRef<HTMLDivElement>(null);
  const pageScrollRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const clampedPage = Math.max(1, Math.min(totalPages, currentPage));
  const activePage = paginated.pages[clampedPage - 1] ?? paginated.pages[0];

  // Sync persisted page & highest book page whenever page or pagination updates
  useEffect(() => {
    onUpdateReadingProgress({
      bookPage: clampedPage,
      totalBookPages: totalPages,
      lastMode: 'book',
    });
  }, [clampedPage, totalPages, onUpdateReadingProgress]);

  // Monitor native browser fullscreen state cleanly
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (typeof document === 'undefined') return;
    try {
      if (!document.fullscreenElement) {
        const target = bookShellRef.current ?? document.documentElement;
        await target.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback safely to immersive viewport layout if Fullscreen API blocked
    }
  }, []);

  const handleExitBookMode = useCallback(async () => {
    if (typeof document !== 'undefined' && document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // ignore
      }
    }
    onUpdateReadingProgress({
      bookPage: clampedPage,
      totalBookPages: totalPages,
      lastMode: 'scroll',
    });
    onExit();
  }, [clampedPage, totalPages, onExit, onUpdateReadingProgress]);

  const goToPage = useCallback(
    (targetPage: number) => {
      if (isTurning) return;
      const safeTarget = Math.max(1, Math.min(totalPages, targetPage));
      if (safeTarget === clampedPage) return;

      setDirection(safeTarget > clampedPage ? 1 : -1);
      if (!prefersReduced) {
        setIsTurning(true);
      }
      setCurrentPage(safeTarget);
      setTocOpen(false);
      pageScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    },
    [clampedPage, isTurning, prefersReduced, totalPages]
  );

  // Safety release of turn lock in case animation callback is interrupted
  useEffect(() => {
    if (!isTurning) return;
    const t = window.setTimeout(() => setIsTurning(false), 380);
    return () => window.clearTimeout(t);
  }, [isTurning]);

  // Keyboard navigation (suppressed strictly when user types inside an input/textarea/editor)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target.isContentEditable
        ) {
          return;
        }
      }

      if (e.key === 'ArrowRight') {
        if (clampedPage < totalPages) {
          e.preventDefault();
          goToPage(clampedPage + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (clampedPage > 1) {
          e.preventDefault();
          goToPage(clampedPage - 1);
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        if (expandedVisual) {
          setExpandedVisual(null);
        } else if (tocOpen) {
          setTocOpen(false);
        } else {
          void handleExitBookMode();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [clampedPage, expandedVisual, goToPage, handleExitBookMode, tocOpen, totalPages]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0 && clampedPage < totalPages) {
        goToPage(clampedPage + 1);
      } else if (dx > 0 && clampedPage > 1) {
        goToPage(clampedPage - 1);
      }
    }
  };

  const highestPage = Math.max(clampedPage, readingProgress?.highestBookPage ?? 1);
  const readPct = Math.min(100, Math.round((highestPage / totalPages) * 100));
  const paddedPage = String(clampedPage).padStart(2, '0');
  const paddedTotal = String(totalPages).padStart(2, '0');

  const pageVariants = prefersReduced
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (dir: 1 | -1) => ({
          rotateY: dir > 0 ? 18 : -18,
          x: dir > 0 ? 32 : -32,
          opacity: 0,
          scale: 0.985,
          transformOrigin: dir > 0 ? 'right center' : 'left center',
        }),
        center: {
          rotateY: 0,
          x: 0,
          opacity: 1,
          scale: 1,
          transformOrigin: 'center center',
        },
        exit: (dir: 1 | -1) => ({
          rotateY: dir > 0 ? -24 : 24,
          x: dir > 0 ? -36 : 36,
          opacity: 0,
          scale: 0.98,
          transformOrigin: dir > 0 ? 'left center' : 'right center',
        }),
      };

  return (
    <div
      ref={bookShellRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Book Mode: ${lesson.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#080D0E] text-[#F5F7F7] antialiased"
    >
      {/* Compact Book Mode Top Toolbar */}
      <header className="relative z-20 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[rgba(150,190,185,0.14)] bg-[#0D1415]/95 px-3 sm:px-6 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => void handleExitBookMode()}
            aria-label="Exit Book Mode"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[rgba(150,190,185,0.2)] bg-[#142021] px-3 py-1.5 text-xs font-display font-bold text-[#F5F7F7] hover:border-[#20C9B7] hover:text-[#36E0CC] transition-colors cursor-pointer shrink-0"
          >
            <X size={14} />
            <span className="hidden sm:inline">Exit Book Mode</span>
          </button>

          <div className="min-w-0 border-l border-[rgba(150,190,185,0.14)] pl-3">
            <div className="truncate font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#20C9B7]">
              {unit.unitNumber} · Lesson {lesson.lessonNumber}
            </div>
            <div className="truncate font-display text-xs sm:text-sm font-bold text-[#F5F7F7]">
              {lesson.title}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span
            aria-live="polite"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[rgba(32,201,183,0.28)] bg-[#142021] px-3 py-1 font-mono text-[11px] text-[#5EEAD4] tabular-nums"
          >
            Page {paddedPage} / {paddedTotal} · {readPct}% read
          </span>

          {paginated.toc.length > 0 && (
            <button
              type="button"
              onClick={() => setTocOpen((v) => !v)}
              aria-expanded={tocOpen}
              aria-label="Toggle chapter contents"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                tocOpen
                  ? 'border-[#20C9B7] bg-[#142929] text-[#5EEAD4]'
                  : 'border-[rgba(150,190,185,0.18)] bg-[#101819] text-[#A3B1B0] hover:text-[#F5F7F7]'
              }`}
            >
              <ListChecks size={14} />
              <span className="hidden sm:inline">Contents</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter browser fullscreen'}
            title={isFullscreen ? 'Exit fullscreen' : 'Enter browser fullscreen'}
            className="rounded-xl border border-[rgba(150,190,185,0.18)] bg-[#101819] p-2 text-[#A3B1B0] hover:border-[#20C9B7]/45 hover:text-[#F5F7F7] transition-colors cursor-pointer"
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>

        {/* Optional Internal Book Table of Contents Popover */}
        {tocOpen && (
          <div className="absolute right-3 top-16 z-30 w-80 max-w-[calc(100vw-1.5rem)] rounded-2xl border border-[rgba(32,201,183,0.3)] bg-[#0D1415]/98 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-[rgba(150,190,185,0.14)] pb-2.5">
              <span className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#20C9B7]">
                <BookOpen size={13} />
                <span>Chapter Contents</span>
              </span>
              <button
                type="button"
                onClick={() => setTocOpen(false)}
                aria-label="Close contents"
                className="text-[#889B9A] hover:text-[#F5F7F7] cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>
            <div className="mt-2.5 max-h-72 overflow-y-auto space-y-1 pr-1">
              {paginated.toc.map((entry) => {
                const isCurrentSection = entry.pageNumber === clampedPage;
                return (
                  <button
                    key={`${entry.id}-${entry.pageNumber}`}
                    type="button"
                    onClick={() => goToPage(entry.pageNumber)}
                    className={`flex w-full items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                      entry.level === 3 ? 'pl-5 text-[11.5px]' : 'font-medium'
                    } ${
                      isCurrentSection
                        ? 'bg-[#142929] text-[#5EEAD4]'
                        : 'text-[#CBD8D7] hover:bg-[#142021]'
                    }`}
                  >
                    <span className="leading-snug">{entry.title}</span>
                    <span className="shrink-0 font-mono text-[10.5px] text-[#748483] tabular-nums">
                      p.{entry.pageNumber}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Book Page Viewport */}
      <div
        ref={pageScrollRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="flex-1 overflow-y-auto px-3 py-4 sm:px-6 sm:py-6"
        style={{ perspective: '1600px' }}
      >
        <div className="mx-auto max-w-[840px]">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.article
              key={`${lesson.id}-page-${clampedPage}-${bucket}`}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: prefersReduced ? 0.12 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              onAnimationComplete={() => setIsTurning(false)}
              className="relative min-h-[calc(100vh-12.5rem)] rounded-2xl border border-[rgba(150,190,185,0.16)] bg-gradient-to-br from-[#0F1718] via-[#0D1415] to-[#0A1011] px-5 py-6 sm:px-10 sm:py-8 shadow-[0_24px_64px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.05)]"
            >
              {/* Subtle Spine / Binding Highlight Line on Left Edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-3 rounded-l-2xl bg-gradient-to-r from-black/35 via-white/[0.02] to-transparent"
              />

              {/* Page Running Header */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(150,190,185,0.12)] pb-3 text-[11px] font-mono text-[#748483]">
                <span className="truncate max-w-[72%]">
                  VIDYA · {activePage.sectionTitle}
                </span>
                <span className="tabular-nums text-[#889B9A]">
                  Page {paddedPage} of {paddedTotal}
                </span>
              </div>

              {/* Page Content Blocks */}
              <div className="space-y-2.5">
                {activePage.blocks.map((block, idx) => (
                  <MarkdownBlockView
                    key={`${clampedPage}-blk-${idx}`}
                    block={block}
                    index={clampedPage === 1 ? idx : idx + 1}
                    lessonId={lesson.id}
                    resolvedQuickCheckIds={resolvedQuickCheckIds}
                    onResolveQuickCheck={onResolveQuickCheck}
                    onExpandVisual={(vis) => setExpandedVisual(vis)}
                    bookMode={true}
                  />
                ))}
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Book Navigation Footer */}
      <footer className="relative z-20 shrink-0 border-t border-[rgba(150,190,185,0.14)] bg-[#0D1415]/95 backdrop-blur-md">
        <div className="h-[2.5px] w-full bg-[#101819]">
          <div
            className="h-full bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] transition-all duration-200 motion-reduce:transition-none"
            style={{ width: `${Math.round((clampedPage / totalPages) * 100)}%` }}
          />
        </div>

        <div className="mx-auto flex max-w-[840px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <button
            type="button"
            disabled={clampedPage <= 1 || isTurning}
            onClick={() => goToPage(clampedPage - 1)}
            aria-label="Previous Page"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[rgba(150,190,185,0.18)] bg-[#142021] px-3.5 py-2 text-xs font-display font-bold text-[#F5F7F7] transition hover:border-[#20C9B7] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Previous</span>
          </button>

          <div className="text-center font-mono text-xs text-[#A3B1B0] tabular-nums">
            Page <strong className="text-[#36E0CC]">{paddedPage}</strong> / {paddedTotal}
          </div>

          {clampedPage < totalPages ? (
            <button
              type="button"
              disabled={isTurning}
              onClick={() => goToPage(clampedPage + 1)}
              aria-label="Next Page"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] px-4 py-2 text-xs font-display font-bold text-[#080D0E] shadow-md shadow-[#20C9B7]/15 transition hover:brightness-105 disabled:opacity-50 cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight size={14} />
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleComplete}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-display font-bold transition cursor-pointer ${
                  isCompleted
                    ? 'border-[#34D399] bg-[#34D399]/16 text-[#6EE7B7]'
                    : 'border-[#20C9B7] bg-[#142021] text-[#36E0CC] hover:bg-[#192728]'
                }`}
              >
                <CheckCircle2 size={14} />
                <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
              </button>

              {hasNextLesson && onGoToNextLesson && (
                <button
                  type="button"
                  onClick={onGoToNextLesson}
                  title={nextLessonTitle ? `Next: ${nextLessonTitle}` : 'Next Lesson'}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] px-3.5 py-2 text-xs font-display font-bold text-[#080D0E] cursor-pointer"
                >
                  <span>Next Lesson</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          )}
        </div>
      </footer>

      {/* Dedicated Expanded Visualization View for Diagrams & Interactive Simulators */}
      {expandedVisual && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded Technical Visualization"
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm"
        >
          <div className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[rgba(32,201,183,0.35)] bg-[#0D1415] p-4 sm:p-6 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-[rgba(150,190,185,0.14)] pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#36E0CC]">
                Expanded Visualization (Page {paddedPage} preserved)
              </span>
              <button
                type="button"
                onClick={() => setExpandedVisual(null)}
                aria-label="Close expanded visualization"
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#142021] px-3 py-1 text-xs text-[#F5F7F7] hover:border-[#20C9B7] cursor-pointer"
              >
                <X size={13} />
                <span>Close</span>
              </button>
            </div>
            {expandedVisual.type === 'diagram' ? (
              <OSUnitDiagram diagramId={expandedVisual.diagramId} />
            ) : (
              <SimulatorHost simulatorId={expandedVisual.simulatorId} lessonId={lesson.id} />
            )}
          </div>
        </div>
      )}
    </div>
  );
};
