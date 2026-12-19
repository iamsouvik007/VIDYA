import type { VisualNoteSheet } from '../types';

export const UNIT_01_SHEETS: VisualNoteSheet[] = [
  // Lesson 01 — 2 sheets
  {
    id: 'vn-u01-l01-a',
    lessonId: 'os-u01-l01',
    unitNumber: 'Unit 01',
    lessonNumber: '01',
    title: 'Why Does an Operating System Exist?',
    conceptTag: 'OS Fundamentals & Analogy',
    tone: 'blue',
    marker: 'yellow',
    coreIdea:
      'An OS is privileged system software bridging raw hardware and user apps — acting like a restaurant head chef coordinating stoves (CPU), prep counters (RAM), and pantries (disk).',
    diagramId: 'hd-os-bridge',
    panels: [
      {
        number: '1',
        title: 'Abstraction',
        tone: 'blue',
        doodle: 'layers',
        bullets: [
          'Hides ugly device registers behind files, sockets & address spaces.',
          'App devs never emit raw disk cylinder coordinates.',
        ],
      },
      {
        number: '2',
        title: 'Resource Arbitration',
        tone: 'green',
        doodle: 'cpu',
        bullets: [
          'Shares finite CPU cores, RAM frames & I/O fairly.',
          'Prevents one greedy app starving everything else.',
        ],
      },
      {
        number: '3',
        title: 'Protection & Isolation',
        tone: 'purple',
        doodle: 'shield',
        bullets: [
          'Stops buggy/malicious code crashing other apps.',
          'Enforces User Mode (1) vs Kernel Mode (0).',
        ],
      },
      {
        number: '4',
        title: 'Kitchen Analogy',
        tone: 'orange',
        doodle: 'gear',
        bullets: [
          'Customers → Apps placing orders (Syscalls).',
          'Head Chef → OS scheduling stove burners & counters.',
        ],
      },
    ],
    takeaway:
      'Never confuse Kernel with full OS: Kernel = privileged core; OS = Kernel + shells, libraries, GUI & utilities!',
  },
  {
    id: 'vn-u01-l01-b',
    lessonId: 'os-u01-l01',
    unitNumber: 'Unit 01',
    lessonNumber: '01',
    title: 'Four Generations & The Leap to Time-Sharing',
    conceptTag: 'OS Evolution Timeline',
    tone: 'orange',
    marker: 'orange',
    coreIdea:
      'Every OS generation solved the bottleneck of the previous era: human setup delays → CPU I/O idleness → sluggish interactive feedback.',
    diagramId: 'hd-os-generations',
    flow: {
      title: 'How Batch Evolved Into Time-Sharing',
      steps: [
        { label: 'Serial Batch', detail: 'CPU 90%+ idle on I/O', tone: 'green' },
        { label: 'Spooling + DMA', detail: 'Disk buffers card I/O', tone: 'blue' },
        { label: 'Multiprogramming', detail: 'Many jobs stay in RAM', tone: 'orange' },
        { label: 'Time-Sharing', detail: 'Fast timer preemption', tone: 'purple' },
      ],
    },
    panels: [
      {
        number: '1',
        title: 'Five Anchor Concepts',
        tone: 'blue',
        doodle: 'bulb',
        bullets: [
          'Process: running program + kernel state.',
          'Address Space: private virtual memory view.',
          'File/Dir • System Call • Dual-Mode Operation.',
        ],
      },
      {
        number: '2',
        title: 'Exam Distinction',
        tone: 'orange',
        doodle: 'check',
        bullets: [
          'Multiprogramming fixes CPU idleness during I/O.',
          'Time-sharing fixes human interactive response time.',
        ],
      },
    ],
    takeaway:
      'MAKAUT 5-mark formula: 1st–4th Gen table + I/O idle gap → Spooling → Multiprogramming → Time-sharing!',
  },

  // Lesson 02 — 2 sheets
  {
    id: 'vn-u01-l02-a',
    lessonId: 'os-u01-l02',
    unitNumber: 'Unit 01',
    lessonNumber: '02',
    title: 'Major Types of Operating Systems',
    conceptTag: 'OS Classification Map',
    tone: 'green',
    marker: 'green',
    coreIdea:
      'Different workloads demand opposite trade-offs: offline throughput (Batch), snappy UI (Time-Sharing), transparency (DOS), or strict physical deadlines (RTOS).',
    diagramId: 'hd-os-types-grid',
    panels: [
      {
        number: '1',
        title: 'Batch & Multiprogrammed',
        tone: 'green',
        doodle: 'disk',
        bullets: [
          'Batch: offline jobs (payroll/JCL); zero live debug.',
          'Multiprogrammed: keeps multiple jobs in RAM to overlap I/O.',
        ],
      },
      {
        number: '2',
        title: 'Time-Sharing (Multitasking)',
        tone: 'orange',
        doodle: 'clock',
        bullets: [
          'Timer interrupts switch tasks every few ms.',
          'Goal: < 50–100 ms interactive response time.',
        ],
      },
      {
        number: '3',
        title: 'Clustered & Mobile OS',
        tone: 'blue',
        doodle: 'users',
        bullets: [
          'Clustered: shared SAN/LAN for HA failover or HPC.',
          'Mobile (Android/iOS): sandboxing + power gating.',
        ],
      },
    ],
    takeaway:
      'Match OS type to its #1 goal: Multiprogramming → CPU Utilization | Time-Sharing → Response Time | RTOS → Determinism!',
  },
  {
    id: 'vn-u01-l02-b',
    lessonId: 'os-u01-l02',
    unitNumber: 'Unit 01',
    lessonNumber: '02',
    title: 'NOS vs. DOS & Hard vs. Soft Real-Time',
    conceptTag: 'Exam Comparison Pairs',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'Two favorite exam comparison questions: single-system illusion separates DOS from NOS, while deadline catastrophe separates Hard RTOS from Soft RTOS.',
    comparison: {
      title: 'Network OS (NOS) vs. Distributed OS (DOS)',
      leftTitle: 'Network OS (NOS)',
      leftTone: 'blue',
      rightTitle: 'Distributed OS (DOS)',
      rightTone: 'purple',
      rows: [
        { label: 'Single-System Illusion', left: 'No — explicit hosts (ssh)', right: 'Yes — 1 unified virtual OS' },
        { label: 'Transparency', left: 'Low (user picks path)', right: 'High (location/migration)' },
        { label: 'Examples', left: 'Win Server, Linux NFS', right: 'Amoeba, Locus, Plan 9' },
      ],
    },
    panels: [
      {
        title: 'Hard Real-Time OS',
        tone: 'purple',
        doodle: 'alert',
        bullets: [
          '1 missed deadline = total system failure!',
          'Airbags, pacemakers, avionics fly-by-wire.',
        ],
      },
      {
        title: 'Soft Real-Time OS',
        tone: 'orange',
        doodle: 'chart',
        bullets: [
          'Late deadline degrades quality gracefully.',
          'Live video streaming, VR head tracking.',
        ],
      },
    ],
    takeaway:
      'DOS hides the network behind one transparent OS; Hard RTOS puts bounded worst-case latency ABOVE average throughput!',
  },

  // Lesson 03 — 2 sheets
  {
    id: 'vn-u01-l03-a',
    lessonId: 'os-u01-l03',
    unitNumber: 'Unit 01',
    lessonNumber: '03',
    title: 'Dual-Mode Execution & System Call Trap Flow',
    conceptTag: 'Mode Bit 1 → 0 → 1',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'A hardware Mode Bit gates privileged instructions: user apps (1) cross safely into Kernel Mode (0) only via a controlled software trap (syscall).',
    diagramId: 'hd-syscall-trap',
    flow: {
      title: '6 Steps of read(fd, buf, count)',
      steps: [
        { label: '1. libc wrapper', detail: 'SYS_read = 0', tone: 'blue' },
        { label: '2. Trap (1→0)', detail: 'syscall / int 0x80', tone: 'orange' },
        { label: '3. Validate', detail: 'fd & buf bounds', tone: 'purple' },
        { label: '4. Driver I/O', detail: 'Copy bytes → buf', tone: 'green' },
        { label: '5. Return (0→1)', detail: 'RAX = count', tone: 'blue' },
      ],
    },
    panels: [
      {
        title: '3 Parameter Passing Ways',
        tone: 'blue',
        doodle: 'terminal',
        bullets: [
          '1. CPU Registers (fastest; x86-64 passes up to 6).',
          '2. RAM Block/Table (pass pointer in 1 register).',
          '3. User Stack Push (OS pops & validates).',
        ],
      },
      {
        title: 'Trap Pitfall!',
        tone: 'purple',
        doodle: 'alert',
        bullets: [
          'printf() is a USER-SPACE libc wrapper, NOT a syscall.',
          'It formats text then internally calls write().',
        ],
      },
    ],
    takeaway:
      'Never forget the security triad on every syscall: Trap switches bit 1→0, Kernel validates arguments, iret flips bit 0→1!',
  },
  {
    id: 'vn-u01-l03-b',
    lessonId: 'os-u01-l03',
    unitNumber: 'Unit 01',
    lessonNumber: '03',
    title: 'OS Services & 5 System Call Categories',
    conceptTag: 'Services & API Groups',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'OS services split between User Productivity (UI, execution, I/O, files, comms, errors) and System Governance (allocation, accounting, security).',
    panels: [
      {
        number: '1',
        title: 'Process Control',
        tone: 'orange',
        doodle: 'gear',
        bullets: ['fork(), execve(), exit(), waitpid()', 'Windows: CreateProcess(), ExitProcess()'],
      },
      {
        number: '2',
        title: 'File Management',
        tone: 'green',
        doodle: 'folder',
        bullets: ['open(), read(), write(), close()', 'Windows: CreateFile(), ReadFile()'],
      },
      {
        number: '3',
        title: 'Device & Info Maintenance',
        tone: 'blue',
        doodle: 'cpu',
        bullets: ['Device: ioctl(), read(), write()', 'Info: time(), getpid(), uname()'],
      },
      {
        number: '4',
        title: 'Communications (IPC)',
        tone: 'purple',
        doodle: 'link',
        bullets: ['pipe(), shmget(), socket(), mmap()', 'Windows: CreatePipe(), MapViewOfFile()'],
      },
    ],
    takeaway:
      'Count all 5 syscall families cleanly on exams: Process, File, Device, Info Maintenance, and Communications!',
  },

  // Lesson 04 — 2 sheets
  {
    id: 'vn-u01-l04-a',
    lessonId: 'os-u01-l04',
    unitNumber: 'Unit 01',
    lessonNumber: '04',
    title: 'OS Kernel Structures: Speed vs. Isolation',
    conceptTag: 'Monolithic • Layered • Microkernel',
    tone: 'blue',
    marker: 'yellow',
    coreIdea:
      'Putting everything in Ring 0 maximizes speed (Monolithic); splitting subsystems into user-space servers maximizes crash containment (Microkernel).',
    diagramId: 'hd-kernel-structures',
    comparison: {
      title: 'Architecture Trade-Off Cheat Sheet',
      leftTitle: 'Monolithic (Linux/BSD)',
      leftTone: 'blue',
      rightTitle: 'Microkernel (QNX/L4)',
      rightTone: 'purple',
      rows: [
        { label: 'Ring-0 Footprint', left: 'Entire OS + drivers', right: 'IPC + basic MM + scheduling' },
        { label: 'Speed', left: 'Highest (direct calls)', right: 'Lower (IPC msg switches)' },
        { label: 'Fault Isolation', left: '1 driver bug = Panic', right: 'Driver crashes cleanly in User' },
      ],
    },
    takeaway:
      'Why isn’t everything a microkernel? Frequent User↔Kernel IPC overhead! Why is QNX microkernel? Safety-critical avionics & cars!',
  },
  {
    id: 'vn-u01-l04-b',
    lessonId: 'os-u01-l04',
    unitNumber: 'Unit 01',
    lessonNumber: '04',
    title: 'Simple, Layered & Modern Hybrid Kernels',
    conceptTag: 'MS-DOS • THE OS • LKMs',
    tone: 'green',
    marker: 'green',
    coreIdea:
      'Modern OSes rarely stay pure: Linux adds Loadable Kernel Modules (LKMs) to a monolithic core, while macOS XNU & Windows NT blend hybrid designs.',
    panels: [
      {
        number: '1',
        title: 'Simple / Unstructured (MS-DOS)',
        tone: 'orange',
        doodle: 'alert',
        bullets: ['No dual-mode wall; tiny & fast.', 'One rogue app overwrites OS RAM.'],
      },
      {
        number: '2',
        title: 'Layered (Dijkstra THE OS)',
        tone: 'green',
        doodle: 'layers',
        bullets: ['6 strict layers; k calls ONLY k−1.', 'Easy debug; hard placement & slow hops.'],
      },
      {
        number: '3',
        title: 'Modular LKMs (Linux)',
        tone: 'blue',
        doodle: 'gear',
        bullets: ['Load/unload drivers dynamically at runtime.', 'Keeps monolithic Ring-0 speed!'],
      },
      {
        number: '4',
        title: 'Hybrid (Windows NT / XNU)',
        tone: 'purple',
        doodle: 'shield',
        bullets: ['Microkernel-like layers inside shared kernel.', 'Avoids heavy IPC copy overhead.'],
      },
    ],
    takeaway:
      'Hybrid kernels = modular engineering on paper + direct kernel-space calls for real-world speed!',
  },

  // Lesson 05 — 1 sheet
  {
    id: 'vn-u01-l05-a',
    lessonId: 'os-u01-l05',
    unitNumber: 'Unit 01',
    lessonNumber: '05',
    title: 'Virtual Machines & Hypervisors (VMM)',
    conceptTag: 'Type 1 • Type 2 • Containers',
    tone: 'purple',
    marker: 'purple',
    coreIdea:
      'A Hypervisor virtualizes bare hardware (CPU, RAM, NIC, disk) so multiple isolated Guest OSes believe they each own a physical server.',
    diagramId: 'hd-vm-hypervisors',
    panels: [
      {
        number: '1',
        title: 'Trap-and-Emulate & VT-x',
        tone: 'purple',
        doodle: 'shield',
        bullets: [
          'Guest privileged ops raise VM-Exit to VMM.',
          'Intel VT-x / AMD-V add Ring −1 root mode.',
        ],
      },
      {
        number: '2',
        title: '4 Big Benefits',
        tone: 'green',
        doodle: 'check',
        bullets: [
          'Strong isolation • Server consolidation.',
          'Live snapshots/migration • Legacy OS support.',
        ],
      },
      {
        number: '3',
        title: 'VMs vs. Containers (Docker)',
        tone: 'blue',
        doodle: 'layers',
        bullets: [
          'VM: separate Guest OS kernel per box.',
          'Container: shares 1 Host OS kernel (fast!).',
        ],
      },
    ],
    takeaway:
      'Type-1 (ESXi/KVM/Hyper-V) runs on bare metal for cloud speed; Type-2 (VirtualBox) runs atop a Host OS for dev testing!',
  },

  // Lesson 06 — 1 sheet
  {
    id: 'vn-u01-l06-a',
    lessonId: 'os-u01-l06',
    unitNumber: 'Unit 01',
    lessonNumber: '06',
    title: 'UNIX vs. Windows NT Case Studies',
    conceptTag: 'Production OS Architectures',
    tone: 'blue',
    marker: 'blue',
    coreIdea:
      'UNIX favors simplicity, text configs, inodes & composable pipes; Windows NT favors object managers, HAL portability, Win32 API & NTFS MFT.',
    diagramId: 'hd-unix-vs-win',
    comparison: {
      title: 'Side-by-Side Architecture Facts',
      leftTitle: 'UNIX / POSIX / Linux',
      leftTone: 'green',
      rightTitle: 'Windows NT',
      rightTone: 'blue',
      rows: [
        { label: 'Kernel', left: 'Monolithic + LKMs', right: 'Modular Hybrid (HAL + Exec)' },
        { label: 'Spawn Process', left: 'fork() + exec()', right: 'CreateProcess() atomic API' },
        { label: 'Filesystem', left: 'Single tree / + inodes', right: 'C:\\ drives + NTFS MFT' },
        { label: 'Config Store', left: 'Plain text under /etc', right: 'Binary Windows Registry' },
      ],
    },
    takeaway:
      'Exam keywords — UNIX: "Everything is a file", Inodes, fork/exec. Windows: HAL (hal.dll), Executive, Object Manager, Win32, Registry!',
  },
];
