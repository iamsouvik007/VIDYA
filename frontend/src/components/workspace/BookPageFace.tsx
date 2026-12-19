import React from 'react';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import type { BookPage } from './bookPagination';
import { MarkdownBlockView, type MdBlock } from './osMarkdownBlocks';

interface BookPageFaceProps {
  side: 'left' | 'right' | 'single';
  page: BookPage | null;
  totalPages: number;
  lessonId: string;
  lessonTitle: string;
  unitNumber: string;
  lessonNumber: string;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  resolvedQuickCheckIds: string[];
  onResolveQuickCheck: (checkId: string) => void;
  onExpandVisual: (vis: Extract<MdBlock, { type: 'diagram' | 'simulator' }>) => void;
  canTurnPrev?: boolean;
  canTurnNext?: boolean;
  onTurnPrev?: () => void;
  onTurnNext?: () => void;
  /** Decorative render inside an actively turning 3D sheet (non-interactive, no scroll) */
  isFlipFace?: boolean;
  scrollRef?: React.RefObject<HTMLDivElement | null>;
}

/**
 * Single warm-ivory physical textbook page face with running academic header,
 * serif chapter headings, print-friendly MDX content, page number footer,
 * and optional outer corner page-turn curl affordance.
 */
export default function BookPageFace({
  side,
  page,
  totalPages,
  lessonId,
  lessonTitle,
  unitNumber,
  lessonNumber,
  isCompleted = false,
  onToggleComplete,
  resolvedQuickCheckIds,
  onResolveQuickCheck,
  onExpandVisual,
  canTurnPrev = false,
  canTurnNext = false,
  onTurnPrev,
  onTurnNext,
  isFlipFace = false,
  scrollRef,
}: BookPageFaceProps) {
  const paperSideClass =
    side === 'left'
      ? 'vidya-book-paper-left'
      : side === 'right'
        ? 'vidya-book-paper-right'
        : 'vidya-book-paper-single';

  const padSide =
    side === 'left'
      ? 'pl-7 pr-8 sm:pl-9 sm:pr-10'
      : side === 'right'
        ? 'pl-8 pr-7 sm:pl-10 sm:pr-9'
        : 'pl-6 pr-5 sm:pl-8 sm:pr-7';

  const paddedNum = page ? String(page.pageNumber).padStart(2, '0') : '';
  const paddedTotal = String(totalPages).padStart(2, '0');

  return (
    <div
      className={`vidya-book-paper ${paperSideClass} ${padSide} relative flex h-full w-full flex-col py-5 sm:py-6 overflow-hidden`}
    >
      {/* Subtle textbook running header */}
      <div className="mb-3.5 flex shrink-0 items-center justify-between gap-2 border-b border-[#DED5C2] pb-2 text-[10px] font-mono uppercase tracking-[0.08em] text-[#60636A] select-none">
        {side === 'left' ? (
          <>
            <span className="truncate font-semibold text-[#315F91]">
              {unitNumber} · L{lessonNumber}
            </span>
            <span className="truncate max-w-[66%]">{lessonTitle}</span>
          </>
        ) : (
          <>
            <span className="truncate max-w-[70%]">
              {page ? page.sectionTitle : 'End of Lesson'}
            </span>
            <span className="shrink-0 font-semibold text-[#7865A8]">VIDYA</span>
          </>
        )}
      </div>

      {/* Main readable textbook body */}
      {page ? (
        <div
          ref={scrollRef}
          className={`vidya-book-scroll flex-1 min-h-0 pr-1 ${
            isFlipFace ? 'overflow-hidden' : 'overflow-y-auto'
          }`}
        >
          {/* Formal chapter masthead solely on Page 1 */}
          {page.pageNumber === 1 && (
            <div className="mb-4 border-b border-[#D5CBB5] pb-3.5">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7865A8]">
                {unitNumber} · Chapter Reading
              </div>
              <h1
                className="mt-1 text-[1.45rem] sm:text-[1.6rem] font-bold leading-[1.2] text-[#1E242E]"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                {lessonTitle}
              </h1>
            </div>
          )}

          <div className="vidya-book-content space-y-2">
            {page.blocks.map((block, idx) => (
              <MarkdownBlockView
                key={`p${page.pageNumber}-b${idx}`}
                block={block}
                index={page.pageNumber === 1 ? idx : idx + 1}
                lessonId={lessonId}
                resolvedQuickCheckIds={resolvedQuickCheckIds}
                onResolveQuickCheck={onResolveQuickCheck}
                onExpandVisual={onExpandVisual}
                bookMode={true}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Graceful Warm Ivory End-of-Lesson Facing Page (for odd page counts) */
        <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D5CBB5] bg-[#FAF6EA] text-[#315F91]">
            <BookOpen size={22} />
          </div>
          <p className="mt-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#7865A8]">
            End of Chapter
          </p>
          <h3
            className="mt-1.5 text-xl font-bold text-[#1E242E]"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            {lessonTitle}
          </h3>
          <p className="mt-2 max-w-xs text-[13.5px] leading-relaxed text-[#60636A]">
            You have reached the final page of this lesson. Mark it complete to record your study progress.
          </p>
          {!isFlipFace && onToggleComplete && (
            <button
              type="button"
              onClick={onToggleComplete}
              className={`mt-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                isCompleted
                  ? 'border-[#315F91]/40 bg-[#315F91]/12 text-[#1F3B5E]'
                  : 'border-[#315F91] bg-[#315F91] text-[#FAF6EA] hover:bg-[#264D77]'
              }`}
            >
              <CheckCircle2 size={14} />
              <span>{isCompleted ? 'Lesson Completed' : 'Mark Lesson Complete'}</span>
            </button>
          )}
        </div>
      )}

      {/* Textbook Running Footer & Page Number */}
      <div className="mt-3 flex shrink-0 items-center justify-between border-t border-[#DED5C2] pt-2 text-[10.5px] font-mono text-[#60636A] tabular-nums select-none">
        {side === 'left' ? (
          <>
            <span className="font-semibold text-[#292C32]">{paddedNum}</span>
            <span className="text-[9.5px] uppercase tracking-wider opacity-70">
              {canTurnPrev ? '← Corner flips back' : 'CS-301 Textbook'}
            </span>
          </>
        ) : (
          <>
            <span className="text-[9.5px] uppercase tracking-wider opacity-70">
              {canTurnNext ? 'Corner flips next →' : page ? `Page ${paddedNum} of ${paddedTotal}` : 'VIDYA Edition'}
            </span>
            <span className="font-semibold text-[#292C32]">{paddedNum || '—'}</span>
          </>
        )}
      </div>

      {/* Subtle Outer Corner Clickable Page-Turn Affordances (never hijacks text selection) */}
      {!isFlipFace && (side === 'left' || side === 'single') && canTurnPrev && onTurnPrev && (
        <button
          type="button"
          onClick={onTurnPrev}
          aria-label="Turn to previous page"
          title="Previous page"
          className="vidya-corner-curl-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
        />
      )}
      {!isFlipFace && (side === 'right' || side === 'single') && canTurnNext && onTurnNext && (
        <button
          type="button"
          onClick={onTurnNext}
          aria-label="Turn to next page"
          title="Next page"
          className="vidya-corner-curl-right focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
        />
      )}
    </div>
  );
}
