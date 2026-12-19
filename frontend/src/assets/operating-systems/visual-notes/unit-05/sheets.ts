import type { VisualNoteSheet } from '../types';

export const UNIT_05_SHEETS: VisualNoteSheet[] = [
  // Lesson 01 — 1 sheet
  {
    id: 'vn-u05-l01-a',
    lessonId: 'os-u05-l01',
    unitNumber: 'Unit 05',
    lessonNumber: '01',
    title: 'Address Binding, MMU & Relocation',
    conceptTag: 'Logical vs Physical',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'Compile/Load-time binding fixes Logical == Physical. Execution-time binding uses hardware MMU so Logical ≠ Physical safely!',
    diagramId: 'hd-mmu-relocation',
    panels: [
      { title: 'Dynamic Loading', tone: 'green', doodle: 'disk', bullets: ['Routines stay on disk until first call — saves RAM.'] },
      { title: 'Dynamic Linking (.so / .dll)', tone: 'purple', doodle: 'link', bullets: ['Shared libc loaded ONCE in RAM across dozens of apps.'] },
    ],
    takeaway: 'Every C pointer in user code is a LOGICAL address checked in hardware (L < Limit) before adding Base!',
  },

  // Lesson 02 — 1 sheet
  {
    id: 'vn-u05-l02-a',
    lessonId: 'os-u05-l02',
    unitNumber: 'Unit 05',
    lessonNumber: '02',
    title: 'First-Fit, Best-Fit & Worst-Fit Allocation',
    conceptTag: 'Holes [100, 500, 200, 300, 600]',
    tone: 'orange',
    marker: 'yellow',
    coreIdea:
      'Requests: P1=212, P2=417, P3=112, P4=426. Best-Fit fits ALL 4 here — yet First-Fit usually wins speed in practice!',
    diagramId: 'hd-fit-strategies',
    panels: [
      { title: 'Speed vs Slivers', tone: 'blue', doodle: 'chart', bullets: ['First-Fit: stops early (fastest!).', 'Best-Fit: full scan + tiny unusable slivers.', 'Worst-Fit: full scan, leaves big leftovers.'] },
    ],
    takeaway: 'Base + Limit hardware enforces [Base, Base+Limit) on every contiguous allocation.',
  },

  // Lesson 03 — 1 sheet
  {
    id: 'vn-u05-l03-a',
    lessonId: 'os-u05-l03',
    unitNumber: 'Unit 05',
    lessonNumber: '03',
    title: 'Fixed (MFT) vs. Variable (MVT) Partitioning',
    conceptTag: 'OS/360 Memory Schemes',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'Fixed partitions trade simplicity for Internal waste & max N jobs; Variable partitions give exact fit but cause External holes.',
    diagramId: 'hd-mft-mvt',
    comparison: {
      title: 'MFT vs. MVT Comparison',
      leftTitle: 'Fixed (MFT)',
      leftTone: 'purple',
      rightTitle: 'Variable (MVT)',
      rightTone: 'blue',
      rows: [
        { label: 'Multiprogramming Cap', left: 'Strict cap = N slots', right: 'Dynamic with free RAM' },
        { label: 'Internal Frag', left: 'Severe (slack inside slot)', right: 'None (exact carve)' },
        { label: 'External Frag', left: 'None', right: 'Severe over time' },
      ],
    },
    takeaway: 'Golden rule: Fixed → Internal Fragmentation | Variable → External Fragmentation!',
  },

  // Lesson 04 — 1 sheet
  {
    id: 'vn-u05-l04-a',
    lessonId: 'os-u05-l04',
    unitNumber: 'Unit 05',
    lessonNumber: '04',
    title: 'Fragmentation, 50% Rule & Compaction',
    conceptTag: 'Internal vs External Waste',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'Internal waste lives INSIDE allocated chunks; External waste sits BETWEEN blocks (20+15+25=60M free fails a 40M job!).',
    diagramId: 'hd-fragmentation-compact',
    panels: [
      { title: 'Why Compaction Hurts', tone: 'orange', doodle: 'alert', bullets: ['Requires Execution-Time MMU relocation.', 'Copying GBs stalls memory bus constantly.'] },
      { title: 'Real Cure: Paging!', tone: 'green', doodle: 'check', bullets: ['Kills 100% of External Fragmentation.', 'Leaves ~½ page Internal waste in last page only.'] },
    ],
    takeaway: 'Knuth 50% Rule: N allocated blocks waste ~0.5N blocks (≈ 1/3 RAM unusable in First-Fit)!',
  },

  // Lesson 05 — 2 sheets
  {
    id: 'vn-u05-l05-a',
    lessonId: 'os-u05-l05',
    unitNumber: 'Unit 05',
    lessonNumber: '05',
    title: 'Paging Basics: Pages, Frames & Bit Split',
    conceptTag: 'Non-Contiguous Memory',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'Logical space splits into Pages; RAM splits into identical-size Frames (powers of 2, e.g. 4 KB). Any free frame fits any page!',
    formula: {
      label: 'Logical → Physical Translation',
      expression: 'p = ⌊L / S⌋,   d = L mod S   ⇒   Physical = (f × S) + d',
      note: 'Bitwise: [ p (m−n bits) | d (n bits) ]  →  [ f | d ]   (d passes unchanged!)',
    },
    panels: [
      { title: 'Fragmentation Verdict', tone: 'green', doodle: 'check', bullets: ['External Fragmentation = ZERO! ✓', 'Last page has avg ½ page Internal Frag.'] },
    ],
    takeaway: 'Page Size ALWAYS equals Frame Size! Smaller pages waste less end-slack but explode Page Table size.',
  },
  {
    id: 'vn-u05-l05-b',
    lessonId: 'os-u05-l05',
    unitNumber: 'Unit 05',
    lessonNumber: '05',
    title: 'Solved Numerical: L = 9000 → Physical 25384',
    conceptTag: '16-Bit • 4 KB Pages',
    tone: 'green',
    marker: 'yellow',
    coreIdea:
      'With 4 KB = 4096 B pages (12 offset bits) and PT[2] = Frame 6:',
    diagramId: 'hd-paging-9000',
    takeaway: 'Without a TLB cache, plain paging needs 2 RAM lookups per memory access (1 for PT, 1 for data)!',
  },

  // Lesson 06 — 1 sheet
  {
    id: 'vn-u05-l06-a',
    lessonId: 'os-u05-l06',
    unitNumber: 'Unit 05',
    lessonNumber: '06',
    title: 'PTBR, TLB Cache & EAT Formula',
    conceptTag: 'Paging Hardware & Protection',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'The TLB is an ultra-fast parallel CAM cache inside the MMU storing recent (Page → Frame) pairs — eliminating the 2× RAM slowdown!',
    diagramId: 'hd-tlb-lookup',
    formula: {
      label: 'TLB Effective Access Time (EAT)',
      expression: 'EAT = α(T_TLB + T_RAM) + (1−α)(T_TLB + 2·T_RAM)',
      note: 'α=0.98, T_TLB=20 ns, T_RAM=100 ns → 0.98(120)+0.02(220) = 122 ns!',
    },
    takeaway: 'Protection bits (Valid, R/W/X, U/S) enable safe shared read-only libc frames across 40+ processes!',
  },

  // Lesson 07 — 1 sheet
  {
    id: 'vn-u05-l07-a',
    lessonId: 'os-u05-l07',
    unitNumber: 'Unit 05',
    lessonNumber: '07',
    title: 'Virtual Memory, Locality & Demand Paging',
    conceptTag: 'Lazy Swapper + PTE Bits',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'Keep only actively referenced pages in DRAM (desk) and cold pages on SSD swap (warehouse) — running 16 GB apps inside 8 GB RAM!',
    diagramId: 'hd-demand-paging-pte',
    panels: [
      { title: 'Locality of Reference', tone: 'green', doodle: 'bolt', bullets: ['Temporal: same address reused soon (loops).', 'Spatial: nearby X+1, X+2 read next (arrays).'] },
      { title: 'Valid = 0 ≠ Always Bug!', tone: 'purple', doodle: 'alert', bullets: ['Could be illegal (SIGSEGV) OR valid page resting on Swap disk!'] },
    ],
    takeaway: 'Demand Paging = never load a page until actually touched! Enables Copy-on-Write fork() & mmap().',
  },

  // Lesson 08 — 2 sheets
  {
    id: 'vn-u05-l08-a',
    lessonId: 'os-u05-l08',
    unitNumber: 'Unit 05',
    lessonNumber: '08',
    title: '6-Step Page Fault Handler & Dirty Bit (M)',
    conceptTag: 'Page Fault EAT Shock',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'Servicing 1 SSD fault takes ~8 ms vs 200 ns RAM — even p = 0.001 causes a 40× slowdown!',
    diagramId: 'hd-page-fault-steps',
    formula: {
      label: 'Page-Fault EAT & Dirty Bit',
      expression: 'EAT = (1 − p) · ma + p · S    (keep p < 0.0000025 for <10% loss!)',
      note: 'Dirty Bit M = 0 skips disk writeback on eviction → cuts swap I/O by 50%!',
    },
    takeaway: 'Dirty=0 → overwrite frame immediately! Dirty=1 → write back to SSD swap first!',
  },
  {
    id: 'vn-u05-l08-b',
    lessonId: 'os-u05-l08',
    unitNumber: 'Unit 05',
    lessonNumber: '08',
    title: 'Working Set Model & Thrashing Cliff',
    conceptTag: "Denning's Rule (Δ Window)",
    tone: 'purple',
    marker: 'yellow',
    coreIdea:
      'Thrashing = system spends more time swapping pages than running CPU instructions!',
    diagramId: 'hd-thrashing-curve',
    takeaway: 'If D = Σ WSS_i > m total RAM frames → Medium-Term Scheduler MUST suspend a process to stop thrashing!',
  },

  // Lesson 09 — 2 sheets
  {
    id: 'vn-u05-l09-a',
    lessonId: 'os-u05-l09',
    unitNumber: 'Unit 05',
    lessonNumber: '09',
    title: 'FIFO (15 Faults) vs. Optimal (9 Faults)',
    conceptTag: '20-Ref Benchmark (3 Frames)',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'FIFO evicts the oldest resident page (simple queue, ignores usage). Optimal evicts the farthest future use (clairvoyant lower bound!).',
    diagramId: 'hd-fifo-opt-frames',
    takeaway: 'Optimal cannot run in real OSes (needs future references) — used purely as a gold-standard benchmark!',
  },
  {
    id: 'vn-u05-l09-b',
    lessonId: 'os-u05-l09',
    unitNumber: 'Unit 05',
    lessonNumber: '09',
    title: "Proof of Belady's Anomaly (FIFO)",
    conceptTag: 'More RAM = MORE Faults!',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'On 1,2,3,4,1,2,5,1,2,3,4,5, buying a 4th frame counter-intuitively increases FIFO faults from 9 → 10!',
    diagramId: 'hd-belady-frames',
    takeaway: 'Stack algorithms (Optimal & LRU) obey the Inclusion Property and NEVER suffer Belady’s Anomaly!',
  },

  // Lesson 10 — 2 sheets
  {
    id: 'vn-u05-l10-a',
    lessonId: 'os-u05-l10',
    unitNumber: 'Unit 05',
    lessonNumber: '10',
    title: 'LRU Benchmark Trace — 12 Faults, 8 Hits',
    conceptTag: 'Backward Temporal Locality',
    tone: 'blue',
    marker: 'green',
    coreIdea:
      'LRU replaces the page unused longest in the past. IMPORTANT: Every Page HIT updates its recency timestamp!',
    diagramId: 'hd-lru-frames',
    takeaway: 'Exact ranking on 20-ref trace (3 frames): Optimal (9) < LRU (12) < FIFO (15)!',
  },
  {
    id: 'vn-u05-l10-b',
    lessonId: 'os-u05-l10',
    unitNumber: 'Unit 05',
    lessonNumber: '10',
    title: 'Second-Chance (Clock) & NRU Classes',
    conceptTag: 'Practical MMU Approximations',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'True LRU costs too much per instruction. Clock uses 1 Reference bit (R); NRU uses (R, M) bits across 4 eviction buckets.',
    diagramId: 'hd-clock-nru',
    takeaway: 'NRU prefers Class 0 (R=0, M=0) over Class 1 (0,1) so clean untouched victims avoid disk writeback!',
  },
];
