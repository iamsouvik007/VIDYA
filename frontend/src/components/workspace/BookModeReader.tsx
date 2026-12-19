import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import '../../styles/book-mode.css';
import { OSUnitDiagram } from './OSUnitDiagrams';
import { SimulatorHost } from './simulators/SimulatorHost';
import { parseMarkdownBlocks, type MdBlock } from './osMarkdownBlocks';
import { paginateLessonBlocks, type ViewportBucket } from './bookPagination';
import BookPageFace from './BookPageFace';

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

interface FlipTransition {
  direction: 'forward' | 'backward';
  fromSpread: number;
  toSpread: number;
}

function detectViewportBucket(): ViewportBucket {
  if (typeof window === 'undefined') return 'desktop';
  if (window.innerWidth < 640) return 'mobile';
  if (window.innerWidth < 1024) return 'tablet';
  return 'desktop';
}

function detectIsSpreadMode(): boolean {
  if (typeof window === 'undefined') return true;
  return window.innerWidth >= 900;
}

const FLIP_DURATION_MS = 780;
const MOBILE_FLIP_DURATION_MS = 480;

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
  const [bucket, setBucket] = useState<ViewportBucket>(() => detectViewportBucket());
  const [isSpreadMode, setIsSpreadMode] = useState<boolean>(() => detectIsSpreadMode());
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMotion);
    const onResize = () => {
      const nextBucket = detectViewportBucket();
      setBucket((prev) => (prev === nextBucket ? prev : nextBucket));
      setIsSpreadMode(detectIsSpreadMode());
    };
    window.addEventListener('resize', onResize);
    return () => {
      mq.removeEventListener('change', onMotion);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const parsedBlocks = useMemo(() => parseMarkdownBlocks(markdown), [markdown]);
  const paginated = useMemo(
    () => paginateLessonBlocks(parsedBlocks, lesson.title, bucket),
    [parsedBlocks, lesson.title, bucket]
  );

  const pages = paginated.pages;
  const totalPages = pages.length;
  const totalSpreads = Math.max(1, Math.ceil(totalPages / 2));

  const initialSinglePage = Math.max(1, Math.min(totalPages, readingProgress?.bookPage ?? 1));
  const [singlePage, setSinglePage] = useState<number>(initialSinglePage);
  const [spreadIdx, setSpreadIdx] = useState<number>(() =>
    Math.min(totalSpreads - 1, Math.floor((initialSinglePage - 1) / 2))
  );
  const [flip, setFlip] = useState<FlipTransition | null>(null);
  const [mobileAnim, setMobileAnim] = useState<'next' | 'prev' | null>(null);
  const [tocOpen, setTocOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [expandedVisual, setExpandedVisual] = useState<Extract<
    MdBlock,
    { type: 'diagram' | 'simulator' }
  > | null>(null);

  const bookShellRef = useRef<HTMLDivElement>(null);
  const leftScrollRef = useRef<HTMLDivElement>(null);
  const rightScrollRef = useRef<HTMLDivElement>(null);
  const singleScrollRef = useRef<HTMLDivElement>(null);
  const flipTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const clampedSpread = Math.max(0, Math.min(totalSpreads - 1, spreadIdx));
  const clampedSingle = Math.max(1, Math.min(totalPages, singlePage));

  // Derive the highest visible page number accurately for progress tracking
  const currentVisibleMaxPage = isSpreadMode
    ? Math.min(totalPages, (clampedSpread + 1) * 2)
    : clampedSingle;

  const isTurning = flip !== null || mobileAnim !== null;

  useEffect(() => {
    onUpdateReadingProgress({
      bookPage: currentVisibleMaxPage,
      totalBookPages: totalPages,
      lastMode: 'book',
    });
  }, [currentVisibleMaxPage, totalPages, onUpdateReadingProgress]);

  useEffect(() => {
    const handleFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (typeof document === 'undefined') return;
    try {
      if (!document.fullscreenElement) {
        await (bookShellRef.current ?? document.documentElement).requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Safe fallback if Fullscreen API is unavailable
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
      bookPage: currentVisibleMaxPage,
      totalBookPages: totalPages,
      lastMode: 'scroll',
    });
    onExit();
  }, [currentVisibleMaxPage, totalPages, onExit, onUpdateReadingProgress]);

  const turnSpread = useCallback(
    (targetSpread: number) => {
      if (isTurning) return;
      const safe = Math.max(0, Math.min(totalSpreads - 1, targetSpread));
      if (safe === clampedSpread) return;

      setTocOpen(false);

      if (reducedMotion) {
        setSpreadIdx(safe);
        setSinglePage(safe * 2 + 1);
        leftScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
        rightScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const direction: 'forward' | 'backward' = safe > clampedSpread ? 'forward' : 'backward';
      setFlip({ direction, fromSpread: clampedSpread, toSpread: safe });

      if (flipTimerRef.current !== null) window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = window.setTimeout(() => {
        setSpreadIdx(safe);
        setSinglePage(safe * 2 + 1);
        setFlip(null);
        leftScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
        rightScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
        flipTimerRef.current = null;
      }, FLIP_DURATION_MS + 16);
    },
    [clampedSpread, isTurning, reducedMotion, totalSpreads]
  );

  const turnSinglePage = useCallback(
    (targetPage: number) => {
      if (isTurning) return;
      const safe = Math.max(1, Math.min(totalPages, targetPage));
      if (safe === clampedSingle) return;

      setTocOpen(false);
      if (reducedMotion) {
        setSinglePage(safe);
        setSpreadIdx(Math.floor((safe - 1) / 2));
        singleScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const dir = safe > clampedSingle ? 'next' : 'prev';
      setMobileAnim(dir);
      if (flipTimerRef.current !== null) window.clearTimeout(flipTimerRef.current);
      if (dir === 'next') {
        flipTimerRef.current = window.setTimeout(() => {
          setSinglePage(safe);
          setSpreadIdx(Math.floor((safe - 1) / 2));
          setMobileAnim(null);
          singleScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
          flipTimerRef.current = null;
        }, MOBILE_FLIP_DURATION_MS);
      } else {
        setSinglePage(safe);
        setSpreadIdx(Math.floor((safe - 1) / 2));
        singleScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
        flipTimerRef.current = window.setTimeout(() => {
          setMobileAnim(null);
          flipTimerRef.current = null;
        }, MOBILE_FLIP_DURATION_MS);
      }
    },
    [clampedSingle, isTurning, reducedMotion, totalPages]
  );

  const handleJumpToPage = useCallback(
    (pageNumber: number) => {
      if (isSpreadMode) {
        turnSpread(Math.floor((pageNumber - 1) / 2));
      } else {
        turnSinglePage(pageNumber);
      }
    },
    [isSpreadMode, turnSinglePage, turnSpread]
  );

  const handlePrev = useCallback(() => {
    if (isSpreadMode) turnSpread(clampedSpread - 1);
    else turnSinglePage(clampedSingle - 1);
  }, [clampedSingle, clampedSpread, isSpreadMode, turnSinglePage, turnSpread]);

  const handleNext = useCallback(() => {
    if (isSpreadMode) turnSpread(clampedSpread + 1);
    else turnSinglePage(clampedSingle + 1);
  }, [clampedSingle, clampedSpread, isSpreadMode, turnSinglePage, turnSpread]);

  // Keyboard ArrowLeft / ArrowRight / Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        if (expandedVisual) setExpandedVisual(null);
        else if (tocOpen) setTocOpen(false);
        else void handleExitBookMode();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedVisual, handleExitBookMode, handleNext, handlePrev, tocOpen]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  // Resolve base left/right pages + turning sheet front/back pages for TRUE 3D flip
  const baseLeftPage = flip
    ? flip.direction === 'forward'
      ? pages[flip.fromSpread * 2] ?? null
      : pages[flip.toSpread * 2] ?? null
    : pages[clampedSpread * 2] ?? null;

  const baseRightPage = flip
    ? flip.direction === 'forward'
      ? pages[flip.toSpread * 2 + 1] ?? null
      : pages[flip.fromSpread * 2 + 1] ?? null
    : pages[clampedSpread * 2 + 1] ?? null;

  const flipFrontPage = flip
    ? flip.direction === 'forward'
      ? pages[flip.fromSpread * 2 + 1] ?? null
      : pages[flip.fromSpread * 2] ?? null
    : null;

  const flipBackPage = flip
    ? flip.direction === 'forward'
      ? pages[flip.toSpread * 2] ?? null
      : pages[flip.toSpread * 2 + 1] ?? null
    : null;

  const highestPage = Math.max(currentVisibleMaxPage, readingProgress?.highestBookPage ?? 1);
  const readPct = Math.min(100, Math.round((highestPage / totalPages) * 100));

  const isAtStart = isSpreadMode ? clampedSpread <= 0 : clampedSingle <= 1;
  const isAtEnd = isSpreadMode
    ? clampedSpread >= totalSpreads - 1
    : clampedSingle >= totalPages;

  const displaySpread = String(clampedSpread + 1).padStart(2, '0');
  const displayTotalSpreads = String(totalSpreads).padStart(2, '0');
  const displaySingle = String(clampedSingle).padStart(2, '0');
  const displayTotalPages = String(totalPages).padStart(2, '0');

  return (
    <div
      ref={bookShellRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Interactive Book Mode: ${lesson.title}`}
      className="vidya-book-stage-root fixed inset-0 z-50 flex flex-col text-[#F1F5F9] antialiased"
    >
      {/* Minimal Refined Reading Toolbar Outside the Physical Book */}
      <header className="relative z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[#1E293B]/80 bg-[#070B14]/92 px-3 sm:px-6 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => void handleExitBookMode()}
            aria-label="Exit Book Mode"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#273449] bg-[#0F172A]/85 px-3 text-xs font-medium text-[#CBD5E1] hover:border-[#60A5FA]/50 hover:text-[#F1F5F9] transition-colors cursor-pointer shrink-0"
          >
            <X size={14} />
            <span className="hidden sm:inline">Exit Book</span>
          </button>

          <div className="min-w-0 border-l border-[#1E293B] pl-3">
            <div className="truncate font-mono text-[10px] font-medium uppercase tracking-wider text-[#60A5FA]">
              {unit.unitNumber} · Lesson {lesson.lessonNumber}
            </div>
            <div className="truncate font-display text-xs sm:text-[13.5px] font-semibold text-[#F1F5F9]">
              {lesson.title}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span
            aria-live="polite"
            className="hidden md:inline-flex h-9 items-center gap-2 rounded-full border border-[#1E293B] bg-[#0F172A]/85 px-3.5 font-mono text-[11px] text-[#94A3B8] tabular-nums"
          >
            {isSpreadMode ? (
              <span>
                Spread <strong className="text-[#F1F5F9]">{displaySpread}</strong> of {displayTotalSpreads}
              </span>
            ) : (
              <span>
                Page <strong className="text-[#F1F5F9]">{displaySingle}</strong> of {displayTotalPages}
              </span>
            )}
            <span className="text-[#334155]">·</span>
            <span className="text-[#60A5FA]">{readPct}% read</span>
          </span>

          {paginated.toc.length > 0 && (
            <button
              type="button"
              onClick={() => setTocOpen((v) => !v)}
              aria-expanded={tocOpen}
              aria-label="Toggle chapter contents"
              className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors cursor-pointer ${tocOpen
                  ? 'border-[#3B82F6]/50 bg-[#12203A] text-[#93C5FD]'
                  : 'border-[#273449] bg-[#0F172A]/85 text-[#94A3B8] hover:text-[#F1F5F9]'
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#273449] bg-[#0F172A]/85 text-[#60A5FA] hover:border-[#60A5FA]/50 hover:bg-[#172033] transition-colors cursor-pointer"
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>

        {/* Chapter Contents Popover */}
        {tocOpen && (
          <div className="absolute right-3 top-15 z-40 w-80 max-w-[calc(100vw-1.5rem)] rounded-2xl border border-[#273449] bg-[#0B1120]/98 p-4 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-2.5">
              <span className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#60A5FA]">
                <BookOpen size={13} />
                <span>Chapter Contents</span>
              </span>
              <button
                type="button"
                onClick={() => setTocOpen(false)}
                aria-label="Close contents"
                className="text-[#94A3B8] hover:text-[#F1F5F9] cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>
            <div className="mt-2.5 max-h-72 overflow-y-auto space-y-1 pr-1">
              {paginated.toc.map((entry) => {
                const targetSpread = Math.floor((entry.pageNumber - 1) / 2);
                const isHere = isSpreadMode
                  ? targetSpread === clampedSpread
                  : entry.pageNumber === clampedSingle;
                return (
                  <button
                    key={`${entry.id}-${entry.pageNumber}`}
                    type="button"
                    onClick={() => handleJumpToPage(entry.pageNumber)}
                    className={`flex w-full items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${entry.level === 3 ? 'pl-5 text-[11.5px]' : 'font-medium'
                      } ${isHere
                        ? 'bg-[#172033] text-[#93C5FD]'
                        : 'text-[#94A3B8] hover:bg-[#111827] hover:text-[#F1F5F9]'
                      }`}
                  >
                    <span className="leading-snug">{entry.title}</span>
                    <span className="shrink-0 font-mono text-[10.5px] text-[#64748B] tabular-nums">
                      p.{entry.pageNumber}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Center Physical Book Reading Stage */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="vidya-book-perspective flex flex-1 min-h-0 items-center justify-center px-5 py-4 sm:px-8 sm:py-6 overflow-hidden"
      >
        {isSpreadMode ? (
          /* ─── DESKTOP & WIDE TABLET: Realistic Two-Page Open Textbook Spread ─── */
          <div className="vidya-book-hardcover w-full max-w-[1200px] h-[min(76vh,760px)] min-h-[480px] p-[9px_12px_11px_12px]">
            {/* Realistic Stacked Outer Page Thickness */}
            <div className="vidya-page-stack-left" aria-hidden="true" />
            <div className="vidya-page-stack-right" aria-hidden="true" />
            <div className="vidya-page-stack-bottom" aria-hidden="true" />

            {/* Two-Page Open Spread Stage */}
            <div className="relative h-full w-full grid grid-cols-2 rounded-[8px]">
              {/* Left Static Base Page */}
              <div className="relative h-full min-h-0 overflow-hidden">
                <BookPageFace
                  side="left"
                  page={baseLeftPage}
                  totalPages={totalPages}
                  lessonId={lesson.id}
                  lessonTitle={lesson.title}
                  unitNumber={unit.unitNumber}
                  lessonNumber={lesson.lessonNumber}
                  isCompleted={isCompleted}
                  onToggleComplete={onToggleComplete}
                  resolvedQuickCheckIds={resolvedQuickCheckIds}
                  onResolveQuickCheck={onResolveQuickCheck}
                  onExpandVisual={(vis) => setExpandedVisual(vis)}
                  canTurnPrev={!isAtStart && !isTurning}
                  onTurnPrev={handlePrev}
                  scrollRef={leftScrollRef}
                />
                {flip && (
                  <div
                    className="vidya-cast-shadow-left"
                    style={flip.direction === 'backward' ? { animationDirection: 'reverse' } : undefined}
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Right Static Base Page */}
              <div className="relative h-full min-h-0 overflow-hidden">
                <BookPageFace
                  side="right"
                  page={baseRightPage}
                  totalPages={totalPages}
                  lessonId={lesson.id}
                  lessonTitle={lesson.title}
                  unitNumber={unit.unitNumber}
                  lessonNumber={lesson.lessonNumber}
                  isCompleted={isCompleted}
                  onToggleComplete={onToggleComplete}
                  resolvedQuickCheckIds={resolvedQuickCheckIds}
                  onResolveQuickCheck={onResolveQuickCheck}
                  onExpandVisual={(vis) => setExpandedVisual(vis)}
                  canTurnNext={!isAtEnd && !isTurning}
                  onTurnNext={handleNext}
                  scrollRef={rightScrollRef}
                />
                {flip && (
                  <div
                    className="vidya-cast-shadow-right"
                    style={flip.direction === 'backward' ? { animationDirection: 'reverse' } : undefined}
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Central Physical Binding / Spine Gutter */}
              <div className="vidya-book-spine" aria-hidden="true" />

              {/* TRUE 3D Physically Turning Sheet (Front + Back Faces) */}
              {flip && (
                <div
                  aria-hidden="true"
                  className={`vidya-flip-sheet ${flip.direction === 'forward'
                      ? 'vidya-flip-sheet-forward'
                      : 'vidya-flip-sheet-backward'
                    }`}
                >
                  {/* Front face (side leaving user's view) */}
                  <div className="vidya-flip-face">
                    <BookPageFace
                      side={flip.direction === 'forward' ? 'right' : 'left'}
                      page={flipFrontPage}
                      totalPages={totalPages}
                      lessonId={lesson.id}
                      lessonTitle={lesson.title}
                      unitNumber={unit.unitNumber}
                      lessonNumber={lesson.lessonNumber}
                      resolvedQuickCheckIds={resolvedQuickCheckIds}
                      onResolveQuickCheck={onResolveQuickCheck}
                      onExpandVisual={() => { }}
                      isFlipFace={true}
                    />
                    <div
                      className={`pointer-events-none absolute inset-0 ${flip.direction === 'forward' ? 'vidya-shade-front-fwd' : 'vidya-shade-back-fwd'
                        }`}
                    />
                  </div>

                  {/* Back face (reverse side revealed past 90° and settling on opposite half) */}
                  <div className="vidya-flip-face vidya-flip-face-back">
                    <BookPageFace
                      side={flip.direction === 'forward' ? 'left' : 'right'}
                      page={flipBackPage}
                      totalPages={totalPages}
                      lessonId={lesson.id}
                      lessonTitle={lesson.title}
                      unitNumber={unit.unitNumber}
                      lessonNumber={lesson.lessonNumber}
                      isCompleted={isCompleted}
                      resolvedQuickCheckIds={resolvedQuickCheckIds}
                      onResolveQuickCheck={onResolveQuickCheck}
                      onExpandVisual={() => { }}
                      isFlipFace={true}
                    />
                    <div
                      className={`pointer-events-none absolute inset-0 ${flip.direction === 'forward' ? 'vidya-shade-back-fwd' : 'vidya-shade-front-fwd'
                        }`}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* ─── MOBILE / NARROW TABLET: Warm Ivory Single-Page Physical Sheet + 3D Turn ─── */
          <div className="vidya-book-hardcover w-full max-w-[540px] h-[min(76vh,720px)] min-h-[460px] p-[7px_9px_9px_8px]">
            <div className="vidya-page-stack-right" aria-hidden="true" />
            <div className="vidya-page-stack-bottom" aria-hidden="true" />
            <div
              className={`relative h-full w-full overflow-hidden rounded-[6px] ${mobileAnim === 'next'
                  ? 'vidya-mobile-flip-next'
                  : mobileAnim === 'prev'
                    ? 'vidya-mobile-flip-prev'
                    : ''
                }`}
            >
              <BookPageFace
                side="single"
                page={pages[clampedSingle - 1] ?? null}
                totalPages={totalPages}
                lessonId={lesson.id}
                lessonTitle={lesson.title}
                unitNumber={unit.unitNumber}
                lessonNumber={lesson.lessonNumber}
                isCompleted={isCompleted}
                onToggleComplete={onToggleComplete}
                resolvedQuickCheckIds={resolvedQuickCheckIds}
                onResolveQuickCheck={onResolveQuickCheck}
                onExpandVisual={(vis) => setExpandedVisual(vis)}
                canTurnPrev={!isAtStart && !isTurning}
                canTurnNext={!isAtEnd && !isTurning}
                onTurnPrev={handlePrev}
                onTurnNext={handleNext}
                scrollRef={singleScrollRef}
              />
            </div>
          </div>
        )}
      </div>

      {/* Minimal Bottom Navigation Bar Outside the Book */}
      <footer className="relative z-30 shrink-0 border-t border-[#1E293B]/80 bg-[#070B14]/94 backdrop-blur-md">
        <div className="h-[2px] w-full bg-[#111827]">
          <div
            className="h-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] transition-all duration-300 motion-reduce:transition-none"
            style={{
              width: `${Math.round(
                ((isSpreadMode ? clampedSpread + 1 : clampedSingle) /
                  (isSpreadMode ? totalSpreads : totalPages)) *
                100
              )}%`,
            }}
          />
        </div>

        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <button
            type="button"
            disabled={isAtStart || isTurning}
            onClick={handlePrev}
            aria-label={isSpreadMode ? 'Previous Spread' : 'Previous Page'}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#273449] bg-[#0F172A] px-4 text-xs font-medium text-[#F1F5F9] transition-colors hover:border-[#60A5FA]/50 hover:bg-[#172033] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>{isSpreadMode ? 'Previous' : 'Prev'}</span>
          </button>

          <div className="text-center font-mono text-xs text-[#94A3B8] tabular-nums">
            {isSpreadMode ? (
              <span>
                Spread <strong className="text-[#F1F5F9]">{displaySpread}</strong> of {displayTotalSpreads}
                <span className="hidden sm:inline text-[#64748B]">
                  {' '}
                  · {totalPages} pages
                </span>
              </span>
            ) : (
              <span>
                Page <strong className="text-[#F1F5F9]">{displaySingle}</strong> of {displayTotalPages}
              </span>
            )}
          </div>

          {!isAtEnd ? (
            <button
              type="button"
              disabled={isTurning}
              onClick={handleNext}
              aria-label={isSpreadMode ? 'Next Spread' : 'Next Page'}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#60A5FA] px-4 text-xs font-semibold text-[#F8FAFC] shadow-[0_6px_18px_rgba(37,99,235,0.28)] transition-all disabled:opacity-50 cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight size={14} />
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleComplete}
                className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors cursor-pointer ${isCompleted
                    ? 'border-[#34D399]/45 bg-[#34D399]/14 text-[#6EE7B7]'
                    : 'border-[#3B82F6]/50 bg-[#111C32] text-[#93C5FD] hover:border-[#60A5FA]'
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
                  className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] px-4 text-xs font-semibold text-[#F8FAFC] cursor-pointer"
                >
                  <span>Next Lesson</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          )}
        </div>
      </footer>

      {/* Dedicated Expanded Visualization Modal for Diagrams & Simulators */}
      {expandedVisual && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded Technical Visualization"
          className="fixed inset-0 z-60 flex items-center justify-center bg-[#060912]/86 p-3 sm:p-6 backdrop-blur-sm"
        >
          <div className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[#334155] bg-[#0B1120] p-4 sm:p-6 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-[#273449] pb-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                Expanded Visualization
              </span>
              <button
                type="button"
                onClick={() => setExpandedVisual(null)}
                aria-label="Close expanded visualization"
                className="inline-flex items-center gap-1 rounded-full border border-[#273449] bg-[#172033] px-3 py-1.5 text-xs text-[#F1F5F9] hover:border-[#3B82F6] cursor-pointer"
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
