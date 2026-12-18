import React, { useState } from 'react';
import type {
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

export type MdBlock =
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
    continuationLabel?: string;
  }
  | { type: 'list'; ordered: boolean; items: string[]; startIndex?: number }
  | { type: 'image'; alt: string; src: string; caption?: string }
  | { type: 'hr' }
  | { type: 'pagebreak' };

export function slugifyHeading(text: string): string {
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

export function formatLatexMath(expr: string): string {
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
export function renderInline(text: string): React.ReactNode[] {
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
        <span key={key++} className="font-mono text-[0.92em] font-semibold text-[#75A8CC]">
          {formatLatexMath(token.slice(2, -2))}
        </span>
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      const inner = token.slice(2, -2);
      const toneClass = PITFALL_BOLD_PATTERN.test(inner)
        ? 'text-[#D9A66C]'
        : KERNEL_BOLD_PATTERN.test(inner)
          ? 'text-[#8CB9DA]'
          : 'text-[#E8EEF2]';
      parts.push(
        <strong key={key++} className={`font-semibold ${toneClass}`}>
          {inner}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={key++} className="italic text-[#AEBBC5]">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={key++}
          className="px-1.5 py-0.5 mx-0.5 rounded-md bg-[#12202E] border border-[#293A48] text-[0.87em] font-mono text-[#7EC7BC]"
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
            className="text-[#63BFB2] underline underline-offset-4 hover:text-[#8CD4CA] transition-colors"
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

export function parseMarkdownBlocks(raw: string): MdBlock[] {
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

    if (
      /^\[\[BOOK_PAGE_BREAK\]\]$/i.test(trimmed) ||
      /^<BookPageBreak\s*\/?>$/i.test(trimmed)
    ) {
      blocks.push({ type: 'pagebreak' });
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
        /^<BookPageBreak\s*\/?>$/i.test(next) ||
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

export function MathEquationCard({ tex }: { tex: string }) {
  const fracMatch = tex.match(/^(.*?)\\frac\{([^}]+)\}\{([^}]+)\}(.*)$/);

  const cleanTex = (str: string) =>
    str
      .replace(/\\quad/g, '   |   ')
      .replace(/\\ /g, ' ')
      .replace(/\\/g, '')
      .trim();

  return (
    <div className="my-5 px-5 py-4 rounded-xl bg-[#0B1519] border border-[#243840] overflow-x-auto">
      <div className="text-[10px] font-mono font-medium uppercase tracking-wider text-[#4FA7BD] mb-2">
        Formula
      </div>
      {fracMatch ? (
        <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-[14px] sm:text-base text-[#E8EFF1]">
          {fracMatch[1] && (
            <span className="text-[#63C8B9] font-bold">{cleanTex(fracMatch[1])}</span>
          )}
          <div className="inline-flex flex-col items-center text-center px-2">
            <span className="pb-1 border-b border-[#4FA7BD]/65 text-[#E8EFF1] font-semibold">
              {cleanTex(fracMatch[2])}
            </span>
            <span className="pt-1 text-[#B3C0C5]">{cleanTex(fracMatch[3])}</span>
          </div>
          {fracMatch[4] && <span className="text-[#63C8B9]">{cleanTex(fracMatch[4])}</span>}
        </div>
      ) : (
        <div className="text-center font-mono text-[14px] sm:text-base font-semibold text-[#63C8B9] tracking-wide whitespace-pre-wrap">
          {cleanTex(tex)}
        </div>
      )}
    </div>
  );
}

export function SemanticQuoteBlock({ lines }: { lines: string[] }) {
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

export function FigureImage({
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
    <figure className="my-5 rounded-xl bg-[#0B1519] border border-[#243840] overflow-hidden">
      {!failed ? (
        <div className="bg-[#080F13] p-3 sm:p-5 flex items-center justify-center">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="max-h-[420px] w-auto max-w-full rounded-xl object-contain"
          />
        </div>
      ) : (
        <div className="p-5 text-center text-xs font-mono text-[#82939A]">
          Diagram reference image unavailable offline: {alt}
        </div>
      )}
      {(caption || alt) && (
        <figcaption className="px-4 py-3 border-t border-[#243840] text-xs sm:text-[13px] text-[#B3C0C5] italic text-center">
          {caption ?? alt}
        </figcaption>
      )}
    </figure>
  );
}

export type SectionIconKind =
  | 'book'
  | 'cpu'
  | 'layers'
  | 'alert'
  | 'check'
  | 'sparkles';

export interface SectionTheme {
  barClass: string;
  cardBorderClass: string;
  glassVariantClass: string;
  titleTextClass: string;
  iconBoxClass: string;
  iconKind: SectionIconKind;
  tag?: { label: string; badgeClass: string };
}

const SECTION_THEME_CYCLE: SectionTheme[] = [
  {
    barClass: 'bg-[#379E91]',
    cardBorderClass: 'border-[#379E91]/32 hover:border-[#63BFB2]/48',
    glassVariantClass: 'app-glass-intro',
    titleTextClass: 'text-[#E8EEF2]',
    iconBoxClass: 'border-[#379E91]/38 bg-[#379E91]/14 text-[#63BFB2]',
    iconKind: 'book',
  },
  {
    barClass: 'bg-[#75A8CC]',
    cardBorderClass: 'border-[#75A8CC]/32 hover:border-[#75A8CC]/50',
    glassVariantClass: 'app-glass-concept',
    titleTextClass: 'text-[#E8EEF2]',
    iconBoxClass: 'border-[#75A8CC]/36 bg-[#75A8CC]/14 text-[#8BB9D8]',
    iconKind: 'layers',
  },
  {
    barClass: 'bg-[#9B8AE5]',
    cardBorderClass: 'border-[#9B8AE5]/30 hover:border-[#9B8AE5]/48',
    glassVariantClass: 'app-glass-detail',
    titleTextClass: 'text-[#E8EEF2]',
    iconBoxClass: 'border-[#9B8AE5]/35 bg-[#9B8AE5]/14 text-[#B4A7EE]',
    iconKind: 'cpu',
  },
  {
    barClass: 'bg-[#5368AA]',
    cardBorderClass: 'border-[#5368AA]/42 hover:border-[#8E9FE0]/52',
    glassVariantClass: 'app-glass-example',
    titleTextClass: 'text-[#E8EEF2]',
    iconBoxClass: 'border-[#5368AA]/45 bg-[#5368AA]/18 text-[#96A6E2]',
    iconKind: 'sparkles',
  },
];

export function getSectionHeadingAccent(text: string, sectionIndex = 0): SectionTheme {
  const lower = text.toLowerCase();
  if (/introduction|objective|overview|prerequisite/.test(lower)) {
    return SECTION_THEME_CYCLE[0];
  }
  if (/mistake|misunderstanding|starvation|pitfall|convoy|trap|warning|deadlock|error|risk/.test(lower)) {
    return {
      barClass: 'bg-[#C47D91]',
      cardBorderClass: 'border-[#C47D91]/34 hover:border-[#C47D91]/52',
      glassVariantClass: 'app-glass-warning',
      titleTextClass: 'text-[#E8EEF2]',
      iconBoxClass: 'border-[#C47D91]/38 bg-[#C47D91]/14 text-[#D698AA]',
      iconKind: 'alert',
    };
  }
  if (/important|note|limit|constraint|rule|property|criteria/.test(lower)) {
    return {
      barClass: 'bg-[#D9A66C]',
      cardBorderClass: 'border-[#D9A66C]/32 hover:border-[#D9A66C]/50',
      glassVariantClass: 'app-glass-note',
      titleTextClass: 'text-[#E8EEF2]',
      iconBoxClass: 'border-[#D9A66C]/36 bg-[#D9A66C]/14 text-[#E1B684]',
      iconKind: 'alert',
    };
  }
  if (/summary|recap|takeaway|exam|revision|conclusion/.test(lower)) {
    return {
      barClass: 'bg-[#78AE8D]',
      cardBorderClass: 'border-[#78AE8D]/34 hover:border-[#78AE8D]/52',
      glassVariantClass: 'app-glass-success',
      titleTextClass: 'text-[#E8EEF2]',
      iconBoxClass: 'border-[#78AE8D]/38 bg-[#78AE8D]/14 text-[#96C7A9]',
      iconKind: 'check',
    };
  }
  if (/example|worked|numerical|simulator|visualize|try |transition|case study/.test(lower)) {
    return SECTION_THEME_CYCLE[3];
  }
  if (/interview|faq|question|check your understanding|detailed|explanation|architecture|deep dive/.test(lower)) {
    return SECTION_THEME_CYCLE[2];
  }
  if (/model|concept|kernel|memory|protection|pcb|thread|scheduler|context switch|mode|state|synchronization|semaphore/.test(lower)) {
    return SECTION_THEME_CYCLE[1];
  }
  return SECTION_THEME_CYCLE[sectionIndex % SECTION_THEME_CYCLE.length];
}

export interface TheorySectionGroup {
  key: string;
  heading?: Extract<MdBlock, { type: 'heading' }>;
  items: Array<{ block: MdBlock; originalIndex: number }>;
}

/**
 * Groups parsed lesson blocks by H2 boundaries so each major topic renders inside
 * its own bordered dark section container on the workspace canvas.
 */
export function groupBlocksIntoSections(blocks: MdBlock[]): TheorySectionGroup[] {
  const groups: TheorySectionGroup[] = [];
  let current: TheorySectionGroup | null = null;

  blocks.forEach((block, originalIndex) => {
    if (block.type === 'heading' && block.level === 1 && originalIndex === 0) {
      return;
    }

    if (block.type === 'heading' && (block.level === 1 || block.level === 2)) {
      if (current) {
        // Drop decorative trailing rule at end of a section box before next card
        while (
          current.items.length > 0 &&
          current.items[current.items.length - 1].block.type === 'hr'
        ) {
          current.items.pop();
        }
        if (current.heading || current.items.length > 0) {
          groups.push(current);
        }
      }
      current = {
        key: `${block.id}-${originalIndex}`,
        heading: block,
        items: [],
      };
      return;
    }

    if (block.type === 'pagebreak') {
      return;
    }

    if (!current) {
      if (block.type === 'hr') return;
      current = {
        key: `intro-${originalIndex}`,
        items: [],
      };
    }

    if (current.items.length === 0 && block.type === 'hr') {
      return;
    }

    current.items.push({ block, originalIndex });
  });

  if (current) {
    const tail = current as TheorySectionGroup;
    while (tail.items.length > 0 && tail.items[tail.items.length - 1].block.type === 'hr') {
      tail.items.pop();
    }
    if (tail.heading || tail.items.length > 0) {
      groups.push(tail);
    }
  }

  return groups;
}

interface MarkdownBlockViewProps {
  block: MdBlock;
  index: number;
  lessonId?: string;
  resolvedQuickCheckIds?: string[];
  onResolveQuickCheck?: (checkId: string) => void;
  onExpandVisual?: (block: Extract<MdBlock, { type: 'diagram' | 'simulator' }>) => void;
  bookMode?: boolean;
}

export const MarkdownBlockView: React.FC<MarkdownBlockViewProps> = ({
  block,
  index,
  lessonId,
  resolvedQuickCheckIds = [],
  onResolveQuickCheck,
  onExpandVisual,
  bookMode = false,
}) => {
  if (block.type === 'pagebreak') return null;

  if (block.type === 'diagram') {
    return (
      <div className="relative w-full">
        {bookMode && onExpandVisual && (
          <div className="flex justify-end -mb-3 relative z-10">
            <button
              type="button"
              onClick={() => onExpandVisual(block)}
              className="rounded-lg border border-[rgba(32,201,183,0.3)] bg-[#0D1415]/90 px-2.5 py-1 text-[10.5px] font-mono text-[#5EEAD4] hover:border-[#36E0CC] cursor-pointer"
            >
              Expand Diagram
            </button>
          </div>
        )}
        <OSUnitDiagram diagramId={block.diagramId} />
      </div>
    );
  }

  if (block.type === 'simulator') {
    return (
      <div className="relative w-full">
        {bookMode && onExpandVisual && (
          <div className="flex justify-end -mb-3 relative z-10">
            <button
              type="button"
              onClick={() => onExpandVisual(block)}
              className="rounded-lg border border-[rgba(32,201,183,0.3)] bg-[#0D1415]/90 px-2.5 py-1 text-[10.5px] font-mono text-[#5EEAD4] hover:border-[#36E0CC] cursor-pointer"
            >
              Expand Simulator
            </button>
          </div>
        )}
        <SimulatorHost simulatorId={block.simulatorId} lessonId={lessonId} />
      </div>
    );
  }

  if (block.type === 'quickcheck') {
    const checkItem = findQuickCheckById(block.checkId);
    if (!checkItem) return null;
    return (
      <div className={bookMode ? 'w-full' : 'max-w-[920px]'}>
        <InlineQuickCheck
          item={checkItem}
          resolved={resolvedQuickCheckIds.includes(block.checkId)}
          onMarkResolved={onResolveQuickCheck}
        />
      </div>
    );
  }

  if (block.type === 'heading') {
    if (block.level === 1 && index === 0) {
      return null;
    }
    if (block.level === 1 || block.level === 2) {
      const accent = getSectionHeadingAccent(block.text);
      return (
        <div
          id={block.id}
          className={`${bookMode ? 'pt-2 pb-2 mt-1' : 'pt-7 pb-2.5 mt-3'} border-b border-[#293A48] flex flex-wrap items-center justify-between gap-2 scroll-mt-24`}
        >
          <h2 className="flex items-center gap-2.5 font-display font-semibold text-[21px] sm:text-[24px] lg:text-[26px] leading-[1.24] text-[#E8EEF2] tracking-tight">
            <span
              aria-hidden="true"
              className={`w-1 h-5 sm:h-6 rounded-full shrink-0 ${accent.barClass}`}
            />
            <span>{renderInline(block.text)}</span>
          </h2>
        </div>
      );
    }
    if (block.level === 3) {
      return (
        <h3
          id={block.id}
          className={`${bookMode ? 'pt-3 pb-1' : 'pt-5 pb-1'} font-display font-semibold text-[18px] sm:text-[19px] lg:text-[20px] leading-[1.3] text-[#E8EEF2] scroll-mt-24`}
        >
          {renderInline(block.text)}
        </h3>
      );
    }
    return (
      <h4
        id={block.id}
        className="pt-3.5 pb-1 font-mono font-semibold text-[14px] sm:text-[14.5px] text-[#75A8CC] scroll-mt-24"
      >
        {renderInline(block.text)}
      </h4>
    );
  }

  if (block.type === 'hr') {
    return <hr className="my-5 border-t border-[#243840]" />;
  }

  if (block.type === 'blockquote') {
    return (
      <div className={bookMode ? 'w-full' : 'max-w-[920px]'}>
        <SemanticQuoteBlock lines={block.lines} />
      </div>
    );
  }

  if (block.type === 'code') {
    return (
      <div className="w-full">
        <PremiumCodeBlock lang={block.lang} code={block.code} />
      </div>
    );
  }

  if (block.type === 'math') {
    return (
      <div className={bookMode ? 'w-full' : 'max-w-[920px]'}>
        <MathEquationCard tex={block.tex} />
      </div>
    );
  }

  if (block.type === 'image') {
    return <FigureImage alt={block.alt} src={block.src} caption={block.caption} />;
  }

  if (block.type === 'table') {
    return (
      <div className="w-full">
        {block.continuationLabel && (
          <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-[#889B9A]">
            {block.continuationLabel}
          </div>
        )}
        <ComparisonTable
          headers={block.headers}
          alignments={block.alignments}
          rows={block.rows}
          renderCell={(cellText) => renderInline(cellText)}
        />
      </div>
    );
  }

  if (block.type === 'list') {
    const ListTag = block.ordered ? 'ol' : 'ul';
    return (
      <ListTag
        start={block.ordered ? block.startIndex : undefined}
        className={`my-3.5 ${bookMode ? '' : 'max-w-[900px]'} pl-6 space-y-2 text-[15.5px] sm:text-[16.5px] text-[#D8E2E6] leading-[1.74] ${block.ordered ? 'list-decimal' : 'list-disc'
          } marker:text-[#35B4A5] marker:font-semibold`}
      >
        {block.items.map((item, iIdx) => (
          <li key={iIdx} className="pl-1.5">
            {renderInline(item)}
          </li>
        ))}
      </ListTag>
    );
  }

  if (/^\*\*Remember:\*\*/i.test(block.text)) {
    return (
      <div className={bookMode ? 'w-full' : 'max-w-[920px]'}>
        <ConceptCard>{renderInline(block.text)}</ConceptCard>
      </div>
    );
  }

  if (/^\*\*(?:Key takeaway|Takeaway):\*\*/i.test(block.text)) {
    return (
      <div className={bookMode ? 'w-full' : 'max-w-[920px]'}>
        <TakeawayCard>{renderInline(block.text)}</TakeawayCard>
      </div>
    );
  }

  if (/^\*\*(?:Common mistake|Warning|Pitfall|Avoid):\*\*/i.test(block.text)) {
    return (
      <div className={bookMode ? 'w-full' : 'max-w-[920px]'}>
        <WarningCallout>{renderInline(block.text)}</WarningCallout>
      </div>
    );
  }

  if (/^\*\*In short:\*\*/i.test(block.text)) {
    return (
      <div className={bookMode ? 'w-full' : 'max-w-[920px]'}>
        <LessonCallout variant="takeaway" title="In Short">
          {renderInline(block.text)}
        </LessonCallout>
      </div>
    );
  }

  return (
    <p className={`py-1.5 ${bookMode ? '' : 'max-w-[900px]'} text-[15.5px] sm:text-[16.5px] text-[#D8E2E6] leading-[1.76]`}>
      {renderInline(block.text)}
    </p>
  );
};
