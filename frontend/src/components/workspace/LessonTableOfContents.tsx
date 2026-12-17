import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Hash, ListChecks } from 'lucide-react';

export interface TocSection {
  id: string;
  text: string;
  level?: 2 | 3;
}

interface LessonTableOfContentsProps {
  sections: TocSection[];
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  variant?: 'rail' | 'compact';
}

/**
 * Hierarchical section index (H2 + H3) tracking active heading in the scrollable lesson container.
 */
export default function LessonTableOfContents({
  sections,
  scrollContainerRef,
  variant = 'rail',
}: LessonTableOfContentsProps) {
  const [observedId, setObservedId] = useState<string>('');
  const [compactOpen, setCompactOpen] = useState(false);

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
        rootMargin: '-14% 0px -65% 0px',
        threshold: [0, 0.25, 0.75],
      }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections, scrollContainerRef]);

  if (sections.length === 0) return null;

  const activeSection = sections.find((s) => s.id === activeId) ?? sections[0];

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    e.preventDefault();
    setObservedId(sectionId);
    setCompactOpen(false);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  if (variant === 'compact') {
    return (
      <div className="rounded-xl border border-[rgba(150,190,185,0.14)] bg-[#0D1415]/95">
        <button
          type="button"
          onClick={() => setCompactOpen((v) => !v)}
          aria-expanded={compactOpen}
          className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-xs cursor-pointer"
        >
          <span className="flex items-center gap-2 min-w-0">
            <ListChecks size={14} className="text-[#20C9B7] shrink-0" />
            <span className="font-mono uppercase tracking-wider text-[10.5px] text-[#889B9A] shrink-0">
              Contents ({sections.length}):
            </span>
            <span className="truncate font-medium text-[#5EEAD4]">
              {activeSection?.text}
            </span>
          </span>
          {compactOpen ? (
            <ChevronUp size={15} className="text-[#A3B1B0] shrink-0" />
          ) : (
            <ChevronDown size={15} className="text-[#A3B1B0] shrink-0" />
          )}
        </button>

        {compactOpen && (
          <nav
            aria-label="Lesson sections"
            className="max-h-64 overflow-y-auto border-t border-[rgba(150,190,185,0.12)] px-3 py-2 space-y-1"
          >
            {sections.map((sec) => {
              const isCurrent = sec.id === activeId;
              const isSub = sec.level === 3;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => handleJump(e, sec.id)}
                  aria-current={isCurrent ? 'location' : undefined}
                  className={`flex items-start gap-2 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                    isSub ? 'pl-6 text-[11.5px]' : 'font-medium'
                  } ${
                    isCurrent
                      ? 'bg-[#142929] text-[#5EEAD4]'
                      : 'text-[#A3B1B0] hover:bg-[#142021] hover:text-[#F5F7F7]'
                  }`}
                >
                  <Hash
                    size={11}
                    className={`mt-0.5 shrink-0 ${isCurrent ? 'text-[#20C9B7]' : 'text-[#515F5E]'}`}
                  />
                  <span className="leading-snug">{sec.text}</span>
                </a>
              );
            })}
          </nav>
        )}
      </div>
    );
  }

  return (
    <aside
      aria-label="On this page"
      className="sticky top-20 rounded-2xl border border-[rgba(150,190,185,0.14)] bg-[#0D1415]/90 p-4 space-y-3 max-h-[calc(100vh-7rem)] overflow-y-auto"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[rgba(150,190,185,0.12)] pb-2.5">
        <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#889B9A]">
          <ListChecks size={13} className="text-[#20C9B7]" />
          <span>On This Page</span>
        </div>
        <span className="font-mono text-[10px] text-[#748483] tabular-nums">
          {sections.length}
        </span>
      </div>

      <nav className="space-y-1">
        {sections.map((sec) => {
          const isCurrent = sec.id === activeId;
          const isSub = sec.level === 3;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={(e) => handleJump(e, sec.id)}
              aria-current={isCurrent ? 'location' : undefined}
              className={`block rounded-lg border-l-2 py-1.5 pr-2 text-xs leading-snug transition-all duration-150 motion-reduce:transition-none ${
                isSub ? 'pl-5 text-[11.5px]' : 'pl-3 font-medium'
              } ${
                isCurrent
                  ? 'border-[#20C9B7] bg-[#142929]/90 text-[#5EEAD4]'
                  : 'border-transparent text-[#889B9A] hover:border-[rgba(150,190,185,0.3)] hover:bg-[#142021]/60 hover:text-[#F5F7F7]'
              }`}
            >
              {sec.text}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
