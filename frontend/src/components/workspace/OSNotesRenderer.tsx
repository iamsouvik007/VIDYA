import React, { useState, useMemo } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import type {
  OSLessonMeta,
  SimulatorId,
  VisualComponentId,
} from '../../content/operating-systems/types';
import { findQuickCheckById } from '../../content/operating-systems/quickChecks';
import { OSUnitDiagram } from './OSUnitDiagrams';
import { SimulatorHost } from './simulators/SimulatorHost';
import { InlineQuickCheck } from './InlineQuickCheck';
import {
  LessonCallout,
  ConceptCard,
  TakeawayCard,
  WarningCallout,
  TechnicalInsight,
  InterviewTip,
  PracticalExample,
} from './LessonCallouts';
import PremiumCodeBlock from './PremiumCodeBlock';
import ComparisonTable from './ComparisonTable';
import LessonTableOfContents from './LessonTableOfContents';

interface OSNotesRendererProps {
  lesson: OSLessonMeta;
  markdown: string;
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  resolvedQuickCheckIds?: string[];
  onResolveQuickCheck?: (checkId: string) => void;
}

type MdBlock =
  | { type: 'heading'; level: 1 | 2 | 3 | 4; text: string; id: string }
  | { type: 'paragraph'; text: string }
  | { type: 'blockquote'; lines: string[] }
  | { type: 'code'; lang: string; code: string }
  | { type: 'math'; tex: string }
  | { type: 'diagram'; diagramId: VisualComponentId }
  | { type: 'simulator'; simulatorId: SimulatorId }
  | { type: 'quickcheck'; checkId: string }
  | {
    type: 'table';
    headers: string[];
    alignments: Array<'left' | 'right' | 'center'>;
    rows: string[][];
  }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'image'; alt: string; src: string; caption?: string }
  | { type: 'hr' };

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const PITFALL_BOLD_PATTERN =
  /\b(avoid|never|mistake|trap|starvation|zombie|orphan|crash|overflow|overhead|thrashing|bottleneck|danger|blocking)\b/i;

const KERNEL_BOLD_PATTERN =
  /\b(kernel|pcb|mmu|tlb|syscall|system call|virtual memory|address space|process|thread|scheduler|context switch|interrupt|paging|descriptor|user mode|kernel mode)\b/i;

function formatLatexMath(expr: string): string {
  return expr
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\lfloor/g, '⌊')
    .replace(/\\rfloor/g, '⌋')
    .replace(/\\langle/g, '⟨')
    .replace(/\\rangle/g, '⟩')
    .replace(/\\implies/g, '⇒')
    .replace(/\\to/g, '→')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\approx/g, '≈')
    .replace(/\\times/g, '×')
    .replace(/\\bmod/g, 'mod')
    .replace(/\\sum/g, 'Σ')
    .replace(/\\tau/g, 'τ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\ln/g, 'ln')
    .replace(/\\dots/g, '…')
    .replace(/\\infty/g, '∞')
    .replace(/\\,/g, ' ')
    .trim();
}

/**
 * Safe inline formatter supporting **bold**, *italic*, `inline code`, \(math\), [link](url)
 * while preserving every character verbatim and adding purposeful semantic emphasis.
 */
function renderInline(text: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\\\([^)]+\\\)|\[[^\]]+\]\([^)]+\))/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];

    if (token.startsWith('\\(') && token.endsWith('\\)')) {
      parts.push(
        <span key={key++} className="font-mono text-[0.92em] font-semibold text-[#7DD3FC]">
          {formatLatexMath(token.slice(2, -2))}
        </span>
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      const inner = token.slice(2, -2);
      const toneClass = PITFALL_BOLD_PATTERN.test(inner)
        ? 'text-[#FCA5A5]'
        : KERNEL_BOLD_PATTERN.test(inner)
          ? 'text-[#C4B5FD]'
          : 'text-[#F5F7F7]';
      parts.push(
        <strong key={key++} className={`font-semibold ${toneClass}`}>
          {inner}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={key++} className="italic text-[#D8E5E4]">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={key++}
          className="px-1.5 py-0.5 mx-0.5 rounded-md bg-[#122021] border border-[rgba(32,201,183,0.24)] text-[0.87em] font-mono text-[#5EEAD4]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('[')) {
      const m = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) {
        const [, label, href] = m;
        const safeHref =
          href.startsWith('https://') || href.startsWith('http://') || href.startsWith('/')
            ? href
            : '#';
        parts.push(
          <a
            key={key++}
            href={safeHref}
            target={safeHref.startsWith('http') ? '_blank' : undefined}
            rel={safeHref.startsWith('http') ? 'noreferrer noopener' : undefined}
            className="text-[#36E0CC] underline underline-offset-4 hover:text-[#80E8DA] transition-colors"
          >
            {label}
          </a>
        );
      } else {
        parts.push(token);
      }
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function parseMarkdownBlocks(raw: string): MdBlock[] {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const blocks: MdBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    const directiveMatch = trimmed.match(/^\[\[(DIAGRAM|SIM|CHECK):([a-z0-9-]+)\]\]$/i);
    if (directiveMatch) {
      const kind = directiveMatch[1].toUpperCase();
      const targetId = directiveMatch[2];
      if (kind === 'DIAGRAM') {
        blocks.push({ type: 'diagram', diagramId: targetId as VisualComponentId });
      } else if (kind === 'SIM') {
        blocks.push({ type: 'simulator', simulatorId: targetId as SimulatorId });
      } else if (kind === 'CHECK') {
        blocks.push({ type: 'quickcheck', checkId: targetId });
      }
      i++;
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim() || 'text';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ type: 'code', lang, code: codeLines.join('\n') });
      continue;
    }

    if (trimmed === '\\[' || trimmed === '$$') {
      const endDelim = trimmed === '\\[' ? '\\]' : '$$';
      const mathLines: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== endDelim) {
        mathLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ type: 'math', tex: mathLines.join('\n').trim() });
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3 | 4;
      const text = headingMatch[2].trim();
      blocks.push({ type: 'heading', level, text, id: slugifyHeading(text) });
      i++;
      continue;
    }

    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const [, alt, src] = imgMatch;
      let caption: string | undefined;
      if (i + 1 < lines.length) {
        const nextBlankOrCap = lines[i + 1].trim();
        const capCandidateIdx = nextBlankOrCap === '' && i + 2 < lines.length ? i + 2 : i + 1;
        const capLine = lines[capCandidateIdx]?.trim() ?? '';
        if (/^\*[^*\n]+\*$/.test(capLine)) {
          caption = capLine.slice(1, -1);
          i = capCandidateIdx + 1;
          blocks.push({ type: 'image', alt, src, caption });
          continue;
        }
      }
      blocks.push({ type: 'image', alt, src });
      i++;
      continue;
    }

    if (trimmed.startsWith('>')) {
      const qLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'blockquote', lines: qLines });
      continue;
    }

    if (
      trimmed.startsWith('|') &&
      i + 1 < lines.length &&
      /^\|[\s:|\-]+\|$/.test(lines[i + 1].trim())
    ) {
      const splitRow = (rowLine: string) =>
        rowLine
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = splitRow(trimmed);
      const sepCells = splitRow(lines[i + 1]);
      const alignments: Array<'left' | 'right' | 'center'> = sepCells.map((cell) => {
        if (cell.startsWith(':') && cell.endsWith(':')) return 'center';
        if (cell.endsWith(':')) return 'right';
        return 'left';
      });
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      blocks.push({ type: 'table', headers, alignments, rows });
      continue;
    }

    const isUl = /^[-*]\s+/.test(trimmed);
    const isOl = /^\d+\.\s+/.test(trimmed);
    if (isUl || isOl) {
      const items: string[] = [];
      const ordered = isOl;
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (ordered && /^\d+\.\s+/.test(cur)) {
          items.push(cur.replace(/^\d+\.\s+/, ''));
          i++;
        } else if (!ordered && /^[-*]\s+/.test(cur)) {
          items.push(cur.replace(/^[-*]\s+/, ''));
          i++;
        } else if (
          cur === '' &&
          i + 1 < lines.length &&
          (ordered ? /^\d+\.\s+/ : /^[-*]\s+/).test(lines[i + 1].trim())
        ) {
          i++;
        } else {
          break;
        }
      }
      blocks.push({ type: 'list', ordered, items });
      continue;
    }

    const paraLines: string[] = [trimmed];
    i++;
    while (i < lines.length) {
      const next = lines[i].trim();
      if (
        !next ||
        next.startsWith('#') ||
        next.startsWith('```') ||
        next.startsWith('>') ||
        next.startsWith('!') ||
        next.startsWith('|') ||
        next.startsWith('[[') ||
        next === '\\[' ||
        next === '$$' ||
        /^---+$/.test(next) ||
        /^[-*]\s+/.test(next) ||
        /^\d+\.\s+/.test(next)
      ) {
        break;
      }
      paraLines.push(next);
      i++;
    }
    blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
  }

  return blocks;
}

/**
 * Formats block LaTeX equations with blue formula/interview accent framing.
 */
function MathEquationCard({ tex }: { tex: string }) {
  const fracMatch = tex.match(/^(.*?)\\frac\{([^}]+)\}\{([^}]+)\}(.*)$/);

  const cleanTex = (str: string) =>
    str
      .replace(/\\quad/g, '   |   ')
      .replace(/\\ /g, ' ')
      .replace(/\\/g, '')
      .trim();

  return (
    <div className="my-6 px-5 py-4.5 rounded-2xl bg-gradient-to-br from-[#0E1820] via-[#0D1415] to-[#090F12] border border-[rgba(56,189,248,0.3)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] overflow-x-auto">
      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#38BDF8] mb-2">
        Formula / Scheduling Metric
      </div>
      {fracMatch ? (
        <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-[14px] sm:text-base text-[#F5F7F7]">
          {fracMatch[1] && (
            <span className="text-[#7DD3FC] font-bold">{cleanTex(fracMatch[1])}</span>
          )}
          <div className="inline-flex flex-col items-center text-center px-2">
            <span className="pb-1 border-b border-[#38BDF8]/65 text-[#F5F7F7] font-semibold">
              {cleanTex(fracMatch[2])}
            </span>
            <span className="pt-1 text-[#A3B1B0]">{cleanTex(fracMatch[3])}</span>
          </div>
          {fracMatch[4] && <span className="text-[#7DD3FC]">{cleanTex(fracMatch[4])}</span>}
        </div>
      ) : (
        <div className="text-center font-mono text-[14px] sm:text-base font-semibold text-[#7DD3FC] tracking-wide whitespace-pre-wrap">
          {cleanTex(tex)}
        </div>
      )}
    </div>
  );
}

function SemanticQuoteBlock({ lines }: { lines: string[] }) {
  const joined = lines.join(' ');
  const content = lines.map((ln, idx) => <p key={idx}>{renderInline(ln)}</p>);

  if (/avoid|mistake|warning|trap|never|misunderstanding|pitfall/i.test(joined)) {
    return <WarningCallout>{content}</WarningCallout>;
  }
  if (/interview/i.test(joined)) {
    return <InterviewTip>{content}</InterviewTip>;
  }
  if (/recap|summary|takeaway|bottom line/i.test(joined)) {
    return <TakeawayCard>{content}</TakeawayCard>;
  }
  if (/remember|key distinction|central|mental model|rule|state tells/i.test(joined)) {
    return <ConceptCard>{content}</ConceptCard>;
  }
  if (/example|analogy|real-world|restaurant|office|browser tab/i.test(joined)) {
    return <PracticalExample>{content}</PracticalExample>;
  }
  return <TechnicalInsight>{content}</TechnicalInsight>;
}

function FigureImage({
  alt,
  src,
  caption,
}: {
  alt: string;
  src: string;
  caption?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="my-7 rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.16)] overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
      {!failed ? (
        <div className="bg-[#090F10] p-3 sm:p-5 flex items-center justify-center">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="max-h-[440px] w-auto max-w-full rounded-xl object-contain"
          />
        </div>
      ) : (
        <div className="p-5 text-center text-xs font-mono text-[#748483]">
          Diagram reference image unavailable offline: {alt}
        </div>
      )}
      {(caption || alt) && (
        <figcaption className="px-4 py-3 border-t border-[rgba(150,190,185,0.11)] text-xs sm:text-[13px] text-[#A3B1B0] italic text-center">
          {caption ?? alt}
        </figcaption>
      )}
    </figure>
  );
}

function getSectionHeadingAccent(text: string): {
  barClass: string;
  tag?: { label: string; badgeClass: string };
} {
  const lower = text.toLowerCase();
  if (/interview|faq|question|check your understanding/.test(lower)) {
    return {
      barClass: 'bg-[#38BDF8]',
      tag: {
        label: 'Interview Focus',
        badgeClass: 'bg-[#38BDF8]/12 text-[#7DD3FC] border-[rgba(56,189,248,0.28)]',
      },
    };
  }
  if (/summary|recap|takeaway/.test(lower)) {
    return {
      barClass: 'bg-[#34D399]',
      tag: {
        label: 'Key Recap',
        badgeClass: 'bg-[#34D399]/12 text-[#6EE7B7] border-[rgba(52,211,153,0.28)]',
      },
    };
  }
  if (/mistake|misunderstanding|starvation|pitfall|convoy|trap|limit/.test(lower)) {
    return {
      barClass: 'bg-[#F87171]',
      tag: {
        label: 'Watch Out',
        badgeClass: 'bg-[#F87171]/12 text-[#FCA5A5] border-[rgba(248,113,113,0.28)]',
      },
    };
  }
  if (/kernel|memory|protection|pcb|thread|scheduler|context switch|mode/.test(lower)) {
    return {
      barClass: 'bg-[#A78BFA]',
    };
  }
  if (/real-world|example|observe|linux/.test(lower)) {
    return {
      barClass: 'bg-[#F4A261]',
    };
  }
  return {
    barClass: 'bg-[#20C9B7]',
  };
}

export default function OSNotesRenderer({
  lesson,
  markdown,
  scrollContainerRef,
  resolvedQuickCheckIds = [],
  onResolveQuickCheck,
}: OSNotesRendererProps) {
  const blocks = useMemo(() => parseMarkdownBlocks(markdown), [markdown]);

  const tocSections = useMemo(
    () =>
      blocks.filter(
        (b): b is Extract<MdBlock, { type: 'heading' }> =>
          b.type === 'heading' && b.level === 2
      ),
    [blocks]
  );

  return (
    <div className="space-y-7">
      {/* Structured Overview + Core Concepts + Live Scrollspy Section Index */}
      {(lesson.coreConcepts.length > 0 || tocSections.length > 0) && (
        <section
          aria-label="Lesson Overview and Navigation"
          className="rounded-2xl bg-gradient-to-br from-[#0F1819] via-[#0D1415] to-[#0A1112] border border-[rgba(32,201,183,0.24)] p-5 sm:p-6 space-y-5 shadow-[0_14px_38px_rgba(0,0,0,0.28)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[rgba(150,190,185,0.12)]">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#20C9B7]">
              <BookOpen size={14} />
              <span>Syllabus Scope &amp; Core Concepts</span>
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

          {tocSections.length > 0 && (
            <LessonTableOfContents
              sections={tocSections}
              scrollContainerRef={scrollContainerRef}
            />
          )}
        </section>
      )}

      {/* Main Long-Form Educational Article Canvas */}
      <article className="rounded-2xl bg-[#0D1415]/95 border border-[rgba(150,190,185,0.14)] px-5 py-6 sm:px-9 sm:py-8 lg:px-11 lg:py-10 space-y-2 shadow-[0_18px_50px_rgba(0,0,0,0.3)]">
        {blocks.map((block, idx) => {
          const maybeDiagram = null;

          if (block.type === 'diagram') {
            return <OSUnitDiagram key={`diag-${idx}`} diagramId={block.diagramId} />;
          }

          if (block.type === 'simulator') {
            return <SimulatorHost key={`sim-${idx}`} simulatorId={block.simulatorId} />;
          }

          if (block.type === 'quickcheck') {
            const checkItem = findQuickCheckById(block.checkId);
            if (!checkItem) return null;
            return (
              <InlineQuickCheck
                key={`chk-${block.checkId}`}
                item={checkItem}
                resolved={resolvedQuickCheckIds.includes(block.checkId)}
                onMarkResolved={onResolveQuickCheck}
              />
            );
          }

          if (block.type === 'heading') {
            if (block.level === 1 && idx === 0) {
              return maybeDiagram;
            }
            if (block.level === 1 || block.level === 2) {
              const accent = getSectionHeadingAccent(block.text);
              return (
                <React.Fragment key={idx}>
                  <div className="pt-8 pb-3 mt-4 border-b border-[rgba(150,190,185,0.13)] flex flex-wrap items-center justify-between gap-2 scroll-mt-16" id={block.id}>
                    <h2 className="flex items-center gap-3 font-display font-bold text-[23px] sm:text-[26px] lg:text-[29px] leading-[1.24] text-[#F5F7F7] tracking-tight">
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-7 rounded-full shrink-0 ${accent.barClass}`}
                      />
                      <span>{renderInline(block.text)}</span>
                    </h2>
                    {accent.tag && (
                      <span
                        className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-mono font-bold uppercase tracking-wider ${accent.tag.badgeClass}`}
                      >
                        {accent.tag.label}
                      </span>
                    )}
                  </div>
                  {maybeDiagram}
                </React.Fragment>
              );
            }
            if (block.level === 3) {
              return (
                <React.Fragment key={idx}>
                  <h3
                    id={block.id}
                    className="pt-6 pb-1.5 font-display font-bold text-[19px] sm:text-[21px] lg:text-[23px] leading-[1.3] text-[#5EEAD4] scroll-mt-16"
                  >
                    {renderInline(block.text)}
                  </h3>
                  {maybeDiagram}
                </React.Fragment>
              );
            }
            return (
              <React.Fragment key={idx}>
                <h4
                  id={block.id}
                  className="pt-4 pb-1 font-mono font-bold text-[14.5px] sm:text-[15.5px] text-[#7DD3FC] scroll-mt-16"
                >
                  {renderInline(block.text)}
                </h4>
                {maybeDiagram}
              </React.Fragment>
            );
          }

          if (block.type === 'hr') {
            return (
              <React.Fragment key={idx}>
                <hr className="my-7 border-t border-[rgba(150,190,185,0.14)]" />
                {maybeDiagram}
              </React.Fragment>
            );
          }

          if (block.type === 'blockquote') {
            return (
              <React.Fragment key={idx}>
                <SemanticQuoteBlock lines={block.lines} />
                {maybeDiagram}
              </React.Fragment>
            );
          }

          if (block.type === 'code') {
            return (
              <React.Fragment key={idx}>
                <PremiumCodeBlock lang={block.lang} code={block.code} />
                {maybeDiagram}
              </React.Fragment>
            );
          }

          if (block.type === 'math') {
            return (
              <React.Fragment key={idx}>
                <MathEquationCard tex={block.tex} />
                {maybeDiagram}
              </React.Fragment>
            );
          }

          if (block.type === 'image') {
            return (
              <React.Fragment key={idx}>
                <FigureImage alt={block.alt} src={block.src} caption={block.caption} />
                {maybeDiagram}
              </React.Fragment>
            );
          }

          if (block.type === 'table') {
            return (
              <React.Fragment key={idx}>
                <ComparisonTable
                  headers={block.headers}
                  alignments={block.alignments}
                  rows={block.rows}
                  renderCell={(cellText) => renderInline(cellText)}
                />
                {maybeDiagram}
              </React.Fragment>
            );
          }

          if (block.type === 'list') {
            const ListTag = block.ordered ? 'ol' : 'ul';
            return (
              <React.Fragment key={idx}>
                <ListTag
                  className={`my-4 pl-6 space-y-2.5 text-[16px] sm:text-[17px] text-[#D7E2E1] leading-[1.76] ${block.ordered ? 'list-decimal' : 'list-disc'
                    } marker:text-[#20C9B7] marker:font-semibold`}
                >
                  {block.items.map((item, iIdx) => (
                    <li key={iIdx} className="pl-1.5">
                      {renderInline(item)}
                    </li>
                  ))}
                </ListTag>
                {maybeDiagram}
              </React.Fragment>
            );
          }

          // Special inline callout triggers on standalone bold prefix paragraphs (preserves full text!)
          if (/^\*\*Remember:\*\*/i.test(block.text)) {
            return (
              <React.Fragment key={idx}>
                <ConceptCard>{renderInline(block.text)}</ConceptCard>
                {maybeDiagram}
              </React.Fragment>
            );
          }

          if (/^\*\*(?:Key takeaway|Takeaway):\*\*/i.test(block.text)) {
            return (
              <React.Fragment key={idx}>
                <TakeawayCard>{renderInline(block.text)}</TakeawayCard>
                {maybeDiagram}
              </React.Fragment>
            );
          }

          if (/^\*\*(?:Common mistake|Warning|Pitfall|Avoid):\*\*/i.test(block.text)) {
            return (
              <React.Fragment key={idx}>
                <WarningCallout>{renderInline(block.text)}</WarningCallout>
                {maybeDiagram}
              </React.Fragment>
            );
          }

          if (/^\*\*In short:\*\*/i.test(block.text)) {
            return (
              <React.Fragment key={idx}>
                <LessonCallout variant="takeaway" title="In Short">
                  {renderInline(block.text)}
                </LessonCallout>
                {maybeDiagram}
              </React.Fragment>
            );
          }

          // Paragraph (+ semantic callout triggers preserved cleanly)
          return (
            <React.Fragment key={idx}>
              <p className="py-2 text-[16px] sm:text-[17px] text-[#D7E2E1] leading-[1.78]">
                {renderInline(block.text)}
              </p>
              {maybeDiagram}
            </React.Fragment>
          );
        })}
      </article>
    </div>
  );
}
