import React from 'react';
import type { VisualBadgeKind } from './DiagramFrame';
import { ComparisonVisual } from './ComparisonVisual';
import { DiagramArrowDefs, SvgNode, SvgPill } from './svgPrimitives';

export interface DiagramEntry {
  title: string;
  subtitle?: string;
  caption: string;
  accent: string;
  badge?: VisualBadgeKind;
  render: () => React.ReactNode;
}

export const UNIT_01_DIAGRAMS: Record<string, DiagramEntry> = {
  'os-generations-timeline': {
    title: 'Four Generations of Operating Systems',
    subtitle: '1945 → Present • Hardware Shifts Driving OS Evolution',
    caption:
      'Advances from vacuum tubes to VLSI multi-core silicon solved human setup delays, CPU I/O idleness (multiprogramming), and interactive latency (time-sharing).',
    accent: '#60A5FA',
    badge: 'Timeline',
    render: () => (
      <svg viewBox="0 0 700 185" className="w-full min-w-[500px]" role="img" aria-label="Four Generations of Operating Systems">
        <DiagramArrowDefs prefix="u1g" />
        <line x1={38} y1={32} x2={662} y2={32} stroke="#334155" strokeWidth={2.5} strokeLinecap="round" />
        {[
          { x: 18, w: 156, label: '1945–1955', title: '1st Gen', hw: 'Vacuum Tubes', model: 'Serial Open-Shop', note: 'No OS • Plugboards', color: '#94A3B8' },
          { x: 188, w: 156, label: '1955–1965', title: '2nd Gen', hw: 'Transistors', model: 'Batch Monitor', note: 'IBM FMS / JCL Cards', color: '#60A5FA' },
          { x: 358, w: 156, label: '1965–1980', title: '3rd Gen', hw: 'Integrated Circuits', model: 'Multiprogramming', note: 'OS/360 • UNIX • Spool', color: '#A78BFA' },
          { x: 528, w: 154, label: '1980–Now', title: '4th Gen', hw: 'VLSI Multi-Core', model: 'PC, Mobile, Cloud', note: 'Linux • Win NT • VMs', color: '#22D3EE' },
        ].map((g, idx) => (
          <g key={g.title}>
            <circle cx={g.x + g.w / 2} cy={32} r={7} fill="#090F1D" stroke={g.color} strokeWidth={2.4} />
            <SvgPill x={g.x + g.w / 2 - 36} y={6} w={72} text={g.label} color={g.color} />
            <line x1={g.x + g.w / 2} y1={39} x2={g.x + g.w / 2} y2={58} stroke={g.color} strokeWidth={1.3} strokeDasharray="3 2" />
            <SvgNode x={g.x} y={58} w={g.w} h={108} title={g.title} sub={g.hw} sub2={g.model} stroke={g.color} fill="#0F172A" />
            <rect x={g.x + 12} y={136} width={g.w - 24} height={20} rx={5} fill={`${g.color}18`} stroke={`${g.color}40`} strokeWidth={0.9} />
            <text x={g.x + g.w / 2} y={149.5} textAnchor="middle" fill={g.color} fontSize={8.8} fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">
              {g.note}
            </text>
            {idx < 3 && (
              <line x1={g.x + g.w + 2} y1={112} x2={g.x + g.w + 13} y2={112} stroke="#60A5FA" strokeWidth={1.5} markerEnd="url(#u1g-blue)" />
            )}
          </g>
        ))}
      </svg>
    ),
  },

  'os-architecture-layers': {
    title: 'Abstract View of a Computer System',
    subtitle: 'Top-Down Abstraction & Bottom-Up Resource Arbitration',
    caption:
      'Applications never drive raw registers directly; the OS kernel sits between user libraries and physical hardware to enforce isolation and fair sharing.',
    accent: '#22D3EE',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 680 236" className="w-full min-w-[460px]" role="img" aria-label="Layered computer system view">
        <DiagramArrowDefs prefix="u1a" />
        <SvgNode x={30} y={14} w={620} h={42} title="Users & Applications" sub="Browsers • Compilers • Databases • Editors" stroke="#A78BFA" fill="#13162A" />
        <SvgNode x={58} y={70} w={564} h={42} title="System Libraries, Shells & Runtime APIs" sub="libc (printf/fopen) • bash/zsh • Win32 Subsystem • GUI" stroke="#60A5FA" fill="#0F172A" />
        <SvgNode x={86} y={126} w={508} h={46} title="Operating System Kernel  (Privileged Mode Bit = 0)" sub="CPU Scheduler • Virtual Memory • VFS/Files • IPC • Device Drivers" stroke="#22D3EE" fill="#0C1B2A" />
        <SvgNode x={114} y={186} w={452} h={40} title="Physical Hardware" sub="Multi-Core CPU • MMU/DRAM • NVMe/HDD • NIC • Timers" stroke="#F59E0B" fill="#171411" />
        <line x1={180} y1={56} x2={180} y2={70} stroke="#A78BFA" strokeWidth={1.6} markerEnd="url(#u1a-violet)" />
        <line x1={220} y1={112} x2={220} y2={126} stroke="#60A5FA" strokeWidth={1.6} markerEnd="url(#u1a-blue)" />
        <line x1={260} y1={172} x2={260} y2={186} stroke="#22D3EE" strokeWidth={1.6} markerEnd="url(#u1a-cyan)" />
        <text x={495} y={122} textAnchor="middle" fill="#67E8F9" fontSize={8.5} fontFamily="ui-monospace, monospace">syscall trap ↕</text>
        <text x={455} y={182} textAnchor="middle" fill="#FCD34D" fontSize={8.5} fontFamily="ui-monospace, monospace">IRQ / MMIO / DMA ↕</text>
      </svg>
    ),
  },

  'os-types-matrix': {
    title: 'Classification of Operating System Types',
    subtitle: 'Primary Goal, Scheduling Model & Representative Examples',
    caption:
      'OS architectures trade off CPU utilization (multiprogrammed batch), response latency (time-sharing), determinism (hard RTOS), and single-system transparency (DOS).',
    accent: '#818CF8',
    badge: 'Comparison',
    render: () => (
      <ComparisonVisual
        items={[
          {
            title: 'Batch & Multiprogrammed',
            tag: 'Throughput',
            accent: '#60A5FA',
            points: [
              'Offline job queues (JCL / cron)',
              'Multiple jobs in RAM overlap I/O',
              'Goal: maximize CPU utilization',
            ],
            footer: 'Payroll • Scientific HPC',
          },
          {
            title: 'Time-Sharing (Multitasking)',
            tag: 'Interactive',
            accent: '#22D3EE',
            points: [
              'Rapid timer preemption (ms slices)',
              'Multi-user near-instant feedback',
              'Goal: minimize response time (<100 ms)',
            ],
            footer: 'Linux • macOS • Windows',
          },
          {
            title: 'Distributed vs. Network',
            tag: 'Multi-Node',
            accent: '#A78BFA',
            points: [
              'NOS: explicit hosts (ssh / NFS)',
              'DOS: single-system illusion',
              'High transparency & fault tolerance',
            ],
            footer: 'NFS vs. Plan 9 / Amoeba',
          },
          {
            title: 'Real-Time (Hard / Soft)',
            tag: 'Deadlines',
            accent: '#F59E0B',
            points: [
              'Hard: zero missed deadlines allowed',
              'Soft: graceful degradation on delay',
              'Goal: bounded worst-case latency',
            ],
            footer: 'Airbag / QNX • Video Stream',
          },
        ]}
      />
    ),
  },

  'syscall-flow': {
    title: 'Dual-Mode Execution & read(fd, buf, count) System Call',
    subtitle: 'Hardware Privilege Transition: Mode Bit 1 → 0 → 1',
    caption:
      'Applications invoke libc wrappers in User Mode (Mode Bit = 1), enter Kernel Mode (0) exclusively via a controlled trap instruction, pass arguments via registers/block/stack, and return via iret.',
    accent: '#60A5FA',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 700 228" className="w-full min-w-[500px]" role="img" aria-label="Dual-mode read system call flow">
        <DiagramArrowDefs prefix="u1s" />
        {/* User mode lane */}
        <rect x={16} y={14} width={668} height={84} rx={12} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.2} strokeDasharray="6 4" />
        <SvgPill x={28} y={22} w={162} text="USER MODE  (Mode Bit = 1)" color="#60A5FA" />
        <SvgNode x={32} y={46} w={180} h={42} title="1. App calls read()" sub="libc loads SYS_read = 0" stroke="#60A5FA" />
        <SvgNode x={488} y={46} w={180} h={42} title="6. Resume User Code" sub="RAX = bytes read" stroke="#34D399" />

        {/* Kernel mode lane */}
        <rect x={16} y={122} width={668} height={92} rx={12} fill="#0B1626" stroke="#22D3EE" strokeWidth={1.4} />
        <SvgPill x={28} y={130} w={174} text="KERNEL MODE  (Mode Bit = 0)" color="#22D3EE" />
        <SvgNode x={32} y={154} w={196} h={48} title="2–3. Trap Dispatch (IVT)" sub="syscall / int 0x80 → entry" stroke="#F59E0B" />
        <SvgNode x={252} y={154} w={196} h={48} title="4. Validate fd & buf" sub="Check perms + user bounds" stroke="#A78BFA" />
        <SvgNode x={472} y={154} w={196} h={48} title="5. VFS / Driver Read" sub="DMA block → copy to buf" stroke="#22D3EE" />

        {/* Transitions */}
        <line x1={122} y1={88} x2={122} y2={154} stroke="#F59E0B" strokeWidth={2} markerEnd="url(#u1s-amber)" />
        <text x={130} y={114} fill="#FCD34D" fontSize={9} fontWeight={600} fontFamily="ui-monospace, monospace">trap (1 → 0)</text>
        <line x1={228} y1={178} x2={252} y2={178} stroke="#22D3EE" strokeWidth={1.6} markerEnd="url(#u1s-cyan)" />
        <line x1={448} y1={178} x2={472} y2={178} stroke="#22D3EE" strokeWidth={1.6} markerEnd="url(#u1s-cyan)" />
        <line x1={578} y1={154} x2={578} y2={88} stroke="#34D399" strokeWidth={2} markerEnd="url(#u1s-emerald)" />
        <text x={586} y={114} fill="#6EE7B7" fontSize={9} fontWeight={600} fontFamily="ui-monospace, monospace">iret (0 → 1)</text>
        <text x={352} y={66} textAnchor="middle" fill="#94A3B8" fontSize={9.5} fontFamily="ui-monospace, monospace">Params: Registers (fastest) • RAM Block • Stack</text>
      </svg>
    ),
  },

  'os-structures-compare': {
    title: 'Kernel Architectures: Monolithic vs. Layered vs. Microkernel',
    subtitle: 'Direct Intra-Kernel Speed vs. User-Space Fault Isolation',
    caption:
      'Monolithic kernels invoke services via fast Ring-0 function calls; Layered kernels enforce strict k → k-1 ordering; Microkernels isolate drivers as restartable User-Mode servers communicating via IPC.',
    accent: '#A78BFA',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 700 220" className="w-full min-w-[500px]" role="img" aria-label="Comparison of monolithic, layered, and microkernel OS structures">
        {/* Monolithic */}
        <rect x={14} y={14} width={214} height={192} rx={12} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.3} />
        <text x={121} y={34} textAnchor="middle" fill="#93C5FD" fontSize={12} fontWeight={700}>Monolithic (Linux / BSD)</text>
        <SvgNode x={28} y={44} w={186} h={34} title="User Apps" stroke="#94A3B8" accentBar={false} />
        <rect x={28} y={88} width={186} height={82} rx={8} fill="#10213A" stroke="#60A5FA" strokeWidth={1.2} />
        <text x={121} y={108} textAnchor="middle" fill="#F1F5F9" fontSize={10.5} fontWeight={650}>Single Ring-0 Kernel Space</text>
        <text x={121} y={126} textAnchor="middle" fill="#93C5FD" fontSize={9} fontFamily="ui-monospace, monospace">Scheduler • VM • VFS</text>
        <text x={121} y={142} textAnchor="middle" fill="#93C5FD" fontSize={9} fontFamily="ui-monospace, monospace">IPC • TCP/IP • Drivers</text>
        <text x={121} y={159} textAnchor="middle" fill="#34D399" fontSize={8.5}>Direct fn calls (Fastest)</text>
        <text x={121} y={191} textAnchor="middle" fill="#FCA5A5" fontSize={8.8} fontFamily="ui-monospace, monospace">1 driver bug = Panic</text>

        {/* Layered */}
        <rect x={243} y={14} width={214} height={192} rx={12} fill="#0F172A" stroke="#22D3EE" strokeWidth={1.3} />
        <text x={350} y={34} textAnchor="middle" fill="#67E8F9" fontSize={12} fontWeight={700}>Layered (THE / Venus)</text>
        {[
          { y: 44, t: 'Layer N: User Interface', c: '#A78BFA' },
          { y: 74, t: 'Layer 3: I/O & Buffering', c: '#60A5FA' },
          { y: 104, t: 'Layer 2: Operator / Comms', c: '#22D3EE' },
          { y: 134, t: 'Layer 1: Memory & Drum', c: '#34D399' },
          { y: 164, t: 'Layer 0: Hardware & Alloc', c: '#F59E0B' },
        ].map((ly) => (
          <g key={ly.t}>
            <rect x={257} y={ly.y} width={186} height={24} rx={5} fill={`${ly.c}1A`} stroke={ly.c} strokeWidth={1.1} />
            <text x={350} y={ly.y + 15.5} textAnchor="middle" fill="#F1F5F9" fontSize={9.4} fontWeight={600}>{ly.t}</text>
          </g>
        ))}
        <text x={350} y={200} textAnchor="middle" fill="#94A3B8" fontSize={8.5} fontFamily="ui-monospace, monospace">Calls strictly k → k - 1</text>

        {/* Microkernel */}
        <rect x={472} y={14} width={214} height={192} rx={12} fill="#0F172A" stroke="#A78BFA" strokeWidth={1.3} />
        <text x={579} y={34} textAnchor="middle" fill="#C4B5FD" fontSize={12} fontWeight={700}>Microkernel (QNX / L4)</text>
        <SvgNode x={486} y={44} w={58} h={42} title="App" stroke="#94A3B8" accentBar={false} fontSize={9.8} />
        <SvgNode x={550} y={44} w={58} h={42} title="FS Srv" stroke="#34D399" fontSize={9.5} />
        <SvgNode x={614} y={44} w={58} h={42} title="Driver" stroke="#F59E0B" fontSize={9.5} />
        <text x={579} y={102} textAnchor="middle" fill="#C4B5FD" fontSize={8.5} fontFamily="ui-monospace, monospace">↕ User-Space Message IPC ↕</text>
        <line x1={486} y1={110} x2={672} y2={110} stroke="#A78BFA" strokeDasharray="4 3" strokeWidth={1} />
        <rect x={486} y={120} width={186} height={50} rx={8} fill="#1C1638" stroke="#A78BFA" strokeWidth={1.3} />
        <text x={579} y={141} textAnchor="middle" fill="#F1F5F9" fontSize={10.5} fontWeight={650}>Minimal Ring-0 Core</text>
        <text x={579} y={158} textAnchor="middle" fill="#C4B5FD" fontSize={9} fontFamily="ui-monospace, monospace">IPC • Basic MM • Scheduling</text>
        <text x={579} y={191} textAnchor="middle" fill="#6EE7B7" fontSize={8.8} fontFamily="ui-monospace, monospace">Strong fault containment</text>
      </svg>
    ),
  },

  'virtual-machine-arch': {
    title: 'Type-1 (Bare-Metal) vs. Type-2 (Hosted) vs. Containers',
    subtitle: 'Virtualizing Complete Hardware (VMM) vs. Sharing One Host Kernel',
    caption:
      'Type-1 hypervisors run directly in Ring -1 (VT-x / AMD-V) for near-native cloud performance; Type-2 hypervisors sit atop a Host OS; Containers share a single host kernel for lightweight isolation.',
    accent: '#A78BFA',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 700 205" className="w-full min-w-[500px]" role="img" aria-label="Type 1 hypervisor, Type 2 hypervisor, and OS containers">
        {/* Type 1 */}
        <text x={118} y={20} textAnchor="middle" fill="#67E8F9" fontSize={11.5} fontWeight={700}>Type 1 (Bare-Metal)</text>
        <SvgNode x={16} y={30} w={98} h={56} title="VM 1" sub="Guest OS" sub2="Apps" stroke="#60A5FA" fontSize={10.5} />
        <SvgNode x={122} y={30} w={98} h={56} title="VM 2" sub="Guest OS" sub2="Apps" stroke="#34D399" fontSize={10.5} />
        <SvgNode x={16} y={96} w={204} h={42} title="Hypervisor / VMM (Ring -1)" sub="ESXi • KVM • Hyper-V • Xen" stroke="#22D3EE" fill="#0B1D2C" fontSize={10} />
        <SvgNode x={16} y={148} w={204} h={38} title="Physical Server Hardware" stroke="#F59E0B" fontSize={10.5} />

        {/* Type 2 */}
        <text x={350} y={20} textAnchor="middle" fill="#C4B5FD" fontSize={11.5} fontWeight={700}>Type 2 (Hosted)</text>
        <SvgNode x={248} y={30} w={204} h={40} title="Guest VM (Apps + Guest OS)" stroke="#60A5FA" fontSize={10} />
        <SvgNode x={248} y={77} w={204} h={32} title="Hosted VMM (VirtualBox / VMware)" stroke="#A78BFA" fontSize={9.6} />
        <SvgNode x={248} y={116} w={204} h={32} title="Host OS (Windows / Linux / macOS)" stroke="#818CF8" fontSize={9.6} />
        <SvgNode x={248} y={155} w={204} h={31} title="Physical Hardware" stroke="#F59E0B" fontSize={10} />

        {/* Containers */}
        <text x={582} y={20} textAnchor="middle" fill="#6EE7B7" fontSize={11.5} fontWeight={700}>OS Containers (Docker)</text>
        <SvgNode x={480} y={30} w={98} h={56} title="Ctr A" sub="App + Bins" stroke="#34D399" fontSize={10.5} />
        <SvgNode x={586} y={30} w={98} h={56} title="Ctr B" sub="App + Bins" stroke="#60A5FA" fontSize={10.5} />
        <SvgNode x={480} y={96} w={204} h={42} title="Shared Host OS Kernel" sub="namespaces + cgroups" stroke="#34D399" fill="#0B1F1B" fontSize={10} />
        <SvgNode x={480} y={148} w={204} h={38} title="Physical Hardware" stroke="#F59E0B" fontSize={10.5} />
      </svg>
    ),
  },

  'unix-vs-windows': {
    title: 'UNIX/POSIX vs. Windows NT Layered Architecture',
    subtitle: 'Case Study Comparison of Two Landmark Production OS Families',
    caption:
      'UNIX unifies devices and files behind a monolithic kernel with inodes and fork()+exec(); Windows NT adopts an object-based modular hybrid kernel with HAL, Executive, Win32 Subsystem, and NTFS MFT.',
    accent: '#60A5FA',
    badge: 'Comparison',
    render: () => (
      <svg viewBox="0 0 700 220" className="w-full min-w-[500px]" role="img" aria-label="UNIX vs Windows NT architectural block diagram">
        {/* UNIX */}
        <rect x={16} y={14} width={324} height={192} rx={12} fill="#0F172A" stroke="#34D399" strokeWidth={1.3} />
        <text x={178} y={35} textAnchor="middle" fill="#6EE7B7" fontSize={12.5} fontWeight={700}>UNIX / POSIX / Linux</text>
        <SvgNode x={32} y={46} w={292} h={34} title="Shells & Utilities (bash, grep, gcc)" sub="Composable pipes • User Space" stroke="#94A3B8" accentBar={false} fontSize={10.2} />
        <SvgNode x={32} y={88} w={292} h={28} title="POSIX Syscall Interface (fork, exec, open, read)" stroke="#34D399" fontSize={9.6} />
        <SvgNode x={32} y={124} w={140} h={38} title="Process & Sched" sub="PCB / task_struct" stroke="#60A5FA" fontSize={9.6} />
        <SvgNode x={184} y={124} w={140} h={38} title="VFS & Inodes" sub="Everything = File" stroke="#22D3EE" fontSize={9.6} />
        <SvgNode x={32} y={170} w={292} h={26} title="Monolithic Kernel + Device Drivers • /etc text" stroke="#F59E0B" fontSize={9.4} accentBar={false} />

        {/* Windows NT */}
        <rect x={360} y={14} width={324} height={192} rx={12} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.3} />
        <text x={522} y={35} textAnchor="middle" fill="#93C5FD" fontSize={12.5} fontWeight={700}>Microsoft Windows NT Architecture</text>
        <SvgNode x={376} y={46} w={292} h={34} title="Win32 API Subsystem (csrss) & Services" sub="CreateProcess() • lsass • Registry" stroke="#A78BFA" fontSize={10} />
        <SvgNode x={376} y={88} w={292} h={28} title="Windows Executive (Object / VM / I/O Managers)" stroke="#60A5FA" fontSize={9.5} />
        <SvgNode x={376} y={124} w={140} h={38} title="NT Kernel Core" sub="Hybrid Micro-Core" stroke="#818CF8" fontSize={9.6} />
        <SvgNode x={528} y={124} w={140} h={38} title="NTFS + Win32k" sub="Master File Table" stroke="#22D3EE" fontSize={9.6} />
        <SvgNode x={376} y={170} w={292} h={26} title="Hardware Abstraction Layer (hal.dll) + .sys Drivers" stroke="#F59E0B" fontSize={9.4} accentBar={false} />
      </svg>
    ),
  },

  'booting-sequence': {
    title: 'Computer System Booting Sequence (Power-On to User Shell)',
    caption: 'Sequential bootstrap chain from ROM/UEFI POST through Boot Loader to OS Kernel and login shell.',
    accent: '#60A5FA',
    badge: 'Timeline',
    render: () => (
      <svg viewBox="0 0 680 126" className="w-full min-w-[480px]" role="img" aria-label="Booting sequence">
        <DiagramArrowDefs prefix="u1b" />
        <SvgNode x={12} y={24} w={118} h={74} title="1. BIOS/UEFI" sub="POST + ROM" stroke="#F59E0B" />
        <line x1={130} y1={61} x2={148} y2={61} stroke="#60A5FA" strokeWidth={1.8} markerEnd="url(#u1b-blue)" />
        <SvgNode x={150} y={24} w={118} h={74} title="2. MBR / EFI" sub="Boot Sector 0" stroke="#60A5FA" />
        <line x1={268} y1={61} x2={286} y2={61} stroke="#60A5FA" strokeWidth={1.8} markerEnd="url(#u1b-blue)" />
        <SvgNode x={288} y={24} w={118} h={74} title="3. Bootloader" sub="GRUB / WinBoot" stroke="#A78BFA" />
        <line x1={406} y1={61} x2={424} y2={61} stroke="#60A5FA" strokeWidth={1.8} markerEnd="url(#u1b-blue)" />
        <SvgNode x={426} y={24} w={118} h={74} title="4. OS Kernel" sub="Drivers + PID 1" stroke="#22D3EE" fill="#0B1B2A" />
        <line x1={544} y1={61} x2={562} y2={61} stroke="#34D399" strokeWidth={1.8} markerEnd="url(#u1b-emerald)" />
        <SvgNode x={564} y={24} w={104} h={74} title="5. Shell" sub="User Login" stroke="#34D399" />
      </svg>
    ),
  },

  'distributed-os-arch': {
    title: 'Distributed vs. Network Operating System',
    caption: 'Loosely coupled autonomous nodes (own CPU + local memory) interconnected over a high-speed network.',
    accent: '#60A5FA',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 660 182" className="w-full min-w-[460px]" role="img" aria-label="Distributed OS architecture">
        <SvgNode x={26} y={18} w={172} h={64} title="Node A" sub="CPU_A + Local RAM_A" stroke="#60A5FA" />
        <SvgNode x={244} y={18} w={172} h={64} title="Node B" sub="CPU_B + Local RAM_B" stroke="#A78BFA" />
        <SvgNode x={462} y={18} w={172} h={64} title="Node C" sub="CPU_C + Local RAM_C" stroke="#22D3EE" />
        <line x1={112} y1={82} x2={112} y2={114} stroke="#60A5FA" strokeWidth={1.8} />
        <line x1={330} y1={82} x2={330} y2={114} stroke="#A78BFA" strokeWidth={1.8} />
        <line x1={548} y1={82} x2={548} y2={114} stroke="#22D3EE" strokeWidth={1.8} />
        <SvgNode x={62} y={114} w={536} h={50} title="Communication Network + Message Passing / Single System Image" sub="Heartbeat Failure Detection • Location Transparency • Load Sharing" stroke="#60A5FA" fill="#0B1626" />
      </svg>
    ),
  },
};
