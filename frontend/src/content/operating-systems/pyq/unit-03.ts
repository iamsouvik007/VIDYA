import type { CanonicalPYQ } from '../types';

export const UNIT_03_PYQS: CanonicalPYQ[] = [
  // ================= Topic 3.1 — Critical Section, Race Condition & Atomicity =================
  {
    id: 'OS-PYQ-U03-001',
    courseId: 'operating-systems',
    unitId: 'unit-03-ipc',
    topicId: 'topic-3-1',
    topicTitle: 'Critical Section, Race Condition and Atomicity',
    lessonId: 'os-u03-l01',
    question: 'The segment of code where a process may change shared variables or write files is called ______.',
    originalWording: 'The segment of code where a process may change shared variables or write files is called ______. [MAKAUT 2025–26, Q1(v)] / What is a critical section? [WBUT short-answer]',
    group: 'A',
    type: 'fill_blank',
    marks: 1,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2025–26', questionNumber: 'Q1(v)', rawLabel: 'MAKAUT 2025–26, Q1(v)' },
      { university: 'WBUT', rawLabel: 'WBUT Short-Answer Collection' },
    ],
    isRepeated: true,
    answer: {
      directAnswer: 'Critical Section (Critical Region)',
      definition: 'A Critical Section is the code segment in which a cooperating process accesses/modifies shared memory, tables, or files.',
      explanation: ['Guarded by an Entry Section (acquire lock) before entering and an Exit Section (release lock) after leaving.'],
      keyPoints: ['Only 1 process per shared resource may execute inside its Critical Section concurrently.'],
      conclusion: 'Isolating shared mutations cleanly prevents concurrent data corruption.',
    },
  },
  {
    id: 'OS-PYQ-U03-002',
    courseId: 'operating-systems',
    unitId: 'unit-03-ipc',
    topicId: 'topic-3-1',
    topicTitle: 'Critical Section, Race Condition and Atomicity',
    lessonId: 'os-u03-l02',
    crossLinkedLessonIds: ['os-u06-l01'],
    question: 'An uninterruptible unit is known as ______.',
    originalWording: 'An uninterruptible unit is known as ______. [MAKAUT 2023–24, Q1(ii)]',
    group: 'A',
    type: 'fill_blank',
    marks: 1,
    isPYQ: true,
    examReferences: [{ university: 'MAKAUT', year: '2023–24', questionNumber: 'Q1(ii)', rawLabel: 'MAKAUT 2023–24, Q1(ii)' }],
    isRepeated: false,
    answer: {
      directAnswer: 'Atomic operation (Atomicity / Atomic instruction)',
      definition: 'An atomic operation executes completely as a single indivisible step from start to finish without visible intermediate interruption or partial state.',
      explanation: ['Hardware instructions like `TestAndSet()` and `CompareAndSwap()` execute atomically across memory buses.'],
      keyPoints: ['Semaphore wait() and signal() must themselves execute atomically inside the kernel.'],
      conclusion: 'Atomicity underpins all correct software synchronization.',
    },
  },
  {
    id: 'OS-PYQ-U03-003',
    courseId: 'operating-systems',
    unitId: 'unit-03-ipc',
    topicId: 'topic-3-1',
    topicTitle: 'Critical Section, Race Condition and Atomicity',
    lessonId: 'os-u03-l01',
    question: 'Several processes access the same data concurrently and the outcome depends on the order of access. This is called ______.',
    originalWording: 'Several processes access the same data concurrently and the outcome depends on the order of access. This is called ______. [MAKAUT 2022–23, Q1(v)] / What is a race condition? / What is mutual exclusion? [WBUT short-answer]',
    group: 'A',
    type: 'fill_blank',
    marks: 1,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2022–23', questionNumber: 'Q1(v)', rawLabel: 'MAKAUT 2022–23, Q1(v)' },
      { university: 'WBUT', rawLabel: 'WBUT Short-Answer Collection' },
    ],
    isRepeated: true,
    answer: {
      directAnswer: 'Race Condition',
      definition: 'A Race Condition occurs when concurrent processes read/write shared mutable data unsynchronized and final correctness hinges non-deterministically on scheduling order.',
      explanation: ['Example: Concurrent `counter++` and `counter--` yield 4, 5, or 6 depending on assembly load/store interleavings.'],
      keyPoints: ['Cured by enforcing Mutual Exclusion across Critical Sections.'],
      conclusion: 'Synchronization eliminates execution-order non-determinism cleanly.',
    },
  },
  {
    id: 'OS-PYQ-U03-004',
    courseId: 'operating-systems',
    unitId: 'unit-03-ipc',
    topicId: 'topic-3-1',
    topicTitle: 'Critical Section, Race Condition and Atomicity',
    lessonId: 'os-u03-l01',
    question: 'Explain the three mandatory conditions for achieving mutual exclusion (solving the Critical Section Problem), and solve it using semaphores.',
    originalWording: 'Explain the conditions for achieving mutual exclusion. (5 marks) [MAKAUT 2023–24, Q4] / Explain the Critical Section Problem and solve it using semaphores. [WBUT 2018 CS; 2019 CS] / What are the conditions for mutual exclusion? [WBUT short-answer]',
    group: 'B',
    type: 'five_mark',
    marks: 5,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2023–24', questionNumber: 'Q4', rawLabel: 'MAKAUT 2023–24, Q4' },
      { university: 'WBUT', year: '2018', branch: 'CS', rawLabel: 'WBUT 2018 CS' },
      { university: 'WBUT', year: '2019', branch: 'CS', rawLabel: 'WBUT 2019 CS' },
      { university: 'WBUT', rawLabel: 'WBUT Short-Answer Collection' },
    ],
    isRepeated: true,
    diagramId: 'critical-section-race',
    answer: {
      definition: 'Any valid solution to the Critical Section Problem must coordinate cooperating processes around shared variables using Entry and Exit protocols while strictly satisfying three mathematical requirements: Mutual Exclusion, Progress, and Bounded Waiting.',
      memoryTrick: 'Remember "M-P-B": Mutual Exclusion (Safety: max 1 inside), Progress (Liveness: no endless deadlock outside CS), Bounded Waiting (Fairness: no starvation).',
      sections: [
        {
          heading: '2. Code Structure of a Critical Section Process',
          badge: 'Framework',
          paragraphs: [
            'Every process follows four zones: Entry Section (requests lock) -> Critical Section (updates shared data) -> Exit Section (releases lock) -> Remainder Section (unrelated local code).',
          ],
        },
        {
          heading: '3. Three Mandatory Requirements (with Simple Meanings)',
          badge: '5-Mark Core',
          numberedPoints: [
            'Mutual Exclusion: If process `P_i` is executing inside its Critical Section, NO other process can execute inside its Critical Section at that same time.',
            'Progress: If NO process is currently inside its Critical Section and some processes want to enter, ONLY those processes not inside their Remainder Sections may participate in deciding who enters next—and that selection cannot be postponed indefinitely.',
            'Bounded Waiting: There exists a strict finite upper limit (`bound k`) on the number of times other processes can enter their Critical Sections after `P_i` makes an entry request and before `P_i` is granted access—preventing Starvation.',
          ],
        },
        {
          heading: '4. Solving the Critical Section Problem Using Semaphores',
          badge: 'Solution',
          paragraphs: [
            'Initialize a binary semaphore `mutex = 1`. Before entering the Critical Section each process executes `wait(&mutex)` (which atomically checks `mutex > 0`, decrements to `0`, or sleeps if `0`). On leaving, it invokes `signal(&mutex)` (`0 -> 1`, waking one waiting process).',
          ],
        },
      ],
      explanation: [
        'Satisfies safety, deadlock freedom, and starvation prevention without assuming relative CPU execution speeds.',
      ],
      codeBlock: {
        lang: 'c',
        code: `semaphore mutex = 1; // Shared binary semaphore initialized to 1

do {
    wait(&mutex);          // Entry Section: lock acquired
    /* --- Critical Section: safely update shared resource --- */
    signal(&mutex);        // Exit Section: lock released
    /* --- Remainder Section --- */
} while (1);`,
      },
      keyPoints: [
        'Mutual Exclusion guarantees correctness; Progress prevents deadlock outside CS; Bounded Waiting prevents starvation.',
        'Assumes zero relative timing assumptions between CPU cores.',
      ],
      examTip: 'Draw the 4-zone box (`Entry -> CS -> Exit -> Remainder`) + write exact formal definitions of M-P-B + attach the 7-line `wait(&mutex) ... signal(&mutex)` code for full 5 marks.',
      conclusion: 'Semaphores provide the simplest kernel-supported solution when `wait()` uses FIFO wakeups to ensure Bounded Waiting.',
    },
  },
  {
    id: 'OS-PYQ-U03-005',
    courseId: 'operating-systems',
    unitId: 'unit-03-ipc',
    topicId: 'topic-3-1',
    topicTitle: 'Critical Section, Race Condition and Atomicity',
    lessonId: 'os-u03-l06',
    crossLinkedLessonIds: ['os-u03-l01'],
    question: 'Define the critical section; explain mechanisms to control access; explain how monitors guarantee mutual exclusion.',
    originalWording: 'Define the critical section; explain mechanisms to control access; explain how monitors guarantee mutual exclusion. (3+4+8 marks) [MAKAUT 2022–23, Q10; WBUT 2022]',
    group: 'C',
    type: 'multi_part',
    marks: 15,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2022–23', questionNumber: 'Q10', rawLabel: 'MAKAUT 2022–23, Q10' },
      { university: 'WBUT', year: '2022', rawLabel: 'WBUT 2022' },
    ],
    isRepeated: true,
    diagramId: 'monitors-message-passing',
    answer: {
      definition: 'A 15-mark progressive synchronization blueprint (`3 + 4 + 8 marks`): from Critical Section shared-resource boundaries -> Low-level software/hardware locks -> High-level compiler-enforced Monitors.',
      memoryTrick: 'Monitor = Shared Data + Procedures + Automatic Entry Mutex Lock + Condition Variables (wait / signal).',
      explanation: ['Divided strictly into `(a) 3 marks`, `(b) 4 marks`, and `(c) 8 marks` matching MAKAUT 2022–23 Q10.'],
      subparts: [
        {
          label: '(a) Critical Section Definition & Structure',
          marks: 3,
          definition: 'A Critical Section is the segment of code inside a cooperating process where shared variables, memory buffers, tables, or files are modified.',
          content: [
            '1. Four Execution Regions: Entry Section (permission request) -> Critical Section (shared mutation) -> Exit Section (release lock) -> Remainder Section (private local execution).',
            '2. Need: Prevents non-deterministic Race Conditions when preemptive context switching interleaves two processes reading and writing the same address.',
            '3. Three Conditions: Any valid control mechanism must satisfy Mutual Exclusion, Progress, and Bounded Waiting.',
          ],
        },
        {
          label: '(b) Mechanisms to Control Access to Critical Sections',
          marks: 4,
          content: [
            '1. Pure Software Solutions: Strict Alternation (`turn`), **Peterson’s Two-Process Algorithm** (`flag[2] + turn`) guaranteeing M-P-B without special hardware.',
            '2. Hardware Atomic Instructions: Single-core Interrupt Disabling (`cli/sti`), or SMP atomic read-modify-write instructions `TestAndSet()` and `CompareAndSwap()` (`CAS`).',
            '3. Kernel Blocking Synchronization Primitives: **Mutex Locks** (binary ownership lock) and **Semaphores** (`wait()/signal()` with FIFO PCB wait queues eliminating busy-wait spin waste).',
          ],
        },
        {
          label: '(c) How Monitors Guarantee Mutual Exclusion & Condition Synchronization',
          marks: 8,
          definition: 'A Monitor is a high-level language Abstract Data Type (ADT) encapsulating shared private state variables together with public procedures that execute under compiler-enforced mutual exclusion.',
          sections: [
            {
              heading: '1. Why Semaphores Needed Monitors',
              badge: 'Motivation',
              bullets: [
                'If a programmer swaps `wait(mutex)` / `signal(mutex)` order or forgets one `signal(mutex)` on an early `return`, raw semaphores deadlock silently.',
                'Monitors move lock acquisition/release into the **compiler & runtime**, preventing human locking mistakes.',
              ],
            },
            {
              heading: '2. How Mutual Exclusion Is Guaranteed Automatically',
              badge: 'Mechanism',
              numberedPoints: [
                'Implicit Compiler Lock: The monitor permits **AT MOST ONE thread** to be actively executing inside ANY monitor procedure at any instant.',
                'Entry Queue: If Thread A is running inside Monitor `M`, and Thread B invokes any procedure of `M`, Thread B is automatically suspended on `M`’s Entry Queue until A exits or waits.',
                'Private State Encapsulation: Shared internal variables cannot be accessed directly from outside procedures—every mutation MUST pass through the single-thread monitor gate.',
              ],
            },
            {
              heading: '3. Condition Variables (`x.wait()` and `x.signal()`)',
              badge: 'Synchronization',
              numberedPoints: [
                '`x.wait()`: Releases the monitor entry lock atomically and suspends the calling thread on Condition Queue `x`—preventing self-deadlock while awaiting e.g. `bufferNotFull`.',
                '`x.signal()`: Resumes exactly one waiting thread from queue `x` (or does nothing if `x` is empty).',
                'Hoare vs. Mesa Semantics: In Hoare semantics the signaler pauses immediately so the awakened thread runs first (`if (!cond) wait()`); in practical **Mesa semantics** (Java/POSIX/C++), the awakened waiter moves back to the Entry Queue and re-checks via `while (!cond) wait()`.',
              ],
            },
          ],
          content: [],
          codeBlock: {
            lang: 'c',
            code: `monitor BoundedBuffer {
    int buf[N], count = 0, in = 0, out = 0;
    condition notFull, notEmpty;

    void put(int item) {
        while (count == N) notFull.wait();   // Releases monitor lock atomically
        buf[in] = item; in = (in + 1) % N; count++;
        notEmpty.signal();                   // Wakes waiting consumer
    }
    int get(void) {
        while (count == 0) notEmpty.wait();
        int item = buf[out]; out = (out + 1) % N; count--;
        notFull.signal();
        return item;
    }
}`,
          },
        },
      ],
      keyPoints: [
        'For 15 marks, explicitly contrast Entry Queue (entering monitor) vs Condition Queues (`wait()`).',
        'Include Hoare vs Mesa distinction (`while (!cond)` re-check).',
      ],
      examTip: 'Draw the Monitor box (Shared Data + Procedures + Entry Queue + Condition Queues `x`, `y`) alongside Subpart (c) to score 14–15/15.',
      conclusion: 'Monitors combine encapsulated data abstraction with compiler-verified single-thread execution, drastically reducing deadlock bugs compared to raw semaphores.',
    },
  },

  // ================= Topic 3.2 — Hardware Solutions, Strict Alternation & Peterson =================
  {
    id: 'OS-PYQ-U03-006',
    courseId: 'operating-systems',
    unitId: 'unit-03-ipc',
    topicId: 'topic-3-2',
    topicTitle: "Hardware Solutions, Strict Alternation and Peterson's Solution",
    lessonId: 'os-u03-l03',
    question: 'Prove that the Dekker-Peterson solution (and Peterson’s Algorithm) ensures mutual exclusion.',
    originalWording: 'Prove that the Dekker-Peterson solution ensures mutual exclusion. (5 marks) [MAKAUT 2025–26, Q6; MAKAUT 2022–23, Q5] / Explain Peterson’s Algorithm. [WBUT 2012 CS; 2014 IT]',
    group: 'B',
    type: 'five_mark',
    marks: 5,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2025–26', questionNumber: 'Q6', rawLabel: 'MAKAUT 2025–26, Q6' },
      { university: 'MAKAUT', year: '2022–23', questionNumber: 'Q5', rawLabel: 'MAKAUT 2022–23, Q5' },
      { university: 'WBUT', year: '2012', branch: 'CS', rawLabel: 'WBUT 2012 CS' },
      { university: 'WBUT', year: '2014', branch: 'IT', rawLabel: 'WBUT 2014 IT' },
    ],
    isRepeated: true,
    requiresVerification: true,
    verificationNote: 'Source Clarification Required: MAKAUT papers print "Dekker-Peterson solution", conflating two historically distinct 2-process software mutex algorithms (Dekker 1965 uses nested retry fallback vs Peterson 1981 simplified 2-variable protocol). Verify the question paper if writing strictly about Dekker vs Peterson; below preserves both proofs clearly without merging them falsely.',
    diagramId: 'peterson-trace',
    answer: {
      definition: "Peterson's Algorithm (1981) and Dekker's Algorithm (1965) are classic pure-software two-process solutions to the Critical Section Problem using shared variables (`flag[2]` and `turn`) without requiring atomic hardware Read-Modify-Write instructions.",
      memoryTrick: 'Peterson 2 lines: "Raise my flag (`flag[i] = true`), Politely yield turn (`turn = j`), Spin ONLY if neighbor wants it AND it’s their turn!"',
      sections: [
        {
          heading: '2. Peterson’s Entry & Exit Protocol (Processes P0 & P1)',
          badge: 'Algorithm',
          numberedPoints: [
            '`flag[i] = true;` — Process `P_i` announces its intention to enter the Critical Section.',
            '`turn = j;` (where `j = 1 - i`) — `P_i` politely yields priority turn to partner `P_j`.',
            '`while (flag[j] && turn == j);` — `P_i` waits ONLY if `P_j` ALSO wants in AND `turn` currently belongs to `P_j`.',
            'On Exit: `flag[i] = false;` — `P_i` clears its intent flag.',
          ],
        },
        {
          heading: '3. Formal Proof of Mutual Exclusion (By Contradiction)',
          badge: '5-Mark Proof',
          numberedPoints: [
            'Assume for contradiction that BOTH `P0` and `P1` are inside their Critical Sections simultaneously.',
            'For `P0` to pass its `while`, at its check time either `flag[1] == false` OR `turn == 0`. Similarly for `P1` to enter, either `flag[0] == false` OR `turn == 1`.',
            'Since BOTH processes executed `flag[0] = true` and `flag[1] = true` BEFORE checking their `while` loops, BOTH flags must equal `true` when both are inside (`flag[0] == flag[1] == true`).',
            'Therefore, to exit their loops, `P0` MUST have observed `turn == 0` while `P1` MUST have observed `turn == 1`.',
            'Because `turn` is a single shared variable holding ONLY ONE value (`0` OR `1`) at a time, both processes wrote `turn` sequentially. Whichever process wrote `turn` SECOND (say `P1` wrote `turn = 0`) overwrote it and MUST have evaluated its `while` condition AFTER setting `turn = 0`—seeing `flag[0] == true && turn == 0`! Thus the second writer could NOT exit its `while` loop until the earlier process exited and cleared `flag = false`. Contradiction! Mutual Exclusion holds!',
          ],
        },
        {
          heading: '4. Dekker vs. Peterson Note + Progress / Bounded Waiting',
          badge: 'Clarification',
          bullets: [
            'Progress & Bounded Waiting: Also satisfied—`P_i` sets `turn = j` giving strict FIFO tie-breaking (waiting at most 1 entry turn of `P_j`).',
            'Dekker (1965) Distinction: Unlike Peterson’s simple 3-line Entry, Dekker uses a nested retry loop that temporarily drops `flag[i] = false` while waiting on `turn != i`. Modern CPUs with out-of-order memory stores require memory barriers (`mfence`) for both.',
          ],
        },
      ],
      explanation: [
        'Presents clean code, line-by-line proof by contradiction for Mutual Exclusion, and historical Dekker vs Peterson precision.',
      ],
      codeBlock: {
        lang: 'c',
        code: `// Shared: bool flag[2] = {false, false}; int turn = 0;
// For Process Pi (with peer j = 1 - i):
flag[i] = true;                  // Announce desire to enter
turn = j;                        // Give turn politely to peer
while (flag[j] && turn == j);    // Spin while peer wants it AND has turn
/* --- Critical Section --- */
flag[i] = false;                 // Exit Section`,
      },
      keyPoints: [
        'Write the Proof by Contradiction cleanly in numbered steps (`both enter -> both flags true -> turn cannot equal 0 and 1 simultaneously`).',
      ],
      examTip: 'Include the 7-line Peterson code + the 5-step Proof by Contradiction + 2-line Dekker clarification note to handle the "Dekker-Peterson" wording safely.',
      conclusion: "Peterson's two-variable elegance proves Mutual Exclusion, Progress, and Bounded Waiting rigorously in sequential memory models.",
    },
  },

  // ================= Topic 3.3 — Semaphores, Mutexes & Busy Waiting =================
  {
    id: 'OS-PYQ-U03-007',
    courseId: 'operating-systems',
    unitId: 'unit-03-ipc',
    topicId: 'topic-3-3',
    topicTitle: 'Semaphores, Mutexes and Busy Waiting',
    lessonId: 'os-u03-l05',
    question: 'A binary semaphore has integer values ______; what happens if a non-recursive mutex is locked more than once?',
    originalWording: 'A binary semaphore has integer values ______. [MAKAUT 2025–26, Q1(x)] / What happens if a non-recursive mutex is locked more than once? [MAKAUT 2023–24, Q1(xii); MAKAUT 2022–23, Q1(vii)]',
    group: 'A',
    type: 'fill_blank',
    marks: 1,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2025–26', questionNumber: 'Q1(x)', rawLabel: 'MAKAUT 2025–26, Q1(x)' },
      { university: 'MAKAUT', year: '2022–23', questionNumber: 'Q1(vii)', rawLabel: 'MAKAUT 2022–23, Q1(vii)' },
      { university: 'MAKAUT', year: '2023–24', questionNumber: 'Q1(xii)', rawLabel: 'MAKAUT 2023–24, Q1(xii)' },
    ],
    isRepeated: true,
    answer: {
      directAnswer: '0 and 1; Deadlock (Self-Deadlock / Undefined blocking permanently waiting on itself)',
      definition: 'Binary semaphores range strictly across {0, 1}; re-locking a held non-recursive mutex inside the same thread causes permanent self-deadlock.',
      explanation: ['The thread blocks forever waiting for the lock to unlock—yet IT is the sole thread holding the lock!'],
      keyPoints: ['Recursive mutexes maintain an owner Thread ID + re-entry counter to permit re-locking cleanly.'],
      conclusion: 'Always avoid re-acquiring non-recursive mutexes inside nested helper functions.',
    },
  },
  {
    id: 'OS-PYQ-U03-008',
    courseId: 'operating-systems',
    unitId: 'unit-03-ipc',
    topicId: 'topic-3-3',
    topicTitle: 'Semaphores, Mutexes and Busy Waiting',
    lessonId: 'os-u03-l05',
    question: 'Explain Semaphores (`wait()` and `signal()`) with an example, differentiate Binary vs. Counting Semaphores, and explain busy-waiting problems & solutions.',
    originalWording: 'Explain semaphores with an example. (5 marks) [MAKAUT 2023–24, Q2; WBUT 2023] / Explain how semaphores achieve mutual exclusion. (5 marks) [MAKAUT 2025–26, Q10(a)] / Differentiate Binary Semaphore and Counting Semaphore. [WBUT 2012 IT; 2016 IT; 2018 IT] / Explain problems of busy waiting in semaphores and solutions. [WBUT 2011; 2015 CS; 2018 IT] / Short answers: semaphore, mutex, wait/signal, binary, counting.',
    group: 'B',
    type: 'five_mark',
    marks: 5,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2023–24', questionNumber: 'Q2', rawLabel: 'MAKAUT 2023–24, Q2' },
      { university: 'MAKAUT', year: '2025–26', questionNumber: 'Q10(a)', rawLabel: 'MAKAUT 2025–26, Q10(a)' },
      { university: 'WBUT', year: '2011–2018', rawLabel: 'WBUT Archive (2011–2018 CS/IT)' },
      { university: 'WBUT', year: '2023', rawLabel: 'WBUT 2023' },
    ],
    isRepeated: true,
    diagramId: 'semaphore-internals',
    answer: {
      definition: 'A Semaphore `S` (introduced by Dijkstra) is an integer synchronization variable accessed strictly (after initialization) through two standard atomic operations: `wait(S)` (or `P`) and `signal(S)` (or `V`).',
      memoryTrick: 'P (Proberen = Test) -> wait(S) decrements; V (Verhogen = Increment) -> signal(S) increments. Negative value = exact number of sleeping processes!',
      sections: [
        {
          heading: '2. Atomic Definitions & Achieving Mutual Exclusion',
          badge: '5-Mark Core',
          numberedPoints: [
            '`wait(S)` (`P`): Decrements `S`; if resource unavailable (`S <= 0` in spinlock or `S < 0` in queue model), caller waits until signaled.',
            '`signal(S)` (`V`): Increments `S`, releasing the resource and waking one blocked waiter if any.',
            'Mutual Exclusion Example: Initialize `mutex = 1`. Every process executes `wait(&mutex); /* Critical Section */ signal(&mutex);`. Process A decrements `1 -> 0` and enters; Process B arriving next sees `0` and sleeps until Process A finishes and calls `signal(&mutex)` (`0 -> 1`).',
          ],
        },
        {
          heading: '3. Binary vs. Counting Semaphores',
          badge: 'Comparison',
          bullets: [
            'Binary Semaphore: Value restricted strictly to `0` or `1` (used like a mutex or signaling flag between tasks).',
            'Counting Semaphore: Initialized to `N` (count of identical pool instances like 5 printers or buffer slots); tracks free/waiting counts cleanly.',
          ],
        },
        {
          heading: '4. Problem of Busy Waiting (Spinlock) & Blocking-Queue Solution',
          badge: 'Busy Wait Fix',
          numberedPoints: [
            'Busy-Waiting Flaw: Naive `while (S <= 0);` forces waiting processes to burn 100% CPU looping uselessly—starving productive jobs and stalling single-core systems if the lock holder sits lower in priority.',
            'Solution (Blocking Semaphore with PCB List): Redefine semaphore as `struct { int value; PCB *list; }`. In `wait(S)`: decrement `S->value--; if (S->value < 0) { append PCB to S->list; block(); }`. In `signal(S)`: increment `S->value++; if (S->value <= 0) { pop P from S->list; wakeup(P); }`. Sleeping PCBs consume zero CPU cycles!',
          ],
        },
      ],
      explanation: [
        'Combines atomic wait/signal example, Binary vs Counting comparison, and Busy-Waiting fix via `block()`/`wakeup()`.',
      ],
      table: {
        headers: ['Feature', 'Binary Semaphore', 'Counting Semaphore'],
        rows: [
          ['Allowed Values', 'Strictly `0` and `1`', 'Unrestricted integer domain (starts at `N`)'],
          ['Primary Role', 'Mutual exclusion or task signaling', 'Controlling access to `N` identical resource instances'],
          ['Max Concurrent Inside', 'At most 1 process', 'Up to `N` processes concurrently'],
        ],
      },
      codeBlock: {
        lang: 'c',
        code: `typedef struct { int value; struct pcb *list; } semaphore;

void wait(semaphore *S) {
    S->value--;
    if (S->value < 0) {
        add_to_queue(S->list, current_pcb);
        block(); // Moves Running -> Waiting (zero busy waiting!)
    }
}
void signal(semaphore *S) {
    S->value++;
    if (S->value <= 0) {
        pcb *P = remove_from_queue(S->list);
        wakeup(P); // Moves Waiting -> Ready
    }
}`,
      },
      keyPoints: [
        'Both `wait()` and `signal()` MUST execute atomically inside the kernel (using `cli/sti` or short spinlock on `S` itself).',
        'If `S->value = -3`, exactly 3 processes are asleep on `S->list`.',
      ],
      examTip: 'Present Mutual Exclusion example (`mutex=1`), Binary vs Counting table, and Blocking `wait()/signal()` code to satisfy all MAKAUT & WBUT variants cleanly.',
      conclusion: 'Replacing busy-wait loops with scheduler `block()`/`wakeup()` queues gives semaphores zero-spin efficiency alongside mutual exclusion and counting control.',
    },
  },

  // ================= Topic 3.4, 3.5, 3.6, 3.7, 3.8 =================
  {
    id: 'OS-PYQ-U03-009',
    courseId: 'operating-systems',
    unitId: 'unit-03-ipc',
    topicId: 'topic-3-4',
    topicTitle: 'Producer-Consumer / Bounded-Buffer Problem',
    lessonId: 'os-u03-l04',
    crossLinkedLessonIds: ['os-u03-l05'],
    question: 'The bounded-buffer problem is also known as ______; explain and solve the Producer-Consumer problem using Semaphores.',
    originalWording: 'The bounded-buffer problem is also known as ______. [MAKAUT 2023–24, Q1(vii)] / Explain the Bounded Buffer (Producer-Consumer) Problem using semaphores. [WBUT 2016 CS; 2016 IT; 2019 CS]',
    group: 'C',
    type: 'long_answer',
    marks: 8,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2023–24', questionNumber: 'Q1(vii)', rawLabel: 'MAKAUT 2023–24, Q1(vii)' },
      { university: 'WBUT', year: '2016', branch: 'CS/IT', rawLabel: 'WBUT 2016 CS/IT' },
      { university: 'WBUT', year: '2019', branch: 'CS', rawLabel: 'WBUT 2019 CS' },
    ],
    isRepeated: true,
    diagramId: 'producer-consumer-sem',
    answer: {
      directAnswer: 'Producer-Consumer Problem',
      definition: 'The Bounded-Buffer (also called the Producer-Consumer) Problem models cooperating Producer processes generating items into a fixed-size `N`-slot shared buffer and Consumer processes removing items, requiring both Mutual Exclusion and Buffer-Capacity synchronization.',
      memoryTrick: '3 Semaphores: `mutex = 1` (buffer lock), `empty = N` (free spaces left), `full = 0` (items ready). RULE: Always wait on `empty`/`full` BEFORE `mutex`!',
      sections: [
        {
          heading: '2. Why Naive Solutions Fail (Need for Synchronization)',
          badge: 'Problem Statement',
          numberedPoints: [
            'Buffer Overflow / Underflow: Producer must block when `count == N` (full), and Consumer must block when `count == 0` (empty).',
            'Lost Wakeup Race: If using plain `sleep()/wakeup()`, a consumer checking `count == 0` can get preempted right before sleeping while producer increments `count` and sends a lost `wakeup()`.',
            'Buffer Pointer Corruption: Simultaneous writes to `in`, `out`, and `buffer[]` corrupt indices without mutual exclusion.',
          ],
        },
        {
          heading: '3. Three Semaphores & Roles',
          badge: 'Setup',
          bullets: [
            '`mutex = 1` (Binary): Ensures only 1 producer or consumer touches buffer indices at a time.',
            '`empty = N` (Counting): Counts free slots left (stops Producer when `0`).',
            '`full = 0` (Counting): Counts filled items ready to read (stops Consumer when `0`).',
          ],
        },
        {
          heading: '4. Step-by-Step Working Trace',
          badge: 'Working',
          numberedPoints: [
            'Producer creates `item`, executes `wait(&empty)` (`N -> N-1`; sleeps if full), acquires `wait(&mutex)`, stores `buffer[in]`, releases `signal(&mutex)`, and signals `signal(&full)` (`0 -> 1`).',
            'Consumer executes `wait(&full)` (`1 -> 0`; sleeps if empty), acquires `wait(&mutex)`, extracts `buffer[out]`, releases `signal(&mutex)`, and signals `signal(&empty)` (`N-1 -> N`).',
          ],
        },
      ],
      explanation: [
        'Complete 8-mark Bounded-Buffer explanation + semaphore code + deadlock ordering proof.',
      ],
      codeBlock: {
        lang: 'c',
        code: `// Initialization: semaphore mutex = 1, empty = N, full = 0;
void producer(void) {
    while (1) {
        item nextProduced = produce_item();
        wait(&empty);                 // Wait for a free slot FIRST
        wait(&mutex);                 // Lock buffer exclusively
        buffer[in] = nextProduced;
        in = (in + 1) % N;
        signal(&mutex);               // Unlock buffer
        signal(&full);                // Announce new item available
    }
}

void consumer(void) {
    while (1) {
        wait(&full);                  // Wait for an available item FIRST
        wait(&mutex);                 // Lock buffer exclusively
        item nextConsumed = buffer[out];
        out = (out + 1) % N;
        signal(&mutex);               // Unlock buffer
        signal(&empty);               // Announce slot freed
        consume_item(nextConsumed);
    }
}`,
      },
      commonMistakes: [
        'CRITICAL DEADLOCK BUG: Putting `wait(&mutex)` BEFORE `wait(&empty)` (or `wait(&full)`). If the buffer is full and the Producer enters `mutex` first, the Consumer trying to empty a slot blocks forever on `wait(&mutex)` -> Deadlock!',
      ],
      keyPoints: [
        'Note symmetry invariant: `empty + full` always sums close to `N` (minus active concurrent waiters).',
        'Cures naive `sleep()/wakeup()` Lost Wakeup completely via semaphore counting.',
      ],
      examTip: 'State the 3 semaphore initial values upfront (`mutex=1, empty=N, full=0`), draw the Producer -> Circular Buffer -> Consumer diagram, write clean C code, and explicitly add the deadlock-ordering warning!',
      conclusion: 'Acquiring capacity semaphores (`empty`/`full`) before `mutex` makes Bounded-Buffer execution provably deadlock-free and overflow-safe.',
    },
  },
  {
    id: 'OS-PYQ-U03-010',
    courseId: 'operating-systems',
    unitId: 'unit-03-ipc',
    topicId: 'topic-3-5',
    topicTitle: 'Readers-Writers Problem',
    lessonId: 'os-u03-l07',
    question: 'In the Readers-Writers Problem, ______ are given exclusive access to the shared object. Solve the Readers-Writers Problem using Semaphores.',
    originalWording: 'In the Readers-Writers Problem, ______ are given exclusive access to the shared object. [MAKAUT 2025–26, Q1(xi)] / Explain the Readers-Writers Problem using semaphores. [WBUT 2015 IT; 2018 CS; 2019 CS]',
    group: 'C',
    type: 'long_answer',
    marks: 8,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2025–26', questionNumber: 'Q1(xi)', rawLabel: 'MAKAUT 2025–26, Q1(xi)' },
      { university: 'WBUT', year: '2015', branch: 'IT', rawLabel: 'WBUT 2015 IT' },
      { university: 'WBUT', year: '2018', branch: 'CS', rawLabel: 'WBUT 2018 CS' },
      { university: 'WBUT', year: '2019', branch: 'CS', rawLabel: 'WBUT 2019 CS' },
    ],
    isRepeated: true,
    diagramId: 'readers-writers-sync',
    answer: {
      directAnswer: 'Writers',
      definition: 'The Readers-Writers Problem synchronizes concurrent access to a shared database/file so that multiple Readers may read simultaneously without interference, whereas **Writers** require strictly exclusive access (no concurrent readers or other writers).',
      memoryTrick: 'First Reader locks `rw_mutex`; Middle Readers walk right in; Last Reader unlocks `rw_mutex`; Writers wait alone on `rw_mutex`.',
      sections: [
        {
          heading: '2. Access Rules & Variants',
          badge: 'Problem Rules',
          bullets: [
            'Allowed Concurrently: `(Reader + Reader + ...)` -> Safe (read-only operations never corrupt data).',
            'Forbidden Concurrently: `(Writer + Reader)` or `(Writer + Writer)` -> Data corruption / torn reads.',
            'First Readers-Writers Problem (Reader Priority): No reader waits unless a writer currently holds the DB. (Risk: Writers can starve under continuous reader stream.)',
            'Second Readers-Writers Problem (Writer Priority / Turnstile): Prevents new trailing readers from bypassing waiting writers.',
          ],
        },
        {
          heading: '3. How the First Readers-Writers Solution Works Step-by-Step',
          badge: 'Working Mechanism',
          numberedPoints: [
            'Writer Logic: Simply calls `wait(&rw_mutex)` before writing and `signal(&rw_mutex)` afterward—enforcing mutual exclusion against all other writers AND active readers.',
            'Reader Entry Logic: Acquires `wait(&mutex)` to update `read_count++` safely. ONLY the **very first reader** (`if (read_count == 1)`) invokes `wait(&rw_mutex)` to lock out writers. Later concurrent readers see `read_count >= 2` and read in parallel immediately!',
            'Reader Exit Logic: Acquires `wait(&mutex)` to decrement `read_count--`. ONLY the **very last exiting reader** (`if (read_count == 0)`) calls `signal(&rw_mutex)` so waiting writers can enter.',
          ],
        },
      ],
      explanation: [
        'Complete 8-mark Readers-Writers problem formulation, semaphore pseudocode, and starvation discussion.',
      ],
      codeBlock: {
        lang: 'c',
        code: `// Shared: semaphore rw_mutex = 1, mutex = 1; int read_count = 0;
void writer(void) {
    while (1) {
        wait(&rw_mutex);     // Exclusive write lock
        /* --- Write shared database --- */
        signal(&rw_mutex);
    }
}

void reader(void) {
    while (1) {
        wait(&mutex);
        read_count++;
        if (read_count == 1)
            wait(&rw_mutex); // First reader locks out writers
        signal(&mutex);

        /* --- Concurrent Reading allowed safely --- */

        wait(&mutex);
        read_count--;
        if (read_count == 0)
            signal(&rw_mutex); // Last reader unblocks writers
        signal(&mutex);
    }
}`,
      },
      commonMistakes: [
        'Leaving `read_count++` / `read_count--` outside `mutex` causes a race condition that leaks `rw_mutex` permanently.',
      ],
      keyPoints: [
        'Always mention why First Readers-Writers risks **Writer Starvation** and how a fairness turnstile semaphore prevents it.',
        'Real-world OS usage: Reader-Writer locks (`pthread_rwlock_t`, Linux `rw_semaphore`).',
      ],
      examTip: 'Present Rules -> Writer/Reader code clearly -> explain `read_count == 1` & `read_count == 0` -> mention Writer Starvation for full 8/8 marks.',
      conclusion: 'Reader-Writer locks unlock high multi-core read scalability while protecting update consistency.',
    },
  },
  {
    id: 'OS-PYQ-U03-011',
    courseId: 'operating-systems',
    unitId: 'unit-03-ipc',
    topicId: 'topic-3-6',
    topicTitle: 'Monitors and Condition Variables',
    lessonId: 'os-u03-l06',
    question: 'What are the operations that can be invoked on a Monitor condition variable?',
    originalWording: 'What are the operations that can be invoked on a condition variable? [MAKAUT 2022–23, Q1(xi)]',
    group: 'A',
    type: 'short_answer',
    marks: 1,
    isPYQ: true,
    examReferences: [{ university: 'MAKAUT', year: '2022–23', questionNumber: 'Q1(xi)', rawLabel: 'MAKAUT 2022–23, Q1(xi)' }],
    isRepeated: false,
    answer: {
      directAnswer: 'wait() and signal() (plus broadcast() / signalAll() in POSIX/Java)',
      definition: '`x.wait()` atomically unlocks the monitor and suspends the thread on condition queue `x`; `x.signal()` wakes one suspended waiter (doing nothing if queue is empty).',
      explanation: ['Unlike semaphore `signal()`, condition `signal()` does NOT accumulate a persistent counter.'],
      keyPoints: ['Always wrap `wait()` inside `while (!condition)` under Mesa semantics.'],
      conclusion: 'Condition variables coordinate state predicates inside Monitor mutual exclusion safely.',
    },
  },
  {
    id: 'OS-PYQ-U03-012',
    courseId: 'operating-systems',
    unitId: 'unit-03-ipc',
    topicId: 'topic-3-7',
    topicTitle: 'Dining Philosophers Problem',
    lessonId: 'os-u03-l08',
    crossLinkedLessonIds: ['os-u03-l06'],
    question: 'Explain the Dining Philosophers Problem and solve it using Monitors (10 marks) and using Semaphores.',
    originalWording: 'Explain the Dining Philosophers Problem and solve it using monitors. (10 marks) [MAKAUT 2025–26, Q10(b)] / Solve Dining Philosophers using semaphores. [WBUT 2012 CS; 2014 CS; 2019 IT]',
    group: 'C',
    type: 'long_answer',
    marks: 10,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2025–26', questionNumber: 'Q10(b)', rawLabel: 'MAKAUT 2025–26, Q10(b)' },
      { university: 'WBUT', year: '2012', branch: 'CS', rawLabel: 'WBUT 2012 CS' },
      { university: 'WBUT', year: '2014', branch: 'CS', rawLabel: 'WBUT 2014 CS' },
      { university: 'WBUT', year: '2019', branch: 'IT', rawLabel: 'WBUT 2019 IT' },
    ],
    isRepeated: true,
    diagramId: 'dining-philosophers',
    answer: {
      definition: 'The Dining Philosophers Problem (Dijkstra) models five philosophers sitting around a circular table with five single chopsticks (one between each neighbor); each philosopher alternates between THINKING and EATING, and needs BOTH left and right chopsticks simultaneously to eat.',
      memoryTrick: '5 Philosophers, 5 Chopsticks. Grabbing 1-by-1 = DEADLOCK! Fix with Monitor `test(i)` -> picks BOTH atomically when NEITHER neighbor is eating!',
      sections: [
        {
          heading: '2. Why Naive Semaphore Acquisition Deadlocks',
          badge: 'Problem Analysis',
          numberedPoints: [
            'Suppose five binary semaphores `chopstick[5] = {1,1,1,1,1}` represent the chopsticks.',
            'If Philosopher `i` runs `wait(chopstick[i]); wait(chopstick[(i+1)%5]);` and all 5 get hungry at once, every philosopher grabs their left chopstick (`all 5 chopsticks = 0`) and waits forever for their right chopstick -> **Total Circular Wait Deadlock**!',
          ],
        },
        {
          heading: '3. Monitor Solution (10-Mark Core — Deadlock-Free)',
          badge: 'Monitor Solution',
          numberedPoints: [
            'Principle: A philosopher may transition to `EATING` **ONLY IF both neighbors (`LEFT = (i+4)%5` and `RIGHT = (i+1)%5`) are NOT eating**—meaning chopsticks are picked up **atomically together** or not at all (breaking Hold & Wait!).',
            'State Array & Condition Variables: Maintain `enum {THINKING, HUNGRY, EATING} state[5]` initialized to `THINKING` and `condition self[5]`.',
            '`pickup(i)` Working: Sets `state[i] = HUNGRY`; invokes `test(i)`; if neighbors are still eating, `self[i].wait()` puts philosopher `i` to sleep politely inside the Monitor.',
            '`putdown(i)` Working: Resets `state[i] = THINKING`; immediately calls `test((i + 4) % 5)` (Left neighbor) and `test((i + 1) % 5)` (Right neighbor) so a hungry neighbor wakes up via `self[neighbor].signal()` right away!',
          ],
        },
        {
          heading: '4. Alternative Semaphore Deadlock Fixes [WBUT 2012/2014/2019]',
          badge: 'Semaphore Variants',
          bullets: [
            'Method A — Room Capacity Limit (`semaphore room = 4`): Allow at most 4 of the 5 philosophers at the table (`Pigeonhole Principle` guarantees at least 1 philosopher gets both chopsticks).',
            'Method B — Asymmetric Ordering: Even philosophers pick Left then Right; Odd philosophers pick Right then Left—mathematically breaking Circular Wait!',
          ],
        },
      ],
      explanation: [
        'Complete 10-mark Monitor code, trace, and classic WBUT semaphore deadlock-breaking alternatives.',
      ],
      codeBlock: {
        lang: 'c',
        code: `monitor DiningPhilosophers {
    enum { THINKING, HUNGRY, EATING } state[5];
    condition self[5];

    void pickup(int i) {
        state[i] = HUNGRY;
        test(i);
        if (state[i] != EATING)
            self[i].wait();          // Block cleanly if neighbor is eating
    }

    void putdown(int i) {
        state[i] = THINKING;
        test((i + 4) % 5);           // Unblock Left neighbor if ready
        test((i + 1) % 5);           // Unblock Right neighbor if ready
    }

    void test(int i) {
        if (state[(i + 4) % 5] != EATING &&
            state[i] == HUNGRY &&
            state[(i + 1) % 5] != EATING) {
            state[i] = EATING;
            self[i].signal();        // Grant both chopsticks atomically
        }
    }

    initialization_code() {
        for (int i = 0; i < 5; i++) state[i] = THINKING;
    }
}`,
      },
      keyPoints: [
        'Deadlock is 100% impossible in the Monitor solution because two adjacent philosophers can never hold partial forks.',
        'Starvation Caveat: A conspiring pair of fast neighbors (`P0` and `P2`) could still starve `P1` unless FIFO turn/aging is added.',
      ],
      examTip: 'For 10 marks (`MAKAUT Q10(b)`), draw the 5-seat Circular Table diagram -> show why naive semaphore deadlocks -> write full Monitor code -> explain `test(i)` + Starvation note + Asymmetric Semaphore alternative!',
      conclusion: 'Atomic pair checking inside Monitors eliminates Circular Wait & Hold-and-Wait cleanly without wasting table concurrency.',
    },
  },
  {
    id: 'OS-PYQ-U03-013',
    courseId: 'operating-systems',
    unitId: 'unit-03-ipc',
    topicId: 'topic-3-8',
    topicTitle: 'Event Counters and Message Passing (VIDYA Practice)',
    lessonId: 'os-u03-l06',
    question: 'Explain Event Counters (`read`, `advance`, `await`) and Message Passing (`send`/`receive`) as IPC mechanisms.',
    group: 'B',
    type: 'five_mark',
    marks: 5,
    isPYQ: false,
    examReferences: [{ university: 'VIDYA', rawLabel: 'VIDYA Syllabus Practice (MAKAUT Unit 03 Event Counters & IPC)' }],
    isRepeated: false,
    diagramId: 'monitors-message-passing',
    answer: {
      definition: 'Event Counters provide lock-free sequence synchronization via monotonically increasing integer counters, whereas Message Passing enables processes (even across separate machines) to synchronize and exchange data without sharing any physical memory.',
      memoryTrick: 'Event Counter `R-A-A`: `read`, `advance`, `await`. Message Passing: `send(dest, msg)` + `receive(src, msg)` (Direct vs Mailbox).',
      sections: [
        {
          heading: '2. Event Counters (Lock-Free Ordering)',
          badge: '5-Mark Part 1',
          numberedPoints: [
            'Concept: An Event Counter `E` starts at `0` and ONLY increments upward (never decrements), tracking how many events of a given type have happened.',
            'Three Operations: (1) `read(E)` returns current value of `E`; (2) `advance(E)` atomically increments `E = E + 1` and wakes blocked tasks; (3) `await(E, v)` suspends caller until `E >= v`.',
            'Example Use Case: In a single-producer single-consumer pipeline, Producer calls `advance(produced)` while Consumer calls `await(produced, i)`—no mutual exclusion lock needed!',
          ],
        },
        {
          heading: '3. Message Passing Architecture',
          badge: '5-Mark Part 2',
          numberedPoints: [
            'Core Operations: Processes call `send(destination, message)` and `receive(source, message)` managed safely through OS kernel channels.',
            'Naming Styles: Direct Communication names exact PID (`send(P, msg)`); Indirect Communication sends through named shared **Mailboxes / Ports** (`send(boxA, msg)`), supporting many-to-many pipelines.',
            'Synchronization Modes: Blocking `send()` + Blocking `receive()` creates a tight **Rendezvous**; Non-blocking `send()` uses kernel message buffers (Zero capacity = Rendezvous; Bounded/Unbounded capacity = Queued Async).',
          ],
        },
      ],
      explanation: [
        'Covers both syllabus IPC constructs (Event Counters and Message Passing) cleanly.',
      ],
      table: {
        headers: ['Feature', 'Event Counters', 'Message Passing'],
        rows: [
          ['Shared Memory Required?', 'Yes (shared counter variable)', 'No (works across network nodes)'],
          ['Operations', '`read(E)`, `advance(E)`, `await(E, v)`', '`send()`, `receive()` via Direct PID or Mailbox'],
          ['Best Use Case', 'Lock-free producer/consumer sequencing', 'Microkernels, MPI, Distributed RPC clusters'],
        ],
      },
      keyPoints: ['VIDYA Syllabus Practice guaranteeing full MAKAUT Unit 03 syllabus coverage for Event Counters & Message Passing.'],
      examTip: 'Define all 3 Event Counter primitives (`read, advance, await`), explain Direct vs Indirect Mailboxes + Rendezvous buffering, and add the table.',
      conclusion: 'Event Counters simplify lock-free pipelines, while Message Passing cleanly unifies local microkernel IPC and distributed cluster networking.',
    },
  },
];
