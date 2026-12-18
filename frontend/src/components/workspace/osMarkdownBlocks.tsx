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

const CRITICAL_PATTERN =
  /\b(avoid|never|mistake|trap|zombie|orphan|crash|overflow|deadlock|thrashing|danger|abort|sigkill|invalid|unsafe|error|fault|corrupt)\b/i;

const WARNING_AMBER_PATTERN =
  /\b(important|note|must|always|critical|overhead|cost|latency|waiting|blocked|blocking|suspend|starvation|bottleneck|limit|constraint|prerequisite|remember|warning|exam|miss|preempt|swap|disk|io|i\/o|slow|pitfall|problem)\b/i;

const SUCCESS_GREEN_PATTERN =
  /\b(running|ready|admitted|complete|completed|safe|optimal|fast|efficient|valid|unlock|signal|benefit|advantage|guarantee|in short|takeaway|summary|recap|true|yes)\b/i;

const VIOLET_CONCEPT_PATTERN =
  /\b(transition|analogy|example|intuition|difference|compare|versus|\bvs\b|model|dispatch|scenario|pcb|mmu|tlb|pid|ppid|tid|inode|struct|table|context)\b/i;

const BLUE_SYSTEM_PATTERN =
  /\b(kernel|syscall|system call|virtual memory|address space|process|thread|scheduler|context switch|interrupt|paging|descriptor|user mode|kernel mode|cpu|ram|register|cache|queue|memory|stack|heap|page|frame|hardware|fork|exec|wait|mmap|open|read|write|exit|strace)\b/i;

const HIGHLIGHTER_CHIPS = [
  'bg-[#2D7D7B]/16 border-[#6FB2AE]/30 text-[#8CC8C4]',
  'bg-[#6D98BC]/14 border-[#6D98BC]/28 text-[#96B9D6]',
  'bg-[#9687DC]/14 border-[#9687DC]/28 text-[#B8ADEA]',
  'bg-[#4C5E9B]/18 border-[#8A9AD8]/30 text-[#A6B3E5]',
  'bg-[#CCA068]/14 border-[#CCA068]/30 text-[#DDB788]',
  'bg-[#72A386]/14 border-[#72A386]/30 text-[#94C0A6]',
] as const;

const BOLD_ACCENTS = [
  'text-[#8CC8C4]',
  'text-[#96B9D6]',
  'text-[#B8ADEA]',
  'text-[#A6B3E5]',
  'text-[#DDB788]',
  'text-[#94C0A6]',
] as const;

const SUBHEADING_ACCENTS = [
  { text: 'text-[#8CC8C4]', bar: 'bg-[#6FB2AE]' },
  { text: 'text-[#96B9D6]', bar: 'bg-[#6D98BC]' },
  { text: 'text-[#B8ADEA]', bar: 'bg-[#9687DC]' },
  { text: 'text-[#DDB788]', bar: 'bg-[#CCA068]' },
  { text: 'text-[#94C0A6]', bar: 'bg-[#72A386]' },
  { text: 'text-[#A6B3E5]', bar: 'bg-[#4C5E9B]' },
] as const;

const LIST_MARKERS = [
  'marker:text-[#6FB2AE]',
  'marker:text-[#6D98BC]',
  'marker:text-[#9687DC]',
] as const;

function hashToken(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function getHighlighterChipClass(raw: string): string {
  if (CRITICAL_PATTERN.test(raw)) {
    return 'bg-[#C07A8E]/14 border-[#C07A8E]/34 text-[#D89FB0]';
  }
  if (WARNING_AMBER_PATTERN.test(raw)) {
    return 'bg-[#CCA068]/14 border-[#CCA068]/32 text-[#DDB788]';
  }
  if (SUCCESS_GREEN_PATTERN.test(raw)) {
    return 'bg-[#72A386]/14 border-[#72A386]/32 text-[#94C0A6]';
  }
  if (VIOLET_CONCEPT_PATTERN.test(raw)) {
    return 'bg-[#9687DC]/14 border-[#9687DC]/32 text-[#B8ADEA]';
  }
  if (BLUE_SYSTEM_PATTERN.test(raw) || raw.includes('()')) {
    return 'bg-[#6D98BC]/14 border-[#6D98BC]/32 text-[#96B9D6]';
  }
  return HIGHLIGHTER_CHIPS[hashToken(raw) % HIGHLIGHTER_CHIPS.length];
}

function getBoldAccentClass(raw: string): string {
  if (CRITICAL_PATTERN.test(raw)) return 'text-[#D89FB0]';
  if (WARNING_AMBER_PATTERN.test(raw)) return 'text-[#DDB788]';
  if (SUCCESS_GREEN_PATTERN.test(raw)) return 'text-[#94C0A6]';
  if (VIOLET_CONCEPT_PATTERN.test(raw)) return 'text-[#B8ADEA]';
  if (BLUE_SYSTEM_PATTERN.test(raw)) return 'text-[#96B9D6]';
  return BOLD_ACCENTS[hashToken(raw) % BOLD_ACCENTS.length];
}

function getSubheadingTone(text: string, fallbackIndex: number): { text: string; bar: string } {
  const lower = text.toLowerCase();
  if (/mistake|misconception|pitfall|warning|deadlock|problem|trap|risk/.test(lower)) {
    return { text: 'text-[#D89FB0]', bar: 'bg-[#C07A8E]' };
  }
  if (/important|note|limit|cost|overhead|constraint|rule|prerequisite/.test(lower)) {
    return { text: 'text-[#DDB788]', bar: 'bg-[#CCA068]' };
  }
  if (/summary|recap|takeaway|exam|key|benefit|advantage|why /.test(lower)) {
    return { text: 'text-[#94C0A6]', bar: 'bg-[#72A386]' };
  }
  if (/intuition|analogy|example|scenario|walkthrough|real-world|transition/.test(lower)) {
    return { text: 'text-[#B8ADEA]', bar: 'bg-[#9687DC]' };
  }
  if (/model|state|pcb|memory|hardware|architecture|detail|how /.test(lower)) {
    return { text: 'text-[#96B9D6]', bar: 'bg-[#6D98BC]' };
  }
  return SUBHEADING_ACCENTS[Math.abs(fallbackIndex) % SUBHEADING_ACCENTS.length];
}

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
 * Parses nested `inline code`, \(math\), and [links](url) inside bold, italic, or link labels
 * so strings like **Process States (`os-u02-l02`)** never leak raw backticks.
 */
function renderNestedInline(text: string, keyPrefix: string, inheritColor = false): React.ReactNode[] {
  const nestedRegex = /(`[^`\n]+`|\\\([^)]+\\\)|\[[^\]]+\]\([^)]+\))/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = nestedRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];

    if (token.startsWith('\\(') && token.endsWith('\\)')) {
      parts.push(
        <span
          key={`${keyPrefix}-m-${key++}`}
          className={`font-mono text-[0.92em] font-semibold ${inheritColor ? '' : 'text-[#6D98BC]'}`}
        >
          {formatLatexMath(token.slice(2, -2))}
        </span>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      const codeInner = token.slice(1, -1);
      parts.push(
        <code
          key={`${keyPrefix}-c-${key++}`}
          className={`px-1.5 py-0.5 mx-0.5 rounded-md border text-[0.86em] font-mono font-medium ${getHighlighterChipClass(
            codeInner
          )}`}
        >
          {codeInner}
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
            key={`${keyPrefix}-a-${key++}`}
            href={safeHref}
            target={safeHref.startsWith('http') ? '_blank' : undefined}
            rel={safeHref.startsWith('http') ? 'noreferrer noopener' : undefined}
            className="text-[#6FB2AE] underline underline-offset-4 hover:text-[#8CC8C4] transition-colors"
          >
            {label}
          </a>
        );
      } else {
        parts.push(token);
      }
    }
    lastIndex = nestedRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

/**
 * Safe inline formatter supporting **bold**, *italic*, `inline code`, \(math\), [link](url)
 * including nested backticks/math inside bold, italic, and link labels.
 */
export function renderInline(text: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`\n]+`|\\\([^)]+\\\)|\[[^\]]+\]\([^)]+\))/g;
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
        <span key={key++} className="font-mono text-[0.92em] font-semibold text-[#6D98BC]">
          {formatLatexMath(token.slice(2, -2))}
        </span>
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      const inner = token.slice(2, -2);
      const tokenKey = `b-${key++}`;
      parts.push(
        <strong key={tokenKey} className={`font-semibold ${getBoldAccentClass(inner)}`}>
          {renderNestedInline(inner, tokenKey)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      const inner = token.slice(1, -1);
      const tokenKey = `i-${key++}`;
      parts.push(
        <em key={tokenKey} className="italic text-[#95A2B0]">
          {renderNestedInline(inner, tokenKey, true)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      const codeInner = token.slice(1, -1);
      parts.push(
        <code
          key={key++}
          className={`px-1.5 py-0.5 mx-0.5 rounded-md border text-[0.87em] font-mono font-medium ${getHighlighterChipClass(
            codeInner
          )}`}
        >
          {codeInner}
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
        const tokenKey = `l-${key++}`;
        parts.push(
          <a
            key={tokenKey}
            href={safeHref}
            target={safeHref.startsWith('http') ? '_blank' : undefined}
            rel={safeHref.startsWith('http') ? 'noreferrer noopener' : undefined}
            className="text-[#6FB2AE] underline underline-offset-4 hover:text-[#8CC8C4] transition-colors"
          >
            {renderNestedInline(label, tokenKey, true)}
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
    <div className="my-5 px-5 py-4 rounded-xl bg-[#060A0E] border border-[#1C2633] overflow-x-auto">
      <div className="text-[10px] font-mono font-medium uppercase tracking-wider text-[#6D98BC] mb-2">
        Formula
      </div>
      {fracMatch ? (
        <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-[14px] sm:text-base text-[#EEF2F6]">
          {fracMatch[1] && (
            <span className="text-[#6FB2AE] font-bold">{cleanTex(fracMatch[1])}</span>
          )}
          <div className="inline-flex flex-col items-center text-center px-2">
            <span className="pb-1 border-b border-[#6D98BC]/60 text-[#EEF2F6] font-semibold">
              {cleanTex(fracMatch[2])}
            </span>
            <span className="pt-1 text-[#95A2B0]">{cleanTex(fracMatch[3])}</span>
          </div>
          {fracMatch[4] && <span className="text-[#6FB2AE]">{cleanTex(fracMatch[4])}</span>}
        </div>
      ) : (
        <div className="text-center font-mono text-[14px] sm:text-base font-semibold text-[#8CC8C4] tracking-wide whitespace-pre-wrap">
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
    <figure className="my-5 rounded-xl bg-[#0B1017] border border-[#1C2633] overflow-hidden">
      {!failed ? (
        <div className="bg-[#060A0E] p-3 sm:p-5 flex items-center justify-center">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="max-h-[420px] w-auto max-w-full rounded-xl object-contain"
          />
        </div>
      ) : (
        <div className="p-5 text-center text-xs font-mono text-[#6C7A89]">
          Diagram reference image unavailable offline: {alt}
        </div>
      )}
      {(caption || alt) && (
        <figcaption className="px-4 py-3 border-t border-[#1C2633] text-xs sm:text-[13px] text-[#95A2B0] italic text-center">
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
    barClass: 'bg-[#2D7D7B]',
    cardBorderClass: 'border-[#2D7D7B]/34 hover:border-[#6FB2AE]/46',
    glassVariantClass: 'app-glass-intro',
    titleTextClass: 'text-[#EEF2F6]',
    iconBoxClass: 'border-[#2D7D7B]/40 bg-[#2D7D7B]/14 text-[#6FB2AE]',
    iconKind: 'book',
  },
  {
    barClass: 'bg-[#6D98BC]',
    cardBorderClass: 'border-[#6D98BC]/26 hover:border-[#6D98BC]/44',
    glassVariantClass: 'app-glass-concept',
    titleTextClass: 'text-[#EEF2F6]',
    iconBoxClass: 'border-[#6D98BC]/32 bg-[#6D98BC]/12 text-[#96B9D6]',
    iconKind: 'layers',
  },
  {
    barClass: 'bg-[#9687DC]',
    cardBorderClass: 'border-[#9687DC]/26 hover:border-[#9687DC]/44',
    glassVariantClass: 'app-glass-detail',
    titleTextClass: 'text-[#EEF2F6]',
    iconBoxClass: 'border-[#9687DC]/32 bg-[#9687DC]/12 text-[#B8ADEA]',
    iconKind: 'cpu',
  },
  {
    barClass: 'bg-[#4C5E9B]',
    cardBorderClass: 'border-[#4C5E9B]/38 hover:border-[#8A9AD8]/46',
    glassVariantClass: 'app-glass-example',
    titleTextClass: 'text-[#EEF2F6]',
    iconBoxClass: 'border-[#4C5E9B]/42 bg-[#4C5E9B]/16 text-[#9BAAE0]',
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
      barClass: 'bg-[#C07A8E]',
      cardBorderClass: 'border-[#C07A8E]/30 hover:border-[#C07A8E]/48',
      glassVariantClass: 'app-glass-warning',
      titleTextClass: 'text-[#EEF2F6]',
      iconBoxClass: 'border-[#C07A8E]/34 bg-[#C07A8E]/12 text-[#D89FB0]',
      iconKind: 'alert',
    };
  }
  if (/important|note|limit|constraint|rule|property|criteria/.test(lower)) {
    return {
      barClass: 'bg-[#CCA068]',
      cardBorderClass: 'border-[#CCA068]/28 hover:border-[#CCA068]/46',
      glassVariantClass: 'app-glass-note',
      titleTextClass: 'text-[#EEF2F6]',
      iconBoxClass: 'border-[#CCA068]/32 bg-[#CCA068]/12 text-[#DDB788]',
      iconKind: 'alert',
    };
  }
  if (/summary|recap|takeaway|exam|revision|conclusion/.test(lower)) {
    return {
      barClass: 'bg-[#72A386]',
      cardBorderClass: 'border-[#72A386]/28 hover:border-[#72A386]/46',
      glassVariantClass: 'app-glass-success',
      titleTextClass: 'text-[#EEF2F6]',
      iconBoxClass: 'border-[#72A386]/32 bg-[#72A386]/12 text-[#94C0A6]',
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
              className="rounded-lg border border-[#273545] bg-[#0B1017]/95 px-2.5 py-1 text-[10.5px] font-mono text-[#6FB2AE] hover:border-[#6FB2AE]/60 hover:text-[#8CC8C4] transition-colors cursor-pointer"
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
              className="rounded-lg border border-[#273545] bg-[#0B1017]/95 px-2.5 py-1 text-[10.5px] font-mono text-[#6FB2AE] hover:border-[#6FB2AE]/60 hover:text-[#8CC8C4] transition-colors cursor-pointer"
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
          className={`${bookMode ? 'pt-2 pb-2 mt-1' : 'pt-7 pb-2.5 mt-3'} border-b border-[#1C2633] flex flex-wrap items-center justify-between gap-2 scroll-mt-24`}
        >
          <h2 className="flex items-center gap-2.5 font-display font-semibold text-[21px] sm:text-[24px] lg:text-[26px] leading-[1.24] text-[#EEF2F6] tracking-tight">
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
      const subTone = getSubheadingTone(block.text, index);
      return (
        <h3
          id={block.id}
          className={`${bookMode ? 'pt-3 pb-1' : 'pt-5 pb-1'} flex items-center gap-2 font-display font-semibold text-[18px] sm:text-[19px] lg:text-[20px] leading-[1.3] ${subTone.text} scroll-mt-24`}
        >
          <span aria-hidden="true" className={`w-1.5 h-1.5 rounded-full shrink-0 ${subTone.bar}`} />
          <span>{renderInline(block.text)}</span>
        </h3>
      );
    }
    const h4Tone = getSubheadingTone(block.text, index + 2);
    return (
      <h4
        id={block.id}
        className={`pt-3.5 pb-1 font-mono font-semibold text-[14px] sm:text-[14.5px] ${h4Tone.text} scroll-mt-24`}
      >
        {renderInline(block.text)}
      </h4>
    );
  }

  if (block.type === 'hr') {
    return <hr className="my-5 border-t border-[#1C2633]" />;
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
        className={`my-3.5 ${bookMode ? '' : 'max-w-[900px]'} pl-6 space-y-2 text-[15.5px] sm:text-[16.5px] text-[#CBD3DC] leading-[1.74] ${block.ordered ? 'list-decimal' : 'list-disc'
          } ${LIST_MARKERS[index % LIST_MARKERS.length]} marker:font-semibold`}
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
    <p className={`py-1.5 ${bookMode ? '' : 'max-w-[900px]'} text-[15.5px] sm:text-[16.5px] text-[#CBD3DC] leading-[1.76]`}>
      {renderInline(block.text)}
    </p>
  );
};
