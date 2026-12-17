import React, { useMemo } from 'react';
import { BookOpen, Layers, Sparkles } from 'lucide-react';
import type { OSLessonMeta } from '../../content/operating-systems/types';
import LessonTableOfContents, { type TocSection } from './LessonTableOfContents';
import {
  MarkdownBlockView,
  parseMarkdownBlocks,
  type MdBlock,
} from './osMarkdownBlocks';

interface OSNotesRendererProps {
  lesson: OSLessonMeta;
  markdown: string;
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  resolvedQuickCheckIds?: string[];
  onResolveQuickCheck?: (checkId: string) => void;
}

export default function OSNotesRenderer({
  lesson,
  markdown,
  scrollContainerRef,
  resolvedQuickCheckIds = [],
  onResolveQuickCheck,
}: OSNotesRendererProps) {
  const blocks = useMemo(() => parseMarkdownBlocks(markdown), [markdown]);

  const tocSections: TocSection[] = useMemo(
    () =>
      blocks
        .filter(
          (b): b is Extract<MdBlock, { type: 'heading' }> =>
            b.type === 'heading' && (b.level === 2 || b.level === 3)
        )
        .map((h) => ({
          id: h.id,
          text: h.text,
          level: h.level as 2 | 3,
        })),
    [blocks]
  );

  return (
    <div className="space-y-6">
      {/* Compact Structured Lesson Overview: Syllabus Coverage + Core Concepts */}
      {(lesson.syllabusTopics.length > 0 || lesson.coreConcepts.length > 0) && (
        <section
          aria-label="Syllabus Coverage and Core Concepts"
          className="rounded-2xl bg-[#0D1415]/95 border border-[rgba(150,190,185,0.16)] p-4 sm:p-5 space-y-3.5"
        >
          {lesson.syllabusTopics.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3">
              <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#20C9B7] shrink-0 pt-0.5">
                <BookOpen size={13} />
                <span>Syllabus Scope</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {lesson.syllabusTopics.map((topic) => (
                  <span
                    key={topic}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#101819] border border-[rgba(150,190,185,0.15)] text-[11px] text-[#D7E2E1]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}

          {lesson.coreConcepts.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3 pt-2.5 border-t border-[rgba(150,190,185,0.1)]">
              <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#5EEAD4] shrink-0 pt-0.5">
                <Layers size={13} />
                <span>Core Concepts ({lesson.coreConcepts.length})</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {lesson.coreConcepts.map((concept) => (
                  <span
                    key={concept}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#142021] border border-[rgba(32,201,183,0.28)] text-[11px] font-mono text-[#5EEAD4]"
                  >
                    <Sparkles size={10} className="text-[#20C9B7]" />
                    <span>{concept}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Compact Dropdown Table of Contents on Mobile / Tablet / Small Desktop */}
      {tocSections.length > 0 && (
        <div className="xl:hidden">
          <LessonTableOfContents
            sections={tocSections}
            scrollContainerRef={scrollContainerRef}
            variant="compact"
          />
        </div>
      )}

      {/* Two-Column Textbook Reading Layout (Desktop xl+: Wide Interactive Canvas + Sticky Right TOC Rail) */}
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_230px] 2xl:grid-cols-[minmax(0,1fr)_248px] xl:gap-6 xl:items-start">
        <article className="min-w-0 rounded-2xl bg-[#0D1415]/95 border border-[rgba(150,190,185,0.14)] px-4 py-5 sm:px-8 sm:py-8 lg:px-10 lg:py-9 space-y-2 shadow-[0_18px_50px_rgba(0,0,0,0.3)]">
          {blocks.map((block, idx) => (
            <MarkdownBlockView
              key={idx}
              block={block}
              index={idx}
              lessonId={lesson.id}
              resolvedQuickCheckIds={resolvedQuickCheckIds}
              onResolveQuickCheck={onResolveQuickCheck}
            />
          ))}
        </article>

        {tocSections.length > 0 && (
          <div className="hidden xl:block">
            <LessonTableOfContents
              sections={tocSections}
              scrollContainerRef={scrollContainerRef}
              variant="rail"
            />
          </div>
        )}
      </div>
    </div>
  );
}
