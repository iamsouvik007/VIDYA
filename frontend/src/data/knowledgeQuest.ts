import type { OSLessonDefinition, OSModuleDefinition } from './osCurriculum';
import type { QuestStageProgress } from '../services/learningProgress';

export const QUEST_CONFIG = {
  passThresholdPct: 70,
  twoStarThresholdPct: 85,
  threeStarThresholdPct: 100,
  requireModuleLessonsForQuestUnlock: false,
  stageXpRewards: [50, 75, 100, 125, 200] as const,
};

export type QuestStageRole =
  | 'foundation'
  | 'explorer'
  | 'application'
  | 'reasoning'
  | 'mastery';

export type QuestTaskFormat =
  | 'single-choice'
  | 'multiple-select'
  | 'true-false'
  | 'ordering'
  | 'matching'
  | 'diagram-id'
  | 'scenario';

export type QuestDiagramKey =
  | 'os-layers'
  | 'virtual-memory'
  | 'process-states'
  | 'fork-exec'
  | 'scheduler-queues'
  | 'mlfq-queues';

export interface QuestChoiceTask {
  id: string;
  format: 'single-choice' | 'true-false' | 'diagram-id' | 'scenario';
  topicTag: string;
  prompt: string;
  scenarioContext?: string;
  diagramKey?: QuestDiagramKey;
  diagramHighlightSlot?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuestMultiSelectTask {
  id: string;
  format: 'multiple-select';
  topicTag: string;
  prompt: string;
  options: string[];
  correctIndices: number[];
  explanation: string;
}

export interface QuestOrderingTask {
  id: string;
  format: 'ordering';
  topicTag: string;
  prompt: string;
  /** Presented initially in this order; correctOrder holds indices into `items`. */
  items: string[];
  correctOrder: number[];
  explanation: string;
}

export interface QuestMatchingTask {
  id: string;
  format: 'matching';
  topicTag: string;
  prompt: string;
  pairs: Array<{ id: string; left: string; right: string }>;
  explanation: string;
}

export type QuestTask =
  | QuestChoiceTask
  | QuestMultiSelectTask
  | QuestOrderingTask
  | QuestMatchingTask;

export interface QuestStageDefinition {
  id: string;
  stageNumber: string;
  displayName: string;
  subtitle: string;
  role: QuestStageRole;
  objective: string;
  topicsCovered: string[];
  estimatedMinutes: number;
  xpReward: number;
  tasks: QuestTask[];
}

export interface KnowledgeQuestUnit {
  unitNumber: string;
  moduleId: string;
  questTitle: string;
  moduleTitle: string;
  subtitle: string;
  stages: QuestStageDefinition[];
}

export const OS_KNOWLEDGE_QUESTS: Record<string, KnowledgeQuestUnit> = {
  'os-module-1': {
    unitNumber: 'UNIT 01',
    moduleId: 'os-module-1',
    questTitle: 'OS Foundations Quest',
    moduleTitle: 'Operating System Basics and OS Introduction',
    subtitle: 'Learn why operating systems exist and how they coordinate, launch, and isolate software safely.',
    stages: [
      {
        id: 'quest-m1-s1',
        stageNumber: '01',
        displayName: 'First Steps',
        subtitle: 'Foundation',
        role: 'foundation',
        objective: 'Grasp why applications cannot safely share raw hardware without a mediating OS layer.',
        topicsCovered: ['Need for OS', 'Three OS Roles', 'Resource Coordination'],
        estimatedMinutes: 3,
        xpReward: QUEST_CONFIG.stageXpRewards[0],
        tasks: [
          {
            id: 'm1-s1-t1',
            format: 'single-choice',
            topicTag: 'Hardware Abstraction',
            prompt: 'Which failure would happen immediately if every desktop app directly wrote to physical RAM sectors without an OS?',
            options: [
              'Applications could accidentally overwrite each other’s active code and kernel structures',
              'Monitors would automatically double their refresh rate',
              'Storage drives would no longer need file paths at all',
              'CPUs would run twice as fast because there is no scheduler',
            ],
            correctIndex: 0,
            explanation:
              'Without central coordination and isolation, programs would collide over raw physical addresses, device ports, and CPU time.',
          },
          {
            id: 'm1-s1-t2',
            format: 'matching',
            topicTag: 'OS Three Major Roles',
            prompt: 'Match each fundamental OS responsibility to what it guarantees:',
            pairs: [
              { id: 'mgr', left: 'Manager Role', right: 'Allocates CPU time slices, RAM frames, and I/O fairly' },
              { id: 'abs', left: 'Abstraction Layer', right: 'Exposes clean files and virtual memory instead of raw sectors' },
              { id: 'grd', left: 'Guard Role', right: 'Blocks unprivileged apps from crashing the kernel or peers' },
            ],
            explanation:
              'Every OS balances these three pillars: Manager (fair coordination), Abstraction (clean logical APIs), and Guard (protection).',
          },
          {
            id: 'm1-s1-t3',
            format: 'true-false',
            topicTag: 'Kernel Scope',
            prompt: 'True or False: File managers, command shells, and desktop terminals are optional user-space components built on top of the core privileged kernel.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation:
              'The kernel forms the privileged core running directly over hardware, while shells and GUI utilities sit above it to form the full OS.',
          },
          {
            id: 'm1-s1-t4',
            format: 'diagram-id',
            topicTag: 'Layered Architecture',
            prompt: 'Identify the highlighted middle boundary labeled [?] that user-mode applications must traverse to request disk or memory services safely:',
            diagramKey: 'os-layers',
            diagramHighlightSlot: 'gate',
            options: [
              'System Call Interface (Privilege Gate)',
              'Physical L1 Cache Controller',
              'Monitor Framebuffer Cable',
              'User Desktop Shortcut Launcher',
            ],
            correctIndex: 0,
            explanation:
              'User-space programs invoke the System Call Interface to cross cleanly into kernel mode under strict parameter and permission validation.',
          },
        ],
      },
      {
        id: 'quest-m1-s2',
        stageNumber: '02',
        displayName: 'Concept Explorer',
        subtitle: 'Understanding Relationships',
        role: 'explorer',
        objective: 'Connect programs on storage, processes in RAM, single-core slicing, and multi-core parallelism.',
        topicsCovered: ['Program vs Process', 'Demand Paging', 'Concurrency & Parallelism'],
        estimatedMinutes: 4,
        xpReward: QUEST_CONFIG.stageXpRewards[1],
        tasks: [
          {
            id: 'm1-s2-t1',
            format: 'multiple-select',
            topicTag: 'Program vs Process',
            prompt: 'Select every accurate distinction when comparing a stored Program against an active Process:',
            options: [
              'A program sits passively on SSD or storage as compiled bytes',
              'A process has a dynamic identity (PID) and virtual address mapping managed by the OS',
              'Two windows of the same text editor share one executable binary but run as separate processes',
              'A program automatically holds CPU registers even before it is launched',
            ],
            correctIndices: [0, 1, 2],
            explanation:
              'A stored program has no live CPU registers or execution state; launching it produces managed process instances with unique PIDs and memory maps.',
          },
          {
            id: 'm1-s2-t2',
            format: 'ordering',
            topicTag: 'Application Startup',
            prompt: 'Arrange what happens when you double-click an application icon from start to active execution:',
            items: [
              'CPU scheduler picks a runnable thread to execute instructions',
              'OS verifies binary permissions and creates Process & PCB entry',
              'Desktop launcher passes launch request to kernel',
              'Kernel maps virtual address space and loads initial code pages lazily',
            ],
            correctOrder: [2, 1, 3, 0],
            explanation:
              'First the shell/launcher asks the OS; then the kernel validates and creates the process structure; next virtual memory mappings are prepared; finally a runnable thread enters execution.',
          },
          {
            id: 'm1-s2-t3',
            format: 'single-choice',
            topicTag: 'Multitasking Mechanics',
            prompt: 'A student opens 25 browser tabs, Spotify, and VS Code on a 4-core laptop. Why doesn’t every open thread stall the CPU simultaneously?',
            options: [
              'Most waiting/idle threads stay blocked cleanly until input, timer, or network events wake them',
              'The motherboard dynamically synthesizes 21 temporary virtual cores',
              'Idle background applications are deleted from disk until clicked',
              'Windows and Linux disallow opening more than 4 programs at once',
            ],
            correctIndex: 0,
            explanation:
              'Waiting threads consume zero CPU cycles until an event makes them runnable; only runnable threads compete for the 4 cores.',
          },
          {
            id: 'm1-s2-t4',
            format: 'true-false',
            topicTag: 'Demand Paging',
            prompt: 'True or False: Modern OS loaders immediately copy a 2 GB game’s entire executable file into physical RAM before executing line 1.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation:
              'Thanks to demand paging and virtual memory, pages are brought into physical RAM lazily as instructions and data are actually referenced.',
          },
        ],
      },
      {
        id: 'quest-m1-s3',
        stageNumber: '03',
        displayName: 'Apply Your Skills',
        subtitle: 'Practical Scenarios',
        role: 'application',
        objective: 'Diagnose real multitasking bottlenecks, mode switches, and memory protection faults.',
        topicsCovered: ['Memory Faults', 'User Mode Traps', 'System Bottlenecks'],
        estimatedMinutes: 4,
        xpReward: QUEST_CONFIG.stageXpRewards[2],
        tasks: [
          {
            id: 'm1-s3-t1',
            format: 'scenario',
            topicTag: 'Protection Rings',
            scenarioContext:
              'A C program compiled by a student dereferences an uninitialized pointer pointing to kernel address 0xFFFFFFFF81000000.',
            prompt: 'What does the hardware MMU and OS kernel do at that instruction?',
            options: [
              'Hardware raises a memory protection fault, the kernel terminates the offending process cleanly, and sibling apps keep running',
              'The CPU temporarily elevates the buggy C program to Kernel Mode to finish its instruction',
              'The kernel rewrites all peer apps to shift around that address',
              'Nothing happens; C pointers bypass virtual memory translation automatically',
            ],
            correctIndex: 0,
            explanation:
              'Virtual memory isolation confines faults: hardware traps illegal address dereferences before corrupting kernel or peer process memory.',
          },
          {
            id: 'm1-s3-t2',
            format: 'scenario',
            topicTag: 'Multitasking Limits',
            scenarioContext:
              'With 8 browser video tabs, a VM, and a heavy build open on an 8 GB RAM laptop, disk activity spikes to 100% and mouse movement stutters while CPU usage is modest.',
            prompt: 'Which practical multitasking limit is causing the slowdown?',
            options: [
              'Physical RAM exhaustion causing heavy page swapping (thrashing) between RAM and disk',
              'Running out of valid 16-bit PIDs after launching 10 processes',
              'A single-core CPU unable to execute User Mode syscalls',
              'The shell failing to parse command flags',
            ],
            correctIndex: 0,
            explanation:
              'Practical multitasking hits RAM capacity first: once active working sets exceed RAM, constant page swapping degrades latency.',
          },
          {
            id: 'm1-s3-t3',
            format: 'matching',
            topicTag: 'Five Protection Layers',
            prompt: 'Pair each protection mechanism with the threat it prevents:',
            pairs: [
              { id: 'ring', left: 'Dual-Mode CPU Bit', right: 'Stops ordinary apps from executing privileged hardware ops' },
              { id: 'vmem', left: 'Per-Process Address Space', right: 'Prevents Process A from reading Process B’s private data' },
              { id: 'uid', left: 'UID / File Permissions', right: 'Blocks normal users from editing /etc/shadow' },
            ],
            explanation:
              'OS defense works in layers: CPU privilege rings, hardware MMU isolation, and identity-based permission checks.',
          },
          {
            id: 'm1-s3-t4',
            format: 'single-choice',
            topicTag: 'Observing System Activity',
            prompt: 'Which built-in Linux workflow lets an engineer watch live CPU, memory, and runnable task status updating continuously?',
            options: [
              'Running top or htop inside the terminal',
              'Executing mkdir -p /tmp/cpu',
              'Running chmod +x on the kernel image',
              'Clearing shell command history',
            ],
            correctIndex: 0,
            explanation:
              'Interactive monitors like top and htop query /proc counters repeatedly to display live CPU, RAM, load average, and process states.',
          },
        ],
      },
      {
        id: 'quest-m1-s4',
        stageNumber: '04',
        displayName: 'Think Deeper',
        subtitle: 'Advanced Reasoning',
        role: 'reasoning',
        objective: 'Analyze concurrency vs parallelism, syscall cost, and fault containment boundaries.',
        topicsCovered: ['Concurrency Analysis', 'Resource Quotas', 'Syscall Overhead'],
        estimatedMinutes: 5,
        xpReward: QUEST_CONFIG.stageXpRewards[3],
        tasks: [
          {
            id: 'm1-s4-t1',
            format: 'single-choice',
            topicTag: 'Concurrency vs Parallelism',
            prompt: 'A web server runs on a 1-core container handling 200 simultaneous HTTP connections cleanly without blocking. Which statement accurately describes its execution?',
            options: [
              'It is concurrent (interleaved progress over time) but not hardware-parallel at any single CPU instant',
              'It is strictly parallel across 200 physical cores simultaneously',
              'Neither concurrent nor parallel; it executes sequentially per minute',
              'Parallelism does not apply because HTTP does not use files',
            ],
            correctIndex: 0,
            explanation:
              'On a single core, rapid scheduling interleaves multiple tasks concurrently over time, though only one executes at an exact hardware nanosecond.',
          },
          {
            id: 'm1-s4-t2',
            format: 'scenario',
            topicTag: 'Resource Containment',
            scenarioContext:
              'A misbehaving worker script enters a tight loop spawning child processes repeatedly on a shared compute server.',
            prompt: 'Which Layer 5 OS protection mechanism stops this runaway loop from taking down the entire host?',
            options: [
              'Per-user process quotas (ulimit) and cgroup resource limits',
              'Disabling virtual memory translation globally',
              'Running all scripts directly in Kernel Mode',
              'Turning off timer interrupts completely',
            ],
            correctIndex: 0,
            explanation:
              'Cgroups and ulimit caps bound how many processes, open descriptors, or CPU shares a single group may consume.',
          },
          {
            id: 'm1-s4-t3',
            format: 'multiple-select',
            topicTag: 'System Call Boundary',
            prompt: 'Why must calling `read()` cross a controlled system call boundary instead of invoking disk driver functions like normal C library calls?',
            options: [
              'The kernel must switch CPU privilege from User Mode to Kernel Mode',
              'Parameters, buffer pointers, and file permissions must be verified by trusted kernel code',
              'Hardware interrupts require OS arbitration among competing callers',
              'Function pointers cannot exist inside C programs compiled in user space',
            ],
            correctIndices: [0, 1, 2],
            explanation:
              'Syscalls enforce privilege transitions, verify untrusted user buffers/permissions, and arbitrate shared hardware safely.',
          },
          {
            id: 'm1-s4-t4',
            format: 'true-false',
            topicTag: 'Virtual Address Illusion',
            prompt: 'True or False: If Process X reads virtual address 0x400000 and Process Y simultaneously writes to virtual address 0x400000, both overwrite the exact same physical RAM byte.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation:
              'Each process holds its own page-table mapping; the MMU translates virtual address 0x400000 to distinct physical RAM frames per process.',
          },
        ],
      },
      {
        id: 'quest-m1-s5',
        stageNumber: '05',
        displayName: 'Mastery Trial',
        subtitle: 'Module 01 Comprehensive Trial',
        role: 'mastery',
        objective: 'Prove end-to-end mastery across OS architecture, launch flow, concurrency, and 5-layer safety.',
        topicsCovered: ['All Module 01 Concepts'],
        estimatedMinutes: 6,
        xpReward: QUEST_CONFIG.stageXpRewards[4],
        tasks: [
          {
            id: 'm1-s5-t1',
            format: 'ordering',
            topicTag: 'Hardware to User Request',
            prompt: 'Order the request lifecycle when a photo editor saves an image safely onto disk:',
            items: [
              'SSD controller writes blocks onto physical storage',
              'Kernel VFS verifies file write permission for the process UID',
              'Photo editor invokes write() through C runtime / syscall gate',
              'CPU returns cleanly from Kernel Mode back to the editor',
            ],
            correctOrder: [2, 1, 0, 3],
            explanation:
              'The user app invokes a syscall, the kernel checks permissions and schedules the device driver write, hardware finishes, and execution returns to User Mode.',
          },
          {
            id: 'm1-s5-t2',
            format: 'diagram-id',
            topicTag: 'Kernel Responsibilities',
            prompt: 'In this layered stack, which layer labeled [?] houses CPU Scheduling, Virtual Memory translation, and VFS access checks?',
            diagramKey: 'os-layers',
            diagramHighlightSlot: 'kernel',
            options: [
              'Kernel Space (OS Core)',
              'Unprivileged Application Layer',
              'Bootloader Firmware BIOS Only',
              'External Network Switch',
            ],
            correctIndex: 0,
            explanation:
              'The Kernel Space core implements scheduling, MMU address-space orchestration, filesystem permissions, and device control.',
          },
          {
            id: 'm1-s5-t3',
            format: 'matching',
            topicTag: 'Core Distinctions',
            prompt: 'Connect each core term with its exact technical definition:',
            pairs: [
              { id: 'conc', left: 'Concurrency', right: 'Managing multiple overlapping tasks via fast interleaved progress' },
              { id: 'para', left: 'Parallelism', right: 'Simultaneous physical execution on separate hardware cores' },
              { id: 'kern', left: 'Kernel', right: 'Privileged OS core enforcing resource sharing & isolation' },
            ],
            explanation:
              'Understanding concurrency vs parallelism and kernel vs full OS eliminates the most common interview ambiguities.',
          },
          {
            id: 'm1-s5-t4',
            format: 'scenario',
            topicTag: 'Fault Containment',
            scenarioContext:
              'A browser tab renderer crashes after attempting illegal memory corruption inside its process sandbox.',
            prompt: 'Why does the OS desktop, terminal, and music player stay completely unaffected?',
            options: [
              'Separate virtual address spaces isolate the crash strictly inside that process’s own mapping',
              'Browsers do not use RAM once a page finishes downloading',
              'Hardware CPUs pause all other applications forever on any pointer bug',
              'The C compiler automatically fixes illegal memory addresses at runtime',
            ],
            correctIndex: 0,
            explanation:
              'Process isolation ensures private address spaces cannot corrupt neighboring processes or the kernel.',
          },
          {
            id: 'm1-s5-t5',
            format: 'multiple-select',
            topicTag: 'Runnable vs Blocked Execution',
            prompt: 'Select all statements that are always true about an OS launching and multitasking programs:',
            options: [
              'An app sitting in "Waiting for keystroke" is alive in memory without consuming CPU execution cycles',
              'Opening an app does not guarantee it gets to run at this exact nanosecond',
              'Multi-core CPUs combine hardware parallelism with OS time-sharing when runnable threads outnumber cores',
              'A kernel runs with restricted unprivileged permissions inside User Mode',
            ],
            correctIndices: [0, 1, 2],
            explanation:
              'Waiting processes consume no CPU, launching means ready/scheduled (not permanently owning a core), and kernels run privileged.',
          },
          {
            id: 'm1-s5-t6',
            format: 'true-false',
            topicTag: 'Protection Summary',
            prompt: 'True or False: Even on a single-user laptop, OS file permissions and UID isolation remain valuable because a compromised background process should not silently alter privileged system binaries.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation:
              'Least-privilege UID and file permission checks limit blast radius if any browser plugin, tool, or background service behaves maliciously.',
          },
        ],
      },
    ],
  },
  'module-02-process-management': {
    unitNumber: 'UNIT 02',
    moduleId: 'module-02-process-management',
    questTitle: 'Process Management Quest',
    moduleTitle: 'Process Management in Operating System',
    subtitle: 'Decode virtual address layouts, thread sharing, 5-state lifecycles, PCBs, fork/exec, and reaping.',
    stages: [
      {
        id: 'quest-m2-s1',
        stageNumber: '01',
        displayName: 'First Steps',
        subtitle: 'Foundation',
        role: 'foundation',
        objective: 'Identify process memory segments, basic identifiers, and core abstractions.',
        topicsCovered: ['Memory Layout', 'PID/PPID/FDs', 'Program vs Process vs Thread'],
        estimatedMinutes: 3,
        xpReward: QUEST_CONFIG.stageXpRewards[0],
        tasks: [
          {
            id: 'm2-s1-t1',
            format: 'diagram-id',
            topicTag: 'Process Address Space',
            prompt: 'In this process virtual address space layout, which dynamic region labeled [?] grows downward toward lower addresses on each function call?',
            diagramKey: 'virtual-memory',
            diagramHighlightSlot: 'stack',
            options: ['Call Stack', 'Initialized Data Segment', 'Read-Only Text Segment', 'Static BSS Table'],
            correctIndex: 0,
            explanation:
              'Each nested function call pushes return addresses, parameters, and local variables onto the downward-growing Stack.',
          },
          {
            id: 'm2-s1-t2',
            format: 'matching',
            topicTag: 'Memory Segments & FDs',
            prompt: 'Match each process memory segment to what it stores:',
            pairs: [
              { id: 'text', left: 'Text Segment', right: 'Read-only compiled machine instructions' },
              { id: 'heap', left: 'Heap Segment', right: 'Dynamic runtime allocations (grows upward)' },
              { id: 'fds', left: 'Standard File Descriptors', right: '0 (stdin), 1 (stdout), 2 (stderr) in FD table' },
            ],
            explanation:
              'Processes combine fixed instruction/global regions with dynamic Stack/Heap regions and an open File Descriptor table.',
          },
          {
            id: 'm2-s1-t3',
            format: 'true-false',
            topicTag: 'Program vs Thread',
            prompt: 'True or False: Within a multithreaded process, each thread keeps its own private Stack, Registers, and Program Counter while sharing the Heap and open files.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation:
              'Private stack and PC allow independent control flow per thread, while shared heap makes inter-thread data exchange fast.',
          },
          {
            id: 'm2-s1-t4',
            format: 'single-choice',
            topicTag: 'PCB Role',
            prompt: 'Why does the OS keep a Process Control Block (PCB) inside protected kernel memory rather than inside the process’s writable Stack?',
            options: [
              'A user process must never tamper with its own PID, UID privileges, FD table, or scheduling priority',
              'Kernel memory is slower and only read once per month',
              'The Stack gets deleted permanently during every loop iteration',
              'PCBs only exist when processes terminate into Zombies',
            ],
            correctIndex: 0,
            explanation:
              'Protecting the PCB in kernel memory stops processes from forging privileges, tampering with scheduling metadata, or corrupting open FD state.',
          },
        ],
      },
      {
        id: 'quest-m2-s2',
        stageNumber: '02',
        displayName: 'Concept Explorer',
        subtitle: 'Understanding Relationships',
        role: 'explorer',
        objective: 'Master the 5-state lifecycle transitions and distinguish Ready from Waiting.',
        topicsCovered: ['5-State Model', 'Ready vs Waiting', 'Linux Process States'],
        estimatedMinutes: 4,
        xpReward: QUEST_CONFIG.stageXpRewards[1],
        tasks: [
          {
            id: 'm2-s2-t1',
            format: 'diagram-id',
            topicTag: 'Lifecycle State Map',
            prompt: 'In this 5-state lifecycle diagram, a running thread executes read() for a file on disk and blocks. Which state labeled [?] does it move into?',
            diagramKey: 'process-states',
            diagramHighlightSlot: 'waiting',
            options: [
              'Waiting / Blocked State',
              'New State',
              'Terminated State',
              'Stopped Debugging Only',
            ],
            correctIndex: 0,
            explanation:
              'Blocking on slow I/O moves a task from Running into Waiting/Blocked so the CPU can dispatch another Ready task immediately.',
          },
          {
            id: 'm2-s2-t2',
            format: 'multiple-select',
            topicTag: 'Ready vs Waiting',
            prompt: 'Select every transition that can immediately place a process into the READY queue:',
            options: [
              'Newly created process in NEW finishes admission setup',
              'RUNNING process expires its timer quantum (preemption)',
              'WAITING process receives its completed disk I/O interrupt',
              'RUNNING process executes exit() to terminate',
            ],
            correctIndices: [0, 1, 2],
            explanation:
              'Admitted NEW tasks, preempted RUNNING tasks, and woken WAITING tasks all join READY to compete for the next CPU slice; exit() moves to TERMINATED.',
          },
          {
            id: 'm2-s2-t3',
            format: 'matching',
            topicTag: 'Linux Task States',
            prompt: 'Match each Linux `ps` / `top` single-letter process state code with its exact meaning:',
            pairs: [
              { id: 'r', left: 'R (Runnable / Running)', right: 'Currently on CPU or runnable inside the Ready Queue' },
              { id: 's', left: 'S (Interruptible Sleep)', right: 'Waiting for event/signal completion before continuing' },
              { id: 'z', left: 'Z (Zombie)', right: 'Exited process awaiting parent wait() reaping of exit status' },
            ],
            explanation:
              'Mapping abstract states (Ready/Running -> R, Waiting -> S/D, Unreaped Terminated -> Z) connects textbook theory to real Linux telemetry.',
          },
          {
            id: 'm2-s2-t4',
            format: 'single-choice',
            topicTag: 'State Violation Check',
            prompt: 'Which direct transition does a standard 5-state process lifecycle NEVER perform?',
            options: [
              'Waiting directly -> Running (bypassing Ready scheduling queue)',
              'Running -> Ready on timer interrupt',
              'Ready -> Running via CPU dispatcher',
              'New -> Ready on admission',
            ],
            correctIndex: 0,
            explanation:
              'Once I/O finishes, a Waiting process returns to the Ready queue first—only the scheduler can promote a Ready process to Running.',
          },
        ],
      },
      {
        id: 'quest-m2-s3',
        stageNumber: '03',
        displayName: 'Apply Your Skills',
        subtitle: 'Practical Scenarios',
        role: 'application',
        objective: 'Trace UNIX fork(), Copy-on-Write, execve(), wait(), Zombies, and Orphans cleanly.',
        topicsCovered: ['fork() & Return Values', 'Copy-on-Write', 'exec() Replacement'],
        estimatedMinutes: 4,
        xpReward: QUEST_CONFIG.stageXpRewards[2],
        tasks: [
          {
            id: 'm2-s3-t1',
            format: 'scenario',
            topicTag: 'fork() Return Logic',
            scenarioContext:
              'Parent PID 2040 executes `pid_t r = fork();` successfully, spawning Child PID 2041.',
            prompt: 'What value is stored inside variable `r` in the Parent vs inside `r` in the Child?',
            options: [
              'Parent receives `2041` (child PID), while Child receives `0`',
              'Both receive `2040` so they stay synchronized',
              'Parent receives `0`, while Child receives `2040`',
              'Parent receives `-1` unless it calls exec() within 1 ms',
            ],
            correctIndex: 0,
            explanation:
              'fork() returns the newly created child PID to the parent (so parent knows whom to wait on) and `0` to the child process.',
          },
          {
            id: 'm2-s3-t2',
            format: 'true-false',
            topicTag: 'exec() Identity',
            prompt: 'True or False: When a child calls `execve("/bin/ls", ...)`, it replaces its code, data, heap, and stack with `/bin/ls` while retaining its same PID.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation:
              'exec() transforms the running process image in-place without creating a brand-new PID.',
          },
          {
            id: 'm2-s3-t3',
            format: 'ordering',
            topicTag: 'Shell Command Execution',
            prompt: 'Order the canonical UNIX steps a shell executes to run `ls -la` cleanly:',
            items: [
              'Shell parent calls waitpid() until child finishes cleanly',
              'Child PID calls execve("/bin/ls", ...)',
              'Shell forks a lightweight child clone via Copy-on-Write',
              'Child finishes work and calls exit(0)',
            ],
            correctOrder: [2, 1, 3, 0],
            explanation:
              'Shell forks -> child redirects FDs if needed & calls execve -> child exits -> parent waitpid() reaps child exit code.',
          },
          {
            id: 'm2-s3-t4',
            format: 'single-choice',
            topicTag: 'Zombie Cleanup',
            prompt: 'What causes hundreds of `<defunct>` (`Z`) Zombie entries to accumulate on a long-running C server?',
            options: [
              'The parent creates child workers with fork() and never collects their termination status via wait()/waitpid()',
              'Child processes are consuming 100% of CPU registers permanently',
              'Copy-on-Write failed to clone the shell environment',
              'Every exec() leaves behind an extra orphan thread on CPU 0',
            ],
            correctIndex: 0,
            explanation:
              'Zombies already freed RAM/CPU; only their tiny exit-status PCB entry remains until the parent calls wait() or exits cleanly.',
          },
        ],
      },
      {
        id: 'quest-m2-s4',
        stageNumber: '04',
        displayName: 'Think Deeper',
        subtitle: 'Advanced Reasoning',
        role: 'reasoning',
        objective: 'Reason about Copy-on-Write performance, Thread-vs-Process tradeoffs, and Orphan adoption.',
        topicsCovered: ['Copy-on-Write Efficiency', 'Orphan Reparenting', 'IPC vs Shared Heap'],
        estimatedMinutes: 5,
        xpReward: QUEST_CONFIG.stageXpRewards[3],
        tasks: [
          {
            id: 'm2-s4-t1',
            format: 'single-choice',
            topicTag: 'Why Separate fork + exec',
            prompt: 'Why did UNIX designers keep `fork()` and `exec()` as two distinct calls rather than one fused `spawn()` syscall?',
            options: [
              'Between `fork()` and `exec()`, the child can adjust open file descriptors (`>`, `|`), environment, or signal masks without modifying parent shell state',
              'Because CPUs cannot change program binaries without exiting first',
              'To force every child process to double RAM consumption',
              'Because threads require two syscalls to allocate a stack',
            ],
            correctIndex: 0,
            explanation:
              'That clean window between `fork()` and `exec()` powers shell pipes (`cmd1 | cmd2`) and I/O redirection (`cmd > out.txt`) effortlessly.',
          },
          {
            id: 'm2-s4-t2',
            format: 'scenario',
            topicTag: 'Copy-on-Write Write Fault',
            scenarioContext:
              'A 4 GB in-memory database calls `fork()` to take a snapshot backup, then modifies only 12 MB of pages while the child dumps older snapshot pages.',
            prompt: 'Roughly how much extra physical RAM gets duplicated because of Copy-on-Write (CoW)?',
            options: [
              'Only around the 12 MB of pages that are actually written after the fork',
              'All 4 GB immediately inside fork()',
              'Zero bytes, even for modified buffers',
              'Twice the swap partition size regardless of RAM',
            ],
            correctIndex: 0,
            explanation:
              'CoW marks shared pages read-only and copies only touched/modified pages lazily when either process writes.',
          },
          {
            id: 'm2-s4-t3',
            format: 'true-false',
            topicTag: 'Orphan Processes',
            prompt: 'True or False: If a parent process exits while its child is still running, the child crashes silently and leaks forever without a parent.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation:
              'An orphan process is automatically reparented to init / systemd (PID 1), which later calls wait() when the orphan terminates.',
          },
          {
            id: 'm2-s4-t4',
            format: 'multiple-select',
            topicTag: 'Threads vs Multi-Process Trade-offs',
            prompt: 'Why might a browser still place separate website tabs into separate Processes instead of running every tab as a Thread inside one giant Process?',
            options: [
              'Crash isolation: a crashing tab process does not terminate unrelated tabs',
              'Address-space sandboxing prevents one tab from reading secrets inside another tab’s memory',
              'Processes always switch faster on the CPU than user-space threads',
              'Fault security boundaries align with separate virtual address spaces',
            ],
            correctIndices: [0, 1, 3],
            explanation:
              'Strong isolation and security sandboxing come from separate process virtual address spaces—even though processes cost more to create/switch than threads.',
          },
        ],
      },
      {
        id: 'quest-m2-s5',
        stageNumber: '05',
        displayName: 'Mastery Trial',
        subtitle: 'Module 02 Comprehensive Trial',
        role: 'mastery',
        objective: 'Synthesize address spaces, threading models, PCB state transitions, and fork/exec semantics.',
        topicsCovered: ['All Module 02 Concepts'],
        estimatedMinutes: 6,
        xpReward: QUEST_CONFIG.stageXpRewards[4],
        tasks: [
          {
            id: 'm2-s5-t1',
            format: 'diagram-id',
            topicTag: 'UNIX Process API',
            prompt: 'In the fork-exec-wait flow labeled [?], which step preserves the Child PID while discarding the inherited parent code & heap for a brand-new binary?',
            diagramKey: 'fork-exec',
            diagramHighlightSlot: 'exec',
            options: [
              'exec() / execve() replacement',
              'dup2() descriptor cloning',
              'pthread_join()',
              'wait() reaper',
            ],
            correctIndex: 0,
            explanation:
              'exec() overwrites the child address space with the requested executable while preserving its PID and configured file descriptors.',
          },
          {
            id: 'm2-s5-t2',
            format: 'ordering',
            topicTag: 'Multi-Step Transition Trace',
            prompt: 'Order the complete lifecycle of a worker task from birth to clean kernel cleanup:',
            items: [
              'Parent executes waitpid() to clear exit code and free PCB',
              'Task executes instructions on core (Running)',
              'OS allocates PCB and prepares address map (New -> Ready)',
              'Task calls write() on slow disk (Blocked/Waiting) then finishes',
            ],
            correctOrder: [2, 1, 3, 0],
            explanation:
              'Creation (New/Ready) -> Dispatch (Running) -> Event wait/finish -> Terminated + Reaped via parent waitpid().',
          },
          {
            id: 'm2-s5-t3',
            format: 'matching',
            topicTag: 'Process Anatomy Summary',
            prompt: 'Match each execution entity to what belongs privately to it:',
            pairs: [
              { id: 'prog', left: 'Program', right: 'Passive executable binary stored on disk' },
              { id: 'proc', left: 'Process', right: 'Virtual Address Space + FD table + Security context' },
              { id: 'thr', left: 'Thread', right: 'Private Stack + Register file + Program Counter' },
            ],
            explanation:
              'Program = passive file; Process = resource/isolation container; Thread = lightweight schedulable execution path.',
          },
          {
            id: 'm2-s5-t4',
            format: 'scenario',
            topicTag: 'Concurrency Hazard in Shared Heap',
            scenarioContext:
              'Thread 1 and Thread 2 inside one process update the exact same global bank balance variable simultaneously without synchronization.',
            prompt: 'Why does a bug occur here even though Thread 1 and Thread 2 have completely separate Stacks?',
            options: [
              'Global and Heap variables are shared across all threads inside the same process address space',
              'Because Thread 1 overwrote Thread 2’s Program Counter directly in BIOS',
              'Because Stack variables automatically sync across processes',
              'Threads cannot execute on separate CPU cores cleanly',
            ],
            correctIndex: 0,
            explanation:
              'While local variables live on each thread’s private Stack, globals (.data) and Heap objects are shared across threads.',
          },
          {
            id: 'm2-s5-t5',
            format: 'multiple-select',
            topicTag: 'What PCB Records',
            prompt: 'Which fields must the Operating System store in a PCB so a preempted process can resume seamlessly later?',
            options: [
              'Saved CPU registers and Program Counter (PC)',
              'Current lifecycle state (Ready, Waiting, Running, Terminated)',
              'Memory management pointers / page-table reference',
              'Every future keystroke the user will type tomorrow',
            ],
            correctIndices: [0, 1, 2],
            explanation:
              'The PCB captures current state, execution registers/PC, memory mappings, scheduling attributes, and open FDs.',
          },
          {
            id: 'm2-s5-t6',
            format: 'true-false',
            topicTag: 'IPC Clarification',
            prompt: 'True or False: Inter-Process Communication (IPC) like pipes, sockets, or shared memory is required between two separate processes because their default virtual address spaces are isolated.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation:
              'Because processes cannot directly read each other’s private virtual memory, OS-mediated IPC channels enable safe data exchange.',
          },
        ],
      },
    ],
  },
  'module-03-cpu-scheduling': {
    unitNumber: 'UNIT 03',
    moduleId: 'module-03-cpu-scheduling',
    questTitle: 'CPU Scheduling Quest',
    moduleTitle: 'CPU Scheduling Algorithms in Operating System',
    subtitle: 'Master scheduling queues, context switch costs, metrics, classical policies, and adaptive MLFQ.',
    stages: [
      {
        id: 'quest-m3-s1',
        stageNumber: '01',
        displayName: 'First Steps',
        subtitle: 'Foundation',
        role: 'foundation',
        objective: 'Understand scheduler tiers, core scheduling formulas, and preemptive mechanics.',
        topicsCovered: ['Scheduler Tiers', 'Context Switch Anatomy', 'Scheduling Formulas'],
        estimatedMinutes: 4,
        xpReward: QUEST_CONFIG.stageXpRewards[0],
        tasks: [
          {
            id: 'm3-s1-t1',
            format: 'matching',
            topicTag: 'Three Scheduler Roles',
            prompt: 'Match each scheduler type to its primary cadence and system responsibility:',
            pairs: [
              { id: 'lts', left: 'Long-Term Scheduler', right: 'Controls admission into memory & degree of multiprogramming' },
              { id: 'sts', left: 'Short-Term Scheduler', right: 'Runs every few ms to pick which Ready task takes the CPU' },
              { id: 'mts', left: 'Medium-Term Scheduler', right: 'Swaps suspended tasks out to disk & back to relieve RAM pressure' },
            ],
            explanation:
              'Short-Term governs rapid dispatch latency; Long-Term shapes job mix admission; Medium-Term balances memory overcommitment.',
          },
          {
            id: 'm3-s1-t2',
            format: 'diagram-id',
            topicTag: 'Scheduler Queues Pipeline',
            prompt: 'In this scheduling pipeline, which queue labeled [?] holds processes waiting specifically for a slow disk read or mutex unlock?',
            diagramKey: 'scheduler-queues',
            diagramHighlightSlot: 'waitq',
            options: [
              'Device / Event Wait Queue',
              'Long-Term Admission Queue',
              'L1 Instruction Cache',
              'Boot Sector Registry',
            ],
            correctIndex: 0,
            explanation:
              'Processes blocked on I/O or locks leave the Ready Queue and sit in an event/device Wait Queue until notified.',
          },
          {
            id: 'm3-s1-t3',
            format: 'single-choice',
            topicTag: 'Scheduling Metrics Formulas',
            prompt: 'A process arrives at `AT = 3`, first starts executing at `t = 5`, finishes at `CT = 14`, with total CPU burst `BT = 6`. What are its Waiting Time (`WT`) and Response Time (`RT`)?',
            options: [
              'Waiting Time = 5, Response Time = 2',
              'Waiting Time = 2, Response Time = 5',
              'Waiting Time = 11, Response Time = 6',
              'Waiting Time = 8, Response Time = 11',
            ],
            correctIndex: 0,
            explanation:
              'TAT = CT - AT = 14 - 3 = 11. Waiting Time WT = TAT - BT = 11 - 6 = 5. Response Time RT = FirstStart - AT = 5 - 3 = 2.',
          },
          {
            id: 'm3-s1-t4',
            format: 'true-false',
            topicTag: 'Context Switch Utility',
            prompt: 'True or False: Time spent performing a context switch counts directly as useful application progress on the workload.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation:
              'Context switching is pure overhead: while saving PCB-A, flipping address tables, and restoring PCB-B, no user instructions execute.',
          },
        ],
      },
      {
        id: 'quest-m3-s2',
        stageNumber: '02',
        displayName: 'Concept Explorer',
        subtitle: 'Understanding Relationships',
        role: 'explorer',
        objective: 'Compare FCFS, SJF, SRTF, and HRRN edge behaviors including Convoy Effect and Starvation.',
        topicsCovered: ['FCFS Convoy Effect', 'SJF vs SRTF', 'HRRN Aging Ratio'],
        estimatedMinutes: 4,
        xpReward: QUEST_CONFIG.stageXpRewards[1],
        tasks: [
          {
            id: 'm3-s2-t1',
            format: 'single-choice',
            topicTag: 'FCFS Bottleneck',
            prompt: 'Which scheduling pathology occurs under FCFS when a 40 ms CPU-heavy batch job reaches the empty core 1 ms before four 2 ms interactive jobs?',
            options: [
              'Convoy Effect — short tasks stack behind one long burst, inflating average wait time',
              'Priority Inversion via Mutex Locks',
              'TLB Thrashing across zero jobs',
              'Guaranteed Preemption every millisecond',
            ],
            correctIndex: 0,
            explanation:
              'That traffic-jam delay behind a single CPU hog in non-preemptive FCFS is the classic Convoy Effect.',
          },
          {
            id: 'm3-s2-t2',
            format: 'scenario',
            topicTag: 'HRRN Ratio Calculation',
            scenarioContext:
              'At `t = 12`, CPU is free under non-preemptive HRRN. Candidate P2 (Burst = 4) has waited `W = 6` ms; Candidate P3 (Burst = 6) has waited `W = 9` ms.',
            prompt: 'Compare their Response Ratios `RR = (W + B) / B` and pick the winner:',
            options: [
              'Tie at 2.50 each: P2 = (6+4)/4 = 2.50 and P3 = (9+6)/6 = 2.50 (tie-broken by policy/arrival)',
              'P2 strictly wins cleanly with ratio 4.00',
              'P3 wins strictly with ratio 3.00',
              'Both ratios equal 1.00 because Burst cancels Wait',
            ],
            correctIndex: 0,
            explanation:
              '(6 + 4)/4 = 10/4 = 2.50, and (9 + 6)/6 = 15/6 = 2.50. As wait W increases, long bursts catch up fairly via built-in aging!',
          },
          {
            id: 'm3-s2-t3',
            format: 'multiple-select',
            topicTag: 'SJF & SRTF Trade-offs',
            prompt: 'Select every true technical weakness shared by both non-preemptive SJF and preemptive SRTF in real kernels:',
            options: [
              'Future CPU burst lengths are unknown in advance and must be estimated (e.g., exponential averaging)',
              'Continuous arrival of short tasks can starve long CPU-bound tasks indefinitely',
              'Neither algorithm can handle more than 2 processes at a time',
              'SRTF incurs extra preemption & context-switch overhead when shorter tasks keep arriving',
            ],
            correctIndices: [0, 1, 3],
            explanation:
              'Burst-prediction heuristics and long-job starvation prevent pure SJF/SRTF from being trivial out-of-the-box desktop schedulers.',
          },
          {
            id: 'm3-s2-t4',
            format: 'true-false',
            topicTag: 'WT vs RT Divergence',
            prompt: 'True or False: Under preemptive scheduling like SRTF or Round Robin, a process can have `Response Time = 0` yet still end with a high `Waiting Time`.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation:
              'A process may start immediately at its arrival (`RT = 0`), then get preempted repeatedly mid-burst and wait many milliseconds later (`WT > 0`).',
          },
        ],
      },
      {
        id: 'quest-m3-s3',
        stageNumber: '03',
        displayName: 'Apply Your Skills',
        subtitle: 'Practical Scenarios',
        role: 'application',
        objective: 'Trace Round Robin quantum trade-offs, Priority Aging, MLQ boundaries, and MLFQ demotion.',
        topicsCovered: ['Round Robin Quantum', 'Priority Inversion & Aging', 'MLFQ Adaptation'],
        estimatedMinutes: 5,
        xpReward: QUEST_CONFIG.stageXpRewards[2],
        tasks: [
          {
            id: 'm3-s3-t1',
            format: 'ordering',
            topicTag: 'Context Switch Execution',
            prompt: 'Place the CPU context-switch sequence in exact operational order when switching from Running Task A to Task B:',
            items: [
              'Reload saved registers, SP, and PC from PCB-B onto the core',
              'Trap timer/interrupt into Kernel Mode dispatcher',
              'Select next runnable Task B from the Ready Queue',
              'Save Task A registers and PC snapshot into PCB-A',
            ],
            correctOrder: [1, 3, 2, 0],
            explanation:
              'Interrupt enters Kernel -> Save A context into PCB-A -> Scheduler selects B -> Restore PCB-B state and resume B.',
          },
          {
            id: 'm3-s3-t2',
            format: 'scenario',
            topicTag: 'Round Robin Time Quantum',
            scenarioContext:
              'An embedded engineer sets the Round Robin time quantum `q = 0.05 ms` on a CPU whose context switch takes `0.02 ms`.',
            prompt: 'What happens to CPU efficiency and user throughput?',
            options: [
              'Nearly 30%+ of total CPU time burns purely inside switching overhead, lowering throughput drastically',
              'Response time gets worse compared to `q = 500 ms`',
              'Context switches become 0 because quantum is below 1 ms',
              'Round Robin converts automatically into FCFS',
            ],
            correctIndex: 0,
            explanation:
              'If time quantum `q` approaches or shrinks near context-switch latency, switching overhead dominates real productive work.',
          },
          {
            id: 'm3-s3-t3',
            format: 'matching',
            topicTag: 'Scheduling Pathologies & Fixes',
            prompt: 'Match each classic scheduling hazard to its standard OS solution:',
            pairs: [
              { id: 'starv', left: 'Low-Priority Starvation', right: 'Gradual Aging raises effective priority over wait time' },
              { id: 'convoy', left: 'FCFS Convoy Effect', right: 'Preemptive time slicing (Round Robin / MLFQ)' },
              { id: 'inv', left: 'Priority Inversion on Lock', right: 'Priority Inheritance boosts lock-holder temporarily' },
            ],
            explanation:
              'Every classic scheduling hazard has a clear architectural mitigation.',
          },
          {
            id: 'm3-s3-t4',
            format: 'single-choice',
            topicTag: 'Quantum Too Large',
            prompt: 'When Round Robin’s quantum `q` is set larger than the longest CPU burst in the ready queue, which algorithm does Round Robin behave identically to?',
            options: ['FCFS (First Come First Served)', 'SRTF', 'HRRN', 'Strict Preemptive Priority'],
            correctIndex: 0,
            explanation:
              'If no task ever hits quantum expiry before completing its burst, tasks simply complete in FIFO arrival order like FCFS.',
          },
        ],
      },
      {
        id: 'quest-m3-s4',
        stageNumber: '04',
        displayName: 'Think Deeper',
        subtitle: 'Advanced Reasoning',
        role: 'reasoning',
        objective: 'Contrast fixed MLQ vs adaptive MLFQ rules including priority boosts and anti-gaming.',
        topicsCovered: ['MLQ vs MLFQ', 'MLFQ Boost Rule', 'Cache & TLB Indirect Cost'],
        estimatedMinutes: 5,
        xpReward: QUEST_CONFIG.stageXpRewards[3],
        tasks: [
          {
            id: 'm3-s4-t1',
            format: 'diagram-id',
            topicTag: 'Adaptive Queue Architecture',
            prompt: 'In this MLFQ queue diagram, why does a long CPU-bound task drop from Top Queue Q0 toward [?] (`Q2 · Long Quantum`) after burning its slice repeatedly?',
            diagramKey: 'mlfq-queues',
            diagramHighlightSlot: 'q2',
            options: [
              'Demotion separates CPU hogs from short interactive/I/O bursts automatically without burst oracles',
              'Q2 runs faster than Q0 on higher CPU voltage',
              'Demoted tasks automatically gain permanent Kernel Mode privileges',
              'MLFQ places all newly arrived jobs directly at Q2 permanently',
            ],
            correctIndex: 0,
            explanation:
              'MLFQ assumes tasks are interactive first (Q0); exhausting full quanta reveals CPU-heavy behavior and lowers queue tier.',
          },
          {
            id: 'm3-s4-t2',
            format: 'single-choice',
            topicTag: 'Indirect Context Switch Cost',
            prompt: 'Beyond saving registers into PCBs, why can switching between TWO DIFFERENT processes reduce performance for hundreds of cycles after restoration?',
            options: [
              'Cold L1/L2 CPU caches and TLB invalidations force slow RAM memory misses until working sets warm up again',
              'Hard drives lose all files whenever a page table changes',
              'Registers forget binary arithmetic rules after switching',
              'Interrupt controllers double all quantum intervals permanently',
            ],
            correctIndex: 0,
            explanation:
              'Switching page tables degrades TLB locality and evicts warm L1/L2 cache lines belonging to the resumed process.',
          },
          {
            id: 'm3-s4-t3',
            format: 'multiple-select',
            topicTag: 'MLFQ Periodic Priority Boost',
            prompt: 'Why does MLFQ include a periodic Priority Boost rule that lifts every runnable task back up to Q0?',
            options: [
              'Prevents indefinite starvation of low-tier CPU tasks when top interactive queues stay busy',
              'Allows a program shifting from heavy CPU computation into interactive I/O phase to regain crisp latency',
              'Guarantees CPU-bound jobs ignore their total slice budget completely forever',
              'Adapts fairly across workload phase changes',
            ],
            correctIndices: [0, 1, 3],
            explanation:
              'Priority boost heals both starvation in lower queues and phase transitions when a long CPU phase gives way to interactive bursts.',
          },
          {
            id: 'm3-s4-t4',
            format: 'true-false',
            topicTag: 'MLQ Rigidity',
            prompt: 'True or False: In static Multilevel Queue (MLQ) scheduling without feedback, processes remain permanently assigned to their initial class queue even if their runtime burst behavior changes.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation:
              'Static assignment makes MLQ simple with low overhead, whereas MLFQ adds inter-queue migration based on observed CPU usage.',
          },
        ],
      },
      {
        id: 'quest-m3-s5',
        stageNumber: '05',
        displayName: 'Mastery Trial',
        subtitle: 'Module 03 Comprehensive Trial',
        role: 'mastery',
        objective: 'Synthesize queues, switching overhead, quantitative formulas, and adaptive multi-queue design.',
        topicsCovered: ['All Module 03 Concepts'],
        estimatedMinutes: 6,
        xpReward: QUEST_CONFIG.stageXpRewards[4],
        tasks: [
          {
            id: 'm3-s5-t1',
            format: 'scenario',
            topicTag: 'SRTF vs SJF Preemption Trace',
            scenarioContext:
              'At `t = 0`, P1 arrives needing `8 ms`. At `t = 2`, P2 arrives needing `3 ms`.',
            prompt: 'Under preemptive SRTF vs non-preemptive SJF, what happens at `t = 2`?',
            options: [
              'SRTF preempts P1 (`remaining = 6`) for shorter P2 (`3 < 6`), while non-preemptive SJF lets P1 finish at `t = 8` first',
              'Both SJF and SRTF immediately preempt P1 at `t = 2`',
              'SRTF keeps P1 running until `t = 8` because P1 arrived earlier',
              'SJF splits CPU evenly in `1 ms` quanta',
            ],
            correctIndex: 0,
            explanation:
              'At `t = 2`, P1 has 6 ms remaining vs P2’s 3 ms; preemptive SRTF switches immediately whereas non-preemptive SJF awaits P1’s burst end.',
          },
          {
            id: 'm3-s5-t2',
            format: 'matching',
            topicTag: 'Algorithm Signatures',
            prompt: 'Pair each scheduling algorithm with its signature trade-off:',
            pairs: [
              { id: 'sjf', left: 'SJF', right: 'Optimal non-preemptive Avg WT, but requires burst prediction' },
              { id: 'hrrn', left: 'HRRN', right: 'Uses (W + B) / B so long jobs age automatically without preemption' },
              { id: 'mlfq', left: 'MLFQ', right: 'Approximates responsive SJF behavior using past slice history + boost' },
            ],
            explanation:
              'Each algorithm solves a distinct design weakness of its predecessor.',
          },
          {
            id: 'm3-s5-t3',
            format: 'ordering',
            topicTag: 'MLFQ Lifecycle Progression',
            prompt: 'Order how MLFQ handles a brand-new long compute job across its early scheduling life:',
            items: [
              'Periodic Boost lifts it back to Q0 to avoid permanent starvation',
              'Job arrives optimistically and starts in fast-response queue Q0',
              'After exhausting Q0’s full slice without yielding for I/O, kernel demotes it to Q1',
              'Repeated full quanta push it into lower-priority longer-slice background tiers',
            ],
            correctOrder: [1, 2, 3, 0],
            explanation:
              'Every task enters Q0 optimistically, drops tiers upon consuming full slices cleanly, and resets on periodic priority boosts.',
          },
          {
            id: 'm3-s5-t4',
            format: 'single-choice',
            topicTag: 'Voluntary vs Involuntary Switch',
            prompt: 'Which event causes a **voluntary** context switch rather than an involuntary preemption?',
            options: [
              'A running thread invokes `read()` on an uncached disk file and blocks awaiting completion',
              'A hardware timer interrupt fires at quantum expiry while CPU work continues',
              'A higher-priority interactive process becomes ready mid-calculation',
              'Another task’s remaining time beats the currently executing job under SRTF',
            ],
            correctIndex: 0,
            explanation:
              'Blocking on I/O, mutex wait, or sleep yields the CPU voluntarily; timer expiry and higher-priority preemption are involuntary.',
          },
          {
            id: 'm3-s5-t5',
            format: 'multiple-select',
            topicTag: 'Optimality & Fairness Check',
            prompt: 'Select every policy in Module 03 that avoids indefinite starvation when configured as standardly specified:',
            options: [
              'First Come First Served (FCFS)',
              'Round Robin (RR)',
              'Highest Response Ratio Next (HRRN)',
              'Pure Static Priority Scheduling without Aging',
            ],
            correctIndices: [0, 1, 2],
            explanation:
              'FCFS drains FIFO, RR cycles cleanly, and HRRN ages via W in `(W + B)/B`. Only pure Priority (or SJF/SRTF) starves unless Aging is added.',
          },
          {
            id: 'm3-s5-t6',
            format: 'true-false',
            topicTag: 'Algorithm Selection Principle',
            prompt: 'True or False: Maximizing throughput and minimizing single-task response time can directly conflict, so real OS schedulers balance trade-offs according to workload priorities.',
            options: ['True', 'False'],
            correctIndex: 0,
            explanation:
              'Frequent preemption improves responsiveness at the cost of extra switching overhead, illustrating why no one simple policy fits every workload.',
          },
        ],
      },
    ],
  },
};

export function computeQuestStars(accuracyPct: number): 0 | 1 | 2 | 3 {
  if (accuracyPct < QUEST_CONFIG.passThresholdPct) return 0;
  if (accuracyPct >= QUEST_CONFIG.threeStarThresholdPct) return 3;
  if (accuracyPct >= QUEST_CONFIG.twoStarThresholdPct) return 2;
  return 1;
}

export function computeQuestRank(stagesPassed: number, totalStages: number): string {
  if (totalStages > 0 && stagesPassed >= totalStages) return 'Mastery Champion';
  if (stagesPassed >= 3) return 'Systems Architect';
  if (stagesPassed >= 1) return 'Kernel Pathfinder';
  return 'OS Initiate';
}

export type QuestNodeState = 'perfect' | 'completed' | 'current' | 'locked';

export interface EvaluatedQuestStage {
  stage: QuestStageDefinition;
  state: QuestNodeState;
  unlockReason: string;
  progress?: QuestStageProgress;
}

export interface EvaluatedQuestUnit {
  unit: KnowledgeQuestUnit;
  moduleUnlocked: boolean;
  completedLessonsInModule: number;
  totalLessonsInModule: number;
  nextIncompleteLesson: OSLessonDefinition | null;
  stages: EvaluatedQuestStage[];
  stagesPassedCount: number;
  totalXpEarned: number;
  totalXpPossible: number;
  totalStarsEarned: number;
  totalStarsPossible: number;
  rank: string;
  isUnitCompleted: boolean;
}

export function evaluateModuleQuest(
  moduleDef: OSModuleDefinition,
  completedLessonIds: string[],
  questProgress: Record<string, QuestStageProgress>
): EvaluatedQuestUnit {
  const unit = OS_KNOWLEDGE_QUESTS[moduleDef.id];
  const completedLessonsInModule = moduleDef.lessons.filter((l) =>
    completedLessonIds.includes(l.id)
  ).length;
  const totalLessonsInModule = moduleDef.lessons.length;
  const nextIncompleteLesson =
    moduleDef.lessons.find((l) => !completedLessonIds.includes(l.id)) ?? null;

  const moduleUnlocked =
    !QUEST_CONFIG.requireModuleLessonsForQuestUnlock ||
    completedLessonsInModule >= totalLessonsInModule;

  let prevStagePassed = moduleUnlocked;
  let currentAssigned = false;

  const evaluatedStages: EvaluatedQuestStage[] = unit.stages.map((stage, idx) => {
    const rec = questProgress[stage.id];
    const isPassed = Boolean(rec?.passed);

    let state: QuestNodeState;
    let unlockReason = '';

    if (!moduleUnlocked) {
      state = 'locked';
      const remaining = Math.max(0, totalLessonsInModule - completedLessonsInModule);
      unlockReason = `Complete all ${totalLessonsInModule} module lessons (${remaining} remaining) to open Knowledge Quest.`;
    } else if (isPassed) {
      state = rec?.stars === 3 ? 'perfect' : 'completed';
    } else if (prevStagePassed && !currentAssigned) {
      state = 'current';
      currentAssigned = true;
    } else {
      state = 'locked';
      const prevStage = unit.stages[idx - 1];
      unlockReason = prevStage
        ? `Complete Stage ${prevStage.stageNumber} (${prevStage.displayName}) with at least ${QUEST_CONFIG.passThresholdPct}% accuracy.`
        : 'Complete prerequisite lessons to unlock.';
    }

    prevStagePassed = isPassed;

    return {
      stage,
      state,
      unlockReason,
      progress: rec,
    };
  });

  const stagesPassedCount = evaluatedStages.filter(
    (s) => s.state === 'completed' || s.state === 'perfect'
  ).length;
  const totalXpEarned = evaluatedStages.reduce(
    (sum, s) => sum + (s.progress?.xpAwarded ?? 0),
    0
  );
  const totalXpPossible = unit.stages.reduce((sum, s) => sum + s.xpReward, 0);
  const totalStarsEarned = evaluatedStages.reduce(
    (sum, s) => sum + (s.progress?.stars ?? 0),
    0
  );
  const totalStarsPossible = unit.stages.length * 3;
  const rank = computeQuestRank(stagesPassedCount, unit.stages.length);

  return {
    unit,
    moduleUnlocked,
    completedLessonsInModule,
    totalLessonsInModule,
    nextIncompleteLesson,
    stages: evaluatedStages,
    stagesPassedCount,
    totalXpEarned,
    totalXpPossible,
    totalStarsEarned,
    totalStarsPossible,
    rank,
    isUnitCompleted: stagesPassedCount === unit.stages.length,
  };
}
