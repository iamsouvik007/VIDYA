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

export interface MdListNode {
  text: string;
  children?: { ordered: boolean; items: MdListNode[] };
}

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
  | { type: 'list'; ordered: boolean; items: MdListNode[]; startIndex?: number }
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
  'bg-[#2563EB]/16 border-[#60A5FA]/30 text-[#93C5FD]',
  'bg-[#60A5FA]/14 border-[#60A5FA]/28 text-[#93C5FD]',
  'bg-[#8B5CF6]/14 border-[#8B5CF6]/28 text-[#C4B5FD]',
  'bg-[#4C5E9B]/18 border-[#8A9AD8]/30 text-[#A6B3E5]',
  'bg-[#F59E0B]/14 border-[#F59E0B]/30 text-[#FCD34D]',
  'bg-[#34D399]/14 border-[#34D399]/30 text-[#6EE7B7]',
] as const;

const BOLD_ACCENTS = [
  'text-[#93C5FD]',
  'text-[#93C5FD]',
  'text-[#C4B5FD]',
  'text-[#A6B3E5]',
  'text-[#FCD34D]',
  'text-[#6EE7B7]',
] as const;

const SUBHEADING_ACCENTS = [
  { text: 'text-[#93C5FD]', bar: 'bg-[#60A5FA]' },
  { text: 'text-[#93C5FD]', bar: 'bg-[#60A5FA]' },
  { text: 'text-[#C4B5FD]', bar: 'bg-[#8B5CF6]' },
  { text: 'text-[#FCD34D]', bar: 'bg-[#F59E0B]' },
  { text: 'text-[#6EE7B7]', bar: 'bg-[#34D399]' },
  { text: 'text-[#A6B3E5]', bar: 'bg-[#4C5E9B]' },
] as const;

const LIST_MARKERS = [
  'marker:text-[#60A5FA]',
  'marker:text-[#60A5FA]',
  'marker:text-[#8B5CF6]',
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
    return 'bg-[#F87171]/14 border-[#F87171]/34 text-[#FCA5A5]';
  }
  if (WARNING_AMBER_PATTERN.test(raw)) {
    return 'bg-[#F59E0B]/14 border-[#F59E0B]/32 text-[#FCD34D]';
  }
  if (SUCCESS_GREEN_PATTERN.test(raw)) {
    return 'bg-[#34D399]/14 border-[#34D399]/32 text-[#6EE7B7]';
  }
  if (VIOLET_CONCEPT_PATTERN.test(raw)) {
    return 'bg-[#8B5CF6]/14 border-[#8B5CF6]/32 text-[#C4B5FD]';
  }
  if (BLUE_SYSTEM_PATTERN.test(raw) || raw.includes('()')) {
    return 'bg-[#60A5FA]/14 border-[#60A5FA]/32 text-[#93C5FD]';
  }
  return HIGHLIGHTER_CHIPS[hashToken(raw) % HIGHLIGHTER_CHIPS.length];
}

function getBoldAccentClass(raw: string): string {
  if (CRITICAL_PATTERN.test(raw)) return 'text-[#FCA5A5]';
  if (WARNING_AMBER_PATTERN.test(raw)) return 'text-[#FCD34D]';
  if (SUCCESS_GREEN_PATTERN.test(raw)) return 'text-[#6EE7B7]';
  if (VIOLET_CONCEPT_PATTERN.test(raw)) return 'text-[#C4B5FD]';
  if (BLUE_SYSTEM_PATTERN.test(raw)) return 'text-[#93C5FD]';
  return BOLD_ACCENTS[hashToken(raw) % BOLD_ACCENTS.length];
}

function getSubheadingTone(text: string, fallbackIndex: number): { text: string; bar: string } {
  const lower = text.toLowerCase();
  if (/mistake|misconception|pitfall|warning|deadlock|problem|trap|risk/.test(lower)) {
    return { text: 'text-[#FCA5A5]', bar: 'bg-[#F87171]' };
  }
  if (/important|note|limit|cost|overhead|constraint|rule|prerequisite/.test(lower)) {
    return { text: 'text-[#FCD34D]', bar: 'bg-[#F59E0B]' };
  }
  if (/summary|recap|takeaway|exam|key|benefit|advantage|why /.test(lower)) {
    return { text: 'text-[#6EE7B7]', bar: 'bg-[#34D399]' };
  }
  if (/intuition|analogy|example|scenario|walkthrough|real-world|transition/.test(lower)) {
    return { text: 'text-[#C4B5FD]', bar: 'bg-[#8B5CF6]' };
  }
  if (/model|state|pcb|memory|hardware|architecture|detail|how /.test(lower)) {
    return { text: 'text-[#93C5FD]', bar: 'bg-[#60A5FA]' };
  }
  return SUBHEADING_ACCENTS[Math.abs(fallbackIndex) % SUBHEADING_ACCENTS.length];
}

export function formatLatexMath(expr: string): string {
  return expr
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\mathbf\{([^{}]+(?:\{[^{}]*\}[^{}]*)*)\}/g, '$1')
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
    .replace(/\\([{}])/g, '$1')
    .trim();
}

/**
 * Parses nested `inline code`, \(math\), and [links](url) inside bold, italic, or link labels
 * so strings like **Process States (`os-u02-l02`)** never leak raw backticks.
 */
function renderNestedInline(text: string, keyPrefix: string, inheritColor = false): React.ReactNode[] {
  const nestedRegex = /(`[^`\n]+`|\\\((?:(?!\\\)).)+\\\)|\[[^\]]+\]\([^)]+\))/g;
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
          className={`inline-code font-mono text-[0.92em] font-semibold whitespace-nowrap ${inheritColor ? '' : 'text-[#60A5FA]'}`}
        >
          {formatLatexMath(token.slice(2, -2))}
        </span>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      const codeInner = token.slice(1, -1);
      parts.push(
        <code
          key={`${keyPrefix}-c-${key++}`}
          className={`inline-code px-1.5 py-[1px] mx-[1px] rounded-md border text-[0.86em] font-mono font-medium ${getHighlighterChipClass(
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
            className="text-[#60A5FA] underline underline-offset-4 hover:text-[#93C5FD] transition-colors"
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
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`\n]+`|\\\((?:(?!\\\)).)+\\\)|\[[^\]]+\]\([^)]+\))/g;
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
        <span key={key++} className="inline-code font-mono text-[0.92em] font-semibold text-[#60A5FA] whitespace-nowrap">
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
        <em key={tokenKey} className="italic text-[#94A3B8]">
          {renderNestedInline(inner, tokenKey, true)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      const codeInner = token.slice(1, -1);
      parts.push(
        <code
          key={key++}
          className={`inline-code px-1.5 py-[1px] mx-[1px] rounded-md border text-[0.87em] font-mono font-medium ${getHighlighterChipClass(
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
            className="text-[#60A5FA] underline underline-offset-4 hover:text-[#93C5FD] transition-colors"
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

    const matchListLine = (rawLine: string): { indent: number; ordered: boolean; text: string } | null => {
      const m = rawLine.match(/^(\s*)([-*]|\d+\.)\s+(.+)$/);
      if (!m) return null;
      return {
        indent: m[1].replace(/\t/g, '  ').length,
        ordered: /^\d+\.$/.test(m[2]),
        text: m[3].trim(),
      };
    };

    const parseListAt = (baseIndent: number, expectedOrdered: boolean): { ordered: boolean; items: MdListNode[] } => {
      const items: MdListNode[] = [];
      while (i < lines.length) {
        const rawCur = lines[i];
        if (rawCur.trim() === '') {
          // Look ahead past blank lines to keep logically continuous lists intact
          let peek = i + 1;
          while (peek < lines.length && lines[peek].trim() === '') peek++;
          const nextInfo = peek < lines.length ? matchListLine(lines[peek]) : null;
          if (nextInfo && nextInfo.indent >= baseIndent && (nextInfo.indent > baseIndent || nextInfo.ordered === expectedOrdered)) {
            i = peek;
            continue;
          }
          break;
        }
        const info = matchListLine(rawCur);
        if (!info) break;
        if (info.indent < baseIndent) break;
        if (info.indent === baseIndent) {
          if (info.ordered !== expectedOrdered) break;
          items.push({ text: info.text });
          i++;
          // Attach any indented child list immediately beneath this item
          while (i < lines.length) {
            let peek = i;
            while (peek < lines.length && lines[peek].trim() === '') peek++;
            const childInfo = peek < lines.length ? matchListLine(lines[peek]) : null;
            if (childInfo && childInfo.indent > baseIndent) {
              i = peek;
              const childList = parseListAt(childInfo.indent, childInfo.ordered);
              const lastItem = items[items.length - 1];
              if (!lastItem.children) {
                lastItem.children = childList;
              } else {
                lastItem.children.items.push(...childList.items);
              }
            } else {
              break;
            }
          }
        } else {
          break;
        }
      }
      return { ordered: expectedOrdered, items };
    };

    const firstList = matchListLine(line);
    if (firstList) {
      const parsedList = parseListAt(firstList.indent, firstList.ordered);
      blocks.push({ type: 'list', ordered: parsedList.ordered, items: parsedList.items });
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
    <div className="my-5 px-5 py-4 rounded-xl bg-[#0B1120] border border-[#273449] overflow-x-auto">
      <div className="text-[10px] font-mono font-medium uppercase tracking-wider text-[#60A5FA] mb-2">
        Formula
      </div>
      {fracMatch ? (
        <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-[14px] sm:text-base text-[#F8FAFC]">
          {fracMatch[1] && (
            <span className="text-[#60A5FA] font-bold">{cleanTex(fracMatch[1])}</span>
          )}
          <div className="inline-flex flex-col items-center text-center px-2">
            <span className="pb-1 border-b border-[#60A5FA]/60 text-[#F8FAFC] font-semibold">
              {cleanTex(fracMatch[2])}
            </span>
            <span className="pt-1 text-[#94A3B8]">{cleanTex(fracMatch[3])}</span>
          </div>
          {fracMatch[4] && <span className="text-[#60A5FA]">{cleanTex(fracMatch[4])}</span>}
        </div>
      ) : (
        <div className="text-center font-mono text-[14px] sm:text-base font-semibold text-[#93C5FD] tracking-wide whitespace-pre-wrap">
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
    <figure className="my-5 rounded-xl bg-[#111827] border border-[#273449] overflow-hidden">
      {!failed ? (
        <div className="bg-[#0B1120] p-3 sm:p-5 flex items-center justify-center">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="max-h-[420px] w-auto max-w-full rounded-xl object-contain"
          />
        </div>
      ) : (
        <div className="p-5 text-center text-xs font-mono text-[#94A3B8]">
          Diagram reference image unavailable offline: {alt}
        </div>
      )}
      {(caption || alt) && (
        <figcaption className="px-4 py-3 border-t border-[#273449] text-xs sm:text-[13px] text-[#94A3B8] italic text-center">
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
    // 0: Introduction — Electric Blue
    barClass: 'bg-[#3B82F6]',
    cardBorderClass: 'border-[#3B82F6]/30 hover:border-[#60A5FA]/48',
    glassVariantClass: 'app-glass-intro',
    titleTextClass: 'text-[#F1F5F9]',
    iconBoxClass: 'border-[#3B82F6]/38 bg-[#3B82F6]/14 text-[#60A5FA]',
    iconKind: 'book',
  },
  {
    // 1: Core Concepts — Cyan
    barClass: 'bg-[#22D3EE]',
    cardBorderClass: 'border-[#22D3EE]/26 hover:border-[#22D3EE]/46',
    glassVariantClass: 'app-glass-concept',
    titleTextClass: 'text-[#F1F5F9]',
    iconBoxClass: 'border-[#22D3EE]/34 bg-[#22D3EE]/12 text-[#67E8F9]',
    iconKind: 'layers',
  },
  {
    // 2: Detailed Explanations — Indigo
    barClass: 'bg-[#6366F1]',
    cardBorderClass: 'border-[#6366F1]/28 hover:border-[#818CF8]/46',
    glassVariantClass: 'app-glass-detail',
    titleTextClass: 'text-[#F1F5F9]',
    iconBoxClass: 'border-[#6366F1]/36 bg-[#6366F1]/14 text-[#A5B4FC]',
    iconKind: 'cpu',
  },
  {
    // 3: Examples — Soft Blue
    barClass: 'bg-[#60A5FA]',
    cardBorderClass: 'border-[#60A5FA]/26 hover:border-[#93C5FD]/46',
    glassVariantClass: 'app-glass-example',
    titleTextClass: 'text-[#F1F5F9]',
    iconBoxClass: 'border-[#60A5FA]/34 bg-[#60A5FA]/12 text-[#93C5FD]',
    iconKind: 'sparkles',
  },
  {
    // 4: AI Explanations — Violet
    barClass: 'bg-[#8B5CF6]',
    cardBorderClass: 'border-[#8B5CF6]/30 hover:border-[#A78BFA]/48',
    glassVariantClass: 'app-glass-ai',
    titleTextClass: 'text-[#F1F5F9]',
    iconBoxClass: 'border-[#8B5CF6]/36 bg-[#8B5CF6]/14 text-[#C4B5FD]',
    iconKind: 'sparkles',
  },
];

export function getSectionHeadingAccent(text: string, sectionIndex = 0): SectionTheme {
  const lower = text.toLowerCase();
  if (/introduction|objective|overview|prerequisite/.test(lower)) {
    return SECTION_THEME_CYCLE[0];
  }
  if (/\bai\b|vidya|assistant|intuition|mental model/.test(lower)) {
    return SECTION_THEME_CYCLE[4];
  }
  if (/mistake|misunderstanding|starvation|pitfall|convoy|trap|warning|deadlock|error|risk/.test(lower)) {
    return {
      barClass: 'bg-[#F87171]',
      cardBorderClass: 'border-[#F87171]/30 hover:border-[#F87171]/48',
      glassVariantClass: 'app-glass-warning',
      titleTextClass: 'text-[#F8FAFC]',
      iconBoxClass: 'border-[#F87171]/34 bg-[#F87171]/12 text-[#FCA5A5]',
      iconKind: 'alert',
    };
  }
  if (/important|note|limit|constraint|rule|property|criteria/.test(lower)) {
    return {
      barClass: 'bg-[#F59E0B]',
      cardBorderClass: 'border-[#F59E0B]/28 hover:border-[#F59E0B]/46',
      glassVariantClass: 'app-glass-note',
      titleTextClass: 'text-[#F8FAFC]',
      iconBoxClass: 'border-[#F59E0B]/32 bg-[#F59E0B]/12 text-[#FCD34D]',
      iconKind: 'alert',
    };
  }
  if (/summary|recap|takeaway|exam|revision|conclusion/.test(lower)) {
    return {
      barClass: 'bg-[#34D399]',
      cardBorderClass: 'border-[#34D399]/28 hover:border-[#34D399]/46',
      glassVariantClass: 'app-glass-success',
      titleTextClass: 'text-[#F8FAFC]',
      iconBoxClass: 'border-[#34D399]/32 bg-[#34D399]/12 text-[#6EE7B7]',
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
      <div className={bookMode ? 'relative w-full vidya-book-figure-plate' : 'relative w-full'}>
        {bookMode && onExpandVisual && (
          <div className="flex justify-end -mb-3 relative z-10">
            <button
              type="button"
              onClick={() => onExpandVisual(block)}
              className="rounded-lg border border-[#334155] bg-[#111827]/95 px-2.5 py-1 text-[10.5px] font-mono text-[#60A5FA] hover:border-[#60A5FA]/60 hover:text-[#93C5FD] transition-colors cursor-pointer"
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
      <div className={bookMode ? 'relative w-full vidya-book-figure-plate' : 'relative w-full'}>
        {bookMode && onExpandVisual && (
          <div className="flex justify-end -mb-3 relative z-10">
            <button
              type="button"
              onClick={() => onExpandVisual(block)}
              className="rounded-lg border border-[#334155] bg-[#111827]/95 px-2.5 py-1 text-[10.5px] font-mono text-[#60A5FA] hover:border-[#60A5FA]/60 hover:text-[#93C5FD] transition-colors cursor-pointer"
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
          className={`${bookMode ? 'pt-2 pb-2 mt-1' : 'pt-7 pb-2.5 mt-3'} border-b border-[#273449] flex flex-wrap items-center justify-between gap-2 scroll-mt-24`}
        >
          <h2 className="flex items-center gap-2.5 font-display font-semibold text-[21px] sm:text-[24px] lg:text-[26px] leading-[1.24] text-[#F8FAFC] tracking-tight">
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
    return <hr className="my-5 border-t border-[#273449]" />;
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
    return (
      <div className={bookMode ? 'relative w-full vidya-book-figure-plate' : 'relative w-full'}>
        <FigureImage alt={block.alt} src={block.src} caption={block.caption} />
      </div>
    );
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
    const renderListTree = (
      listNode: { ordered: boolean; items: MdListNode[]; startIndex?: number },
      depth: number
    ): React.ReactNode => {
      const ListTag = listNode.ordered ? 'ol' : 'ul';
      const markerClass = listNode.ordered
        ? depth === 0
          ? 'list-decimal'
          : 'list-[lower-alpha]'
        : depth === 0
          ? 'list-disc'
          : depth === 1
            ? 'list-[circle]'
            : 'list-[square]';
      return (
        <ListTag
          start={listNode.ordered ? listNode.startIndex : undefined}
          className={`${
            depth === 0
              ? `my-3.5 ${bookMode ? '' : 'max-w-[85ch]'} pl-6 space-y-2`
              : 'mt-2 mb-1 pl-6 space-y-1.5'
          } text-[15.5px] leading-[1.75] text-[#CBD5E1] ${markerClass} ${
            LIST_MARKERS[(index + depth) % LIST_MARKERS.length]
          } marker:font-semibold`}
        >
          {listNode.items.map((item, iIdx) => (
            <li key={iIdx} className="pl-1">
              {renderInline(item.text)}
              {item.children && renderListTree(item.children, depth + 1)}
            </li>
          ))}
        </ListTag>
      );
    };
    return renderListTree(block, 0);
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
    <p className={`py-1.5 ${bookMode ? '' : 'max-w-[900px]'} text-[15.5px] sm:text-[16.5px] text-[#CBD5E1] leading-[1.76]`}>
      {renderInline(block.text)}
    </p>
  );
};
