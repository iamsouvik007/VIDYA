import type { OSDiagramId } from './osCurriculum';

export interface RevisionConceptItem {
  term: string;
  definition: string;
}

export interface RevisionComparisonItem {
  aspect: string;
  leftTitle: string;
  leftDetail: string;
  rightTitle: string;
  rightDetail: string;
}

export interface RevisionFlashcard {
  id: string;
  front: string;
  back: string;
}

export interface RevisionRecallItem {
  id: string;
  question: string;
  answer: string;
}

export interface LessonRevisionData {
  quickReview: string[];
  keyConcepts: RevisionConceptItem[];
  comparisons: RevisionComparisonItem[];
  commonMistakes: string[];
  flashcards: RevisionFlashcard[];
  quickRecall: RevisionRecallItem[];
  diagramId?: OSDiagramId;
}

export const OS_LESSON_REVISIONS: Record<string, LessonRevisionData> = {
  'os-101': {
    quickReview: [
      'The OS coordinates limited CPU time, RAM, persistent files, I/O devices, and networks across competing programs.',
      'CPU schedulers divide processor time across runnable threads—enabling concurrency on single cores and true parallelism across multi-core CPUs.',
      'Virtual memory gives every process its own isolated address space mapped by hardware to safe physical RAM frames.',
      'Applications request privileged operations (files, network, hardware) through controlled system calls.',
    ],
    keyConcepts: [
      { term: 'Resource Manager', definition: 'Central OS role allocating finite CPU, RAM, storage, and I/O safely among running programs.' },
      { term: 'Time Sharing', definition: 'Rapidly switching a CPU core between runnable threads so multiple apps make visible progress.' },
      { term: 'Virtual Address Space', definition: 'Private per-process memory addresses translated to physical RAM so programs cannot corrupt peers.' },
      { term: 'System Call', definition: 'Controlled OS interface letting user applications request kernel-managed hardware services.' },
    ],
    comparisons: [
      {
        aspect: 'Hardware Execution Model',
        leftTitle: 'Single-Core CPU',
        leftDetail: '1 thread executes at an instant; OS switches rapidly for concurrency.',
        rightTitle: 'Multi-Core CPU',
        rightDetail: 'Multiple threads execute simultaneously on separate cores (parallelism).',
      },
    ],
    commonMistakes: [
      'Confusing concurrency (making progress on multiple tasks over an interval) with parallelism (simultaneous instant execution on separate cores).',
      'Assuming open applications talk directly to SSDs or RAM without OS coordination and system calls.',
    ],
    flashcards: [
      { id: 'r101-1', front: 'Why is an OS called a resource manager?', back: 'Because it arbitrates limited CPU time, memory, files, and I/O among competing applications.' },
      { id: 'r101-2', front: 'How does Virtual Memory isolate processes A and B?', back: 'Each sees its own virtual address range starting at 0 while the MMU maps them to separate physical RAM addresses.' },
      { id: 'r101-3', front: 'Does a thread need CPU constantly while an app is open?', back: 'No. Threads waiting on input, timers, or I/O yield CPU time so runnable threads can proceed.' },
      { id: 'r101-4', front: 'How do user apps trigger protected file reads?', back: 'Through system calls into the OS kernel rather than raw storage device commands.' },
    ],
    quickRecall: [
      { id: 'q101-1', question: 'Which 4 core categories of resources does an OS manage?', answer: 'CPU execution time, RAM/memory, persistent files & storage, and I/O/network devices.' },
      { id: 'q101-2', question: 'What Linux command lists processes running for a user with CPU/memory snapshot?', answer: 'Commands like ps, top, df -h, and free -h help observe active resource utilization.' },
    ],
    diagramId: 'os-layers',
  },

  'os-102': {
    quickReview: [
      'Direct hardware access fails because hardware is low-level, shared across concurrent apps, and unsafe if unrestricted.',
      'An OS fulfills 3 major roles: Manage (resources), Abstract (processes, threads, files, sockets), and Protect (guard boundaries).',
      'The kernel is the privileged core of the OS; the full OS environment also includes shells, utilities, libraries, and desktop components.',
      'Boot flow moves cleanly: Firmware -> Bootloader -> OS Kernel -> System services & user environment.',
    ],
    keyConcepts: [
      { term: 'OS Kernel', definition: 'Core privileged component controlling memory, scheduling, system calls, and device drivers.' },
      { term: 'Abstraction Layer', definition: 'Hides messy device hardware behind clean concepts: processes, virtual memory, files, and sockets.' },
      { term: 'Bare-Metal Software', definition: 'Firmware or embedded software running directly on hardware without a general-purpose OS.' },
    ],
    comparisons: [
      {
        aspect: 'Scope in System Software',
        leftTitle: 'OS Kernel',
        leftDetail: 'Privileged core running scheduling, memory mappings, syscalls, and hardware control.',
        rightTitle: 'Complete Operating System',
        rightDetail: 'Kernel plus shell, system utilities, background daemons, libraries, and UI tools.',
      },
    ],
    commonMistakes: [
      'Defining an OS merely as "an interface between user and hardware" instead of explaining resource management, abstraction, and protection.',
      'Equating kernel with the entire OS distribution.',
    ],
    flashcards: [
      { id: 'r102-1', front: 'What are the 3 core interview keywords defining what an OS does?', back: 'Manage resources, Abstract hardware, and Protect isolation boundaries.' },
      { id: 'r102-2', front: 'Trace the simplified 4-stage system boot sequence.', back: 'Firmware -> Bootloader -> Operating system kernel -> System services and user environment.' },
      { id: 'r102-3', front: 'What are 5 central OS abstractions provided to programs?', back: 'Processes, threads, virtual memory, files, and sockets.' },
      { id: 'r102-4', front: 'Can programs execute without an operating system?', back: 'Yes, bare-metal software and firmware run straight on hardware without general OS services.' },
    ],
    quickRecall: [
      { id: 'q102-1', question: 'Give an interview-ready 2-sentence definition of an Operating System.', answer: 'System software that manages hardware resources, abstracts hardware details into clean programming interfaces, and enforces protection across programs.' },
      { id: 'q102-2', question: 'What happens in Step 2 of opening a file via OS?', answer: 'A system call transfers control to the kernel, which validates caller permissions before coordinating the device read.' },
    ],
    diagramId: 'os-layers',
  },

  'os-103': {
    quickReview: [
      'Opening an app transforms a passive stored executable (program) into an active OS-managed instance (process).',
      'Process creation allocates PID, virtual address mappings, initial file handles/permissions, and at least one runnable thread.',
      'Demand paging avoids loading the entire executable into RAM upfront—pages load lazily as instructions/data are touched.',
    ],
    keyConcepts: [
      { term: 'Program', definition: 'Passive instructions and data stored on disk; not executing by itself.' },
      { term: 'Process', definition: 'Active OS-managed execution instance owning virtual memory, resources, and threads.' },
      { term: 'Demand Paging', definition: 'Mapping executable virtual pages without loading every byte into physical RAM upfront.' },
    ],
    comparisons: [
      {
        aspect: 'Launch Lifecycle',
        leftTitle: 'Before Launch (Program)',
        leftDetail: 'Passive file stored on SSD/disk; zero CPU state or PID.',
        rightTitle: 'After Launch (Process)',
        rightDetail: 'Active virtual memory map, assigned PID, open handles, and runnable thread.',
      },
    ],
    commonMistakes: [
      'Assuming clicking an app immediately puts it directly onto the CPU without joining the scheduler ready queue.',
      'Assuming 100% of a 2GB executable is copied into physical RAM before line 1 executes.',
    ],
    flashcards: [
      { id: 'r103-1', front: 'Passive code vs active execution?', back: 'A program is passive code on storage; a process is an active, OS-managed running instance.' },
      { id: 'r103-2', front: 'Why can an app launch before reading the whole binary?', back: 'The OS configures virtual memory mappings and relies on demand paging as code pages are accessed.' },
      { id: 'r103-3', front: 'Once launched, is the process always actively Running?', back: 'No. An open app can sit Ready or Waiting/Blocked without holding a CPU core at that instant.' },
      { id: 'r103-4', front: 'First vs last step of launch?', back: 'User requests launch -> OS creates process & maps memory -> thread turns runnable -> scheduler assigns CPU.' },
    ],
    quickRecall: [
      { id: 'q103-1', question: 'Why might launching one binary twice create two separate PIDs?', answer: 'Because each launch instantiates an independent process instance with its own virtual address space and state.' },
      { id: 'q103-2', question: 'What 3 categories of resources does a process require beyond code?', answer: 'Memory mappings, CPU execution context/threads, and open OS resources/permissions.' },
    ],
    diagramId: 'process-memory',
  },

  'os-104': {
    quickReview: [
      'A thread—not an application window—is the execution path scheduled onto a CPU core.',
      'Multitasking occurs because waiting tasks (network, keyboard, audio buffer, disk I/O) release the CPU to runnable threads.',
      'Single-core CPUs deliver concurrency by rapid switching; multi-core CPUs execute up to N threads simultaneously.',
    ],
    keyConcepts: [
      { term: 'Running Thread', definition: 'Actively executing instructions on a CPU core right now.' },
      { term: 'Runnable (Ready)', definition: 'Prepared to execute immediately once the scheduler assigns an available core.' },
      { term: 'Blocked (Waiting)', definition: 'Paused waiting for I/O, timer, lock, or event—consumes zero CPU turns while waiting.' },
    ],
    comparisons: [
      {
        aspect: 'Workload Bottlenecks',
        leftTitle: 'CPU-Bound Slowdown',
        leftDetail: 'Runnable threads outnumber cores and keep the CPU busy at high utilization.',
        rightTitle: 'Memory / I/O Slowdown',
        rightDetail: 'System stalls from RAM pressure/swapping, disk latency, or lock contention despite modest CPU.',
      },
    ],
    commonMistakes: [
      'Thinking an 8-core CPU can only keep 8 apps open.',
      'Assuming every slow computer problem must be 100% CPU usage instead of RAM pressure or I/O latency.',
    ],
    flashcards: [
      { id: 'r104-1', front: 'What is the actual unit scheduled on a CPU core?', back: 'A runnable thread within a process.' },
      { id: 'r104-2', front: 'Why do background open apps barely slow CPU on idle?', back: 'Most sit in Blocked/Sleeping state waiting for input, timers, or network events.' },
      { id: 'r104-3', front: '4-step troubleshooting habit from lesson?', back: '1) Observe, 2) Measure CPU/mem/I/O, 3) Identify bottleneck, 4) Choose evidence-based fix.' },
      { id: 'r104-4', front: 'Name 3 Linux diagnostic commands mentioned.', back: 'top, htop, ps (-e -o pid,stat,comm), vmstat, and pidstat.' },
    ],
    quickRecall: [
      { id: 'q104-1', question: 'Why is "8 cores = max 8 running apps" false?', answer: 'Hundreds of processes/threads can stay open concurrently via waiting states and time-sliced CPU scheduling.' },
      { id: 'q104-2', question: 'Compare Running vs Runnable in one sentence.', answer: 'Running is executing on a core right now; Runnable is eligible to run and waiting for a core.' },
    ],
    diagramId: 'process-vs-thread',
  },

  'os-105': {
    quickReview: [
      'OS protection defends three boundaries: between applications, across users, and around kernel state/hardware.',
      'Dual-mode hardware runs normal apps in restricted User Mode and grants privileged hardware/MMU powers only in Kernel Mode.',
      'Virtual memory enforces process isolation; file permissions & UIDs guard storage; system calls validate every privileged request.',
    ],
    keyConcepts: [
      { term: 'User Mode', definition: 'Restricted CPU privilege mode where normal apps run without direct page-table or hardware powers.' },
      { term: 'Kernel Mode', definition: 'Elevated CPU privilege mode where the OS manages memory, drivers, and system calls.' },
      { term: 'Protection Gate (Syscall)', definition: 'Controlled entry point validating caller identity, arguments, and permissions before performing work.' },
    ],
    comparisons: [
      {
        aspect: 'Privilege Level Separation',
        leftTitle: 'User Mode',
        leftDetail: 'Normal apps; restricted permissions; requests services via system calls.',
        rightTitle: 'Kernel Mode',
        rightDetail: 'OS kernel; privileged CPU/memory powers; validates and executes allowed requests.',
      },
    ],
    commonMistakes: [
      'Believing threads within the same process have strict address-space isolation from each other.',
      'Assuming protection checks happen only at app startup rather than on syscalls and memory accesses.',
    ],
    flashcards: [
      { id: 'r105-1', front: 'What happens when a process touches forbidden memory?', back: 'Hardware MMU + page table checks raise a memory fault so the kernel stops unauthorized access.' },
      { id: 'r105-2', front: 'Are threads in one process protected from each other memory?', back: 'No—threads share the process address space and require synchronization/careful programming.' },
      { id: 'r105-3', front: 'Give 4 layers of OS protection from the lesson.', back: '1) User/Kernel modes, 2) Virtual memory isolation, 3) User ID & permissions, 4) Controlled device/container limits.' },
      { id: 'r105-4', front: 'Example command blocked by Linux permissions in notes?', back: 'Reading /etc/shadow as a regular user returns Permission denied due to kernel file checks.' },
    ],
    quickRecall: [
      { id: 'q105-1', question: 'Why is a fault in Kernel Mode more dangerous than in User Mode?', answer: 'Kernel code runs with full system privileges and hardware access, affecting system stability.' },
      { id: 'q105-2', question: 'Walk through the 4-step system call protection flow.', answer: 'App issues syscall -> CPU enters Kernel Mode -> Kernel validates permissions/args -> Returns result or error safely.' },
    ],
    diagramId: 'os-layers',
  },

  'process-basics': {
    quickReview: [
      'A process is the operating system handle for a running program instance.',
      'Its virtual address space has four core memory regions: Code/Text, Data, Heap, and Stack.',
      'Every process carries CPU execution state (PC, SP, registers), identity (PID, PPID, user permissions), and open FDs/sockets.',
    ],
    keyConcepts: [
      { term: 'Code / Text Segment', definition: 'Holds read-only executable machine instructions.' },
      { term: 'Heap vs Stack', definition: 'Heap supports dynamic allocations; Stack tracks active function frames, locals, and returns.' },
      { term: 'PID / PPID', definition: 'Unique Process ID and Parent Process ID connecting the hierarchical process tree.' },
      { term: 'File Descriptor (FD)', definition: 'Small integer handle indexing an open file, pipe, or socket inside a process.' },
    ],
    comparisons: [
      {
        aspect: 'Passive vs Active Entity',
        leftTitle: 'Program',
        leftDetail: 'Static executable stored on disk; reusable recipe for many instances.',
        rightTitle: 'Process',
        rightDetail: 'Active instance with PID, virtual memory regions, CPU context, and open FDs.',
      },
    ],
    commonMistakes: [
      'Confusing Heap (explicit dynamic allocation) with Stack (automatic call frames & local variables).',
      'Assuming a running app is limited to one PID when opening the same executable twice spawns separate processes.',
    ],
    flashcards: [
      { id: 'rpb-1', front: 'List the 4 common virtual address space segments of a process.', back: 'Code/Text, Data (globals/statics), Heap (dynamic memory), and Stack (call frames).' },
      { id: 'rpb-2', front: 'What registers keep CPU context intact across pauses?', back: 'Program Counter (PC), Stack Pointer (SP), and general-purpose CPU registers.' },
      { id: 'rpb-3', front: 'Recipe vs cooking session analogy?', back: 'A program is the stored recipe; each cooking session using it is a separate process instance.' },
      { id: 'rpb-4', front: 'What integer identifies open files/pipes inside Linux processes?', back: 'File descriptors (FDs), starting with standard input/output/error (0, 1, 2).' },
    ],
    quickRecall: [
      { id: 'qpb-1', question: 'What 3 broad groups compose everything a process owns/tracks?', answer: '1) Virtual memory regions, 2) CPU execution state, 3) Identity and open kernel resources.' },
      { id: 'qpb-2', question: 'Why track PPID alongside PID?', answer: 'So the OS tracks parent-child creation lineage, exit collection, and signal/cleanup relationships.' },
    ],
    diagramId: 'process-memory',
  },

  'program-vs-process-vs-thread': {
    quickReview: [
      'Program is stored software; Process is an OS-managed running container; Thread is an execution stream inside a process.',
      'Threads inside a process share code, global data, heap, and open files—making sharing fast without IPC.',
      'Every thread keeps private execution context: its own Stack, Program Counter (PC), and CPU registers.',
      'Separate processes offer fault/memory isolation and communicate through IPC (pipes, sockets, shared memory).',
    ],
    keyConcepts: [
      { term: 'Shared by Threads', definition: 'Code/text, global data, heap memory, open file descriptors, and PID environment.' },
      { term: 'Private to Each Thread', definition: 'Thread call stack, Program Counter (PC), and CPU registers.' },
      { term: 'IPC (Inter-Process Communication)', definition: 'OS mechanisms (pipes, sockets, queues, shared memory) enabling isolated processes to communicate.' },
    ],
    comparisons: [
      {
        aspect: 'Sharing vs Isolation',
        leftTitle: 'Separate Processes',
        leftDetail: 'Strong memory isolation; requires explicit IPC; higher creation/switch overhead.',
        rightTitle: 'Threads in Same Process',
        rightDetail: 'Shares heap/globals directly; fast communication; one bad write risks sibling threads.',
      },
    ],
    commonMistakes: [
      'Saying threads share their call stacks—each thread MUST have an independent call stack.',
      'Forgetting that browser architectures intentionally mix multiple isolated processes AND threads within them.',
    ],
    flashcards: [
      { id: 'rppt-1', front: 'Distinguish Program, Process, Thread in one line.', back: 'A program is stored, a process is managed, and a thread executes.' },
      { id: 'rppt-2', front: 'What is strictly private per thread inside a multithreaded process?', back: 'Call stack, Program Counter (PC), and CPU registers.' },
      { id: 'rppt-3', front: 'When are separate processes preferable to threads?', back: 'When strong isolation is critical so one component crash/bug cannot corrupt sibling state (e.g., browser tabs).' },
      { id: 'rppt-4', front: 'What happens if two threads update shared heap data unsafely?', back: 'Race conditions can happen because they share one virtual address space.' },
    ],
    quickRecall: [
      { id: 'qppt-1', question: 'Why is thread switching typically lighter than full process switching?', answer: 'Threads share the same process address space and memory mappings, avoiding virtual address space changes.' },
      { id: 'qppt-2', question: 'Name three OS mechanisms used for IPC between isolated processes.', answer: 'Pipes, sockets, message queues, and OS-coordinated shared memory.' },
    ],
    diagramId: 'process-vs-thread',
  },

  'process-states-and-process-control-block': {
    quickReview: [
      'State tells what is happening to a process right now; PCB stores the state and metadata the OS must remember.',
      'Standard 5-state lifecycle: New -> Ready <-> Running -> Waiting/Blocked -> Terminated.',
      'Linux uses task codes: R (running/runnable), S (interruptible sleep), D (uninterruptible sleep), T (stopped), Z (zombie).',
      'OS kernel organizes tasks in Ready Queues, Wait Queues, Device Queues, and Child lists.',
    ],
    keyConcepts: [
      { term: 'Process Control Block (PCB)', definition: 'Kernel struct holding PID/PPID, state, PC/registers, scheduling priority, memory maps, and open files.' },
      { term: 'Ready vs Waiting', definition: 'Ready can execute as soon as a core frees; Waiting must stay paused until an event completes.' },
      { term: 'Linux State R', definition: 'Represents EITHER currently executing on CPU OR runnable in the ready queue.' },
    ],
    comparisons: [
      {
        aspect: 'Non-Running Active Conditions',
        leftTitle: 'Ready State',
        leftDetail: 'Runnable now; waiting only for scheduler CPU core allocation (Ready Queue).',
        rightTitle: 'Waiting / Blocked',
        rightDetail: 'Cannot use CPU yet; paused on I/O, lock, or event (Wait/Device Queue).',
      },
    ],
    commonMistakes: [
      'Confusing Ready with Waiting/Blocked during state transition traces.',
      'Assuming Linux `R` state strictly means currently running rather than running-or-runnable.',
    ],
    flashcards: [
      { id: 'rpcb-1', front: 'Core distinction: State vs PCB?', back: 'State tells what is happening now. PCB stores all kernel metadata needed to manage and resume it.' },
      { id: 'rpcb-2', front: 'What Linux state indicates uninterruptible I/O sleep?', back: 'D (Uninterruptible sleep), whereas S is interruptible sleep and Z is zombie.' },
      { id: 'rpcb-3', front: 'What triggers Running -> Ready without terminating?', back: 'Preemption—e.g. time slice expiration or arrival of a higher-priority task.' },
      { id: 'rpcb-4', front: 'Why are Stack Pointer (SP) and PC stored in the PCB?', back: 'So the scheduler can suspend a thread and resume exact instruction & stack state later.' },
    ],
    quickRecall: [
      { id: 'qpcb-1', question: 'What transition happens when a Running process requests disk I/O?', answer: 'It moves from Running into Waiting/Blocked (on a device/wait queue); when I/O completes it moves to Ready.' },
      { id: 'qpcb-2', question: 'List 5 categories stored inside a typical PCB.', answer: 'Identity (PID/PPID), Process state, CPU context (PC/registers), Scheduling metadata, Memory & open resource tables.' },
    ],
    diagramId: 'process-lifecycle',
  },

  'process-creation-and-termination': {
    quickReview: [
      'fork() duplicates the caller into a child process: parent gets child PID (>0), child gets 0; CoW avoids eager page copying.',
      'exec() replaces the running process program image while typically retaining its PID.',
      'Shells run commands safely via fork() -> child exec(command) while parent wait()/waitpid() collects exit status.',
      'Zombie: already terminated, waiting for parent wait(). Orphan: still running after original parent exited.',
    ],
    keyConcepts: [
      { term: 'fork()', definition: 'System call creating a child process; returns child PID to parent and 0 to child.' },
      { term: 'Copy-on-Write (CoW)', definition: 'Defers duplicating physical RAM pages after fork() until either process modifies a page.' },
      { term: 'exec()', definition: 'Replaces current process code/data/stack with a new executable without allocating a new PID.' },
      { term: 'Zombie vs Orphan', definition: 'Zombie exited yet awaits parent wait(); Orphan lives on after parent exit (adopted by system).' },
    ],
    comparisons: [
      {
        aspect: 'Termination Signals',
        leftTitle: 'SIGTERM (Graceful Request)',
        leftDetail: 'Allows cleanup handlers, flushing buffers, and controlled shutdown.',
        rightTitle: 'SIGKILL (Immediate Kill)',
        rightDetail: 'Handled directly by kernel; cannot be caught or ignored by user process.',
      },
    ],
    commonMistakes: [
      'Believing exec() creates a brand-new child process with a new PID.',
      'Confusing zombies (dead awaiting status collection) with orphans (alive whose parent exited).',
    ],
    flashcards: [
      { id: 'rpct-1', front: 'Why does fork() return two different values?', back: 'It returns the child PID to the parent and 0 to the child so both know their role.' },
      { id: 'rpct-2', front: 'Does the parent or child always execute first after fork()?', back: 'Neither is guaranteed—CPU scheduling decides execution order.' },
      { id: 'rpct-3', front: 'Why do Unix shells combine fork() and exec()?', back: 'So the shell survives in the parent while the child sets redirections and runs the command via exec().' },
      { id: 'rpct-4', front: 'How does wait() clear a Zombie process?', back: 'The parent reads the child exit status via wait()/waitpid(), allowing kernel PCB entry cleanup.' },
    ],
    quickRecall: [
      { id: 'qpct-1', question: 'Give two reasons fork() or process creation might fail.', answer: 'Resource/ulimit caps, memory limits, missing permissions, or container cgroup PID caps.' },
      { id: 'qpct-2', question: 'Why is CoW important when a multi-GB parent calls fork() followed immediately by exec()?', answer: 'Without CoW, copying gigabytes of parent RAM pages would be wasted right before exec() discards them.' },
    ],
    diagramId: 'fork-exec-flow',
  },

  'scheduling-queues-and-schedulers': {
    quickReview: [
      'Scheduling queues categorize tasks cleanly: New Queue, Ready Queue, Waiting/Blocked Queue, Suspended, Terminated.',
      'Long-term scheduler controls admission & multiprogramming degree (runs infrequently).',
      'Short-term (CPU) scheduler selects which Ready task gets CPU time next (runs very frequently).',
      'Medium-term scheduler swaps/suspends processes to manage memory load (runs occasionally).',
    ],
    keyConcepts: [
      { term: 'Long-Term (Enter)', definition: 'Admits submitted jobs into ready execution pool; controls multiprogramming mix.' },
      { term: 'Short-Term (Execute)', definition: 'Selects next ready process/thread from Ready Queue onto a CPU core.' },
      { term: 'Medium-Term (Suspend/Resume)', definition: 'Temporarily swaps processes out of RAM and restores them later.' },
    ],
    comparisons: [
      {
        aspect: 'Three Schedulers Summary',
        leftTitle: 'Short-Term Scheduler',
        leftDetail: 'Very frequent CPU dispatch; focus of FCFS, SJF, RR, MLFQ algorithms.',
        rightTitle: 'Long & Medium-Term',
        rightDetail: 'Rare admission control (Long) and occasional memory swap/resume (Medium).',
      },
    ],
    commonMistakes: [
      'Mixing up the short-term CPU dispatcher with the long-term admission scheduler.',
      'Assuming classic textbook queues map rigidly instead of conceptual views of OS runlists/waitlists.',
    ],
    flashcards: [
      { id: 'rsqs-1', front: '3-word memory hook for Long, Short, Medium schedulers?', back: 'Enter (Long-term), Execute (Short-term), Suspend/Resume (Medium-term).' },
      { id: 'rsqs-2', front: 'Where do runnable tasks wait for CPU allocation?', back: 'The Ready Queue.' },
      { id: 'rsqs-3', front: 'Why would the medium-term scheduler swap a task out?', back: 'To relieve RAM overcommitment / memory pressure and resume it once capacity improves.' },
      { id: 'rsqs-4', front: 'Which scheduler runs multiple times per second?', back: 'The Short-Term CPU Scheduler.' },
    ],
    quickRecall: [
      { id: 'qqs-1', question: 'Where does a process go right after finishing a disk read from the Waiting Queue?', answer: 'Back to the Ready Queue so the short-term scheduler can dispatch it.' },
      { id: 'qqs-2', question: 'Why might high long-term admission degrade throughput?', answer: 'Over-admitting tasks beyond RAM/CPU capacity raises memory contention and switching overhead.' },
    ],
    diagramId: 'scheduler-queues',
  },

  'context-switching-in-os': {
    quickReview: [
      'A context switch pauses Task A, saves its registers/PC/SP in PCB A, chooses Task B via scheduler, restores PCB B, and resumes.',
      'Voluntary switches happen when a task blocks on I/O or yields; involuntary switches occur when the scheduler preempts.',
      'Direct cost saves/restores state; indirect cost causes CPU cache cold misses, TLB misses, and pipeline flushes.',
      'Mode switch changes privilege (User <-> Kernel); context switch changes running tasks.',
    ],
    keyConcepts: [
      { term: 'Saved Context', definition: 'Program Counter, Stack Pointer, CPU general/flag registers, and memory mapping pointer.' },
      { term: 'TLB & Cache Disruption', definition: 'After switching tasks, working sets differ—causing cold cache and TLB translation misses.' },
      { term: 'Mode Switch', definition: 'Privilege transition (syscall/interrupt) that may return to the SAME task without a task change.' },
    ],
    comparisons: [
      {
        aspect: 'Privilege vs Task Change',
        leftTitle: 'Mode Switch',
        leftDetail: 'User <-> Kernel privilege jump during syscall/interrupt; can stay inside the same task.',
        rightTitle: 'Context Switch',
        rightDetail: 'Full transition from executing Task A to executing Task B via saved PCB states.',
      },
    ],
    commonMistakes: [
      'Ignoring indirect cache/TLB warm-up penalties when comparing very tiny time slices.',
      'Claiming every system call forces a full process context switch.',
    ],
    flashcards: [
      { id: 'rcs-1', front: 'Voluntary vs Involuntary switch trigger?', back: 'Voluntary: waits on I/O or yields. Involuntary: quantum expires or higher-priority task preempts.' },
      { id: 'rcs-2', front: 'Why does changing address space hurt TLB performance?', back: 'Previous virtual-to-physical translation entries may no longer apply (unless hardware ASID tags isolate entries).' },
      { id: 'rcs-3', front: 'Is mode switching identical to context switching?', back: 'No. Mode switches alter privilege ring; context switches replace the executing task itself.' },
      { id: 'rcs-4', front: 'What happens if switches occur far too often?', back: 'Useful CPU work drops as cycles burn on scheduler dispatch and cold-cache misses.' },
    ],
    quickRecall: [
      { id: 'qcs-1', question: 'Why is context switching essential despite having nonzero overhead?', answer: 'Without it, interactive time sharing, Round Robin quanta, and responsive multitasking could not exist.' },
      { id: 'qcs-2', question: 'What indirect microarchitectural effect follows leaving an active loop on Switch?', answer: 'Instruction pipeline flushes and branch predictor state cold misses for the incoming thread.' },
    ],
    diagramId: 'context-switch',
  },

  'cpu-scheduling-basics': {
    quickReview: [
      'Scheduling balances 5 metrics: CPU utilization, Throughput, Turnaround Time (TAT), Waiting Time (WT), and Response Time (RT).',
      'Core formulas: TAT = CT - AT; WT = TAT - BT; RT = First CPU Start - AT.',
      'Non-preemptive policies keep CPU until burst completion or block; preemptive policies can pause tasks mid-burst.',
      'Waiting Time tracks ALL ready-queue waiting intervals; Response Time stops at FIRST CPU allocation.',
    ],
    keyConcepts: [
      { term: 'Turnaround Time (TAT)', definition: 'CT - AT: total elapsed time from process arrival until full completion.' },
      { term: 'Waiting Time (WT)', definition: 'TAT - BT: total time spent sitting in the ready queue waiting for CPU.' },
      { term: 'Response Time (RT)', definition: 'First CPU Start - AT: latency before receiving initial CPU execution.' },
    ],
    comparisons: [
      {
        aspect: 'Preemptive Latency Metrics',
        leftTitle: 'Response Time (RT)',
        leftDetail: 'Measures delay ONLY until the very first CPU turn starts.',
        rightTitle: 'Waiting Time (WT)',
        rightDetail: 'Sums ALL ready-queue delays across initial wait plus every preemption.',
      },
    ],
    commonMistakes: [
      'Assuming Waiting Time always equals Response Time (true in single-burst non-preemptive problems, false under preemption!).',
      'Forgetting Arrival Time (AT) when computing Turnaround Time (`CT - AT`, not just `CT`).',
    ],
    flashcards: [
      { id: 'rcsb-1', front: 'State TAT, WT, and RT formulas cleanly.', back: 'TAT = CT - AT, WT = TAT - BT, RT = First Start - AT.' },
      { id: 'rcsb-2', front: 'CPU-bound vs I/O-bound workloads?', back: 'CPU-bound processes run long compute bursts; I/O-bound run short CPU bursts punctuated by frequent I/O waits.' },
      { id: 'rcsb-3', front: 'When are WT and RT guaranteed equal?', back: 'In single-CPU-burst non-preemptive schedules where a process never re-enters the ready queue.' },
      { id: 'rcsb-4', front: 'What does a Gantt chart visualize?', back: 'A sequential timeline mapping each time interval to whichever process holds CPU.' },
    ],
    quickRecall: [
      { id: 'qcsb-1', question: 'Process P1 arrives t=2, runs 5–7 and 9–11. Compute TAT, WT, RT.', answer: 'CT=11, BT=4 -> TAT = 11-2 = 9, WT = 9-4 = 5, RT = 5-2 = 3.' },
      { id: 'qcsb-2', question: 'Why might an interactive UI prioritize minimizing RT over Throughput?', answer: 'Users notice initial responsiveness immediately even if overall batch throughput drops slightly from switching.' },
    ],
  },

  'fcfs-scheduling': {
    quickReview: [
      'FCFS (FIFO) dispatches processes strictly in ready-queue arrival order without preemption.',
      'Extremely low scheduling overhead and simple FIFO queue maintenance.',
      'Primary flaw: Convoy Effect—many short tasks suffer huge waiting times behind one long CPU job.',
      'Lesson trace average: Avg TAT = 16.4, Avg WT = 10.8, Avg RT = 10.8.',
    ],
    keyConcepts: [
      { term: 'FIFO Policy', definition: 'Earliest arriving ready process keeps CPU until its burst finishes or blocks.' },
      { term: 'Convoy Effect', definition: 'Short jobs stall in queue behind an initial long CPU-bound job, inflating average WT.' },
    ],
    comparisons: [
      {
        aspect: 'Fairness Definition',
        leftTitle: 'Arrival Fairness (FCFS Strong)',
        leftDetail: 'Never skips earlier ready jobs within the queue.',
        rightTitle: 'Response Fairness (FCFS Weak)',
        rightDetail: 'A 2-unit interactive request can wait 20+ units behind one heavy job.',
      },
    ],
    commonMistakes: [
      'Described as "universally fair"—FCFS is fair only by arrival order, often unfair on latency/waiting.',
      'Assuming preemption ever occurs in standard FCFS.',
    ],
    flashcards: [
      { id: 'rfcfs-1', front: 'Define the Convoy Effect in one sentence.', back: 'A long CPU-bound process at the head of the queue forces many shorter jobs to wait behind it.' },
      { id: 'rfcfs-2', front: 'Can priority-based starvation happen in basic finite-queue FCFS?', back: 'No—every job eventually reaches the head strictly in arrival order.' },
      { id: 'rfcfs-3', front: 'Lesson example order & Avg WT under FCFS?', back: 'P1(0-8) -> P2(8-12) -> P3(12-21) -> P4(21-26) -> P5(26-28); Avg WT = 10.8.' },
      { id: 'rfcfs-4', front: 'Why are WT and RT identical in the FCFS worked example?', back: 'Non-preemptive single burst: each job runs smoothly once started.' },
    ],
    quickRecall: [
      { id: 'qfcfs-1', question: 'Why keep FCFS around if its average WT is worse than SJF?', answer: 'Near-zero scheduling overhead and predictable FIFO baseline behavior.' },
      { id: 'qfcfs-2', question: 'For P2 (AT=1, BT=4, starts t=8, ends t=12), calculate TAT & WT.', answer: 'TAT = 12 - 1 = 11; WT = 11 - 4 = 7.' },
    ],
  },

  'sjf-scheduling': {
    quickReview: [
      'Shortest Job First (SJF) picks whichever ALREADY-ARRIVED ready process has the shortest CPU burst.',
      'Eliminates much of the Convoy Effect and reduces average WT (drops 10.8 -> 7.6 on lesson trace).',
      'Non-preemptive version lets running jobs finish even if a shorter arrival enters midway.',
      'Major weaknesses: requires unknown future burst predictions & risks starvation of long jobs.',
    ],
    keyConcepts: [
      { term: 'Shortest Available Selection', definition: 'At dispatch time, consider ONLY processes present in the ready queue—not future arrivals.' },
      { term: 'Starvation Risk', definition: 'Repeated short arrivals keep long CPU jobs waiting indefinitely.' },
    ],
    comparisons: [
      {
        aspect: 'Preemption Handling',
        leftTitle: 'SJF (Non-Preemptive)',
        leftDetail: 'Checks shortest burst only when CPU becomes free (Avg WT = 7.6 on dataset).',
        rightTitle: 'SRTF (Preemptive SJF)',
        rightDetail: 'Preempts immediately if new arrival has shorter remaining burst (Avg WT = 6.4).',
      },
    ],
    commonMistakes: [
      'Scheduling a short future process BEFORE it arrives! (E.g. P1 starts t=0 because P2/P5 haven’t arrived yet at t=0.)',
      'Assuming the kernel magically knows exact future burst lengths without historical approximation.',
    ],
    flashcards: [
      { id: 'rsjf-1', front: 'Why does P1 still run at t=0 in the SJF example despite having BT=8?', back: 'Because at t=0 only P1 has arrived in the system.' },
      { id: 'rsjf-2', front: 'Why does P5 (BT=2) jump ahead of P2 (BT=4) at t=8?', back: 'By t=8, P5 (AT=7) has arrived and has the shortest burst among ready tasks.' },
      { id: 'rsjf-3', front: 'Lesson example averages under non-preemptive SJF?', back: 'Avg TAT = 13.2, Avg WT = 7.6, Avg RT = 7.6.' },
      { id: 'rsjf-4', front: 'Name 2 main practical downsides of SJF.', back: 'Unknown exact future burst times and long-job starvation risk.' },
    ],
    quickRecall: [
      { id: 'qsjf-1', question: 'Trace execution order on the 5-process dataset under SJF.', answer: 'P1 (0-8) -> P5 (8-10) -> P2 (10-14) -> P4 (14-19) -> P3 (19-28).' },
      { id: 'qsjf-2', question: 'What stops P2 from running at t=1 in SJF?', answer: 'Non-preemptive rule—P1 holds CPU until its burst completes at t=8.' },
    ],
  },

  'srtf-scheduling': {
    quickReview: [
      'SRTF is preemptive SJF—always run the available process with the least REMAINING CPU time.',
      'Re-evaluates on process arrival and completion; e.g. at t=1, P2(BT=4) < P1(rem=7) so P2 preempts P1.',
      'Achieves lower avg WT (6.4) & avg RT (3.8) on lesson trace, at the cost of extra preemptions and switching.',
      'Crucial trace insight: P1 RT=0 yet WT=11 due to mid-run preemption from t=1 to t=12.',
    ],
    keyConcepts: [
      { term: 'Remaining Time Comparison', definition: 'Decisions use current remaining time rather than original full burst duration.' },
      { term: 'WT vs RT Divergence', definition: 'P1 gets CPU first at t=0 (RT=0), waits 11 units later (WT=11).' },
    ],
    comparisons: [
      {
        aspect: 'Lesson Worked Metrics',
        leftTitle: 'SJF (Non-Preemptive)',
        leftDetail: 'Avg TAT 13.2 · Avg WT 7.6 · Avg RT 7.6 (zero mid-burst switches).',
        rightTitle: 'SRTF (Preemptive)',
        rightDetail: 'Avg TAT 12.0 · Avg WT 6.4 · Avg RT 3.8 (2 preemptions).',
      },
    ],
    commonMistakes: [
      'Comparing against total original burst time instead of subtracting executed units to get remaining time!',
      'Using RT = WT shortcut formulas blindly on preemptive schedules.',
    ],
    flashcards: [
      { id: 'rsrtf-1', front: 'At t=7 in the lesson trace, why does P5(BT=2) preempt P4?', back: 'P4 started t=5 with BT=5, leaving remaining=3 at t=7. P5 remaining=2 < 3!' },
      { id: 'rsrtf-2', front: 'When P5 ends at t=9, why does P4 resume over P1?', back: 'P4 has 3 remaining vs P1 remaining 7 and P3 remaining 9.' },
      { id: 'rsrtf-3', front: 'Lesson SRTF average values?', back: 'Avg TAT = 12.0, Avg WT = 6.4, Avg RT = 3.8.' },
      { id: 'rsrtf-4', front: 'Can starvation still happen under SRTF?', back: 'Yes—continuous short arrivals keep preempting and postponing long jobs.' },
    ],
    quickRecall: [
      { id: 'qsrtf-1', question: 'Compute remaining times at t=5 in the lesson worked example.', answer: 'P2 finished at 5; P1 rem=7 (AT0, ran 0-1); P3 rem=9; P4 rem=5 -> P4 runs 5-7.' },
      { id: 'qsrtf-2', question: 'Why is SRTF seldom deployed directly as a general-purpose desktop scheduler?', answer: 'Future remaining CPU bursts are unknown ahead of time, plus frequent switching & long-job starvation risk.' },
    ],
  },

  'hrrn-scheduling': {
    quickReview: [
      'HRRN chooses the ready process maximizing Response Ratio = (Waiting Time + Burst Time) / Burst Time = 1 + Waiting Time / Burst Time.',
      'Combines shortest-job favorability with built-in aging: longer waits boost any job ratio automatically.',
      'Non-preemptive when CPU becomes free (recalculates waiting times cleanly from current clock - AT).',
      'Lesson schedule: P1(0-8) -> P2(8-12) -> P5(12-14) -> P4(14-19) -> P3(19-28).',
    ],
    keyConcepts: [
      { term: 'Response Ratio', definition: 'RR = 1 + (Waiting Time / Burst Time); increases both for short bursts AND long wait times.' },
      { term: 'Implicit Aging', definition: 'As waiting time grows relative to burst time, long jobs eventually beat fresh short jobs.' },
    ],
    comparisons: [
      {
        aspect: 'Starvation Resistance',
        leftTitle: 'SJF (Burst Only)',
        leftDetail: 'Long job can wait forever if short tasks keep arriving.',
        rightTitle: 'HRRN (Burst + Wait Time)',
        rightDetail: 'Growing waiting time steadily elevates Response Ratio toward dispatch.',
      },
    ],
    commonMistakes: [
      'Forgetting to add 1 or add Burst Time inside the numerator: Wait/Burst alone breaks short-equal-wait jobs vs (Wait+Burst)/Burst.',
      'Applying HRRN preemptively every clock cycle rather than on CPU release.',
    ],
    flashcards: [
      { id: 'rhrrn-1', front: 'Write the 2 equivalent forms of Response Ratio.', back: '(WT + BT) / BT  OR  1 + (WT / BT).' },
      { id: 'rhrrn-2', front: 'Why did P2 run ahead of P5 at t=8 despite P5 having smaller BT?', back: 'At t=8, P2 had waited 7s: RR(P2)=(7+4)/4=2.75 vs RR(P5)=(1+2)/2=1.50!' },
      { id: 'rhrrn-3', front: 'Then why did P5 beat P4 at t=12?', back: 'At t=12: RR(P5)=(5+2)/2=3.50 vs RR(P4)=(9+5)/5=2.80.' },
      { id: 'rhrrn-4', front: 'Minimum possible Response Ratio for any ready process?', back: '1.00 (when Waiting Time = 0).' },
    ],
    quickRecall: [
      { id: 'qhrrn-1', question: 'Compute Response Ratio for Job B waiting 20 units with BT=4.', answer: 'RR = 1 + 20/4 = 6.0.' },
      { id: 'qhrrn-2', question: 'Lesson HRRN final average metrics?', answer: 'Avg TAT = 14.0, Avg WT = 8.4, Avg RT = 8.4.' },
    ],
  },

  'round-robin-scheduling': {
    quickReview: [
      'Round Robin gives every process in a circular FIFO ready queue up to 1 fixed Time Quantum (q) per turn.',
      'On quantum expiration, incomplete jobs preempt cleanly to the tail of the ready queue.',
      'Time quantum balance: too small = high switch overhead; too large = degrades to FCFS responsiveness.',
      'Lesson q=4 trace: Avg TAT = 20.75, Avg WT = 14.0, Avg RT = 4.5 (fast response time!).',
    ],
    keyConcepts: [
      { term: 'Time Quantum (q)', definition: 'Maximum contiguous CPU duration per turn before timer-interrupt preemption.' },
      { term: 'Circular FIFO Rotation', definition: 'Preempted jobs append to ready queue tail while newly arrived jobs enqueue in arrival order.' },
    ],
    comparisons: [
      {
        aspect: 'Time Quantum Sensitivity',
        leftTitle: 'Small Quantum',
        leftDetail: 'Quick response opportunities; high timer interrupt & context switch overhead.',
        rightTitle: 'Large Quantum',
        rightDetail: 'Minimal switching overhead; approaches FIFO/FCFS waiting & convoy delays.',
      },
    ],
    commonMistakes: [
      'Adding newly arriving processes AFTER preempted processes blindly instead of noting queue insertion tie-breakers consistently.',
      'Equating Response Time with total Waiting Time under Round Robin (`RT = 4.5` vs `WT = 14.0`).',
    ],
    flashcards: [
      { id: 'rrr-1', front: '2 possible outcomes after a Round Robin quantum turn?', back: '1) Process finishes and leaves the queue, OR 2) It preempts to the ready queue tail.' },
      { id: 'rrr-2', front: 'Why can WT far exceed RT in Round Robin?', back: 'Processes get a fast initial slice (low RT), then accumulate multiple waits across rotations (higher WT).' },
      { id: 'rrr-3', front: 'Trace q=4 interval sequence for P1(10), P2(5), P3(8), P4(4).', back: 'P1(0-4) -> P2(4-8) -> P3(8-12) -> P4(12-16) -> P1(16-20) -> P2(20-21) -> P3(21-25) -> P1(25-27).' },
      { id: 'rrr-4', front: 'What hardware feature enables quantum expiration?', back: 'Periodic timer interrupts triggering scheduler preemption.' },
    ],
    quickRecall: [
      { id: 'qrr-1', question: 'In the worked trace, when does P4 finish and what is its WT?', answer: 'P4 runs once at 12–16 (AT=3, BT=4) -> CT=16, TAT=13, WT=9, RT=9.' },
      { id: 'qrr-2', question: 'Give Round Robin strengths vs weaknesses in 1 line.', answer: 'Strong fairness and bounded response latency; weaker turnaround time on long tasks & sensitive to quantum tuning.' },
    ],
  },

  'priority-scheduling': {
    quickReview: [
      'Priority Scheduling selects whichever ready process carries the highest importance/priority.',
      'Can operate either non-preemptively or preemptively (when higher priority arrives).',
      'Core risks: indefinite Starvation of low-priority jobs and Priority Inversion over shared locks.',
      'Aging prevents starvation by incrementing waiting process priority gradually over time.',
    ],
    keyConcepts: [
      { term: 'Priority Inversion', definition: 'High-priority job stalls waiting on a lock held by a low-priority task.' },
      { term: 'Aging Mitigation', definition: 'Steadily increases a task priority as waiting time climbs.' },
      { term: 'Convention Check', definition: 'Always verify whether smaller numbers (e.g., 1 > 5) or larger numbers mean higher priority.' },
    ],
    comparisons: [
      {
        aspect: 'Selection Criterion',
        leftTitle: 'Priority Scheduling',
        leftDetail: 'Dispatches by urgency/class priority (a long task may beat a short task).',
        rightTitle: 'SJF',
        rightDetail: 'Dispatches strictly by shortest CPU burst duration regardless of criticality.',
      },
    ],
    commonMistakes: [
      'Mixing up numeric conventions (highest number vs smallest number) halfway through a table.',
      'Assuming Priority is just another word for Burst Length.',
    ],
    flashcards: [
      { id: 'rprio-1', front: 'How do you fix starvation in Priority Scheduling?', back: 'Use Aging to raise priority over waiting time.' },
      { id: 'rprio-2', front: 'Define Priority Inversion simply.', back: 'A high-priority task gets indirectly blocked because a lower-priority task holds a shared lock/resource.' },
      { id: 'rprio-3', front: 'Non-preemptive priority worked schedule when lower number = higher priority?', back: 'P1(0-8) -> P2(8-12) -> P5(12-14) -> P4(14-19) -> P3(19-28).' },
      { id: 'rprio-4', front: 'Is SJF actually a special priority case?', back: 'Yes—where priority is set strictly as the inverse of next predicted CPU burst length.' },
    ],
    quickRecall: [
      { id: 'qprio-1', question: 'Why is manual static priority assignment tricky in real systems?', answer: 'Mislabeling task priorities can inadvertently starve critical services or induce priority inversion.' },
      { id: 'qprio-2', question: 'What difference does preemptive priority add at t=1 in the lesson example?', answer: 'If priority of P2 at t=1 exceeds P1, P2 would immediately preempt P1 at t=1.' },
    ],
  },

  'mlq-scheduling': {
    quickReview: [
      'MLQ partitions processes into fixed separate queues (e.g., Q0 System, Q1 Interactive, Q2 Batch).',
      'Each queue uses its own scheduling policy; strict inter-queue priority serves higher queues first.',
      'Worked example demonstrates Q0(SRTF) preempting Q1(FCFS) cleanly.',
      'Main flaws: rigid static assignment (no cross-queue movement) and starvation risk for low queues.',
    ],
    keyConcepts: [
      { term: 'Fixed Queue Assignment', definition: 'Processes stay assigned to their initial class queue in the basic MLQ model.' },
      { term: 'Inter-Queue vs Intra-Queue', definition: 'Inter-queue selects WHICH queue runs; intra-queue picks WHICH process runs inside it.' },
    ],
    comparisons: [
      {
        aspect: 'MLQ vs MLFQ',
        leftTitle: 'Multilevel Queue (MLQ)',
        leftDetail: 'Static assignment; simple policy; lower queues can starve indefinitely.',
        rightTitle: 'Multilevel Feedback Queue (MLFQ)',
        rightDetail: 'Jobs move dynamically between queues using observed behavior + periodic boosts.',
      },
    ],
    commonMistakes: [
      'Allowing tasks to demote or promote queues inside standard fixed-queue MLQ.',
      'Ignoring inter-queue preemption rules when high-class processes arrive.',
    ],
    flashcards: [
      { id: 'rmlq-1', front: 'How many levels of scheduling decision occur in MLQ?', back: 'Two: 1) Which non-empty queue gets CPU, 2) Which task runs under that queue internal algorithm.' },
      { id: 'rmlq-2', front: 'What happens to Q1 batch tasks if Q0 system tasks stay busy 100% of the time?', back: 'Lower queues suffer starvation under strict inter-queue priority.' },
      { id: 'rmlq-3', front: 'Can different queues in MLQ run different policies?', back: 'Yes—for instance Round Robin for interactive UI and FCFS for batch jobs.' },
      { id: 'rmlq-4', front: 'One limitation MLQ creates that motivated MLFQ?', back: 'Inability to adapt when a process behavior shifts between interactive and CPU-bound.' },
    ],
    quickRecall: [
      { id: 'qmlq-1', question: 'Why separate System, Interactive, and Batch queues at all?', answer: 'To isolate latency-sensitive system/interactive apps from heavy background batch workloads.' },
      { id: 'qmlq-2', question: 'What happens if a process is misclassified into Batch instead of Interactive in MLQ?', answer: 'It stays stuck receiving poor responsiveness because queue assignment is fixed.' },
    ],
  },

  'mlfq-scheduling': {
    quickReview: [
      'MLFQ dynamically moves processes across priority queues based on observed runtime execution.',
      'New jobs start in top queue (Q0); exhausting full CPU time allotment demotes downward (Q0 -> Q1 -> Q2).',
      'Interactive/short tasks finish rapidly in upper queues without predicting burst lengths upfront.',
      'Periodic priority boosts promote stalled lower-queue jobs upward to prevent starvation.',
    ],
    keyConcepts: [
      { term: 'Feedback Demotion', definition: 'Consuming an entire queue slice/allotment moves CPU-heavy jobs down to lower priority.' },
      { term: 'Priority Boost', definition: 'Periodic global reset pushing long-waiting jobs back to higher priority to eliminate starvation.' },
      { term: 'Classroom Example Setup', definition: 'Q0 Round Robin (q=2) -> Q1 Round Robin (q=4) -> Q2 FCFS.' },
    ],
    comparisons: [
      {
        aspect: 'Workload Differentiation',
        leftTitle: 'Interactive / Short Job',
        leftDetail: 'Finishes or sleeps before spending Q0 allotment, staying fast and responsive.',
        rightTitle: 'Long CPU-Bound Job',
        rightDetail: 'Uses full upper allotments, demotes to lower queue longer slices, protected by boost.',
      },
    ],
    commonMistakes: [
      'Presenting MLFQ 3-queue constants (q=2, q=4, FCFS) as the exact universal scheduler in modern Linux kernels.',
      'Forgetting how priority boosting fixes starvation and adapts when long jobs turn interactive.',
    ],
    flashcards: [
      { id: 'rmlfq-1', front: 'How does MLFQ solve SJF need for future burst knowledge?', back: 'By starting new tasks high and observing whether they burn through slices (CPU-heavy) or finish/yield fast.' },
      { id: 'rmlfq-2', front: 'Why are periodic priority boosts crucial in MLFQ?', back: 'They prevent starvation of CPU-bound tasks and re-elevate jobs whose behavior turns interactive.' },
      { id: 'rmlfq-3', front: 'In the lesson MLFQ setup (Q0 q=2, Q1 q=4, Q2 FCFS), trace P1(BT=8).', back: 'Runs t=0..2 in Q0 (rem 6 -> Q1), t=10..14 in Q1 (rem 2 -> Q2), finishes t=22..24 in Q2.' },
      { id: 'rmlfq-4', front: 'Does modern Linux normal scheduling equal textbook MLFQ?', back: 'No—lesson notes highlight MLFQ is an adaptive conceptual model, not Linux modern CFS/EEVDF verbatim.' },
    ],
    quickRecall: [
      { id: 'qmlfq-1', question: 'What risk does "gaming the scheduler" describe in naive MLFQ implementations?', answer: 'A task issuing a tiny I/O call right before slice expiration to stay indefinitely in high-priority Q0.' },
      { id: 'qmlfq-2', question: 'Name 4 configuration parameters tuned in MLFQ design.', answer: 'Queue count, per-queue time quanta, demotion allotment thresholds, and periodic boost intervals.' },
    ],
  },
};
