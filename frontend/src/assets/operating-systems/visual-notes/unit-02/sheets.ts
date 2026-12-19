import type { VisualNoteSheet } from '../types';

export const UNIT_02_SHEETS: VisualNoteSheet[] = [
  // Lesson 01 — 2 sheets
  {
    id: 'vn-u02-l01-a',
    lessonId: 'os-u02-l01',
    unitNumber: 'Unit 02',
    lessonNumber: '01',
    title: 'Program vs. Process & Address Space',
    conceptTag: 'Process Anatomy',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'A Program is passive bytes sitting on disk; a Process is an active program in execution with its own PC, registers, open files & 4-region address space.',
    diagramId: 'hd-process-addr-space',
    panels: [
      { title: 'Text & Data', tone: 'green', doodle: 'memory', bullets: ['Text: compiled code (R+X, shareable).', 'Data/BSS: globals & statics (R/W).'] },
      { title: 'Heap (↑) vs Stack (↓)', tone: 'orange', doodle: 'layers', bullets: ['Heap grows UP via malloc()/new.', 'Stack grows DOWN with call frames & locals.'] },
    ],
    takeaway: 'Two users opening vim load 1 program file → 2 isolated processes with separate Stacks, Heaps & PIDs!',
  },
  {
    id: 'vn-u02-l01-b',
    lessonId: 'os-u02-l01',
    unitNumber: 'Unit 02',
    lessonNumber: '01',
    title: 'POSIX fork() Tree, Zombie & Orphan',
    conceptTag: 'Process Relationships',
    tone: 'purple',
    marker: 'yellow',
    coreIdea:
      'Every process has a unique PID and parent PPID rooted at PID 1 (init/systemd). Exit order determines whether a process becomes a Zombie or an Orphan.',
    diagramId: 'hd-fork-zombie-orphan',
    panels: [
      { title: 'fork() Return Value', tone: 'blue', doodle: 'branch', bullets: ['Child receives 0.', 'Parent receives child’s new PID (>0).'] },
      { title: 'Zombie (Z) vs Orphan', tone: 'purple', doodle: 'alert', bullets: ['Zombie: child exited, parent hasn’t called wait().', 'Orphan: parent died first → PID 1 adopts & reaps.'] },
    ],
    takeaway: 'Zombie = DEAD child waiting for wait() to free its PCB. Orphan = LIVE child adopted by PID 1!',
  },

  // Lesson 02 — 2 sheets
  {
    id: 'vn-u02-l02-a',
    lessonId: 'os-u02-l02',
    unitNumber: 'Unit 02',
    lessonNumber: '02',
    title: '5-State & 7-State Process Lifecycle',
    conceptTag: 'State Transitions',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'Kernel tracks every PCB in discrete queues so the CPU never spins polling slow I/O. Suspend states live on disk when RAM is overcommitted.',
    diagramId: 'hd-process-states-7',
    panels: [
      { title: 'In-RAM (5 Core States)', tone: 'blue', doodle: 'cpu', bullets: ['New → Ready → Running → Terminated.', 'Waiting/Blocked waits on I/O, lock, or sleep.'] },
      { title: 'Swapped Out (2 Suspend)', tone: 'purple', doodle: 'swap', bullets: ['Ready Suspend: runnable, paged out to disk.', 'Blocked Suspend: waiting + swapped to disk.'] },
    ],
    takeaway: 'GOLDEN RULE: Waiting → Ready ONLY (never straight to Running)! Only 1 process per CPU core is Running at once.',
  },
  {
    id: 'vn-u02-l02-b',
    lessonId: 'os-u02-l02',
    unitNumber: 'Unit 02',
    lessonNumber: '02',
    title: 'Trigger Map & Common Exam Traps',
    conceptTag: 'Transitions Cheat Sheet',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'Every arrow on the 7-state diagram maps 1-to-1 to a real scheduler or hardware event.',
    flow: {
      title: 'Key Transition Triggers',
      steps: [
        { label: 'Admitted', detail: 'Long-Term', tone: 'green' },
        { label: 'Dispatch', detail: 'Short-Term', tone: 'blue' },
        { label: 'Preempt', detail: 'Timer Slice', tone: 'orange' },
        { label: 'I/O Wait', detail: 'Blocking call', tone: 'purple' },
        { label: 'Wakeup', detail: 'Back to Ready!', tone: 'blue' },
      ],
    },
    panels: [
      { title: 'Trap #1: Ready vs Waiting', tone: 'orange', doodle: 'alert', bullets: ['Ready needs ONLY a CPU core.', 'Waiting lacks an external I/O/mutex event.'] },
      { title: 'Trap #2: I/O Done in Disk', tone: 'purple', doodle: 'disk', bullets: ['Blocked Suspend + I/O done → Ready Suspend (still on disk!).'] },
    ],
    takeaway: 'On exams always label ALL arrows: Admitted, Dispatch, Preempt, I/O Wait, I/O Done, Swap Out, Swap In, Exit!',
  },

  // Lesson 03 — 1 sheet
  {
    id: 'vn-u02-l03-a',
    lessonId: 'os-u02-l03',
    unitNumber: 'Unit 02',
    lessonNumber: '03',
    title: 'Process Control Block (PCB / task_struct)',
    conceptTag: 'Kernel Metadata',
    tone: 'green',
    marker: 'green',
    coreIdea:
      'The PCB is the kernel’s single source of truth for a process — user programs CANNOT read or edit it directly (Mode Bit = 0 only).',
    diagramId: 'hd-pcb-fields',
    panels: [
      { title: 'Why Linked Lists?', tone: 'blue', doodle: 'link', bullets: ['OS never copies GBs of RAM between queues.', 'Re-linking PCB next pointers is O(1)!'] },
      { title: 'Linux task_struct', tone: 'green', doodle: 'terminal', bullets: ['__state, pid, tgid, prio, *mm (page tables)', '*files (FDs), thread regs, list_head tasks.'] },
    ],
    takeaway: 'Memorize 6+ PCB field groups: PID, State, PC, Registers, Scheduling, Memory (CR3), Accounting & Open Files!',
  },

  // Lesson 04 — 1 sheet
  {
    id: 'vn-u02-l04-a',
    lessonId: 'os-u02-l04',
    unitNumber: 'Unit 02',
    lessonNumber: '04',
    title: 'Context Switch vs. Mode Switch',
    conceptTag: 'Overhead & Costs',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'Suspending P0 to run P1 saves hardware context into PCB0, reloads CR3 + registers from PCB1 — pure overhead doing zero user work!',
    diagramId: 'hd-context-switch',
    comparison: {
      title: 'Context Switch vs. Mode Switch',
      leftTitle: 'Context Switch',
      leftTone: 'orange',
      rightTitle: 'Mode Switch',
      rightTone: 'blue',
      rows: [
        { label: 'Changes Process?', left: 'Yes (P0 → P1)', right: 'No (same process syscall)' },
        { label: 'Reload CR3 / TLB?', left: 'Yes (indirect cold-cache cost!)', right: 'No (cache stays warm)' },
        { label: 'Typical Cost', left: '~1–10+ µs (+ misses)', right: '~50–300 ns' },
      ],
    },
    takeaway: 'Two overheads: Direct (save/restore registers) + Indirect (cold L1/L2 caches & flushed TLB)! Tiny RR quanta ruin throughput.',
  },

  // Lesson 05 — 1 sheet
  {
    id: 'vn-u02-l05-a',
    lessonId: 'os-u02-l05',
    unitNumber: 'Unit 02',
    lessonNumber: '05',
    title: 'Threads: Shared vs. Private & 4 Benefits',
    conceptTag: 'Lightweight Process (LWP)',
    tone: 'green',
    marker: 'green',
    coreIdea:
      'A thread is the basic unit of CPU utilization. Sibling threads share Code, Data, Heap & FDs, keeping only PC, Registers & Call Stack private.',
    diagramId: 'hd-process-vs-thread',
    panels: [
      { title: '4 Core Benefits', tone: 'blue', doodle: 'check', bullets: ['1. Responsiveness (UI never freezes).', '2. Resource Sharing (no explicit shmget).', '3. Economy (cheap vs fork()).', '4. Scalability (true multicore speed).'] },
      { title: 'Why Switching Is Fast', tone: 'orange', doodle: 'bolt', bullets: ['Same process → CR3 page table UNCHANGED.', 'No TLB flush! Zero memory copy!'] },
    ],
    takeaway: 'Private per thread: TID, PC, Registers, Stack. Shared: Text, Data, Heap, Open Files & Sockets!',
  },

  // Lesson 06 — 2 sheets
  {
    id: 'vn-u02-l06-a',
    lessonId: 'os-u02-l06',
    unitNumber: 'Unit 02',
    lessonNumber: '06',
    title: 'User-Level (ULT) vs. Kernel-Level (KLT)',
    conceptTag: 'Thread Types',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'ULTs switch purely in user space (fast, no trap) but stall entirely on 1 blocking syscall and cannot span CPU cores.',
    comparison: {
      title: 'ULT vs. KLT Key Differences',
      leftTitle: 'User-Level (ULT)',
      leftTone: 'purple',
      rightTitle: 'Kernel-Level (KLT)',
      rightTone: 'green',
      rows: [
        { label: 'Managed By', left: 'User library (Mode 1)', right: 'OS Kernel directly' },
        { label: 'Switch Speed', left: 'Blazing (no trap)', right: 'Slower (syscall switch)' },
        { label: '1 Blocking Syscall', left: 'FREEZES whole process!', right: 'Other threads keep running ✓' },
        { label: 'Multicore Parallel?', left: 'No (1 core max)', right: 'Yes — true SMP ✓' },
      ],
    },
    takeaway: 'ULT = fast single-core switching; KLT = true multicore parallelism + independent blocking!',
  },
  {
    id: 'vn-u02-l06-b',
    lessonId: 'os-u02-l06',
    unitNumber: 'Unit 02',
    lessonNumber: '06',
    title: 'Multithreading Models: N:1, 1:1 & M:N',
    conceptTag: 'User→Kernel Mapping',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'Mapping models bridge lightweight user tasks onto kernel-schedulable threads.',
    diagramId: 'hd-thread-models',
    panels: [
      { title: '1:1 Dominance', tone: 'green', doodle: 'cpu', bullets: ['Linux (NPTL pthreads) & Windows Threads.', 'Full multicore SMP; capped by ulimit.'] },
      { title: 'M:N & Two-Level Hybrid', tone: 'purple', doodle: 'layers', bullets: ['Go goroutines multiplex M tasks on N OS threads.', 'Two-level pins critical threads 1:1.'] },
    ],
    takeaway: 'Sketch the User/Kernel boundary line clearly when drawing N:1, 1:1, and M:N in exams!',
  },

  // Lesson 07 — 1 sheet
  {
    id: 'vn-u02-l07-a',
    lessonId: 'os-u02-l07',
    unitNumber: 'Unit 02',
    lessonNumber: '07',
    title: 'CPU–I/O Burst Cycle, Queues & Dispatcher',
    conceptTag: 'Scheduling Foundations',
    tone: 'blue',
    marker: 'yellow',
    coreIdea:
      'Programs alternate CPU & I/O bursts (always ending in a short CPU burst). Scheduler picks WHO runs; Dispatcher performs HOW.',
    diagramId: 'hd-cpu-io-burst',
    panels: [
      { title: 'Scheduler vs Dispatcher', tone: 'orange', doodle: 'gear', bullets: ['Scheduler = Policy brain (picks next PCB).', 'Dispatcher = Muscle (context switch + Mode 1 + jump PC).'] },
      { title: 'Dispatch Latency', tone: 'purple', doodle: 'clock', bullets: ['Time from stopping old task → 1st instr of new task.', 'Keep tiny for interactive & real-time OS!'] },
    ],
    takeaway: 'Balance CPU-bound (long math bursts) + I/O-bound (tiny CPU, frequent waits) so neither CPU nor Disk sits idle!',
  },

  // Lesson 08 — 1 sheet
  {
    id: 'vn-u02-l08-a',
    lessonId: 'os-u02-l08',
    unitNumber: 'Unit 02',
    lessonNumber: '08',
    title: 'Three Schedulers & Objectives',
    conceptTag: 'Long • Medium • Short Term',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'Scheduling decisions split across three timescales to balance admission mix, RAM pressure, and millisecond CPU allocation.',
    diagramId: 'hd-three-schedulers',
    panels: [
      { title: 'Core Objectives', tone: 'blue', doodle: 'chart', bullets: ['Batch: max Throughput, min TAT.', 'Interactive: min Response Time.', 'Real-Time: meet hard deadlines.'] },
      { title: 'Thrashing Warning', tone: 'orange', doodle: 'alert', bullets: ['Raising Degree of Multiprogramming too high causes thrashing!', 'Medium-Term Swapper fixes it via Suspend states.'] },
    ],
    takeaway: 'If Short-Term Scheduler runs every 100 ms and takes 10 ms → 10% CPU wasted before user code even runs!',
  },

  // Lesson 09 — 2 sheets
  {
    id: 'vn-u02-l09-a',
    lessonId: 'os-u02-l09',
    unitNumber: 'Unit 02',
    lessonNumber: '09',
    title: '5 Scheduling Criteria & Master Formulas',
    conceptTag: 'CT • TAT • WT • RT',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'Memorize 3 universal equations — they hold for EVERY scheduling algorithm (preemptive or non-preemptive)!',
    formula: {
      label: 'Universal Scheduling Equations',
      expression: 'TAT = CT − AT   |   WT = TAT − BT   |   RT = FirstStart − AT',
      note: 'CPU Util = (Total Burst / Last CT) × 100%  •  Throughput = Jobs / Total Time',
    },
    panels: [
      { title: 'Maximize', tone: 'green', doodle: 'chart', bullets: ['CPU Utilization (real: 40%–90%).', 'Throughput (jobs finished / sec).'] },
      { title: 'Minimize', tone: 'orange', doodle: 'clock', bullets: ['Turnaround Time (TAT), Waiting Time (WT), Response Time (RT).'] },
    ],
    takeaway: 'Non-preemptive CPU-only: RT == WT. Preemptive (RR/SRTF): RT ≤ WT (starts fast, waits later between slices)!',
  },
  {
    id: 'vn-u02-l09-b',
    lessonId: 'os-u02-l09',
    unitNumber: 'Unit 02',
    lessonNumber: '09',
    title: 'Worked Metrics Trace: RR (q = 2)',
    conceptTag: 'Solved Walkthrough',
    tone: 'orange',
    marker: 'yellow',
    coreIdea:
      'Watch P1 start immediately (RT=0) yet accumulate WT=4 while P2 takes slices [2..4] and [6..8].',
    diagramId: 'hd-gantt-rr2',
    example: {
      title: 'Step Calculations',
      lines: [
        'P1 (AT=0, BT=5): CT=9  →  TAT=9−0=9,  WT=9−5=4,  RT=0−0=0',
        'P2 (AT=1, BT=4): CT=8  →  TAT=8−1=7,  WT=7−4=3,  RT=2−1=1',
      ],
      result: 'Avg TAT = 8.00 ms  •  Avg WT = 3.50 ms  •  Avg RT = 0.50 ms',
    },
    takeaway: 'Never mix up CPU Idle gaps with Process Waiting Time! RT measures ONLY delay until first CPU execution.',
  },

  // Lesson 10 — 2 sheets
  {
    id: 'vn-u02-l10-a',
    lessonId: 'os-u02-l10',
    unitNumber: 'Unit 02',
    lessonNumber: '10',
    title: 'FCFS Scheduling & Variable Arrival Trace',
    conceptTag: 'FIFO Baseline',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'Strict FIFO ready queue: non-preemptive, zero starvation, minimal overhead — tie-breaks by lower PID.',
    diagramId: 'hd-scheduler-queues',
    example: {
      title: 'P1(0,4), P2(1,3), P3(2,1)  →  [0..4 P1 | 4..7 P2 | 7..8 P3]',
      lines: [
        'P1: CT=4, TAT=4, WT=0, RT=0',
        'P2: CT=7, TAT=6, WT=3, RT=3',
        'P3: CT=8, TAT=6, WT=5, RT=5',
      ],
      result: 'Avg TAT = 16/3 = 5.33 ms  •  Avg WT = 8/3 = 2.67 ms',
    },
    takeaway: 'If the first job arrives at AT=3, CPU sits IDLE [0..3], yet that job’s WT is still 0!',
  },
  {
    id: 'vn-u02-l10-b',
    lessonId: 'os-u02-l10',
    unitNumber: 'Unit 02',
    lessonNumber: '10',
    title: 'The Convoy Effect (Why FCFS Hurts UI)',
    conceptTag: 'FCFS Bottleneck',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'One long CPU-bound job (24 ms) ahead of short I/O jobs (3 ms, 3 ms) forces every short job to pile up behind it.',
    diagramId: 'hd-gantt-fcfs-convoy',
    panels: [
      { title: 'Why It Kills Utilization', tone: 'orange', doodle: 'alert', bullets: ['Short I/O jobs stall waiting for CPU.', 'I/O devices sit idle, then burst simultaneously!'] },
      { title: 'Fix', tone: 'green', doodle: 'bolt', bullets: ['Preemptive Round Robin or SJF/SRTF.', 'Drops Avg WT from 17.0 → 3.0 ms here!'] },
    ],
    takeaway: 'Convoy Effect = 1 slow truck blocking a highway of sports cars — the classic reason FCFS fails interactive OSes!',
  },

  // Lesson 11 — 2 sheets
  {
    id: 'vn-u02-l11-a',
    lessonId: 'os-u02-l11',
    unitNumber: 'Unit 02',
    lessonNumber: '11',
    title: 'Solved SJF vs. Preemptive SRTF Gantt',
    conceptTag: 'Minimum Avg WT',
    tone: 'green',
    marker: 'green',
    coreIdea:
      'SJF/SRTF provably minimizes Average Waiting Time for a fixed batch. SRTF compares new arrivals against remaining burst (rem), NOT full BT!',
    diagramId: 'hd-gantt-sjf-srtf',
    example: {
      title: 'SRTF Metrics: P1(0,7), P2(2,4), P3(4,1), P4(5,4)',
      lines: [
        'P1: CT=16, TAT=16, WT=9, RT=0   |   P2: CT=7, TAT=5, WT=1, RT=0',
        'P3: CT=5,  TAT=1,  WT=0, RT=0   |   P4: CT=11, TAT=6, WT=2, RT=2',
      ],
      result: 'SJF Avg WT = 4.00 ms  vs.  SRTF Avg WT = 3.00 ms (Optimal!)',
    },
    takeaway: 'At t=2, P2(4) < P1 rem(5) → preempt! At t=4, P3(1) < P2 rem(2) → preempt!',
  },
  {
    id: 'vn-u02-l11-b',
    lessonId: 'os-u02-l11',
    unitNumber: 'Unit 02',
    lessonNumber: '11',
    title: 'Burst Prediction & Starvation Trap',
    conceptTag: 'Exponential Averaging',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'OS kernels cannot read the future! They predict the next CPU burst τ_{n+1} using exponential smoothing of past measured bursts t_n.',
    formula: {
      label: 'Exponential Averaging Formula',
      expression: 'τ_{n+1} = α · t_n + (1 − α) · τ_n     (0 ≤ α ≤ 1)',
      note: 'α = 0 ignores recent burst  •  α = 1 uses only last burst  •  α = 0.5 balances both!',
    },
    panels: [
      { title: 'Drawback 1: Prediction', tone: 'blue', doodle: 'bulb', bullets: ['Exact true optimal SJF is impractical without profiling.'] },
      { title: 'Drawback 2: Starvation', tone: 'purple', doodle: 'alert', bullets: ['Endless stream of short jobs starves long jobs forever.', 'Fix: Aging (boost waiting job priority slowly).'] },
    ],
    takeaway: 'SJF wins average waiting time theoretically; Aging cures starvation practically!',
  },

  // Lesson 12 — 2 sheets
  {
    id: 'vn-u02-l12-a',
    lessonId: 'os-u02-l12',
    unitNumber: 'Unit 02',
    lessonNumber: '12',
    title: 'Round Robin (q = 4) Solved Gantt Trace',
    conceptTag: 'Circular Time-Slice Queue',
    tone: 'purple',
    marker: 'yellow',
    coreIdea:
      'Every ready job gets a fixed time quantum q (10–100 ms). New arrivals entering during or at t=end enter the queue tail BEFORE the rotated job!',
    diagramId: 'hd-gantt-rr4',
    example: {
      title: 'Queue Trace: P1(0,5), P2(1,3), P3(2,1), P4(3,2), q = 4',
      lines: [
        't=0..4: P1 runs (rem=1); P2, P3, P4 arrived → Q=[P2, P3, P4, P1]',
        't=4..7: P2 done • t=7..8: P3 done • t=8..10: P4 done • t=10..11: P1 done',
      ],
      result: 'Avg TAT = 7.50 ms  •  Avg WT = 4.75 ms  •  Avg RT = 3.25 ms',
    },
    takeaway: 'Always write BOTH the Gantt chart AND Ready Queue snapshots in RR exams!',
  },
  {
    id: 'vn-u02-l12-b',
    lessonId: 'os-u02-l12',
    unitNumber: 'Unit 02',
    lessonNumber: '12',
    title: 'Tuning the Time Quantum (q)',
    conceptTag: 'Responsiveness vs Overhead',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'Picking q too big breaks interactivity; picking q too tiny wastes CPU on endless PCB context switches.',
    panels: [
      { title: 'If q → ∞ (Huge)', tone: 'blue', doodle: 'clock', bullets: ['Jobs finish inside their 1st slice.', 'RR degenerates identically into FCFS!'] },
      { title: 'If q → 0 (Tiny)', tone: 'orange', doodle: 'alert', bullets: ['Great initial response, brutal switch overhead.', 'CPU spends time swapping PCBs, not computing!'] },
      { title: 'Rule of Thumb', tone: 'green', doodle: 'check', bullets: ['~80% of CPU bursts should finish inside 1 single quantum (10–100 ms).'] },
    ],
    takeaway: 'RR guarantees ZERO starvation and crisp interactive Response Time — if q keeps switch overhead ~1–5%!',
  },

  // Lesson 13 — 1 sheet
  {
    id: 'vn-u02-l13-a',
    lessonId: 'os-u02-l13',
    unitNumber: 'Unit 02',
    lessonNumber: '13',
    title: 'Preemptive vs. Non-Preemptive Scheduling',
    conceptTag: '4 Decision Points',
    tone: 'orange',
    marker: 'yellow',
    coreIdea:
      'Scheduling happens at 4 state transitions: (#1) Run→Wait, (#2) Run→Ready, (#3) Wait→Ready, (#4) Run→Exit.',
    diagramId: 'hd-preemptive-events',
    panels: [
      { title: 'Safety & Locks Cost', tone: 'purple', doodle: 'lock', bullets: ['Preemption mid-update creates race conditions!', 'Kernels need mutexes/spinlocks (Unit 03).'] },
      { title: 'Classic Examples', tone: 'blue', doodle: 'check', bullets: ['Non-Preempt: FCFS, SJF, NP Priority.', 'Preempt: SRTF, RR, MLFQ, Linux, Windows.'] },
    ],
    takeaway: 'Start every exam answer with events #1–#4: Non-Preemptive = {#1, #4} | Preemptive = {#1, #2, #3, #4}!',
  },

  // Lesson 14 — 1 sheet
  {
    id: 'vn-u02-l14-a',
    lessonId: 'os-u02-l14',
    unitNumber: 'Unit 02',
    lessonNumber: '14',
    title: 'Multiprocessor SMP, Affinity & NUMA',
    conceptTag: 'Multi-Core Scheduling',
    tone: 'green',
    marker: 'green',
    coreIdea:
      'Multi-core scheduling balances two opposing forces: Processor Affinity keeps caches warm, while Load Balancing keeps idle cores busy.',
    diagramId: 'hd-smp-affinity',
    panels: [
      { title: 'AMP vs. SMP', tone: 'blue', doodle: 'cpu', bullets: ['AMP: 1 master core schedules slaves (bottleneck!).', 'SMP: every core schedules itself (per-core queues).'] },
      { title: 'Affinity & NUMA', tone: 'green', doodle: 'memory', bullets: ['Soft Affinity: tries same core; Hard: pinned mask.', 'NUMA: run thread on node owning its DRAM bank.'] },
    ],
    takeaway: 'Push migration pushes excess from busy cores; Pull migration (Work Stealing) lets idle cores grab tasks!',
  },

  // Lesson 15 — 2 sheets
  {
    id: 'vn-u02-l15-a',
    lessonId: 'os-u02-l15',
    unitNumber: 'Unit 02',
    lessonNumber: '15',
    title: 'Real-Time Periodic Tasks: RM vs. EDF',
    conceptTag: 'Static vs. Dynamic Deadlines',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'Hard RTOS judges correctness by meeting deadlines strictly. RM assigns fixed priority ∝ 1/Period; EDF picks nearest absolute deadline dynamically.',
    formula: {
      label: 'CPU Utilization & Liu–Layland RM Bound',
      expression: 'U = Σ (C_i / P_i)   |   RM Safe Bound: n · (2^(1/n) − 1) → 69.3% (ln 2)',
      note: 'n=2 RM bound ≈ 82.8%  •  EDF can schedule up to U ≤ 1.0 (100%!) on 1 core!',
    },
    panels: [
      { title: 'Hard vs Soft RTOS', tone: 'purple', doodle: 'shield', bullets: ['Hard: 1 miss = catastrophe (airbag, pacemaker).', 'Soft: occasional miss OK (video/audio stream).'] },
      { title: 'Core Advantage', tone: 'green', doodle: 'clock', bullets: ['EDF handles aperiodic bursts & reaches 100% CPU.', 'RM is simpler static priority in hardware.'] },
    ],
    takeaway: 'If U > 1.0, NO single-core scheduler can meet all deadlines! Below 1.0, EDF is theoretically optimal.',
  },
  {
    id: 'vn-u02-l15-b',
    lessonId: 'os-u02-l15',
    unitNumber: 'Unit 02',
    lessonNumber: '15',
    title: 'Proof: RM Fails While EDF Succeeds',
    conceptTag: 'Classic MAKAUT Numerical',
    tone: 'orange',
    marker: 'yellow',
    coreIdea:
      'T1 (P=50, C=25, U=0.50) + T2 (P=80, C=35, U=0.4375) → Total U = 93.75% (exceeds RM’s 82.8% bound!).',
    diagramId: 'hd-gantt-rm-edf',
    takeaway: 'At t=50, T2’s deadline (80) beats T1’s new deadline (100) — so EDF keeps T2 running [50..60] and meets ALL deadlines!',
  },
];
