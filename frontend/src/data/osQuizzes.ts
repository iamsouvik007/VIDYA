export type QuizQuestionType = 'single-choice' | 'multiple-select' | 'true-false' | 'sequence';

export interface LessonQuizQuestion {
  id: string;
  type: QuizQuestionType;
  topicTag: string;
  prompt: string;
  options: string[];
  /**
   * - single-choice / true-false: array of length 1 with the correct option index
   * - multiple-select: sorted indices of all correct options
   * - sequence: array of indices into `options` representing the exact correct order
   */
  correctAnswer: number[];
  explanation: string;
}

export const OS_LESSON_QUIZZES: Record<string, LessonQuizQuestion[]> = {
  'os-101': [
    {
      id: 'os101-q1',
      type: 'single-choice',
      topicTag: 'CPU Scheduling & Time Sharing',
      prompt: 'How does a single-core processor create the experience of running multiple applications concurrently?',
      options: [
        'It executes every thread simultaneously on one core',
        'It rapidly switches between runnable threads using CPU time sharing',
        'It merges all open programs into one thread',
        'It grants applications direct hardware control',
      ],
      correctAnswer: [1],
      explanation:
        'A single-core CPU runs one thread at a given instant, switching rapidly among runnable threads via CPU scheduling (time sharing).',
    },
    {
      id: 'os101-q2',
      type: 'multiple-select',
      topicTag: 'Managed Hardware Resources',
      prompt: 'Select all resources that the operating system coordinates as a central resource manager:',
      options: [
        'CPU execution time',
        'Physical RAM & virtual address mappings',
        'Persistent files and directories',
        'I/O and network device access',
      ],
      correctAnswer: [0, 1, 2, 3],
      explanation:
        'As a resource manager, the OS coordinates CPU time, RAM/memory, persistent file systems, I/O hardware, and network interfaces.',
    },
    {
      id: 'os101-q3',
      type: 'true-false',
      topicTag: 'Concurrency vs Parallelism',
      prompt: 'True or False: Concurrency and parallel execution mean identical hardware behavior on a single-core CPU.',
      options: ['True', 'False'],
      correctAnswer: [1],
      explanation:
        'Concurrency means multiple tasks make progress over an interval (possible on a single core via switching); parallelism means tasks run at the exact same instant across multiple cores.',
    },
    {
      id: 'os101-q4',
      type: 'single-choice',
      topicTag: 'Virtual Memory Isolation',
      prompt: 'Why can two processes both reference virtual address range 0–1000 without overwriting each other?',
      options: [
        'Virtual memory translates each process virtual address to isolated physical RAM locations',
        'Every process waits until previous processes terminate before allocating RAM',
        'Compilers hardcode unique physical addresses per user',
        'CPU caches bypass RAM completely',
      ],
      correctAnswer: [0],
      explanation:
        'Virtual memory gives each process its own virtual address space, mapped by the OS and hardware MMU to separate physical locations.',
    },
  ],

  'os-102': [
    {
      id: 'os102-q1',
      type: 'multiple-select',
      topicTag: 'Three Major OS Roles',
      prompt: 'Which three central jobs define why applications need an operating system?',
      options: [
        'Resource management (coordinator)',
        'Hardware abstraction layer',
        'Protection & isolation guard',
        'Application source code compilation',
      ],
      correctAnswer: [0, 1, 2],
      explanation:
        'The OS solves low-level, shared, and unsafe hardware access through three core roles: Manage, Abstract, and Protect.',
    },
    {
      id: 'os102-q2',
      type: 'sequence',
      topicTag: 'Simplified Boot Sequence',
      prompt: 'Arrange the simplified system startup flow in exact execution order:',
      options: [
        'Operating system kernel',
        'Bootloader',
        'System services and user environment',
        'Hardware power-on & firmware',
      ],
      correctAnswer: [3, 1, 0, 2],
      explanation:
        'Startup proceeds cleanly: Firmware -> Bootloader -> Operating system kernel -> System services and user environment.',
    },
    {
      id: 'os102-q3',
      type: 'true-false',
      topicTag: 'Kernel vs Operating System',
      prompt: 'True or False: The terms "kernel" and "complete operating system" refer to the exact same piece of software.',
      options: ['True', 'False'],
      correctAnswer: [1],
      explanation:
        'The kernel is the core privileged component, whereas a complete OS environment also includes shells, system utilities, libraries, background services, and UI/package tools.',
    },
    {
      id: 'os102-q4',
      type: 'single-choice',
      topicTag: 'Bare-Metal Software',
      prompt: 'What characterizes bare-metal software in embedded controllers or bootloaders?',
      options: [
        'It runs directly on hardware without relying on a general-purpose operating system',
        'It requires virtual machines to abstract all hardware instructions',
        'It executes exclusively inside a user shell',
        'It cannot interact with device registers',
      ],
      correctAnswer: [0],
      explanation:
        'Bare-metal software runs directly on hardware without a general-purpose OS and must coordinate any needed hardware access itself.',
    },
  ],

  'os-103': [
    {
      id: 'os103-q1',
      type: 'single-choice',
      topicTag: 'Program vs Process',
      prompt: 'What is the fundamental distinction between a program and a process when you launch an app?',
      options: [
        'A program is active in CPU cache; a process lives solely on disk',
        'A program is passive stored instructions; a process is an active OS-managed running instance',
        'Each program can only start one process at a time',
        'Processes contain code only, whereas programs hold PIDs',
      ],
      correctAnswer: [1],
      explanation:
        'A program is passive stored code; opening an app creates an active process instance with its own PID, virtual address space, and execution context.',
    },
    {
      id: 'os103-q2',
      type: 'true-false',
      topicTag: 'Demand Paging',
      prompt: 'True or False: When launching a program, the OS must copy 100% of its executable file into physical RAM before starting execution.',
      options: ['True', 'False'],
      correctAnswer: [1],
      explanation:
        'Demand paging maps the virtual address space and loads pages into physical RAM incrementally only as they are needed during execution.',
    },
    {
      id: 'os103-q3',
      type: 'sequence',
      topicTag: 'App Launch Pipeline',
      prompt: 'Order the conceptual stages of launching an application from request to CPU execution:',
      options: [
        'OS creates process & assigns PID',
        'User / shell requests application launch',
        'Scheduler selects runnable thread for CPU',
        'Memory address space & initial resources prepared',
      ],
      correctAnswer: [1, 0, 3, 2],
      explanation:
        'The launch pipeline flows: Request -> Process creation -> Virtual memory & resource setup -> Thread becomes runnable -> Scheduler dispatches CPU.',
    },
    {
      id: 'os103-q4',
      type: 'single-choice',
      topicTag: 'Post-Launch OS Interaction',
      prompt: 'If a process exists and its window is open, why might none of its threads be executing on the CPU right now?',
      options: [
        'The process has lost its virtual address space',
        'Its threads may be ready in a queue or waiting for user/network/disk I/O events',
        'Programs convert back into passive files between keystrokes',
        'Only kernel mode supports runnable threads',
      ],
      correctAnswer: [1],
      explanation:
        'An open process can have threads in Ready (waiting for CPU turn) or Waiting/Blocked (waiting for input/I/O) states.',
    },
  ],

  'os-104': [
    {
      id: 'os104-q1',
      type: 'single-choice',
      topicTag: 'CPU Core Execution Limit',
      prompt: 'On an 8-core processor, how many threads can execute at the exact same physical instant?',
      options: ['Only 8 total open applications', 'At most 1 thread across the chip', 'Up to 8 threads (one per available core)', 'Unlimited threads simultaneously'],
      correctAnswer: [2],
      explanation:
        'Each core executes one thread stream at an exact instant, though time sharing allows many more open processes to stay runnable.',
    },
    {
      id: 'os104-q2',
      type: 'single-choice',
      topicTag: 'Running vs Runnable',
      prompt: 'How does a Running thread differ from a Runnable (Ready) thread?',
      options: [
        'Running is executing instructions on a CPU core; Runnable is ready to execute and awaiting a core turn',
        'Runnable threads are waiting on disk I/O; Running threads are sleeping',
        'Runnable threads require root permissions',
        'There is no distinction between Running and Waiting',
      ],
      correctAnswer: [0],
      explanation:
        'A Running thread actively executes on CPU hardware, whereas a Runnable thread has all needed events ready and waits in the ready queue for scheduler assignment.',
    },
    {
      id: 'os104-q3',
      type: 'multiple-select',
      topicTag: 'System Bottlenecks',
      prompt: 'Select all factors (beyond CPU cycles) that can slow down a machine running many applications:',
      options: ['RAM exhaustion / memory pressure', 'Disk I/O latency', 'Lock contention between threads', 'Network delays'],
      correctAnswer: [0, 1, 2, 3],
      explanation:
        'Multitasking bottlenecks often stem from memory pressure/paging, storage latency, lock contention, or network waits—even when CPU isn’t 100%.',
    },
    {
      id: 'os104-q4',
      type: 'single-choice',
      topicTag: 'Observability Tools',
      prompt: 'Which Linux command displays PIDs, process state codes, and command names cleanly in a snapshot?',
      options: ['ps -e -o pid,stat,comm', 'mkfs.ext4', 'chmod 755', 'ping localhost'],
      correctAnswer: [0],
      explanation:
        'The lesson highlights tools like top, htop, vmstat, pidstat, and ps -e -o pid,stat,comm to inspect active process states.',
    },
  ],

  'os-105': [
    {
      id: 'os105-q1',
      type: 'single-choice',
      topicTag: 'Dual-Mode Execution',
      prompt: 'How does a normal user-mode application perform privileged hardware or file operations safely?',
      options: [
        'It writes directly to kernel page tables',
        'It enters the kernel via a controlled system call so the kernel validates permissions first',
        'It switches its own CPU privilege flag directly in JavaScript',
        'It bypasses device drivers altogether',
      ],
      correctAnswer: [1],
      explanation:
        'User-mode applications have restricted privileges and must invoke a system call—the controlled gate into kernel mode—where permissions are verified.',
    },
    {
      id: 'os105-q2',
      type: 'true-false',
      topicTag: 'Thread Isolation',
      prompt: 'True or False: Threads inside the same process have isolated virtual address spaces that keep them strictly separated from each other.',
      options: ['True', 'False'],
      correctAnswer: [1],
      explanation:
        'Separate processes have isolated virtual address spaces, whereas threads inside the same process normally share that single process address space.',
    },
    {
      id: 'os105-q3',
      type: 'multiple-select',
      topicTag: 'OS Protection Targets',
      prompt: 'Select the three core protection targets enforced by an operating system:',
      options: [
        'Isolating applications from damaging each other',
        'Protecting user files across separate accounts',
        'Shielding kernel state and hardware from user apps',
        'Preventing network packets from compressing',
      ],
      correctAnswer: [0, 1, 2],
      explanation:
        'OS protection layers defend applications, user identities/files, and the operating system kernel itself.',
    },
    {
      id: 'os105-q4',
      type: 'single-choice',
      topicTag: 'Protection Failures',
      prompt: 'What happens if an unprivileged user process attempts to access unmapped or forbidden memory?',
      options: [
        'The hardware MMU raises a fault/exception handled safely by the OS instead of leaking other processes memory',
        'The OS automatically grants temporary kernel access',
        'The data silently wraps around to another application',
        'The CPU reboots without error reporting',
      ],
      correctAnswer: [0],
      explanation:
        'Hardware memory protection + OS page tables detect unauthorized memory accesses and trigger a fault, allowing the kernel to isolate or terminate the faulting process.',
    },
  ],

  'process-basics': [
    {
      id: 'pb-q1',
      type: 'multiple-select',
      topicTag: 'Process Address Space Regions',
      prompt: 'Which memory regions make up a process virtual address space?',
      options: [
        'Code / Text (executable instructions)',
        'Data (global and static variables)',
        'Heap (dynamic runtime allocations)',
        'Stack (function calls, locals, return addresses)',
      ],
      correctAnswer: [0, 1, 2, 3],
      explanation:
        'A typical process address space contains Text/Code, Data, Heap (dynamic allocations), and Stack (call frames and local variables).',
    },
    {
      id: 'pb-q2',
      type: 'single-choice',
      topicTag: 'Process Identity',
      prompt: 'If two separate terminal windows launch from the same shell executable, what is true about them?',
      options: [
        'They share one single PID',
        'Each instance receives its own PID, state, address space, and resources',
        'The second window pauses until the first exits',
        'They cannot maintain separate open files',
      ],
      correctAnswer: [1],
      explanation:
        'One program file on disk (the "recipe") can produce multiple independent process instances, each with its own PID, state, and resources.',
    },
    {
      id: 'pb-q3',
      type: 'single-choice',
      topicTag: 'Execution State Registers',
      prompt: 'Which register specifically identifies the next machine instruction a thread will execute when resumed?',
      options: ['File Descriptor (FD)', 'Program Counter (PC)', 'PPID', 'Inode Table'],
      correctAnswer: [1],
      explanation:
        'The Program Counter (PC) tracks the next instruction, while the Stack Pointer (SP) and CPU registers capture live execution state.',
    },
    {
      id: 'pb-q4',
      type: 'true-false',
      topicTag: 'Mental Model',
      prompt: 'True or False: PID identifies a running process instance, while PPID identifies the parent process that created it.',
      options: ['True', 'False'],
      correctAnswer: [0],
      explanation:
        'PID (Process ID) identifies the process itself, and PPID (Parent Process ID) links it back to its creator in the process tree.',
    },
  ],

  'program-vs-process-vs-thread': [
    {
      id: 'ppvt-q1',
      type: 'multiple-select',
      topicTag: 'Shared Thread Resources',
      prompt: 'Select all resources that threads within the same process share:',
      options: [
        'Executable code / text segment',
        'Heap & global/static data',
        'Open file descriptors & sockets',
        'Private call stack & Program Counter',
      ],
      correctAnswer: [0, 1, 2],
      explanation:
        'Threads share the process address space (code, data, heap) and open FDs, while keeping their own Stack, Program Counter, and CPU registers.',
    },
    {
      id: 'ppvt-q2',
      type: 'single-choice',
      topicTag: 'Private Per-Thread State',
      prompt: 'Why must every thread have its own stack and Program Counter even when running inside the same process?',
      options: [
        'Because threads execute independent call sequences and resume at different instructions',
        'Because threads cannot access the process heap',
        'To force every thread into separate virtual memory isolation',
        'To prevent IPC between processes',
      ],
      correctAnswer: [0],
      explanation:
        'Each thread represents an independent execution path with its own active function calls (Stack) and current instruction pointer (PC).',
    },
    {
      id: 'ppvt-q3',
      type: 'single-choice',
      topicTag: 'Inter-Process Communication (IPC)',
      prompt: 'Why do separate processes require IPC mechanisms (pipes, sockets, shared memory) to collaborate?',
      options: [
        'Separate processes run in isolated virtual address spaces by default',
        'Processes do not support CPU scheduling',
        'Threads automatically lock all global variables across processes',
        'Separate processes have no file descriptors',
      ],
      correctAnswer: [0],
      explanation:
        'Because each process is isolated inside its own virtual address space, exchanging data safely requires explicit OS-managed IPC channels.',
    },
    {
      id: 'ppvt-q4',
      type: 'true-false',
      topicTag: 'Fault Isolation Trade-Off',
      prompt: 'True or False: A bug corrupting memory inside one thread can potentially corrupt data used by sibling threads in the same process.',
      options: ['True', 'False'],
      correctAnswer: [0],
      explanation:
        'Because threads share memory inside one process, a faulty write in one thread can affect sibling threads—which is why browsers often isolate tabs across processes.',
    },
  ],

  'process-states-and-process-control-block': [
    {
      id: 'pspcb-q1',
      type: 'single-choice',
      topicTag: 'Ready vs Waiting State',
      prompt: 'What is the key operational difference between the Ready state and the Waiting (Blocked) state?',
      options: [
        'Ready needs only CPU time to run; Waiting must first wait for an external event such as I/O or a lock',
        'Waiting processes hold CPU cores while Ready processes are stored on disk',
        'Ready processes are terminated zombies',
        'Waiting processes execute kernel interrupts only',
      ],
      correctAnswer: [0],
      explanation:
        'A Ready process can run immediately as soon as the scheduler assigns a core; a Waiting/Blocked process cannot use the CPU until its event completes.',
    },
    {
      id: 'pspcb-q2',
      type: 'single-choice',
      topicTag: 'Linux Task States',
      prompt: 'In Linux tools like ps or top, what does state code "D" represent?',
      options: [
        'Uninterruptible sleep (commonly disk/kernel I/O that cannot be immediately interrupted by signals)',
        'Terminated defunct zombie process',
        'Running or runnable on ready queue',
        'Stopped by debugger Ctrl+Z',
      ],
      correctAnswer: [0],
      explanation:
        'In Linux: R = running/runnable, S = interruptible sleep, D = uninterruptible sleep, T = stopped/traced, and Z = zombie.',
    },
    {
      id: 'pspcb-q3',
      type: 'sequence',
      topicTag: 'Standard Lifecycle Flow',
      prompt: 'Order a typical single-burst process progression through standard states when it waits on disk I/O mid-run:',
      options: ['Running', 'Ready', 'Waiting / Blocked', 'New'],
      correctAnswer: [3, 1, 0, 2],
      explanation:
        'A process enters New -> Ready queue -> Dispatched to Running -> Moves to Waiting/Blocked upon requesting blocking I/O.',
    },
    {
      id: 'pspcb-q4',
      type: 'true-false',
      topicTag: 'State vs PCB Distinction',
      prompt: 'True or False: Process state tells what is happening now, whereas the Process Control Block (PCB) stores all management metadata the OS needs.',
      options: ['True', 'False'],
      correctAnswer: [0],
      explanation:
        'Exactly: State captures current execution condition, while the PCB holds PID, PPID, registers, PC, memory mappings, scheduling data, and open resources.',
    },
  ],

  'process-creation-and-termination': [
    {
      id: 'pct-q1',
      type: 'single-choice',
      topicTag: 'fork() Return Values',
      prompt: 'After a successful UNIX fork() system call, what does fork() return to the parent and child?',
      options: [
        'Parent receives 0; Child receives Parent PID',
        'Parent receives the new Child PID; Child receives 0',
        'Both processes receive -1',
        'Both processes receive the new Child PID',
      ],
      correctAnswer: [1],
      explanation:
        'fork() returns twice: the parent receives the positive PID of the child, while the child receives 0 to distinguish its code branch.',
    },
    {
      id: 'pct-q2',
      type: 'single-choice',
      topicTag: 'exec() Semantics',
      prompt: 'What does calling exec() inside a process actually perform?',
      options: [
        'It replaces the calling process memory image with a new program, normally keeping the same PID',
        'It duplicates the parent process and creates a second PID',
        'It suspends execution until a child exits',
        'It moves the child into a zombie state',
      ],
      correctAnswer: [0],
      explanation:
        'exec() overwrites the current process image with a different executable without creating a new PID; shells combine fork() + exec() for external commands.',
    },
    {
      id: 'pct-q3',
      type: 'single-choice',
      topicTag: 'Zombie vs Orphan Process',
      prompt: 'How do a zombie process and an orphan process differ?',
      options: [
        'A zombie has finished running but awaits parent wait() reaping; an orphan is still running after its parent exited',
        'An orphan occupies infinite RAM while a zombie executes on two cores',
        'SIGKILL creates orphans and wait() creates zombies',
        'They are two names for identical idle kernel threads',
      ],
      correctAnswer: [0],
      explanation:
        'A zombie (Z) has terminated yet retains an entry until wait()/waitpid() collects its exit status; an orphan continues running and is adopted by an ancestor like init/systemd.',
    },
    {
      id: 'pct-q4',
      type: 'true-false',
      topicTag: 'Copy-on-Write (CoW)',
      prompt: 'True or False: Copy-on-Write after fork() delays duplicating physical memory pages until either parent or child writes to a shared page.',
      options: ['True', 'False'],
      correctAnswer: [0],
      explanation:
        'CoW shares read-only physical pages across parent and child immediately after fork(), copying a private writable frame only if modification occurs.',
    },
  ],

  'scheduling-queues-and-schedulers': [
    {
      id: 'sqs-q1',
      type: 'single-choice',
      topicTag: 'Short-Term Scheduler',
      prompt: 'Which scheduler operates most frequently to pick a ready task from the ready queue for CPU execution?',
      options: [
        'Long-term scheduler',
        'Short-term (CPU) scheduler',
        'Medium-term scheduler',
        'Disk sector queue controller',
      ],
      correctAnswer: [1],
      explanation:
        'Short-term scheduling (CPU scheduling) runs very frequently whenever a core becomes free or a quantum/preemption happens.',
    },
    {
      id: 'sqs-q2',
      type: 'multiple-select',
      topicTag: 'Scheduler Comparison',
      prompt: 'Match each classic scheduler concept accurately (select all true statements):',
      options: [
        'Long-term scheduler controls admission / degree of multiprogramming',
        'Short-term scheduler decides which ready task gets CPU next',
        'Medium-term scheduler suspends/swaps processes and resumes them later',
        'Wait queues track processes ready to immediately execute on CPU',
      ],
      correctAnswer: [0, 1, 2],
      explanation:
        'Remember the three roles cleanly: Enter (Long-term), Execute (Short-term), Suspend/Resume (Medium-term). Tasks ready for CPU sit in the Ready Queue, not Wait Queue.',
    },
    {
      id: 'sqs-q3',
      type: 'true-false',
      topicTag: 'Scheduling Queues Purpose',
      prompt: 'True or False: A process waiting on disk I/O remains in the CPU Ready Queue until its turn arrives.',
      options: ['True', 'False'],
      correctAnswer: [1],
      explanation:
        'A process waiting for I/O or an event moves into a Waiting/Device Queue so the CPU scheduler only inspects genuinely runnable tasks in the Ready Queue.',
    },
    {
      id: 'sqs-q4',
      type: 'sequence',
      topicTag: 'Typical Process Flow',
      prompt: 'Arrange how an admitted job flows through scheduling states when it performs I/O before completing:',
      options: ['Waiting Queue (I/O)', 'Ready Queue', 'Running on CPU', 'Terminated'],
      correctAnswer: [1, 2, 0, 3],
      explanation:
        'Ready Queue -> Dispatched to Running -> Blocking event sends it to Waiting Queue -> Returns Ready/Running and finally Terminated.',
    },
  ],

  'context-switching-in-os': [
    {
      id: 'cs-q1',
      type: 'sequence',
      topicTag: 'Context Switch Lifecycle',
      prompt: 'Put the conceptual steps of a CPU context switch between Task A and Task B in correct order:',
      options: [
        'Restore Task B registers & PC from its PCB',
        'Save Task A CPU registers, stack pointer, and PC into PCB A',
        'Select next runnable task (Task B) via scheduler',
        'Pause Task A execution stream',
      ],
      correctAnswer: [3, 1, 2, 0],
      explanation:
        'During a context switch: Pause current task -> Save execution context into PCB -> Select next task -> Restore next PCB context -> Resume.',
    },
    {
      id: 'cs-q2',
      type: 'single-choice',
      topicTag: 'Context Switch vs Mode Switch',
      prompt: 'How is a Mode Switch different from a full Context Switch?',
      options: [
        'A mode switch changes CPU privilege level (e.g. syscall) without necessarily switching to a different task',
        'A mode switch flushes every disk file while context switches never enter kernel mode',
        'Context switches only happen on single-core CPUs',
        'They are completely identical hardware interrupts',
      ],
      correctAnswer: [0],
      explanation:
        'Entering kernel mode for a system call and returning to the same task is a mode switch; saving Task A and dispatching Task B is a context switch.',
    },
    {
      id: 'cs-q3',
      type: 'single-choice',
      topicTag: 'Microarchitectural Overhead',
      prompt: 'Beyond saving/restoring registers, why can frequent context switches degrade performance?',
      options: [
        'Cache misses, TLB translation invalidations/misses, and branch predictor disruption',
        'Compiler source files must be recompiled on every switch',
        'Virtual memory addresses reset to physical 0',
        'Hard drives spin down on every interrupt',
      ],
      correctAnswer: [0],
      explanation:
        'Switching between address spaces can cause cold CPU caches, TLB misses (unless tagged via ASID/PCID), and pipeline/branch-prediction flushes.',
    },
    {
      id: 'cs-q4',
      type: 'true-false',
      topicTag: 'Voluntary vs Involuntary Switch',
      prompt: 'True or False: Preemption caused by an expired Round Robin time slice is an involuntary context switch.',
      options: ['True', 'False'],
      correctAnswer: [0],
      explanation:
        'Voluntary switches happen when a task blocks or yields itself; involuntary switches occur when the scheduler preempts a task (time slice end or higher-priority wakeup).',
    },
  ],

  'cpu-scheduling-basics': [
    {
      id: 'csb-q1',
      type: 'single-choice',
      topicTag: 'Metric Formulas',
      prompt: 'Given Arrival Time (AT), Completion Time (CT), and Burst Time (BT), how are Turnaround Time (TAT) and Waiting Time (WT) defined?',
      options: [
        'TAT = CT - AT and WT = TAT - BT',
        'TAT = CT + AT and WT = First Start + BT',
        'TAT = BT - CT and WT = CT - First Start',
        'TAT = WT - AT and WT = AT - CT',
      ],
      correctAnswer: [0],
      explanation:
        'Turnaround Time measures total system stay (CT - AT), and Waiting Time removes active CPU burst execution (TAT - BT).',
    },
    {
      id: 'csb-q2',
      type: 'single-choice',
      topicTag: 'Waiting Time vs Response Time',
      prompt: 'When can a process have Waiting Time strictly greater than Response Time?',
      options: [
        'Under preemptive scheduling when it runs first, gets preempted, and waits again in the ready queue before finishing',
        'Only when Arrival Time exceeds Completion Time',
        'Only in non-preemptive FCFS with single CPU burst',
        'Never — WT and RT are always equal formulas',
      ],
      correctAnswer: [0],
      explanation:
        'Response Time stops counting when a process FIRST gets CPU access; Waiting Time continues accumulating across later ready-queue waits after preemption.',
    },
    {
      id: 'csb-q3',
      type: 'single-choice',
      topicTag: 'Worked Numerical Example',
      prompt: 'If Process P1 arrives at t=2, runs t=5..7 and t=9..11 (completing at 11 with total BT=4), what is P1 Response Time and Waiting Time?',
      options: [
        'RT = 3 and WT = 5',
        'RT = 5 and WT = 3',
        'RT = 9 and WT = 4',
        'RT = 0 and WT = 2',
      ],
      correctAnswer: [0],
      explanation:
        'First CPU start is t=5, so RT = 5 - 2 = 3. Total TAT = 11 - 2 = 9, and WT = 9 - 4 = 5 (waited 2..5 plus 7..9).',
    },
    {
      id: 'csb-q4',
      type: 'true-false',
      topicTag: 'Preemptive vs Non-Preemptive',
      prompt: 'True or False: Preemptive schedulers can interrupt a currently running process on CPU when a scheduling policy demands it.',
      options: ['True', 'False'],
      correctAnswer: [0],
      explanation:
        'Non-preemptive schedulers keep a process until completion/blocking, while preemptive schedulers may interrupt a running process mid-burst.',
    },
  ],

  'fcfs-scheduling': [
    {
      id: 'fcfs-q1',
      type: 'single-choice',
      topicTag: 'Convoy Effect',
      prompt: 'What is the main performance weakness illustrated by the "Convoy Effect" in FCFS scheduling?',
      options: [
        'Many short processes get delayed waiting behind one long CPU-bound job at the front of the FIFO queue',
        'Short processes repeatedly starve long jobs indefinitely',
        'Overhead from frequent quantum preemption slows down throughput',
        'Processes jump ahead of earlier arrivals unpredictably',
      ],
      correctAnswer: [0],
      explanation:
        'Because FCFS is non-preemptive FIFO, a long job reaching the head of the queue blocks shorter interactive jobs behind it.',
    },
    {
      id: 'fcfs-q2',
      type: 'single-choice',
      topicTag: 'Worked Example P2 Calculation',
      prompt: 'In the FCFS worked example (P1 AT=0 BT=8 runs 0–8; P2 AT=1 BT=4 runs 8–12), what are TAT and WT for P2?',
      options: ['TAT = 11 and WT = 7', 'TAT = 12 and WT = 8', 'TAT = 4 and WT = 0', 'TAT = 7 and WT = 11'],
      correctAnswer: [0],
      explanation:
        'P2 arrives at 1 and completes at 12: TAT = 12 - 1 = 11; WT = 11 - 4 = 7.',
    },
    {
      id: 'fcfs-q3',
      type: 'true-false',
      topicTag: 'FCFS Fairness Nuance',
      prompt: 'True or False: Saying FCFS is "fair by arrival order" automatically guarantees optimal response time for interactive users.',
      options: ['True', 'False'],
      correctAnswer: [1],
      explanation:
        'Arrival-order fairness ignores burst lengths; small interactive requests stuck behind a large batch job suffer high waiting and response times.',
    },
    {
      id: 'fcfs-q4',
      type: 'single-choice',
      topicTag: 'Gantt Chart Averages',
      prompt: 'For the worked example P1(0,8), P2(1,4), P3(2,9), P4(3,5), P5(7,2) under FCFS, what is the average Waiting Time?',
      options: ['10.8 time units', '7.6 time units', '6.4 time units', '16.4 time units'],
      correctAnswer: [0],
      explanation:
        'Waiting times are P1:0, P2:7, P3:10, P4:18, P5:19 -> (0+7+10+18+19)/5 = 54/5 = 10.8. (16.4 is the average TAT.)',
    },
  ],

  'sjf-scheduling': [
    {
      id: 'sjf-q1',
      type: 'single-choice',
      topicTag: 'Worked SJF Order',
      prompt: 'In the non-preemptive SJF worked example [P1(0,8), P2(1,4), P3(2,9), P4(3,5), P5(7,2)], why does P5 run right after P1 finishes at t=8?',
      options: [
        'At t=8 all five have arrived, and P5 has the smallest burst time (BT = 2)',
        'P5 arrived earliest among remaining jobs',
        'SJF preempted P1 at t=7 when P5 arrived',
        'P5 has the lowest priority number',
      ],
      correctAnswer: [0],
      explanation:
        'Non-preemptive SJF lets P1 finish at t=8, then checks all arrived candidates (P2:4, P3:9, P4:5, P5:2) and selects P5 with the smallest burst.',
    },
    {
      id: 'sjf-q2',
      type: 'multiple-select',
      topicTag: 'SJF Trade-Offs & Limitations',
      prompt: 'Select the genuine practical limitations of Shortest Job First (SJF):',
      options: [
        'Requires knowing or estimating upcoming CPU burst times',
        'Can starve long jobs if short jobs continually arrive',
        'Non-preemptive SJF does not interrupt a running job if a shorter one arrives',
        'Causes higher average waiting time than FCFS on mixed bursts',
      ],
      correctAnswer: [0, 1, 2],
      explanation:
        'SJF improves average wait over FCFS in ideal models, but needs burst predictions, risks starving long jobs, and is non-preemptive.',
    },
    {
      id: 'sjf-q3',
      type: 'single-choice',
      topicTag: 'SJF Worked Averages',
      prompt: 'In the lesson worked example, SJF lowers average Waiting Time compared to FCFS (10.8) down to:',
      options: ['7.6 time units', '13.2 time units', '16.4 time units', '3.8 time units'],
      correctAnswer: [0],
      explanation:
        'Schedule P1 -> P5 -> P2 -> P4 -> P3 yields WT values (0, 9, 17, 11, 1) -> sum 38 / 5 = 7.6 average WT (13.2 is average TAT).',
    },
    {
      id: 'sjf-q4',
      type: 'true-false',
      topicTag: 'Preemption Check',
      prompt: 'True or False: In non-preemptive SJF, if P2 (BT=4) arrives at t=1 while P1 (remaining=7) is running, P2 immediately takes over the CPU.',
      options: ['True', 'False'],
      correctAnswer: [1],
      explanation:
        'Only preemptive SRTF interrupts P1 at t=1; standard non-preemptive SJF allows P1 to complete its CPU burst first.',
    },
  ],

  'srtf-scheduling': [
    {
      id: 'srtf-q1',
      type: 'single-choice',
      topicTag: 'Preemption Rule',
      prompt: 'In SRTF, what metric is compared when a new process arrives in the ready queue?',
      options: [
        'Total original burst time only',
        'Each process remaining CPU time',
        'Arrival time modulo time quantum',
        'Waiting time ratio',
      ],
      correctAnswer: [1],
      explanation:
        'SRTF (preemptive SJF) always evaluates remaining CPU time; if the new job has strictly less remaining time, it preempts the running job.',
    },
    {
      id: 'srtf-q2',
      type: 'single-choice',
      topicTag: 'WT vs RT Divergence in SRTF',
      prompt: 'In the SRTF worked example, P1 starts at t=0, gets preempted at t=1, resumes t=12, and ends t=19. What are P1 Response Time and Waiting Time?',
      options: ['RT = 0 and WT = 11', 'RT = 11 and WT = 0', 'RT = 1 and WT = 12', 'RT = 19 and WT = 11'],
      correctAnswer: [0],
      explanation:
        'P1 receives its first CPU slice immediately at t=0 (RT = 0), yet spends 11 units waiting between t=1 and t=12 (WT = 11).',
    },
    {
      id: 'srtf-q3',
      type: 'single-choice',
      topicTag: 'Worked SRTF Timeline',
      prompt: 'In the lesson SRTF trace (P1:0,8 | P2:1,4 | P3:2,9 | P4:3,5 | P5:7,2), which interval runs immediately after P5 finishes at t=9?',
      options: ['P4 runs 9–12', 'P1 runs 9–12', 'P3 runs 9–12', 'P2 runs 9–12'],
      correctAnswer: [0],
      explanation:
        'At t=9, remaining times are P1:7, P3:9, and P4:3 (after P4 ran 5–7). P4 has the smallest remaining time (3) and runs 9–12.',
    },
    {
      id: 'srtf-q4',
      type: 'true-false',
      topicTag: 'Overhead Trade-Off',
      prompt: 'True or False: SRTF eliminates context switching overhead compared to FCFS.',
      options: ['True', 'False'],
      correctAnswer: [1],
      explanation:
        'Because SRTF preempts running jobs when shorter work arrives, it introduces additional context switching overhead compared to non-preemptive FCFS or SJF.',
    },
  ],

  'hrrn-scheduling': [
    {
      id: 'hrrn-q1',
      type: 'single-choice',
      topicTag: 'Response Ratio Formula',
      prompt: 'Which formula computes Response Ratio in HRRN scheduling?',
      options: [
        '(Waiting Time + Burst Time) / Burst Time',
        'Burst Time / (Waiting Time + 1)',
        '(Completion Time - Arrival Time) / Quantum',
        'Priority * Waiting Time',
      ],
      correctAnswer: [0],
      explanation:
        'Response Ratio = (Waiting Time + Burst Time) / Burst Time = 1 + (Waiting Time / Burst Time).',
    },
    {
      id: 'hrrn-q2',
      type: 'single-choice',
      topicTag: 'Numeric Calculation Practice',
      prompt: 'At t=12 in the HRRN worked example, P4 has waited 9 units (BT=5) while P5 has waited 5 units (BT=2). Which ratio is higher?',
      options: [
        'P5 wins with ratio (5 + 2)/2 = 3.50 over P4 (9 + 5)/5 = 2.80',
        'P4 wins with ratio 2.80 over P5 1.50',
        'Both tie at 2.50',
        'HRRN is preemptive so neither runs',
      ],
      correctAnswer: [0],
      explanation:
        'RR(P5) = (5+2)/2 = 3.50 > RR(P4) = (9+5)/5 = 2.80, so HRRN dispatches P5 from 12 to 14.',
    },
    {
      id: 'hrrn-q3',
      type: 'true-false',
      topicTag: 'Aging Property',
      prompt: 'True or False: Because waiting time sits in the numerator of HRRN, a long-waiting process automatically gains a higher selection ratio over time.',
      options: ['True', 'False'],
      correctAnswer: [0],
      explanation:
        'Increasing Waiting Time drives Response Ratio upward, producing built-in aging that prevents indefinite starvation of long jobs.',
    },
    {
      id: 'hrrn-q4',
      type: 'single-choice',
      topicTag: 'Preemptive Nature',
      prompt: 'In the standard textbook HRRN policy taught in this module, when are response ratios recalculated?',
      options: [
        'Whenever the CPU becomes free after a process finishes or blocks (non-preemptive)',
        'Every single CPU clock cycle',
        'Only when the ready queue is empty',
        'Only after every context switch into user mode',
      ],
      correctAnswer: [0],
      explanation:
        'Standard HRRN is non-preemptive; it computes response ratios among ready tasks each time the CPU needs a new process.',
    },
  ],

  'round-robin-scheduling': [
    {
      id: 'rr-q1',
      type: 'single-choice',
      topicTag: 'Time Quantum Trade-Off',
      prompt: 'What happens in Round Robin if the time quantum is chosen to be extremely small?',
      options: [
        'Frequent context switching adds high CPU overhead despite frequent response opportunities',
        'Behavior collapses directly into non-preemptive FCFS',
        'All jobs finish inside one quantum',
        'Response time increases arbitrarily without switches',
      ],
      correctAnswer: [0],
      explanation:
        'Very small quanta cause many timer interrupts and context switches; very large quanta degenerate toward FCFS.',
    },
    {
      id: 'rr-q2',
      type: 'single-choice',
      topicTag: 'Queue Placement on Preemption',
      prompt: 'If a running process does not finish within one time quantum under Round Robin, what does the scheduler do?',
      options: [
        'Preempts it and places it at the tail of the ready queue',
        'Deletes the process to free CPU capacity',
        'Runs it for a second quantum immediately before switching',
        'Moves it into the Waiting queue permanently',
      ],
      correctAnswer: [0],
      explanation:
        'When a slice expires on an unfinished task, Round Robin moves it to the back (tail) of the circular FIFO ready queue.',
    },
    {
      id: 'rr-q3',
      type: 'single-choice',
      topicTag: 'Worked Example Metrics (Q = 4)',
      prompt: 'In the worked Round Robin example (q=4, P1:0,10 | P2:1,5 | P3:2,8 | P4:3,4), what is P1 Response Time and Total Waiting Time?',
      options: [
        'RT = 0 and WT = 17',
        'RT = 17 and WT = 0',
        'RT = 3 and WT = 15',
        'RT = 4 and WT = 27',
      ],
      correctAnswer: [0],
      explanation:
        'P1 starts immediately at t=0 (RT=0), completes at t=27 (TAT=27), and with BT=10 accumulates WT = 27 - 10 = 17 across repeated rotations.',
    },
    {
      id: 'rr-q4',
      type: 'true-false',
      topicTag: 'Required Mechanisms',
      prompt: 'True or False: Round Robin relies on preemption, timer interrupts, and context switching to distribute regular CPU turns.',
      options: ['True', 'False'],
      correctAnswer: [0],
      explanation:
        'Yes—without timer-driven preemption and context switching, a running CPU burst could not be paused cleanly at the end of a quantum.',
    },
  ],

  'priority-scheduling': [
    {
      id: 'prio-q1',
      type: 'single-choice',
      topicTag: 'Starvation & Aging',
      prompt: 'How does Aging solve the starvation problem in Priority Scheduling?',
      options: [
        'By gradually raising a ready process priority the longer it waits without CPU time',
        'By forcing every process to share an identical static priority forever',
        'By rejecting all high-priority arrivals',
        'By converting all priorities into FCFS arrival times',
      ],
      correctAnswer: [0],
      explanation:
        'Aging increments effective priority over waiting duration so low-priority tasks eventually overtake continuous high-priority arrivals.',
    },
    {
      id: 'prio-q2',
      type: 'single-choice',
      topicTag: 'Priority Inversion',
      prompt: 'What problem is described as Priority Inversion?',
      options: [
        'A high-priority task gets blocked waiting for a resource currently held by a lower-priority task',
        'Smaller numbers indicate higher priority instead of larger numbers',
        'Short jobs always finish slower than long jobs',
        'Ready queues sort processes in reverse alphabetic order',
      ],
      correctAnswer: [0],
      explanation:
        'Priority inversion arises when a low-priority holder delays a high-priority task that needs the same lock/resource.',
    },
    {
      id: 'prio-q3',
      type: 'true-false',
      topicTag: 'Priority vs Burst Length',
      prompt: 'True or False: "Highest priority" in Priority Scheduling always means the job with the shortest CPU burst.',
      options: ['True', 'False'],
      correctAnswer: [1],
      explanation:
        'Priority reflects importance, criticality, or policy rules—a long critical job can carry higher priority than a short background task.',
    },
    {
      id: 'prio-q4',
      type: 'single-choice',
      topicTag: 'Numerical Problem Hygiene',
      prompt: 'Why should you always clarify whether smaller or larger priority numbers mean higher priority before solving a table?',
      options: [
        'Because textbook and OS conventions differ—some treat 1 as highest while others treat higher integers as higher',
        'Because smaller numbers always mean higher burst time',
        'Because negative priority values disable interrupts',
        'Because priority scheduling only works with floating-point numbers',
      ],
      correctAnswer: [0],
      explanation:
        'Conventions vary across problems and operating systems, so explicitly noting which number is highest prevents flipped schedules.',
    },
  ],

  'mlq-scheduling': [
    {
      id: 'mlq-q1',
      type: 'single-choice',
      topicTag: 'Two-Level Decision Rule',
      prompt: 'How does Multilevel Queue (MLQ) Scheduling select the next task to execute?',
      options: [
        'First choose the highest-priority non-empty queue, then apply that queue own internal scheduling policy',
        'Merge all processes into one queue and sort purely by arrival time',
        'Automatically demote CPU-bound processes downward every 2ms',
        'Run Batch queues before System queues',
      ],
      correctAnswer: [0],
      explanation:
        'MLQ assigns each class (e.g. System, Interactive, Batch) to a fixed queue with its own intra-queue algorithm, selecting higher-priority queues first.',
    },
    {
      id: 'mlq-q2',
      type: 'multiple-select',
      topicTag: 'Major Weaknesses of Basic MLQ',
      prompt: 'Select the two main structural weaknesses of basic fixed-assignment MLQ:',
      options: [
        'Processes cannot move dynamically between queues when behavior changes',
        'Lower-priority queues can suffer starvation if higher-priority queues remain busy',
        'Each queue is banned from using Round Robin',
        'It requires future CPU burst oracles',
      ],
      correctAnswer: [0, 1],
      explanation:
        'Rigid static queue assignment and starvation of lower queues under strict priority are basic MLQ’s two primary limitations.',
    },
    {
      id: 'mlq-q3',
      type: 'true-false',
      topicTag: 'Different Per-Queue Policies',
      prompt: 'True or False: In MLQ, a System or Interactive queue can use Round Robin while a background Batch queue uses FCFS.',
      options: ['True', 'False'],
      correctAnswer: [0],
      explanation:
        'Yes—each queue can adopt an internal scheduling algorithm tailored to its workload class.',
    },
    {
      id: 'mlq-q4',
      type: 'single-choice',
      topicTag: 'MLQ Worked Priority',
      prompt: 'In the lesson MLQ example (Q0: System SRTF, Q1: Batch FCFS), if a Q0 job arrives while Q1 is running:',
      options: [
        'Q0 preempts Q1 because Q0 has higher inter-queue priority',
        'Q0 waits until the entire Q1 batch queue is empty',
        'The Q0 job drops down to Q1',
        'Both run interleaved with Q=1 regardless of class',
      ],
      correctAnswer: [0],
      explanation:
        'Under strict inter-queue priority in the lesson example, system work in Q0 preempts lower queues like Q1.',
    },
  ],

  'mlfq-scheduling': [
    {
      id: 'mlfq-q1',
      type: 'single-choice',
      topicTag: 'Core MLFQ Advantage',
      prompt: 'How does MLFQ approximate favoring short interactive jobs without knowing exact future burst times?',
      options: [
        'New jobs start in the highest-priority queue and move down only if they consume their full CPU time allotment',
        'It demands exact programmer burst estimates at submission',
        'It rejects all jobs whose memory exceeds 1MB',
        'It assigns every job permanently to Queue 2 (FCFS)',
      ],
      correctAnswer: [0],
      explanation:
        'MLFQ uses observed past execution as feedback: short bursts finish in top queues quickly, while sustained CPU bursts demote downward.',
    },
    {
      id: 'mlfq-q2',
      type: 'single-choice',
      topicTag: 'Periodic Priority Boost',
      prompt: 'What role does a periodic priority boost serve in an MLFQ design?',
      options: [
        'Moves long-waiting lower-queue processes back up to prevent starvation and adapt if a batch job turns interactive',
        'Terminates all processes in Q0 cleanly',
        'Converts MLFQ into static single-queue FCFS',
        'Deletes PCB register state during I/O',
      ],
      correctAnswer: [0],
      explanation:
        'Boosting prevents starvation of CPU-bound tasks stuck in low-priority queues when interactive work keeps arriving.',
    },
    {
      id: 'mlfq-q3',
      type: 'true-false',
      topicTag: 'Modern Linux Reality Check',
      prompt: 'True or False: Modern Linux normal task scheduling uses the exact classroom 3-queue FCFS/RR MLFQ textbook layout verbatim.',
      options: ['True', 'False'],
      correctAnswer: [1],
      explanation:
        'The lesson explicitly clarifies that MLFQ is an educational model of adaptive priority scheduling, whereas modern Linux normal scheduling uses different scheduler implementations.',
    },
    {
      id: 'mlfq-q4',
      type: 'single-choice',
      topicTag: 'MLQ vs MLFQ',
      prompt: 'What directly distinguishes MLFQ from basic Multilevel Queue (MLQ) scheduling?',
      options: [
        'Processes in MLFQ can dynamically move between queues based on observed runtime behavior',
        'MLFQ has only one queue',
        'MLFQ never uses time quanta',
        'MLQ lets jobs promote automatically while MLFQ is static',
      ],
      correctAnswer: [0],
      explanation:
        'MLQ keeps processes in fixed pre-assigned queues, whereas MLFQ provides dynamic feedback between queues.',
    },
  ],
};
