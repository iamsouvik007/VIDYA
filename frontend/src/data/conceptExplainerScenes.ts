export type ExplainerVisualType =
  | 'layers'
  | 'launch'
  | 'multitask'
  | 'memory'
  | 'states'
  | 'forkexec'
  | 'queues'
  | 'context'
  | 'gantt';

export interface ExplainerStep {
  title: string;
  caption: string;
  activeNodes: string[];
  highlightLabel?: string;
  accentColor: 'teal' | 'violet' | 'blue' | 'emerald' | 'amber' | 'rose';
  ganttSegment?: {
    timeline: Array<{ proc: string; start: number; end: number; color: string }>;
    cursorTime: number;
    queueState: string;
    metricCallout: string;
  };
}

export interface ConceptExplainerScript {
  lessonId: string;
  visualType: ExplainerVisualType;
  badgeLabel: string;
  headline: string;
  steps: ExplainerStep[];
}

export const OS_EXPLAINER_SCENES: Record<string, ConceptExplainerScript> = {
  'os-101': {
    lessonId: 'os-101',
    visualType: 'layers',
    badgeLabel: 'SYSTEM ARCHITECTURE',
    headline: 'How the OS Coordinates CPU, RAM, Files & Devices',
    steps: [
      {
        title: '1. Competing Applications Issue Resource Requests',
        caption:
          'Browsers, editors, and media players all request CPU cycles, memory pages, files, and I/O devices simultaneously.',
        activeNodes: ['apps'],
        highlightLabel: 'Multiple programs share finite hardware',
        accentColor: 'blue',
      },
      {
        title: '2. Requests Cross the System Call Interface',
        caption:
          'Apps cannot touch hardware directly; they invoke controlled system calls like read(), write(), or mmap() to ask the kernel.',
        activeNodes: ['syscall'],
        highlightLabel: 'Controlled privilege boundary',
        accentColor: 'violet',
      },
      {
        title: '3. OS Kernel Schedules, Allocates & Protects',
        caption:
          'Inside kernel space, the scheduler, memory manager, and filesystem mediate fairness, isolation, and conflict-free device sharing.',
        activeNodes: ['kernel'],
        highlightLabel: 'CPU Scheduler · VMM · VFS',
        accentColor: 'teal',
      },
      {
        title: '4. Physical Hardware Executes Safely',
        caption:
          'CPU cores, RAM frames, SSD blocks, and NIC queues perform the approved operations without apps overwriting each other.',
        activeNodes: ['hardware'],
        highlightLabel: 'Deterministic hardware access',
        accentColor: 'emerald',
      },
    ],
  },
  'os-102': {
    lessonId: 'os-102',
    visualType: 'layers',
    badgeLabel: 'THREE ROLES OF AN OS',
    headline: 'Manager, Abstraction Layer & Guard in One Kernel',
    steps: [
      {
        title: '1. Manager Role: Resource Allocation',
        caption:
          'Divides CPU time slices and physical memory frames among processes so no single program starves others.',
        activeNodes: ['kernel', 'hardware'],
        highlightLabel: 'Schedules finite resources fairly',
        accentColor: 'teal',
      },
      {
        title: '2. Abstraction Role: Clean Logical APIs',
        caption:
          'Hides raw disk sectors behind files/directories and raw RAM pages behind private virtual address spaces.',
        activeNodes: ['apps', 'syscall'],
        highlightLabel: 'Files & Virtual Memory hide raw hardware',
        accentColor: 'blue',
      },
      {
        title: '3. Guard Role: Isolation & Protection',
        caption:
          'Prevents crashing or malicious user programs from accessing kernel structures or reading another process’s memory.',
        activeNodes: ['syscall', 'kernel'],
        highlightLabel: 'Ring boundary enforcement',
        accentColor: 'rose',
      },
      {
        title: '4. Kernel Core vs. Full Operating System',
        caption:
          'The kernel enforces rules at boot; user-space shells, utilities, and libraries layer on top to form the complete OS.',
        activeNodes: ['apps', 'kernel', 'hardware'],
        highlightLabel: 'Kernel = core · OS = kernel + system utilities',
        accentColor: 'violet',
      },
    ],
  },
  'os-103': {
    lessonId: 'os-103',
    visualType: 'launch',
    badgeLabel: 'APPLICATION LAUNCH',
    headline: 'From Passive Executable on Disk to Running Process',
    steps: [
      {
        title: '1. Program Sits Passive on Storage',
        caption:
          'Before launch, an executable file is inert binary instructions and metadata stored on SSD/disk—no PID, stack, or CPU time yet.',
        activeNodes: ['disk'],
        highlightLabel: 'Static ELF / PE binary on disk',
        accentColor: 'amber',
      },
      {
        title: '2. Kernel Allocates PCB & Address Space',
        caption:
          'On launch (fork + execve), the OS assigns a PID and builds a Process Control Block plus private Virtual Address Space.',
        activeNodes: ['pcb', 'vas'],
        highlightLabel: 'Text · Data · Heap · Stack mapped',
        accentColor: 'violet',
      },
      {
        title: '3. Demand Paging Loads Needed Code Pages',
        caption:
          'Instead of eagerly copying every megabyte into RAM, the OS maps pages lazily as instructions and data are touched.',
        activeNodes: ['disk', 'vas'],
        highlightLabel: 'Pages faulted into RAM on demand',
        accentColor: 'blue',
      },
      {
        title: '4. Enters Ready Queue & Executes on CPU',
        caption:
          'The new thread starts at the entry point, moves from Ready to Running, and interacts safely via file descriptors.',
        activeNodes: ['ready', 'cpu'],
        highlightLabel: 'Passive Program -> Active Process',
        accentColor: 'emerald',
      },
    ],
  },
  'os-104': {
    lessonId: 'os-104',
    visualType: 'multitask',
    badgeLabel: 'CONCURRENCY & CORES',
    headline: 'Single-Core Time-Sharing vs. Multi-Core Parallelism',
    steps: [
      {
        title: '1. Threads Are the Unit Scheduled on Cores',
        caption:
          'Even if 40 apps are open, the OS only actively advances runnable threads across available hardware execution cores.',
        activeNodes: ['threads'],
        highlightLabel: 'Blocked apps wait without burning CPU',
        accentColor: 'blue',
      },
      {
        title: '2. Single Core: Fast Time-Slicing (Concurrency)',
        caption:
          'One CPU core executes Thread A, pauses on timer/I/O, switches to Thread B in milliseconds—creating smooth concurrent progress.',
        activeNodes: ['single-core'],
        highlightLabel: '1 thread per instant · interleaved progress',
        accentColor: 'amber',
      },
      {
        title: '3. Multi-Core: Simultaneous Execution (Parallelism)',
        caption:
          'Multiple cores run distinct threads truly at the same physical instant while still time-slicing any remaining ready threads.',
        activeNodes: ['multi-core'],
        highlightLabel: 'Core 0 & Core 1 execute in parallel',
        accentColor: 'emerald',
      },
      {
        title: '4. Bottlenecks Shift to RAM, Swap & Thermal Limits',
        caption:
          'Opening too many heavy apps eventually triggers page thrashing and scheduler contention rather than raw process-table limits.',
        activeNodes: ['threads', 'multi-core'],
        highlightLabel: 'Practical limit = RAM + I/O + core count',
        accentColor: 'teal',
      },
    ],
  },
  'os-105': {
    lessonId: 'os-105',
    visualType: 'layers',
    badgeLabel: 'FIVE PROTECTION LAYERS',
    headline: 'Privilege Modes, Virtual Memory & Access Control',
    steps: [
      {
        title: '1. Layer 1: CPU User Mode vs. Kernel Mode',
        caption:
          'Normal apps run unprivileged in User Mode (Ring 3). Privileged hardware & page-table ops are blocked except via trap/syscall.',
        activeNodes: ['apps', 'syscall'],
        highlightLabel: 'Dual-mode CPU privilege bit',
        accentColor: 'rose',
      },
      {
        title: '2. Layer 2: Virtual Address Space Isolation',
        caption:
          'MMU hardware ensures Pointer 0x4000 in Process A maps to totally separate physical RAM from 0x4000 in Process B.',
        activeNodes: ['kernel'],
        highlightLabel: 'Wild pointer crashes only the faulty app',
        accentColor: 'violet',
      },
      {
        title: '3. Layer 3 & 4: UID Permissions & Device Gating',
        caption:
          'Each process inherits user identity (UID/GID), checked on every file open() and device request by the kernel.',
        activeNodes: ['syscall', 'kernel', 'hardware'],
        highlightLabel: 'Least-privilege access checks',
        accentColor: 'blue',
      },
      {
        title: '4. Layer 5: Cgroups & Resource Quotas',
        caption:
          'ULimit and cgroups cap CPU share, open FDs, and memory budgets so runaway forks or leaks stay contained.',
        activeNodes: ['apps', 'kernel'],
        highlightLabel: 'Fault containment & resource limits',
        accentColor: 'teal',
      },
    ],
  },
  'process-basics': {
    lessonId: 'process-basics',
    visualType: 'memory',
    badgeLabel: 'PROCESS ANATOMY',
    headline: 'Inside a Process: Virtual Memory Regions & Identity',
    steps: [
      {
        title: '1. Text Segment (Read-Only Machine Code)',
        caption:
          'Holds compiled CPU instructions at fixed addresses, marked read-execute to prevent accidental code corruption.',
        activeNodes: ['text'],
        highlightLabel: 'Code Instructions (r-x)',
        accentColor: 'blue',
      },
      {
        title: '2. Data & BSS Segments (Globals & Statics)',
        caption:
          'Stores initialized global/static variables (.data) and zero-initialized globals (.bss) allocated before main() starts.',
        activeNodes: ['data'],
        highlightLabel: 'Persistent process-lifetime variables',
        accentColor: 'violet',
      },
      {
        title: '3. Heap Grows Upward Dynamic Allocations',
        caption:
          'Runtime allocations via malloc()/new expand the heap upward toward higher virtual addresses via brk()/mmap().',
        activeNodes: ['heap'],
        highlightLabel: 'Dynamic objects (grows up)',
        accentColor: 'emerald',
      },
      {
        title: '4. Stack Grows Downward + Kernel PCB Metadata',
        caption:
          'Each function call pushes a frame downward onto the Stack while Kernel tracks PID, PPID, and File Descriptors (0, 1, 2).',
        activeNodes: ['stack', 'pcb'],
        highlightLabel: 'Stack Frames + PID / FD Table',
        accentColor: 'amber',
      },
    ],
  },
  'program-vs-process-vs-thread': {
    lessonId: 'program-vs-process-vs-thread',
    visualType: 'multitask',
    badgeLabel: 'EXECUTION ABSTRACTION',
    headline: 'Program (Disk) vs. Process (Isolation) vs. Thread (Execution)',
    steps: [
      {
        title: '1. Program: Inert Binary on Storage',
        caption:
          'A single program binary on disk (e.g., python3) can be spawned into multiple independent running instances.',
        activeNodes: ['threads'],
        highlightLabel: 'Passive code + static assets',
        accentColor: 'amber',
      },
      {
        title: '2. Process: Isolated Ownership Container',
        caption:
          'Each process gets an isolated virtual address space, file descriptor table, and security context—requiring IPC to communicate.',
        activeNodes: ['single-core'],
        highlightLabel: 'Strong memory isolation · Heavyweight',
        accentColor: 'violet',
      },
      {
        title: '3. Threads Share Process Code, Data & Heap',
        caption:
          'Multiple threads inside one process share the same Heap and open files—making shared-memory communication ultra-fast.',
        activeNodes: ['multi-core'],
        highlightLabel: 'Shared Heap + Private Stack/Registers per Thread',
        accentColor: 'teal',
      },
      {
        title: '4. Private Stack & Program Counter per Thread',
        caption:
          'Each thread maintains its own register set, program counter (PC), and stack so cores can execute concurrently with low switch cost.',
        activeNodes: ['threads', 'multi-core'],
        highlightLabel: 'Process owns resources · Thread runs instructions',
        accentColor: 'emerald',
      },
    ],
  },
  'process-states-and-process-control-block': {
    lessonId: 'process-states-and-process-control-block',
    visualType: 'states',
    badgeLabel: '5-STATE LIFECYCLE',
    headline: 'New -> Ready -> Running -> Waiting -> Terminated Transitions',
    steps: [
      {
        title: '1. NEW: Creation & PCB Allocation',
        caption:
          'The OS creates the Process Control Block (PID, registers, scheduling info), prepares address mappings, then admits it.',
        activeNodes: ['new'],
        highlightLabel: 'Admitted to Ready Queue',
        accentColor: 'blue',
      },
      {
        title: '2. READY: Prepared & Waiting for a Core',
        caption:
          'All prerequisites are met; the process sits runnable in the Ready Queue until the short-term scheduler dispatches it.',
        activeNodes: ['ready'],
        highlightLabel: 'Runnable but waiting on CPU',
        accentColor: 'amber',
      },
      {
        title: '3. RUNNING: Active Execution on CPU Core',
        caption:
          'CPU executes instructions (Linux state R). Timer quantum expiry preempts it straight back to READY.',
        activeNodes: ['running'],
        highlightLabel: 'Owns CPU core · Quantum can preempt',
        accentColor: 'emerald',
      },
      {
        title: '4. WAITING / BLOCKED: Waiting on I/O or Event',
        caption:
          'Calling read() or lock acquisition blocks execution (Linux S/D) until the event completes—preventing wasted CPU cycles.',
        activeNodes: ['waiting'],
        highlightLabel: 'Yields CPU until I/O completion',
        accentColor: 'violet',
      },
      {
        title: '5. TERMINATED: Exit Status Retained Until Reaped',
        caption:
          'After exit(), resources are freed, leaving an exit code for parent wait()—if un-reaped, it briefly becomes a Zombie (Z).',
        activeNodes: ['terminated'],
        highlightLabel: 'Exit code preserved for wait()',
        accentColor: 'rose',
      },
    ],
  },
  'process-creation-and-termination': {
    lessonId: 'process-creation-and-termination',
    visualType: 'forkexec',
    badgeLabel: 'UNIX PROCESS API',
    headline: 'Copy-on-Write fork(), execve() Replacement & wait() Reaping',
    steps: [
      {
        title: '1. Parent Calls fork(): Duplicate PCB with CoW',
        caption:
          'fork() creates child PID 101 cloning parent metadata while sharing physical pages read-only (Copy-on-Write) until modified.',
        activeNodes: ['parent', 'cow'],
        highlightLabel: 'fork() returns Child PID to Parent, 0 to Child',
        accentColor: 'teal',
      },
      {
        title: '2. Fault on Write Splits Only Modified Pages',
        caption:
          'Copy-on-Write avoids cloning gigabytes of RAM right before exec(); only written pages are lazily copied.',
        activeNodes: ['cow', 'child'],
        highlightLabel: 'Lazy page duplication keeps fork() fast',
        accentColor: 'blue',
      },
      {
        title: '3. Child Calls execve(): Fresh Program Image',
        caption:
          'exec() replaces the child’s Text, Data, Heap, and Stack with the target program while keeping the same PID and open FDs.',
        activeNodes: ['exec'],
        highlightLabel: 'Same PID · Brand-new program loaded',
        accentColor: 'violet',
      },
      {
        title: '4. exit() & wait(): Clean Reaping vs. Zombie/Orphan',
        caption:
          'Parent calls wait() to collect child exit status and clean up the PCB; skipping wait() leaves a Zombie entry in the table.',
        activeNodes: ['parent', 'wait'],
        highlightLabel: 'wait() reaps Zombie · init adopts Orphans',
        accentColor: 'emerald',
      },
    ],
  },
  'scheduling-queues-and-schedulers': {
    lessonId: 'scheduling-queues-and-schedulers',
    visualType: 'queues',
    badgeLabel: 'SCHEDULER PIPELINE',
    headline: 'Long-Term, Short-Term & Medium-Term Scheduling Queues',
    steps: [
      {
        title: '1. Long-Term Scheduler Controls Admission',
        caption:
          'Accepts submitted jobs into RAM/Ready Queue while balancing CPU-bound and I/O-bound mix (degree of multiprogramming).',
        activeNodes: ['lts', 'ready'],
        highlightLabel: 'Slowest cadence · Controls degree of multiprogramming',
        accentColor: 'blue',
      },
      {
        title: '2. Ready Queue Feeds the Short-Term CPU Scheduler',
        caption:
          'Executing in microseconds, the STS selects which runnable task from the Ready Queue gets the CPU core next.',
        activeNodes: ['ready', 'cpu'],
        highlightLabel: 'Runs every few milliseconds · Latency critical',
        accentColor: 'teal',
      },
      {
        title: '3. Blocked Tasks Wait in Device Queues',
        caption:
          'Tasks awaiting disk, network, or mutexes move to specific Wait/Device Queues, returning to Ready once I/O finishes.',
        activeNodes: ['cpu', 'waitq'],
        highlightLabel: 'Moves out of Ready until event fires',
        accentColor: 'violet',
      },
      {
        title: '4. Medium-Term Swapper Reduces Memory Pressure',
        caption:
          'Temporarily swaps suspended processes out to backing storage and swaps them back later if RAM overcommits.',
        activeNodes: ['swap', 'ready'],
        highlightLabel: 'Balances active memory footprint',
        accentColor: 'amber',
      },
    ],
  },
  'context-switching-in-os': {
    lessonId: 'context-switching-in-os',
    visualType: 'context',
    badgeLabel: 'DISPATCH OVERHEAD',
    headline: 'Saving Process A State & Restoring Process B on the CPU',
    steps: [
      {
        title: '1. Interrupt or System Call Enters Kernel Mode',
        caption:
          'A timer tick, I/O trap, or yield pushes Process A out of user execution into the privileged kernel dispatcher.',
        activeNodes: ['procA', 'cpu'],
        highlightLabel: 'Mode switch saves user SP & PC',
        accentColor: 'amber',
      },
      {
        title: '2. Save Process A Registers & Flags into PCB-A',
        caption:
          'General-purpose registers, instruction pointer, and FPU state are stored inside Process A’s PCB before changing queues.',
        activeNodes: ['pcbA'],
        highlightLabel: 'State saved losslessly into PCB-A',
        accentColor: 'blue',
      },
      {
        title: '3. Update Queues & Switch Address Space (TLB Hit Loss)',
        caption:
          'When switching between separate processes, changing page tables can flush/invalidate TLB entries and warm L1/L2 caches.',
        activeNodes: ['kernel', 'pcbB'],
        highlightLabel: 'Direct save/restore + indirect cache/TLB cost',
        accentColor: 'rose',
      },
      {
        title: '4. Restore PCB-B State & Resume Process B',
        caption:
          'Process B’s saved registers and PC are reloaded onto the CPU core and execution resumes seamlessly where B paused.',
        activeNodes: ['cpu', 'procB'],
        highlightLabel: 'Pure kernel overhead—no user work during swap',
        accentColor: 'emerald',
      },
    ],
  },
  'cpu-scheduling-basics': {
    lessonId: 'cpu-scheduling-basics',
    visualType: 'queues',
    badgeLabel: 'SCHEDULING METRICS',
    headline: 'Preemptive vs. Non-Preemptive Trade-offs & Metrics',
    steps: [
      {
        title: '1. Non-Preemptive Execution Holds Until Block/Exit',
        caption:
          'Once dispatched, the process keeps the CPU until its burst ends or it blocks on I/O—low switch cost, slower response.',
        activeNodes: ['cpu'],
        highlightLabel: 'Simpler · Risk of blocking short tasks',
        accentColor: 'amber',
      },
      {
        title: '2. Preemptive Timer Interrupts Regain Control',
        caption:
          'Kernel interrupts a running task mid-burst when a higher-priority/shorter job arrives or time slice expires.',
        activeNodes: ['ready', 'cpu'],
        highlightLabel: 'Low Response Time · Higher context-switch rate',
        accentColor: 'teal',
      },
      {
        title: '3. Key Formula Relationships (TAT, WT, RT)',
        caption:
          'Turnaround = CT - AT, Waiting = TAT - BT, Response = FirstStart - AT. Optimizing one metric often trades off another.',
        activeNodes: ['waitq', 'cpu'],
        highlightLabel: 'TAT = CT - AT · WT = TAT - BT',
        accentColor: 'blue',
      },
      {
        title: '4. Alternating CPU-Burst & I/O-Burst Workloads',
        caption:
          'Interactive apps have short CPU bursts and long I/O waits; batch jobs sustain heavy CPU bursts.',
        activeNodes: ['ready', 'waitq'],
        highlightLabel: 'Policy must serve both burst patterns',
        accentColor: 'violet',
      },
    ],
  },
  'fcfs-scheduling': {
    lessonId: 'fcfs-scheduling',
    visualType: 'gantt',
    badgeLabel: 'FCFS GANTT TRACE',
    headline: 'FIFO Arrival Order & The Convoy Effect',
    steps: [
      {
        title: '1. Long Job P1 Arrives First (t = 0, Burst = 10)',
        caption:
          'P1 arrives first at t = 0 with a 10ms CPU burst and locks the non-preemptive CPU immediately.',
        activeNodes: ['gantt'],
        accentColor: 'blue',
        ganttSegment: {
          timeline: [{ proc: 'P1', start: 0, end: 10, color: '#38BDF8' }],
          cursorTime: 4,
          queueState: 'Ready Queue: [P2(BT=2 @ t=1), P3(BT=1 @ t=2)]',
          metricCallout: 'P1 keeps CPU non-preemptively despite short arrivals',
        },
      },
      {
        title: '2. Short Jobs Stuck Waiting Behind P1 (Convoy Effect)',
        caption:
          'Even though P2 needs only 2ms and P3 needs 1ms, both stall behind P1 until t = 10.',
        activeNodes: ['gantt'],
        accentColor: 'rose',
        ganttSegment: {
          timeline: [
            { proc: 'P1', start: 0, end: 10, color: '#38BDF8' },
            { proc: 'P2', start: 10, end: 12, color: '#20C9B7' },
          ],
          cursorTime: 12,
          queueState: 'Ready Queue: [P3(BT=1)] · Convoy delay = +8..9ms',
          metricCallout: 'Convoy Effect inflates Avg Waiting Time',
        },
      },
      {
        title: '3. P3 Completes Last at t = 13',
        caption:
          'Zero starvation under FCFS, minimal context switches, yet terrible average wait time when a CPU hog leads the queue.',
        activeNodes: ['gantt'],
        accentColor: 'emerald',
        ganttSegment: {
          timeline: [
            { proc: 'P1', start: 0, end: 10, color: '#38BDF8' },
            { proc: 'P2', start: 10, end: 12, color: '#20C9B7' },
            { proc: 'P3', start: 12, end: 13, color: '#A78BFA' },
          ],
          cursorTime: 13,
          queueState: 'Completed in arrival FIFO order: P1 -> P2 -> P3',
          metricCallout: 'Avg WT = (0 + 9 + 10) / 3 = 6.33 ms',
        },
      },
    ],
  },
  'sjf-scheduling': {
    lessonId: 'sjf-scheduling',
    visualType: 'gantt',
    badgeLabel: 'SJF NON-PREEMPTIVE',
    headline: 'Clearing Short Bursts First to Minimize Avg Waiting Time',
    steps: [
      {
        title: '1. Multiple Processes Ready at t = 0',
        caption:
          'Suppose P1(BT=6), P2(BT=2), P3(BT=4) are all ready at t = 0. Non-preemptive SJF inspects bursts and picks shortest: P2.',
        activeNodes: ['gantt'],
        accentColor: 'teal',
        ganttSegment: {
          timeline: [{ proc: 'P2', start: 0, end: 2, color: '#20C9B7' }],
          cursorTime: 2,
          queueState: 'Ready Queue: [P3(BT=4), P1(BT=6)]',
          metricCallout: 'Selecting shortest burst unlocks minimal Avg WT',
        },
      },
      {
        title: '2. Next Shortest P3 Runs (2 -> 6)',
        caption:
          'Once P2 finishes, P3(BT=4) beats P1(BT=6). Waiting queue stays short.',
        activeNodes: ['gantt'],
        accentColor: 'violet',
        ganttSegment: {
          timeline: [
            { proc: 'P2', start: 0, end: 2, color: '#20C9B7' },
            { proc: 'P3', start: 2, end: 6, color: '#A78BFA' },
          ],
          cursorTime: 6,
          queueState: 'Ready Queue: [P1(BT=6)] · Next: P1',
          metricCallout: 'P3 WT = 2 ms (far lower than after P1)',
        },
      },
      {
        title: '3. Longest Job P1 Finishes Last (6 -> 12)',
        caption:
          'Optimal average waiting time for non-preemptive jobs ready together—but bursts must be predicted and long tasks risk starvation.',
        activeNodes: ['gantt'],
        accentColor: 'emerald',
        ganttSegment: {
          timeline: [
            { proc: 'P2', start: 0, end: 2, color: '#20C9B7' },
            { proc: 'P3', start: 2, end: 6, color: '#A78BFA' },
            { proc: 'P1', start: 6, end: 12, color: '#38BDF8' },
          ],
          cursorTime: 12,
          queueState: 'Completed: Avg WT = (0 + 2 + 6) / 3 = 2.67 ms',
          metricCallout: 'Provably minimum Avg WT (with starvation caveat)',
        },
      },
    ],
  },
  'srtf-scheduling': {
    lessonId: 'srtf-scheduling',
    visualType: 'gantt',
    badgeLabel: 'SRTF PREEMPTIVE',
    headline: 'Remaining Burst Comparison Preempts Running Tasks on Arrival',
    steps: [
      {
        title: '1. P1 Starts at t = 0 with Remaining Burst = 8',
        caption:
          'P1 is sole arrival at t = 0 and enters Running. At t = 1, P2 arrives with Burst = 4.',
        activeNodes: ['gantt'],
        accentColor: 'blue',
        ganttSegment: {
          timeline: [{ proc: 'P1', start: 0, end: 1, color: '#38BDF8' }],
          cursorTime: 1,
          queueState: 'P1 rem=7 vs. Arriving P2 rem=4 -> Preempt!',
          metricCallout: 'Remaining check: 4 < 7 triggers immediate preemption',
        },
      },
      {
        title: '2. P2 Finishes Early & Even Shorter P3 Preempts or Runs Next',
        caption:
          'SRTF always keeps the CPU working on whichever ready process has the smallest remaining time until completion.',
        activeNodes: ['gantt'],
        accentColor: 'teal',
        ganttSegment: {
          timeline: [
            { proc: 'P1', start: 0, end: 1, color: '#38BDF8' },
            { proc: 'P2', start: 1, end: 5, color: '#20C9B7' },
          ],
          cursorTime: 5,
          queueState: 'Ready Queue: [P1(rem=7), P3(BT=2 @ t=5)]',
          metricCallout: 'WT and RT diverge cleanly when a task resumes later',
        },
      },
      {
        title: '3. P3 Runs First (5 -> 7), Then Resumes P1 (7 -> 14)',
        caption:
          'Optimal theoretical Avg WT across preemptive schedules, though requiring burst estimation and higher switch counts.',
        activeNodes: ['gantt'],
        accentColor: 'emerald',
        ganttSegment: {
          timeline: [
            { proc: 'P1', start: 0, end: 1, color: '#38BDF8' },
            { proc: 'P2', start: 1, end: 5, color: '#20C9B7' },
            { proc: 'P3', start: 5, end: 7, color: '#A78BFA' },
            { proc: 'P1', start: 7, end: 14, color: '#38BDF8' },
          ],
          cursorTime: 14,
          queueState: 'P1 Wait = 6 ms, Response Time = 0 ms',
          metricCallout: 'Smallest remaining time always wins on arrival',
        },
      },
    ],
  },
  'hrrn-scheduling': {
    lessonId: 'hrrn-scheduling',
    visualType: 'gantt',
    badgeLabel: 'ADAPTIVE RATIO (W+B)/B',
    headline: 'Automatic Aging Protects Long Jobs from Starvation',
    steps: [
      {
        title: '1. Calculate Response Ratio RR = (W + B) / B',
        caption:
          'At dispatch time, non-preemptive HRRN boosts short bursts (small B) while letting waiting time W raise long jobs.',
        activeNodes: ['gantt'],
        accentColor: 'blue',
        ganttSegment: {
          timeline: [{ proc: 'P1', start: 0, end: 3, color: '#38BDF8' }],
          cursorTime: 3,
          queueState: 'At t=3: Short P2(W=1,B=2)->1.50 vs Long P3(W=2,B=6)->1.33',
          metricCallout: 'Ratio combines burst size and accumulated wait',
        },
      },
      {
        title: '2. Wait Grows -> Long Process Ratio Eventually Wins',
        caption:
          'Because W sits in the numerator, even a heavy job cannot be overtaken forever—curing SJF starvation without preemption.',
        activeNodes: ['gantt'],
        accentColor: 'teal',
        ganttSegment: {
          timeline: [
            { proc: 'P1', start: 0, end: 3, color: '#38BDF8' },
            { proc: 'P2', start: 3, end: 5, color: '#20C9B7' },
          ],
          cursorTime: 5,
          queueState: 'At t=5: Long P3(W=4, B=6) reaches RR = 1.67!',
          metricCallout: 'Automatic built-in aging inside Response Ratio',
        },
      },
      {
        title: '3. Balanced Completion Without Starvation',
        caption:
          'Long process P3 completes smoothly right after P2 while preserving strong average waiting time.',
        activeNodes: ['gantt'],
        accentColor: 'emerald',
        ganttSegment: {
          timeline: [
            { proc: 'P1', start: 0, end: 3, color: '#38BDF8' },
            { proc: 'P2', start: 3, end: 5, color: '#20C9B7' },
            { proc: 'P3', start: 5, end: 11, color: '#A78BFA' },
          ],
          cursorTime: 11,
          queueState: 'Zero starvation · Non-preemptive fairness',
          metricCallout: 'Balances throughput with starvation safety',
        },
      },
    ],
  },
  'round-robin-scheduling': {
    lessonId: 'round-robin-scheduling',
    visualType: 'gantt',
    badgeLabel: 'CIRCULAR TIME SLICE',
    headline: 'Fair Time Quantum Rotation Across Interactive Tasks (q = 2)',
    steps: [
      {
        title: '1. P1 Takes One Quantum q = 2 (0 -> 2)',
        caption:
          'Every runnable task gets at most q = 2ms before a timer interrupt rotates P1 to the tail of the circular FIFO queue.',
        activeNodes: ['gantt'],
        accentColor: 'teal',
        ganttSegment: {
          timeline: [{ proc: 'P1', start: 0, end: 2, color: '#20C9B7' }],
          cursorTime: 2,
          queueState: 'Queue rotates: [P2(rem=3), P3(rem=2), P1(rem=3)]',
          metricCallout: 'Fast first response time for every process',
        },
      },
      {
        title: '2. P2 and P3 Rotate Fairly (2 -> 6)',
        caption:
          'P2 consumes 2ms (1ms left) and yields to P3 which completes in one 2ms quantum without exhausting a full extra slice.',
        activeNodes: ['gantt'],
        accentColor: 'blue',
        ganttSegment: {
          timeline: [
            { proc: 'P1', start: 0, end: 2, color: '#20C9B7' },
            { proc: 'P2', start: 2, end: 4, color: '#38BDF8' },
            { proc: 'P3', start: 4, end: 6, color: '#A78BFA' },
          ],
          cursorTime: 6,
          queueState: 'Queue rotates: [P1(rem=3), P2(rem=1)] · P3 exits',
          metricCallout: 'Small q improves UI feel · Tiny q wastes switches',
        },
      },
      {
        title: '3. Remaining Slices Complete Cleanly (6 -> 10)',
        caption:
          'Selecting q carefully keeps context-switch overhead low while preventing any interactive app from stalling behind CPU hogs.',
        activeNodes: ['gantt'],
        accentColor: 'emerald',
        ganttSegment: {
          timeline: [
            { proc: 'P1', start: 0, end: 2, color: '#20C9B7' },
            { proc: 'P2', start: 2, end: 4, color: '#38BDF8' },
            { proc: 'P3', start: 4, end: 6, color: '#A78BFA' },
            { proc: 'P1', start: 6, end: 8, color: '#20C9B7' },
            { proc: 'P2', start: 8, end: 9, color: '#38BDF8' },
            { proc: 'P1', start: 9, end: 10, color: '#20C9B7' },
          ],
          cursorTime: 10,
          queueState: 'All processes serviced fairly with bounded wait',
          metricCallout: 'Large q -> degrades toward FCFS · Starvation-free',
        },
      },
    ],
  },
  'priority-scheduling': {
    lessonId: 'priority-scheduling',
    visualType: 'gantt',
    badgeLabel: 'PRIORITY & AGING',
    headline: 'Urgent Priority Execution + Aging Prevents Starvation',
    steps: [
      {
        title: '1. Highest Priority Task Runs First',
        caption:
          'Scheduler always dispatches highest urgency (e.g., P2 prio 1 ahead of background job P1 prio 4).',
        activeNodes: ['gantt'],
        accentColor: 'amber',
        ganttSegment: {
          timeline: [{ proc: 'P2(H)', start: 0, end: 3, color: '#F4A261' }],
          cursorTime: 3,
          queueState: 'Waiting: P1(Low prio 4, age increasing...)',
          metricCallout: 'Critical latency jobs run ahead of batch jobs',
        },
      },
      {
        title: '2. Continuous Priority Stream Risks Starving Low Tasks',
        caption:
          'Without protection, new medium-priority tasks keep arriving ahead of P1, leaving P1 blocked indefinitely (starvation).',
        activeNodes: ['gantt'],
        accentColor: 'rose',
        ganttSegment: {
          timeline: [
            { proc: 'P2(H)', start: 0, end: 3, color: '#F4A261' },
            { proc: 'P3(M)', start: 3, end: 6, color: '#38BDF8' },
          ],
          cursorTime: 6,
          queueState: 'Aging raises P1 priority every wait tick -> reaches Prio 1!',
          metricCallout: 'Priority Inversion risk · Fix with Priority Inheritance',
        },
      },
      {
        title: '3. Aging Graduates Long-Waiting Task P1 to Run',
        caption:
          'Aging gradually escalates the effective priority of neglected processes so every valid task is guaranteed eventual execution.',
        activeNodes: ['gantt'],
        accentColor: 'emerald',
        ganttSegment: {
          timeline: [
            { proc: 'P2(H)', start: 0, end: 3, color: '#F4A261' },
            { proc: 'P3(M)', start: 3, end: 6, color: '#38BDF8' },
            { proc: 'P1(Aged)', start: 6, end: 10, color: '#34D399' },
          ],
          cursorTime: 10,
          queueState: 'Aging eliminates starvation safely',
          metricCallout: 'Priority + Aging preserves urgency & fairness',
        },
      },
    ],
  },
  'mlq-scheduling': {
    lessonId: 'mlq-scheduling',
    visualType: 'gantt',
    badgeLabel: 'MULTI-CLASS QUEUES',
    headline: 'Separate Fixed Queues for System, Interactive & Batch Workloads',
    steps: [
      {
        title: '1. Class-Based Queues Use Tailored Policies',
        caption:
          'Queue 1 (System/Interactive) schedules with Round Robin for snappiness; Queue 2 (Batch) runs FCFS or SJF.',
        activeNodes: ['gantt'],
        accentColor: 'violet',
        ganttSegment: {
          timeline: [{ proc: 'Q1:Sys', start: 0, end: 3, color: '#A78BFA' }],
          cursorTime: 3,
          queueState: 'Q1(RR) must drain before Q2(FCFS) runs',
          metricCallout: 'Processes stay permanently in their assigned queue',
        },
      },
      {
        title: '2. Fixed Inter-Queue Preemption Services Foreground First',
        caption:
          'Interactive Queue 1 tasks keep low latency while lower-tier queues wait until top tiers clear or their fixed slice opens.',
        activeNodes: ['gantt'],
        accentColor: 'teal',
        ganttSegment: {
          timeline: [
            { proc: 'Q1:Sys', start: 0, end: 3, color: '#A78BFA' },
            { proc: 'Q1:UI', start: 3, end: 5, color: '#20C9B7' },
          ],
          cursorTime: 5,
          queueState: 'Q1 drained -> CPU switches to Q2 Batch queue',
          metricCallout: 'Strict priority risk -> Bandwidth sharing mitigates starvation',
        },
      },
      {
        title: '3. Batch Queue Runs in Remaining CPU Bandwidth',
        caption:
          'When Q1 empties (or hits its 80% time cap), Q2 executes batch analytics efficiently without preempting Q1 bursts.',
        activeNodes: ['gantt'],
        accentColor: 'emerald',
        ganttSegment: {
          timeline: [
            { proc: 'Q1:Sys', start: 0, end: 3, color: '#A78BFA' },
            { proc: 'Q1:UI', start: 3, end: 5, color: '#20C9B7' },
            { proc: 'Q2:Batch', start: 5, end: 11, color: '#38BDF8' },
          ],
          cursorTime: 11,
          queueState: 'Fixed queues: simple, but cannot adapt to behavior shifts',
          metricCallout: 'MLQ classifies upfront · MLFQ adapts dynamically',
        },
      },
    ],
  },
  'mlfq-scheduling': {
    lessonId: 'mlfq-scheduling',
    visualType: 'gantt',
    badgeLabel: 'ADAPTIVE FEEDBACK',
    headline: 'Demote CPU Hogs, Boost Starved Tasks—Zero Future Knowledge Needed',
    steps: [
      {
        title: '1. New Arrivals Start Optimistically in Highest Queue Q0',
        caption:
          'Every new process enters Q0 (fast small quantum q=2). Short I/O-bound bursts finish quickly without ever dropping down.',
        activeNodes: ['gantt'],
        accentColor: 'teal',
        ganttSegment: {
          timeline: [{ proc: 'IO(Q0)', start: 0, end: 2, color: '#20C9B7' }],
          cursorTime: 2,
          queueState: 'Q0(q=2) rewards interactive bursts immediately',
          metricCallout: 'Assumes fast jobs until proven CPU-intensive',
        },
      },
      {
        title: '2. Exhausting Quantum Demotes Long CPU Task to Q1/Q2',
        caption:
          'When CPU-heavy task H burns its whole Q0 slice without yielding for I/O, MLFQ demotes H to Q1/Q2 with longer quanta.',
        activeNodes: ['gantt'],
        accentColor: 'amber',
        ganttSegment: {
          timeline: [
            { proc: 'IO(Q0)', start: 0, end: 2, color: '#20C9B7' },
            { proc: 'CPU(Q0)', start: 2, end: 4, color: '#F4A261' },
            { proc: 'CPU(Q1)', start: 4, end: 8, color: '#A78BFA' },
          ],
          cursorTime: 8,
          queueState: 'CPU task demoted: Q0 -> Q1 -> Q2 (anti-gaming budget)',
          metricCallout: 'Learns workload character dynamically from history',
        },
      },
      {
        title: '3. Periodic Priority Boost Restores Starved Lower Tasks to Q0',
        caption:
          'After boost interval S, all tasks rise back to Q0—eliminating starvation and letting jobs re-enter interactive speed if behavior changes.',
        activeNodes: ['gantt'],
        accentColor: 'emerald',
        ganttSegment: {
          timeline: [
            { proc: 'IO(Q0)', start: 0, end: 2, color: '#20C9B7' },
            { proc: 'CPU(Q0)', start: 2, end: 4, color: '#F4A261' },
            { proc: 'CPU(Q1)', start: 4, end: 8, color: '#A78BFA' },
            { proc: 'Boost->Q0', start: 8, end: 11, color: '#34D399' },
          ],
          cursorTime: 11,
          queueState: 'Priority Boost S resets queue starvation & phase shifts',
          metricCallout: 'Near-SJF responsiveness + zero future burst oracle',
        },
      },
    ],
  },
};

