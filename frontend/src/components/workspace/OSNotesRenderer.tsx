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
  collapseTocRail?: boolean;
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
  collapseTocRail = false,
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
      {/* Dark Translucent Syllabus & Concepts Panel */}
      {(lesson.syllabusTopics.length > 0 || lesson.coreConcepts.length > 0) && (
        <section
          aria-label="Syllabus Coverage and Core Concepts"
          className="app-glass app-glass-info rounded-[18px] p-4 sm:p-5 space-y-3"
        >
          {lesson.syllabusTopics.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3 relative z-10">
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-medium uppercase tracking-wider text-[#35B4A5] shrink-0 pt-0.5">
                <BookOpen size={13} />
                <span>Syllabus</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {lesson.syllabusTopics.map((topic) => (
                  <span
                    key={topic}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#111F25]/90 border border-[#243840] text-[11.5px] font-normal text-[#B3C0C5]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}

          {lesson.coreConcepts.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3 pt-2.5 border-t border-[#243840] relative z-10">
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-medium uppercase tracking-wider text-[#4FA7BD] shrink-0 pt-0.5">
                <Layers size={13} />
                <span>Concepts</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {lesson.coreConcepts.map((concept) => (
                  <span
                    key={concept}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#15262D] border border-[#30464D] text-[11.5px] font-mono font-normal text-[#E8EFF1]"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Compact Dropdown Table of Contents (always on < xl, and on < 2xl when Ask VIDYA panel is open) */}
      {tocSections.length > 0 && (
        <div className={collapseTocRail ? '2xl:hidden' : 'xl:hidden'}>
          <LessonTableOfContents
            sections={tocSections}
            scrollContainerRef={scrollContainerRef}
            variant="compact"
          />
        </div>
      )}

      {/* Restrained Liquid Glass Theory Section Cards + Sticky TOC Rail */}
      <div
        className={
          collapseTocRail
            ? '2xl:grid 2xl:grid-cols-[minmax(0,1fr)_232px] 2xl:gap-7 2xl:items-start'
            : 'xl:grid xl:grid-cols-[minmax(0,1fr)_232px] 2xl:grid-cols-[minmax(0,1fr)_248px] xl:gap-8 xl:items-start'
        }
      >
        <article className="min-w-0 space-y-6">
          {sectionGroups.map((group, secIdx) => {
            const theme = group.heading
              ? getSectionHeadingAccent(group.heading.text, secIdx)
              : getSectionHeadingAccent('overview', secIdx);

            const glassVariantClass =
              theme.iconKind === 'alert'
                ? 'app-glass-warning'
                : theme.iconKind === 'sparkles'
                  ? 'app-glass-example'
                  : theme.iconKind === 'cpu'
                    ? 'app-glass-info'
                    : theme.iconKind === 'layers'
                      ? 'app-glass-concept'
                      : 'app-glass-intro';

            return (
              <section
                key={group.key}
                id={group.heading?.id}
                className={`app-glass ${glassVariantClass} rounded-[18px] sm:rounded-[20px] px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7 space-y-2.5 transition-colors duration-200 scroll-mt-24`}
              >
                {group.heading && (
                  <div className="relative z-10 flex items-center gap-3 pb-3 mb-2 border-b border-[#243840]/90">
                    <span
                      className={`inline-flex w-8 h-8 rounded-lg border items-center justify-center shrink-0 ${theme.iconBoxClass}`}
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

                <div className="relative z-10 space-y-2">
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
                </div>
              </section>
            );
          })}
        </article>

        {tocSections.length > 0 && (
          <div className={collapseTocRail ? 'hidden 2xl:block' : 'hidden xl:block'}>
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
