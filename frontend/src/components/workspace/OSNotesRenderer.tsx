import React, { useMemo } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
} from 'lucide-react';
import type { OSLessonMeta } from '../../content/operating-systems/types';
import LessonTableOfContents, { type TocSection } from './LessonTableOfContents';
import {
  MarkdownBlockView,
  getSectionHeadingAccent,
  groupBlocksIntoSections,
  parseMarkdownBlocks,
  renderInline,
  type MdBlock,
  type SectionIconKind,
} from './osMarkdownBlocks';

interface OSNotesRendererProps {
  lesson: OSLessonMeta;
  markdown: string;
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  resolvedQuickCheckIds?: string[];
  onResolveQuickCheck?: (checkId: string) => void;
}

function SectionHeadingIcon({ kind }: { kind: SectionIconKind }) {
  switch (kind) {
    case 'cpu':
      return <Cpu size={14} />;
    case 'layers':
      return <Layers size={14} />;
    case 'alert':
      return <AlertTriangle size={14} />;
    case 'check':
      return <CheckCircle2 size={14} />;
    case 'sparkles':
      return <Sparkles size={14} />;
    case 'book':
    default:
      return <BookOpen size={14} />;
  }
}

export default function OSNotesRenderer({
  lesson,
  markdown,
  scrollContainerRef,
  resolvedQuickCheckIds = [],
  onResolveQuickCheck,
}: OSNotesRendererProps) {
  const blocks = useMemo(() => parseMarkdownBlocks(markdown), [markdown]);
  const sectionGroups = useMemo(() => groupBlocksIntoSections(blocks), [blocks]);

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
      {/* Understated Syllabus Coverage & Core Concepts Strip */}
      {(lesson.syllabusTopics.length > 0 || lesson.coreConcepts.length > 0) && (
        <section
          aria-label="Syllabus Coverage and Core Concepts"
          className="rounded-xl bg-[#090B0C]/92 border border-white/[0.08] p-3.5 sm:p-4 space-y-2.5"
        >
          {lesson.syllabusTopics.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3">
              <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-normal uppercase tracking-wider text-[#20C9B7] shrink-0 pt-0.5">
                <BookOpen size={12} />
                <span>Syllabus</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {lesson.syllabusTopics.map((topic) => (
                  <span
                    key={topic}
                    className="inline-flex items-center px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.08] text-[11px] font-normal text-[#B9C5C4]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}

          {lesson.coreConcepts.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3 pt-2 border-t border-white/[0.06]">
              <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-normal uppercase tracking-wider text-[#748483] shrink-0 pt-0.5">
                <Layers size={12} className="text-[#20C9B7]" />
                <span>Concepts</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {lesson.coreConcepts.map((concept) => (
                  <span
                    key={concept}
                    className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#20C9B7]/[0.07] border border-[#20C9B7]/22 text-[11px] font-mono font-normal text-[#5EEAD4]"
                  >
                    {concept}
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

      {/* Codexa-Inspired Bordered Section Boxes + Quiet Sticky TOC Rail */}
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_224px] 2xl:grid-cols-[minmax(0,1fr)_240px] xl:gap-8 xl:items-start">
        <article className="min-w-0 space-y-6">
          {sectionGroups.map((group, secIdx) => {
            const theme = group.heading
              ? getSectionHeadingAccent(group.heading.text, secIdx)
              : getSectionHeadingAccent('overview', secIdx);

            return (
              <section
                key={group.key}
                id={group.heading?.id}
                className={`rounded-2xl bg-[#090B0C]/92 border ${theme.cardBorderClass} px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7 space-y-2 transition-colors duration-200 scroll-mt-20`}
              >
                {group.heading && (
                  <div className="flex items-center gap-3 pb-3 mb-2 border-b border-white/[0.06]">
                    <span
                      className={`inline-flex w-7 h-7 rounded-lg border items-center justify-center shrink-0 ${theme.iconBoxClass}`}
                      aria-hidden="true"
                    >
                      <SectionHeadingIcon kind={theme.iconKind} />
                    </span>
                    <h2
                      className={`font-display font-semibold text-[19px] sm:text-[22px] leading-[1.25] tracking-tight ${theme.titleTextClass}`}
                    >
                      {renderInline(group.heading.text)}
                    </h2>
                  </div>
                )}

                {group.items.map(({ block, originalIndex }) => (
                  <MarkdownBlockView
                    key={`${group.key}-${originalIndex}`}
                    block={block}
                    index={originalIndex}
                    lessonId={lesson.id}
                    resolvedQuickCheckIds={resolvedQuickCheckIds}
                    onResolveQuickCheck={onResolveQuickCheck}
                  />
                ))}
              </section>
            );
          })}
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
