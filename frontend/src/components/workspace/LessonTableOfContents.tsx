import React, { useEffect, useState } from 'react';
import { ListChecks, Hash } from 'lucide-react';

export interface TocSection {
  id: string;
  text: string;
}

interface LessonTableOfContentsProps {
  sections: TocSection[];
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
}

/**
 * Interactive section index tracking active viewport heading inside the scrollable lesson pane.
 */
export default function LessonTableOfContents({
  sections,
  scrollContainerRef,
}: LessonTableOfContentsProps) {
  const [observedId, setObservedId] = useState<string>('');
  const activeId = sections.some((s) => s.id === observedId)
    ? observedId
    : sections[0]?.id ?? '';

  useEffect(() => {
    if (sections.length === 0) return;

    const rootEl = scrollContainerRef?.current ?? null;
    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setObservedId(visible[0].target.id);
        }
      },
      {
        root: rootEl,
        rootMargin: '-12% 0px -65% 0px',
        threshold: [0, 0.25, 0.75],
      }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections, scrollContainerRef]);

  if (sections.length === 0) return null;

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    e.preventDefault();
    setObservedId(sectionId);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <nav aria-label="Lesson section index" className="space-y-2.5">
      <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#889B9A]">
        <ListChecks size={13} className="text-[#20C9B7]" />
        <span>On This Page ({sections.length})</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {sections.map((sec) => {
          const isCurrent = sec.id === activeId;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={(e) => handleJump(e, sec.id)}
              aria-current={isCurrent ? 'location' : undefined}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs transition-all duration-150 motion-reduce:transition-none ${
                isCurrent
                  ? 'bg-[#142929] border-[rgba(32,201,183,0.45)] text-[#5EEAD4] shadow-[0_0_12px_rgba(32,201,183,0.14)] font-medium'
                  : 'bg-[#080D0E] hover:bg-[#142021] border-[rgba(150,190,185,0.13)] hover:border-[rgba(32,201,183,0.3)] text-[#A3B1B0] hover:text-[#F5F7F7]'
              }`}
            >
              <Hash size={10.5} className={isCurrent ? 'text-[#20C9B7]' : 'text-[#515F5E]'} />
              <span>{sec.text}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

