import React from 'react';
import { MemoryMapVisual } from './MemoryMapVisual';
import { PageFrameMatrixVisual, type PageFrameStep } from './PageFrameMatrixVisual';
import { DiagramArrowDefs, SvgNode, SvgPill } from './svgPrimitives';
import type { DiagramEntry } from './unit01Diagrams';

function computeFifo(refs: number[], frameCount: number): { steps: PageFrameStep[]; faults: number; hits: number } {
  const frames: Array<number | null> = Array(frameCount).fill(null);
  const queue: number[] = [];
  const steps: PageFrameStep[] = [];
  let faults = 0;
  let hits = 0;

  for (const r of refs) {
    if (frames.includes(r)) {
      hits++;
      steps.push({ ref: r, frames: [...frames], hit: true });
    } else {
      faults++;
      let idx = frames.indexOf(null);
      if (idx === -1) {
        const victim = queue.shift() as number;
        idx = frames.indexOf(victim);
      }
      frames[idx] = r;
      queue.push(r);
      steps.push({ ref: r, frames: [...frames], hit: false, replacedIdx: idx });
    }
  }
  return { steps, faults, hits };
}

function computeOptimal(refs: number[], frameCount: number): { steps: PageFrameStep[]; faults: number; hits: number } {
  const frames: Array<number | null> = Array(frameCount).fill(null);
  const steps: PageFrameStep[] = [];
  let faults = 0;
  let hits = 0;

  for (let i = 0; i < refs.length; i++) {
    const r = refs[i];
    if (frames.includes(r)) {
      hits++;
      steps.push({ ref: r, frames: [...frames], hit: true });
    } else {
      faults++;
      let idx = frames.indexOf(null);
      if (idx === -1) {
        let farthest = -1;
        let pick = 0;
        for (let f = 0; f < frameCount; f++) {
          const nextUse = refs.slice(i + 1).indexOf(frames[f] as number);
          const dist = nextUse === -1 ? Infinity : nextUse;
          if (dist > farthest) {
            farthest = dist;
            pick = f;
          }
        }
        idx = pick;
      }
      frames[idx] = r;
      steps.push({ ref: r, frames: [...frames], hit: false, replacedIdx: idx });
    }
  }
  return { steps, faults, hits };
}

function computeLru(refs: number[], frameCount: number): { steps: PageFrameStep[]; faults: number; hits: number } {
  const frames: Array<number | null> = Array(frameCount).fill(null);
  const lastSeen = new Map<number, number>();
  const steps: PageFrameStep[] = [];
  let faults = 0;
  let hits = 0;

  for (let i = 0; i < refs.length; i++) {
    const r = refs[i];
    if (frames.includes(r)) {
      hits++;
      lastSeen.set(r, i);
      steps.push({ ref: r, frames: [...frames], hit: true });
    } else {
      faults++;
      let idx = frames.indexOf(null);
      if (idx === -1) {
        let oldest = Infinity;
        let pick = 0;
        for (let f = 0; f < frameCount; f++) {
          const ts = lastSeen.get(frames[f] as number) ?? -1;
          if (ts < oldest) {
            oldest = ts;
            pick = f;
          }
        }
        idx = pick;
      }
      frames[idx] = r;
      lastSeen.set(r, i);
      steps.push({ ref: r, frames: [...frames], hit: false, replacedIdx: idx });
    }
  }
  return { steps, faults, hits };
}

const REF_20 = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1];
const REF_BELADY = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];

const FIFO_20 = computeFifo(REF_20, 3);
const OPT_20 = computeOptimal(REF_20, 3);
const LRU_20 = computeLru(REF_20, 3);
const BELADY_3 = computeFifo(REF_BELADY, 3);
const BELADY_4 = computeFifo(REF_BELADY, 4);

export const UNIT_05_DIAGRAMS: Record<string, DiagramEntry> = {
  'logical-physical-map': {
    title: 'Runtime Dynamic Relocation via MMU (Base + Limit Registers)',
    subtitle: 'Worked Example: Logical 346 < Limit 4000 → Physical 14346',
    caption:
      'CPU emits Logical Address L. Hardware MMU verifies L < Limit (else traps!) before adding Relocation Base (14000) to drive the Physical DRAM bus — zero software check cost.',
    accent: '#60A5FA',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 690 198" className="w-full min-w-[500px]" role="img" aria-label="MMU dynamic relocation with Base and Limit registers">
        <DiagramArrowDefs prefix="u5lp" />
        {/* Binding stages ribbon */}
        <SvgPill x={18} y={10} w={204} text="Compile-Time: Logical == Physical" color="#94A3B8" />
        <SvgPill x={236} y={10} w={196} text="Load-Time: Logical == Physical" color="#A78BFA" />
        <SvgPill x={446} y={10} w={226} text="Exec-Time: Logical ≠ Physical (MMU)" color="#34D399" />

        {/* MMU translation flow */}
        <rect x={16} y={42} width={658} height={142} rx={12} fill="#0F172A" stroke="#60A5FA" strokeOpacity={0.45} />
        <SvgNode x={30} y={84} w={118} h={52} title="CPU Core" sub="Logical L = 346" stroke="#60A5FA" fontSize={10.5} />
        <SvgNode x={186} y={76} w={146} h={68} title="Limit Check" sub="346 < 4000 ?" sub2="Hardware Comparator" stroke="#F59E0B" fontSize={10.5} />
        <SvgNode x={378} y={84} w={132} h={52} title="MMU Adder" sub="+ Base (14000)" stroke="#22D3EE" fill="#0B1D2C" fontSize={10.5} />
        <SvgNode x={548} y={84} w={112} h={52} title="Main RAM" sub="Addr 14346" stroke="#34D399" fontSize={10.5} />

        <line x1={148} y1={110} x2={184} y2={110} stroke="#60A5FA" strokeWidth={1.8} markerEnd="url(#u5lp-blue)" />
        <line x1={332} y1={110} x2={376} y2={110} stroke="#34D399" strokeWidth={1.8} markerEnd="url(#u5lp-emerald)" />
        <text x={354} y={102} textAnchor="middle" fill="#6EE7B7" fontSize={8.5} fontWeight={700}>Yes</text>
        <line x1={510} y1={110} x2={546} y2={110} stroke="#22D3EE" strokeWidth={1.8} markerEnd="url(#u5lp-cyan)" />

        <line x1={259} y1={144} x2={259} y2={162} stroke="#F87171" strokeWidth={1.6} />
        <rect x={164} y={156} width={190} height={22} rx={5} fill="#2A1219" stroke="#F87171" />
        <text x={259} y={170.5} textAnchor="middle" fill="#FCA5A5" fontSize={9} fontWeight={700} fontFamily="ui-monospace, monospace">No → Trap (Seg Fault!)</text>
      </svg>
    ),
  },

  'memory-fit-u05-l02': {
    title: 'Worked Hole Allocation: First-Fit vs. Best-Fit vs. Worst-Fit',
    subtitle: 'Free Holes [100, 500, 200, 300, 600 KB] • Requests: P1=212, P2=417, P3=112, P4=426',
    caption:
      'Best-Fit fits all four requests in this sequence (leaving 174 KB in the 600 KB hole). First-Fit and Worst-Fit both stall on P4 (426 KB) because no single remaining hole reaches 426 KB!',
    accent: '#22D3EE',
    badge: 'Memory Map',
    render: () => (
      <MemoryMapVisual
        columns={[
          {
            title: 'First-Fit',
            subtitle: 'Fastest scan (stops at 1st fit)',
            badge: 'P4 WAITS',
            accent: '#F59E0B',
            slots: [
              { label: 'Hole 100', size: 100, sublabel: 'Unused', kind: 'free' },
              { label: 'P1 (212) + P3 (112)', size: 500, used: 324, sublabel: '324 used • 176 free', kind: 'proc' },
              { label: 'Hole 200', size: 200, sublabel: 'Unused', kind: 'free' },
              { label: 'Hole 300', size: 300, sublabel: 'Too small for P4 (426)', kind: 'unfit' },
              { label: 'P2 (417)', size: 600, used: 417, sublabel: '183 free left', kind: 'proc' },
            ],
          },
          {
            title: 'Best-Fit',
            subtitle: 'Smallest hole ≥ request',
            badge: 'ALL 4 FIT ✓',
            accent: '#34D399',
            slots: [
              { label: 'Hole 100', size: 100, sublabel: 'Unused', kind: 'free' },
              { label: 'P2 (417)', size: 500, used: 417, sublabel: '83 KB sliver left', kind: 'proc' },
              { label: 'P3 (112)', size: 200, used: 112, sublabel: '88 KB sliver left', kind: 'proc' },
              { label: 'P1 (212)', size: 300, used: 212, sublabel: '88 KB sliver left', kind: 'proc' },
              { label: 'P4 (426)', size: 600, used: 426, sublabel: '174 KB free ✓', kind: 'proc' },
            ],
          },
          {
            title: 'Worst-Fit',
            subtitle: 'Largest available hole first',
            badge: 'P4 WAITS',
            accent: '#F87171',
            slots: [
              { label: 'Hole 100', size: 100, sublabel: 'Unused', kind: 'free' },
              { label: 'P2 (417)', size: 500, used: 417, sublabel: '83 KB left', kind: 'proc' },
              { label: 'Hole 200', size: 200, sublabel: 'Unused', kind: 'free' },
              { label: 'Hole 300', size: 300, sublabel: 'Too small for P4 (426)', kind: 'unfit' },
              { label: 'P1 (212) + P3 (112)', size: 600, used: 324, sublabel: '276 KB left', kind: 'proc' },
            ],
          },
        ]}
      />
    ),
  },

  'memory-partitioning': {
    title: 'Fixed Partitioning (MFT) vs. Variable Partitioning (MVT)',
    subtitle: 'Internal Waste Inside Fixed Slots vs. Scattered External Holes',
    caption:
      'MFT wastes slack inside oversized fixed partitions (Internal Fragmentation) and caps job count at N. MVT allocates exact process sizes but scatters free gaps over time (External Fragmentation).',
    accent: '#A78BFA',
    badge: 'Memory Map',
    render: () => (
      <MemoryMapVisual
        columns={[
          {
            title: 'Fixed Partitions (MFT)',
            subtitle: 'Static boot-time boundaries • Cap = N jobs',
            badge: 'Internal Waste',
            accent: '#F59E0B',
            slots: [
              { label: 'OS Kernel', size: 200, kind: 'os' },
              { label: 'Slot 1 — P1 (120 KB)', size: 300, used: 120, sublabel: '180 KB trapped inside!', kind: 'waste' },
              { label: 'Slot 2 — P2 (260 KB)', size: 300, used: 260, sublabel: '40 KB trapped inside!', kind: 'waste' },
              { label: 'Slot 3 — Empty', size: 300, sublabel: 'Max job size = 300 KB', kind: 'free' },
            ],
          },
          {
            title: 'Variable Partitions (MVT)',
            subtitle: 'Dynamic exact carving • Flexible count',
            badge: 'External Holes',
            accent: '#60A5FA',
            slots: [
              { label: 'OS Kernel', size: 200, kind: 'os' },
              { label: 'P1 (exact 120 KB)', size: 120, sublabel: '0 internal waste', kind: 'proc' },
              { label: 'Free Hole (20 MB)', size: 180, sublabel: 'Disconnected gap', kind: 'free' },
              { label: 'P2 (exact 260 KB)', size: 260, sublabel: '0 internal waste', kind: 'proc' },
              { label: 'Free Hole (25 MB)', size: 180, sublabel: '45 MB total, non-contiguous', kind: 'unfit' },
            ],
          },
        ]}
      />
    ),
  },

  'fragmentation-compaction': {
    title: 'External Fragmentation Resolved by Memory Compaction',
    subtitle: 'Knuth 50% Rule: ~1/3 of RAM Lost to Scattered Holes in First-Fit',
    caption:
      'Compaction merges scattered holes into one contiguous block — but requires Execution-Time MMU relocation and incurs heavy RAM copying overhead. Paging eliminates external fragmentation permanently.',
    accent: '#F59E0B',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 690 162" className="w-full min-w-[480px]" role="img" aria-label="Memory compaction merging scattered free holes">
        <DiagramArrowDefs prefix="u5fc" />
        <text x={20} y={24} fill="#FCA5A5" fontSize={10.5} fontWeight={700}>Before Compaction  (60 MB Free Scattered → 40 MB Job FAILS!)</text>
        <SvgNode x={20} y={32} w={92} h={42} title="OS" stroke="#818CF8" accentBar={false} fontSize={10} />
        <SvgNode x={118} y={32} w={98} h={42} title="P1" stroke="#60A5FA" fontSize={10} />
        <SvgNode x={222} y={32} w={84} h={42} title="Free 20M" stroke="#F87171" fill="#18121B" dashed fontSize={9.2} />
        <SvgNode x={312} y={32} w={106} h={42} title="P2" stroke="#60A5FA" fontSize={10} />
        <SvgNode x={424} y={32} w={74} h={42} title="Free 15M" stroke="#F87171" fill="#18121B" dashed fontSize={9.2} />
        <SvgNode x={504} y={32} w={68} h={42} title="P3" stroke="#60A5FA" fontSize={10} />
        <SvgNode x={578} y={32} w={92} h={42} title="Free 25M" stroke="#F87171" fill="#18121B" dashed fontSize={9.2} />

        <line x1={345} y1={78} x2={345} y2={98} stroke="#34D399" strokeWidth={2} markerEnd="url(#u5fc-emerald)" />
        <text x={356} y={92} fill="#6EE7B7" fontSize={8.8} fontFamily="ui-monospace, monospace">Shift live processes (requires Exec-Time binding)</text>

        <text x={20} y={108} fill="#6EE7B7" fontSize={10.5} fontWeight={700}>After Compaction  (Single Contiguous 60 MB Free → 40 MB Job FITS ✓)</text>
        <SvgNode x={20} y={116} w={92} h={38} title="OS" stroke="#818CF8" accentBar={false} fontSize={10} />
        <SvgNode x={118} y={116} w={98} h={38} title="P1" stroke="#60A5FA" fontSize={10} />
        <SvgNode x={222} y={116} w={106} h={38} title="P2" stroke="#60A5FA" fontSize={10} />
        <SvgNode x={334} y={116} w={68} h={38} title="P3" stroke="#60A5FA" fontSize={10} />
        <SvgNode x={408} y={116} w={262} h={38} title="Contiguous Free Block — 60 MB ✓" stroke="#34D399" fill="#0B1F1B" fontSize={10.2} />
      </svg>
    ),
  },

  'paging-translation': {
    title: 'Solved Paging Address Translation (L = 9000 → Physical = 25384)',
    subtitle: '16-Bit Address Space • 4 KB Pages (2¹² = 4096 B) • Page 2 → Frame 6',
    caption:
      'Logical address 9000 splits into Page p = ⌊9000/4096⌋ = 2 (top 4 bits) and Offset d = 9000 mod 4096 = 808 (low 12 bits). Offset d bypasses the Page Table untouched and joins Frame 6: 6×4096 + 808 = 25384.',
    accent: '#60A5FA',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 690 198" className="w-full min-w-[500px]" role="img" aria-label="Paging translation example mapping logical 9000 to physical 25384">
        <DiagramArrowDefs prefix="u5pg" />
        {/* Logical split */}
        <text x={96} y={24} textAnchor="middle" fill="#93C5FD" fontSize={10.2} fontWeight={700}>Logical Address (9000)</text>
        <SvgNode x={18} y={32} w={76} h={52} title="p = 2" sub="4 bits" stroke="#60A5FA" fontSize={11} />
        <SvgNode x={98} y={32} w={80} h={52} title="d = 808" sub="12 bits" stroke="#F59E0B" fontSize={11} />

        {/* Page table */}
        <rect x={238} y={20} width={164} height={116} rx={10} fill="#0F172A" stroke="#A78BFA" strokeWidth={1.4} />
        <text x={320} y={39} textAnchor="middle" fill="#C4B5FD" fontSize={10.5} fontWeight={700}>Page Table (PT)</text>
        {[
          { idx: 0, frame: 3, hi: false },
          { idx: 1, frame: 9, hi: false },
          { idx: 2, frame: 6, hi: true },
          { idx: 3, frame: 1, hi: false },
        ].map((row, i) => (
          <g key={row.idx}>
            <rect x={252} y={48 + i * 20} width={136} height={17} rx={3}
              fill={row.hi ? '#3B82F632' : '#0B1120'} stroke={row.hi ? '#60A5FA' : '#1E293B'} />
            <text x={276} y={60 + i * 20} fill={row.hi ? '#93C5FD' : '#64748B'} fontSize={9.2} fontFamily="ui-monospace, monospace">p={row.idx}</text>
            <text x={372} y={60 + i * 20} textAnchor="end" fill={row.hi ? '#6EE7B7' : '#94A3B8'} fontSize={9.2} fontWeight={row.hi ? 700 : 400} fontFamily="ui-monospace, monospace">→ f = {row.frame}</text>
          </g>
        ))}

        {/* Physical */}
        <text x={568} y={24} textAnchor="middle" fill="#6EE7B7" fontSize={10.2} fontWeight={700}>Physical Address (25384)</text>
        <SvgNode x={476} y={32} w={92} h={52} title="f = 6" sub="6 × 4096" stroke="#34D399" fontSize={11} />
        <SvgNode x={572} y={32} w={92} h={52} title="d = 808" sub="Unchanged" stroke="#F59E0B" fontSize={11} />

        {/* Formula box */}
        <rect x={448} y={102} width={222} height={34} rx={7} fill="#0B1F1B" stroke="#34D39955" />
        <text x={559} y={122} textAnchor="middle" fill="#6EE7B7" fontSize={9.8} fontWeight={700} fontFamily="ui-monospace, monospace">24576 + 808 = 25384</text>

        <line x1={94} y1={58} x2={236} y2={96} stroke="#60A5FA" strokeWidth={1.8} markerEnd="url(#u5pg-blue)" />
        <line x1={402} y1={96} x2={474} y2={58} stroke="#34D399" strokeWidth={1.8} markerEnd="url(#u5pg-emerald)" />
        <path d="M 138 84 Q 360 190 618 86" fill="none" stroke="#F59E0B" strokeWidth={1.8} strokeDasharray="5 3" markerEnd="url(#u5pg-amber)" />
        <text x={352} y={164} textAnchor="middle" fill="#FCD34D" fontSize={9.2} fontFamily="ui-monospace, monospace">Offset d passes straight through (no lookup)</text>
      </svg>
    ),
  },

  'paging-tlb-protection': {
    title: 'TLB Hardware Cache Lookup & Effective Access Time (EAT)',
    subtitle: 'α = 98% Hit • T_TLB = 20 ns • T_RAM = 100 ns → EAT = 122 ns (vs. 200 ns Uncached)',
    caption:
      'Parallel associative search inside the TLB avoids the double-RAM lookup on 98%+ of memory accesses. Protection bits (Valid, R/W/X, U/S) validate permissions concurrently.',
    accent: '#A78BFA',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 690 194" className="w-full min-w-[500px]" role="img" aria-label="TLB hit and miss lookup flow with protection bits">
        <DiagramArrowDefs prefix="u5tl" />
        <SvgNode x={16} y={64} w={118} h={58} title="CPU [p | d]" sub="PTBR / CR3" stroke="#60A5FA" fontSize={10.4} />
        <SvgNode x={182} y={18} w={206} h={58} title="TLB Hit (α = 98%)" sub="CAM match → Frame f" sub2="20 + 100 = 120 ns" stroke="#34D399" fill="#0B1F1B" fontSize={10.4} />
        <SvgNode x={182} y={108} w={206} h={58} title="TLB Miss (1−α = 2%)" sub="Walk RAM Page Table" sub2="20 + 2×100 = 220 ns" stroke="#F59E0B" fontSize={10.4} />
        <SvgNode x={442} y={54} w={232} h={78} title="Perm Check + [f | d]" sub="Valid=1 • R / W / X / U-S" sub2="EAT = 0.98(120)+0.02(220) = 122 ns" stroke="#A78BFA" fill="#16142B" fontSize={10.4} />

        <line x1={134} y1={82} x2={180} y2={48} stroke="#34D399" strokeWidth={1.8} markerEnd="url(#u5tl-emerald)" />
        <line x1={134} y1={104} x2={180} y2={136} stroke="#F59E0B" strokeWidth={1.6} markerEnd="url(#u5tl-amber)" />
        <line x1={388} y1={48} x2={440} y2={82} stroke="#34D399" strokeWidth={1.8} markerEnd="url(#u5tl-emerald)" />
        <line x1={388} y1={136} x2={440} y2={106} stroke="#F59E0B" strokeWidth={1.6} markerEnd="url(#u5tl-amber)" />
        <text x={345} y={184} textAnchor="middle" fill="#94A3B8" fontSize={9} fontFamily="ui-monospace, monospace">Shared Read-Only Code frames map multiple processes’ virtual pages to identical DRAM frames.</text>
      </svg>
    ),
  },

  'virtual-memory-flow': {
    title: 'Demand Paging & 6-Step Page-Fault Trap Handler',
    subtitle: 'Lazy Loading via PTE Bits: Valid (V) • Reference (R) • Dirty (M) • R/W/X',
    caption:
      'Accessing Valid=0 traps to the OS kernel. Legal swapped pages trigger a disk read into a free or victim frame (skipping writeback if Dirty=0), set Valid=1, and restart the interrupted instruction.',
    accent: '#22D3EE',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 690 198" className="w-full min-w-[500px]" role="img" aria-label="Demand paging 6-step page fault flow and PTE control bits">
        <DiagramArrowDefs prefix="u5vm" />
        {/* Top PTE strip */}
        <rect x={16} y={12} width={658} height={36} rx={8} fill="#0F172A" stroke="#22D3EE66" />
        <text x={110} y={34} fill="#67E8F9" fontSize={9.6} fontWeight={700} fontFamily="ui-monospace, monospace">PTE Format:</text>
        {[
          { x: 196, w: 120, t: 'Frame # (f)', c: '#60A5FA' },
          { x: 326, w: 80, t: 'V (0/1)', c: '#F87171' },
          { x: 416, w: 80, t: 'R (Ref)', c: '#A78BFA' },
          { x: 506, w: 80, t: 'M (Dirty)', c: '#F59E0B' },
          { x: 596, w: 66, t: 'R/W/X', c: '#34D399' },
        ].map((b) => (
          <g key={b.t}>
            <rect x={b.x} y={19} width={b.w} height={22} rx={4} fill={`${b.c}1F`} stroke={b.c} strokeWidth={1} />
            <text x={b.x + b.w / 2} y={33.5} textAnchor="middle" fill={b.c} fontSize={8.8} fontWeight={600} fontFamily="ui-monospace, monospace">{b.t}</text>
          </g>
        ))}

        {/* 6 steps */}
        <SvgNode x={16} y={64} w={152} h={58} title="1. Trap (V = 0)" sub="Save PCB context" sub2="Enter Kernel Mode" stroke="#F87171" fontSize={10} />
        <SvgNode x={184} y={64} w={152} h={58} title="2. Validate VMA" sub="Illegal? SIGSEGV" sub2="Valid? Find frame" stroke="#F59E0B" fontSize={10} />
        <SvgNode x={352} y={64} w={152} h={58} title="3–4. Evict & DMA" sub="Skip write if M = 0" sub2="Read from Swap SSD" stroke="#A78BFA" fontSize={10} />
        <SvgNode x={520} y={64} w={154} h={58} title="5–6. Set V=1 & Retry" sub="Update PTE → Ready" sub2="Restart instruction!" stroke="#34D399" fontSize={10} />

        <line x1={168} y1={93} x2={182} y2={93} stroke="#F59E0B" strokeWidth={1.6} markerEnd="url(#u5vm-amber)" />
        <line x1={336} y1={93} x2={350} y2={93} stroke="#A78BFA" strokeWidth={1.6} markerEnd="url(#u5vm-violet)" />
        <line x1={504} y1={93} x2={518} y2={93} stroke="#34D399" strokeWidth={1.6} markerEnd="url(#u5vm-emerald)" />

        <SvgNode x={16} y={138} w={658} h={44} title="Backing Store (SSD Swap Space)  •  Dirty Bit M = 0 skips victim writeback (cuts swap I/O 50%!)" sub="Wait during disk DMA → CPU runs other Ready processes" stroke="#22D3EE" fill="#0B1B2A" fontSize={10} />
      </svg>
    ),
  },

  'working-set-thrashing': {
    title: 'Degree of Multiprogramming vs. The Thrashing Cliff',
    subtitle: "Denning's Working Set Rule: Thrashing Begins Once Σ WSS_i > m Frames",
    caption:
      'Admitting too many concurrent processes starves every process of its Working Set window Δ. Paging dominates execution, collapsing CPU utilization abruptly until the Medium-Term Swapper suspends jobs.',
    accent: '#F87171',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 670 198" className="w-full min-w-[460px]" role="img" aria-label="CPU utilization vs multiprogramming degree showing thrashing cliff">
        {/* Safe zone & Thrashing zone shading */}
        <rect x={54} y={24} width={336} height={134} fill="#34D3990C" />
        <rect x={390} y={24} width={250} height={134} fill="#F8717110" />
        {/* Axes */}
        <line x1={54} y1={158} x2={644} y2={158} stroke="#64748B" strokeWidth={1.6} />
        <line x1={54} y1={20} x2={54} y2={158} stroke="#64748B" strokeWidth={1.6} />
        {/* Curve */}
        <path d="M 60 150 Q 170 42 325 36 Q 382 36 396 64 Q 415 110 440 144 Q 490 152 630 154" fill="none" stroke="#60A5FA" strokeWidth={3.2} strokeLinecap="round" />
        {/* Threshold */}
        <line x1={390} y1={22} x2={390} y2={158} stroke="#F87171" strokeDasharray="5 4" strokeWidth={1.6} />
        <circle cx={340} cy={36} r={5} fill="#34D399" />
        <text x={320} y={28} textAnchor="end" fill="#6EE7B7" fontSize={9.5} fontWeight={700}>Peak CPU Utilization</text>
        <text x={402} y={42} fill="#FCA5A5" fontSize={10} fontWeight={700}>THRASHING CLIFF</text>
        <text x={402} y={56} fill="#FECACA" fontSize={8.8} fontFamily="ui-monospace, monospace">D = Σ WSS_i &gt; m frames</text>
        <text x={402} y={76} fill="#94A3B8" fontSize={8.6}>Fix: Suspend processes</text>
        <text x={402} y={88} fill="#94A3B8" fontSize={8.6}>(Medium-Term Swapper)</text>
        <text x={349} y={182} textAnchor="middle" fill="#CBD5E1" fontSize={10.2}>Degree of Multiprogramming (Active Processes in RAM) →</text>
        <text x={20} y={90} textAnchor="middle" fill="#CBD5E1" fontSize={9.8} transform="rotate(-90 20 90)">CPU Utilization %</text>
      </svg>
    ),
  },

  'page-repl-u05-l09-fifo-opt': {
    title: 'Benchmark Comparison: FIFO (15 Faults) vs. Optimal (9 Faults)',
    subtitle: 'Reference String: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1  (3 Frames)',
    caption:
      'Every frame cell is computed algorithmically: blue cells mark newly loaded/replaced entries on a Page Fault (F); green columns mark Page Hits (H). Optimal provides the unimplementable theoretical lower bound.',
    accent: '#60A5FA',
    badge: 'Frame Table',
    render: () => (
      <div className="space-y-4">
        <PageFrameMatrixVisual
          title="FIFO — First-In, First-Out"
          note="Evicts oldest arrival"
          accent="#F87171"
          frameCount={3}
          steps={FIFO_20.steps}
          faults={FIFO_20.faults}
          hits={FIFO_20.hits}
        />
        <PageFrameMatrixVisual
          title="Optimal (OPT / Belady's MIN)"
          note="Evicts farthest future use"
          accent="#34D399"
          frameCount={3}
          steps={OPT_20.steps}
          faults={OPT_20.faults}
          hits={OPT_20.hits}
        />
      </div>
    ),
  },

  'page-repl-u05-l09-belady': {
    title: "Proof of Belady's Anomaly Under FIFO",
    subtitle: 'Reference String: 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5  (3 Frames = 9 Faults vs. 4 Frames = 10 Faults!)',
    caption:
      'Adding a 4th physical RAM frame counter-intuitively increases FIFO faults from 9 to 10! Stack algorithms (Optimal, LRU) never exhibit this anomaly.',
    accent: '#F59E0B',
    badge: 'Frame Table',
    render: () => (
      <div className="space-y-4">
        <PageFrameMatrixVisual
          title="FIFO With 3 Frames"
          note="9 Faults (Better!)"
          accent="#34D399"
          frameCount={3}
          steps={BELADY_3.steps}
          faults={BELADY_3.faults}
          hits={BELADY_3.hits}
        />
        <PageFrameMatrixVisual
          title="FIFO With 4 Frames"
          note="10 Faults (WORSE — Belady's Anomaly!)"
          accent="#F87171"
          frameCount={4}
          steps={BELADY_4.steps}
          faults={BELADY_4.faults}
          hits={BELADY_4.hits}
        />
      </div>
    ),
  },

  'page-repl-u05-l10-lru': {
    title: 'Least Recently Used (LRU) Benchmark Trace — 12 Faults, 8 Hits',
    subtitle: 'Reference String: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1  (3 Frames)',
    caption:
      'LRU looks backward at recency (updating timestamp on every Hit too!), slashing faults from FIFO’s 15 down to 12 while remaining free of Belady’s Anomaly.',
    accent: '#22D3EE',
    badge: 'Frame Table',
    render: () => (
      <PageFrameMatrixVisual
        title="LRU — Least Recently Used"
        note="Stack algorithm • No Belady's Anomaly"
        accent="#22D3EE"
        frameCount={3}
        steps={LRU_20.steps}
        faults={LRU_20.faults}
        hits={LRU_20.hits}
      />
    ),
  },

  'page-replacement-clock': {
    title: 'Second-Chance (Clock) Face & NRU Four-Class (R, M) Matrix',
    subtitle: 'Low-Overhead Hardware Approximations to True LRU',
    caption:
      'Clock sweeps a circular pointer clearing R=1 → 0 until finding R=0 to evict. NRU groups resident pages by hardware (R, M) flags, preferring clean unused Class 0 (0,0) to skip disk writeback.',
    accent: '#60A5FA',
    badge: 'Diagram',
    render: () => {
      const cx = 165;
      const cy = 108;
      const slots = [
        { p: 'P0', r: 1 }, { p: 'P4', r: 0 }, { p: 'P2', r: 1 },
        { p: 'P7', r: 1 }, { p: 'P1', r: 0 }, { p: 'P3', r: 1 },
      ];
      return (
        <svg viewBox="0 0 680 218" className="w-full min-w-[500px]" role="img" aria-label="Second-Chance Clock hand diagram and NRU 4 classes">
          <circle cx={cx} cy={cy} r={66} fill="#0B1120" stroke="#334155" strokeWidth={1.6} strokeDasharray="4 3" />
          <circle cx={cx} cy={cy} r={18} fill="#172033" stroke="#60A5FA" strokeWidth={1.5} />
          <text x={cx} y={cy + 3} textAnchor="middle" fill="#93C5FD" fontSize={7.8} fontWeight={700}>HAND</text>
          {/* Arrow pointing to P4 (index 1, victim R=0) */}
          <line x1={cx + 12} y1={cy - 10} x2={cx + 43} y2={cy - 26} stroke="#F87171" strokeWidth={2.2} />
          {slots.map((s, i) => {
            const ang = (-90 + i * 60) * (Math.PI / 180);
            const sx = cx + 66 * Math.cos(ang);
            const sy = cy + 66 * Math.sin(ang);
            const victim = i === 1;
            return (
              <g key={s.p}>
                <circle cx={sx} cy={sy} r={20} fill={victim ? '#2A1219' : '#0F172A'}
                  stroke={victim ? '#F87171' : s.r === 1 ? '#34D399' : '#60A5FA'} strokeWidth={victim ? 2 : 1.4} />
                <text x={sx} y={sy - 2} textAnchor="middle" fill="#F1F5F9" fontSize={9.2} fontWeight={700}>{s.p}</text>
                <text x={sx} y={sy + 9} textAnchor="middle" fill={s.r === 1 ? '#6EE7B7' : '#FCA5A5'} fontSize={7.8} fontFamily="ui-monospace, monospace">R={s.r}</text>
              </g>
            );
          })}
          <text x={cx} y={204} textAnchor="middle" fill="#94A3B8" fontSize={8.8} fontFamily="ui-monospace, monospace">R=1 → clear R=0 & advance  •  R=0 → EVICT!</text>

          {/* Right: NRU 4 classes */}
          <rect x={324} y={18} width={340} height={182} rx={12} fill="#0F172A" stroke="#A78BFA" strokeWidth={1.3} />
          <text x={494} y={40} textAnchor="middle" fill="#C4B5FD" fontSize={11.5} fontWeight={700}>NRU Eviction Classes (Lowest Non-Empty Evicted)</text>
          {[
            { y: 52, cls: 'Class 0  (R=0, M=0)', desc: 'Unreferenced & Clean → Best Victim!', c: '#34D399' },
            { y: 88, cls: 'Class 1  (R=0, M=1)', desc: 'Unreferenced & Dirty (needs writeback)', c: '#60A5FA' },
            { y: 124, cls: 'Class 2  (R=1, M=0)', desc: 'Referenced & Clean (active recently)', c: '#F59E0B' },
            { y: 160, cls: 'Class 3  (R=1, M=1)', desc: 'Referenced & Dirty → Worst Victim!', c: '#F87171' },
          ].map((row) => (
            <g key={row.cls}>
              <rect x={340} y={row.y} width={308} height={28} rx={6} fill={`${row.c}16`} stroke={`${row.c}66`} strokeWidth={1} />
              <text x={352} y={row.y + 17.5} fill={row.c} fontSize={9.4} fontWeight={700} fontFamily="ui-monospace, monospace">{row.cls}</text>
              <text x={638} y={row.y + 17.5} textAnchor="end" fill="#CBD5E1" fontSize={8.5}>{row.desc}</text>
            </g>
          ))}
        </svg>
      );
    },
  },

  'segmentation-hardware': {
    title: 'Pure Segmentation Address Translation (s, d)',
    subtitle: 'Variable-Size Logical Segments (Code, Stack, Heap) Checked Against limit[s]',
    caption:
      'Logical address (s, d) checks d < limit[s] inside the Segment Table; valid references compute Physical = base[s] + d (otherwise Segmentation Fault trap).',
    accent: '#60A5FA',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 670 176" className="w-full min-w-[480px]" role="img" aria-label="Segmentation address translation hardware">
        <DiagramArrowDefs prefix="u5sg" />
        <SvgNode x={16} y={54} w={132} h={64} title="Logical Address" sub="Segment s | Offset d" stroke="#60A5FA" fontSize={10} />
        <line x1={148} y1={72} x2={196} y2={48} stroke="#60A5FA" strokeWidth={1.6} markerEnd="url(#u5sg-blue)" />
        <line x1={148} y1={102} x2={376} y2={102} stroke="#F59E0B" strokeWidth={1.6} markerEnd="url(#u5sg-amber)" />
        <SvgNode x={198} y={18} w={156} h={60} title="Segment Table" sub="limit[s] | base[s]" stroke="#A78BFA" fontSize={10.2} />
        <line x1={354} y1={48} x2={376} y2={76} stroke="#A78BFA" strokeWidth={1.6} markerEnd="url(#u5sg-violet)" />
        <SvgNode x={378} y={48} w={134} h={74} title="Bounds Check" sub="d < limit[s] ?" sub2="(+ base[s])" stroke="#22D3EE" fill="#0B1D2C" fontSize={10} />
        <line x1={512} y1={68} x2={542} y2={52} stroke="#34D399" strokeWidth={1.6} markerEnd="url(#u5sg-emerald)" />
        <line x1={512} y1={102} x2={542} y2={124} stroke="#F87171" strokeWidth={1.6} markerEnd="url(#u5sg-rose)" />
        <SvgNode x={544} y={20} w={110} h={52} title="Physical Addr" sub="base[s] + d" stroke="#34D399" fontSize={10} />
        <SvgNode x={544} y={96} w={110} h={52} title="Trap" sub="Seg Fault" stroke="#F87171" fontSize={10} />
      </svg>
    ),
  },
};
