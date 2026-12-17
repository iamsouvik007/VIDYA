import React from 'react';
import { Layers } from 'lucide-react';
import type { VisualComponentId } from '../../content/operating-systems/types';

interface DiagramSpec {
  title: string;
  caption: string;
  accent: string;
  render: () => React.ReactNode;
}

function SvgBox({
  x,
  y,
  w,
  h,
  title,
  sub,
  stroke = '#20C9B7',
  fill = '#142021',
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  stroke?: string;
  fill?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={fill} stroke={stroke} strokeWidth={1.5} />
      <text
        x={x + w / 2}
        y={y + (sub ? h / 2 - 4 : h / 2 + 4)}
        textAnchor="middle"
        fill="#F5F7F7"
        fontSize={12}
        fontWeight={600}
      >
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fill="#A3B1B0" fontSize={10}>
          {sub}
        </text>
      )}
    </g>
  );
}

function ArrowDefs() {
  return (
    <defs>
      <marker id="arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#20C9B7" />
      </marker>
      <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#F4A261" />
      </marker>
      <marker id="arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#FB7185" />
      </marker>
    </defs>
  );
}

const DIAGRAMS: Record<VisualComponentId, DiagramSpec> = {
  'os-generations-timeline': {
    title: 'Four Generations of Operating Systems',
    caption: 'Hardware advances (vacuum tubes -> transistors -> ICs -> VLSI) drove OS scheduling & virtualization.',
    accent: '#20C9B7',
    render: () => (
      <svg viewBox="0 0 680 150" className="w-full">
        <ArrowDefs />
        <line x1={55} y1={72} x2={625} y2={72} stroke="#20C9B7" strokeWidth={2} strokeDasharray="4 4" />
        <SvgBox x={20} y={24} w={145} h={92} title="1st Gen (1945–55)" sub="Vacuum Tubes | No OS" stroke="#748483" />
        <SvgBox x={185} y={24} w={145} h={92} title="2nd Gen (1955–65)" sub="Transistors | Batch OS" stroke="#38BDF8" />
        <SvgBox x={350} y={24} w={145} h={92} title="3rd Gen (1965–80)" sub="ICs | Multiprogramming" stroke="#A78BFA" />
        <SvgBox x={515} y={24} w={145} h={92} title="4th Gen (1980+)" sub="VLSI | PC, Mobile & Cloud" stroke="#20C9B7" />
      </svg>
    ),
  },
  'os-architecture-layers': {
    title: 'Layered Computer System Abstract View',
    caption: 'OS mediates cleanly between user programs and shared hardware devices.',
    accent: '#38BDF8',
    render: () => (
      <svg viewBox="0 0 620 210" className="w-full">
        <SvgBox x={60} y={14} w={500} h={38} title="Users & System Applications (Compilers, Browsers, Databases)" stroke="#A78BFA" />
        <SvgBox x={90} y={62} w={440} h={38} title="Operating System Kernel (Scheduling, Memory, FS, IPC)" stroke="#20C9B7" fill="#132A2C" />
        <SvgBox x={120} y={110} w={380} h={38} title="System Libraries & Shell / CLI / GUI" stroke="#38BDF8" />
        <SvgBox x={150} y={158} w={320} h={38} title="Physical Hardware (CPU Cores, MMU/RAM, SSD, NIC)" stroke="#F4A261" />
      </svg>
    ),
  },
  'syscall-flow': {
    title: 'Dual-Mode System Call Execution Flow',
    caption: 'User Mode (Mode Bit = 1) enters Kernel Mode (Mode Bit = 0) only via controlled hardware trap.',
    accent: '#20C9B7',
    render: () => (
      <svg viewBox="0 0 640 185" className="w-full">
        <ArrowDefs />
        <rect x={16} y={14} width={608} height={68} rx={12} fill="#101819" stroke="#38BDF8" strokeDasharray="5 3" />
        <text x={32} y={32} fill="#38BDF8" fontSize={11} fontWeight={700}>USER MODE (Mode Bit = 1)</text>
        <SvgBox x={36} y={40} w={170} h={34} title="App: read(fd, buf, n)" stroke="#38BDF8" />
        <SvgBox x={430} y={40} w={170} h={34} title="Resume Next Instruction" stroke="#34D399" />

        <rect x={16} y={102} width={608} height={70} rx={12} fill="#112224" stroke="#20C9B7" />
        <text x={32} y={120} fill="#20C9B7" fontSize={11} fontWeight={700}>KERNEL MODE (Mode Bit = 0)</text>
        <SvgBox x={180} y={128} w={280} h={34} title="IVT Trap Dispatch -> Validate -> Execute Driver" stroke="#20C9B7" />

        <line x1={120} y1={74} x2={220} y2={128} stroke="#F4A261" strokeWidth={2} markerEnd="url(#arr-amber)" />
        <text x={115} y={97} fill="#F4A261" fontSize={10}>trap (0 &rarr; kernel)</text>
        <line x1={420} y1={128} x2={510} y2={74} stroke="#20C9B7" strokeWidth={2} markerEnd="url(#arr-teal)" />
        <text x={472} y={97} fill="#34D399" fontSize={10}>iret (1 &rarr; user)</text>
      </svg>
    ),
  },
  'os-structures-compare': {
    title: 'Monolithic vs. Layered vs. Microkernel Architecture',
    caption: 'Trade-off between direct intra-kernel speed and user-space fault isolation.',
    accent: '#A78BFA',
    render: () => (
      <svg viewBox="0 0 660 190" className="w-full">
        <SvgBox x={18} y={14} w={195} h={160} title="Monolithic (Linux)" sub="FS + Drivers + IPC in Ring 0" stroke="#20C9B7" />
        <SvgBox x={34} y={115} w={163} h={42} title="Fast Function Calls" sub="1 crash = Kernel Panic" stroke="#34D399" fill="#0D1618" />

        <SvgBox x={232} y={14} w={195} h={160} title="Layered (THE / OS/2)" sub="Layer i calls Layer i-1 only" stroke="#38BDF8" />
        <SvgBox x={248} y={115} w={163} h={42} title="Clean Ordering" sub="Layer boundary overhead" stroke="#38BDF8" fill="#0D1618" />

        <SvgBox x={446} y={14} w={195} h={160} title="Microkernel (Mach/QNX)" sub="Minimal Kernel + IPC" stroke="#A78BFA" />
        <SvgBox x={462} y={115} w={163} h={42} title="Drivers in User Space" sub="High isolation, IPC cost" stroke="#F4A261" fill="#0D1618" />
      </svg>
    ),
  },
  'virtual-machine-arch': {
    title: 'Type-1 (Bare-Metal) vs. Type-2 (Hosted) Hypervisors',
    caption: 'VMM multiplexes physical CPU, RAM, and I/O across isolated Guest OS instances.',
    accent: '#A78BFA',
    render: () => (
      <svg viewBox="0 0 650 185" className="w-full">
        <SvgBox x={20} y={18} w={140} h={44} title="Guest VM 1" sub="Linux + Apps" stroke="#38BDF8" />
        <SvgBox x={170} y={18} w={140} h={44} title="Guest VM 2" sub="Windows + Apps" stroke="#A78BFA" />
        <SvgBox x={20} y={74} w={290} h={42} title="Type-1 Hypervisor (ESXi / KVM / Xen)" stroke="#20C9B7" fill="#112224" />
        <SvgBox x={20} y={128} w={290} h={40} title="Bare-Metal Hardware" stroke="#F4A261" />

        <SvgBox x={340} y={14} w={290} h={34} title="Guest VM (VirtualBox / VMware)" stroke="#38BDF8" />
        <SvgBox x={340} y={56} w={290} h={34} title="Type-2 Hosted Hypervisor" stroke="#A78BFA" />
        <SvgBox x={340} y={98} w={290} h={34} title="Host Operating System" stroke="#20C9B7" fill="#112224" />
        <SvgBox x={340} y={140} w={290} h={32} title="Physical Hardware" stroke="#F4A261" />
      </svg>
    ),
  },
  'unix-vs-windows': {
    title: 'UNIX/POSIX vs. Windows Hybrid Kernel Design',
    caption: 'Everything-is-a-file VFS model vs. object-based Win32 subsystem architecture.',
    accent: '#38BDF8',
    render: () => (
      <svg viewBox="0 0 640 165" className="w-full">
        <SvgBox x={20} y={20} w={280} h={125} title="UNIX / Linux" sub="POSIX fork()+exec() | Inodes | Monolithic Modules" stroke="#20C9B7" />
        <SvgBox x={340} y={20} w={280} h={125} title="Windows NT" sub="Hybrid Kernel | Object Manager | CreateProcess() | NTFS" stroke="#38BDF8" />
      </svg>
    ),
  },
  'process-states-7': {
    title: '7-State Process Lifecycle (With Suspend States)',
    caption: 'Note: Waiting/Blocked transitions to Ready upon I/O completion—never straight to Running.',
    accent: '#20C9B7',
    render: () => (
      <svg viewBox="0 0 680 220" className="w-full">
        <ArrowDefs />
        <SvgBox x={20} y={32} w={95} h={42} title="New" stroke="#748483" />
        <SvgBox x={160} y={32} w={110} h={42} title="Ready" stroke="#38BDF8" />
        <SvgBox x={340} y={32} w={115} h={42} title="Running" stroke="#20C9B7" fill="#11292B" />
        <SvgBox x={530} y={32} w={120} h={42} title="Terminated" stroke="#34D399" />
        <SvgBox x={245} y={118} w={135} h={42} title="Waiting / Blocked" stroke="#F4A261" />
        <SvgBox x={125} y={170} w={145} h={38} title="Ready Suspend" stroke="#A78BFA" />
        <SvgBox x={370} y={170} w={155} h={38} title="Blocked Suspend" stroke="#FB7185" />

        <line x1={115} y1={53} x2={160} y2={53} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={270} y1={45} x2={340} y2={45} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={340} y1={62} x2={270} y2={62} stroke="#F4A261" strokeWidth={1.6} markerEnd="url(#arr-amber)" />
        <line x1={455} y1={53} x2={530} y2={53} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={380} y1={74} x2={335} y2={118} stroke="#F4A261" strokeWidth={1.6} markerEnd="url(#arr-amber)" />
        <line x1={265} y1={118} x2={215} y2={74} stroke="#20C9B7" strokeWidth={1.6} markerEnd="url(#arr-teal)" />
        <line x1={198} y1={74} x2={198} y2={170} stroke="#A78BFA" strokeWidth={1.4} strokeDasharray="3 3" />
        <line x1={370} y1={189} x2={270} y2={189} stroke="#20C9B7" strokeWidth={1.5} markerEnd="url(#arr-teal)" />
      </svg>
    ),
  },
  'pcb-anatomy': {
    title: 'Process Control Block (PCB) & Virtual Address Space',
    caption: 'Kernel holds metadata in the PCB while user process space splits Text, Data, Heap (up), Stack (down).',
    accent: '#20C9B7',
    render: () => (
      <svg viewBox="0 0 660 190" className="w-full">
        <SvgBox x={20} y={18} w={290} h={155} title="Kernel PCB (task_struct)" sub="PID/PPID | State | PC | Registers | CR3 | Open FDs" stroke="#20C9B7" />
        <SvgBox x={350} y={18} w={290} h={34} title="Stack (Local vars, grows downward)" stroke="#FB7185" />
        <SvgBox x={350} y={62} w={290} h={28} title="Free Address Gap" stroke="#334155" fill="#080D0E" />
        <SvgBox x={350} y={100} w={290} h={34} title="Heap (malloc/new, grows upward)" stroke="#38BDF8" />
        <SvgBox x={350} y={142} w={290} h={32} title="Text (Code) & Static Data Segments" stroke="#34D399" />
      </svg>
    ),
  },
  'context-switch-seq': {
    title: 'CPU Context Switch Between P0 and P1',
    caption: 'Kernel saves P0 hardware state into PCB_0 and restores PCB_1 before P1 resumes.',
    accent: '#F4A261',
    render: () => (
      <svg viewBox="0 0 660 165" className="w-full">
        <ArrowDefs />
        <SvgBox x={20} y={20} w={135} h={45} title="P0 Executing" stroke="#38BDF8" />
        <SvgBox x={175} y={65} w={150} h={45} title="Save State -> PCB0" sub="Kernel Overhead" stroke="#F4A261" />
        <SvgBox x={345} y={65} w={150} h={45} title="Load PCB1 -> CPU" sub="Reload Registers + CR3" stroke="#A78BFA" />
        <SvgBox x={515} y={108} w={125} h={45} title="P1 Executing" stroke="#34D399" />
        <line x1={155} y1={42} x2={175} y2={85} stroke="#F4A261" strokeWidth={1.8} markerEnd="url(#arr-amber)" />
        <line x1={325} y1={87} x2={345} y2={87} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={495} y1={87} x2={515} y2={130} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
      </svg>
    ),
  },
  'process-vs-thread': {
    title: 'Single-Threaded vs. Multi-Threaded Process',
    caption: 'Threads share Code, Data, Heap & Files while preserving private PC, Registers, and Stack.',
    accent: '#34D399',
    render: () => (
      <svg viewBox="0 0 660 175" className="w-full">
        <SvgBox x={20} y={18} w={280} h={138} title="Single-Threaded Process" sub="1 Code/Data/Files + 1 Stack & 1 PC" stroke="#748483" />
        <rect x={340} y={18} width={300} height={138} rx={12} fill="#101819" stroke="#20C9B7" strokeWidth={1.5} />
        <text x={490} y={38} textAnchor="middle" fill="#36E0CC" fontSize={12} fontWeight={700}>Multi-Threaded Process</text>
        <SvgBox x={358} y={50} w={264} h={34} title="Shared: Code, Data, Heap & Open Files" stroke="#38BDF8" />
        <SvgBox x={358} y={96} w={82} h={46} title="T1" sub="PC+Stack" stroke="#34D399" />
        <SvgBox x={449} y={96} w={82} h={46} title="T2" sub="PC+Stack" stroke="#A78BFA" />
        <SvgBox x={540} y={96} w={82} h={46} title="T3" sub="PC+Stack" stroke="#F4A261" />
      </svg>
    ),
  },
  'ult-vs-klt': {
    title: 'User-Level Threads (ULT) vs. Kernel-Level Threads (KLT)',
    caption: 'Kernel schedules KLTs individually across cores, whereas ULTs live transparently in user space.',
    accent: '#A78BFA',
    render: () => (
      <svg viewBox="0 0 650 170" className="w-full">
        <SvgBox x={20} y={20} w={290} h={60} title="User-Space Thread Library (ULT)" sub="Zero trap switching; blocking syscall stalls all" stroke="#A78BFA" />
        <SvgBox x={20} y={96} w={290} h={54} title="Kernel Sees 1 Process Only" stroke="#748483" />
        <SvgBox x={340} y={20} w={290} h={60} title="Kernel-Level Threads (KLT)" sub="True multicore parallelism; independent blocking" stroke="#20C9B7" />
        <SvgBox x={340} y={96} w={290} h={54} title="Kernel Schedules Each KLT Directly" stroke="#34D399" />
      </svg>
    ),
  },
  'multithreading-models': {
    title: 'Multithreading Mapping Models (N:1, 1:1, M:N)',
    caption: 'Modern OS kernels standardize on 1:1 (Linux/Windows), while language runtimes often layer M:N.',
    accent: '#38BDF8',
    render: () => (
      <svg viewBox="0 0 660 165" className="w-full">
        <SvgBox x={18} y={20} w={196} h={125} title="Many-to-One (N:1)" sub="Many User -> 1 Kernel | No SMP" stroke="#FB7185" />
        <SvgBox x={232} y={20} w={196} h={125} title="One-to-One (1:1)" sub="Each User -> 1 Kernel | Max SMP" stroke="#34D399" />
        <SvgBox x={446} y={20} w={196} h={125} title="Many-to-Many (M:N)" sub="M User multiplexed onto N Kernel" stroke="#A78BFA" />
      </svg>
    ),
  },
  'scheduler-queues': {
    title: 'Queuing Diagram & Long/Short/Medium-Term Schedulers',
    caption: 'PCBs migrate via linked-list pointers across Ready, CPU, Swap-Out, and Device Waiting Queues.',
    accent: '#20C9B7',
    render: () => (
      <svg viewBox="0 0 660 180" className="w-full">
        <ArrowDefs />
        <SvgBox x={20} y={22} w={140} h={48} title="Long-Term (Job)" sub="New -> Ready RAM" stroke="#A78BFA" />
        <SvgBox x={195} y={22} w={155} h={48} title="Ready Queue" sub="Short-Term Picks Next" stroke="#38BDF8" />
        <SvgBox x={390} y={22} w={130} h={48} title="CPU Core" sub="Dispatcher Exec" stroke="#20C9B7" fill="#11292B" />
        <SvgBox x={545} y={22} w={95} h={48} title="Exit" stroke="#34D399" />
        <SvgBox x={210} y={112} w={250} h={46} title="I/O Device Queues & Time Slice Feedback" sub="Medium-Term Swapper manages RAM overload" stroke="#F4A261" />
        <line x1={160} y1={46} x2={195} y2={46} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={350} y1={46} x2={390} y2={46} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={520} y1={46} x2={545} y2={46} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={455} y1={70} x2={410} y2={112} stroke="#F4A261" strokeWidth={1.6} markerEnd="url(#arr-amber)" />
        <line x1={260} y1={112} x2={260} y2={70} stroke="#20C9B7" strokeWidth={1.6} markerEnd="url(#arr-teal)" />
      </svg>
    ),
  },
  'preemptive-compare': {
    title: 'Preemptive vs. Non-Preemptive Decision Boundaries',
    caption: 'Non-preemptive waits for Yield/Exit; Preemptive interrupts mid-burst on timers or shorter arrivals.',
    accent: '#F4A261',
    render: () => (
      <svg viewBox="0 0 640 160" className="w-full">
        <SvgBox x={20} y={20} w={285} h={120} title="Non-Preemptive (FCFS / SJF)" sub="Decisions ONLY on I/O Block (#1) or Exit (#4)" stroke="#38BDF8" />
        <SvgBox x={335} y={20} w={285} h={120} title="Preemptive (SRTF / Round Robin)" sub="Uses ALL 4 events incl. Timer (#2) & Wakeup (#3)" stroke="#20C9B7" />
      </svg>
    ),
  },
  'multiprocessor-scheduling': {
    title: 'SMP Per-Core Queues, Processor Affinity & Load Balancing',
    caption: 'Push & Pull migration keep cores utilized while Soft/Hard Affinity preserves warm L1/L2 caches.',
    accent: '#34D399',
    render: () => (
      <svg viewBox="0 0 660 165" className="w-full">
        <ArrowDefs />
        <SvgBox x={30} y={24} w={175} h={115} title="Core 0 + Warm L1/L2" sub="Private Queue: P1, P2, P5" stroke="#20C9B7" />
        <SvgBox x={455} y={24} w={175} h={115} title="Core 1 + Warm L1/L2" sub="Idle / Light Queue" stroke="#38BDF8" />
        <SvgBox x={235} y={50} w={190} h={62} title="Push / Pull Migration" sub="NUMA-aware Load Balancer" stroke="#A78BFA" />
        <line x1={205} y1={81} x2={235} y2={81} stroke="#F4A261" strokeWidth={1.8} markerEnd="url(#arr-amber)" />
        <line x1={425} y1={81} x2={455} y2={81} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
      </svg>
    ),
  },
  'realtime-rm-edf': {
    title: 'Real-Time Deadlines: RM (Static) vs. EDF (Dynamic)',
    caption: 'At t=50, EDF keeps T2 running because its deadline (80) beats T1’s next deadline (100).',
    accent: '#FB7185',
    render: () => (
      <svg viewBox="0 0 650 155" className="w-full">
        <SvgBox x={20} y={18} w={295} h={118} title="Rate Monotonic (RM)" sub="Static Prio ∝ 1/Period | Bound ~69.3% (misses T2 at t=80)" stroke="#FB7185" />
        <SvgBox x={335} y={18} w={295} h={118} title="Earliest Deadline First (EDF)" sub="Dynamic Nearest Deadline | Up to 100% CPU Met!" stroke="#34D399" />
      </svg>
    ),
  },
  'critical-section-race': {
    title: 'Race Condition Lost Update vs. Mutual Exclusion',
    caption: 'Non-atomic load-add-store steps interleave across threads unless guarded inside a Critical Section.',
    accent: '#FB7185',
    render: () => (
      <svg viewBox="0 0 650 165" className="w-full">
        <SvgBox x={20} y={20} w={290} h={125} title="Unsafe Interleaving (Race)" sub="T1 reads 5 -> T2 reads 5, writes 4 -> T1 writes 6!" stroke="#FB7185" />
        <SvgBox x={340} y={20} w={290} h={125} title="Critical Section Guard (TSL / CAS)" sub="Entry Lock -> Exclusive CS -> Exit Unlock" stroke="#34D399" />
      </svg>
    ),
  },
  'peterson-trace': {
    title: "Peterson's 2-Process Protocol (flag[] + turn)",
    caption: 'Setting flag[i]=true announces intent; yielding turn=j prevents both threads blocking or colliding.',
    accent: '#A78BFA',
    render: () => (
      <svg viewBox="0 0 640 160" className="w-full">
        <SvgBox x={20} y={22} w={180} h={115} title="1. flag[i] = true" sub="Declare intent to enter" stroke="#38BDF8" />
        <SvgBox x={230} y={22} w={180} h={115} title="2. turn = j" sub="Polite tie-break handoff" stroke="#A78BFA" />
        <SvgBox x={440} y={22} w={180} h={115} title="3. Verify ME+Prog+BW" sub="Spin only if flag[j] && turn==j" stroke="#34D399" />
      </svg>
    ),
  },
  'producer-consumer-sem': {
    title: 'Bounded-Buffer Synchronization with 3 Semaphores',
    caption: 'empty=N, full=0, mutex=1 prevent overflow, underflow, and lost wakeups atomically.',
    accent: '#20C9B7',
    render: () => (
      <svg viewBox="0 0 660 165" className="w-full">
        <ArrowDefs />
        <SvgBox x={20} y={28} w={175} h={108} title="Producer" sub="wait(empty) -> wait(mutex) -> write" stroke="#38BDF8" />
        <SvgBox x={235} y={40} w={190} h={84} title="Circular Buffer[0..N-1]" sub="Protected by mutex = 1" stroke="#20C9B7" fill="#11292B" />
        <SvgBox x={465} y={28} w={175} h={108} title="Consumer" sub="wait(full) -> wait(mutex) -> read" stroke="#34D399" />
        <line x1={195} y1={82} x2={235} y2={82} stroke="#20C9B7" strokeWidth={2} markerEnd="url(#arr-teal)" />
        <line x1={425} y1={82} x2={465} y2={82} stroke="#20C9B7" strokeWidth={2} markerEnd="url(#arr-teal)" />
      </svg>
    ),
  },
  'semaphore-internals': {
    title: 'Blocking Semaphore Structure (No Busy-Waiting)',
    caption: 'Negative value magnitude |-k| equals exact count of PCBs sleeping in the semaphore waiting queue.',
    accent: '#34D399',
    render: () => (
      <svg viewBox="0 0 640 160" className="w-full">
        <SvgBox x={20} y={25} w={270} h={110} title="wait(S) [P]" sub="S.value-- ; if (S.value < 0) block() into S.list" stroke="#F4A261" />
        <SvgBox x={350} y={25} w={270} h={110} title="signal(S) [V]" sub="S.value++ ; if (S.value <= 0) wakeup(pcb from S.list)" stroke="#34D399" />
      </svg>
    ),
  },
  'monitors-message-passing': {
    title: 'Monitor Encapsulation vs. Message Passing',
    caption: 'Monitors permit only 1 active thread inside; Condition Variables (x.wait / x.signal) release & sleep.',
    accent: '#A78BFA',
    render: () => (
      <svg viewBox="0 0 650 165" className="w-full">
        <SvgBox x={20} y={20} w={305} h={125} title="Monitor Construct" sub="Entry Queue -> Shared Data + Cond Queues (Hoare/Mesa)" stroke="#A78BFA" />
        <SvgBox x={345} y={20} w={285} h={125} title="Message Passing" sub="send(dest, msg) / receive(src, msg) | Rendezvous" stroke="#38BDF8" />
      </svg>
    ),
  },
  'readers-writers-sync': {
    title: 'Readers-Writers Exclusion Protocol',
    caption: '1st Reader acquires rw_mutex; concurrent Readers bypass wait(); Last Reader signals rw_mutex.',
    accent: '#38BDF8',
    render: () => (
      <svg viewBox="0 0 640 160" className="w-full">
        <SvgBox x={20} y={22} w={285} h={116} title="Concurrent Readers" sub="mutex guards read_count | 1st/Last touch rw_mutex" stroke="#38BDF8" />
        <SvgBox x={335} y={22} w={285} h={116} title="Exclusive Writers" sub="wait(rw_mutex) blocks until read_count == 0" stroke="#F4A261" />
      </svg>
    ),
  },
  'dining-philosophers': {
    title: 'Dining Philosophers Circular Wait & Asymmetric Break',
    caption: '5 philosophers picking left-then-right deadlock; Odd/Even asymmetry breaks the wait cycle.',
    accent: '#F4A261',
    render: () => (
      <svg viewBox="0 0 640 165" className="w-full">
        <SvgBox x={20} y={22} w={285} h={120} title="Circular Deadlock (Naive)" sub="P0 holds C0 -> P1 holds C1 -> ... -> P4 waits C0" stroke="#FB7185" />
        <SvgBox x={335} y={22} w={285} h={120} title="Deadlock-Free Fixes" sub="Room <= 4 | Asymmetric Odd/Even | Monitor States" stroke="#34D399" />
      </svg>
    ),
  },
  'deadlock-rag': {
    title: 'Resource Allocation Graph (RAG)',
    caption: 'Cycle with 1 instance/resource = Definite Deadlock; cycle with multi-instances = Possible only.',
    accent: '#FB7185',
    render: () => (
      <svg viewBox="0 0 640 175" className="w-full">
        <ArrowDefs />
        <circle cx={140} cy={88} r={28} fill="#142021" stroke="#38BDF8" strokeWidth={1.8} />
        <text x={140} y={92} textAnchor="middle" fill="#F5F7F7" fontSize={12} fontWeight={700}>P1</text>
        <circle cx={490} cy={88} r={28} fill="#142021" stroke="#38BDF8" strokeWidth={1.8} />
        <text x={490} y={92} textAnchor="middle" fill="#F5F7F7" fontSize={12} fontWeight={700}>P2</text>

        <rect x={285} y={22} width={66} height={38} rx={6} fill="#142021" stroke="#F4A261" strokeWidth={1.6} />
        <text x={318} y={45} textAnchor="middle" fill="#F4A261" fontSize={11} fontWeight={700}>R1 (•)</text>
        <rect x={285} y={115} width={66} height={38} rx={6} fill="#142021" stroke="#FB7185" strokeWidth={1.6} />
        <text x={318} y={138} textAnchor="middle" fill="#FB7185" fontSize={11} fontWeight={700}>R2 (•)</text>

        <line x1={285} y1={42} x2={165} y2={74} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={165} y1={102} x2={285} y2={132} stroke="#FB7185" strokeWidth={1.8} markerEnd="url(#arr-rose)" />
        <line x1={351} y1={132} x2={464} y2={102} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={464} y1={74} x2={351} y2={42} stroke="#FB7185" strokeWidth={1.8} markerEnd="url(#arr-rose)" />
      </svg>
    ),
  },
  'deadlock-prevention-avoidance': {
    title: 'Safe vs. Unsafe vs. Deadlocked State Space',
    caption: "Banker's Algorithm permits requests ONLY inside the Safe subset, preventing Deadlock before it forms.",
    accent: '#A78BFA',
    render: () => (
      <svg viewBox="0 0 640 165" className="w-full">
        <SvgBox x={20} y={20} w={190} h={125} title="Safe State Space" sub="Exists <P1..Pn> Safe Sequence" stroke="#34D399" />
        <SvgBox x={225} y={20} w={190} h={125} title="Unsafe State Space" sub="Adversarial requests CAN deadlock" stroke="#F4A261" />
        <SvgBox x={430} y={20} w={190} h={125} title="Deadlocked State" sub="Subset of Unsafe (Cycle stuck)" stroke="#FB7185" />
      </svg>
    ),
  },
  'deadlock-detection-recovery': {
    title: 'Wait-For Graph & Deadlock Recovery Pipeline',
    caption: 'Collapse resource nodes to expose process wait cycles, then break via termination or preemption.',
    accent: '#FB7185',
    render: () => (
      <svg viewBox="0 0 640 160" className="w-full">
        <SvgBox x={20} y={22} w={285} h={115} title="Detection (WFG / Request Matrix)" sub="Directed cycle P_i -> P_j exposes deadlock" stroke="#F4A261" />
        <SvgBox x={335} y={22} w={285} h={115} title="Recovery Mechanisms" sub="Abort Victims | Checkpoint Preempt + Rollback" stroke="#FB7185" />
      </svg>
    ),
  },
  'logical-physical-map': {
    title: 'Runtime Dynamic Relocation via MMU',
    caption: 'CPU generates Logical Address L -> Limit check (< Limit) -> MMU adds Relocation Register Base.',
    accent: '#38BDF8',
    render: () => (
      <svg viewBox="0 0 650 155" className="w-full">
        <ArrowDefs />
        <SvgBox x={20} y={48} w={135} h={58} title="CPU Logical L" sub="e.g. 346" stroke="#38BDF8" />
        <SvgBox x={195} y={48} w={165} h={58} title="Check: L < Limit?" sub="Else Segmentation Trap!" stroke="#F4A261" />
        <SvgBox x={395} y={48} w={110} h={58} title="MMU: + Base" sub="+ 14000" stroke="#20C9B7" />
        <SvgBox x={535} y={48} w={95} h={58} title="RAM Bus" sub="14346" stroke="#34D399" />
        <line x1={155} y1={77} x2={195} y2={77} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={360} y1={77} x2={395} y2={77} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={505} y1={77} x2={535} y2={77} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
      </svg>
    ),
  },
  'memory-partitioning': {
    title: 'Fixed (MFT) vs. Variable (MVT) Partitioning',
    caption: 'Fixed partitions trap Internal Fragmentation inside slots; Variable creates External Fragmentation holes.',
    accent: '#38BDF8',
    render: () => (
      <svg viewBox="0 0 640 165" className="w-full">
        <SvgBox x={20} y={20} w={290} h={125} title="Fixed Partitions (MFT)" sub="Equal/Unequal boot slots | Internal Waste | Cap = N jobs" stroke="#A78BFA" />
        <SvgBox x={330} y={20} w={290} h={125} title="Variable Partitions (MVT)" sub="First/Best/Worst-Fit exact carve | External holes" stroke="#20C9B7" />
      </svg>
    ),
  },
  'fragmentation-compaction': {
    title: 'External Fragmentation Resolved via Memory Compaction',
    caption: 'Requires execution-time MMU relocation binding so running processes can shift contiguously.',
    accent: '#F4A261',
    render: () => (
      <svg viewBox="0 0 650 155" className="w-full">
        <ArrowDefs />
        <SvgBox x={20} y={28} w={270} h={98} title="Scattered RAM Before" sub="[OS] [P1] [Free 20M] [P2] [Free 25M]" stroke="#FB7185" />
        <SvgBox x={360} y={28} w={270} h={98} title="Contiguous RAM After Compaction" sub="[OS] [P1] [P2] [Contiguous Free 45M]" stroke="#34D399" />
        <line x1={290} y1={77} x2={360} y2={77} stroke="#20C9B7" strokeWidth={2} markerEnd="url(#arr-teal)" />
      </svg>
    ),
  },
  'paging-translation': {
    title: 'Non-Contiguous Paging Address Translation',
    caption: 'Logical address splits into Page Number p (indexed in Page Table -> Frame f) + unchanged Offset d.',
    accent: '#20C9B7',
    render: () => (
      <svg viewBox="0 0 650 165" className="w-full">
        <ArrowDefs />
        <SvgBox x={20} y={48} w={135} h={64} title="Logical [ p | d ]" sub="p = page, d = offset" stroke="#38BDF8" />
        <SvgBox x={200} y={28} w={190} h={84} title="Page Table [p]" sub="Returns Frame f" stroke="#A78BFA" />
        <SvgBox x={445} y={48} w={185} h={64} title="Physical [ f | d ]" sub="Frame f * Size + d" stroke="#34D399" />
        <line x1={155} y1={68} x2={200} y2={68} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={390} y1={68} x2={445} y2={68} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <path d="M 100 112 Q 280 155 560 112" fill="none" stroke="#F4A261" strokeWidth={1.6} markerEnd="url(#arr-amber)" />
      </svg>
    ),
  },
  'paging-tlb-protection': {
    title: 'TLB Hardware Cache Lookup & Protection Bits',
    caption: 'Parallel associative TLB search avoids the 2x RAM penalty on 98%+ of memory references.',
    accent: '#A78BFA',
    render: () => (
      <svg viewBox="0 0 660 175" className="w-full">
        <ArrowDefs />
        <SvgBox x={20} y={60} w={120} h={52} title="Page p" stroke="#38BDF8" />
        <SvgBox x={185} y={20} w={185} h={52} title="TLB Cache (Fast)" sub="Hit: f directly (~20 ns)" stroke="#34D399" />
        <SvgBox x={185} y={102} w={185} h={52} title="Page Table + R/W/X" sub="Miss: Extra RAM Read" stroke="#F4A261" />
        <SvgBox x={430} y={60} w={205} h={52} title="Valid & Perm OK -> [f | d]" stroke="#20C9B7" />
        <line x1={140} y1={76} x2={185} y2={46} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={140} y1={96} x2={185} y2={128} stroke="#F4A261" strokeWidth={1.6} markerEnd="url(#arr-amber)" />
        <line x1={370} y1={46} x2={430} y2={80} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={370} y1={128} x2={430} y2={92} stroke="#F4A261" strokeWidth={1.6} markerEnd="url(#arr-amber)" />
      </svg>
    ),
  },
  'virtual-memory-flow': {
    title: 'Demand Paging & 6-Step Page Fault Handler',
    caption: 'Valid=0 traps to OS -> pick free/victim frame -> read from swap -> set Valid=1 -> restart instruction.',
    accent: '#38BDF8',
    render: () => (
      <svg viewBox="0 0 660 175" className="w-full">
        <ArrowDefs />
        <SvgBox x={18} y={22} w={145} h={52} title="1. Invalid PTE (v=0)" sub="CPU Traps to OS" stroke="#FB7185" />
        <SvgBox x={185} y={22} w={145} h={52} title="2. Check Map / Frame" sub="Evict if RAM Full" stroke="#F4A261" />
        <SvgBox x={352} y={22} w={145} h={52} title="3. Swap Disk Read" sub="Respect Dirty Bit M" stroke="#A78BFA" />
        <SvgBox x={515} y={22} w={128} h={52} title="4. Update PTE v=1" sub="Restart Instruction" stroke="#34D399" />
        <SvgBox x={18} y={102} w={625} h={46} title="Backing Store (SSD Swap): Only demand-referenced Working Set pages occupy DRAM frames" stroke="#20C9B7" />
        <line x1={163} y1={48} x2={185} y2={48} stroke="#20C9B7" strokeWidth={1.6} markerEnd="url(#arr-teal)" />
        <line x1={330} y1={48} x2={352} y2={48} stroke="#20C9B7" strokeWidth={1.6} markerEnd="url(#arr-teal)" />
        <line x1={497} y1={48} x2={515} y2={48} stroke="#20C9B7" strokeWidth={1.6} markerEnd="url(#arr-teal)" />
      </svg>
    ),
  },
  'working-set-thrashing': {
    title: 'Degree of Multiprogramming vs. Thrashing Cliff',
    caption: 'Exceeding total physical frames (Sum WSS_i > m) triggers constant page-faulting and plunges CPU utilization.',
    accent: '#FB7185',
    render: () => (
      <svg viewBox="0 0 640 175" className="w-full">
        <line x1={50} y1={145} x2={580} y2={145} stroke="#748483" strokeWidth={1.5} />
        <line x1={50} y1={20} x2={50} y2={145} stroke="#748483" strokeWidth={1.5} />
        <path d="M 55 138 Q 220 25 350 32 Q 410 38 440 138 L 570 142" fill="none" stroke="#20C9B7" strokeWidth={3} />
        <line x1={375} y1={24} x2={375} y2={145} stroke="#FB7185" strokeDasharray="4 4" strokeWidth={1.5} />
        <text x={385} y={40} fill="#FB7185" fontSize={11} fontWeight={700}>Thrashing Cliff (Sum WSS &gt; RAM)</text>
        <text x={240} y={162} fill="#A3B1B0" fontSize={11}>Degree of Multiprogramming &rarr;</text>
        <text x={15} y={85} fill="#A3B1B0" fontSize={10} transform="rotate(-90 15 85)">CPU Util %</text>
      </svg>
    ),
  },
  'io-hardware-dma': {
    title: 'Direct Memory Access (DMA) System Bus Flow',
    caption: 'DMAC transfers bulk disk buffers straight to RAM (Cycle Stealing/Burst), raising ONLY 1 completion IRQ.',
    accent: '#20C9B7',
    render: () => (
      <svg viewBox="0 0 660 170" className="w-full">
        <ArrowDefs />
        <SvgBox x={20} y={20} w={135} h={58} title="CPU" sub="1. Setup MAR + Count" stroke="#38BDF8" />
        <SvgBox x={185} y={20} w={155} h={58} title="DMA Controller" sub="2. Bus Master Direct" stroke="#20C9B7" fill="#11292B" />
        <SvgBox x={370} y={20} w={135} h={58} title="Main RAM" sub="3. Direct Writes" stroke="#34D399" />
        <SvgBox x={530} y={20} w={110} h={58} title="Disk Ctrl" sub="Buffer" stroke="#F4A261" />
        <rect x={20} y={108} width={620} height={36} rx={8} fill="#142021" stroke="#A78BFA" />
        <text x={330} y={130} textAnchor="middle" fill="#A78BFA" fontSize={11} fontWeight={700}>Shared Address, Data & Control System Bus (4. Single Completion IRQ at Count == 0)</text>
      </svg>
    ),
  },
  'io-software-stack': {
    title: 'Four-Layer OS I/O Software Stack',
    caption: 'Clear separation isolates hardware quirks inside Device Drivers & ISRs.',
    accent: '#38BDF8',
    render: () => (
      <svg viewBox="0 0 620 205" className="w-full">
        <SvgBox x={60} y={12} w={500} h={38} title="Layer 4: User-Space I/O Libraries & Spooling Daemons (stdio, cupsd)" stroke="#A78BFA" />
        <SvgBox x={80} y={58} w={460} h={38} title="Layer 3: Device-Independent OS Software (Naming, Buffering, Errors)" stroke="#20C9B7" />
        <SvgBox x={100} y={104} w={420} h={38} title="Layer 2: Vendor Device Drivers (Translate Block -> Registers)" stroke="#38BDF8" />
        <SvgBox x={120} y={150} w={380} h={38} title="Layer 1: Interrupt Handlers (Top-Half IRQ + Bottom-Half softirq)" stroke="#F4A261" />
      </svg>
    ),
  },
  'disk-geometry': {
    title: 'Moving-Head Disk Geometry (Platter, Track, Sector, Cylinder)',
    caption: 'Total Disk Access Time = Seek Time (arm across cylinders) + Rotational Latency + Transfer Time.',
    accent: '#F4A261',
    render: () => (
      <svg viewBox="0 0 650 175" className="w-full">
        <circle cx={155} cy={88} r={66} fill="#101819" stroke="#38BDF8" strokeWidth={1.6} />
        <circle cx={155} cy={88} r={46} fill="none" stroke="#20C9B7" strokeDasharray="3 3" />
        <circle cx={155} cy={88} r={24} fill="#080D0E" stroke="#F4A261" strokeWidth={1.5} />
        <circle cx={155} cy={88} r={7} fill="#A3B1B0" />
        <text x={155} y={168} textAnchor="middle" fill="#A3B1B0" fontSize={10}>Concentric Tracks + Sector Wedges</text>
        <SvgBox x={265} y={24} w={365} h={128} title="Key Geometry & Timing" sub="Cylinder = Vertical stack of aligned Tracks | LBA = 1D Block Array" stroke="#F4A261" />
      </svg>
    ),
  },
  'file-allocation-methods': {
    title: 'File Allocation Methods (Contiguous vs. Linked/FAT vs. Indexed)',
    caption: 'Contiguous excels at random access; Linked avoids fragmentation; Indexed i-nodes excel at both.',
    accent: '#34D399',
    render: () => (
      <svg viewBox="0 0 660 170" className="w-full">
        <SvgBox x={18} y={20} w={196} h={130} title="Contiguous" sub="(Start, Length) | Ext Frag" stroke="#F4A261" />
        <SvgBox x={232} y={20} w={196} h={130} title="Linked / FAT" sub="Block -> Next | No O(1) seek*" stroke="#38BDF8" />
        <SvgBox x={446} y={20} w={196} h={130} title="Indexed (UNIX i-node)" sub="12 Direct + 1/2/3x Indirect" stroke="#34D399" />
      </svg>
    ),
  },
  'free-space-directory': {
    title: 'Directory & Free-Space Management Architecture',
    caption: 'Tree/Acyclic Directories + Hash Table O(1) lookups paired with Bitmap/Grouping free-space trackers.',
    accent: '#A78BFA',
    render: () => (
      <svg viewBox="0 0 650 165" className="w-full">
        <SvgBox x={20} y={20} w={295} h={125} title="Directory Implementation" sub="Tree / Acyclic Links | Linear O(n) vs Hash Table O(1)" stroke="#A78BFA" />
        <SvgBox x={335} y={20} w={295} h={125} title="Free-Space Tracking" sub="Bit Vector | Linked List | Grouping | Extent Counting" stroke="#20C9B7" />
      </svg>
    ),
  },
  'booting-sequence': {
    title: 'Computer System Booting Sequence (Power-On to User Shell)',
    caption: 'Sequential bootstrap chain from ROM/UEFI POST through Boot Loader to OS Kernel and login shell.',
    accent: '#38BDF8',
    render: () => (
      <svg viewBox="0 0 680 140" className="w-full">
        <ArrowDefs />
        <SvgBox x={14} y={32} w={118} h={74} title="1. Power & BIOS" sub="POST + ROM Check" stroke="#F4A261" />
        <line x1={132} y1={69} x2={152} y2={69} stroke="#20C9B7" strokeWidth={2} markerEnd="url(#arr-teal)" />
        <SvgBox x={152} y={32} w={118} h={74} title="2. MBR / EFI" sub="Locate Boot Sector" stroke="#38BDF8" />
        <line x1={270} y1={69} x2={290} y2={69} stroke="#20C9B7" strokeWidth={2} markerEnd="url(#arr-teal)" />
        <SvgBox x={290} y={32} w={118} h={74} title="3. Bootloader" sub="GRUB / Windows Boot" stroke="#A78BFA" />
        <line x1={408} y1={69} x2={428} y2={69} stroke="#20C9B7" strokeWidth={2} markerEnd="url(#arr-teal)" />
        <SvgBox x={428} y={32} w={118} h={74} title="4. OS Kernel" sub="Drivers + init/systemd" stroke="#20C9B7" fill="#132A2C" />
        <line x1={546} y1={69} x2={566} y2={69} stroke="#20C9B7" strokeWidth={2} markerEnd="url(#arr-teal)" />
        <SvgBox x={566} y={32} w={100} h={74} title="5. Shell" sub="User Login" stroke="#34D399" />
      </svg>
    ),
  },
  'distributed-os-arch': {
    title: 'Distributed vs. Network Operating System',
    caption: 'Loosely coupled autonomous nodes (own CPU + local memory) interconnected over a high-speed network.',
    accent: '#20C9B7',
    render: () => (
      <svg viewBox="0 0 650 185" className="w-full">
        <ArrowDefs />
        <SvgBox x={30} y={18} w={165} h={64} title="Node A" sub="CPU_A + Local RAM_A" stroke="#38BDF8" />
        <SvgBox x={242} y={18} w={165} h={64} title="Node B" sub="CPU_B + Local RAM_B" stroke="#A78BFA" />
        <SvgBox x={455} y={18} w={165} h={64} title="Node C" sub="CPU_C + Local RAM_C" stroke="#20C9B7" />
        <line x1={112} y1={82} x2={112} y2={114} stroke="#20C9B7" strokeWidth={1.8} />
        <line x1={325} y1={82} x2={325} y2={114} stroke="#20C9B7" strokeWidth={1.8} />
        <line x1={537} y1={82} x2={537} y2={114} stroke="#20C9B7" strokeWidth={1.8} />
        <SvgBox x={70} y={114} w={510} h={50} title="Communication Network + Message Passing / Single System Image" sub="Heartbeat Link/Site Failure Detection | Transparency | Load Sharing" stroke="#20C9B7" fill="#132A2C" />
      </svg>
    ),
  },
  'fork-process-states': {
    title: 'UNIX fork(), Orphan & Zombie Process Lifecycle',
    caption: 'fork() clones PCB; exit before wait() leaves Zombie (Z); parent dying first leaves Orphan adopted by init/PID 1.',
    accent: '#34D399',
    render: () => (
      <svg viewBox="0 0 660 175" className="w-full">
        <ArrowDefs />
        <SvgBox x={20} y={56} w={155} h={64} title="Parent Process" sub="fork() -> returns childPID" stroke="#38BDF8" />
        <line x1={175} y1={72} x2={228} y2={42} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={175} y1={104} x2={228} y2={132} stroke="#F4A261" strokeWidth={1.8} markerEnd="url(#arr-amber)" />
        <SvgBox x={228} y={16} w={195} h={56} title="Child exits before wait()" sub="State Z (Zombie): PCB kept" stroke="#FB7185" />
        <SvgBox x={228} y={102} w={195} h={56} title="Parent dies before Child" sub="Orphan: Reparented to PID 1" stroke="#F4A261" />
        <line x1={423} y1={44} x2={468} y2={44} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <line x1={423} y1={130} x2={468} y2={130} stroke="#20C9B7" strokeWidth={1.8} markerEnd="url(#arr-teal)" />
        <SvgBox x={468} y={16} w={172} h={56} title="wait() / Reaped" sub="Exit status read, PCB freed" stroke="#34D399" />
        <SvgBox x={468} y={102} w={172} h={56} title="init / systemd (PID 1)" sub="Reaps Orphan cleanly" stroke="#20C9B7" />
      </svg>
    ),
  },
  'mlfq-queues': {
    title: 'Multilevel Feedback Queue (MLFQ) Scheduler',
    caption: 'Processes enter highest-priority short-quantum queue Q0 and demote on quantum expiry; aging prevents starvation.',
    accent: '#A78BFA',
    render: () => (
      <svg viewBox="0 0 650 185" className="w-full">
        <ArrowDefs />
        <SvgBox x={24} y={18} w={395} h={42} title="Q0 (Highest Priority): RR, Quantum q = 8 ms" sub="Interactive / I/O-bound bursts finish quickly here" stroke="#34D399" fill="#132A2C" />
        <line x1={220} y1={60} x2={220} y2={74} stroke="#F4A261" strokeWidth={1.6} markerEnd="url(#arr-amber)" />
        <SvgBox x={24} y={74} w={395} h={42} title="Q1 (Medium Priority): RR, Quantum q = 16 ms" sub="If Q0 quantum expires -> demote here" stroke="#38BDF8" />
        <line x1={220} y1={116} x2={220} y2={130} stroke="#F4A261" strokeWidth={1.6} markerEnd="url(#arr-amber)" />
        <SvgBox x={24} y={130} w={395} h={42} title="Q2 (Lowest Priority): FCFS Batch Queue" sub="CPU-bound long jobs | Aging promotes starved jobs up" stroke="#A78BFA" />
        <SvgBox x={450} y={32} w={178} h={124} title="CPU Dispatch Rule" sub="Q1 runs iff Q0 empty; Q2 runs iff Q0 & Q1 empty" stroke="#20C9B7" />
        <line x1={419} y1={39} x2={450} y2={62} stroke="#20C9B7" strokeWidth={1.6} markerEnd="url(#arr-teal)" />
        <line x1={419} y1={95} x2={450} y2={95} stroke="#20C9B7" strokeWidth={1.6} markerEnd="url(#arr-teal)" />
        <line x1={419} y1={151} x2={450} y2={125} stroke="#20C9B7" strokeWidth={1.6} markerEnd="url(#arr-teal)" />
      </svg>
    ),
  },
  'segmentation-hardware': {
    title: 'Pure Segmentation Address Translation (Without Paging)',
    caption: 'Logical address (s, d) checks d < limit[s] in Segment Table; Physical Address = base[s] + d (else Trap).',
    accent: '#38BDF8',
    render: () => (
      <svg viewBox="0 0 660 175" className="w-full">
        <ArrowDefs />
        <SvgBox x={18} y={54} w={135} h={66} title="Logical Address" sub="Segment s | Offset d" stroke="#38BDF8" />
        <line x1={153} y1={72} x2={198} y2={48} stroke="#20C9B7" strokeWidth={1.6} markerEnd="url(#arr-teal)" />
        <line x1={153} y1={102} x2={375} y2={102} stroke="#F4A261" strokeWidth={1.6} markerEnd="url(#arr-amber)" />
        <SvgBox x={198} y={18} w={155} h={60} title="Segment Table" sub="limit[s] | base[s]" stroke="#A78BFA" />
        <line x1={353} y1={48} x2={375} y2={76} stroke="#20C9B7" strokeWidth={1.6} markerEnd="url(#arr-teal)" />
        <SvgBox x={375} y={48} w={132} h={74} title="Bounds Check" sub="d < limit[s] ? (+ base)" stroke="#20C9B7" fill="#132A2C" />
        <line x1={507} y1={68} x2={536} y2={52} stroke="#20C9B7" strokeWidth={1.6} markerEnd="url(#arr-teal)" />
        <line x1={507} y1={102} x2={536} y2={124} stroke="#FB7185" strokeWidth={1.6} markerEnd="url(#arr-rose)" />
        <SvgBox x={536} y={20} w={110} h={52} title="Physical Addr" sub="base[s] + d" stroke="#34D399" />
        <SvgBox x={536} y={96} w={110} h={52} title="Trap" sub="Seg Fault" stroke="#FB7185" />
      </svg>
    ),
  },
  'page-replacement-clock': {
    title: 'Second-Chance (Clock) & NRU Page Classification',
    caption: 'Clock sweeps circular frame list checking R bit; NRU classifies pages into 4 buckets using (R, M) hardware bits.',
    accent: '#20C9B7',
    render: () => (
      <svg viewBox="0 0 650 175" className="w-full">
        <ArrowDefs />
        <SvgBox x={20} y={20} w={295} h={135} title="Clock / Second-Chance Algorithm" sub="R = 1 -> clear R = 0 & advance hand | R = 0 -> Evict page" stroke="#20C9B7" fill="#132A2C" />
        <SvgBox x={335} y={20} w={295} h={135} title="NRU Four Classes (Lowest Evicted)" sub="C0:(0,0) | C1:(0,1) | C2:(1,0) | C3:(1,1)" stroke="#A78BFA" />
      </svg>
    ),
  },
  'disk-scheduling-arms': {
    title: 'Disk Scheduling Head-Movement Patterns',
    caption: 'FCFS (arrival order), SSTF (nearest cylinder), SCAN (sweep to boundary), C-SCAN (circular jump), LOOK/C-LOOK (turn at last request).',
    accent: '#38BDF8',
    render: () => (
      <svg viewBox="0 0 670 170" className="w-full">
        <SvgBox x={16} y={20} w={202} h={128} title="FCFS & SSTF" sub="FCFS: no starvation | SSTF: min local seek" stroke="#38BDF8" />
        <SvgBox x={234} y={20} w={202} h={128} title="SCAN & C-SCAN" sub="Sweep to 0 / MaxTrack; C-SCAN uniform wait" stroke="#20C9B7" fill="#132A2C" />
        <SvgBox x={452} y={20} w={202} h={128} title="LOOK & C-LOOK" sub="Reverses/jumps at outermost request (no 0/Max waste)" stroke="#A78BFA" />
      </svg>
    ),
  },
};

export const OSUnitDiagram: React.FC<{ diagramId: VisualComponentId }> = ({ diagramId }) => {
  const spec = DIAGRAMS[diagramId];
  if (!spec) return null;

  return (
    <figure className="my-5 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#080B0C]">
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0B0E0F] px-4 py-2">
        <div className="flex items-center gap-2">
          <Layers className="h-3.5 w-3.5" style={{ color: spec.accent }} />
          <span className="font-display text-xs font-medium uppercase tracking-wider text-[#E2ECEB]">
            {spec.title}
          </span>
        </div>
        <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#748483]">
          Diagram
        </span>
      </div>
      <div className="p-3 sm:p-5 lg:p-6">{spec.render()}</div>
      <figcaption className="border-t border-white/[0.06] bg-[#060809] px-4 py-2 text-xs text-[#8E9F9E]">
        {spec.caption}
      </figcaption>
    </figure>
  );
};
