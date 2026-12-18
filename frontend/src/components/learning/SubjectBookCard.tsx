import React from 'react';
import { Link } from 'react-router-dom';
import type { SubjectItem } from '../../data/subjectsCatalog';
import { getBookPalette } from './bookThemes';
import BookSpine from './BookSpine';
import BookCover from './BookCover';
import BookPageEdges from './BookPageEdges';

interface SubjectBookCardProps {
  subject: SubjectItem;
  completedCount?: number;
  totalLessons?: number;
  overallProgressPct?: number;
  onLockedClick?: (subject: SubjectItem) => void;
}

/**
 * Interactive digital textbook card combining a hardcover spine, textured front cover,
 * layered page edges, and restrained lift/perspective hover dynamics.
 */
export default function SubjectBookCard({
  subject,
  completedCount = 0,
  totalLessons = 56,
  overallProgressPct = 0,
  onLockedClick,
}: SubjectBookCardProps) {
  const isUnlocked = subject.status === 'unlocked';
  const palette = getBookPalette(subject.id);

  const bookBody = (
    <div className="vidya-book-stage relative pr-[7px] pb-[6px] h-full">
      <div
        className="vidya-book-card group relative flex h-full min-h-[436px] w-full rounded-[10px] border transition-colors"
        style={{
          borderColor: palette.borderDefault,
        }}
      >
        <BookPageEdges />
        <BookSpine palette={palette} code={subject.code} isActive={isUnlocked} />
        <BookCover
          subject={subject}
          palette={palette}
          isUnlocked={isUnlocked}
          completedCount={completedCount}
          totalLessons={totalLessons}
          overallProgressPct={overallProgressPct}
        />
      </div>
    </div>
  );

  if (isUnlocked) {
    return (
      <Link
        to={subject.path}
        aria-label={`Open ${subject.title} (${subject.code})`}
        className="vidya-book-wrap block h-full focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0F172A] rounded-xl"
      >
        {bookBody}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onLockedClick?.(subject)}
      aria-label={`${subject.title} (${subject.code}) — Coming Soon`}
      className="vidya-book-wrap block w-full h-full text-left cursor-not-allowed focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0F172A] rounded-xl opacity-90 hover:opacity-100 transition-opacity"
    >
      {bookBody}
    </button>
  );
}
