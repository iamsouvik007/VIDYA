import React from 'react';
import type { SubjectItem } from '../../data/subjectsCatalog';
import SubjectBookCard from './SubjectBookCard';

interface SubjectLibraryProps {
  subjects: SubjectItem[];
  completedCount: number;
  totalLessons: number;
  overallProgressPct: number;
  onLockedClick: (subject: SubjectItem) => void;
}

/**
 * Responsive digital textbook bookshelf grid (3 columns on xl+, 2 on lg, 1 on tablet/mobile).
 * Keeps every hardcover book spacious alongside the StudentLayout sidebar on md viewports.
 */
export default function SubjectLibrary({
  subjects,
  completedCount,
  totalLessons,
  overallProgressPct,
  onLockedClick,
}: SubjectLibraryProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-9">
      {subjects.map((subject) => (
        <div key={subject.id} className="w-full max-w-[400px] mx-auto lg:max-w-none h-full">
          <SubjectBookCard
            subject={subject}
            completedCount={subject.status === 'unlocked' ? completedCount : 0}
            totalLessons={subject.status === 'unlocked' ? totalLessons : 0}
            overallProgressPct={subject.status === 'unlocked' ? overallProgressPct : 0}
            onLockedClick={onLockedClick}
          />
        </div>
      ))}
    </div>
  );
}
