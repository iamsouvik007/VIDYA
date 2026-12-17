import type { CanonicalPYQ } from '../types';

export const UNIT_02_PYQS: CanonicalPYQ[] = [
  // ================= Topic 2.1 — Process Fundamentals, Relationships & States =================
  {
    id: 'OS-PYQ-U02-001',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-1',
    topicTitle: 'Process Fundamentals, Relationships and States',
    lessonId: 'os-u02-l02',
    crossLinkedLessonIds: ['os-u02-l01'],
    question: 'What is a process? Explain the different process states using a suitable state-transition diagram.',
    originalWording: 'What is a process? Explain the process states with a suitable diagram. (5 marks) [MAKAUT 2025–26, Q2; MAKAUT 2022–23, Q2] / Explain different process states using a state-transition diagram. [Repeated: 2004–2019]',
    group: 'B',
    type: 'five_mark',
    marks: 5,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2025–26', questionNumber: 'Q2', rawLabel: 'MAKAUT 2025–26, Q2' },
      { university: 'MAKAUT', year: '2022–23', questionNumber: 'Q2', rawLabel: 'MAKAUT 2022–23, Q2' },
      { university: 'WBUT', year: '2004–2019', rawLabel: 'WBUT Repeated Archive (2004–2019)' },
    ],
    isRepeated: true,
    diagramId: 'process-states-7',
    answer: {
      definition: 'A Process is a program in execution—an active entity residing in memory containing executable machine code (`Text`), global variables (`Data`), dynamic allocations (`Heap`), call frames (`Stack`), current CPU registers (`Program Counter`), and OS kernel descriptors.',
      memoryTrick: '5 Core States "N-R-R-W-T": New -> Ready -> Running <-> Waiting -> Terminated (add Ready-Suspend & Blocked-Suspend for 7 states).',
      sections: [
        {
          heading: '2. Program vs. Process',
          badge: 'Foundation',
          bullets: [
            'Program: Passive binary file sitting on disk (`a.out`, `chrome.exe`).',
            'Process: Active execution instance with live `PC`, registers, address space, and PCB.',
          ],
        },
        {
          heading: '3. Five Primary States & Transitions',
          badge: '5-Mark Core',
          numberedPoints: [
            'New: Process is being created and initialized (PCB allocated), not yet admitted to Ready memory.',
            'Ready: Loaded in RAM with all non-CPU resources assigned, queued in the Ready Queue awaiting CPU dispatch (`Admitted`).',
            'Running: Instructions actively execute on a CPU core (`Dispatch` by Short-Term Scheduler). At most 1 process runs per core.',
            'Waiting (Blocked): Suspended on a Device/Event Queue until I/O completion, timer sleep, or semaphore release (`I/O or Event Wait`).',
            'Terminated: Process finishes execution (`exit()`) or is aborted; OS reclaims RAM/FDs once parent reads exit status.',
          ],
        },
        {
          heading: '4. Critical State Transitions (Must Label in Diagram)',
          badge: 'Exam Rule',
          bullets: [
            '`Ready -> Running`: Dispatched by CPU Scheduler.',
            '`Running -> Ready`: Time-quantum expiry (Interrupt) or preemption by higher-priority job.',
            '`Running -> Waiting`: Process requests blocking I/O or `wait(semaphore)`.',
            '`Waiting -> Ready`: I/O completes or signal arrives (NEVER jumps directly to Running!).',
            '7-State Suspend Extension: Medium-Term Scheduler swaps blocked/runnable images to disk (`Blocked Suspend` / `Ready Suspend`) when RAM tightens.',
          ],
        },
      ],
      explanation: [
        'Tracks discrete lifecycle transitions across CPU scheduling, preemption, I/O blocking, and swapping.',
      ],
      keyPoints: [
        'Always draw all 5 state ovals + directed labeled arrows cleanly.',
        'A Waiting process ALWAYS transitions back to Ready upon I/O completion—never directly to Running.',
      ],
      commonMistakes: ['Drawing an arrow straight from Waiting to Running or forgetting transition arrow labels.'],
      examTip: 'For 5 marks (MAKAUT Q2), draw the crisp 5-state (or 7-state) transition diagram FIRST, define Process vs Program in 2 lines, and explain all 5 states + transitions in numbered points.',
      conclusion: 'State-transition modeling allows the OS scheduler to multiplex CPU cores seamlessly while overlapping I/O wait stalls.',
    },
  },
  {
    id: 'OS-PYQ-U02-002',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-1',
    topicTitle: 'Process Fundamentals, Relationships and States',
    lessonId: 'os-u02-l01',
    question: 'Under multiprogramming, turnaround time for short jobs is usually ______ and for long jobs slightly ______.',
    originalWording: 'Under multiprogramming, turnaround time for short jobs is usually ______ and for long jobs slightly ______. [MAKAUT 2022–23, Q1(xii)]',
    group: 'A',
    type: 'fill_blank',
    marks: 1,
    isPYQ: true,
    examReferences: [{ university: 'MAKAUT', year: '2022–23', questionNumber: 'Q1(xii)', rawLabel: 'MAKAUT 2022–23, Q1(xii)' }],
    isRepeated: false,
    answer: {
      directAnswer: 'Improved / shortened (smaller), increased (slightly longer)',
      definition: 'Multiprogramming multiplexes short I/O-bound bursts swiftly around long batch jobs instead of trapping short jobs behind long serial queues.',
      explanation: ['Short jobs finish promptly during the long job’s I/O pauses, while the long job waits only slightly longer overall.'],
      keyPoints: ['Avoids the FIFO serialization penalty suffered by uniprogrammed batch runs.'],
      conclusion: 'Turnaround drops drastically for short interactive jobs under multiprogramming.',
    },
  },
  {
    id: 'OS-PYQ-U02-003',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-1',
    topicTitle: 'Process Fundamentals, Relationships and States',
    lessonId: 'os-u02-l01',
    crossLinkedLessonIds: ['os-u03-l01'],
    question: 'Explain what cooperative processes are and summarize their advantages.',
    originalWording: 'Explain cooperative processes and their advantages. [WBUT 2008; 2012 CS] / Explain what a cooperative process is. [WBUT 2018 CS; 2019 IT]',
    group: 'B',
    type: 'five_mark',
    marks: 5,
    isPYQ: true,
    examReferences: [
      { university: 'WBUT', year: '2008', rawLabel: 'WBUT 2008' },
      { university: 'WBUT', year: '2012', branch: 'CS', rawLabel: 'WBUT 2012 CS' },
      { university: 'WBUT', year: '2018', branch: 'CS', rawLabel: 'WBUT 2018 CS' },
      { university: 'WBUT', year: '2019', branch: 'IT', rawLabel: 'WBUT 2019 IT' },
    ],
    isRepeated: true,
    answer: {
      definition: 'A Cooperating Process is an active process that can affect or be affected by other concurrently executing processes in the system—either by sharing logical address space (threads/shared memory) or exchanging data via files, pipes, or network messages.',
      memoryTrick: '4 Advantages "I-C-M-C": Information sharing, Computation speedup, Modularity, Convenience.',
      sections: [
        {
          heading: '2. Independent vs. Cooperating Processes',
          badge: 'Comparison',
          bullets: [
            'Independent Process: Shares zero state with peers; execution outcome depends strictly on its own inputs.',
            'Cooperating Process: Reads/writes shared variables, message queues, or sockets alongside partner processes.',
          ],
        },
        {
          heading: '3. Four Major Advantages of Cooperating Processes',
          badge: '5-Mark Core',
          numberedPoints: [
            'Information Sharing: Multiple concurrent users or services read/write common files, shared caches, or databases simultaneously (e.g., browser + spellcheck dictionary).',
            'Computation Speedup: A complex task (matrix multiplication, video encoding) is partitioned into cooperating subtasks running in parallel across multiple CPU cores.',
            'Modularity: Large systems divide cleanly into focused independent services—e.g., Web Server + Auth Service + Database Engine connected via IPC.',
            'User Convenience: Even a single user runs an IDE editor, compiler, terminal, and music player cooperatively.',
          ],
        },
        {
          heading: '4. Producer-Consumer Working Example',
          badge: 'Mechanism',
          paragraphs: [
            'A Producer process prepares telemetry packets and writes them into a shared bounded buffer while a Consumer process reads and logs them. Both cooperate safely using IPC + Semaphores/Mutexes to avoid race conditions.',
          ],
        },
      ],
      explanation: [
        'Cooperation enables parallel throughput, modular microservice architecture, and shared data access.',
      ],
      keyPoints: [
        'Unlike independent processes, cooperating processes strictly require IPC synchronization (Mutexes, Semaphores, Monitors) to prevent Race Conditions.',
      ],
      examTip: 'Give all 4 textbook advantages ("I-C-M-C") with 1 brief real-world example each and add the Producer-Consumer note for 5/5 marks.',
      conclusion: 'Cooperating processes power multi-core acceleration and modern distributed modular software—making controlled IPC indispensable.',
    },
  },

  // ================= Topic 2.2 — PCB & Context Switching =================
  {
    id: 'OS-PYQ-U02-004',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-2',
    topicTitle: 'Process Control Block (PCB) and Context Switching',
    lessonId: 'os-u02-l03',
    crossLinkedLessonIds: ['os-u02-l04', 'os-u02-l05', 'os-u02-l12'],
    question: 'Explain the difference between a thread and a process; explain the need for PCB; explain context switching; discuss the effect of too small or too large a time quantum in Round Robin scheduling.',
    originalWording: 'Explain the difference between a thread and a process; explain the need for PCB; explain context switching; discuss the effect of too small or too large a time quantum in Round Robin scheduling. (4+3+2+6 marks) [MAKAUT 2023–24, Q7]',
    group: 'C',
    type: 'multi_part',
    marks: 15,
    isPYQ: true,
    examReferences: [{ university: 'MAKAUT', year: '2023–24', questionNumber: 'Q7', rawLabel: 'MAKAUT 2023–24, Q7' }],
    isRepeated: false,
    diagramId: 'pcb-anatomy',
    answer: {
      definition: 'A 15-mark comprehensive synthesis connecting Process vs. Thread memory isolation, Process Control Block (PCB) state persistence, Context Switching mechanics, and Round Robin Time-Quantum tuning (`4 + 3 + 2 + 6 = 15 marks`).',
      memoryTrick: 'Threads share Code+Data+Heap; PCB saves CPU snapshot; Context Switch = pure overhead; Quantum q: too tiny = switch storm, too huge = FCFS.',
      explanation: ['Structured strictly to match the exact 4+3+2+6 subpart weight distribution.'],
      subparts: [
        {
          label: '(a) Difference Between a Thread and a Process',
          marks: 4,
          definition: 'A Process is a heavyweight execution instance owning a private virtual address space, whereas a Thread is a lightweight path of execution running inside a process sharing its Code, Data, Heap, and Files.',
          content: [
            '1. Resource Ownership: Each Process owns isolated Text, Data, Heap, Stack, and File Descriptor table; peer Threads share Text, Data, Heap, and Open Files while keeping private PC, Registers, and Stack.',
            '2. Switch & Creation Overhead: Process switching must flush/reload page-table base `CR3` and TLB; Thread switching within the same process only swaps register state & stack pointer.',
            '3. Communication & Safety: Processes communicate via explicit OS IPC (`pipe`, `shmget`), isolating crashes; Threads share global variables directly, so an uncaught fault crashes all sibling threads.',
          ],
          table: {
            headers: ['Feature', 'Process', 'Thread'],
            rows: [
              ['Memory Isolation', 'Separate virtual address spaces', 'Shares Code, Data, Heap & FDs'],
              ['Private Context', 'Full PCB + page tables', 'TCB (TID, PC, Registers, private Stack)'],
              ['Switch Cost', 'Heavy (MMU CR3 + TLB reload)', 'Lightweight (~10x–30x faster)'],
              ['Failure Impact', 'Crash isolated to process', 'Crash terminates entire parent process'],
            ],
          },
        },
        {
          label: '(b) Need for Process Control Block (PCB)',
          marks: 3,
          definition: 'The Process Control Block (`task_struct` in Linux) is the per-process kernel data structure storing everything required to pause, protect, schedule, and resume execution seamlessly.',
          content: [
            '1. Preserves Interrupted CPU State: Saves exact Program Counter (`PC`) and general-purpose registers upon preemption or I/O trap so the process restarts at the next instruction without losing work.',
            '2. Enables Queue Management & Scheduling: Stores Process State (`Ready`, `Waiting`), PID/PPID, priority counters, and queue pointers.',
            '3. Tracks Memory & Resource Ownership: Holds Page Table Base Pointer (`CR3`), accounting timers, and open file/device descriptor tables.',
          ],
        },
        {
          label: '(c) Context Switching',
          marks: 2,
          definition: 'Context Switching is the kernel mechanism where the Dispatcher saves the CPU context (`PC`, registers, state) of the currently running process into its PCB and restores the saved state of the newly selected process from its PCB.',
          content: [
            'Why It Is Pure Overhead: While saving old `PCB_0` and reloading `PCB_1`, the CPU performs zero useful application instructions, plus indirect cache/TLB warm-up misses afterwards.',
          ],
        },
        {
          label: '(d) Effect of Too Small or Too Large Time Quantum (q) in Round Robin',
          marks: 6,
          definition: 'In Round Robin scheduling, choosing time quantum `q` directly governs the trade-off between interactive responsiveness and context-switching overhead.',
          content: [
            '1. Effect of Too Small `q` (e.g., `q = 0.5 ms` with `s = 0.2 ms` switch time): The OS interrupts and swaps PCBs constantly. Useful CPU efficiency drops sharply (`q / (q + s)` falls toward 0%), L1/L2 caches thrash, and total Turnaround Time worsens.',
            '2. Effect of Too Large `q` (`q -> infinity`, exceeding longest burst): Every ready job finishes completely within a single quantum without preemption. Round Robin degenerates identically into Non-Preemptive FCFS—causing Convoy Effect and sluggish interactive Response Time.',
            '3. Optimal Practical Rule: Choose `q` (`~10–100 ms`) large enough that `q >> context switch time` (keeping switch overhead `< 1–5%`), while roughly `80%` of typical CPU bursts finish inside one slice.',
          ],
          table: {
            headers: ['Quantum Setting', 'Switch Frequency', 'CPU Efficiency', 'Interactive Response Time', 'Effective Behavior'],
            rows: [
              ['Too Small (`q ≈ s`)', 'Extremely high', 'Very poor (`<= 50%`)', 'Fast dispatch, slow completion', 'Overhead thrashing'],
              ['Balanced (`~10–100 ms`)', 'Moderate (`< 5%` cost)', 'High (`> 95%`)', 'Crisp & fair interactive feel', 'True Round Robin'],
              ['Too Large (`q -> inf`)', 'Zero mid-burst switches', 'Near 100%', 'Degrades (Convoy Effect)', 'Identical to FCFS'],
            ],
          },
        },
      ],
      keyPoints: [
        'Write clearly under `(a)`, `(b)`, `(c)`, and `(d)` matching the 4+3+2+6 split.',
        'Include the Process vs Thread table + PCB block diagram + the Quantum trade-off rule (`80% bursts < q`).',
      ],
      examTip: 'Draw the PCB box diagram next to (b) and the Quantum vs Turnaround curve/table in (d) to secure 14–15/15 marks.',
      conclusion: 'PCB state preservation enables both lightweight thread multiplexing and balanced Round Robin time slicing without excessive overhead.',
    },
  },
  {
    id: 'OS-PYQ-U02-005',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-2',
    topicTitle: 'Process Control Block (PCB) and Context Switching',
    lessonId: 'os-u02-l03',
    crossLinkedLessonIds: ['os-u02-l04'],
    question: 'Explain the Process Control Block (PCB) and its contents with a diagram, and explain why Context Switching is considered overhead.',
    originalWording: 'Explain Process Control Block with a diagram and context switching. [WBUT 2018 CS] / Explain context switching and why it is considered overhead. [Repeated: 2007–2023] / Explain PCB and its contents. [Repeated: 2010–2023]',
    group: 'C',
    type: 'long_answer',
    marks: 8,
    isPYQ: true,
    examReferences: [
      { university: 'WBUT', year: '2018', branch: 'CS', rawLabel: 'WBUT 2018 CS' },
      { university: 'WBUT', year: '2007–2023', rawLabel: 'WBUT Repeated Archive (2007–2023 Context Switch)' },
      { university: 'WBUT', year: '2010–2023', rawLabel: 'WBUT Repeated Archive (2010–2023 PCB)' },
    ],
    isRepeated: true,
    diagramId: 'context-switch-seq',
    answer: {
      definition: 'The Process Control Block (PCB — called `task_struct` in Linux) is the kernel-resident control record representing each active process, while Context Switching is the mechanism that saves the outgoing process’s CPU state into its PCB and restores the incoming process’s state.',
      memoryTrick: 'PCB Contents "P-S-P-R-S-M-A-I": PID, State, Program Counter, Registers, Scheduling info, Memory pointers, Accounting, I/O files.',
      sections: [
        {
          heading: '2. Eight Standard Fields Inside a PCB',
          badge: 'PCB Anatomy',
          numberedPoints: [
            'Process Identifiers (PID / PPID / UID): Unique integer process ID, parent PID, and user owner security ID.',
            'Process State: Current lifecycle state (`New`, `Ready`, `Running`, `Waiting`, `Terminated`).',
            'Program Counter (PC / RIP): Exact address of the next machine instruction to execute upon resumption.',
            'CPU Registers Snapshot: Accumulators, index registers, stack pointers, and condition-code flags saved during interrupts.',
            'CPU Scheduling Information: Priority level, nice value, time-slice remaining, and queue links (`ready/wait list`).',
            'Memory Management Info: Base/limit registers or Page Table Base Pointer (`CR3` in x86) defining private RAM mappings.',
            'Accounting Information: CPU time consumed, real time elapsed, and per-user resource quotas.',
            'I/O Status & Open File Table: List of assigned I/O devices and open File Descriptors (`stdin`, `stdout`, sockets).',
          ],
        },
        {
          heading: '3. Context Switching Sequence (P0 -> P1)',
          badge: 'Working Steps',
          numberedPoints: [
            'Timer interrupt or syscall pauses currently running Process `P0`.',
            'OS switches to Kernel Mode (`0`) and saves `P0`’s active registers and `PC` into `PCB0`.',
            'OS invokes the Short-Term Scheduler to pick `P1` from the Ready Queue (`Ready -> Running`).',
            'Dispatcher reloads `CR3` (if different process), restores registers and `PC` from `PCB1`, and flips Mode Bit back to `1`.',
          ],
        },
        {
          heading: '4. Why Context Switching Is Considered Pure Overhead',
          badge: 'Overhead Analysis',
          bullets: [
            'Zero Useful Compute Time: During the ~1–10 microseconds spent copying registers and updating queues, neither `P0` nor `P1` makes algorithmic progress.',
            'Indirect Cache & TLB Cold Penalty: Reloading `CR3` flushes non-tagged TLB translations and pollutes L1/L2 CPU caches for `P1`, slowing down its first thousand instructions.',
          ],
        },
      ],
      explanation: [
        'Covers both PCB anatomy and step-by-step context switch overhead for repeated WBUT/MAKAUT 8-mark papers.',
      ],
      keyPoints: [
        'Distinguish Mode Switch (User <-> Kernel inside same process, no CR3 swap) vs Process Context Switch.',
        'Hardware register windows (SPARC) or ASID-tagged TLBs help shrink context switch latency.',
      ],
      examTip: 'Draw both the 8-row PCB block box AND the two-timeline `P0 <-> Kernel <-> P1` idle-gap Context Switch diagram.',
      conclusion: 'Compact O(1) PCB pointers and threads (sharing `CR3`) minimize context-switch waste on modern multi-core OSes.',
    },
  },
  {
    id: 'OS-PYQ-U02-006',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-2',
    topicTitle: 'Process Control Block (PCB) and Context Switching',
    lessonId: 'os-u02-l04',
    question: 'Context switching is part of ______ / Switching the CPU from one process or thread to another is called ______.',
    originalWording: 'Context switching is part of ______. [MAKAUT 2025–26, Q1(iv)] / Switching the CPU from one process/thread to another is called ______. [MAKAUT 2023–24, Q1(ix)] / What is a PCB / Need for PCB / What is context switching? [WBUT short-answer collection]',
    group: 'A',
    type: 'fill_blank',
    marks: 1,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2025–26', questionNumber: 'Q1(iv)', rawLabel: 'MAKAUT 2025–26, Q1(iv)' },
      { university: 'MAKAUT', year: '2023–24', questionNumber: 'Q1(ix)', rawLabel: 'MAKAUT 2023–24, Q1(ix)' },
      { university: 'WBUT', rawLabel: 'WBUT Short-Answer Collection' },
    ],
    isRepeated: true,
    answer: {
      directAnswer: 'Dispatcher / Multitasking overhead (and "Context Switching")',
      definition: 'Context switching is the Dispatcher’s core save-and-restore operation transferring CPU execution from one process/thread PCB to another.',
      explanation: ['Saves outgoing registers/PC to PCB_0 and loads incoming registers/PC from PCB_1.'],
      keyPoints: ['Mode Switch flips privilege within 1 process; Context Switch transfers execution between distinct processes/threads.'],
      conclusion: 'Context switching empowers responsive multitasking on finite CPU cores.',
    },
  },

  // ================= Topic 2.3 — CPU Execution, Ready Queues, Swapping & Schedulers =================
  {
    id: 'OS-PYQ-U02-007',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-3',
    topicTitle: 'CPU Execution, Ready Queues, Swapping and Schedulers',
    lessonId: 'os-u02-l03',
    crossLinkedLessonIds: ['os-u02-l07'],
    question: 'The CPU fetches the next instruction according to the value of ______.',
    originalWording: 'The CPU fetches the next instruction according to the value of ______. [MAKAUT 2025–26, Q1(vi)]',
    group: 'A',
    type: 'fill_blank',
    marks: 1,
    isPYQ: true,
    examReferences: [{ university: 'MAKAUT', year: '2025–26', questionNumber: 'Q1(vi)', rawLabel: 'MAKAUT 2025–26, Q1(vi)' }],
    isRepeated: false,
    answer: {
      directAnswer: 'Program Counter (PC / Instruction Pointer RIP)',
      definition: 'The Program Counter register stores the memory address of the very next machine instruction to fetch and execute.',
      explanation: ['Saved cleanly inside the process’s PCB whenever an interrupt or preemption occurs.'],
      keyPoints: ['Instruction fetch always advances PC automatically unless changed by a jump/call/trap.'],
      conclusion: 'Preserving PC in the PCB ensures exact seamless resumption.',
    },
  },
  {
    id: 'OS-PYQ-U02-008',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-3',
    topicTitle: 'CPU Execution, Ready Queues, Swapping and Schedulers',
    lessonId: 'os-u02-l02',
    crossLinkedLessonIds: ['os-u02-l08'],
    question: 'The strategy of temporarily suspending logically runnable processes is called ______; the ______ swaps processes in and out of memory.',
    originalWording: 'The strategy of temporarily suspending logically runnable processes is called ______. [MAKAUT 2023–24, Q1(i)] / The ______ swaps processes in and out of memory. [MAKAUT 2023–24, Q1(iii)]',
    group: 'A',
    type: 'fill_blank',
    marks: 1,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2023–24', questionNumber: 'Q1(i)', rawLabel: 'MAKAUT 2023–24, Q1(i)' },
      { university: 'MAKAUT', year: '2023–24', questionNumber: 'Q1(iii)', rawLabel: 'MAKAUT 2023–24, Q1(iii)' },
    ],
    isRepeated: true,
    answer: {
      directAnswer: 'Swapping (or Time-sharing preemption / Medium-Term Scheduling); Medium-Term Scheduler (Swapper)',
      definition: 'Time-sharing interrupts suspend runnable processes temporarily for CPU sharing, while Medium-Term Swapping moves memory images out to disk swap space when RAM tightens.',
      explanation: ['Reduces Degree of Multiprogramming temporarily to stop Thrashing.'],
      keyPoints: ['Note: Medium-Term Scheduler moves Ready -> Ready Suspend and Blocked -> Blocked Suspend.'],
      conclusion: 'Suspension balances both CPU responsiveness and physical memory pressure.',
    },
  },
  {
    id: 'OS-PYQ-U02-009',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-3',
    topicTitle: 'CPU Execution, Ready Queues, Swapping and Schedulers',
    lessonId: 'os-u02-l07',
    question: 'A process is selected from the ______ queue by the ______ scheduler. Define Scheduler and Dispatcher.',
    originalWording: 'A process is selected from the ______ queue by the ______ scheduler. [MAKAUT 2023–24, Q1(xi)] / What is a scheduler? / What is a dispatcher? [WBUT short-answer collection]',
    group: 'A',
    type: 'fill_blank',
    marks: 1,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2023–24', questionNumber: 'Q1(xi)', rawLabel: 'MAKAUT 2023–24, Q1(xi)' },
      { university: 'WBUT', rawLabel: 'WBUT Short-Answer Collection' },
    ],
    isRepeated: true,
    answer: {
      directAnswer: 'Ready queue; Short-Term (CPU) scheduler',
      definition: 'The Short-Term Scheduler picks which resident PCB in the Ready Queue runs next; the Dispatcher performs the actual Context Switch, switches to User Mode, and jumps to its PC.',
      explanation: ['Scheduler handles *selection policy*; Dispatcher handles *execution handoff mechanism*.'],
      keyPoints: ['Dispatch Latency = time to stop one process and start running the selected one.'],
      conclusion: 'Fast Ready Queue selection and low Dispatch Latency maximize CPU responsiveness.',
    },
  },
  {
    id: 'OS-PYQ-U02-010',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-3',
    topicTitle: 'CPU Execution, Ready Queues, Swapping and Schedulers',
    lessonId: 'os-u02-l08',
    question: 'Explain the different types of schedulers (Long-Term, Short-Term, Medium-Term) and the Dispatcher.',
    originalWording: 'Explain the different types of schedulers. (5 marks) [MAKAUT 2023–24, Q3] / Explain the dispatcher, medium-term scheduler, long-term scheduler and short-term scheduler. [WBUT 2017 CS]',
    group: 'B',
    type: 'five_mark',
    marks: 5,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2023–24', questionNumber: 'Q3', rawLabel: 'MAKAUT 2023–24, Q3' },
      { university: 'WBUT', year: '2017', branch: 'CS', rawLabel: 'WBUT 2017 CS' },
    ],
    isRepeated: true,
    diagramId: 'scheduler-queues',
    answer: {
      definition: 'Operating Systems divide process admission, millisecond CPU selection, and memory-pressure swapping across three distinct schedulers—Long-Term, Short-Term, and Medium-Term—supported by the low-level Dispatcher.',
      memoryTrick: 'Long = Admits to RAM (Degree of Multiprogramming); Short = Picks next Ready -> CPU (Fastest, ms); Medium = Swaps RAM <-> Disk; Dispatcher = Switches PCBs.',
      sections: [
        {
          heading: '2. Detailed Explanation of Three Schedulers + Dispatcher',
          badge: '5-Mark Core',
          numberedPoints: [
            'Long-Term Scheduler (Job Scheduler): Selects jobs from the secondary-storage spool pool (`New` state) and loads them into main memory (`Ready` queue). Executed infrequently (seconds/minutes). Controls the **Degree of Multiprogramming** and aims for an optimal mix of I/O-bound and CPU-bound jobs.',
            'Short-Term Scheduler (CPU Scheduler): Selects one process currently resident in the `Ready` queue to execute next on the CPU (`Ready -> Running`). Invoked very frequently (every ~10–100 ms), so it must execute extremely fast (microseconds).',
            'Medium-Term Scheduler (Swapper): Temporarily swaps partially executed processes out from RAM to secondary disk swap space (`Suspend` states) when physical memory overcommits, and swaps them back later (`Ready -> Ready Suspend -> Ready`).',
            'Dispatcher: The low-level module that executes the mechanical handoff chosen by the Short-Term Scheduler—performs Context Switch (`PCB0 -> PCB1`), flips CPU `Mode Bit = 1`, and jumps to the incoming process’s `Program Counter`. Dispatch Latency is the time taken to complete this swap.',
          ],
        },
      ],
      explanation: [
        'Multi-tier scheduling governs job admission, sub-millisecond CPU dispatch, and RAM overcommitment cleanly.',
      ],
      table: {
        headers: ['Component', 'Transition Managed', 'Invocation Frequency', 'Primary Role'],
        rows: [
          ['Long-Term Scheduler', 'New -> Ready', 'Infrequent (sec/min)', 'Controls Degree of Multiprogramming; mixes CPU/I-O jobs'],
          ['Short-Term Scheduler', 'Ready -> Running', 'Very frequent (ms)', 'Chooses which Ready PCB runs next on CPU'],
          ['Medium-Term Scheduler', 'Ready/Wait <-> Suspend', 'Periodic (sec)', 'Swaps jobs out/in to relieve RAM pressure'],
          ['Dispatcher', 'CPU Context Handoff', 'Every CPU switch', 'Saves/restores PCB, sets User Mode, jumps to PC'],
        ],
      },
      keyPoints: [
        'Time-sharing systems (Linux, Windows) typically omit a Long-Term scheduler, admitting every program directly into Ready/virtual memory and relying on Medium-Term swapping.',
        'Always mention "Dispatch Latency" when describing the Dispatcher.',
      ],
      examTip: 'Draw the `New -> Ready -> CPU` + `Swap Out/In` queue diagram and include the 4-row table for full 5 marks.',
      conclusion: 'Layered schedulers ensure balanced job mix, fast CPU turnaround, and stable memory usage across all timescales.',
    },
  },

  // ================= Topic 2.4 — Threads, Thread States & Multithreading =================
  {
    id: 'OS-PYQ-U02-011',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-4',
    topicTitle: 'Threads, Thread States and Multithreading',
    lessonId: 'os-u02-l05',
    question: 'Why are threads preferred over heavy processes in modern applications? Explain the thread life cycle and differentiate Process vs. Thread.',
    originalWording: 'Why are threads preferred over processes in many applications? [WBUT 2019 CS] / Explain the thread life cycle. [WBUT 2017 CS] / What is a thread? / Differentiate between process and thread. [Repeated: 2009–2023]',
    group: 'B',
    type: 'five_mark',
    marks: 5,
    isPYQ: true,
    examReferences: [
      { university: 'WBUT', year: '2017', branch: 'CS', rawLabel: 'WBUT 2017 CS' },
      { university: 'WBUT', year: '2019', branch: 'CS', rawLabel: 'WBUT 2019 CS' },
      { university: 'WBUT', year: '2009–2023', rawLabel: 'WBUT Repeated Archive (2009–2023)' },
    ],
    isRepeated: true,
    diagramId: 'process-vs-thread',
    answer: {
      definition: 'A Thread (Lightweight Process) is the smallest schedulable sequence of programmed instructions within a process—sharing Code (`Text`), global `Data`, `Heap`, and Open Files with peer threads while maintaining its own private Thread ID, `Program Counter`, CPU Register Set, and execution `Stack`.',
      memoryTrick: '4 Thread Benefits "R-R-E-U": Responsiveness, Resource Sharing, Economy (cheap switch), Utilization of Multi-Core CPUs.',
      sections: [
        {
          heading: '2. Why Threads Are Preferred Over Heavy Processes (4 Benefits)',
          badge: '5-Mark Core',
          numberedPoints: [
            'Responsiveness: In GUI apps (web browser, IDE), one worker thread blocks on network/file I/O while the main UI thread keeps scrolling smoothly.',
            'Automatic Resource Sharing: Threads inside one process automatically share memory (`Data`, `Heap`) and open files—eliminating costly OS pipes or `shmget` setup.',
            'Economy (Low Creation & Context-Switch Cost): Creating a thread avoids duplicating memory maps; switching threads within one process skips `CR3` page-table & TLB flushes (10x–30x faster than process switches).',
            'Scalability on Multi-Core Architectures: Multiple threads from a single application execute truly concurrently across separate SMP CPU cores.',
          ],
        },
        {
          heading: '3. Thread Life Cycle (5 States)',
          badge: 'Lifecycle',
          numberedPoints: [
            'New / Born: `pthread_create()` allocates private stack + TCB.',
            'Runnable (Ready): Ready to execute, waiting in scheduler queue.',
            'Running: Actively scheduled on a CPU core.',
            'Blocked / Waiting: Paused on mutex acquisition, `pthread_join()`, `sleep()`, or I/O.',
            'Terminated / Dead: Finishes thread routine or returns exit value.',
          ],
        },
      ],
      explanation: [
        'Covers benefits of multithreading, thread lifecycle, and Process vs Thread comparison.',
      ],
      table: {
        headers: ['Property', 'Heavyweight Process', 'Thread (Lightweight Process)'],
        rows: [
          ['Address Space', 'Isolated private virtual memory (`CR3`)', 'Shares Text, Data, Heap & FDs of parent process'],
          ['Private State', 'Full PCB + page tables', 'TID, Program Counter, Registers, private Stack'],
          ['Context Switch', 'Expensive (`CR3` + cache/TLB flush)', 'Fast (registers + stack pointer swap only)'],
          ['Inter-Communication', 'Explicit OS IPC (`pipe`, socket, shm)', 'Direct shared memory variables (+ mutexes)'],
        ],
      },
      keyPoints: [
        'Real-world example: A multi-threaded Web Server spawns one thread per HTTP request sharing an in-memory cache.',
        'Shared memory requires Mutex/Semaphore synchronization to stop race conditions.',
      ],
      examTip: 'Clearly list Shared vs Private components, draw the shared Text/Data/Files + multi-stack Thread diagram, and write all 4 R-R-E-U benefits.',
      conclusion: 'Threads deliver full multi-core performance and instant shared-memory collaboration at a fraction of heavyweight process overhead.',
    },
  },
  {
    id: 'OS-PYQ-U02-012',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-4',
    topicTitle: 'Threads, Thread States and Multithreading',
    lessonId: 'os-u02-l06',
    question: 'Explain User-Level Threads (ULT) versus Kernel-Level Threads (KLT) with examples, advantages, and disadvantages.',
    originalWording: 'Explain User-Level Threads and Kernel-Level Threads. [WBUT 2017 CS] / Explain User-Level Threads versus Kernel-Level Threads with advantages and disadvantages. [WBUT 2013 CS; 2017 IT] / Explain threads, types of threads with examples, advantages over processes and cooperative processes. [WBUT 2018 CS]',
    group: 'B',
    type: 'five_mark',
    marks: 5,
    isPYQ: true,
    examReferences: [
      { university: 'WBUT', year: '2013', branch: 'CS', rawLabel: 'WBUT 2013 CS' },
      { university: 'WBUT', year: '2017', branch: 'CS', rawLabel: 'WBUT 2017 CS' },
      { university: 'WBUT', year: '2017', branch: 'IT', rawLabel: 'WBUT 2017 IT' },
      { university: 'WBUT', year: '2018', branch: 'CS', rawLabel: 'WBUT 2018 CS' },
    ],
    isRepeated: true,
    diagramId: 'ult-vs-klt',
    answer: {
      definition: 'User-Level Threads (ULT) are created and scheduled entirely in User Space by a runtime library without kernel involvement, whereas Kernel-Level Threads (KLT) are recognized, created, and scheduled directly by the OS kernel.',
      memoryTrick: 'ULT = Library knows, Kernel blind (Fast switch, Blocks whole process on 1 syscall); KLT = Kernel schedules every thread (True multi-core, Syscall overhead).',
      sections: [
        {
          heading: '2. User-Level Threads (ULT — Many-to-One Model)',
          badge: 'Type 1',
          numberedPoints: [
            'Mechanism & Examples: Managed by a user-space thread library (e.g., GNU Portable Threads, classic Java Green Threads, POSIX user fibers). The OS kernel sees only ONE single-threaded process.',
            'Advantages: Thread switching occurs via local library function calls (nanoseconds, zero Kernel Mode trap); runs on any OS even without kernel thread support; application can customize its own thread scheduler.',
            'Disadvantages: If ANY one thread calls a blocking syscall (`read()`), the kernel blocks the ENTIRE process; cannot utilize multiple physical CPU cores concurrently.',
          ],
        },
        {
          heading: '3. Kernel-Level Threads (KLT — One-to-One Model)',
          badge: 'Type 2',
          numberedPoints: [
            'Mechanism & Examples: Managed directly in Kernel Space (e.g., Linux `pthreads`/NPTL via `clone()`, Windows Threads). Kernel maintains a separate TCB for every thread.',
            'Advantages: True SMP multi-core parallelism (multiple threads from 1 process run simultaneously on separate cores); if one thread blocks on I/O, kernel freely schedules another runnable sibling thread.',
            'Disadvantages: Creating and context switching threads requires transitioning into Kernel Mode (`trap`), making creation/switching slower than ULTs; creating thousands of KLTs consumes kernel stack memory.',
          ],
        },
        {
          heading: '4. Hybrid Many-to-Many Model (e.g., Go Goroutines)',
          badge: 'Modern Note',
          paragraphs: [
            'Multiplexes `M` lightweight user goroutines onto `N` kernel worker threads (`M >= N`), combining fast user-level context switching with full multi-core scaling.',
          ],
        },
      ],
      explanation: [
        'Covers ULT vs KLT architectures, examples, advantages/disadvantages, and Many-to-Many note.',
      ],
      table: {
        headers: ['Aspect', 'User-Level Threads (ULT)', 'Kernel-Level Threads (KLT)'],
        rows: [
          ['Management Layer', 'User-space runtime library', 'Operating System Kernel'],
          ['Context Switch Speed', 'Very fast (no Mode Switch)', 'Slower (requires syscall trap into Kernel Mode)'],
          ['Blocking Syscall Effect', 'Blocks ALL sibling threads (`N:1`)', 'Only calling thread blocks; siblings keep running'],
          ['Multi-Core Parallelism', 'Zero true parallelism (1 kernel schedulable unit)', 'Full SMP multi-core parallel execution'],
          ['OS Portability / Examples', 'OS-independent; GNU `pth`, Green Threads', 'OS-dependent; Linux NPTL `pthreads`, Windows Threads'],
        ],
      },
      keyPoints: [
        'Clearly link Many-to-One (`ULT`) vs One-to-One (`KLT`) vs Many-to-Many (`Go runtime`).',
      ],
      examTip: 'Draw the User-Space / Kernel-Space thread mapping diagram, explain blocking syscall behavior explicitly, and attach the 5-row comparison table.',
      conclusion: 'General-purpose OSes (Linux, Windows) standardize on 1:1 Kernel-Level Threads for multi-core speed, while modern async languages layer M:N tasks atop them.',
    },
  },

  // ================= Topic 2.5 — CPU Scheduling Foundations & Criteria =================
  {
    id: 'OS-PYQ-U02-013',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-5',
    topicTitle: 'CPU Scheduling Foundations and Criteria',
    lessonId: 'os-u02-l09',
    crossLinkedLessonIds: ['os-u02-l10', 'os-u02-l11'],
    question: '______ algorithms tend to minimize process flow time; FIFO scheduling is ______.',
    originalWording: '______ algorithms tend to minimize process flow time. [MAKAUT 2023–24, Q1(vi)] / FIFO scheduling is ______. [MAKAUT 2022–23, Q1(iv)] / What is turnaround time? / What is throughput? [WBUT short-answer]',
    group: 'A',
    type: 'fill_blank',
    marks: 1,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2023–24', questionNumber: 'Q1(vi)', rawLabel: 'MAKAUT 2023–24, Q1(vi)' },
      { university: 'MAKAUT', year: '2022–23', questionNumber: 'Q1(iv)', rawLabel: 'MAKAUT 2022–23, Q1(iv)' },
      { university: 'WBUT', rawLabel: 'WBUT Short-Answer Collection' },
    ],
    isRepeated: true,
    answer: {
      directAnswer: 'Shortest Job First (SJF / SRTF); Non-preemptive scheduling (and fair / starvation-free)',
      definition: 'Process flow time (Turnaround Time = `CT - AT`) is minimized globally by Shortest Job First / SRTF; FIFO (FCFS) is strictly non-preemptive.',
      explanation: ['Throughput = total jobs completed per unit time; Turnaround Time = Completion Time minus Arrival Time.'],
      keyPoints: ['SJF minimizes both Average Waiting Time and Average Flow/Turnaround Time for batch jobs.'],
      conclusion: 'Knowing optimization winners separates scheduling one-liners cleanly.',
    },
  },
  {
    id: 'OS-PYQ-U02-014',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-5',
    topicTitle: 'CPU Scheduling Foundations and Criteria',
    lessonId: 'os-u02-l09',
    crossLinkedLessonIds: ['os-u02-l13'],
    question: 'Explain CPU scheduling criteria, preemptive vs. non-preemptive scheduling, and compare FCFS, SJF, Round Robin, and Priority algorithms.',
    originalWording: 'Explain CPU scheduling criteria. [WBUT 2019 CS] / Explain preemptive scheduling, non-preemptive scheduling and scheduling criteria. [WBUT 2014 IT; 2017 CS] / Discuss FCFS, SJF, Round Robin and Priority scheduling algorithms. [WBUT 2019 IT]',
    group: 'C',
    type: 'long_answer',
    marks: 8,
    isPYQ: true,
    examReferences: [
      { university: 'WBUT', year: '2014', branch: 'IT', rawLabel: 'WBUT 2014 IT' },
      { university: 'WBUT', year: '2017', branch: 'CS', rawLabel: 'WBUT 2017 CS' },
      { university: 'WBUT', year: '2019', branch: 'CS', rawLabel: 'WBUT 2019 CS' },
      { university: 'WBUT', year: '2019', branch: 'IT', rawLabel: 'WBUT 2019 IT' },
    ],
    isRepeated: true,
    diagramId: 'preemptive-compare',
    answer: {
      definition: 'CPU Scheduling selects which ready process receives CPU cores over time, guided by five measurable performance criteria and either Preemptive or Non-Preemptive dispatch rules.',
      memoryTrick: '5 Criteria "C-T / T-W-R": MAXIMIZE CPU Utilization & Throughput; MINIMIZE Turnaround, Waiting, and Response Time.',
      sections: [
        {
          heading: '2. Five CPU Scheduling Criteria',
          badge: 'Criteria',
          numberedPoints: [
            'CPU Utilization (Maximize, aim 40%–90%): Percentage of time the CPU core executes active instructions rather than sitting idle.',
            'Throughput (Maximize): Number of processes completed per unit of time.',
            'Turnaround Time (Minimize): Total elapsed time from submission (`AT`) to completion (`CT`): `TAT = CT - AT`.',
            'Waiting Time (Minimize): Total time spent sitting idle in the Ready Queue: `WT = TAT - Burst Time`.',
            'Response Time (Minimize): Elapsed time from job submission until its VERY FIRST CPU output starts (`FirstStart - AT`)—vital for interactive UX.',
          ],
        },
        {
          heading: '3. Preemptive vs. Non-Preemptive Scheduling',
          badge: 'Scheduling Modes',
          bullets: [
            'Non-Preemptive (Cooperative): Once allocated, a process retains the CPU until it voluntarily terminates or blocks for I/O (e.g., FCFS, Non-preemptive SJF). Lower switch overhead, simpler shared-data handling, but poor interactive response.',
            'Preemptive: The OS kernel forcibly suspends a running process upon timer quantum expiry or arrival of an urgent/shorter job (`Running -> Ready`), e.g., Round Robin, SRTF, Preemptive Priority. Ensures low response time at slightly higher context-switch cost.',
          ],
        },
        {
          heading: '4. Core CPU Scheduling Algorithms',
          badge: 'Algorithms',
          numberedPoints: [
            'First-Come, First-Served (FCFS): Strictly FIFO non-preemptive. Simple and starvation-free, but suffers the **Convoy Effect** (short jobs stuck behind one long CPU-heavy process).',
            'Shortest Job First (SJF) / SRTF: Selects minimum CPU burst (`SJF` non-preemptive; `SRTF` preemptive). Mathematically proves minimum Average Waiting Time, though requires estimating future bursts (exponential averaging) and risks Starvation of long jobs.',
            'Round Robin (RR): Preemptive cyclic queue with fixed time quantum `q` (10–100 ms). Eliminates starvation and gives crisp interactive Response Time.',
            'Priority Scheduling: Picks highest-priority process (static or dynamic). Solves urgent deadlines but risks indefinite blocking (**Starvation**) of low-priority jobs—cured cleanly via **Aging** (gradually raising priority of long-waiting processes).',
          ],
        },
      ],
      explanation: [
        'Synthesizes scheduling criteria, preemptive vs non-preemptive contrast, and the 4 classic CPU algorithms.',
      ],
      formulas: [
        'Turnaround Time (TAT) = Completion Time (CT) - Arrival Time (AT)',
        'Waiting Time (WT) = Turnaround Time (TAT) - Burst Time (BT)',
        'Response Time (RT) = First CPU Start Time - Arrival Time (AT)',
      ],
      table: {
        headers: ['Algorithm', 'Preemptive?', 'Starvation Risk', 'Key Strength', 'Main Weakness'],
        rows: [
          ['FCFS', 'No', 'None', 'Simple FIFO; zero starvation', 'Convoy Effect; high Avg WT'],
          ['SJF / SRTF', 'No / Yes', 'Yes (long jobs)', 'Provably minimal Average WT', 'Burst prediction needed; starvation'],
          ['Round Robin', 'Yes (timer `q`)', 'None', 'Best interactive Response Time', 'Higher context switches if `q` too small'],
          ['Priority', 'Optional', 'Yes (low priority)', 'Handles real-time/OS urgency', 'Starvation (solved via Aging)'],
        ],
      },
      keyPoints: [
        'Always write TAT, WT, and RT formulas cleanly and state Aging as the fix for Priority/SJF starvation.',
      ],
      examTip: 'Present Criteria -> Preemptive vs Non-Preemptive -> All 4 Algorithms with pros/cons + summary comparison table for 8/8 marks.',
      conclusion: 'Because no single algorithm optimizes every metric simultaneously, modern OSes (Linux CFS, Windows MLFQ) combine time-slicing, dynamic priorities, and aging.',
    },
  },
  {
    id: 'OS-PYQ-U02-015',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-5',
    topicTitle: 'CPU Scheduling Foundations and Criteria',
    lessonId: 'os-u02-l13',
    crossLinkedLessonIds: ['os-u03-l01', 'os-u03-l05'],
    question: 'Explain how process synchronization and CPU scheduling go hand in hand.',
    originalWording: 'Explain how synchronization and scheduling go hand in hand. (part of an 8+7-mark question) [MAKAUT 2022–23, Q9]',
    group: 'C',
    type: 'multi_part',
    marks: 7,
    isPYQ: true,
    examReferences: [{ university: 'MAKAUT', year: '2022–23', questionNumber: 'Q9 (Part)', rawLabel: 'MAKAUT 2022–23, Q9' }],
    isRepeated: false,
    diagramId: 'scheduler-queues',
    answer: {
      definition: 'Process Synchronization and CPU Scheduling are deeply interdependent subsystems: preemptive scheduling generates arbitrary interleavings that demand synchronization locks, while blocking synchronization primitives rely directly on the CPU scheduler to suspend and wake threads cleanly.',
      memoryTrick: 'Scheduler causes Races (needs Locks); Locks sleep/wake via Scheduler (needs Queues + Priority Inheritance).',
      sections: [
        {
          heading: '2. Four Concrete Ways Scheduling & Synchronization Depend on Each Other',
          badge: '7-Mark Core',
          numberedPoints: [
            'Preemptive Interleaving Creates Race Conditions: When the timer interrupt of a preemptive scheduler suspends Process `P1` right in the middle of updating `balance = balance + 100` and dispatches `P2`, unsynchronized shared memory corrupts (`Race Condition`). Thus preemptive scheduling necessitates Critical Section locks.',
            'Blocking Synchronization Uses Scheduler State Queues: Calling `wait(S)` when a semaphore resource is busy does NOT busy-wait forever—the synchronization primitive invokes the scheduler (`block()`), transitioning `Running -> Waiting` on the semaphore queue so the CPU scheduler dispatches another ready job productively.',
            'Wakeup Handoff (`signal()` / `notify()`): Releasing a lock moves a blocked thread back `Waiting -> Ready`, placing its PCB onto the CPU Ready Queue for future scheduling.',
            'Priority Inversion & Priority Inheritance Protocol: When a Low-priority process holds a lock needed by a High-priority process while Medium-priority jobs keep preempting the Low-priority holder, only **Priority Inheritance inside the scheduler** resolves the stall cleanly.',
          ],
        },
        {
          heading: '3. Worked Scenario (Timer Preemption Inside Counter Update)',
          badge: 'Example',
          paragraphs: [
            'If `P1` loads `counter = 5`, gets preempted by the scheduler before storing `6`, and `P2` loads `5` and writes `4`, `P1` resumes and overwrites `6`—losing `P2`’s update. Wrapping that update in a blocking mutex connects critical-section safety directly to the scheduler’s wait queue.',
          ],
        },
      ],
      explanation: [
        'Explains bidirectional coupling: scheduler preemption triggers concurrency races, while blocking synchronization schedules wait/ready state shifts.',
      ],
      keyPoints: [
        'Linked canonically with Unit 03 Topic 3.8 per combined-paper provenance (`MAKAUT 2022–23 Q9`).',
        'Mention `Spinlocks vs Blocking Semaphores` and `Priority Inversion` for standout 7-mark depth.',
      ],
      examTip: 'Present both directions explicitly ("Scheduling drives Synchronization" + "Synchronization drives Scheduling") plus the Priority Inversion example.',
      conclusion: 'OS schedulers determine when concurrent bugs can occur, and synchronization primitives rely on scheduler wait queues to avoid wasting CPU cycles.',
    },
  },

  // ================= Topic 2.6, 2.7, 2.8, 2.12 — Scheduling Algorithms & Numericals =================
  {
    id: 'OS-PYQ-U02-016',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-6',
    topicTitle: 'FCFS, SJF and SRTF Scheduling',
    lessonId: 'os-u02-l11',
    crossLinkedLessonIds: ['os-u06-l03'],
    question: 'Compare Shortest Job First (SJF) and Shortest Remaining Time First (SRTF) scheduling.',
    originalWording: 'Compare SJF and SRTF. (5 marks; the spooling portion of the original combined question belongs to Unit 06) [MAKAUT 2022–23, Q4]',
    group: 'B',
    type: 'five_mark',
    marks: 5,
    isPYQ: true,
    examReferences: [{ university: 'MAKAUT', year: '2022–23', questionNumber: 'Q4 (Scheduling Portion)', rawLabel: 'MAKAUT 2022–23, Q4' }],
    isRepeated: false,
    diagramId: 'preemptive-compare',
    answer: {
      definition: 'Shortest Job First (SJF) is a non-preemptive scheduling algorithm that selects the waiting process with the smallest total CPU burst once the CPU becomes idle, whereas Shortest Remaining Time First (SRTF) is its preemptive counterpart that interrupts a running job immediately if a new arrival has a strictly smaller remaining burst.',
      memoryTrick: 'SJF = Checks burst ONLY when CPU frees up; SRTF = Checks remaining burst on EVERY new arrival!',
      sections: [
        {
          heading: '2. Working Difference With Worked Comparison',
          badge: '5-Mark Core',
          numberedPoints: [
            'SJF Decision Point: CPU runs current job to completion (or I/O block), then picks min total `BT` from Ready Queue.',
            'SRTF Decision Point: Whenever a new process arrives at time `t`, compare `new_BT < current_remaining_BT`; if true, preempt immediately (`Running -> Ready`).',
            'Worked Benchmark (`P1(0,7), P2(2,4), P3(4,1), P4(5,4)`): SJF runs `[0 P1 7][7 P3 8][8 P2 12][12 P4 16]` yielding Avg WT = `4.0 ms`. SRTF runs `[0 P1 2][2 P2 4][4 P3 5][5 P2 7][7 P4 11][11 P1 16]` reducing Avg WT to `3.0 ms`.',
          ],
        },
      ],
      explanation: [
        'Spooling portion of combined Q4 is cross-referenced canonically inside Unit 06 Topic 6.3 (`OS-PYQ-U06-007`).',
      ],
      table: {
        headers: ['Aspect', 'SJF (Non-Preemptive)', 'SRTF (Preemptive SJF)'],
        rows: [
          ['Preemption', 'No (runs burst to completion)', 'Yes (preempts if new BT < remaining BT)'],
          ['Avg Waiting Time', 'Optimal among non-preemptive algorithms', 'Global mathematical minimum among all schedulers'],
          ['Context Switch Overhead', 'Lower (switches only on job finish)', 'Higher (extra switches upon shorter arrivals)'],
          ['Short-Job Response Time', 'Poor if long job arrived just earlier', 'Excellent (short jobs cut in right away)'],
          ['Common Limitation', 'Cannot know exact future bursts; risks starvation', 'Same + higher preemption/switch bookkeeping'],
        ],
      },
      keyPoints: [
        'Note both rely on Exponential Averaging (`tau_(n+1) = alpha * t_n + (1 - alpha) * tau_n`) to estimate upcoming CPU bursts.',
        'Combined MAKAUT Q4 Spooling portion lives in Unit 06 (`OS-PYQ-U06-007`).',
      ],
      examTip: 'Give the 1-line distinction, draw both Gantt schedules on `P1..P4` showing `4.0 vs 3.0` Avg WT, and close with the 5-row comparison table.',
      conclusion: 'SRTF achieves strictly lower or equal waiting time compared to SJF whenever shorter bursts arrive mid-execution.',
    },
  },
  {
    id: 'OS-PYQ-U02-017',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-12',
    topicTitle: 'CPU Scheduling Numericals (FCFS, SJF, SRTF, RR, Priority)',
    lessonId: 'os-u02-l10',
    crossLinkedLessonIds: ['os-u02-l11', 'os-u02-l12'],
    question: 'Explain Multilevel Feedback Queue (MLFQ) scheduling and CPU criteria; calculate Average WT & TAT using FCFS, SJF, SRTF, and Round Robin (q = 2) with Gantt charts.',
    originalWording: 'Explain Multilevel Feedback Queue Scheduling and list CPU scheduling criteria; calculate avg WT and TAT using RR (q=2) and SRTF. (5+5+5 marks) [MAKAUT 2022–23, Q7] / Solve scheduling problems using FCFS, SJF, RR, Preemptive Priority. [WBUT 2016–2022 repeated; WBUT 2019 CS]',
    group: 'C',
    type: 'numerical',
    marks: 15,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2022–23', questionNumber: 'Q7', rawLabel: 'MAKAUT 2022–23, Q7' },
      { university: 'WBUT', year: '2016–2022', rawLabel: 'WBUT Archive (2016–2022 Repeated Numericals)' },
      { university: 'WBUT', year: '2019', branch: 'CS', rawLabel: 'WBUT 2019 CS' },
    ],
    isRepeated: true,
    diagramId: 'mlfq-queues',
    requiresVerification: true,
    verificationNote: 'Original typed Q7 [MAKAUT 2022–23] did not transcribe the process Arrival/Burst table. Below gives complete 5-mark theory for MLFQ + CPU Scheduling Criteria AND solves a standard 4-process benchmark `[P1(0,7), P2(2,4), P3(4,1), P4(5,4)]` across FCFS, SJF, SRTF, and RR (q=2). Open the interactive CPU simulator to test any exact exam paper table.',
    simulatorPreset: { simulatorId: 'sim-cpu-scheduling', label: 'Open CPU Gantt Simulator (FCFS / SJF / SRTF / RR)' },
    answer: {
      definition: 'Multilevel Feedback Queue (MLFQ) scheduling partitions the Ready Queue into prioritized tiers (`Q0, Q1, Q2...`) where processes dynamically move between queues based on observed CPU burst behavior, paired with Aging to prevent starvation.',
      memoryTrick: '5 MLFQ Parameters: Queues count, Scheduling per queue, Promotion (Aging), Demotion (CPU hog drops), Initial entry queue.',
      explanation: ['Structured across all 3 subparts (`5 + 5 + 5 = 15 marks`) matching MAKAUT 2022–23 Q7.'],
      subparts: [
        {
          label: '(a) Multilevel Feedback Queue (MLFQ) Scheduling — Theory & Mechanics',
          marks: 5,
          definition: 'Unlike static Multilevel Queue (MLQ), MLFQ lets processes migrate across queues dynamically based on CPU usage.',
          content: [
            '1. Multi-Tier Priority Structure: Example 3 queues—`Q0` (RR `q = 8 ms`, highest), `Q1` (RR `q = 16 ms`, medium), `Q2` (FCFS, lowest). `Q1` runs only when `Q0` is empty; `Q2` runs only when `Q0` and `Q1` are empty.',
            '2. Demotion of CPU Hogs: Every new job enters `Q0`. If it fails to finish or yield for I/O within 8 ms, it demotes to `Q1`, and if it uses all 16 ms there, it moves to batch `Q2`. Short interactive jobs stay fast in `Q0`!',
            '3. Promotion / Aging Against Starvation: A process waiting too long in `Q2` gets promoted upward to `Q1` or `Q0` automatically.',
          ],
        },
        {
          label: '(b) Five CPU Scheduling Criteria',
          marks: 5,
          content: [
            '1. CPU Utilization (Max): Keep CPU busy (`40%–90%` realistic).',
            '2. Throughput (Max): Completed processes per second.',
            '3. Turnaround Time (Min): Total `CT - AT` from submission to finish.',
            '4. Waiting Time (Min): Pure ready-queue wait `TAT - BT`.',
            '5. Response Time (Min): Time from arrival until first CPU start (`FirstStart - AT`).',
          ],
        },
      ],
      numericalWorking: {
        givenData: ['Illustrative Dataset: P1(AT=0, BT=7), P2(AT=2, BT=4), P3(AT=4, BT=1), P4(AT=5, BT=4)', 'Algorithms: FCFS, Non-Preemptive SJF, Preemptive SRTF, Round Robin (q = 2)'],
        required: 'Gantt Charts, Turnaround Time (TAT), and Waiting Time (WT) averages',
        formulaOrAlgorithm: 'TAT = CT - AT; WT = TAT - BT',
        calculations: [
          '1. FCFS Gantt: `[0 P1 7][7 P2 11][11 P3 12][12 P4 16]` -> CT: 7, 11, 12, 16 | TAT: 7, 9, 8, 11 (Avg=8.75) | WT: 0, 5, 7, 7 (Avg=4.75)',
          '2. Non-Preemptive SJF Gantt: `[0 P1 7][7 P3 8][8 P2 12][12 P4 16]` -> CT: 7, 12, 8, 16 | TAT: 7, 10, 4, 11 (Avg=8.00) | WT: 0, 6, 3, 7 (Avg=4.00)',
          '3. Preemptive SRTF Gantt: `[0 P1 2][2 P2 4][4 P3 5][5 P2 7][7 P4 11][11 P1 16]` -> CT: 16, 7, 5, 11 | TAT: 16, 5, 1, 6 (Avg=7.00) | WT: 9, 1, 0, 2 (Avg=3.00)',
          '4. Round Robin (q=2) Gantt: `[0 P1 2][2 P1 4][4 P2 6][6 P3 7][7 P1 9][9 P4 11][11 P2 13][13 P1 14][14 P4 16]` -> Ready queue order at ties adds newly arrived jobs BEFORE re-queueing preempted process! -> CT: 14, 13, 7, 16 | TAT: 14, 11, 3, 11 (Avg=9.75) | WT: 7, 7, 2, 7 (Avg=5.75)',
        ],
        finalAnswer: 'Avg WT Comparison -> SRTF: 3.00 (minimum) < SJF: 4.00 < FCFS: 4.75 < RR(q=2): 5.75.',
        verification: 'Total bursts = 7 + 4 + 1 + 4 = 16 units; all four Gantt charts finish at t = 16 with zero unaccounted CPU idle time.',
      },
      keyPoints: [
        'In Round Robin numericals, ALWAYS enqueue newly arriving jobs at time t BEFORE appending the time-sliced running process.',
        'Include the MLFQ 3-queue feedback diagram when answering Subpart (a).',
      ],
      examTip: 'Present each calculation with a neat table (`PID | AT | BT | CT | TAT | WT`) plus clear `[0 P1 2]...` Gantt boxes.',
      conclusion: 'MLFQ achieves responsive time-sharing without prior burst knowledge, while SRTF yields the mathematical minimum Average Waiting Time.',
    },
  },
  {
    id: 'OS-PYQ-U02-018',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-7',
    topicTitle: 'Round Robin and Time Quantum',
    lessonId: 'os-u02-l12',
    question: 'Explain the CPU-efficiency formula for Round Robin for q = infinity, q > r, s < q < r, s = q < r, and q ≈ 0.',
    originalWording: 'Explain the CPU-efficiency formula for Round Robin for q=∞, q>r, s<q<r, s=q<r, and q≈0. (3×5 marks as transcribed) [MAKAUT 2023–24, Q11]',
    group: 'C',
    type: 'multi_part',
    marks: 15,
    isPYQ: true,
    examReferences: [{ university: 'MAKAUT', year: '2023–24', questionNumber: 'Q11', rawLabel: 'MAKAUT 2023–24, Q11' }],
    isRepeated: false,
    requiresVerification: true,
    verificationNote: 'Source Clarification Required: Meanings of symbols `s` and `r` (and exact 3x5 subpart split) were omitted from the typed transcription. Standard Silberschatz/Tanenbaum convention treats `q` = time quantum, `s` = context-switch overhead time, and `r` = average CPU burst / execution time per process (`efficiency = useful work / (useful work + switch overhead)`).',
    answer: {
      definition: 'Under Tanenbaum’s classical CPU-efficiency model for Round Robin scheduling, CPU Efficiency measures the proportion of clock time doing useful process execution (`q` or `r`) versus context-switching overhead (`s`).',
      memoryTrick: 'Remember: 1 slice = useful work `q` + overhead `s`. So Efficiency = `q / (q + s)`. When `q = s`, half is wasted (`50%`)!',
      sections: [
        {
          heading: '2. Explicit Parameter Convention (Define First in Exam)',
          badge: 'Definitions',
          bullets: [
            '`q`: Round Robin time quantum length.',
            '`s`: Context-switch overhead time required to save old PCB & load new PCB.',
            '`r`: Average CPU burst length required per process.',
          ],
        },
        {
          heading: '3. Case-by-Case Boundary Analysis',
          badge: '15-Mark Analysis',
          numberedPoints: [
            'Case 1 — `q = infinity` (Unbounded Quantum): No process is ever timer-preempted; each burst runs completely and switches once on exit/I-O. Efficiency = `r / (r + s) -> ~100%` (as `s << r`), while Round Robin degenerates identically into Non-Preemptive FCFS with high waiting variance.',
            'Case 2 — `q > r` (Quantum Exceeds Typical Burst): Almost every process completes inside its very first time slice (`1` switch per burst). Efficiency stays near `r / (r + s) ≈ 95%–99%`, offering good efficiency with bounded preemption if an unusually long job arrives.',
            'Case 3 — `s < q < r` (Practical Multi-Quantum Regime): Each long process receives multiple time slices of size `q`, paying context-switch overhead `s` after each slice. Useful fraction per cycle = `q / (q + s)` (e.g., `q = 20 ms, s = 1 ms` yields `20/21 = 95.2%`), giving crisp interactive response time AND high throughput.',
            'Case 4 — `s = q < r` (Equal Quantum & Switch Time): Every `q` milliseconds of application execution immediately spends `s = q` milliseconds switching PCBs. Efficiency drops strictly to `q / (q + q) = 0.50 (50%)`—half the CPU power is lost to OS administration.',
            'Case 5 — `q ≈ 0` (`q << s`, Microscopic Quantum): As `q` shrinks toward zero, context-switch overhead `s` dominates every cycle, so `q / (q + s) -> 0%`. The CPU executes almost purely kernel switching (complete overhead collapse).',
          ],
        },
      ],
      explanation: [
        'Complete 5-case mathematical efficiency breakdown for MAKAUT 2023–24 Q11.',
      ],
      formulas: [
        'If burst completes in 1 quantum (q >= r): CPU Efficiency = r / (r + s)',
        'If burst spans multiple quanta (s < q < r): CPU Efficiency ≈ q / (q + s)',
        'Degenerate equality (q = s < r): CPU Efficiency = 50%',
      ],
      table: {
        headers: ['Condition', 'Switches per Burst', 'Efficiency Formula', 'Operational Effect'],
        rows: [
          ['q = infinity', '1 switch at completion', 'r / (r + s) -> ~100%', 'Becomes FCFS; slow interactive response'],
          ['q > r', 'Usually 1 switch', 'r / (r + s) (~98%)', 'High efficiency; rare preemption'],
          ['s < q < r', 'ceil(r / q) switches', 'q / (q + s) (~90–98%)', 'Optimal interactive RR operating window'],
          ['s = q < r', 'Many equal switches', 'q / (q + q) = 50%', 'Half of CPU cycles wasted switching'],
          ['q ≈ 0 (q << s)', 'Extreme continuous switches', 'q / (q + s) -> 0%', 'Severe overhead collapse'],
        ],
      },
      keyPoints: [
        'State explicit symbol assumptions (`q`, `s`, `r`) right at the top of your exam booklet so the examiner sees transparent definitions.',
        'Include a numeric example (`q=20ms, s=1ms` vs `q=1ms, s=1ms`) to anchor every formula.',
      ],
      examTip: 'Present Definitions -> 5 numbered cases with numeric example -> Formula Box -> 5-Row Summary Table.',
      conclusion: 'For responsive interactive servers without overhead collapse, `q` must stay comfortably inside `s << q` (typically `10–100 ms`).',
    },
  },

  // ================= Topic 2.9 — Multiprocessor & Real-Time Scheduling =================
  {
    id: 'OS-PYQ-U02-019',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-9',
    topicTitle: 'Multiprocessor and Real-Time Scheduling',
    lessonId: 'os-u02-l14',
    question: 'What are multiprocessor systems? Explain Multiprocessor Scheduling and Multiprocessor Feedback Queue Scheduling.',
    originalWording: 'Explain Multiprocessor Scheduling and Multiprocessor Feedback Queue Scheduling. [WBUT 2018 IT] / What are multiprocessor systems? [WBUT short-answer]',
    group: 'C',
    type: 'long_answer',
    marks: 8,
    isPYQ: true,
    examReferences: [
      { university: 'WBUT', year: '2018', branch: 'IT', rawLabel: 'WBUT 2018 IT' },
      { university: 'WBUT', rawLabel: 'WBUT Short-Answer Collection' },
    ],
    isRepeated: true,
    diagramId: 'multiprocessor-scheduling',
    answer: {
      definition: 'A Multiprocessor System tightly integrates two or more homogeneous or asymmetric CPUs sharing a common bus, clock, and physical main memory; Multiprocessor Scheduling coordinates thread assignment, cache affinity, and cross-core load balancing.',
      memoryTrick: 'AMP = Boss core assigns work; SMP = Peer cores self-schedule. Affinity = Keep thread on warm cache; Push/Pull = Rebalance idle cores.',
      sections: [
        {
          heading: '2. Approaches to Multiprocessor Scheduling',
          badge: 'SMP vs AMP',
          numberedPoints: [
            'Asymmetric Multiprocessing (AMP): One Master processor performs all kernel scheduling decisions, I/O processing, and syscall handling while Slave cores run user code only. Simple synchronization, but Master core bottlenecks.',
            'Symmetric Multiprocessing (SMP): Every processor is self-scheduling—either pulling from one Common Ready Queue (needs spinlock guarding) or owning Private Per-Core Ready Queues (preferred in Linux CFS for zero contention and cache locality).',
          ],
        },
        {
          heading: '3. Key SMP Design Mechanisms',
          badge: 'Core Mechanics',
          numberedPoints: [
            'Processor Affinity (`Soft` vs `Hard`): Migrating a running thread to another core invalidates warm L1/L2 cache lines. Soft Affinity tries to keep threads on their previous core; Hard Affinity (`sched_setaffinity`) binds threads strictly to allowed cores.',
            'Load Balancing (`Push` vs `Pull` Migration): To prevent one core running 8 queued jobs while Core 2 sits idle, Push Migration uses a periodic balance task checking queue skew, whereas Pull Migration lets an idle core steal waiting tasks from a busy neighbor.',
            'NUMA-Aware Placement: On Non-Uniform Memory Access boards, the scheduler aligns each thread on the CPU socket whose local memory controller holds its RAM pages.',
          ],
        },
        {
          heading: '4. Multilevel / Multiprocessor Feedback Queue Scheduling',
          badge: 'MLFQ',
          paragraphs: [
            'Feedback queues combine priority tiers (`Q0` short quantum -> `Q1` larger quantum -> `Q2` FCFS batch) with SMP balancing: short I/O bursts finish quickly in top queues while long CPU bursts sink downward and trigger Aging promotion if starved.',
          ],
        },
      ],
      explanation: [
        'Combines SMP scheduling, processor affinity, load balancing, and Multilevel Feedback Queues.',
      ],
      table: {
        headers: ['Aspect', 'Asymmetric (AMP)', 'Symmetric (SMP — Private Queues)'],
        rows: [
          ['Scheduling Authority', 'Single Master CPU only', 'Every core schedules independently'],
          ['Scalability Bottleneck', 'Master core saturates fast', 'Scales cleanly to 64–256+ cores'],
          ['Cache Warmth & Affinity', 'Needs global dispatch tracking', 'Naturally preserves core L1/L2 cache locality'],
        ],
      },
      keyPoints: [
        'Always mention Processor Affinity + Push/Pull Migration + Per-Core Queues in SMP answers.',
      ],
      examTip: 'Draw the SMP Private-Queue + Migration diagram and cleanly separate AMP/SMP, Affinity, Push/Pull Load Balancing, and Feedback Queues.',
      conclusion: 'Modern OS kernels combine per-core SMP queues, cache affinity, and feedback priorities to maximize parallel throughput without starving interactive jobs.',
    },
  },
  {
    id: 'OS-PYQ-U02-020',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-9',
    topicTitle: 'Real-Time Scheduling — RM and EDF (VIDYA Practice)',
    lessonId: 'os-u02-l15',
    question: 'Compare Rate Monotonic (RM) vs. Earliest Deadline First (EDF) on `T1(C=25, P=50)` and `T2(C=35, P=80)`.',
    group: 'B',
    type: 'numerical',
    marks: 5,
    isPYQ: false,
    examReferences: [{ university: 'VIDYA', rawLabel: 'VIDYA Syllabus Practice (MAKAUT Unit 02 RM & EDF)' }],
    isRepeated: false,
    diagramId: 'realtime-rm-edf',
    answer: {
      definition: 'Rate Monotonic (RM) is a static-priority real-time scheduler assigning higher priority to tasks with shorter periods (`1 / P`), whereas Earliest Deadline First (EDF) is a dynamic-priority scheduler always dispatching the runnable task whose absolute deadline occurs soonest.',
      memoryTrick: 'RM = Static Priority (Smaller Period P -> Higher Priority, Bound n(2^(1/n)-1)); EDF = Dynamic Priority (Earliest Deadline Wins, Bound 100%).',
      sections: [
        {
          heading: '2. Theoretical Bounds & Preemption Rules',
          badge: '5-Mark Core',
          numberedPoints: [
            'Rate Monotonic Bound: `U <= n * (2^(1/n) - 1)` -> for `n=1`: `100%`, `n=2`: `82.8%`, `n -> infinity`: `ln(2) ≈ 69.3%`. If total CPU utilization lies between `82.8%` and `100%`, RM cannot guarantee schedulability.',
            'EDF Optimality Theorem: Any periodic task set with total utilization `Sum(C_i / P_i) <= 1.0 (100%)` is strictly guaranteed schedulable under EDF without missing a single deadline.',
          ],
        },
      ],
      explanation: ['Silberschatz benchmark demonstrating why dynamic EDF succeeds at 93.75% utilization where static RM fails.'],
      formulas: [
        'Total CPU Utilization: U = Sum(C_i / P_i)',
        'RM Utilization Guarantee Bound: U <= n * (2^(1/n) - 1) [82.8% for n=2]',
        'EDF Exact Schedulability Condition: U <= 1.0 (100%)',
      ],
      numericalWorking: {
        givenData: ['Task T1: Execution C1 = 25 ms, Period P1 = 50 ms', 'Task T2: Execution C2 = 35 ms, Period P2 = 80 ms'],
        required: 'Compute Total Utilization U and construct both RM and EDF timelines from t = 0..100',
        formulaOrAlgorithm: 'U = C1/P1 + C2/P2; RM Bound (n=2) = 0.828; EDF Bound = 1.00',
        calculations: [
          '1. Utilization: U = 25/50 + 35/80 = 0.50 + 0.4375 = 0.9375 (93.75%). Note: 82.8% < 93.75% <= 100%.',
          '2. Rate Monotonic (`P1=50 < P2=80` => T1 ALWAYS outranks T2): `[0..25] T1` finishes `T1(1)` | `[25..50] T2` runs 25 of 35 ms (10 ms left) | At `t=50`, `T1(2)` arrives and preempts `T2`! `[50..75] T1` finishes | `[75..80] T2` runs 5 more ms -> Total T2 = 30/35 ms at deadline `t=80` -> T2 MISSES DEADLINE!',
          '3. Earliest Deadline First (EDF): `[0..25] T1` (d=50 < d=80) | `[25..50] T2` (only job) | At `t=50`, `T1(2)` has deadline `d=100`, while `T2(1)` has `d=80`! Since `80 < 100`, `T2` retains CPU and finishes `[50..60]` (`60 <= 80`)! | `[60..85] T1(2)` completes cleanly (`85 <= 100`)!',
        ],
        finalAnswer: 'RM fails (T2 misses deadline at t = 80); EDF meets all deadlines (`60 <= 80` and `85 <= 100`).',
        verification: 'Total utilization 93.75% <= 100% satisfies EDF theorem; RM timeline proves why RM breaks above its 82.8% guarantee.',
      },
      keyPoints: ['VIDYA Syllabus Practice question ensuring full MAKAUT Unit 02 Real-Time Scheduling numerical readiness.'],
      examTip: 'Compute Utilization `U` first, compare against `0.828` and `1.00`, then trace the critical decision point at `t = 50`!',
      conclusion: 'EDF extracts up to 100% of single-core RTOS capacity via dynamic deadline comparison, whereas simpler fixed-priority RM hits theoretical saturation earlier.',
    },
  },

  // ================= Topic 2.10 & 2.11 — Forking, Special Processes & Traps =================
  {
    id: 'OS-PYQ-U02-021',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-10',
    topicTitle: 'Forking and Special Process Types',
    lessonId: 'os-u02-l01',
    question: 'Explain fork(), orphan processes, zombie processes, and daemon processes, and write a C program using fork() demonstrating parent–child execution.',
    originalWording: 'Explain forking, orphan processes, zombie processes and daemon processes. [MAKAUT 2022–23, Q11; WBUT 2022] / Write a C program using fork() to demonstrate the parent–child relationship. [WBUT 2017 CS; 2022] / Explain fork(). [WBUT short-answer]',
    group: 'C',
    type: 'programming',
    marks: 8,
    isPYQ: true,
    examReferences: [
      { university: 'MAKAUT', year: '2022–23', questionNumber: 'Q11', rawLabel: 'MAKAUT 2022–23, Q11' },
      { university: 'WBUT', year: '2017', branch: 'CS', rawLabel: 'WBUT 2017 CS' },
      { university: 'WBUT', year: '2022', rawLabel: 'WBUT 2022' },
    ],
    isRepeated: true,
    diagramId: 'fork-process-states',
    answer: {
      definition: 'In POSIX/UNIX Operating Systems, `fork()` is the system call that creates a brand-new Child Process by duplicating the calling Parent Process’s address space (lazily via Copy-on-Write) and open descriptors; improper parent termination handling creates Orphan or Zombie processes.',
      memoryTrick: 'fork() = Called ONCE, Returns TWICE (0 = Child, >0 = Parent). Orphan = No Parent (init adopts); Zombie = Dead Child waiting wait().',
      sections: [
        {
          heading: '2. Return Values of `fork()` & Execution Rule',
          badge: 'System Call',
          numberedPoints: [
            '`pid == 0` -> Executing inside the newly created Child Process (`getpid()` returns its own new PID, `getppid()` returns Parent PID).',
            '`pid > 0` -> Executing inside the Parent Process (`pid` equals the newly spawned Child’s PID).',
            '`pid < 0` (`-1`) -> Error (process limit `RLIMIT_NPROC` or memory exhaustion).',
            'Note: `n` sequential `fork()` calls create `2^n` total processes (`2^n - 1` new children).',
          ],
        },
        {
          heading: '3. Special Process Types Explained',
          badge: 'Key Concepts',
          numberedPoints: [
            'Orphan Process: A still-running Child whose Parent terminated *before* calling `wait()`. The kernel immediately reparents ("adopts") the Orphan to `PID 1` (`init`/`systemd`), which periodically calls `wait()` when the child later exits.',
            'Zombie Process (`State Z`): A Child that has already exited (`exit()`), freeing its RAM pages, yet its tiny PCB entry and exit status remain stuck in the kernel process table because its alive Parent has NOT yet invoked `wait()`. Many zombies exhaust the PID table!',
            'Daemon Process: A long-lived background system service (e.g., `sshd`, `httpd`, `cron`) detached from any controlling keyboard/terminal. Created cleanly via double-`fork()` + `setsid()` + closing `stdin/stdout/stderr` (or redirecting to `/dev/null`).',
          ],
        },
      ],
      explanation: [
        'Covers `fork()`, Orphan, Zombie, and Daemon definitions alongside a clean working C implementation with `wait(NULL)`.',
      ],
      table: {
        headers: ['Process Type', 'Who Exited First?', 'Current State', 'Who Reaps / Resolves It?'],
        rows: [
          ['Normal Child', 'Child exits while Parent calls `wait()`', 'Cleanly terminated', 'Parent immediately collects exit code'],
          ['Orphan Process', 'Parent exits before Child', 'Still running (`R`/`S`)', 'Kernel reparents Child to `PID 1` (`init`)'],
          ['Zombie Process', 'Child exits; Parent alive without `wait()`', 'Dead (`Z` in `ps`)', 'Parent calls `wait()` / `SIGCHLD` or exits'],
          ['Daemon Process', 'Original starter exits cleanly', 'Detached background service', 'Managed by `systemd`/`PID 1`'],
        ],
      },
      codeBlock: {
        lang: 'c',
        code: `#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main(void) {
    pid_t pid = fork();

    if (pid < 0) {
        perror("fork failed");
        return 1;
    } else if (pid == 0) {
        // Executes ONLY in Child Process
        printf("Child:  PID = %d, Parent PPID = %d\\n", getpid(), getppid());
        _exit(0);
    } else {
        // Executes ONLY in Parent Process (pid == child's PID)
        printf("Parent: PID = %d spawned Child = %d\\n", getpid(), pid);
        wait(NULL); // Reaps child cleanly -> prevents Zombie state
        printf("Parent: Child reaped cleanly.\\n");
    }
    return 0;
}`,
      },
      keyPoints: [
        'Calling `wait(NULL)` or `waitpid()` inside the parent guarantees clean reaping and avoids Zombie accumulation.',
        'Copy-on-Write (CoW) lets `fork()` avoid copying gigabytes of parent RAM until either process writes a page.',
      ],
      examTip: 'Draw the `Parent -> Zombie vs Orphan` lifecycle diagram + 4-row comparison table + exact `fork()` C code with `pid < 0`, `pid == 0`, and `wait(NULL)`.',
      conclusion: '`fork()` paired with `exec()` and `wait()` forms the modular process-tree backbone of UNIX/Linux shells and server daemons.',
    },
  },
  {
    id: 'OS-PYQ-U02-022',
    courseId: 'operating-systems',
    unitId: 'unit-02-process-management',
    topicId: 'topic-2-11',
    topicTitle: 'Trap, Interrupt and Process Execution Events',
    lessonId: 'os-u02-l04',
    crossLinkedLessonIds: ['os-u01-l03', 'os-u06-l04'],
    question: 'Explain trap versus interrupt, and whether traps can be generated intentionally by a user program.',
    originalWording: 'Explain cooperative process, interrupt, trap versus interrupt, and whether traps can be generated intentionally. [WBUT 2019 IT] / What is a trap? [WBUT short-answer collection]',
    group: 'C',
    type: 'long_answer',
    marks: 8,
    isPYQ: true,
    examReferences: [
      { university: 'WBUT', year: '2019', branch: 'IT', rawLabel: 'WBUT 2019 IT' },
      { university: 'WBUT', rawLabel: 'WBUT Short-Answer Collection' },
    ],
    isRepeated: true,
    diagramId: 'syscall-flow',
    answer: {
      definition: 'Both Interrupts and Traps suspend normal user execution and jump via the Interrupt Vector Table into Kernel Mode (`Mode Bit = 0`), but differ fundamentally in origin and synchronization: Hardware Interrupts are asynchronous external device signals, whereas Traps are synchronous software events tied directly to the current instruction.',
      memoryTrick: 'Interrupt = Async External Hardware (Timer, Disk IRQ); Trap = Sync Internal Software (Error OR Intentional `syscall`!).',
      sections: [
        {
          heading: '2. Hardware Interrupt vs. Software Trap',
          badge: 'Comparison',
          numberedPoints: [
            'Hardware Interrupt (IRQ): Generated externally by I/O hardware (timer chip, NVMe controller, NIC, keyboard). Arrives **asynchronously** at any point between CPU instructions, independent of what the program is currently computing.',
            'Trap (Software Interrupt / Exception): Generated internally inside the CPU as a **synchronous** consequence of executing a specific instruction—either a fault (divide by zero, invalid memory page fault) or a programmed request.',
          ],
        },
        {
          heading: '3. Can Traps Be Generated Intentionally by a User Program?',
          badge: 'Direct Answer: YES',
          numberedPoints: [
            'Answer: YES — user programs intentionally generate traps routinely whenever they request privileged kernel services or hit software debuggers.',
            'Primary Intentional Mechanism — System Calls: Executing `syscall` (x86_64), `int 0x80` (x86 Linux), or `SVC` (ARM) inside `open()`, `read()`, or `fork()` deliberately raises a synchronous software trap switching `Mode Bit 1 -> 0` cleanly.',
            'Second Intentional Mechanism — Debugger Breakpoints: Instructions like `int 3` deliberately pause execution and trap into the OS/debugger (`gdb`) for inspection.',
            'Contrast With Unintentional Error Traps: Division by zero or dereferencing `NULL` triggers an *unintentional* exception trap.',
          ],
        },
      ],
      explanation: [
        'Clarifies hardware IRQs vs software traps and explains both intentional (`syscall`, `int 3`) and unintentional traps.',
      ],
      table: {
        headers: ['Property', 'Hardware Interrupt', 'Trap (Software Interrupt)'],
        rows: [
          ['Origin', 'External hardware device / timer', 'Current CPU instruction / software'],
          ['Timing', 'Asynchronous (random arrival wrt instruction stream)', 'Synchronous (reproducible at exact instruction)'],
          ['Intentional User Trigger?', 'No (external peripheral driven)', 'YES — `syscall` / `int 0x80` / breakpoint `int 3`'],
          ['Examples', 'Clock tick IRQ, Disk read complete, Keypress', 'System call, Page Fault, Division by zero'],
        ],
      },
      keyPoints: [
        'Link Unit 06 Topic 6.1 (`OS-PYQ-U06-004`) for Top-Half/Bottom-Half hardware IRQ driver mechanics.',
      ],
      examTip: 'State **YES** prominently right in Subpart (b), give both System Calls (`syscall`) and Breakpoints (`int 3`) as intentional examples, and include the 4-row table.',
      conclusion: 'Intentional software traps (`syscalls`) serve as the controlled gateway letting unprivileged User programs invoke OS kernel routines safely.',
    },
  },
];
