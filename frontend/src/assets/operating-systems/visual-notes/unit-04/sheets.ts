import type { VisualNoteSheet } from '../types';

export const UNIT_04_SHEETS: VisualNoteSheet[] = [
  // Lesson 01 — 2 sheets
  {
    id: 'vn-u04-l01-a',
    lessonId: 'os-u04-l01',
    unitNumber: 'Unit 04',
    lessonNumber: '01',
    title: 'Deadlock vs. Starvation & 4 Coffman Conditions',
    conceptTag: 'Necessary & Sufficient Rules',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'Deadlock occurs IF AND ONLY IF all 4 Coffman conditions hold simultaneously — breaking ANY single one makes deadlock impossible!',
    panels: [
      { number: '1', title: 'Mutual Exclusion', tone: 'purple', doodle: 'lock', bullets: ['At least 1 non-shareable resource (mutex, printer).'] },
      { number: '2', title: 'Hold and Wait', tone: 'orange', doodle: 'gear', bullets: ['Holding ≥1 resource while waiting for another.'] },
      { number: '3', title: 'No Preemption', tone: 'green', doodle: 'shield', bullets: ['Cannot forcibly revoke held resource; voluntary release only.'] },
      { number: '4', title: 'Circular Wait', tone: 'blue', doodle: 'link', bullets: ['Closed cycle P0→P1→…→Pn→P0 (implies Hold & Wait!).'] },
    ],
    comparison: {
      title: 'Deadlock vs. Starvation',
      leftTitle: 'Deadlock',
      leftTone: 'purple',
      rightTitle: 'Starvation',
      rightTone: 'orange',
      rows: [
        { label: 'Cause', left: 'Circular locked-resource wait', right: 'Unfair scheduling / priority bias' },
        { label: 'Resolves Alone?', left: 'NO — stuck forever', right: 'YES — when load drops / Aging' },
      ],
    },
    takeaway: 'Memorize Coffman 4 verbatim: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait!',
  },
  {
    id: 'vn-u04-l01-b',
    lessonId: 'os-u04-l01',
    unitNumber: 'Unit 04',
    lessonNumber: '01',
    title: 'Resource Allocation Graph (RAG) Cycle Rules',
    conceptTag: 'Single vs Multi-Instance',
    tone: 'blue',
    marker: 'yellow',
    coreIdea:
      'Request Edge: Pi → Rj. Assignment Edge: Rj → Pi. Dots inside rectangles count resource instances!',
    diagramId: 'hd-deadlock-rag',
    takeaway: 'EXAM TRICK: No cycle → NO deadlock. Single-instance cycle → DEFINITE deadlock. Multi-instance cycle → POSSIBLE only!',
  },

  // Lesson 02 — 1 sheet
  {
    id: 'vn-u04-l02-a',
    lessonId: 'os-u04-l02',
    unitNumber: 'Unit 04',
    lessonNumber: '02',
    title: 'Deadlock Prevention: Breaking Coffman Rules',
    conceptTag: 'Total Resource Ordering ★',
    tone: 'green',
    marker: 'green',
    coreIdea:
      'Instead of reacting later, Prevention designs OS rules so at least 1 Coffman condition can NEVER hold.',
    diagramId: 'hd-coffman-wheel',
    example: {
      title: 'Contradiction Proof — Breaking Circular Wait',
      lines: [
        'Assign rank F(Tape)=1, F(Disk)=5, F(Printer)=12. Request strictly increasing order!',
        'If cycle existed: F(R0) < F(R1) < … < F(Rk) < F(R0)  ⇒  F(R0) < F(R0)  ✗ IMPOSSIBLE!',
      ],
    },
    takeaway: 'Linux lockdep & DB row-lock ordering use Total Ascending Resource Numbering because it avoids Hold-and-Wait waste!',
  },

  // Lesson 03 — 2 sheets
  {
    id: 'vn-u04-l03-a',
    lessonId: 'os-u04-l03',
    unitNumber: 'Unit 04',
    lessonNumber: '03',
    title: "Safe vs. Unsafe Space & Banker's Matrices",
    conceptTag: 'Avoidance Concepts',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'Deadlock Avoidance checks max upfront claims dynamically so the OS NEVER steps outside the green Safe State space.',
    diagramId: 'hd-safe-unsafe-euler',
    formula: {
      label: "Banker's Need Formula & Request Checks",
      expression: 'Need[i][j] = Max[i][j] − Allocation[i][j]',
      note: 'Check #1: Request ≤ Need  (else Error!)  •  Check #2: Request ≤ Available  (else Wait!)  •  Time: O(m·n²)',
    },
    takeaway: 'Unsafe ≠ Deadlocked! Deadlock is only a subset of Unsafe states — Banker’s refuses ANY unsafe transition.',
  },
  {
    id: 'vn-u04-l03-b',
    lessonId: 'os-u04-l03',
    unitNumber: 'Unit 04',
    lessonNumber: '03',
    title: "Banker's Safety Trace: <P1, P3, P4, P0, P2>",
    conceptTag: 'Solved Benchmark (A=10, B=5, C=7)',
    tone: 'green',
    marker: 'yellow',
    coreIdea:
      'Total Alloc (7,2,5) leaves Available = (3,3,2). Step through Need ≤ Work and reclaim Alloc after each finishes!',
    diagramId: 'hd-bankers-trace',
    example: {
      title: 'Extra Check: P1 Requests (1, 0, 2)',
      lines: [
        '(1,0,2) ≤ Need[P1]=(1,2,2) ✓  and  (1,0,2) ≤ Avail=(3,3,2) ✓',
        'Pretend Avail=(2,3,0), Alloc[P1]=(3,0,2), Need[P1]=(0,2,0)',
      ],
      result: 'Same safe sequence <P1, P3, P4, P0, P2> succeeds → GRANTED!',
    },
    takeaway: 'Always write the Need = Max − Alloc column FIRST in Banker’s exam problems!',
  },

  // Lesson 04 — 1 sheet
  {
    id: 'vn-u04-l04-a',
    lessonId: 'os-u04-l04',
    unitNumber: 'Unit 04',
    lessonNumber: '04',
    title: 'Deadlock Detection (WFG / Matrix) & Recovery',
    conceptTag: 'Optimistic Strategy',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'No upfront Max claims needed! Periodically scan Wait-For Graphs (single instance) or actual Request[] matrices (multi-instance).',
    diagramId: 'hd-wfg-recovery',
    panels: [
      { title: 'Worked Detection: Avail=(0,0,0)', tone: 'purple', doodle: 'table', bullets: ['P0 Alloc(0,1,0), Req(0,0,0) → finishes, Work=(0,1,0).', 'P1 Req(2,0,2) & P2 Req(0,0,1) → BOTH BLOCKED!'] },
      { title: '3 Preemption Sub-Problems', tone: 'orange', doodle: 'alert', bullets: ['1. Victim selection (min loss).', '2. Rollback to clean checkpoint.', '3. Anti-starvation (track rollback count!).'] },
    ],
    takeaway: 'Banker’s Avoidance uses future Need = Max − Alloc; Detection uses actual outstanding Request[]!',
  },
];
