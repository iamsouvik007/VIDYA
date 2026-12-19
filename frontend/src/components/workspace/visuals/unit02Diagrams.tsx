import React from 'react';
import { ComparisonVisual } from './ComparisonVisual';
import { GanttChartVisual } from './GanttChartVisual';
import { DiagramArrowDefs, SvgNode, SvgPill } from './svgPrimitives';
import type { DiagramEntry } from './unit01Diagrams';

export const UNIT_02_DIAGRAMS: Record<string, DiagramEntry> = {
  'pcb-anatomy': {
    title: 'Process Control Block (PCB) & Virtual Address Space',
    subtitle: 'Kernel task_struct Metadata vs. Four-Region User Address Space',
    caption:
      'The kernel tracks every process through its private PCB (PID, PC, registers, CR3, open FDs), while the user address space separates Text, Data, upward-growing Heap, and downward-growing Stack.',
    accent: '#60A5FA',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 700 225" className="w-full min-w-[500px]" role="img" aria-label="PCB anatomy and process address space">
        <DiagramArrowDefs prefix="u2pcb" />
        {/* Left: PCB */}
        <rect x={16} y={14} width={316} height={198} rx={12} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.4} />
        <text x={174} y={35} textAnchor="middle" fill="#93C5FD" fontSize={12} fontWeight={700}>Kernel PCB  (Linux task_struct)</text>
        {[
          { y: 46, l: 'PID / PPID / UID / GID', r: 'Identity', c: '#60A5FA' },
          { y: 74, l: 'Process State (Ready/Wait/Run)', r: 'Lifecycle', c: '#22D3EE' },
          { y: 102, l: 'Program Counter & CPU Regs', r: 'Context', c: '#F59E0B' },
          { y: 130, l: 'Priority • Queue ptrs • Slice', r: 'Scheduling', c: '#A78BFA' },
          { y: 158, l: 'CR3 Page Table Base • Limits', r: 'Memory / MMU', c: '#34D399' },
          { y: 184, l: 'Open FDs • CPU Accounting', r: 'I/O & Quota', c: '#818CF8' },
        ].map((f) => (
          <g key={f.l}>
            <rect x={28} y={f.y} width={292} height={22} rx={5} fill="#0B1120" stroke={`${f.c}55`} strokeWidth={1} />
            <text x={38} y={f.y + 14.5} fill="#F1F5F9" fontSize={9.6} fontFamily="ui-monospace, monospace">{f.l}</text>
            <text x={310} y={f.y + 14.5} textAnchor="end" fill={f.c} fontSize={8.8} fontWeight={600}>{f.r}</text>
          </g>
        ))}

        {/* Link arrow */}
        <line x1={332} y1={169} x2={368} y2={169} stroke="#34D399" strokeWidth={1.6} markerEnd="url(#u2pcb-emerald)" />
        <text x={350} y={160} textAnchor="middle" fill="#6EE7B7" fontSize={8} fontFamily="ui-monospace, monospace">maps</text>

        {/* Right: Address Space */}
        <rect x={368} y={14} width={316} height={198} rx={12} fill="#0F172A" stroke="#A78BFA" strokeWidth={1.4} />
        <text x={526} y={35} textAnchor="middle" fill="#C4B5FD" fontSize={12} fontWeight={700}>Process Virtual Address Space</text>
        <SvgNode x={388} y={46} w={236} h={34} title="Stack (Locals • Call Frames)" sub="Read / Write" stroke="#F87171" fontSize={10.2} />
        <line x1={648} y1={52} x2={648} y2={88} stroke="#F87171" strokeWidth={2} markerEnd="url(#u2pcb-rose)" />
        <text x={656} y={76} fill="#FCA5A5" fontSize={8.5} fontFamily="ui-monospace, monospace">↓</text>

        <rect x={388} y={88} width={236} height={28} rx={6} fill="#070B14" stroke="#334155" strokeDasharray="4 3" />
        <text x={506} y={105.5} textAnchor="middle" fill="#64748B" fontSize={9.2} fontFamily="ui-monospace, monospace">Unallocated Virtual Hole</text>

        <SvgNode x={388} y={124} w={236} h={32} title="Heap (malloc / new)" sub="Dynamic RAM" stroke="#60A5FA" fontSize={10.2} />
        <line x1={648} y1={148} x2={648} y2={112} stroke="#60A5FA" strokeWidth={2} markerEnd="url(#u2pcb-blue)" />
        <text x={656} y={132} fill="#93C5FD" fontSize={8.5} fontFamily="ui-monospace, monospace">↑</text>

        <SvgNode x={388} y={162} w={114} h={38} title="Data / BSS" sub="Globals (R/W)" stroke="#A78BFA" fontSize={9.8} />
        <SvgNode x={510} y={162} w={114} h={38} title="Text (Code)" sub="Read+Exec" stroke="#34D399" fontSize={9.8} />
      </svg>
    ),
  },

  'fork-process-states': {
    title: 'POSIX fork() / exec() / wait() & Orphan vs. Zombie States',
    subtitle: 'Parent-Child Process Tree Lifecycles Rooted at PID 1 (init / systemd)',
    caption:
      'If a child exits before the parent calls wait(), its PCB remains briefly as a Zombie (Z). If a parent exits first, the running child becomes an Orphan automatically adopted by PID 1.',
    accent: '#34D399',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 680 182" className="w-full min-w-[480px]" role="img" aria-label="UNIX fork, orphan, and zombie states">
        <DiagramArrowDefs prefix="u2fk" />
        <SvgNode x={16} y={56} w={156} h={68} title="Parent Process" sub="pid = fork()" sub2="gets childPID (>0)" stroke="#60A5FA" fontSize={11} />
        <line x1={172} y1={74} x2={224} y2={46} stroke="#F87171" strokeWidth={1.8} markerEnd="url(#u2fk-rose)" />
        <line x1={172} y1={106} x2={224} y2={132} stroke="#F59E0B" strokeWidth={1.8} markerEnd="url(#u2fk-amber)" />
        <SvgNode x={226} y={16} w={204} h={60} title="Child Exits First → Zombie (Z)" sub="Memory freed; PCB kept" sub2="Awaits parent wait()" stroke="#F87171" fontSize={10.2} />
        <SvgNode x={226} y={104} w={204} h={60} title="Parent Dies First → Orphan" sub="Still running normally" sub2="Reparented automatically" stroke="#F59E0B" fontSize={10.2} />
        <line x1={430} y1={46} x2={474} y2={46} stroke="#34D399" strokeWidth={1.8} markerEnd="url(#u2fk-emerald)" />
        <line x1={430} y1={134} x2={474} y2={134} stroke="#60A5FA" strokeWidth={1.8} markerEnd="url(#u2fk-blue)" />
        <SvgNode x={476} y={16} w={188} h={60} title="Parent Calls wait()" sub="Reads exit status" sub2="PCB reaped cleanly" stroke="#34D399" fontSize={10.4} />
        <SvgNode x={476} y={104} w={188} h={60} title="init / systemd (PID 1)" sub="Becomes new PPID" sub2="Reaps when child exits" stroke="#22D3EE" fontSize={10.4} />
      </svg>
    ),
  },

  'process-states-7': {
    title: '7-State Process Lifecycle (With Suspend / Swap States)',
    subtitle: '5 Core In-RAM States + 2 Medium-Term Swapped Disk States',
    caption:
      'Critical invariant: Waiting/Blocked ALWAYS returns to Ready on I/O completion — never directly to Running. Swap-out transitions free DRAM frames during overload.',
    accent: '#60A5FA',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 700 250" className="w-full min-w-[520px]" role="img" aria-label="Seven-state process transition diagram">
        <DiagramArrowDefs prefix="u2ps" />
        {/* Memory region labels */}
        <rect x={14} y={12} width={672} height={154} rx={12} fill="#0F172A" stroke="#1E293B" strokeDasharray="5 3" />
        <SvgPill x={24} y={18} w={128} text="MAIN MEMORY (RAM)" color="#60A5FA" />
        <rect x={14} y={176} width={672} height={64} rx={12} fill="#141326" stroke="#8B5CF6" strokeOpacity={0.35} strokeDasharray="5 3" />
        <SvgPill x={24} y={182} w={146} text="DISK SWAP (SUSPENDED)" color="#A78BFA" />

        {/* States */}
        <SvgNode x={26} y={50} w={92} h={42} title="New" stroke="#94A3B8" fontSize={11} />
        <SvgNode x={172} y={50} w={106} h={42} title="Ready" stroke="#60A5FA" fontSize={11} />
        <SvgNode x={356} y={50} w={112} h={42} title="Running" stroke="#22D3EE" fill="#0B1D2C" fontSize={11} />
        <SvgNode x={548} y={50} w={122} h={42} title="Terminated" stroke="#34D399" fontSize={11} />
        <SvgNode x={260} y={118} w={148} h={40} title="Waiting / Blocked" stroke="#F59E0B" fontSize={10.5} />

        <SvgNode x={148} y={190} w={154} h={40} title="Ready Suspend" stroke="#A78BFA" fontSize={10.5} />
        <SvgNode x={386} y={190} w={158} h={40} title="Blocked Suspend" stroke="#F87171" fontSize={10.5} />

        {/* Core Transitions */}
        <line x1={118} y1={71} x2={170} y2={71} stroke="#60A5FA" strokeWidth={1.7} markerEnd="url(#u2ps-blue)" />
        <text x={144} y={64} textAnchor="middle" fill="#93C5FD" fontSize={8.2}>Admit</text>

        <line x1={278} y1={63} x2={354} y2={63} stroke="#22D3EE" strokeWidth={1.7} markerEnd="url(#u2ps-cyan)" />
        <text x={316} y={56} textAnchor="middle" fill="#67E8F9" fontSize={8.2}>Dispatch</text>

        <line x1={356} y1={81} x2={280} y2={81} stroke="#F59E0B" strokeWidth={1.5} markerEnd="url(#u2ps-amber)" />
        <text x={318} y={93} textAnchor="middle" fill="#FCD34D" fontSize={8}>Time Slice / Preempt</text>

        <line x1={468} y1={71} x2={546} y2={71} stroke="#34D399" strokeWidth={1.7} markerEnd="url(#u2ps-emerald)" />
        <text x={507} y={64} textAnchor="middle" fill="#6EE7B7" fontSize={8.2}>Exit / Kill</text>

        <line x1={418} y1={92} x2={380} y2={118} stroke="#F59E0B" strokeWidth={1.6} markerEnd="url(#u2ps-amber)" />
        <text x={432} y={110} textAnchor="middle" fill="#FCD34D" fontSize={8}>I/O Wait</text>

        <line x1={275} y1={118} x2={232} y2={92} stroke="#60A5FA" strokeWidth={1.6} markerEnd="url(#u2ps-blue)" />
        <text x={225} y={114} textAnchor="middle" fill="#93C5FD" fontSize={8}>I/O Done</text>

        {/* Suspend arrows */}
        <line x1={212} y1={92} x2={212} y2={188} stroke="#A78BFA" strokeWidth={1.3} strokeDasharray="3 2" markerEnd="url(#u2ps-violet)" />
        <line x1={242} y1={190} x2={242} y2={94} stroke="#60A5FA" strokeWidth={1.3} strokeDasharray="3 2" markerEnd="url(#u2ps-blue)" />
        <text x={180} y={156} textAnchor="middle" fill="#C4B5FD" fontSize={7.8}>Swap Out</text>
        <text x={245} y={175} textAnchor="middle" fill="#93C5FD" fontSize={7.8}>Swap In</text>

        <line x1={388} y1={158} x2={428} y2={188} stroke="#F87171" strokeWidth={1.4} strokeDasharray="3 2" markerEnd="url(#u2ps-rose)" />
        <text x={442} y={173} textAnchor="middle" fill="#FCA5A5" fontSize={7.8}>Swap Out</text>

        <line x1={386} y1={210} x2={304} y2={210} stroke="#60A5FA" strokeWidth={1.6} markerEnd="url(#u2ps-blue)" />
        <text x={345} y={204} textAnchor="middle" fill="#93C5FD" fontSize={8}>Event Done</text>
      </svg>
    ),
  },

  'context-switch-seq': {
    title: 'Vertical Context Switch Sequence (Process P0 ↔ P1)',
    subtitle: 'Direct Register Overhead + Indirect Cold Cache / TLB Penalty',
    caption:
      'During the kernel save/restore window, neither P0 nor P1 executes useful user instructions — making context switching pure scheduling overhead.',
    accent: '#F59E0B',
    badge: 'Timeline',
    render: () => (
      <svg viewBox="0 0 680 206" className="w-full min-w-[480px]" role="img" aria-label="Context switch timeline between P0 and P1">
        <DiagramArrowDefs prefix="u2cs" />
        {/* Timelines */}
        <line x1={120} y1={26} x2={120} y2={192} stroke="#334155" strokeWidth={2} />
        <line x1={340} y1={26} x2={340} y2={192} stroke="#F59E0B" strokeWidth={1.8} strokeDasharray="4 3" />
        <line x1={560} y1={26} x2={560} y2={192} stroke="#334155" strokeWidth={2} />
        <SvgPill x={66} y={6} w={108} text="PROCESS P0" color="#60A5FA" />
        <SvgPill x={274} y={6} w={132} text="OS KERNEL (Mode 0)" color="#F59E0B" />
        <SvgPill x={506} y={6} w={108} text="PROCESS P1" color="#34D399" />

        <SvgNode x={40} y={36} w={160} h={34} title="1. Executing (User)" stroke="#60A5FA" fontSize={10} />
        <line x1={200} y1={56} x2={244} y2={76} stroke="#F59E0B" strokeWidth={1.8} markerEnd="url(#u2cs-amber)" />
        <text x={225} y={54} textAnchor="middle" fill="#FCD34D" fontSize={8.2}>IRQ / Timer</text>

        <SvgNode x={246} y={68} w={188} h={36} title="2. Save State → PCB_0" sub="Regs, PC, SP, FLAGS" stroke="#F59E0B" fontSize={9.8} />
        <SvgNode x={246} y={114} w={188} h={36} title="3–4. Reload PCB_1 + CR3" sub="Flush / Tag TLB • Pure OH" stroke="#A78BFA" fontSize={9.8} />
        <line x1={340} y1={104} x2={340} y2={114} stroke="#A78BFA" strokeWidth={1.6} />

        <line x1={434} y1={134} x2={478} y2={156} stroke="#34D399" strokeWidth={1.8} markerEnd="url(#u2cs-emerald)" />
        <text x={464} y={134} textAnchor="middle" fill="#6EE7B7" fontSize={8.2}>iret (Mode 1)</text>
        <SvgNode x={480} y={148} w={160} h={34} title="5. Executing (User)" stroke="#34D399" fontSize={10} />

        <rect x={28} y={84} width={184} height={92} rx={8} fill="#0F172A" stroke="#1E293B" />
        <text x={120} y={126} textAnchor="middle" fill="#64748B" fontSize={10} fontFamily="ui-monospace, monospace">P0 Idle in Ready</text>
        <text x={120} y={143} textAnchor="middle" fill="#475569" fontSize={8.8}>(Waiting next slice)</text>

        <rect x={468} y={38} width={184} height={92} rx={8} fill="#0F172A" stroke="#1E293B" />
        <text x={560} y={82} textAnchor="middle" fill="#64748B" fontSize={10} fontFamily="ui-monospace, monospace">P1 Idle in Ready</text>
        <text x={560} y={99} textAnchor="middle" fill="#475569" fontSize={8.8}>(Saved inside PCB_1)</text>
      </svg>
    ),
  },

  'process-vs-thread': {
    title: 'Single-Threaded vs. Multi-Threaded Process Address Space',
    subtitle: 'Shared Code/Data/Heap/Files vs. Private Thread Execution State',
    caption:
      'Intra-process threads avoid reloading CR3 page tables because they share Text, Data, Heap, and Open FDs — keeping only PC, Registers, and Call Stack private.',
    accent: '#34D399',
    badge: 'Comparison',
    render: () => (
      <svg viewBox="0 0 680 185" className="w-full min-w-[480px]" role="img" aria-label="Single-threaded vs multi-threaded process">
        <rect x={16} y={16} width={274} height={152} rx={12} fill="#0F172A" stroke="#64748B" strokeWidth={1.3} />
        <text x={153} y={36} textAnchor="middle" fill="#CBD5E1" fontSize={11.5} fontWeight={700}>Single-Threaded Process</text>
        <SvgNode x={32} y={48} w={242} h={38} title="Code • Data • Heap • Open Files" stroke="#60A5FA" fontSize={9.8} />
        <SvgNode x={32} y={96} w={242} h={56} title="1 Thread Context" sub="PC • Registers • Call Stack" stroke="#94A3B8" fontSize={10} />

        <rect x={312} y={16} width={352} height={152} rx={12} fill="#0F172A" stroke="#34D399" strokeWidth={1.4} />
        <text x={488} y={36} textAnchor="middle" fill="#6EE7B7" fontSize={11.5} fontWeight={700}>Multi-Threaded Process (Same CR3)</text>
        <SvgNode x={328} y={48} w={320} h={38} title="SHARED: Code • Global Data • Heap • Open FDs" stroke="#22D3EE" fill="#0B1D2C" fontSize={9.8} />
        <SvgNode x={328} y={98} w={100} h={54} title="Thread 1" sub="PC • Regs" sub2="Stack 1" stroke="#60A5FA" fontSize={10} />
        <SvgNode x={438} y={98} w={100} h={54} title="Thread 2" sub="PC • Regs" sub2="Stack 2" stroke="#A78BFA" fontSize={10} />
        <SvgNode x={548} y={98} w={100} h={54} title="Thread 3" sub="PC • Regs" sub2="Stack 3" stroke="#F59E0B" fontSize={10} />
      </svg>
    ),
  },

  'ult-vs-klt': {
    title: 'User-Level Threads (ULT) vs. Kernel-Level Threads (KLT)',
    subtitle: 'Management Boundary, Blocking Syscall Blast Radius & Multicore Scale',
    caption:
      'ULT switches stay fast in User Space yet stall the entire process on a blocking syscall; KLTs cross into Kernel Space on switch yet run genuinely in parallel across CPU cores.',
    accent: '#A78BFA',
    badge: 'Comparison',
    render: () => (
      <svg viewBox="0 0 680 190" className="w-full min-w-[480px]" role="img" aria-label="User-level vs kernel-level threads">
        <line x1={16} y1={104} x2={664} y2={104} stroke="#334155" strokeDasharray="6 4" strokeWidth={1.3} />
        <text x={340} y={99} textAnchor="middle" fill="#64748B" fontSize={8.8} fontFamily="ui-monospace, monospace">USER / KERNEL BOUNDARY</text>

        <rect x={18} y={14} width={300} height={76} rx={10} fill="#13162A" stroke="#A78BFA" />
        <text x={168} y={32} textAnchor="middle" fill="#C4B5FD" fontSize={11} fontWeight={700}>ULT (User Library Manages All)</text>
        {['U1', 'U2', 'U3', 'U4'].map((u, idx) => (
          <g key={u}>
            <rect x={34 + idx * 69} y={44} width={58} height={32} rx={6} fill="#0F172A" stroke="#A78BFA" />
            <text x={63 + idx * 69} y={64} textAnchor="middle" fill="#F1F5F9" fontSize={10} fontWeight={600}>{u}</text>
          </g>
        ))}
        <SvgNode x={18} y={118} w={300} h={54} title="Kernel Sees 1 Single Entity" sub="1 blocking read() stalls ALL 4 • 1 core max" stroke="#F87171" fontSize={10.2} />

        <rect x={362} y={14} width={300} height={76} rx={10} fill="#0C1B2A" stroke="#22D3EE" />
        <text x={512} y={32} textAnchor="middle" fill="#67E8F9" fontSize={11} fontWeight={700}>KLT (Linux NPTL / Windows)</text>
        {['T1', 'T2', 'T3', 'T4'].map((u, idx) => (
          <g key={u}>
            <rect x={378 + idx * 69} y={44} width={58} height={32} rx={6} fill="#0F172A" stroke="#22D3EE" />
            <text x={407 + idx * 69} y={64} textAnchor="middle" fill="#F1F5F9" fontSize={10} fontWeight={600}>{u}</text>
            <line x1={407 + idx * 69} y1={76} x2={407 + idx * 69} y2={122} stroke="#34D399" strokeWidth={1.5} />
          </g>
        ))}
        <SvgNode x={362} y={118} w={300} h={54} title="Kernel Schedules Each KLT Directly" sub="Independent blocking • True multi-core SMP" stroke="#34D399" fontSize={10.2} />
      </svg>
    ),
  },

  'multithreading-models': {
    title: 'Multithreading Mapping Models (N:1, 1:1, M:N)',
    subtitle: 'Connecting User Threads (U) to Kernel Threads (K)',
    caption:
      'Production OS kernels standardize on 1:1 (Linux/Windows); modern language runtimes (Go goroutines, async executors) multiplex M:N tasks atop an OS kernel thread pool.',
    accent: '#60A5FA',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 690 190" className="w-full min-w-[480px]" role="img" aria-label="Many-to-One, One-to-One, and Many-to-Many thread models">
        {[
          { x: 16, title: 'Many-to-One (N:1)', color: '#F87171', note: 'No SMP • 1 block halts all', u: 3, k: 1, edges: [[0,0],[1,0],[2,0]] },
          { x: 242, title: 'One-to-One (1:1)', color: '#34D399', note: 'Linux / Windows • Max SMP', u: 3, k: 3, edges: [[0,0],[1,1],[2,2]] },
          { x: 468, title: 'Many-to-Many (M:N)', color: '#A78BFA', note: 'Pool flexibility (Go runtime)', u: 4, k: 2, edges: [[0,0],[1,0],[2,1],[3,1]] },
        ].map((m) => {
          const uX = (i: number) => m.x + 28 + (i * 150) / Math.max(1, m.u - 1);
          const kX = (i: number) => m.k === 1 ? m.x + 103 : m.x + 48 + (i * 110) / Math.max(1, m.k - 1);
          return (
            <g key={m.title}>
              <rect x={m.x} y={14} width={206} height={162} rx={12} fill="#0F172A" stroke={m.color} strokeWidth={1.3} />
              <text x={m.x + 103} y={34} textAnchor="middle" fill={m.color} fontSize={11} fontWeight={700}>{m.title}</text>
              <text x={m.x + 24} y={54} fill="#64748B" fontSize={8} fontFamily="ui-monospace, monospace">USER</text>
              <line x1={m.x + 14} y1={96} x2={m.x + 192} y2={96} stroke="#334155" strokeDasharray="3 3" />
              <text x={m.x + 24} y={114} fill="#64748B" fontSize={8} fontFamily="ui-monospace, monospace">KERN</text>
              {m.edges.map(([ui, ki], eIdx) => (
                <line key={eIdx} x1={uX(ui)} y1={72} x2={kX(ki)} y2={122} stroke={m.color} strokeWidth={1.5} opacity={0.85} />
              ))}
              {Array.from({ length: m.u }).map((_, i) => (
                <circle key={`u${i}`} cx={uX(i)} cy={66} r={9} fill="#1E293B" stroke="#93C5FD" strokeWidth={1.5} />
              ))}
              {Array.from({ length: m.k }).map((_, i) => (
                <rect key={`k${i}`} x={kX(i) - 10} y={120} width={20} height={18} rx={4} fill={`${m.color}28`} stroke={m.color} strokeWidth={1.5} />
              ))}
              <text x={m.x + 103} y={162} textAnchor="middle" fill="#CBD5E1" fontSize={8.8} fontFamily="ui-monospace, monospace">{m.note}</text>
            </g>
          );
        })}
      </svg>
    ),
  },

  'scheduler-queues': {
    title: 'Process Scheduling Queuing Diagram (PCB Pointer Movement)',
    subtitle: 'Ready Queue, CPU Dispatch, I/O Queues & Time-Slice Feedback',
    caption:
      'PCBs are never copied across queues — the kernel simply updates linked-list pointers as processes enter Ready, execute on CPU, block for I/O, or get preempted.',
    accent: '#60A5FA',
    badge: 'Diagram',
    render: () => (
      <svg viewBox="0 0 690 212" className="w-full min-w-[500px]" role="img" aria-label="CPU scheduling queuing diagram">
        <DiagramArrowDefs prefix="u2sq" />
        <SvgNode x={16} y={24} w={132} h={48} title="Job Pool (New)" sub="Long-Term Admit" stroke="#A78BFA" fontSize={10.2} />
        <SvgNode x={184} y={24} w={150} h={48} title="Ready Queue" sub="Short-Term Selects" stroke="#60A5FA" fontSize={10.4} />
        <SvgNode x={386} y={24} w={128} h={48} title="CPU Core" sub="Dispatcher Exec" stroke="#22D3EE" fill="#0B1D2C" fontSize={10.6} />
        <SvgNode x={560} y={24} w={112} h={48} title="Terminated" sub="exit() / reap" stroke="#34D399" fontSize={10.2} />

        {/* Feedback rows */}
        <SvgNode x={218} y={102} w={218} h={34} title="Time Slice Expired (Preempt)" stroke="#F59E0B" fontSize={9.6} />
        <SvgNode x={184} y={154} w={150} h={40} title="I/O Device Wait" sub="Disk • NIC • Mutex" stroke="#F87171" fontSize={9.8} />
        <SvgNode x={380} y={154} w={180} h={40} title="Medium-Term Swapper" sub="Swap Out / In on RAM Full" stroke="#A78BFA" fontSize={9.6} />

        <line x1={148} y1={48} x2={182} y2={48} stroke="#A78BFA" strokeWidth={1.7} markerEnd="url(#u2sq-violet)" />
        <line x1={334} y1={48} x2={384} y2={48} stroke="#22D3EE" strokeWidth={1.8} markerEnd="url(#u2sq-cyan)" />
        <line x1={514} y1={48} x2={558} y2={48} stroke="#34D399" strokeWidth={1.7} markerEnd="url(#u2sq-emerald)" />

        <path d="M 450 72 L 450 119 L 438 119" fill="none" stroke="#F59E0B" strokeWidth={1.5} markerEnd="url(#u2sq-amber)" />
        <path d="M 218 119 L 210 119 L 210 74" fill="none" stroke="#60A5FA" strokeWidth={1.5} markerEnd="url(#u2sq-blue)" />

        <path d="M 482 72 L 482 146 L 285 146 L 285 152" fill="none" stroke="#F87171" strokeWidth={1.4} markerEnd="url(#u2sq-rose)" />
        <path d="M 225 154 L 225 74" fill="none" stroke="#60A5FA" strokeWidth={1.4} strokeDasharray="3 2" markerEnd="url(#u2sq-blue)" />
      </svg>
    ),
  },

  'cpu-io-burst-cycle': {
    title: 'CPU–I/O Burst Cycle: CPU-Bound vs. I/O-Bound Profiles',
    subtitle: 'Alternating Execution Phases Governing Scheduler Mix',
    caption:
      'Every process alternates CPU and I/O bursts and terminates on a final short CPU burst. A balanced Ready Queue blends few long CPU-bound jobs with many short I/O-bound jobs.',
    accent: '#22D3EE',
    badge: 'Comparison',
    render: () => (
      <svg viewBox="0 0 680 156" className="w-full min-w-[460px]" role="img" aria-label="CPU-bound vs I/O-bound burst profiles">
        <text x={20} y={24} fill="#93C5FD" fontSize={10.5} fontWeight={700}>CPU-Bound Process (Compiler / Matrix Mult)</text>
        {[
          { x: 20, w: 185, cpu: true }, { x: 210, w: 30, cpu: false },
          { x: 245, w: 195, cpu: true }, { x: 445, w: 30, cpu: false },
          { x: 480, w: 155, cpu: true }, { x: 640, w: 22, cpu: true, exit: true },
        ].map((b, i) => (
          <rect key={i} x={b.x} y={34} width={b.w} height={28} rx={5}
            fill={b.exit ? '#34D39930' : b.cpu ? '#3B82F630' : '#F59E0B22'}
            stroke={b.exit ? '#34D399' : b.cpu ? '#60A5FA' : '#F59E0B'} strokeWidth={1.2} />
        ))}
        <text x={112} y={52} textAnchor="middle" fill="#DBEAFE" fontSize={9.2} fontFamily="ui-monospace, monospace">Long CPU Burst</text>
        <text x={342} y={52} textAnchor="middle" fill="#DBEAFE" fontSize={9.2} fontFamily="ui-monospace, monospace">Long CPU Burst</text>
        <text x={557} y={52} textAnchor="middle" fill="#DBEAFE" fontSize={9.2} fontFamily="ui-monospace, monospace">CPU Burst</text>
        <text x={225} y={52} textAnchor="middle" fill="#FCD34D" fontSize={8}>I/O</text>

        <text x={20} y={96} fill="#67E8F9" fontSize={10.5} fontWeight={700}>I/O-Bound Process (Web Server / Interactive Editor)</text>
        {[
          { x: 20, w: 38, cpu: true }, { x: 63, w: 96, cpu: false },
          { x: 164, w: 34, cpu: true }, { x: 203, w: 112, cpu: false },
          { x: 320, w: 36, cpu: true }, { x: 361, w: 108, cpu: false },
          { x: 474, w: 32, cpu: true }, { x: 511, w: 116, cpu: false },
          { x: 632, w: 30, cpu: true, exit: true },
        ].map((b, i) => (
          <rect key={i} x={b.x} y={106} width={b.w} height={28} rx={5}
            fill={b.exit ? '#34D39930' : b.cpu ? '#22D3EE28' : '#F59E0B20'}
            stroke={b.exit ? '#34D399' : b.cpu ? '#22D3EE' : '#F59E0B'} strokeWidth={1.2} />
        ))}
        <text x={111} y={124} textAnchor="middle" fill="#FCD34D" fontSize={8.8} fontFamily="ui-monospace, monospace">I/O Wait</text>
        <text x={259} y={124} textAnchor="middle" fill="#FCD34D" fontSize={8.8} fontFamily="ui-monospace, monospace">Disk / NIC</text>
        <text x={415} y={124} textAnchor="middle" fill="#FCD34D" fontSize={8.8} fontFamily="ui-monospace, monospace">Keystroke</text>
        <text x={569} y={124} textAnchor="middle" fill="#FCD34D" fontSize={8.8} fontFamily="ui-monospace, monospace">I/O Wait</text>
      </svg>
    ),
  },

  'scheduler-timescales': {
    title: 'Long-Term vs. Medium-Term vs. Short-Term Schedulers',
    subtitle: 'Execution Frequency, Overhead Constraints & RAM Control',
    caption:
      'Long-Term governs admission into RAM; Medium-Term swaps inactive tasks out to prevent thrashing; Short-Term runs every few milliseconds to pick the next CPU core owner.',
    accent: '#818CF8',
    badge: 'Comparison',
    render: () => (
      <ComparisonVisual
        items={[
          {
            title: 'Long-Term (Job Scheduler)',
            tag: 'sec – min',
            accent: '#A78BFA',
            points: [
              'New → Ready (admits into RAM)',
              'Controls Degree of Multiprogramming',
              'Balances CPU-bound & I/O-bound mix',
            ],
            footer: 'Slow & infrequent • Absent on desktop OS',
          },
          {
            title: 'Medium-Term (Swapper)',
            tag: 'pressure',
            accent: '#F59E0B',
            points: [
              'Swaps RAM ↔ Disk (Suspend states)',
              'Relieves DRAM over-allocation',
              'Primary defense against Thrashing',
            ],
            footer: 'Moderate speed • Paging / swap daemons',
          },
          {
            title: 'Short-Term (CPU Scheduler)',
            tag: '10–100 ms',
            accent: '#22D3EE',
            points: [
              'Ready → Running (picks next PCB)',
              'Invokes Dispatcher for switch',
              'Must execute extremely fast (O(1))',
            ],
            footer: 'Always present • Latency critical',
          },
        ]}
      />
    ),
  },

  'gantt-u02-l09-metrics': {
    title: 'Worked RR (q = 2) Metrics Walkthrough',
    subtitle: 'Exact Trace: P1 (AT=0, BT=5) & P2 (AT=1, BT=4)',
    caption:
      'Notice how preemption separates Response Time (RT = First Start − AT) from Waiting Time (WT = TAT − BT): P1 starts immediately at t=0 (RT=0) yet still accumulates WT=4.',
    accent: '#60A5FA',
    badge: 'Gantt Chart',
    render: () => (
      <GanttChartVisual
        unit=" ms"
        maxTime={9}
        rows={[
          {
            heading: 'Round Robin (q = 2 ms)',
            accent: '#60A5FA',
            summaryPill: 'Avg TAT = 8.0 | Avg WT = 3.5 | Avg RT = 0.5',
            slices: [
              { label: 'P1', start: 0, end: 2, color: '#3B82F6' },
              { label: 'P2', start: 2, end: 4, color: '#22D3EE' },
              { label: 'P1', start: 4, end: 6, color: '#3B82F6' },
              { label: 'P2', start: 6, end: 8, color: '#22D3EE' },
              { label: 'P1', start: 8, end: 9, color: '#3B82F6' },
            ],
          },
        ]}
        metricsTitle="Verified Process Metrics"
        metrics={[
          { process: 'P1', at: 0, bt: 5, ct: 9, tat: 9, wt: 4, rt: 0 },
          { process: 'P2', at: 1, bt: 4, ct: 8, tat: 7, wt: 3, rt: 1 },
          { process: 'Average', at: '—', bt: '—', ct: '—', tat: '8.00', wt: '3.50', rt: '0.50' },
        ]}
      />
    ),
  },

  'gantt-u02-l10-fcfs': {
    title: 'FCFS Worked Example & The Convoy Effect',
    subtitle: 'Variable Arrival Trace (P1..P3) + Why Ordering Dramatically Shifts WT',
    caption:
      'Top: Lesson worked trace yields Avg TAT = 5.33 ms, Avg WT = 2.67 ms. Bottom: Putting one long CPU job (24 ms) ahead of two 3 ms jobs multiplies Avg WT nearly 6× (17.0 ms vs 3.0 ms).',
    accent: '#60A5FA',
    badge: 'Gantt Chart',
    render: () => (
      <GanttChartVisual
        unit=""
        rows={[
          {
            heading: 'Worked FCFS: P1(0,4), P2(1,3), P3(2,1)',
            accent: '#60A5FA',
            summaryPill: 'Avg TAT = 5.33 | Avg WT = 2.67 ms',
            slices: [
              { label: 'P1', start: 0, end: 4, color: '#3B82F6' },
              { label: 'P2', start: 4, end: 7, color: '#22D3EE' },
              { label: 'P3', start: 7, end: 8, color: '#8B5CF6' },
            ],
          },
          {
            heading: 'Convoy Effect: P1(24) → P2(3) → P3(3)',
            sublabel: 'All AT = 0',
            accent: '#F87171',
            summaryPill: 'Avg WT = 17.0 ms (Slow!)',
            slices: [
              { label: 'P1', start: 0, end: 24, color: '#F87171', note: '24 ms' },
              { label: 'P2', start: 24, end: 27, color: '#22D3EE', note: '3' },
              { label: 'P3', start: 27, end: 30, color: '#34D399', note: '3' },
            ],
          },
          {
            heading: 'Short Jobs First: P2(3) → P3(3) → P1(24)',
            sublabel: 'All AT = 0',
            accent: '#34D399',
            summaryPill: 'Avg WT = 3.0 ms (5.7× better)',
            slices: [
              { label: 'P2', start: 0, end: 3, color: '#22D3EE', note: '3' },
              { label: 'P3', start: 3, end: 6, color: '#34D399', note: '3' },
              { label: 'P1', start: 6, end: 30, color: '#3B82F6', note: '24 ms' },
            ],
          },
        ]}
      />
    ),
  },

  'gantt-u02-l11-sjf-srtf': {
    title: 'Solved Workload: Non-Preemptive SJF vs. Preemptive SRTF',
    subtitle: 'P1(0,7) • P2(2,4) • P3(4,1) • P4(5,4)',
    caption:
      'SRTF preempts P1 at t=2 (remaining 5 > 4) and preempts P2 at t=4 (remaining 2 > 1), lowering Avg TAT from 8.0 → 7.0 ms and Avg WT from 4.0 → 3.0 ms.',
    accent: '#22D3EE',
    badge: 'Gantt Chart',
    render: () => (
      <GanttChartVisual
        unit=""
        maxTime={16}
        rows={[
          {
            heading: 'Case A — Non-Preemptive SJF',
            accent: '#60A5FA',
            summaryPill: 'Avg TAT = 8.0 | Avg WT = 4.0 ms',
            slices: [
              { label: 'P1', start: 0, end: 7, color: '#3B82F6' },
              { label: 'P3', start: 7, end: 8, color: '#8B5CF6' },
              { label: 'P2', start: 8, end: 12, color: '#22D3EE' },
              { label: 'P4', start: 12, end: 16, color: '#34D399' },
            ],
          },
          {
            heading: 'Case B — Preemptive SJF (SRTF)',
            accent: '#34D399',
            summaryPill: 'Avg TAT = 7.0 | Avg WT = 3.0 ms (Optimal)',
            slices: [
              { label: 'P1', start: 0, end: 2, color: '#3B82F6' },
              { label: 'P2', start: 2, end: 4, color: '#22D3EE' },
              { label: 'P3', start: 4, end: 5, color: '#8B5CF6' },
              { label: 'P2', start: 5, end: 7, color: '#22D3EE' },
              { label: 'P4', start: 7, end: 11, color: '#34D399' },
              { label: 'P1', start: 11, end: 16, color: '#3B82F6' },
            ],
          },
        ]}
        metricsTitle="Case B (SRTF) Verified Metrics"
        metrics={[
          { process: 'P1', at: 0, bt: 7, ct: 16, tat: 16, wt: 9, rt: 0 },
          { process: 'P2', at: 2, bt: 4, ct: 7, tat: 5, wt: 1, rt: 0 },
          { process: 'P3', at: 4, bt: 1, ct: 5, tat: 1, wt: 0, rt: 0 },
          { process: 'P4', at: 5, bt: 4, ct: 11, tat: 6, wt: 2, rt: 2 },
          { process: 'Average', at: '—', bt: '—', ct: '—', tat: '7.00', wt: '3.00', rt: '0.50' },
        ]}
      />
    ),
  },

  'gantt-u02-l12-rr': {
    title: 'Round Robin (q = 4) Solved Gantt Chart & Metrics',
    subtitle: 'P1(0,5) • P2(1,3) • P3(2,1) • P4(3,2)  —  New Arrivals Enter Before Preempted P1',
    caption:
      'At t=4, P2/P3/P4 have already arrived while P1 finishes its 4 ms quantum, so the Ready Queue becomes [P2, P3, P4, P1]. Tuning q keeps ~80% of bursts within one slice.',
    accent: '#A78BFA',
    badge: 'Gantt Chart',
    render: () => (
      <GanttChartVisual
        unit=""
        maxTime={11}
        rows={[
          {
            heading: 'Round Robin (Time Quantum q = 4 ms)',
            accent: '#A78BFA',
            summaryPill: 'Avg TAT = 7.50 | Avg WT = 4.75 | Avg RT = 3.25 ms',
            slices: [
              { label: 'P1', start: 0, end: 4, color: '#3B82F6', note: 'rem=1' },
              { label: 'P2', start: 4, end: 7, color: '#22D3EE', note: 'done' },
              { label: 'P3', start: 7, end: 8, color: '#8B5CF6' },
              { label: 'P4', start: 8, end: 10, color: '#34D399', note: 'done' },
              { label: 'P1', start: 10, end: 11, color: '#3B82F6' },
            ],
          },
        ]}
        metricsTitle="Verified RR (q = 4) Table"
        metrics={[
          { process: 'P1', at: 0, bt: 5, ct: 11, tat: 11, wt: 6, rt: 0 },
          { process: 'P2', at: 1, bt: 3, ct: 7, tat: 6, wt: 3, rt: 3 },
          { process: 'P3', at: 2, bt: 1, ct: 8, tat: 6, wt: 5, rt: 5 },
          { process: 'P4', at: 3, bt: 2, ct: 10, tat: 7, wt: 5, rt: 5 },
          { process: 'Average', at: '—', bt: '—', ct: '—', tat: '7.50', wt: '4.75', rt: '3.25' },
        ]}
      />
    ),
  },

  'preemptive-compare': {
    title: 'Four Scheduling Decision Points: Non-Preemptive vs. Preemptive',
    subtitle: 'State Transitions Where the CPU Scheduler May Reassign a Core',
    caption:
      'Cooperative (non-preemptive) scheduling intervenes ONLY on voluntary block (#1) or termination (#4). Preemptive scheduling adds timer/priority eviction (#2) and wakeup preemption (#3).',
    accent: '#F59E0B',
    badge: 'Comparison',
    render: () => (
      <ComparisonVisual
        items={[
          {
            title: 'Non-Preemptive (Events #1 & #4)',
            tag: 'Cooperative',
            accent: '#60A5FA',
            points: [
              '#1 Running → Waiting (I/O / sleep)',
              '#4 Running → Terminated (exit)',
              'Lower context-switch overhead',
              'Simpler kernel shared-data locking',
            ],
            footer: 'FCFS • Non-Preemptive SJF • Priority',
          },
          {
            title: 'Preemptive (All Events #1–#4)',
            tag: 'Modern OS',
            accent: '#F59E0B',
            points: [
              '#2 Running → Ready (timer / higher prio)',
              '#3 Waiting → Ready (wakeup preempt)',
              'Prevents runaway app screen freezes',
              'Requires mutexes/spinlocks in kernel',
            ],
            footer: 'SRTF • Round Robin • MLFQ • Linux',
          },
        ]}
      />
    ),
  },

  'multiprocessor-scheduling': {
    title: 'SMP Per-Core Queues, Processor Affinity & Push/Pull Migration',
    subtitle: 'Balancing Warm L1/L2 Cache Locality Against Even Core Utilization',
    caption:
      'Keeping threads anchored to their prior core preserves warm caches (Soft/Hard Affinity), while Push/Pull migration and NUMA awareness keep idle cores fed without cross-socket RAM penalties.',
    accent: '#34D399',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 690 190" className="w-full min-w-[480px]" role="img" aria-label="SMP multi-core load balancing and processor affinity">
        <DiagramArrowDefs prefix="u2mp" />
        <rect x={16} y={16} width={206} height={158} rx={12} fill="#0F172A" stroke="#60A5FA" strokeWidth={1.3} />
        <text x={119} y={36} textAnchor="middle" fill="#93C5FD" fontSize={11.5} fontWeight={700}>NUMA Node 0 • Core 0</text>
        <SvgNode x={32} y={46} w={174} h={32} title="Warm L1 / L2 Cache" stroke="#34D399" fontSize={9.6} />
        <SvgNode x={32} y={86} w={174} h={42} title="Private Queue (6 jobs)" sub="T1 • T2 • T3 • T4 • T5 • T6" stroke="#F59E0B" fontSize={9.6} />
        <SvgNode x={32} y={136} w={174} h={28} title="Local DRAM Bank 0" stroke="#60A5FA" accentBar={false} fontSize={9.4} />

        <SvgNode x={252} y={48} w={186} h={84} title="Load Balancer" sub="Push: Monitor evicts excess" sub2="Pull: Idle core steals work" stroke="#A78BFA" fill="#16142B" fontSize={11} />

        <rect x={468} y={16} width={206} height={158} rx={12} fill="#0F172A" stroke="#22D3EE" strokeWidth={1.3} />
        <text x={571} y={36} textAnchor="middle" fill="#67E8F9" fontSize={11.5} fontWeight={700}>NUMA Node 1 • Core 1</text>
        <SvgNode x={484} y={46} w={174} h={32} title="Cold → Warming Cache" stroke="#94A3B8" fontSize={9.6} />
        <SvgNode x={484} y={86} w={174} h={42} title="Private Queue (Idle)" sub="Ready to pull T6" stroke="#22D3EE" fontSize={9.6} />
        <SvgNode x={484} y={136} w={174} h={28} title="Local DRAM Bank 1" stroke="#22D3EE" accentBar={false} fontSize={9.4} />

        <line x1={222} y1={90} x2={250} y2={90} stroke="#F59E0B" strokeWidth={1.8} markerEnd="url(#u2mp-amber)" />
        <line x1={438} y1={90} x2={466} y2={90} stroke="#22D3EE" strokeWidth={1.8} markerEnd="url(#u2mp-cyan)" />
        <text x={345} y={156} textAnchor="middle" fill="#94A3B8" fontSize={9} fontFamily="ui-monospace, monospace">Soft/Hard Affinity pins threads ↔ Migration balances load</text>
      </svg>
    ),
  },

  'realtime-rm-edf': {
    title: 'Real-Time Comparison: RM Misses Deadline While EDF Succeeds',
    subtitle: 'T1 (P=50, C=25) & T2 (P=80, C=35) • Total Utilization U = 93.75% (> RM 82.8% Bound)',
    caption:
      'At t=50, RM blindly lets T1 preempt T2 (static priority), causing T2 to finish only 30/35 units by its deadline t=80. EDF compares deadlines (T2: 80 < T1: 100) and finishes BOTH on time!',
    accent: '#F472B6',
    badge: 'Gantt Chart',
    render: () => (
      <GanttChartVisual
        unit=""
        maxTime={85}
        rows={[
          {
            heading: 'Rate Monotonic (RM — Static: T1 always > T2)',
            accent: '#F87171',
            summaryPill: 'FAIL: T2 completes 30/35 at t=80!',
            slices: [
              { label: 'T1', start: 0, end: 25, color: '#3B82F6', note: '25/25 ✓' },
              { label: 'T2', start: 25, end: 50, color: '#F59E0B', note: '25/35' },
              { label: 'T1', start: 50, end: 75, color: '#3B82F6', note: 'preempts!' },
              { label: 'T2!', start: 75, end: 80, color: '#F87171', note: 'MISS' },
            ],
          },
          {
            heading: 'Earliest Deadline First (EDF — Dynamic Nearest Deadline)',
            accent: '#34D399',
            summaryPill: 'PASS: T2 @60 ≤ 80, T1 @85 ≤ 100',
            slices: [
              { label: 'T1', start: 0, end: 25, color: '#3B82F6', note: 'd=50 ✓' },
              { label: 'T2', start: 25, end: 60, color: '#34D399', note: 'd=80 < 100 ✓' },
              { label: 'T1', start: 60, end: 85, color: '#60A5FA', note: 'd=100 ✓' },
            ],
          },
        ]}
      />
    ),
  },

  'mlfq-queues': {
    title: 'Multilevel Feedback Queue (MLFQ) Scheduler',
    subtitle: 'Interactive Priority + Demotion + Anti-Starvation Aging',
    caption:
      'Processes start in highest-priority short-quantum queue Q0. Long CPU bursts demote on quantum expiry; periodic aging prevents starvation in Q2.',
    accent: '#A78BFA',
    badge: 'Architecture',
    render: () => (
      <svg viewBox="0 0 680 186" className="w-full min-w-[480px]" role="img" aria-label="Multilevel feedback queue">
        <DiagramArrowDefs prefix="u2ml" />
        <SvgNode x={20} y={18} w={410} h={42} title="Q0 (Highest Priority) — RR, q = 8 ms" sub="Interactive / I/O-bound bursts finish immediately" stroke="#34D399" fill="#0B1F1B" fontSize={10.2} />
        <line x1={225} y1={60} x2={225} y2={72} stroke="#F59E0B" strokeWidth={1.6} markerEnd="url(#u2ml-amber)" />
        <SvgNode x={20} y={74} w={410} h={42} title="Q1 (Medium Priority) — RR, q = 16 ms" sub="Demoted when Q0 quantum expires" stroke="#60A5FA" fontSize={10.2} />
        <line x1={225} y1={116} x2={225} y2={128} stroke="#F59E0B" strokeWidth={1.6} markerEnd="url(#u2ml-amber)" />
        <SvgNode x={20} y={130} w={410} h={42} title="Q2 (Lowest Priority) — FCFS Batch" sub="CPU-bound jobs • Aging promotes upward" stroke="#A78BFA" fontSize={10.2} />
        <SvgNode x={464} y={32} w={196} h={124} title="CPU Dispatch Rule" sub="Q1 runs iff Q0 empty" sub2="Q2 runs iff Q0 & Q1 empty" stroke="#22D3EE" fontSize={10.5} />
        <line x1={430} y1={39} x2={462} y2={62} stroke="#34D399" strokeWidth={1.5} markerEnd="url(#u2ml-emerald)" />
        <line x1={430} y1={95} x2={462} y2={95} stroke="#60A5FA" strokeWidth={1.5} markerEnd="url(#u2ml-blue)" />
        <line x1={430} y1={151} x2={462} y2={126} stroke="#A78BFA" strokeWidth={1.5} markerEnd="url(#u2ml-violet)" />
      </svg>
    ),
  },
};
