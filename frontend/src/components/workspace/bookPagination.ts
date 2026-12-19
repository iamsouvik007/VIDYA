import type { MdBlock } from './osMarkdownBlocks';

export type ViewportBucket = 'mobile' | 'tablet' | 'desktop';

export interface BookPage {
  pageNumber: number; // 1-indexed
  sectionTitle: string;
  sectionId?: string;
  blocks: MdBlock[];
}

export interface BookTocEntry {
  id: string;
  title: string;
  level: 2 | 3;
  pageNumber: number;
}

export interface PaginatedBookResult {
  pages: BookPage[];
  toc: BookTocEntry[];
}

const BUDGET_BY_BUCKET: Record<
  ViewportBucket,
  { maxWeight: number; maxTableRows: number; maxCodeLines: number; maxListItems: number }
> = {
  mobile: { maxWeight: 460, maxTableRows: 6, maxCodeLines: 16, maxListItems: 6 },
  tablet: { maxWeight: 520, maxTableRows: 7, maxCodeLines: 18, maxListItems: 8 },
  desktop: { maxWeight: 590, maxTableRows: 8, maxCodeLines: 22, maxListItems: 9 },
};

function estimateBlockWeight(block: MdBlock, bucket: ViewportBucket): number {
  const lineWidth = bucket === 'mobile' ? 42 : bucket === 'tablet' ? 62 : 76;

  switch (block.type) {
    case 'pagebreak':
      return 0;
    case 'hr':
      return 28;
    case 'heading':
      return block.level <= 2 ? 72 : block.level === 3 ? 52 : 40;
    case 'paragraph': {
      const lines = Math.max(1, Math.ceil(block.text.length / lineWidth));
      return 24 + lines * 26;
    }
    case 'blockquote': {
      const chars = block.lines.join(' ').length;
      const lines = Math.max(block.lines.length, Math.ceil(chars / (lineWidth - 6)));
      return 64 + lines * 26;
    }
    case 'math':
      return 125;
    case 'diagram':
      return 340;
    case 'simulator':
      return 500;
    case 'quickcheck':
      return 210;
    case 'image':
      return 340;
    case 'code': {
      const lineCount = block.code.split('\n').length;
      return 74 + lineCount * 20;
    }
    case 'table':
      return 84 + block.rows.length * 42;
    case 'list': {
      const countLines = (items: Array<{ text: string; children?: { ordered: boolean; items: typeof items } }>): number =>
        items.reduce(
          (sum, item) =>
            sum +
            Math.max(1, Math.ceil(item.text.length / (lineWidth - 6))) +
            (item.children ? countLines(item.children.items) : 0),
          0
        );
      return 34 + countLines(block.items) * 26;
    }
    default:
      return 60;
  }
}

/**
 * Splits unusually huge tables, code blocks, or lists safely without dropping any rows/lines
 * or shrinking typography inside Book Mode.
 */
function preprocessOversizedBlocks(blocks: MdBlock[], bucket: ViewportBucket): MdBlock[] {
  const cfg = BUDGET_BY_BUCKET[bucket];
  const out: MdBlock[] = [];

  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];

    // Skip top H1 duplicate (shown in chapter header)
    if (b.type === 'heading' && b.level === 1 && i === 0) {
      continue;
    }

    if (b.type === 'table' && b.rows.length > cfg.maxTableRows) {
      for (let start = 0; start < b.rows.length; start += cfg.maxTableRows) {
        const chunk = b.rows.slice(start, start + cfg.maxTableRows);
        out.push({
          type: 'table',
          headers: b.headers,
          alignments: b.alignments,
          rows: chunk,
          continuationLabel:
            start > 0
              ? `Table continued (rows ${start + 1}–${start + chunk.length})`
              : undefined,
        });
      }
      continue;
    }

    if (b.type === 'code') {
      const codeLines = b.code.split('\n');
      if (codeLines.length > cfg.maxCodeLines) {
        for (let start = 0; start < codeLines.length; start += cfg.maxCodeLines) {
          out.push({
            type: 'code',
            lang:
              start > 0
                ? `${b.lang} (cont. lines ${start + 1}–${Math.min(codeLines.length, start + cfg.maxCodeLines)})`
                : b.lang,
            code: codeLines.slice(start, start + cfg.maxCodeLines).join('\n'),
          });
        }
        continue;
      }
    }

    if (b.type === 'list' && b.items.length > cfg.maxListItems) {
      for (let start = 0; start < b.items.length; start += cfg.maxListItems) {
        out.push({
          type: 'list',
          ordered: b.ordered,
          items: b.items.slice(start, start + cfg.maxListItems),
          startIndex: b.ordered ? start + 1 : undefined,
        });
      }
      continue;
    }

    out.push(b);
  }

  return out;
}

/**
 * Semantic book pagination respecting heading keep-with-next invariants,
 * diagram cohesion, explicit `pagebreak` markers, and safe table/code continuation.
 */
export function paginateLessonBlocks(
  rawBlocks: MdBlock[],
  lessonTitle: string,
  bucket: ViewportBucket = 'desktop'
): PaginatedBookResult {
  const cfg = BUDGET_BY_BUCKET[bucket];
  const blocks = preprocessOversizedBlocks(rawBlocks, bucket);

  if (blocks.length === 0) {
    return {
      pages: [
        {
          pageNumber: 1,
          sectionTitle: lessonTitle,
          blocks: [{ type: 'paragraph', text: 'Lesson content is empty.' }],
        },
      ],
      toc: [],
    };
  }

  const pages: BookPage[] = [];
  const toc: BookTocEntry[] = [];
  let currentBlocks: MdBlock[] = [];
  let currentWeight = 0;
  let currentSectionTitle = lessonTitle;
  let currentSectionId: string | undefined;

  const flushPage = (forceEnd = false) => {
    if (currentBlocks.length === 0) return;

    // Preserve keep-with-next invariant: unless ending the whole lesson (`forceEnd`),
    // carry any trailing heading(s) forward onto the next page instead of leaving them orphaned.
    const carriedHeadings: Extract<MdBlock, { type: 'heading' }>[] = [];
    if (!forceEnd) {
      if (currentBlocks.every((b) => b.type === 'heading')) {
        return; // Page starts with heading(s) — wait until next body block joins!
      }
      while (
        currentBlocks.length > 0 &&
        currentBlocks[currentBlocks.length - 1].type === 'heading'
      ) {
        const h = currentBlocks.pop() as Extract<MdBlock, { type: 'heading' }>;
        carriedHeadings.unshift(h);
      }
    }

    // Strip trailing decorative <hr> if it sits at page end
    while (currentBlocks.length > 1 && currentBlocks[currentBlocks.length - 1].type === 'hr') {
      currentBlocks.pop();
    }

    if (currentBlocks.length > 0) {
      pages.push({
        pageNumber: pages.length + 1,
        sectionTitle: currentSectionTitle,
        sectionId: currentSectionId,
        blocks: currentBlocks,
      });
    }

    currentBlocks = [...carriedHeadings];
    currentWeight = carriedHeadings.reduce(
      (sum, h) => sum + estimateBlockWeight(h, bucket),
      0
    );
    const nextPageNumber = pages.length + 1;
    for (const h of carriedHeadings) {
      const entry = toc.find((item) => item.id === h.id);
      if (entry) entry.pageNumber = nextPageNumber;
      if (h.level === 2) {
        currentSectionTitle = h.text;
        currentSectionId = h.id;
      }
    }
  };

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];

    if (block.type === 'pagebreak') {
      flushPage(false);
      continue;
    }

    const weight = estimateBlockWeight(block, bucket);

    if (block.type === 'heading') {
      const nextBlock = blocks[i + 1];
      const nextWeight =
        nextBlock && nextBlock.type !== 'pagebreak'
          ? estimateBlockWeight(nextBlock, bucket)
          : 0;

      const majorBoundaryBreak =
        block.level <= 2 && currentBlocks.length > 0 && currentWeight > cfg.maxWeight * 0.52;

      if (
        majorBoundaryBreak ||
        (currentBlocks.length > 0 && currentWeight + weight + nextWeight > cfg.maxWeight)
      ) {
        flushPage(false);
      }

      if (block.level === 2 || block.level === 3) {
        const targetPage = pages.length + 1;
        toc.push({
          id: block.id,
          title: block.text,
          level: block.level,
          pageNumber: targetPage,
        });
        if (block.level === 2) {
          currentSectionTitle = block.text;
          currentSectionId = block.id;
        }
      }

      currentBlocks.push(block);
      currentWeight += weight;
      continue;
    }

    // Overflow check for body blocks (diagrams, simulators, tables, lists, paragraphs)
    if (currentBlocks.length > 0 && currentWeight + weight > cfg.maxWeight) {
      flushPage(false);
    }

    currentBlocks.push(block);
    currentWeight += weight;
  }

  flushPage(true);

  return {
    pages,
    toc,
  };
}
