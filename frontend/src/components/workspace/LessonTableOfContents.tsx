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
      <div className="rounded-xl border border-[#273449] bg-[#111827]">
        <button
          type="button"
          onClick={() => setCompactOpen((v) => !v)}
          aria-expanded={compactOpen}
          className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs cursor-pointer"
        >
          <span className="flex items-center gap-2 min-w-0">
            <ListChecks size={14} className="text-[#60A5FA] shrink-0" />
            <span className="font-mono uppercase tracking-wider text-[10.5px] text-[#94A3B8] shrink-0">
              Contents ({sections.length}):
            </span>
            <span className="truncate font-normal text-[#F8FAFC]">
              {activeSection?.text}
            </span>
          </span>
          {compactOpen ? (
            <ChevronUp size={14} className="text-[#94A3B8] shrink-0" />
          ) : (
            <ChevronDown size={14} className="text-[#94A3B8] shrink-0" />
          )}
        </button>

        {compactOpen && (
          <nav
            aria-label="Lesson sections"
            className="max-h-64 overflow-y-auto border-t border-[#273449] px-3 py-2 space-y-1"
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
                  className={`flex items-start gap-2 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${isSub ? 'pl-6 text-[11.5px]' : 'font-normal'
                    } ${isCurrent
                      ? 'bg-[#172033] text-[#F1F5F9] border border-[#3B82F6]/36'
                      : 'text-[#94A3B8] hover:bg-[#0F172A] hover:text-[#F1F5F9]'
                    }`}
                >
                  <Hash
                    size={11}
                    className={`mt-0.5 shrink-0 ${isCurrent ? 'text-[#60A5FA]' : 'text-[#64748B]'}`}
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
      className="sticky top-[84px] rounded-2xl border border-[#273449] bg-[#0B1120] px-4 py-4 space-y-3 max-h-[calc(100vh-7.5rem)] overflow-y-auto shadow-[0_14px_34px_rgba(2,6,23,0.5)]"
    >
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#273449]">
        <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#94A3B8]">
          <ListChecks size={13} className="text-[#60A5FA]" />
          <span>On This Page</span>
        </div>
        <span className="font-mono text-[10px] text-[#94A3B8] tabular-nums">
          {sections.length}
        </span>
      </div>

      <nav className="border-l border-[#273449] pl-3 space-y-1">
        {sections.map((sec) => {
          const isCurrent = sec.id === activeId;
          const isSub = sec.level === 3;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={(e) => handleJump(e, sec.id)}
              aria-current={isCurrent ? 'location' : undefined}
              className={`block rounded-r-md border-l-2 -ml-[13px] py-1.5 pr-2 text-[12.5px] leading-[1.4] transition-colors duration-150 motion-reduce:transition-none ${isSub ? 'pl-5 text-[11.5px] font-normal' : 'pl-3 font-medium'
                } ${isCurrent
                  ? 'border-[#3B82F6] bg-[#111827] text-[#F1F5F9]'
                  : 'border-transparent text-[#94A3B8] hover:border-[#334155] hover:text-[#CBD5E1]'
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
