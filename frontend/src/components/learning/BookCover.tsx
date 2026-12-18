import React from 'react';
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import type { SubjectItem } from '../../data/subjectsCatalog';
import type { BookPalette } from './bookThemes';
import BookArtwork from './BookArtwork';

interface BookCoverProps {
  subject: SubjectItem;
  palette: BookPalette;
  isUnlocked: boolean;
  completedCount?: number;
  totalLessons?: number;
  overallProgressPct?: number;
}

/**
 * Hardcover textbook front face with academic series masthead, bespoke technical emblem,
 * structured course metadata, and availability/progress footer.
 */
export default function BookCover({
  subject,
  palette,
  isUnlocked,
  completedCount = 0,
  totalLessons = 56,
  overallProgressPct = 0,
}: BookCoverProps) {
  const Icon = subject.icon;

  return (
    <div
      className="relative flex-1 min-w-0 rounded-r-[10px] p-5 sm:p-6 flex flex-col justify-between overflow-hidden"
      style={{ background: palette.coverGradient }}
    >
      {/* Subtle linen/grain cover texture overlay */}
      <span
        aria-hidden="true"
        className="vidya-book-texture pointer-events-none absolute inset-0"
      />

      {/* Restrained top specular edge reflection */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-50"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${palette.accentSoft} 50%, transparent 100%)`,
        }}
      />

      {/* Upper Academic Masthead & Course Title */}
      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: palette.ruleColor }}>
          <span className="font-mono text-[9.5px] font-medium tracking-[0.18em] uppercase text-[#B3C0C5] truncate">
            VIDYA Academic Series
          </span>

          {isUnlocked ? (
            <span
              className="inline-flex items-center gap-1 shrink-0 px-2 py-0.5 rounded-full font-mono text-[9.5px] font-semibold border"
              style={{
                backgroundColor: palette.badgeBg,
                borderColor: palette.badgeBorder,
                color: palette.badgeText,
              }}
            >
              <CheckCircle2 size={10} />
              <span>Active</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 shrink-0 px-2 py-0.5 rounded-full font-mono text-[9.5px] font-medium bg-[#0B151A]/75 border border-[#2A3F47] text-[#9AAAB1]">
              <Lock size={9.5} />
              <span>Coming Soon</span>
            </span>
          )}
        </div>

        {/* Course code + category stamp */}
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase"
            style={{ color: palette.accentSoft }}
          >
            {subject.code}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono text-[#82939A]">
            <Icon size={12.5} style={{ color: palette.accentHex, opacity: 0.9 }} />
            <span>{palette.categoryLabel}</span>
          </span>
        </div>

        {/* Prominent Textbook Title */}
        <div className="space-y-1.5 min-h-[78px]">
          <h2 className="font-display font-bold text-[22px] sm:text-[23px] leading-[1.16] tracking-[-0.02em] text-[#E8EFF1] uppercase">
            {subject.title}
          </h2>
          <p className="font-mono text-[11px] leading-snug" style={{ color: palette.accentSoft }}>
            {subject.subtitle}
          </p>
        </div>

        {/* Bespoke Technical Cover Plate */}
        <div
          className="rounded-lg p-2.5 border bg-[#071014]/45"
          style={{ borderColor: palette.ruleColor }}
        >
          <BookArtwork
            subjectId={subject.id}
            accentHex={palette.accentHex}
            accentSoft={palette.accentSoft}
          />
        </div>

        <p className="text-[12px] leading-[1.58] text-[#B3C0C5] line-clamp-3">
          {subject.description}
        </p>
      </div>

      {/* Bottom Progress / Availability Footer */}
      <div className="relative z-10 pt-4 mt-5 border-t space-y-3" style={{ borderColor: palette.ruleColor }}>
        {isUnlocked ? (
          <>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#B3C0C5]">
                <span>
                  {completedCount} / {totalLessons} Lessons
                </span>
                <span className="font-semibold tabular-nums" style={{ color: palette.accentSoft }}>
                  {overallProgressPct}%
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#080F13] overflow-hidden border border-[#243840]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${overallProgressPct}%`,
                    background: `linear-gradient(90deg, #269B8D 0%, ${palette.accentSoft} 100%)`,
                  }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <span className="font-mono text-[10px] tracking-wider uppercase text-[#82939A]">
                {palette.editionLabel}
              </span>
              <span
                className="inline-flex items-center gap-1.5 font-display font-bold text-xs transition-transform duration-200 group-hover:translate-x-0.5"
                style={{ color: palette.accentSoft }}
              >
                <span>{completedCount > 0 ? 'Continue Learning' : 'Start Learning'}</span>
                <ArrowRight size={14} />
              </span>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
            <span className="text-[#82939A]">Curriculum in development</span>
            <span className="inline-flex items-center gap-1 text-[#9AAAB1] shrink-0">
              <Lock size={11.5} />
              <span>Locked</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
