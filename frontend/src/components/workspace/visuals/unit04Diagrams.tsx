import React from 'react';
import { BankersMatrixVisual } from './BankersMatrixVisual';
import { ComparisonVisual } from './ComparisonVisual';
import { DiagramArrowDefs, SvgNode } from './svgPrimitives';
import type { DiagramEntry } from './unit01Diagrams';

export const UNIT_04_DIAGRAMS: Record<string, DiagramEntry> = {
  'deadlock-rag': {
    title: 'Resource Allocation Graph (RAG): Single vs. Multi-Instance Cycle',
    subtitle: 'Circles = Processes • Rectangles = Resource Types • Dots = Instances',
    caption:
      'A cycle with 1 instance per resource guarantees Deadlock. With multiple instances, an independent process outside the cycle (like P3 releasing R2) may break the cycle!',
    accent: '#F87171',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 690 202" className="w-full min-w-[500px]" role="img" aria-label="Single-instance deadlocked RAG vs multi-instance cycle without deadlock">
        <DiagramArrowDefs prefix="u4rag" />
        {/* Left: Definite Deadlock */}
        <rect x={14} y={14} width={320} height={174} rx={12} fill="#18121B" stroke="#F87171" strokeWidth={1.3} />
        <text x={174} y={34} textAnchor="middle" fill="#FCA5A5" fontSize={11} fontWeight={700}>Single Instance → DEFINITE Deadlock</text>
        <circle cx={82} cy={104} r={22} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.7} />
        <text x={82} y={108} textAnchor="middle" fill="#F1F5F9" fontSize={11} fontWeight={700}>P1</text>
        <circle cx={266} cy={104} r={22} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.7} />
        <text x={266} y={108} textAnchor="middle" fill="#F1F5F9" fontSize={11} fontWeight={700}>P2</text>
        <rect x={144} y={48} width={60} height={34} rx={6} fill="#0F172A" stroke="#F59E0B" strokeWidth={1.5} />
        <circle cx={174} cy={65} r={4} fill="#F59E0B" />
        <text x={174} y={45} textAnchor="middle" fill="#FCD34D" fontSize={9}>R1 (1)</text>
        <rect x={144} y={128} width={60} height={34} rx={6} fill="#0F172A" stroke="#F87171" strokeWidth={1.5} />
        <circle cx={174} cy={145} r={4} fill="#F87171" />
        <text x={174} y={175} textAnchor="middle" fill="#FCA5A5" fontSize={9}>R2 (1) • Cycle = Deadlock!</text>
        <line x1={144} y1={66} x2={102} y2={92} stroke="#60A5FA" strokeWidth={1.7} markerEnd="url(#u4rag-blue)" />
        <line x1={102} y1={116} x2={144} y2={144} stroke="#F87171" strokeWidth={1.7} markerEnd="url(#u4rag-rose)" />
        <line x1={204} y1={144} x2={246} y2={116} stroke="#60A5FA" strokeWidth={1.7} markerEnd="url(#u4rag-blue)" />
        <line x1={246} y1={92} x2={204} y2={66} stroke="#F87171" strokeWidth={1.7} markerEnd="url(#u4rag-rose)" />

        {/* Right: Multi-Instance Cycle (No Deadlock!) */}
        <rect x={356} y={14} width={320} height={174} rx={12} fill="#0F172A" stroke="#34D399" strokeWidth={1.3} />
        <text x={516} y={34} textAnchor="middle" fill="#6EE7B7" fontSize={11} fontWeight={700}>Multi-Instance Cycle → NO Deadlock</text>
        <circle cx={426} cy={104} r={22} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.7} />
        <text x={426} y={108} textAnchor="middle" fill="#F1F5F9" fontSize={11} fontWeight={700}>P1</text>
        <circle cx={596} cy={104} r={22} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.7} />
        <text x={596} y={108} textAnchor="middle" fill="#F1F5F9" fontSize={11} fontWeight={700}>P2</text>
        <circle cx={638} cy={156} r={17} fill="#0B1F1B" stroke="#34D399" strokeWidth={1.7} />
        <text x={638} y={160} textAnchor="middle" fill="#6EE7B7" fontSize={9.5} fontWeight={700}>P3</text>
        <rect x={480} y={48} width={64} height={34} rx={6} fill="#0F172A" stroke="#F59E0B" strokeWidth={1.5} />
        <circle cx={502} cy={65} r={4} fill="#F59E0B" /><circle cx={522} cy={65} r={4} fill="#F59E0B" />
        <text x={512} y={45} textAnchor="middle" fill="#FCD34D" fontSize={9}>R1 (2)</text>
        <rect x={480} y={128} width={64} height={34} rx={6} fill="#0F172A" stroke="#22D3EE" strokeWidth={1.5} />
        <circle cx={502} cy={145} r={4} fill="#22D3EE" /><circle cx={522} cy={145} r={4} fill="#22D3EE" />
        <line x1={480} y1={66} x2={446} y2={92} stroke="#60A5FA" strokeWidth={1.6} markerEnd="url(#u4rag-blue)" />
        <line x1={446} y1={116} x2={480} y2={144} stroke="#F59E0B" strokeWidth={1.6} markerEnd="url(#u4rag-amber)" />
        <line x1={544} y1={144} x2={576} y2={116} stroke="#60A5FA" strokeWidth={1.6} markerEnd="url(#u4rag-blue)" />
        <line x1={576} y1={92} x2={544} y2={66} stroke="#F59E0B" strokeWidth={1.6} markerEnd="url(#u4rag-amber)" />
        <line x1={544} y1={152} x2={620} y2={156} stroke="#34D399" strokeWidth={1.6} markerEnd="url(#u4rag-emerald)" />
        <text x={508} y={176} textAnchor="middle" fill="#6EE7B7" fontSize={8.8}>P3 finishes → frees R2 → unblocks P1!</text>
      </svg>
    ),
  },

  'coffman-prevention-map': {
    title: 'Breaking the Four Coffman Conditions (Deadlock Prevention)',
    subtitle: 'Eliminating Any Single Condition Makes Deadlock Structurally Impossible',
    caption:
      'Total ascending resource ordering F(R_i) < F(R_j) is the industry favorite because it prevents Circular Wait mathematically without starving utilization like upfront Hold-and-Wait locks.',
    accent: '#A78BFA',
    badge: 'Comparison',
    render: () => (
      <ComparisonVisual
        items={[
          {
            title: '1. Mutual Exclusion',
            tag: 'Hard',
            accent: '#94A3B8',
            points: [
              'Use read-only sharing or spooling',
              'Impossible for mutexes / non-shareable HW',
            ],
            footer: 'Only works when shareable',
          },
          {
            title: '2. Hold & Wait',
            tag: 'Low Util',
            accent: '#F59E0B',
            points: [
              'Request ALL resources upfront',
              'Or release held locks before requesting',
            ],
            footer: 'Risk: idle locks + starvation',
          },
          {
            title: '3. No Preemption',
            tag: 'CPU / RAM',
            accent: '#60A5FA',
            points: [
              'Forcibly release held resources on block',
              'Easy for registers/pages, bad for mutex',
            ],
            footer: 'Needs easy save/restore state',
          },
          {
            title: '4. Circular Wait ★',
            tag: 'Best Fix',
            accent: '#34D399',
            points: [
              'Assign total rank F(R): 1 < 5 < 12',
              'Request strictly in increasing order',
            ],
            footer: 'Linux lockdep • DB row order',
          },
        ]}
      />
    ),
  },

  'deadlock-prevention-avoidance': {
    title: 'System State Space: Safe vs. Unsafe vs. Deadlocked',
    subtitle: 'Deadlock Is a Proper Subset of Unsafe States',
    caption:
      "Unsafe does NOT automatically guarantee deadlock — only that adversarial requests COULD reach it. Banker's Algorithm keeps the system strictly inside the green Safe region.",
    accent: '#34D399',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 660 198" className="w-full min-w-[460px]" role="img" aria-label="Safe, Unsafe, and Deadlocked state-space Venn diagram">
        <rect x={24} y={18} width={612} height={162} rx={24} fill="#0F1F1D" stroke="#34D399" strokeWidth={1.6} />
        <text x={158} y={54} textAnchor="middle" fill="#6EE7B7" fontSize={14} fontWeight={700}>SAFE STATE SPACE</text>
        <text x={158} y={76} textAnchor="middle" fill="#A7F3D0" fontSize={10}>Exists &lt;P1, P2, …, Pn&gt;</text>
        <text x={158} y={92} textAnchor="middle" fill="#A7F3D0" fontSize={10}>Safe Sequence</text>
        <text x={158} y={120} textAnchor="middle" fill="#34D399" fontSize={9.6} fontWeight={600} fontFamily="ui-monospace, monospace">Zero Deadlock Guaranteed</text>
        <text x={158} y={140} textAnchor="middle" fill="#94A3B8" fontSize={9}>Banker&apos;s keeps OS here ✓</text>

        <rect x={300} y={28} width={320} height={142} rx={20} fill="#1E1912" stroke="#F59E0B" strokeWidth={1.6} />
        <text x={392} y={56} textAnchor="middle" fill="#FCD34D" fontSize={12.5} fontWeight={700}>UNSAFE SPACE</text>
        <text x={392} y={74} textAnchor="middle" fill="#FDE68A" fontSize={9.5}>Deadlock POSSIBLE</text>
        <text x={392} y={90} textAnchor="middle" fill="#94A3B8" fontSize={9}>(not guaranteed)</text>

        <ellipse cx={526} cy={104} rx={76} ry={50} fill="#2A1219" stroke="#F87171" strokeWidth={1.8} />
        <text x={526} y={99} textAnchor="middle" fill="#FCA5A5" fontSize={11.5} fontWeight={700}>DEADLOCK</text>
        <text x={526} y={116} textAnchor="middle" fill="#FECACA" fontSize={9}>Zero progress</text>
      </svg>
    ),
  },

  'bankers-u04-l03-trace': {
    title: "Banker's Algorithm Benchmark (A = 10, B = 5, C = 7)",
    subtitle: 'Need = Max − Allocation • Initial Work = Available = (3, 3, 2)',
    caption:
      'Every step locates an unfinished process with Need ≤ Work and adds its Allocation back to Work. Request P1 = (1, 0, 2) also preserves <P1, P3, P4, P0, P2> and is GRANTED.',
    accent: '#34D399',
    badge: 'Matrix Trace',
    render: () => (
      <BankersMatrixVisual
        mode="safety"
        resourceLabel="A B C"
        secondColLabel="Max"
        initialAvail="(3, 3, 2)"
        outcome="safe"
        sequenceLabel="SAFE! Sequence: <P1, P3, P4, P0, P2>"
        rows={[
          { pid: 'P0', alloc: '0 1 0', maxOrReq: '7 5 3', need: '7 4 3', status: 'safe' },
          { pid: 'P1', alloc: '2 0 0', maxOrReq: '3 2 2', need: '1 2 2', status: 'safe' },
          { pid: 'P2', alloc: '3 0 2', maxOrReq: '9 0 2', need: '6 0 0', status: 'safe' },
          { pid: 'P3', alloc: '2 1 1', maxOrReq: '2 2 2', need: '0 1 1', status: 'safe' },
          { pid: 'P4', alloc: '0 0 2', maxOrReq: '4 3 3', need: '4 3 1', status: 'safe' },
        ]}
        steps={[
          { pid: 'P1', workBefore: '(3,3,2)', needOrReq: '(1,2,2)', workAfter: '(5,3,2)' },
          { pid: 'P3', workBefore: '(5,3,2)', needOrReq: '(0,1,1)', workAfter: '(7,4,3)' },
          { pid: 'P4', workBefore: '(7,4,3)', needOrReq: '(4,3,1)', workAfter: '(7,4,5)' },
          { pid: 'P0', workBefore: '(7,4,5)', needOrReq: '(7,4,3)', workAfter: '(7,5,5)' },
          { pid: 'P2', workBefore: '(7,5,5)', needOrReq: '(6,0,0)', workAfter: '(10,5,7)' },
        ]}
      />
    ),
  },

  'deadlock-detection-recovery': {
    title: 'Wait-For Graph (WFG) Collapse & Deadlock Recovery Pipeline',
    subtitle: 'Single-Instance O(n²) Cycle Detection + Termination / Preemption Recovery',
    caption:
      'Collapsing single-instance resource boxes R_j turns a Resource Allocation Graph into direct process wait edges P_i → P_j. Any directed cycle confirms deadlock and triggers recovery.',
    accent: '#F87171',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 680 170" className="w-full min-w-[480px]" role="img" aria-label="Wait-for graph collapse and recovery pipeline">
        <DiagramArrowDefs prefix="u4dr" />
        <SvgNode x={16} y={24} w={172} h={118} title="RAG (Bipartite)" sub="P1 → R1 → P2" sub2="P2 → R2 → P1" stroke="#F59E0B" fontSize={10.5} />
        <line x1={188} y1={83} x2={220} y2={83} stroke="#F59E0B" strokeWidth={1.8} markerEnd="url(#u4dr-amber)" />
        <text x={204} y={74} textAnchor="middle" fill="#FCD34D" fontSize={8}>collapse</text>

        <rect x={224} y={24} width={174} height={118} rx={10} fill="#18121B" stroke="#F87171" strokeWidth={1.4} />
        <text x={311} y={44} textAnchor="middle" fill="#FCA5A5" fontSize={10.5} fontWeight={700}>Wait-For Graph</text>
        <circle cx={268} cy={96} r={20} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.5} />
        <text x={268} y={100} textAnchor="middle" fill="#F1F5F9" fontSize={10} fontWeight={700}>P1</text>
        <circle cx={354} cy={96} r={20} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.5} />
        <text x={354} y={100} textAnchor="middle" fill="#F1F5F9" fontSize={10} fontWeight={700}>P2</text>
        <path d="M 288 86 Q 311 66 334 86" fill="none" stroke="#F87171" strokeWidth={1.6} markerEnd="url(#u4dr-rose)" />
        <path d="M 334 106 Q 311 126 288 106" fill="none" stroke="#F87171" strokeWidth={1.6} markerEnd="url(#u4dr-rose)" />

        <line x1={398} y1={83} x2={428} y2={83} stroke="#F87171" strokeWidth={1.8} markerEnd="url(#u4dr-rose)" />
        <SvgNode x={432} y={24} w={232} h={54} title="Option A: Process Termination" sub="Abort all OR 1 victim at a time" stroke="#F87171" fontSize={10} />
        <SvgNode x={432} y={88} w={232} h={54} title="Option B: Resource Preemption" sub="Victim • Checkpoint • No starvation" stroke="#A78BFA" fontSize={10} />
      </svg>
    ),
  },

  'detection-u04-l04-trace': {
    title: 'Worked Multi-Instance Detection Snapshot (P0–P2)',
    subtitle: 'Uses Actual Outstanding Request[] Matrix — Not Future Max[]',
    caption:
      'Only P0 satisfies Request ≤ Work=(0,0,0), growing Work to (0,1,0). Neither P1 (2,0,2) nor P2 (0,0,1) can proceed, exposing a confirmed deadlock involving {P1, P2}.',
    accent: '#F87171',
    badge: 'Matrix Trace',
    render: () => (
      <BankersMatrixVisual
        mode="detection"
        resourceLabel="A B C"
        secondColLabel="Request"
        initialAvail="(0, 0, 0)"
        outcome="deadlock"
        sequenceLabel="DEADLOCKED: { P1, P2 } remain Finish = false"
        rows={[
          { pid: 'P0', alloc: '0 1 0', maxOrReq: '0 0 0', status: 'safe' },
          { pid: 'P1', alloc: '2 0 0', maxOrReq: '2 0 2', status: 'deadlocked' },
          { pid: 'P2', alloc: '3 0 3', maxOrReq: '0 0 1', status: 'deadlocked' },
        ]}
        steps={[
          { pid: 'P0', workBefore: '(0,0,0)', needOrReq: '(0,0,0)', workAfter: '(0,1,0)' },
          { pid: 'P1 ✗', workBefore: '(0,1,0)', needOrReq: '(2,0,2)', workAfter: 'BLOCKED' },
          { pid: 'P2 ✗', workBefore: '(0,1,0)', needOrReq: '(0,0,1)', workAfter: 'BLOCKED' },
        ]}
      />
    ),
  },
};
