import type { ComparisonEntry, GlossaryTerm } from '../types';

export const CORE_OS_GLOSSARY_TERMS: GlossaryTerm[] = [
  // Unit 01
  { term: 'Kernel', definition: 'The permanently resident core program managing CPU scheduling, memory, IPC, and hardware interrupts.', lessonId: 'os-u01-l01', unitId: 'unit-01-introduction' },
  { term: 'Multiprogramming', definition: 'Keeping multiple jobs in RAM so CPU switches immediately whenever the active job blocks on I/O.', lessonId: 'os-u01-l02', unitId: 'unit-01-introduction' },
  { term: 'Dual-Mode Operation', definition: 'Hardware Mode Bit distinguishing unprivileged User Mode (1) from unrestricted Kernel Mode (0).', lessonId: 'os-u01-l03', unitId: 'unit-01-introduction' },
  { term: 'System Call', definition: 'Controlled software trap allowing User Space code to request privileged kernel services safely.', lessonId: 'os-u01-l03', unitId: 'unit-01-introduction' },
  { term: 'Microkernel', definition: 'Minimalist kernel keeping IPC, basic scheduling, and low-level memory in Ring 0 while moving drivers to User Space.', lessonId: 'os-u01-l04', unitId: 'unit-01-introduction' },
  { term: 'Hypervisor (VMM)', definition: 'Virtualization layer multiplexing bare hardware (Type-1) or Host OS (Type-2) across isolated Guest VMs.', lessonId: 'os-u01-l05', unitId: 'unit-01-introduction' },
  // Unit 02
  { term: 'Process', definition: 'An active program in execution owning a PC, registers, open file handles, and isolated virtual address space.', lessonId: 'os-u02-l01', unitId: 'unit-02-process-management' },
  { term: 'Zombie Process', definition: 'Terminated child process whose memory is freed yet its PCB remains until parent reads exit status via wait().', lessonId: 'os-u02-l01', unitId: 'unit-02-process-management' },
  { term: 'Orphan Process', definition: 'Running child whose parent terminated before calling wait(), automatically adopted by init/systemd (PID 1).', lessonId: 'os-u02-l01', unitId: 'unit-02-process-management' },
  { term: 'Process Control Block (PCB)', definition: 'Kernel data structure storing PID, state, PC, registers, CR3 memory pointer, priority, and open FDs.', lessonId: 'os-u02-l03', unitId: 'unit-02-process-management' },
  { term: 'Context Switch', definition: 'Saving one process’s architectural state to its PCB and restoring another PCB’s state onto the CPU core.', lessonId: 'os-u02-l04', unitId: 'unit-02-process-management' },
  { term: 'Thread', definition: 'Lightweight CPU execution unit sharing Text/Data/Heap/Files within a process while keeping private PC, registers, and Stack.', lessonId: 'os-u02-l05', unitId: 'unit-02-process-management' },
  { term: 'Dispatcher', definition: 'Module that executes the Context Switch, resets Mode Bit to 1, and jumps to the selected PCB’s Program Counter.', lessonId: 'os-u02-l07', unitId: 'unit-02-process-management' },
  { term: 'Turnaround Time (TAT)', definition: 'Total interval from process Arrival Time to Completion Time: CT - AT.', lessonId: 'os-u02-l09', unitId: 'unit-02-process-management' },
  { term: 'Convoy Effect', definition: 'Performance degradation in FCFS when many short I/O-bound processes stall behind one long CPU-bound process.', lessonId: 'os-u02-l10', unitId: 'unit-02-process-management' },
  { term: 'Processor Affinity', definition: 'Tendency (Soft) or strict binding (Hard) keeping a thread scheduled on the same core to preserve warm caches.', lessonId: 'os-u02-l14', unitId: 'unit-02-process-management' },
  { term: 'Earliest Deadline First (EDF)', definition: 'Dynamic real-time scheduler prioritizing whichever ready job has the nearest absolute deadline (100% bound).', lessonId: 'os-u02-l15', unitId: 'unit-02-process-management' },
  // Unit 03
  { term: 'Race Condition', definition: 'Defect where concurrent execution outcomes depend arbitrarily on scheduling order across shared mutable memory.', lessonId: 'os-u03-l01', unitId: 'unit-03-ipc' },
  { term: 'Critical Section', definition: 'Code block accessing shared mutable resources where Mutual Exclusion, Progress, and Bounded Waiting must hold.', lessonId: 'os-u03-l01', unitId: 'unit-03-ipc' },
  { term: 'CompareAndSwap (CAS)', definition: 'Atomic hardware instruction updating a target word only if it matches an expected old value.', lessonId: 'os-u03-l02', unitId: 'unit-03-ipc' },
  { term: "Peterson's Algorithm", definition: '2-process software mutual exclusion using flag[2] and turn satisfying ME, Progress, and Bounded Waiting.', lessonId: 'os-u03-l03', unitId: 'unit-03-ipc' },
  { term: 'Semaphore', definition: 'Atomic synchronization counter accessed strictly via wait(P) and signal(V) preventing busy-wait and lost wakeups.', lessonId: 'os-u03-l05', unitId: 'unit-03-ipc' },
  { term: 'Monitor', definition: 'Language-level synchronization construct allowing 1 active thread inside with condition queues (x.wait / x.signal).', lessonId: 'os-u03-l06', unitId: 'unit-03-ipc' },
  // Unit 04
  { term: 'Deadlock', definition: 'Permanent stall where every process in a set awaits an event triggerable solely by another blocked process in the set.', lessonId: 'os-u04-l01', unitId: 'unit-04-deadlocks' },
  { term: 'Resource Allocation Graph', definition: 'Directed bipartite graph mapping request (P->R) and assignment (R->P) edges to diagnose deadlock cycles.', lessonId: 'os-u04-l01', unitId: 'unit-04-deadlocks' },
  { term: 'Safe State', definition: 'Resource state permitting at least one finishing sequence <P1..Pn> satisfying all max claims without deadlock.', lessonId: 'os-u04-l03', unitId: 'unit-04-deadlocks' },
  { term: 'Wait-For Graph', definition: 'Single-instance collapsed graph where edge Pi -> Pj exists iff Pi waits for a resource held by Pj.', lessonId: 'os-u04-l04', unitId: 'unit-04-deadlocks' },
  // Unit 05
  { term: 'MMU (Memory-Management Unit)', definition: 'Hardware device dynamically translating CPU Logical Addresses into Physical RAM Addresses at runtime.', lessonId: 'os-u05-l01', unitId: 'unit-05-memory-management' },
  { term: 'External Fragmentation', definition: 'Wasted unallocated RAM scattered in small disconnected holes between variable partitions.', lessonId: 'os-u05-l04', unitId: 'unit-05-memory-management' },
  { term: 'Internal Fragmentation', definition: 'Unused memory trapped inside a fixed-size allocated partition or final page frame.', lessonId: 'os-u05-l04', unitId: 'unit-05-memory-management' },
  { term: 'Translation Lookaside Buffer (TLB)', definition: 'Fast associative hardware cache inside the MMU holding hot (Page -> Frame) translations.', lessonId: 'os-u05-l06', unitId: 'unit-05-memory-management' },
  { term: 'Demand Paging', definition: 'Virtual memory technique loading pages into RAM frames lazily only when referenced (page fault trap).', lessonId: 'os-u05-l07', unitId: 'unit-05-memory-management' },
  { term: 'Dirty Bit (M)', definition: 'PTE hardware flag marked 1 upon memory write; clean victims (M=0) skip swap disk writeback.', lessonId: 'os-u05-l08', unitId: 'unit-05-memory-management' },
  { term: 'Thrashing', definition: 'Collapse in CPU throughput when total Working Set demand exceeds physical RAM frames causing constant paging.', lessonId: 'os-u05-l08', unitId: 'unit-05-memory-management' },
  { term: "Belady's Anomaly", definition: 'Counterintuitive FIFO anomaly where allocating MORE physical frames increases total Page Faults.', lessonId: 'os-u05-l09', unitId: 'unit-05-memory-management' },
  // Unit 06
  { term: 'Direct Memory Access (DMA)', definition: 'Hardware controller transferring bulk peripheral blocks straight to/from RAM with a single completion IRQ.', lessonId: 'os-u06-l02', unitId: 'unit-06-io-file-management' },
  { term: 'Seek Time', definition: 'Mechanical latency moving the HDD disk arm radially across cylinders—the dominant component of disk I/O delay.', lessonId: 'os-u06-l05', unitId: 'unit-06-io-file-management' },
  { term: 'C-SCAN', definition: 'Circular Elevator disk scheduling sweeping actively in 1 direction and jumping back to track 0 for uniform wait times.', lessonId: 'os-u06-l07', unitId: 'unit-06-io-file-management' },
  { term: 'inode (File Control Block)', definition: 'On-disk UNIX metadata structure holding permissions, owner, timestamps, size, and data block pointers.', lessonId: 'os-u06-l09', unitId: 'unit-06-io-file-management' },
  { term: 'Bit Vector (Bitmap)', definition: 'Free-space array storing 1 bit per disk block (1=Free, 0=Allocated) for rapid bit-scan allocation.', lessonId: 'os-u06-l11', unitId: 'unit-06-io-file-management' },
];

export const COMPARISONS_BY_LESSON: Record<string, ComparisonEntry[]> = {
  'os-u01-l04': [
    {
      title: 'Monolithic Kernel vs. Microkernel',
      leftHeading: 'Monolithic Kernel (Linux)',
      rightHeading: 'Microkernel (Mach / QNX)',
      rows: [
        { aspect: 'Driver / FS Location', left: 'Inside Ring 0 Kernel Space', right: 'Isolated User-Space Servers' },
        { aspect: 'Call Speed', left: 'Fast direct C function calls', right: 'Slower IPC message passing' },
        { aspect: 'Fault Isolation', left: 'Buggy driver risks Kernel Panic', right: 'User server crash restarts cleanly' },
      ],
    },
  ],
  'os-u01-l05': [
    {
      title: 'Type-1 Bare-Metal vs. Type-2 Hosted Hypervisor',
      leftHeading: 'Type-1 (ESXi / KVM / Xen)',
      rightHeading: 'Type-2 (VirtualBox / VMware Desktop)',
      rows: [
        { aspect: 'Execution Layer', left: 'Directly on bare hardware', right: 'Process inside Host OS' },
        { aspect: 'Performance', left: 'Near-native cloud efficiency', right: 'Adds Host OS scheduling/I/O hop' },
      ],
    },
  ],
  'os-u02-l01': [
    {
      title: 'Orphan vs. Zombie Process',
      leftHeading: 'Orphan Process',
      rightHeading: 'Zombie Process (Z)',
      rows: [
        { aspect: 'Who Exited First?', left: 'Parent died before child', right: 'Child exited, parent still alive without wait()' },
        { aspect: 'OS Resolution', left: 'Adopted immediately by init (PID 1)', right: 'Holds PCB exit status slot until reaped' },
      ],
    },
  ],
  'os-u02-l05': [
    {
      title: 'Process vs. Thread (Inside Same Process)',
      leftHeading: 'Process',
      rightHeading: 'Thread (LWP)',
      rows: [
        { aspect: 'Address Space', left: 'Isolated private memory', right: 'Shared Code, Data, Heap & Open FDs' },
        { aspect: 'Context Switch Cost', left: 'Heavy (CR3 + TLB flush)', right: 'Fast (Registers, PC, Stack only)' },
      ],
    },
  ],
  'os-u02-l06': [
    {
      title: 'User-Level Threads (ULT) vs. Kernel-Level Threads (KLT)',
      leftHeading: 'User-Level Threads',
      rightHeading: 'Kernel-Level Threads',
      rows: [
        { aspect: 'Switch Speed', left: 'Zero trap cost (user space)', right: 'System call trap overhead' },
        { aspect: 'Blocking Syscall', left: 'Blocks entire process!', right: 'Other sibling threads continue' },
        { aspect: 'Multicore SMP', left: 'No parallel execution', right: 'True multi-core parallelism' },
      ],
    },
  ],
  'os-u02-l15': [
    {
      title: 'Rate Monotonic (RM) vs. Earliest Deadline First (EDF)',
      leftHeading: 'Rate Monotonic (RM)',
      rightHeading: 'Earliest Deadline First (EDF)',
      rows: [
        { aspect: 'Priority Assignment', left: 'Static (inversely proportional to Period)', right: 'Dynamic (nearest absolute deadline wins)' },
        { aspect: 'Utilization Bound', left: 'n(2^(1/n)-1) -> ~69.3% asymptote', right: '100% single-core theoretical bound' },
      ],
    },
  ],
  'os-u03-l06': [
    {
      title: 'Hoare vs. Mesa Monitor Signaling Semantics',
      leftHeading: 'Hoare Semantics',
      rightHeading: 'Mesa Semantics (Java / POSIX)',
      rows: [
        { aspect: 'Who Runs on signal()?', left: 'Waiter immediately (signaler yields)', right: 'Signaler finishes; waiter re-queues' },
        { aspect: 'Wait Loop Pattern', left: 'if (!ready) wait(); suffices', right: 'while (!ready) wait(); MANDATORY' },
      ],
    },
  ],
  'os-u05-l03': [
    {
      title: 'Fixed Partitioning (MFT) vs. Variable Partitioning (MVT)',
      leftHeading: 'Fixed Partitioning',
      rightHeading: 'Variable Partitioning',
      rows: [
        { aspect: 'Primary Fragmentation', left: 'Internal Fragmentation', right: 'External Fragmentation' },
        { aspect: 'Multiprogramming Limit', left: 'Hard-capped at N boot slots', right: 'Flexible until RAM fills' },
      ],
    },
  ],
  'os-u06-l09': [
    {
      title: 'Hard Link vs. Symbolic (Soft) Link',
      leftHeading: 'Hard Link',
      rightHeading: 'Symbolic Link',
      rows: [
        { aspect: 'Target', left: 'Points directly to same inode #', right: 'Stores target pathname string' },
        { aspect: 'Delete Original?', left: 'Data stays alive while link count > 0', right: 'Becomes dangling/broken pointer' },
        { aspect: 'Cross Filesystem?', left: 'No (same partition only)', right: 'Yes (crosses partitions/NFS)' },
      ],
    },
  ],
  'os-u06-l10': [
    {
      title: 'File Allocation Strategies',
      leftHeading: 'Contiguous / Linked',
      rightHeading: 'Indexed (UNIX i-node)',
      rows: [
        { aspect: 'Random Access', left: 'Contiguous O(1) | Linked O(n)', right: 'Direct O(1) via Index Block / Indirect levels' },
        { aspect: 'Fragmentation', left: 'Contiguous = External | Linked = Zero', right: 'Zero External Fragmentation' },
      ],
    },
  ],
};

export const FORMULAS_AND_PITFALLS_BY_LESSON: Record<string, string[]> = {
  'os-u02-l09': [
    'TAT = Completion Time (CT) - Arrival Time (AT)',
    'WT = TAT - Burst Time (BT) | RT = First CPU Start - AT',
    'Pitfall: Waiting Time NEVER includes I/O wait bursts, only Ready Queue waiting.',
  ],
  'os-u02-l11': [
    'Exponential Averaging Burst Prediction: tau_{n+1} = alpha * t_n + (1 - alpha) * tau_n',
    'Pitfall: Always verify preemption at arrival times in SRTF using remaining burst, not total initial burst.',
  ],
  'os-u02-l15': [
    'CPU Utilization: U = Sum(C_i / P_i) <= 1.0 | RM Bound: n * (2^(1/n) - 1)',
  ],
  'os-u03-l05': [
    'Pitfall: Always call wait(empty)/wait(full) BEFORE wait(mutex) in Producer-Consumer to prevent buffer-full Deadlock.',
    'In blocking semaphores, negative S.value = exact count of sleeping processes (|-k|).',
  ],
  'os-u04-l03': [
    'Banker Safety Check: Need[i] = Max[i] - Allocation[i]; find Finish[i]==false & Need[i] <= Work -> Work += Allocation[i].',
    'Request Verification Order: (1) Request <= Need -> (2) Request <= Available -> (3) Pretend + Safety Check.',
  ],
  'os-u05-l05': [
    'Page Offset bits d = log2(PageSize); Physical Address = (Frame * PageSize) + Offset.',
    'Pitfall: Page size ALWAYS equals physical Frame size.',
  ],
  'os-u05-l06': [
    'TLB EAT = alpha * (T_tlb + T_ram) + (1 - alpha) * (T_tlb + 2 * T_ram).',
  ],
  'os-u05-l08': [
    'Page-Fault EAT = (1 - p) * ma + p * PageFaultServiceTime.',
    'Pitfall: Even p = 0.001 slows access ~40x; keep Working Set D = Sum(WSS_i) <= physical frames m.',
  ],
  'os-u06-l05': [
    'Disk Access Time = Seek Time + Avg Rotational Latency (0.5 * 60 / RPM sec) + Transfer Time.',
  ],
  'os-u06-l10': [
    'Max UNIX i-node Size = (Direct + Single + Double + Triple Indirect Blocks) * BlockSize.',
  ],
  'os-u06-l11': [
    'Bitmap Size (bytes) = Total Disk Blocks / 8; Block # = (BitsPerWord * ZeroWords) + First1BitOffset.',
  ],
};
