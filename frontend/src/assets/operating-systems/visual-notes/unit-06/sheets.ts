import type { VisualNoteSheet } from '../types';

export const UNIT_06_SHEETS: VisualNoteSheet[] = [
  // Lesson 01 — 1 sheet
  {
    id: 'vn-u06-l01-a',
    lessonId: 'os-u06-l01',
    unitNumber: 'Unit 06',
    lessonNumber: '01',
    title: 'I/O Hardware, Controllers & Polling vs. IRQ',
    conceptTag: '4 Standard Registers',
    tone: 'green',
    marker: 'green',
    coreIdea:
      'Devices split into mechanical unit + electronic Device Controller (Data-In, Data-Out, Status, Control). Port-Mapped uses in/out; MMIO uses standard addresses!',
    diagramId: 'hd-io-polling-irq',
    panels: [
      { title: 'Device Classes', tone: 'green', doodle: 'disk', bullets: ['Block (SSD/HDD, random seek).', 'Character (keyboard/mouse, byte stream).', 'Network sockets & Timers.'] },
      { title: 'Interrupt Storm Problem', tone: 'orange', doodle: 'alert', bullets: ['1-byte IRQ for 4 MB = 4M traps!', 'Solved in Lesson 02 by DMA.'] },
    ],
    takeaway: 'For ultra-fast 100 Gbps NICs / NVMe, brief hybrid polling (NAPI/io_uring) beats interrupt overhead!',
  },

  // Lesson 02 — 1 sheet
  {
    id: 'vn-u06-l02-a',
    lessonId: 'os-u06-l02',
    unitNumber: 'Unit 06',
    lessonNumber: '02',
    title: 'Direct Memory Access (DMA) & Bus Modes',
    conceptTag: 'Bulk Transfer Without CPU',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'CPU programs DMAC once (MAR + Byte Count + Direction) and stays 100% free while DMAC streams bulk data directly into RAM!',
    diagramId: 'hd-dma-bus',
    panels: [
      { title: 'Burst vs Cycle Stealing', tone: 'blue', doodle: 'swap', bullets: ['Burst: holds bus for entire block (fastest, stalls CPU).', 'Cycle Stealing: 1 word/turn (minimal CPU slowdown).', 'Transparent: uses only CPU idle cycles.'] },
    ],
    takeaway: '1,000-sector disk read = ONLY ONE completion IRQ when Count hits 0! Needs pinned physical RAM (or IOMMU).',
  },

  // Lesson 03 — 1 sheet
  {
    id: 'vn-u06-l03-a',
    lessonId: 'os-u06-l03',
    unitNumber: 'Unit 06',
    lessonNumber: '03',
    title: 'Four-Layer I/O Software & Buffering',
    conceptTag: 'Device Independence',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'Apps call write(fd, buf, 512) identically for NVMe, USB, or pipes — layering hides vendor register quirks below!',
    diagramId: 'hd-io-layers',
    panels: [
      { title: '5 Goals of I/O Software', tone: 'blue', doodle: 'check', bullets: ['Device Independence • Uniform Naming • Low-layer Error Handling • Sync/Async • Sharable vs Dedicated (Spool).'] },
      { title: 'Buffering vs Spooling', tone: 'purple', doodle: 'layers', bullets: ['Buffering (RAM): smooths speed (Single/Double/Ring).', 'Spooling (Disk): queues jobs for non-sharable printer!'] },
    ],
    takeaway: 'Double buffering (ping-pong) fills Buf B while user reads Buf A — eliminating device stalls!',
  },

  // Lesson 04 — 1 sheet
  {
    id: 'vn-u06-l04-a',
    lessonId: 'os-u06-l04',
    unitNumber: 'Unit 06',
    lessonNumber: '04',
    title: 'Top-Half vs. Bottom-Half ISR & Drivers',
    conceptTag: 'Split Interrupt Architecture',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'Emergency 911 dispatcher analogy: Top-Half catches IRQ in µs with interrupts masked; Bottom-Half does slow work later with IRQs re-enabled!',
    diagramId: 'hd-isr-split',
    panels: [
      { title: 'Why Drivers Crash OSes', tone: 'purple', doodle: 'alert', bullets: ['Drivers run in Ring 0! 1 null-pointer bug = Kernel Panic / BSOD.'] },
      { title: 'Interrupt vs Trap', tone: 'orange', doodle: 'bolt', bullets: ['Interrupt = async external HW wire.', 'Trap = sync SW/CPU instruction (syscall/fault).'] },
    ],
    takeaway: 'NEVER call sleep() inside a Top-Half Hard IRQ — it executes in interrupt context, not a process!',
  },

  // Lesson 05 — 1 sheet
  {
    id: 'vn-u06-l05-a',
    lessonId: 'os-u06-l05',
    unitNumber: 'Unit 06',
    lessonNumber: '05',
    title: 'HDD Geometry & Disk Access Time',
    conceptTag: 'Platter • Track • Sector • Cylinder',
    tone: 'green',
    marker: 'yellow',
    coreIdea:
      'A Cylinder stacks same-radius tracks vertically across all platters — head switches inside a cylinder take ZERO Seek Time!',
    diagramId: 'hd-disk-platter',
    formula: {
      label: 'Total Access Time & Rotational Latency',
      expression: 'Access = Seek (3–12 ms) + Avg Rotation (½ × 60/RPM) + Transfer',
      note: '7200 RPM = 120 rev/s = 8.33 ms/rev → Avg Rotation = 4.17 ms! LBA hides CHS as 1D array 0..N−1.',
    },
    takeaway: 'SSDs/NVMe lack spinning platters & seek arms — so they skip SSTF/SCAN arm reordering!',
  },

  // Lesson 06 — 2 sheets
  {
    id: 'vn-u06-l06-a',
    lessonId: 'os-u06-l06',
    unitNumber: 'Unit 06',
    lessonNumber: '06',
    title: 'Disk Scheduling: FCFS (640) vs. SSTF (236)',
    conceptTag: 'Queue: 98,183,37,122,14,124,65,67',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'Cylinders 0–199, Start = 53. FCFS swings wildly across platters (640 cyl). SSTF greedily picks nearest cylinder (236 cyl — 63% less!).',
    diagramId: 'hd-disk-fcfs-sstf',
    takeaway: 'SSTF re-evaluates |target − current| at EVERY stop! Greedy middle clustering starves outliers (14 / 183).',
  },

  // Lesson 07 — 2 sheets
  {
    id: 'vn-u06-l07-a',
    lessonId: 'os-u06-l07',
    unitNumber: 'Unit 06',
    lessonNumber: '07',
    title: 'Elevator Sweeps: SCAN (236) & C-SCAN (382)',
    conceptTag: 'Zero Starvation Sweeps',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'SCAN sweeps to physical edge (0 or 199) and reverses. C-SCAN serves 1 direction only + jumps 199→0 for UNIFORM wait time!',
    diagramId: 'hd-disk-scan-cscan',
    takeaway: 'Always state whether 199→0 flyback is counted: C-SCAN = 382 (w/ flyback) vs 183 (seek-only)!',
  },
  {
    id: 'vn-u06-l07-b',
    lessonId: 'os-u06-l07',
    unitNumber: 'Unit 06',
    lessonNumber: '07',
    title: 'SCAN vs. LOOK & C-SCAN vs. C-LOOK',
    conceptTag: 'Benchmark Summary Table',
    tone: 'green',
    marker: 'green',
    coreIdea:
      'Why travel to empty cylinders 0 or 199? LOOK / C-LOOK reverse or wrap strictly at the outermost pending request (14 / 183)!',
    comparison: {
      title: 'Standard 8-Request Benchmark (Start = 53)',
      leftTitle: 'Hits Edge (0 / 199)',
      leftTone: 'blue',
      rightTitle: 'Turns at Last Req (14 / 183)',
      rightTone: 'green',
      rows: [
        { label: 'Two-Way Reversal', left: 'SCAN down = 236 (up = 331)', right: 'LOOK up = 299 cyl' },
        { label: 'One-Way Circular', left: 'C-SCAN up = 382 (w/ fly)', right: 'C-LOOK up = 322 cyl' },
        { label: 'Baseline Compare', left: 'FCFS = 640 (fair, slow)', right: 'SSTF = 236 (starve risk)' },
      ],
    },
    takeaway: 'C-SCAN cures SCAN’s uneven wait bias by treating cylinder 199 as wrapping straight back to 0!',
  },

  // Lesson 08 — 1 sheet
  {
    id: 'vn-u06-l08-a',
    lessonId: 'os-u06-l08',
    unitNumber: 'Unit 06',
    lessonNumber: '08',
    title: 'File Concepts, Open Tables & Access Methods',
    conceptTag: '6 Basic File Ops',
    tone: 'green',
    marker: 'green',
    coreIdea:
      'UNIX identifies executables via Magic Numbers (0x7F ELF), NOT extensions. open() caches metadata once returning a fast fd!',
    diagramId: 'hd-file-open-tables',
    panels: [
      { title: '6 Core Operations', tone: 'blue', doodle: 'folder', bullets: ['Create • Open • Write • Read • Seek (lseek=0 I/O!) • Delete/Truncate.'] },
      { title: 'File Attributes', tone: 'green', doodle: 'table', bullets: ['Name, inode #, Type, Location, Size, Perms (rwxr-xr--), Owner/Timestamps.'] },
    ],
    takeaway: 'Split Open-File Table: Per-Process (own offset/mode) vs System-Wide (shared open_count & metadata)!',
  },

  // Lesson 09 — 1 sheet
  {
    id: 'vn-u06-l09-a',
    lessonId: 'os-u06-l09',
    unitNumber: 'Unit 06',
    lessonNumber: '09',
    title: '5 Directory Structures & Layered FS',
    conceptTag: 'Hard Links vs Symbolic Links',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'FS layers map human paths cleanly to LBA sectors: App → Logical FS → File-Org → Basic FS → I/O Control → Hardware.',
    diagramId: 'hd-dir-structures',
    comparison: {
      title: 'Hard Link vs. Symbolic (Soft) Link',
      leftTitle: 'Hard Link',
      leftTone: 'green',
      rightTitle: 'Symbolic Link',
      rightTone: 'orange',
      rows: [
        { label: 'Inode?', left: 'SAME inode + ref_count++', right: 'Own small inode (path string)' },
        { label: 'Delete Original', left: 'Data SAFE while count > 0!', right: 'Becomes dangling pointer!' },
      ],
    },
    takeaway: 'Superblock = volume stats (block size, free maps). FCB/inode = single file metadata & data pointers!',
  },

  // Lesson 10 — 2 sheets
  {
    id: 'vn-u06-l10-a',
    lessonId: 'os-u06-l10',
    unitNumber: 'Unit 06',
    lessonNumber: '10',
    title: 'Contiguous vs. Linked (FAT) vs. Indexed',
    conceptTag: 'File Allocation Trade-Offs',
    tone: 'blue',
    marker: 'yellow',
    coreIdea:
      'Contiguous wins O(1) seek but fragments; Linked stops fragmentation but crawls sequentially (RAM FAT speeds it up!); Indexed gets BOTH!',
    comparison: {
      title: 'Quick Allocation Comparison',
      leftTitle: 'Contiguous / Linked',
      leftTone: 'orange',
      rightTitle: 'FAT / Indexed (i-node)',
      rightTone: 'green',
      rows: [
        { label: 'Ext Fragmentation', left: 'Contig: High | Link: None', right: 'None ✓' },
        { label: 'Random Access', left: 'Contig: O(1) | Link: O(n)', right: 'FAT: RAM fast | Index: O(1)' },
        { label: 'Dynamic Growth', left: 'Contig: Hard | Link: Easy', right: 'Easy ✓' },
      ],
    },
    takeaway: 'FAT pulls all next-block pointers out of data sectors into one RAM-cached table — fixing linked random access!',
  },
  {
    id: 'vn-u06-l10-b',
    lessonId: 'os-u06-l10',
    unitNumber: 'Unit 06',
    lessonNumber: '10',
    title: 'UNIX Multi-Level Combined i-node (~4 TB!)',
    conceptTag: '12 Direct + 1/2/3× Indirect',
    tone: 'green',
    marker: 'green',
    coreIdea:
      'Small files finish in 1 read via Direct pointers; giant files expand exponentially through indirect tree blocks!',
    diagramId: 'hd-file-alloc-inode',
    formula: {
      label: 'Max File Size (4 KB Blocks, 4 B Pointers ⇒ N = 1024 ptrs/blk)',
      expression: '(12 + 1024 + 1024² + 1024³) × 4 KB ≈ 4 TB!',
    },
    takeaway: '15 pointers inside 1 small inode handle both 1 KB config files fast AND 4 TB video archives seamlessly!',
  },

  // Lesson 11 — 1 sheet
  {
    id: 'vn-u06-l11-a',
    lessonId: 'os-u06-l11',
    unitNumber: 'Unit 06',
    lessonNumber: '11',
    title: '4 Free-Space Management Structures',
    conceptTag: 'Bitmap • Linked • Grouping • Counting',
    tone: 'green',
    marker: 'blue',
    coreIdea:
      'An inverse index tracks empty blocks in µs: Bit Vector (1=Free), Linked List (zero table), Grouping (batches), Counting (extents!).',
    diagramId: 'hd-free-space-bitmap',
    formula: {
      label: 'Bitmap First-Free Index & 1 TB Size',
      expression: 'Block # = (Bits/Word × ZeroWords) + First1Offset',
      note: '1 TB @ 4 KB = 2²⁸ blocks ⇒ 2²⁸ bits = 32 MB bitmap (fits easily in RAM!).',
    },
    takeaway: 'Modern ext4, NTFS & APFS store compact (Start, Count) extents — 8 bytes tracks 50 contiguous free blocks!',
  },

  // Lesson 12 — 1 sheet
  {
    id: 'vn-u06-l12-a',
    lessonId: 'os-u06-l12',
    unitNumber: 'Unit 06',
    lessonNumber: '12',
    title: 'Directory Indexing & FS Cache Performance',
    conceptTag: 'Hash Table • Unified Cache • Streaming',
    tone: 'blue',
    marker: 'purple',
    coreIdea:
      'Speed up path lookup from O(n) → O(1) with Hash Tables (or sorted HTree/B+), and stop double-caching RAM pages!',
    diagramId: 'hd-dir-hash-cache',
    panels: [
      { title: 'Free-Behind Myth!', tone: 'orange', doodle: 'alert', bullets: ['Free-Behind does NOT delete disk files — it only evicts consumed pages from RAM cache!'] },
      { title: 'Metadata Safety', tone: 'purple', doodle: 'shield', bullets: ['Write user data lazily; journal directory/inode updates so power cuts stay consistent.'] },
    ],
    takeaway: 'Unified Buffer Cache shares 1 page across read()/write() and mmap() — ending Double Caching waste!',
  },

  // Lesson 13 — 1 sheet
  {
    id: 'vn-u06-l13-a',
    lessonId: 'os-u06-l13',
    unitNumber: 'Unit 06',
    lessonNumber: '13',
    title: 'Formatting, Boot Block, Bad Blocks & RAID',
    conceptTag: 'Storage Lifecycle & Reliability',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'Low-level format writes Header+Data+ECC sectors → Partition (MBR/GPT) → High-level mkfs writes Superblock + / + Bitmap.',
    diagramId: 'hd-raid-levels',
    panels: [
      { title: 'Boot Sequence & Bad Blocks', tone: 'purple', doodle: 'disk', bullets: ['BIOS/UEFI → MBR Boot Block → GRUB → Full Kernel.', 'Sector Sparing (remap) vs Slipping (+1 shift preserves seq).'] },
      { title: 'RAID Quick Picks', tone: 'green', doodle: 'shield', bullets: ['RAID 0: speed only | RAID 1: mirror | RAID 5: distributed parity (N−1).', 'RAID 6: dual parity (2 deaths) | RAID 10: striped mirrors.'] },
    ],
    takeaway: '1M-hour MTTF across 1,000 drives still loses ~1 drive every 40 days — RAID guarantees zero data loss!',
  },
];
