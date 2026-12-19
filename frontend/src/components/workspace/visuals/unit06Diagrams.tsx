import React from 'react';
import { ComparisonVisual } from './ComparisonVisual';
import { DiskTrackChartVisual } from './DiskTrackChartVisual';
import { DiagramArrowDefs, SvgNode, SvgPill } from './svgPrimitives';
import type { DiagramEntry } from './unit01Diagrams';

export const UNIT_06_DIAGRAMS: Record<string, DiagramEntry> = {
  'io-controller-polling-irq': {
    title: 'Device Controller Registers & Polling vs. Interrupt-Driven I/O',
    subtitle: 'Port-Mapped (in/out) vs. Memory-Mapped I/O (MMIO) • Busy-Wait vs. IRQ',
    caption:
      'Polling spins at 100% CPU checking Status Register bits; Interrupt-Driven I/O frees the CPU to run other jobs until hardware raises IRQ. High-volume transfers add DMA (Lesson 02) to prevent interrupt storms.',
    accent: '#60A5FA',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 690 202" className="w-full min-w-[500px]" role="img" aria-label="Device controller 4 registers and polling vs interrupts">
        <DiagramArrowDefs prefix="u6ic" />
        {/* Top: Controller 4 regs */}
        <rect x={16} y={14} width={658} height={74} rx={12} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.3} />
        <SvgPill x={28} y={22} w={218} text="DEVICE CONTROLLER (4 REGISTERS)" color="#60A5FA" />
        <SvgNode x={28} y={46} w={150} h={34} title="Data-In Register" stroke="#22D3EE" fontSize={9.6} accentBar={false} />
        <SvgNode x={188} y={46} w={150} h={34} title="Data-Out Register" stroke="#34D399" fontSize={9.6} accentBar={false} />
        <SvgNode x={348} y={46} w={150} h={34} title="Status (Busy/Ready)" stroke="#F59E0B" fontSize={9.6} accentBar={false} />
        <SvgNode x={508} y={46} w={154} h={34} title="Control (Cmd/IRQ)" stroke="#A78BFA" fontSize={9.6} accentBar={false} />

        {/* Bottom split: Polling vs IRQ */}
        <rect x={16} y={102} width={320} height={86} rx={12} fill="#1E141B" stroke="#F87171" strokeWidth={1.2} />
        <text x={176} y={122} textAnchor="middle" fill="#FCA5A5" fontSize={11} fontWeight={700}>Polling (Programmed I/O)</text>
        <text x={176} y={144} textAnchor="middle" fill="#FECACA" fontSize={9.4} fontFamily="ui-monospace, monospace">{'while (status & BUSY) { /* spin */ }'}</text>
        <text x={176} y={168} textAnchor="middle" fill="#94A3B8" fontSize={9}>Simple • Burns 100% CPU on slow devices</text>

        <rect x={354} y={102} width={320} height={86} rx={12} fill="#0B1F1B" stroke="#34D399" strokeWidth={1.2} />
        <text x={514} y={122} textAnchor="middle" fill="#6EE7B7" fontSize={11} fontWeight={700}>Interrupt-Driven I/O (IRQ)</text>
        <text x={514} y={144} textAnchor="middle" fill="#A7F3D0" fontSize={9.4} fontFamily="ui-monospace, monospace">Start I/O → Run Other Job → IRQ wakes</text>
        <text x={514} y={168} textAnchor="middle" fill="#94A3B8" fontSize={9}>Efficient for slow I/O • 1-byte IRQ storm → DMA</text>
      </svg>
    ),
  },

  'io-hardware-dma': {
    title: 'Direct Memory Access (DMA) System Bus & Arbitration Modes',
    subtitle: 'CPU Programs MAR + Count Once → Bulk Disk↔RAM Without CPU → 1 Completion IRQ',
    caption:
      'DMAC masters the shared Address/Data/Control bus directly (Burst Mode vs Cycle Stealing vs Transparent), replacing millions of per-byte interrupts with a single completion IRQ at Count == 0.',
    accent: '#22D3EE',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 690 198" className="w-full min-w-[500px]" role="img" aria-label="DMA controller architecture on system bus">
        <DiagramArrowDefs prefix="u6dm" />
        <SvgNode x={16} y={18} w={138} h={64} title="CPU Core" sub="1. Write MAR+Count" sub2="Then FREE!" stroke="#60A5FA" fontSize={10.2} />
        <SvgNode x={178} y={18} w={162} h={64} title="DMA Controller" sub="MAR • Byte Count" sub2="2. Bus Master" stroke="#22D3EE" fill="#0B1D2C" fontSize={10.2} />
        <SvgNode x={364} y={18} w={146} h={64} title="Main RAM" sub="3. Direct Writes" sub2="Pinned pages" stroke="#34D399" fontSize={10.2} />
        <SvgNode x={534} y={18} w={140} h={64} title="Disk Controller" sub="Sector FIFO" sub2="Checksum OK" stroke="#F59E0B" fontSize={10.2} />

        {/* Vertical bus taps */}
        {[85, 259, 437, 604].map((bx) => (
          <line key={bx} x1={bx} y1={82} x2={bx} y2={112} stroke="#A78BFA" strokeWidth={2} />
        ))}
        <SvgNode x={16} y={112} w={658} h={34} title="Shared Address, Data & Control Bus  (4. Single IRQ raised ONLY when Count == 0)" stroke="#A78BFA" fill="#16142B" fontSize={10} />

        {/* Arbitration modes strip */}
        <SvgNode x={16} y={156} w={210} h={32} title="Burst Mode: whole block" stroke="#60A5FA" fontSize={9.2} accentBar={false} />
        <SvgNode x={240} y={156} w={210} h={32} title="Cycle Stealing: 1 word/turn" stroke="#22D3EE" fontSize={9.2} accentBar={false} />
        <SvgNode x={464} y={156} w={210} h={32} title="Transparent: CPU idle cycles" stroke="#34D399" fontSize={9.2} accentBar={false} />
      </svg>
    ),
  },

  'io-software-stack': {
    title: 'Four-Layer OS I/O Software Stack',
    subtitle: 'Device Independence • Uniform Naming • Kernel Buffering • Error Handling',
    caption:
      'Clean abstraction lets apps call write(fd, buf, n) identically for NVMe, SATA, USB, or pipes. Double buffering overlaps device I/O with user processing to eliminate stalls.',
    accent: '#60A5FA',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 680 218" className="w-full min-w-[480px]" role="img" aria-label="Four-layer I/O software stack">
        <SvgNode x={28} y={14} w={624} h={42} title="Layer 4: User-Space I/O Libraries & Spooling Daemons" sub="printf / fopen • User buffers • cupsd print spooler (disk queue)" stroke="#A78BFA" fontSize={10.5} />
        <SvgNode x={52} y={64} w={576} h={42} title="Layer 3: Device-Independent OS Software" sub="Uniform API • Naming • Permissions • Single / Double / Ring Buffering" stroke="#60A5FA" fontSize={10.5} />
        <SvgNode x={76} y={114} w={528} h={42} title="Layer 2: Vendor Device Drivers (nvme.ko, e1000e.ko)" sub="Translate block # → MMIO/DMA register commands • Retries" stroke="#22D3EE" fill="#0B1D2C" fontSize={10.5} />
        <SvgNode x={100} y={164} w={480} h={42} title="Layer 1: Interrupt Handlers (Top-Half Hard IRQ + Bottom-Half softirq)" sub="Acknowledge IRQ immediately • Signal driver semaphore • Exit in µs" stroke="#F59E0B" fontSize={10.2} />
      </svg>
    ),
  },

  'isr-top-bottom-half': {
    title: 'Split Interrupt Handling: Top-Half ISR vs. Bottom-Half Deferred Work',
    subtitle: 'Keeping Hard-IRQ Masked Windows Down to Microseconds',
    caption:
      'Top-Half runs immediately with interrupts masked (never sleeps!) to grab hardware status and ACK the PIC. Slower packet/file processing executes safely in Bottom-Half with interrupts re-enabled.',
    accent: '#F59E0B',
    badge: 'Timeline',
    render: () => (
      <svg viewBox="0 0 680 148" className="w-full min-w-[480px]" role="img" aria-label="Interrupt vector table, top-half ISR, and bottom-half execution">
        <DiagramArrowDefs prefix="u6is" />
        <SvgNode x={16} y={32} w={118} h={74} title="1. IRQ #n" sub="APIC / GIC" sub2="Mode 1 → 0" stroke="#F59E0B" fontSize={10} />
        <line x1={134} y1={69} x2={150} y2={69} stroke="#F59E0B" strokeWidth={1.7} markerEnd="url(#u6is-amber)" />
        <SvgNode x={152} y={32} w={122} h={74} title="2. IVT Lookup" sub="Index slot n" sub2="Mask lower IRQ" stroke="#60A5FA" fontSize={10} />
        <line x1={274} y1={69} x2={290} y2={69} stroke="#60A5FA" strokeWidth={1.7} markerEnd="url(#u6is-blue)" />
        <SvgNode x={292} y={32} w={172} h={74} title="3. Top-Half (Hard IRQ)" sub="Fast µs • ACK hardware" sub2="NO sleep() allowed!" stroke="#F87171" fontSize={10} />
        <line x1={464} y1={69} x2={480} y2={69} stroke="#34D399" strokeWidth={1.7} markerEnd="url(#u6is-emerald)" />
        <SvgNode x={482} y={32} w={182} h={74} title="4. Bottom-Half (softirq)" sub="IRQs RE-ENABLED!" sub2="TCP parse • wake thread" stroke="#34D399" fill="#0B1F1B" fontSize={10} />
        <text x={340} y={132} textAnchor="middle" fill="#94A3B8" fontSize={9.2} fontFamily="ui-monospace, monospace">NMI (Non-Maskable Interrupts) bypass masking strictly for parity/power emergencies.</text>
      </svg>
    ),
  },

  'disk-geometry': {
    title: 'Magnetic Disk Geometry & Total Access Time Breakdown',
    subtitle: 'Platter • Surface • Track • Sector • Cylinder  (LBA = 1D Logical Blocks)',
    caption:
      'Switching surfaces within the same vertical Cylinder requires zero mechanical arm motion. Seek Time (3–12 ms) dominates Transfer Time by ~100×, explaining why scheduling minimizes cylinder distance.',
    accent: '#F59E0B',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 680 186" className="w-full min-w-[480px]" role="img" aria-label="Magnetic disk concentric tracks, sectors, cylinder, and access time bar">
        {/* Platter */}
        <circle cx={116} cy={90} r={72} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.7} />
        <circle cx={116} cy={90} r={54} fill="none" stroke="#22D3EE" strokeDasharray="3 3" strokeWidth={1.1} />
        <circle cx={116} cy={90} r={36} fill="none" stroke="#60A5FA" strokeDasharray="3 3" strokeWidth={1.1} />
        {/* Sector wedge */}
        <path d="M 116 90 L 170 42 A 72 72 0 0 1 188 90 Z" fill="#F59E0B2C" stroke="#F59E0B" strokeWidth={1.2} />
        <circle cx={116} cy={90} r={14} fill="#1E293B" stroke="#94A3B8" strokeWidth={1.4} />
        <text x={156} y={76} fill="#FCD34D" fontSize={8.2} fontWeight={700}>Sector</text>
        <text x={116} y={176} textAnchor="middle" fill="#94A3B8" fontSize={8.8}>Concentric Tracks (Cylinder = vertical stack)</text>

        {/* Access time breakdown */}
        <rect x={228} y={18} width={436} height={152} rx={12} fill="#0F172A" stroke="#F59E0B55" strokeWidth={1.2} />
        <text x={446} y={39} textAnchor="middle" fill="#FCD34D" fontSize={11.5} fontWeight={700}>Total Disk Access Time = Seek + Rotation + Transfer</text>
        {/* Proportional bar */}
        <rect x={248} y={54} width={236} height={32} rx={5} fill="#F8717130" stroke="#F87171" />
        <text x={366} y={74} textAnchor="middle" fill="#FECACA" fontSize={9.6} fontWeight={700}>Seek: 3–12 ms (~65%)</text>
        <rect x={488} y={54} width={128} height={32} rx={5} fill="#F59E0B28" stroke="#F59E0B" />
        <text x={552} y={74} textAnchor="middle" fill="#FDE68A" fontSize={9.2} fontWeight={700}>Rot: ~4.17 ms</text>
        <rect x={620} y={54} width={26} height={32} rx={4} fill="#34D39938" stroke="#34D399" />
        <text x={633} y={74} textAnchor="middle" fill="#6EE7B7" fontSize={7.8} fontWeight={700}>TX</text>

        <SvgNode x={248} y={102} w={194} h={52} title="7200 RPM Avg Latency" sub="½ × (60 / 7200) = 4.17 ms" stroke="#F59E0B" fontSize={9.4} />
        <SvgNode x={454} y={102} w={192} h={52} title="Transfer Time" sub="≈ 0.01–0.05 ms (negligible)" stroke="#34D399" fontSize={9.4} />
      </svg>
    ),
  },

  'disk-track-u06-l06': {
    title: 'Benchmark Seek Paths: FCFS (640) vs. SSTF (236 Cylinders)',
    subtitle: 'Cylinders 0–199 • Queue: 98, 183, 37, 122, 14, 124, 65, 67 • Start = 53',
    caption:
      'SSTF cuts total head movement by 63% (236 vs. 640 cylinders) by picking the closest pending cylinder at each step — yet risks starving faraway outlier tracks (14 or 183) under continuous middle traffic.',
    accent: '#22D3EE',
    badge: 'Disk Track',
    render: () => (
      <div className="space-y-4">
        <DiskTrackChartVisual
          title="FCFS — Arrival Order (Zero Starvation, High Thrashing)"
          accent="#F87171"
          totalMovement={640}
          formula="45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = 640 cylinders"
          points={[
            { cylinder: 53 }, { cylinder: 98 }, { cylinder: 183 },
            { cylinder: 37 }, { cylinder: 122 }, { cylinder: 14 },
            { cylinder: 124 }, { cylinder: 65 }, { cylinder: 67 },
          ]}
        />
        <DiskTrackChartVisual
          title="SSTF — Shortest Seek Time First (63% Less Seek!)"
          accent="#34D399"
          totalMovement={236}
          formula="12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = 236 cylinders"
          points={[
            { cylinder: 53 }, { cylinder: 65 }, { cylinder: 67 },
            { cylinder: 37 }, { cylinder: 14 }, { cylinder: 98 },
            { cylinder: 122 }, { cylinder: 124 }, { cylinder: 183 },
          ]}
        />
      </div>
    ),
  },

  'disk-track-u06-l07': {
    title: 'Elevator Sweeps: SCAN Down (236) vs. C-SCAN Up (382 Cylinders)',
    subtitle: 'Cylinders 0–199 • Queue: 98, 183, 37, 122, 14, 124, 65, 67 • Start = 53',
    caption:
      'SCAN touches boundary 0 before reversing upward. C-SCAN sweeps upward to 199, jumps silently back to 0 (amber dashed flyback = 199), and resumes — giving uniform wait time across all tracks.',
    accent: '#A78BFA',
    badge: 'Disk Track',
    render: () => (
      <div className="space-y-4">
        <DiskTrackChartVisual
          title="SCAN (Initially Moving Down Toward 0)"
          accent="#60A5FA"
          totalMovement={236}
          formula="(53 − 0) + (183 − 0) = 53 + 183 = 236 cylinders"
          points={[
            { cylinder: 53 }, { cylinder: 37 }, { cylinder: 14 },
            { cylinder: 0, label: '0 (Edge)' },
            { cylinder: 65 }, { cylinder: 67 }, { cylinder: 98 },
            { cylinder: 122 }, { cylinder: 124 }, { cylinder: 183 },
          ]}
        />
        <DiskTrackChartVisual
          title="C-SCAN (Moving Up Toward 199, Flyback 199 → 0)"
          accent="#A78BFA"
          totalMovement={382}
          formula="(199 − 53) + (199 − 0) + (37 − 0) = 146 + 199 + 37 = 382 (183 seek-only)"
          points={[
            { cylinder: 53 }, { cylinder: 65 }, { cylinder: 67 },
            { cylinder: 98 }, { cylinder: 122 }, { cylinder: 124 },
            { cylinder: 183 }, { cylinder: 199, label: '199 (Edge)' },
            { cylinder: 0, jump: true, label: '0 (Flyback)' },
            { cylinder: 14 }, { cylinder: 37 },
          ]}
        />
      </div>
    ),
  },

  'file-access-open-table': {
    title: 'Two-Level Open-File Table & File Access Methods',
    subtitle: 'Per-Process Offset/FD vs. System-Wide Inode/Open Count',
    caption:
      'open() caches metadata once inside kernel tables so subsequent read()/write()/lseek() calls avoid walking directories again. Direct and Indexed access jump straight to block N in O(1).',
    accent: '#34D399',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 680 184" className="w-full min-w-[480px]" role="img" aria-label="Per-process and system-wide open-file tables and access methods">
        <DiagramArrowDefs prefix="u6fo" />
        <SvgNode x={16} y={18} w={196} h={74} title="Per-Process FD Table" sub="fd=3 → Offset & R/W Mode" sub2="Private per process" stroke="#60A5FA" fontSize={10} />
        <SvgNode x={244} y={18} w={200} h={74} title="System-Wide Open Table" sub="open_count = 2 • inode #" sub2="Shared across forks" stroke="#A78BFA" fontSize={10} />
        <SvgNode x={476} y={18} w={188} h={74} title="Disk Inode & Blocks" sub="Attrs • Perms • Pointers" sub2="UNIX Magic: 0x7F ELF" stroke="#34D399" fontSize={10} />
        <line x1={212} y1={55} x2={242} y2={55} stroke="#60A5FA" strokeWidth={1.7} markerEnd="url(#u6fo-blue)" />
        <line x1={444} y1={55} x2={474} y2={55} stroke="#A78BFA" strokeWidth={1.7} markerEnd="url(#u6fo-violet)" />

        <SvgNode x={16} y={110} w={206} h={58} title="1. Sequential Access" sub="read next • rewind()" sub2="Logs, streams, tapes" stroke="#94A3B8" fontSize={10} />
        <SvgNode x={237} y={110} w={206} h={58} title="2. Direct (Random) O(1)" sub="read(block = N)" sub2="Databases & swap files" stroke="#22D3EE" fontSize={10} />
        <SvgNode x={458} y={110} w={206} h={58} title="3. Indexed Access (ISAM)" sub="Key → Index → Block" sub2="Multi-GB catalogs" stroke="#34D399" fontSize={10} />
      </svg>
    ),
  },

  'directory-structures-5': {
    title: 'Five Logical Directory Structures & Link Semantics',
    subtitle: 'Single-Level → Two-Level → Tree → Acyclic Graph → General Graph',
    caption:
      'Hard links share the exact same inode (using reference count); Symbolic links get their own inode storing a path string (can dangle if target moves). General graphs risk cycles without GC.',
    accent: '#A78BFA',
    badge: 'Comparison',
    render: () => (
      <ComparisonVisual
        items={[
          {
            title: '1–2. Single & Two-Level',
            tag: 'Flat',
            accent: '#94A3B8',
            points: [
              'Single: 1 global namespace (collisions!)',
              'Two-Level: MFD → per-user UFD',
              'No user subfolders supported',
            ],
            footer: 'Simple • Historical OS',
          },
          {
            title: '3. Tree-Structured',
            tag: 'Standard',
            accent: '#60A5FA',
            points: [
              'Rooted hierarchy (/usr/bin/gcc)',
              'Absolute & relative paths (./src)',
              'Zero subtree sharing in strict tree',
            ],
            footer: 'Fast lookup • Clean isolation',
          },
          {
            title: '4. Acyclic-Graph',
            tag: 'Links',
            accent: '#34D399',
            points: [
              'Shared files/dirs without cycles',
              'Hard Link: same inode + ref_count',
              'Symlink: path string (can dangle)',
            ],
            footer: 'Modern Linux / macOS / NTFS',
          },
          {
            title: '5. General Graph',
            tag: 'Cycles',
            accent: '#F87171',
            points: [
              'Arbitrary cyclic edges allowed',
              'Infinite traversal recursion risk',
              'Self-ref islands need full GC',
            ],
            footer: 'Rare • Costly cycle detection',
          },
        ]}
      />
    ),
  },

  'file-allocation-methods': {
    title: 'File Allocation & UNIX Combined Multi-Level i-node Scheme',
    subtitle: 'Contiguous vs. Linked/FAT vs. Indexed (12 Direct + 1/2/3× Indirect)',
    caption:
      'With 4 KB blocks and 4 B pointers (1024 entries/block), one UNIX i-node addresses tiny files in 1 disk read via Direct pointers AND scales smoothly up to ~4 TB via Triple-Indirect blocks.',
    accent: '#34D399',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 690 218" className="w-full min-w-[500px]" role="img" aria-label="Contiguous, Linked/FAT, and UNIX combined inode allocation">
        <DiagramArrowDefs prefix="u6fa" />
        {/* Top row: 3 methods */}
        <SvgNode x={16} y={14} w={204} h={62} title="Contiguous" sub="(Start, Length) • O(1) seek" sub2="Ext Frag • Hard growth" stroke="#F59E0B" fontSize={10.5} />
        <SvgNode x={243} y={14} w={204} h={62} title="Linked / FAT" sub="Block → Next (RAM FAT)" sub2="Zero Ext Frag • Chain ptrs" stroke="#60A5FA" fontSize={10.5} />
        <SvgNode x={470} y={14} w={204} h={62} title="Indexed (i-node)" sub="Index block lists all ptrs" sub2="Zero Frag • O(1) random!" stroke="#34D399" fill="#0B1F1B" fontSize={10.5} />

        {/* Bottom: UNIX i-node visual */}
        <rect x={16} y={92} width={658} height={114} rx={12} fill="#0F172A" stroke="#34D39966" strokeWidth={1.3} />
        <text x={345} y={112} textAnchor="middle" fill="#6EE7B7" fontSize={11} fontWeight={700}>UNIX / Linux ext Combined i-node (15 Block Pointers • ~4 TB Max @ 4 KB)</text>
        <SvgNode x={32} y={124} w={132} h={64} title="12 Direct Ptrs" sub="→ 12 Data Blocks" sub2="48 KB (1 read!)" stroke="#34D399" fontSize={9.8} />
        <SvgNode x={190} y={124} w={140} h={64} title="1 Single-Indirect" sub="→ 1024 Ptrs → Data" sub2="4 MB" stroke="#60A5FA" fontSize={9.8} />
        <SvgNode x={356} y={124} w={146} h={64} title="1 Double-Indirect" sub="→ 1024² Data Blocks" sub2="4 GB" stroke="#A78BFA" fontSize={9.8} />
        <SvgNode x={528} y={124} w={132} h={64} title="1 Triple-Indirect" sub="→ 1024³ Blocks" sub2="4 TB Scale!" stroke="#F472B6" fontSize={9.8} />
        <line x1={164} y1={156} x2={188} y2={156} stroke="#34D399" strokeWidth={1.4} markerEnd="url(#u6fa-emerald)" />
        <line x1={330} y1={156} x2={354} y2={156} stroke="#60A5FA" strokeWidth={1.4} markerEnd="url(#u6fa-blue)" />
        <line x1={502} y1={156} x2={526} y2={156} stroke="#A78BFA" strokeWidth={1.4} markerEnd="url(#u6fa-violet)" />
      </svg>
    ),
  },

  'free-space-directory': {
    title: 'Free-Space Management: Bitmap, Linked, Grouping & Counting',
    subtitle: 'Example: Blocks 2–5 & 8–11 Free → Bit Vector 00111100 11110000 (1 = Free)',
    caption:
      'Bit Vector enables fast contiguous-run lookup via CPU CTZ/BSF instructions (32 MB covers 1 TB @ 4 KB). Grouping batches n−1 free addresses per read; Counting stores compact (Start, Count) extents.',
    accent: '#22D3EE',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 690 198" className="w-full min-w-[500px]" role="img" aria-label="Bitmap free-space vector and grouping/counting comparison">
        {/* 16-bit Bitmap example */}
        <rect x={16} y={14} width={658} height={74} rx={12} fill="#0F172A" stroke="#22D3EE66" />
        <text x={32} y={33} fill="#67E8F9" fontSize={10.2} fontWeight={700}>1. Bit Vector (1 = Free, 0 = Used) — Block # = (Bits/Word × ZeroWords) + First1Offset</text>
        {[0,0,1,1,1,1,0,0,1,1,1,1,0,0,0,0].map((bit, i) => (
          <g key={i}>
            <rect x={28 + i * 39.5} y={42} width={35} height={26} rx={4}
              fill={bit === 1 ? '#34D39926' : '#1E293B'} stroke={bit === 1 ? '#34D399' : '#334155'} strokeWidth={1} />
            <text x={45.5 + i * 39.5} y={59} textAnchor="middle" fill={bit === 1 ? '#6EE7B7' : '#64748B'} fontSize={11} fontWeight={700} fontFamily="ui-monospace, monospace">{bit}</text>
            <text x={45.5 + i * 39.5} y={80} textAnchor="middle" fill="#64748B" fontSize={7.8} fontFamily="ui-monospace, monospace">{i}</text>
          </g>
        ))}

        {/* Bottom 3 */}
        <SvgNode x={16} y={102} w={208} h={80} title="2. Linked Free List" sub="Superblock → #2 → #3 → #4" sub2="Zero table RAM • Slow I/O!" stroke="#F59E0B" fontSize={10.2} />
        <SvgNode x={241} y={102} w={208} h={80} title="3. Grouping" sub="1st block holds n−1 free ptrs" sub2="+ ptr to next index block" stroke="#60A5FA" fontSize={10.2} />
        <SvgNode x={466} y={102} w={208} h={80} title="4. Counting (Extents)" sub="Pair: (Start=150, Count=50)" sub2="8 B tracks 50 blocks (ext4)" stroke="#34D399" fill="#0B1F1B" fontSize={10.2} />
      </svg>
    ),
  },

  'dir-hash-cache-perf': {
    title: 'Directory Lookup Speed & File-System Cache Optimizations',
    subtitle: 'Linear List O(n) vs. Hash Table O(1) • Unified Buffer Cache • Read-Ahead / Free-Behind',
    caption:
      'Merging Buffer Cache + Page Cache eliminates Double Caching. Read-Ahead prefetches sequential blocks k+2..k+4 asynchronously, while Free-Behind drops already-read stream pages from RAM.',
    accent: '#818CF8',
    badge: 'Architecture',
    render: () => (
      <ComparisonVisual
        items={[
          {
            title: 'Linear List vs. Hash Table',
            tag: 'O(n) vs O(1)',
            accent: '#60A5FA',
            points: [
              'Linear List: simple, scans all entries',
              'Hash Table: O(1) exact filename lookup',
              'Chaining fixes collisions; HTree sorts',
            ],
            footer: 'ext4 HTree • NTFS B+ Tree',
          },
          {
            title: 'Unified Buffer Cache',
            tag: 'No Double RAM',
            accent: '#A78BFA',
            points: [
              'Merges FS Buffer Cache + VM Page Cache',
              'read()/write() & mmap() share 1 page',
              'Doubles effective DRAM cache hit rate',
            ],
            footer: 'Linux • FreeBSD • macOS',
          },
          {
            title: 'Read-Ahead & Free-Behind',
            tag: 'Streaming',
            accent: '#34D399',
            points: [
              'Read-Ahead: prefetches k+2, k+3, k+4',
              'Free-Behind: evicts consumed k in RAM',
              'Prevents sequential scans flushing cache',
            ],
            footer: 'Backup / Video playback boost',
          },
        ]}
      />
    ),
  },

  'raid-formatting-boot': {
    title: 'Disk Formatting Lifecycle, Bad Blocks & RAID 0 / 1 / 5',
    subtitle: 'Low-Level (Header+Data+ECC) → Partition (MBR/GPT) → mkfs → RAID Redundancy',
    caption:
      'Controllers hide defective sectors via Sector Sparing or Sector Slipping. Across large drive arrays, RAID 1 mirrors 100% copies and RAID 5 distributes parity across disks to survive any single drive failure.',
    accent: '#F59E0B',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 690 212" className="w-full min-w-[500px]" role="img" aria-label="Disk formatting lifecycle and RAID 0, 1, 5 layouts">
        <DiagramArrowDefs prefix="u6rf" />
        {/* Top formatting chain */}
        <SvgNode x={16} y={14} w={152} h={52} title="1. Low-Level Format" sub="Header|Data|ECC" stroke="#F59E0B" fontSize={9.6} />
        <line x1={168} y1={40} x2={182} y2={40} stroke="#60A5FA" strokeWidth={1.6} markerEnd="url(#u6rf-blue)" />
        <SvgNode x={184} y={14} w={144} h={52} title="2. Partition" sub="MBR / GPT Table" stroke="#60A5FA" fontSize={9.6} />
        <line x1={328} y1={40} x2={342} y2={40} stroke="#60A5FA" strokeWidth={1.6} markerEnd="url(#u6rf-blue)" />
        <SvgNode x={344} y={14} w={154} h={52} title="3. High-Level (mkfs)" sub="Superblock • / • Map" stroke="#A78BFA" fontSize={9.6} />
        <line x1={498} y1={40} x2={512} y2={40} stroke="#34D399" strokeWidth={1.6} markerEnd="url(#u6rf-emerald)" />
        <SvgNode x={514} y={14} w={160} h={52} title="4. Boot + Bad Blocks" sub="BIOS→MBR • Spare/Slip" stroke="#34D399" fontSize={9.6} />

        {/* RAID 0 / 1 / 5 visual */}
        {[
          { x: 16, title: 'RAID 0 (Striping)', tag: '0 Fault Tol.', c: '#F87171', d0: ['A1','A3'], d1: ['A2','A4'] },
          { x: 244, title: 'RAID 1 (Mirroring)', tag: '1 Drive Safe', c: '#60A5FA', d0: ['A1','A2'], d1: ['A1','A2'] },
          { x: 472, title: 'RAID 5 (Dist. Parity)', tag: 'N−1 Cap ✓', c: '#34D399', d0: ['A1','P2'], d1: ['A2','B1'], d2: ['P1','B2'] },
        ].map((r) => (
          <g key={r.title}>
            <rect x={r.x} y={82} width={202} height={116} rx={11} fill="#0F172A" stroke={r.c} strokeWidth={1.3} />
            <text x={r.x + 101} y={102} textAnchor="middle" fill={r.c} fontSize={10.5} fontWeight={700}>{r.title}</text>
            <text x={r.x + 101} y={116} textAnchor="middle" fill="#94A3B8" fontSize={8.5} fontFamily="ui-monospace, monospace">{r.tag}</text>
            {(r.d2 ? [r.d0, r.d1, r.d2] : [r.d0, r.d1]).map((disk, dIdx) => {
              const colW = r.d2 ? 54 : 80;
              const startX = r.x + (r.d2 ? 12 : 16);
              const gap = r.d2 ? 8 : 10;
              return (
                <g key={dIdx}>
                  {disk.map((blk, bIdx) => {
                    const isP = blk.startsWith('P');
                    return (
                      <g key={bIdx}>
                        <rect x={startX + dIdx * (colW + gap)} y={128 + bIdx * 28} width={colW} height={22} rx={4}
                          fill={isP ? '#F59E0B28' : `${r.c}22`} stroke={isP ? '#F59E0B' : r.c} />
                        <text x={startX + dIdx * (colW + gap) + colW / 2} y={142.5 + bIdx * 28} textAnchor="middle" fill="#F1F5F9" fontSize={9.4} fontWeight={700} fontFamily="ui-monospace, monospace">{blk}</text>
                      </g>
                    );
                  })}
                  <text x={startX + dIdx * (colW + gap) + colW / 2} y={190} textAnchor="middle" fill="#64748B" fontSize={8}>D{dIdx}</text>
                </g>
              );
            })}
          </g>
        ))}
      </svg>
    ),
  },

  'disk-scheduling-arms': {
    title: 'Overview: Disk Scheduling Head-Movement Policies',
    subtitle: 'Balancing Seek Efficiency, Starvation Freedom & Uniform Wait Time',
    caption:
      'FCFS is fair yet swings wildly; SSTF slashes seeks yet risks starvation; SCAN/C-SCAN sweep deterministically; LOOK/C-LOOK avoid wasting arm travel to unused boundary cylinders 0/199.',
    accent: '#60A5FA',
    badge: 'Comparison',
    render: () => (
      <ComparisonVisual
        items={[
          {
            title: 'FCFS & SSTF',
            tag: 'Baseline',
            accent: '#60A5FA',
            points: [
              'FCFS: strict FIFO • 640 cyl • fair',
              'SSTF: nearest track • 236 cyl',
              'SSTF risks starving far edges',
            ],
            footer: 'Greedy local seek minimization',
          },
          {
            title: 'SCAN & C-SCAN',
            tag: 'Elevator',
            accent: '#A78BFA',
            points: [
              'Sweeps to boundary 0 or 199',
              'SCAN: reverses • 236 down / 331 up',
              'C-SCAN: circular jump • uniform wait',
            ],
            footer: 'Bounded wait • Zero starvation',
          },
          {
            title: 'LOOK & C-LOOK',
            tag: 'Optimized',
            accent: '#34D399',
            points: [
              'Same direction sweep as SCAN/C-SCAN',
              'Turns at outermost request (14 / 183)',
              'Skips wasted empty 0 / 199 travel',
            ],
            footer: '299 / 322 cyl on benchmark',
          },
        ]}
      />
    ),
  },
};
