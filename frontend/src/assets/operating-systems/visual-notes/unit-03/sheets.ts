import type { VisualNoteSheet } from '../types';

export const UNIT_03_SHEETS: VisualNoteSheet[] = [
  // Lesson 01 — 2 sheets
  {
    id: 'vn-u03-l01-a',
    lessonId: 'os-u03-l01',
    unitNumber: 'Unit 03',
    lessonNumber: '01',
    title: 'Two IPC Models & Race Conditions',
    conceptTag: 'Shared Memory vs Message Passing',
    tone: 'blue',
    marker: 'yellow',
    coreIdea:
      'Cooperating processes communicate via Shared Memory (direct RAM speed, dev sync burden) or Message Passing (kernel syscall per msg, safer).',
    diagramId: 'hd-race-counter',
    comparison: {
      title: 'Shared Memory vs. Message Passing',
      leftTitle: 'Shared Memory (shmget/mmap)',
      leftTone: 'green',
      rightTitle: 'Message Passing (pipe/socket)',
      rightTone: 'blue',
      rows: [
        { label: 'Kernel Role', left: 'Setup once, then zero trap', right: 'Syscall on every send/recv' },
        { label: 'Speed', left: 'Fastest for big data', right: 'Higher copy overhead' },
        { label: 'Sync Burden', left: 'Programmer locks shared data', right: 'Kernel handles buffers' },
      ],
    },
    takeaway: 'counter++ compiles to 3 steps (load → add → store)! Arbitrary interleaving creates Lost Updates (Race Condition).',
  },
  {
    id: 'vn-u03-l01-b',
    lessonId: 'os-u03-l01',
    unitNumber: 'Unit 03',
    lessonNumber: '01',
    title: 'Critical Section: 3 Mandatory Criteria',
    conceptTag: 'M • P • B Proof Rules',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'Any valid Critical Section solution MUST satisfy ALL three properties — missing even one breaks correctness or fairness!',
    panels: [
      { number: '1', title: 'Mutual Exclusion', tone: 'purple', doodle: 'lock', bullets: ['At most ONE process inside its CS at any instant.'] },
      { number: '2', title: 'Progress', tone: 'orange', doodle: 'bolt', bullets: ['If CS is empty, ONLY non-remainder contenders pick next — no endless delay!'] },
      { number: '3', title: 'Bounded Waiting', tone: 'green', doodle: 'clock', bullets: ['Finite limit on how many times peers enter ahead of waiting Pi (no starvation).'] },
    ],
    takeaway: 'Always remember the 4 code regions: Entry → Critical Section → Exit → Remainder!',
  },

  // Lesson 02 — 1 sheet
  {
    id: 'vn-u03-l02-a',
    lessonId: 'os-u03-l02',
    unitNumber: 'Unit 03',
    lessonNumber: '02',
    title: 'Atomic Hardware Locks: TSL & CAS',
    conceptTag: 'Hardware Synchronization',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'Disabling interrupts fails on multi-core CPUs. Hardware provides indivisible Read-Modify-Write (RMW) instructions locking the memory bus cleanly.',
    diagramId: 'hd-hw-tsl-cas',
    panels: [
      { title: 'Why Basic Spinlocks Fall Short', tone: 'purple', doodle: 'alert', bullets: ['Naive TSL/CAS satisfy ME + Progress, NOT Bounded Waiting.', 'Spinning burns 100% CPU (Priority Inversion hazard!).'] },
      { title: 'When to Use Spinlocks', tone: 'green', doodle: 'check', bullets: ['Multi-core kernel locks held ONLY microseconds.', 'Otherwise sleep using mutex/semaphore!'] },
    ],
    takeaway: 'CAS (LOCK CMPXCHG) powers lock-free atomics (std::atomic, Java AtomicInteger); never trust plain C while(lock)!',
  },

  // Lesson 03 — 2 sheets
  {
    id: 'vn-u03-l03-a',
    lessonId: 'os-u03-l03',
    unitNumber: 'Unit 03',
    lessonNumber: '03',
    title: "Strict Alternation vs. Peterson's Solution",
    conceptTag: 'Software 2-Process Lock',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'Strict Alternation (turn only) violates Progress whenever P0 lingers in Remainder. Peterson adds flag[2] intent + polite turn = j!',
    diagramId: 'hd-peterson',
    panels: [
      { title: '1. Mutual Exclusion Proof', tone: 'purple', doodle: 'shield', bullets: ['Both need flag=true, yet turn holds 0 OR 1 — never both! Last writer spins.'] },
      { title: '2. Progress & 3. Bounded Wait', tone: 'green', doodle: 'check', bullets: ['If Pj idle (flag[j]=false), Pi enters immediately!', 'Re-entering Pj sets turn=i → Pi waits ≤ 1 turn!'] },
    ],
    takeaway: 'Modern out-of-order CPUs need a memory barrier (__sync_synchronize())! Setting turn=i selfishly breaks ME!',
  },

  // Lesson 04 — 1 sheet
  {
    id: 'vn-u03-l04-a',
    lessonId: 'os-u03-l04',
    unitNumber: 'Unit 03',
    lessonNumber: '04',
    title: 'Producer–Consumer & Lost Wakeup Bug',
    conceptTag: 'Bounded Buffer [0..N−1]',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'Circular buffer of N slots needs 3 guarantees: no overflow (count==N), no underflow (count==0), and exclusive index updates.',
    diagramId: 'hd-producer-consumer',
    flow: {
      title: 'How Naive sleep()/wakeup() Deadlocks Forever',
      steps: [
        { label: 'C sees count==0', detail: 'Preempted!', tone: 'orange' },
        { label: 'P inserts item', detail: 'count: 0 → 1', tone: 'blue' },
        { label: 'wakeup(C) LOST', detail: 'C not asleep yet!', tone: 'purple' },
        { label: 'C calls sleep()', detail: 'Forever stuck!', tone: 'orange' },
      ],
    },
    takeaway: 'A preemption window between checking count==0 and calling sleep() discards wakeup() signals permanently — Semaphores fix this!',
  },

  // Lesson 05 — 2 sheets
  {
    id: 'vn-u03-l05-a',
    lessonId: 'os-u03-l05',
    unitNumber: 'Unit 03',
    lessonNumber: '05',
    title: 'Blocking Semaphores: wait(P) & signal(V)',
    conceptTag: 'Dijkstra (1965)',
    tone: 'green',
    marker: 'green',
    coreIdea:
      'A semaphore remembers past signals inside an atomic integer counter; negative values count exact PCBs sleeping in S.list (zero busy-wait!).',
    diagramId: 'hd-semaphore-queue',
    comparison: {
      title: 'Binary vs. Counting Semaphore',
      leftTitle: 'Binary (0 or 1)',
      leftTone: 'purple',
      rightTitle: 'Counting (≥ 0 / int)',
      rightTone: 'green',
      rows: [
        { label: 'Primary Role', left: 'Mutual exclusion (mutex)', right: 'N resource instances (slots)' },
        { label: 'Who Signals?', left: 'Usually acquiring thread', right: 'Any peer (Prod/Cons)' },
      ],
    },
    takeaway: 'If S.value == −3, exactly 3 processes sleep in S.list! wait() and signal() MUST execute atomically.',
  },
  {
    id: 'vn-u03-l05-b',
    lessonId: 'os-u03-l05',
    unitNumber: 'Unit 03',
    lessonNumber: '05',
    title: 'Producer–Consumer Semaphore Ordering Trap',
    conceptTag: 'empty=N • full=0 • mutex=1',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'Producer runs wait(empty) → wait(mutex) → write → signal(mutex) → signal(full). Consumer mirrors with wait(full) first!',
    panels: [
      { title: 'Why Order Matters!', tone: 'purple', doodle: 'alert', bullets: ['Putting wait(mutex) BEFORE wait(empty) when full:', 'Producer sleeps holding mutex → Consumer blocked → DEADLOCK!'] },
      { title: 'Signal Order Safe?', tone: 'green', doodle: 'check', bullets: ['Swapping signal(full) / signal(mutex) won’t deadlock,', 'though releasing mutex first reduces contention.'] },
    ],
    takeaway: 'Always acquire COUNTING semaphore (empty/full) FIRST, and BINARY mutex SECOND!',
  },

  // Lesson 06 — 2 sheets
  {
    id: 'vn-u03-l06-a',
    lessonId: 'os-u03-l06',
    unitNumber: 'Unit 03',
    lessonNumber: '06',
    title: 'Monitors, Event Counters & Message Passing',
    conceptTag: 'High-Level Synchronization',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'Monitors encapsulate shared state with automatic mutual exclusion (1 active thread). Event Counters grow monotonically (read/advance/await).',
    diagramId: 'hd-monitor-msg',
    panels: [
      { title: 'Hoare vs. Mesa Semantics', tone: 'purple', doodle: 'branch', bullets: ['Hoare: signaler yields immediately (if check OK).', 'Mesa (Java/POSIX): signaler continues → use while(!cond)!'] },
      { title: 'Semaphore vs Condition', tone: 'orange', doodle: 'alert', bullets: ['Semaphore signal() remembers count forever.', 'Condition x.signal() has NO MEMORY (lost if empty)!'] },
    ],
    takeaway: 'In Message Passing: Blocking send + Blocking receive = Rendezvous (zero buffer needed)!',
  },

  // Lesson 07 — 1 sheet
  {
    id: 'vn-u03-l07-a',
    lessonId: 'os-u03-l07',
    unitNumber: 'Unit 03',
    lessonNumber: '07',
    title: 'Readers–Writers & Fair Turnstile Pattern',
    conceptTag: 'Concurrent Read, Exclusive Write',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'Multiple Readers read together safely; Writers need solo access. First Reader locks rw_mutex, last Reader unlocks it!',
    diagramId: 'hd-readers-writers',
    panels: [
      { title: 'Reader Handoff Rules', tone: 'blue', doodle: 'users', bullets: ['mutex=1 protects read_count integer.', 'if (read_count == 1) wait(rw_mutex);', 'if (read_count == 0) signal(rw_mutex);'] },
      { title: 'Writer Starvation Fix', tone: 'orange', doodle: 'shield', bullets: ['Endless overlapping Readers keep read_count > 0!', 'Fix: Fair Turnstile queues new Readers behind waiting Writer.'] },
    ],
    takeaway: 'Graders ALWAYS check exact `read_count == 1` (lock) and `read_count == 0` (unlock) lines + Writer Starvation explanation!',
  },

  // Lesson 08 — 2 sheets
  {
    id: 'vn-u03-l08-a',
    lessonId: 'os-u03-l08',
    unitNumber: 'Unit 03',
    lessonNumber: '08',
    title: 'Dining Philosophers Deadlock & 3 Fixes',
    conceptTag: 'Circular Wait Benchmark',
    tone: 'orange',
    marker: 'yellow',
    coreIdea:
      'All 5 pick Left chopstick[i] simultaneously → every chopstick is 0 → all 5 wait forever for Right chopstick[(i+1)%5]!',
    diagramId: 'hd-dining-philosophers',
    takeaway: 'Deadlock-Free ≠ Starvation-Free! Fast alternating neighbors can starve the middle philosopher — use a Monitor state array to guarantee fairness.',
  },
];
