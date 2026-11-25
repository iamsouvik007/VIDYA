import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Cpu, GitCommitHorizontal } from 'lucide-react';
import type { OSDiagramId } from '../../data/osCurriculum';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface OSVisualDiagramProps {
  diagramId: OSDiagramId;
}

/**
 * Interactive Gantt Chart parsed strictly from authentic `Text timeline:` lines in Module 03 notes.
 */
export function InteractiveGanttChart({ timelineText }: { timelineText: string }) {
  const reducedMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const tokens = timelineText
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);

  const segments: Array<{ process: string; start: number; end: number }> = [];
  for (let i = 0; i + 2 < tokens.length; i += 2) {
    const start = Number(tokens[i]);
    const process = tokens[i + 1];
    const end = Number(tokens[i + 2]);
    if (!Number.isNaN(start) && !Number.isNaN(end) && end > start) {
      segments.push({ process, start, end });
    }
  }

  if (segments.length === 0) return null;

  const totalSpan = segments[segments.length - 1].end - segments[0].start;
  const colorMap: Record<string, { bg: string; border: string; text: string }> = {
    P1: { bg: 'rgba(32, 201, 183, 0.22)', border: '#20C9B7', text: '#5EEAD4' },
    P2: { bg: 'rgba(56, 189, 248, 0.22)', border: '#38BDF8', text: '#7DD3FC' },
    P3: { bg: 'rgba(167, 139, 250, 0.22)', border: '#A78BFA', text: '#C4B5FD' },
    P4: { bg: 'rgba(52, 211, 153, 0.22)', border: '#34D399', text: '#6EE7B7' },
    P5: { bg: 'rgba(244, 162, 97, 0.22)', border: '#F4A261', text: '#FDBA74' },
  };

  const activeSeg = hoveredIdx !== null ? segments[hoveredIdx] : null;

  return (
    <div className="my-6 rounded-2xl bg-[#0B1214] border border-[rgba(32,201,183,0.22)] p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="inline-flex items-center gap-1.5 text-[#36E0CC] font-semibold">
          <GitCommitHorizontal size={14} />
          <span>Interactive CPU Gantt Timeline</span>
        </span>
        <span className="text-[#A3B1B0] tabular-nums">
          {activeSeg
            ? `${activeSeg.process}: t=${activeSeg.start} to t=${activeSeg.end} (${
                activeSeg.end - activeSeg.start
              } units)`
            : `Hover segment for execution slice · Total Span: ${totalSpan} units`}
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="min-w-[540px] space-y-1.5">
          <div className="flex h-12 rounded-xl overflow-hidden bg-[#070B0C] border border-white/[0.08] p-1 gap-1">
            {segments.map((seg, idx) => {
              const duration = seg.end - seg.start;
              const widthPct = (duration / totalSpan) * 100;
              const palette = colorMap[seg.process] ?? {
                bg: 'rgba(150,190,185,0.16)',
                border: '#94A3B8',
                text: '#E2E8F0',
              };
              const isHovered = hoveredIdx === idx;

              return (
                <motion.button
                  key={`${seg.process}-${idx}`}
                  type="button"
                  initial={reducedMotion ? false : { scaleX: 0, opacity: 0.4 }}
                  whileInView={reducedMotion ? {} : { scaleX: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.06, 0.35),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    width: `${widthPct}%`,
                    originX: 0,
                    backgroundColor: palette.bg,
                    borderColor: isHovered ? '#F5F7F7' : palette.border,
                    color: palette.text,
                  }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  className="rounded-lg border flex flex-col items-center justify-center text-[11px] font-mono font-bold transition-all cursor-pointer min-w-[30px]"
                  title={`${seg.process}: ${seg.start}–${seg.end}`}
                >
                  <span>{seg.process}</span>
                  <span className="text-[9px] opacity-80 font-normal hidden sm:inline">
                    {duration}u
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="relative flex justify-between text-[10px] font-mono text-[#839594] tabular-nums px-0.5">
            {segments.map((seg, idx) => {
              const duration = seg.end - seg.start;
              const widthPct = (duration / totalSpan) * 100;
              return (
                <div key={idx} style={{ width: `${widthPct}%` }} className="flex justify-between">
                  <span>{idx === 0 ? seg.start : ''}</span>
                  <span className="translate-x-1/2">{seg.end}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function OSLayersDiagram() {
  const reducedMotion = useReducedMotion();
  const [selectedLayer, setSelectedLayer] = useState<'apps' | 'gate' | 'kernel' | 'hw'>('kernel');

  const descriptions: Record<typeof selectedLayer, string> = {
    apps: 'User Mode Apps run isolated in their own virtual address spaces with restricted hardware privileges.',
    gate: 'System Call Interface acts as the controlled boundary validating parameters and permissions cleanly.',
    kernel: 'Kernel Space schedules CPU threads, translates virtual memory via MMU, manages filesystems, and isolates faults.',
    hw: 'Physical CPU cores, RAM modules, SSD controllers, and network NICs accessed strictly via privileged kernel drivers.',
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-2 max-w-2xl mx-auto">
        <button
          type="button"
          onClick={() => setSelectedLayer('apps')}
          className={`p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
            selectedLayer === 'apps'
              ? 'bg-[#38BDF8]/16 border-[#38BDF8] shadow-[0_0_20px_rgba(56,189,248,0.16)] scale-[1.01]'
              : 'bg-[#0D1415] border-[rgba(56,189,248,0.24)] hover:border-[#38BDF8]/50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#7DD3FC]">LAYER 1 · USER MODE</span>
            <span className="text-[10px] font-mono text-[#A3B1B0]">Unprivileged Ring</span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 text-[11px] font-mono text-center text-[#F5F7F7]">
            <div className="py-1.5 rounded-lg bg-[#080D0E] border border-white/[0.08]">Browser</div>
            <div className="py-1.5 rounded-lg bg-[#080D0E] border border-white/[0.08]">Code Editor</div>
            <div className="py-1.5 rounded-lg bg-[#080D0E] border border-white/[0.08]">Terminal</div>
          </div>
        </button>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setSelectedLayer('gate')}
            className={`px-4 py-1.5 rounded-full border text-[11px] font-mono font-semibold transition-all duration-200 cursor-pointer ${
              selectedLayer === 'gate'
                ? 'bg-[#A78BFA]/22 border-[#A78BFA] text-[#E9D5FF] shadow-[0_0_18px_rgba(167,139,250,0.2)]'
                : 'bg-[#142021] border-[rgba(167,139,250,0.3)] text-[#C4B5FD]'
            }`}
          >
            ↓ System Call Boundary (Trap / Privilege Switch) ↑
          </button>
        </div>

        <button
          type="button"
          onClick={() => setSelectedLayer('kernel')}
          className={`p-3.5 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
            selectedLayer === 'kernel'
              ? 'bg-[#20C9B7]/16 border-[#20C9B7] shadow-[0_0_20px_rgba(32,201,183,0.16)] scale-[1.01]'
              : 'bg-[#0D1415] border-[rgba(32,201,183,0.25)] hover:border-[#20C9B7]/55'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#5EEAD4]">LAYER 2 · KERNEL MODE</span>
            <span className="text-[10px] font-mono text-[#A3B1B0]">Manage · Abstract · Protect</span>
          </div>
          <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center text-[#F5F7F7]">
            <div className="py-1.5 rounded-lg bg-[#080D0E] border border-[#20C9B7]/25">CPU Scheduler</div>
            <div className="py-1.5 rounded-lg bg-[#080D0E] border border-[#20C9B7]/25">Virtual Memory</div>
            <div className="py-1.5 rounded-lg bg-[#080D0E] border border-[#20C9B7]/25">VFS &amp; Permissions</div>
            <div className="py-1.5 rounded-lg bg-[#080D0E] border border-[#20C9B7]/25">Device Drivers</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setSelectedLayer('hw')}
          className={`p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
            selectedLayer === 'hw'
              ? 'bg-[#34D399]/16 border-[#34D399] shadow-[0_0_20px_rgba(52,211,153,0.16)] scale-[1.01]'
              : 'bg-[#0D1415] border-[rgba(52,211,153,0.24)] hover:border-[#34D399]/50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#6EE7B7]">LAYER 3 · PHYSICAL HARDWARE</span>
            <span className="text-[10px] font-mono text-[#A3B1B0]">CPU Cores · RAM · Disk · I/O</span>
          </div>
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedLayer}
          initial={reducedMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="px-4 py-2.5 rounded-xl bg-[#080D0E] border border-white/[0.08] text-xs text-[#CBD8D7] font-medium"
        >
          <span className="font-mono font-bold text-[#20C9B7] mr-2">Inspector:</span>
          {descriptions[selectedLayer]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ProcessMemoryDiagram() {
  const reducedMotion = useReducedMotion();
  const [activeRegion, setActiveRegion] = useState<'stack' | 'heap' | 'data' | 'text'>('stack');

  const regionDetails = {
    stack: 'Stack grows downward on each function call, holding parameters, return addresses, and local variables.',
    heap: 'Heap expands upward dynamically via malloc()/mmap() when runtime data structures allocate memory.',
    data: 'Data (.data / .bss) stores globals and static variables whose lifetimes span the entire process.',
    text: 'Code / Text segment contains read-execute machine instructions shared cleanly across instances.',
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
      <div className="md:col-span-6 rounded-xl bg-[#080D0E] border border-[rgba(150,190,185,0.14)] p-4 space-y-2">
        <div className="text-[11px] font-mono text-[#5EEAD4] font-bold uppercase pb-1">
          Virtual Address Space Layout
        </div>

        {(
          [
            {
              id: 'stack' as const,
              title: 'Stack ↓',
              sub: 'Call frames, locals, return PC',
              activeCls: 'bg-[#A78BFA]/22 border-[#A78BFA]',
              baseCls: 'bg-[#A78BFA]/10 border-[#A78BFA]/30',
              textCls: 'text-[#C4B5FD]',
            },
            {
              id: 'heap' as const,
              title: 'Heap ↑',
              sub: 'Dynamic runtime allocations',
              activeCls: 'bg-[#38BDF8]/22 border-[#38BDF8]',
              baseCls: 'bg-[#38BDF8]/10 border-[#38BDF8]/30',
              textCls: 'text-[#7DD3FC]',
            },
            {
              id: 'data' as const,
              title: 'Data',
              sub: 'Globals & static variables',
              activeCls: 'bg-[#20C9B7]/22 border-[#20C9B7]',
              baseCls: 'bg-[#20C9B7]/10 border-[#20C9B7]/30',
              textCls: 'text-[#5EEAD4]',
            },
            {
              id: 'text' as const,
              title: 'Code / Text',
              sub: 'Executable machine code',
              activeCls: 'bg-[#34D399]/22 border-[#34D399]',
              baseCls: 'bg-[#34D399]/10 border-[#34D399]/30',
              textCls: 'text-[#6EE7B7]',
            },
          ] as const
        ).map((band, idx) => (
          <React.Fragment key={band.id}>
            {idx === 1 && (
              <div className="py-1 text-center text-[10px] font-mono text-[#748483]">
                ↕ Dynamic Virtual Growth Window
              </div>
            )}
            <button
              type="button"
              onClick={() => setActiveRegion(band.id)}
              className={`w-full p-2.5 rounded-lg border flex justify-between text-xs font-mono transition-all cursor-pointer ${
                activeRegion === band.id ? band.activeCls : band.baseCls
              }`}
            >
              <span className={`font-bold ${band.textCls}`}>{band.title}</span>
              <span className="text-[#A3B1B0] text-right">{band.sub}</span>
            </button>
          </React.Fragment>
        ))}
      </div>

      <div className="md:col-span-6 space-y-2.5 font-mono text-xs">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRegion}
            initial={reducedMotion ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="p-3.5 rounded-xl bg-[#0D1617] border border-[rgba(32,201,183,0.32)] space-y-1.5"
          >
            <div className="text-[#36E0CC] font-bold text-[11px] uppercase">
              Selected Region: {activeRegion}
            </div>
            <div className="text-[#CBD8D7] font-sans text-xs leading-relaxed">
              {regionDetails[activeRegion]}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="p-3.5 rounded-xl bg-[#080D0E] border border-white/[0.08] space-y-1.5">
          <div className="text-[#5EEAD4] font-bold text-[11px]">CPU EXECUTION STATE</div>
          <div className="text-[#F5F7F7]">Program Counter (PC) · Stack Pointer (SP)</div>
          <div className="text-[#839594] text-[11px]">Saved CPU general registers on context switch</div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#080D0E] border border-white/[0.08] space-y-1.5">
          <div className="text-[#7DD3FC] font-bold text-[11px]">IDENTITY &amp; RESOURCES</div>
          <div className="text-[#F5F7F7]">PID · PPID · UID · Scheduling State</div>
          <div className="text-[#839594] text-[11px]">File Descriptors (0 stdin, 1 stdout, 2 stderr), sockets</div>
        </div>
      </div>
    </div>
  );
}

function ProcessVsThreadDiagram() {
  const reducedMotion = useReducedMotion();
  const [mode, setMode] = useState<'processes' | 'threads'>('threads');

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs font-mono text-[#A3B1B0]">Toggle execution view:</span>
        <div className="inline-flex p-1 rounded-xl bg-[#080D0E] border border-white/[0.08]">
          <button
            type="button"
            onClick={() => setMode('processes')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer transition-colors ${
              mode === 'processes' ? 'bg-[#38BDF8]/20 text-[#7DD3FC]' : 'text-[#748483]'
            }`}
          >
            Two Separate Processes
          </button>
          <button
            type="button"
            onClick={() => setMode('threads')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer transition-colors ${
              mode === 'threads' ? 'bg-[#20C9B7]/20 text-[#5EEAD4]' : 'text-[#748483]'
            }`}
          >
            Two Threads in One Process
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'processes' ? (
          <motion.div
            key="processes"
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {['Process A (PID 101)', 'Process B (PID 102)'].map((label) => (
              <div
                key={label}
                className="p-4 rounded-xl bg-[#080D0E] border border-[rgba(56,189,248,0.3)] space-y-2"
              >
                <div className="text-xs font-mono font-bold text-[#7DD3FC]">{label}</div>
                <div className="grid grid-cols-2 gap-1.5 text-[11px] font-mono text-[#A3B1B0]">
                  <div className="p-2 rounded bg-[#142021]">Code &amp; Data</div>
                  <div className="p-2 rounded bg-[#142021]">Heap</div>
                  <div className="p-2 rounded bg-[#142021]">Own Stack</div>
                  <div className="p-2 rounded bg-[#142021]">Own PC &amp; FDs</div>
                </div>
                <div className="text-[10.5px] font-mono text-[#38BDF8]">
                  Isolated Address Space · Communicates via IPC
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="threads"
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            className="p-4 rounded-xl bg-[#080D0E] border border-[rgba(32,201,183,0.34)] space-y-3"
          >
            <div className="text-xs font-mono font-bold text-[#5EEAD4]">
              Single Process Container (Shared Virtual Address Space)
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono text-[#F5F7F7]">
              <div className="p-2 rounded-lg bg-[#20C9B7]/12 border border-[#20C9B7]/30">Shared Code</div>
              <div className="p-2 rounded-lg bg-[#20C9B7]/12 border border-[#20C9B7]/30">Shared Heap &amp; Data</div>
              <div className="p-2 rounded-lg bg-[#20C9B7]/12 border border-[#20C9B7]/30">Shared Open FDs</div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-[#142021] border border-[#A78BFA]/35 text-[11px] font-mono">
                <div className="font-bold text-[#C4B5FD]">Thread 1 Private</div>
                <div className="text-[#A3B1B0] mt-1">Own Stack · Own PC · Own Registers</div>
              </div>
              <div className="p-3 rounded-lg bg-[#142021] border border-[#A78BFA]/35 text-[11px] font-mono">
                <div className="font-bold text-[#C4B5FD]">Thread 2 Private</div>
                <div className="text-[#A3B1B0] mt-1">Own Stack · Own PC · Own Registers</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProcessLifecycleDiagram() {
  const reducedMotion = useReducedMotion();
  const [selectedState, setSelectedState] = useState<
    'new' | 'ready' | 'running' | 'waiting' | 'terminated'
  >('running');

  const states = [
    { id: 'new' as const, label: 'New', color: '#A78BFA', desc: 'Process is being created; OS initializes PID and PCB.' },
    { id: 'ready' as const, label: 'Ready', color: '#38BDF8', desc: 'Waiting in Ready Queue solely for CPU core dispatch.' },
    { id: 'running' as const, label: 'Running', color: '#20C9B7', desc: 'Instructions currently executing on a physical CPU core.' },
    { id: 'waiting' as const, label: 'Waiting', color: '#F4A261', desc: 'Paused on I/O, timer, or lock—cannot use CPU yet.' },
    { id: 'terminated' as const, label: 'Terminated', color: '#34D399', desc: 'Finished execution; awaits wait() reaping & resource cleanup.' },
  ];

  const active = states.find((s) => s.id === selectedState)!;

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 640 175"
          className="w-full min-w-[520px] h-auto"
          role="img"
          aria-label="Five-state process lifecycle transition diagram"
        >
          <defs>
            <marker id="arrow-teal" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#20C9B7" />
            </marker>
            <marker id="arrow-amber" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#F4A261" />
            </marker>
          </defs>

          <line
            x1="115"
            y1="62"
            x2="174"
            y2="62"
            stroke="#20C9B7"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            className={!reducedMotion ? 'animate-dash-flow' : undefined}
            markerEnd="url(#arrow-teal)"
          />
          <line
            x1="286"
            y1="54"
            x2="354"
            y2="54"
            stroke="#20C9B7"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            className={!reducedMotion ? 'animate-dash-flow' : undefined}
            markerEnd="url(#arrow-teal)"
          />
          <line
            x1="354"
            y1="70"
            x2="286"
            y2="70"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            className={!reducedMotion ? 'animate-dash-flow' : undefined}
            markerEnd="url(#arrow-teal)"
          />
          <line
            x1="466"
            y1="62"
            x2="525"
            y2="62"
            stroke="#34D399"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            className={!reducedMotion ? 'animate-dash-flow' : undefined}
            markerEnd="url(#arrow-teal)"
          />

          <path
            d="M 410 86 C 410 124, 380 132, 365 132"
            stroke="#F4A261"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            className={!reducedMotion ? 'animate-dash-flow' : undefined}
            fill="none"
            markerEnd="url(#arrow-amber)"
          />
          <path
            d="M 275 132 C 250 132, 232 124, 232 86"
            stroke="#20C9B7"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            className={!reducedMotion ? 'animate-dash-flow' : undefined}
            fill="none"
            markerEnd="url(#arrow-teal)"
          />

          {!reducedMotion && (
            <circle r="3.5" fill="#5EEAD4">
              <animateMotion
                dur="4.5s"
                repeatCount="indefinite"
                path="M 115 62 L 410 62 C 410 124, 380 132, 320 132 C 250 132, 232 124, 232 62 L 575 62"
              />
            </circle>
          )}

          {[
            { id: 'new' as const, x: 65, y: 62, label: 'New', c: '#A78BFA' },
            { id: 'ready' as const, x: 230, y: 62, label: 'Ready', c: '#38BDF8' },
            { id: 'running' as const, x: 410, y: 62, label: 'Running', c: '#20C9B7' },
            { id: 'waiting' as const, x: 320, y: 132, label: 'Waiting', c: '#F4A261' },
            { id: 'terminated' as const, x: 575, y: 62, label: 'Terminated', c: '#34D399' },
          ].map((node) => {
            const selected = selectedState === node.id;
            return (
              <g
                key={node.id}
                onClick={() => setSelectedState(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
              >
                {selected && !reducedMotion && (
                  <motion.rect
                    x={node.x - 56}
                    y={node.y - 24}
                    width="112"
                    height="48"
                    rx="13"
                    fill="none"
                    stroke={node.c}
                    strokeWidth="1.6"
                    animate={{ opacity: [0.8, 0.2, 0.8] }}
                    transition={{ duration: 1.9, repeat: Infinity }}
                  />
                )}
                <rect
                  x={node.x - 52}
                  y={node.y - 20}
                  width="104"
                  height="40"
                  rx="10"
                  fill={selected ? `${node.c}22` : '#0D1415'}
                  stroke={node.c}
                  strokeWidth={selected ? '2.4' : '1.4'}
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  fill="#F5F7F7"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedState}
          initial={reducedMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="px-4 py-2.5 rounded-xl bg-[#080D0E] border border-white/[0.08] text-xs font-mono flex flex-wrap items-center justify-between gap-2"
        >
          <span style={{ color: active.color }} className="font-bold">
            State [{active.label}]
          </span>
          <span className="text-[#CBD8D7] font-sans">{active.desc}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ForkExecDiagram() {
  const [activeIdx, setActiveIdx] = useState(0);
  const cards = [
    {
      title: '1. fork() · Duplicate Process',
      color: '#5EEAD4',
      border: 'border-[rgba(32,201,183,0.45)]',
      desc: 'Creates child PCB with new PID while parent gets Child PID (>0) and child gets 0. CoW shares RAM frames lazily.',
    },
    {
      title: '2. exec() · Replace Program',
      color: '#7DD3FC',
      border: 'border-[rgba(56,189,248,0.45)]',
      desc: 'Replaces child code, data, heap & stack with target executable image while retaining the same PID.',
    },
    {
      title: '3. exit() + wait() · Reap Status',
      color: '#6EE7B7',
      border: 'border-[rgba(52,211,153,0.45)]',
      desc: 'Child enters exit status; parent wait()/waitpid() collects exit code cleanly, preventing lingering Zombie entries.',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
      {cards.map((card, idx) => (
        <button
          key={card.title}
          type="button"
          onClick={() => setActiveIdx(idx)}
          className={`p-4 rounded-xl bg-[#080D0E] border text-left transition-all duration-200 cursor-pointer space-y-2 ${
            activeIdx === idx
              ? `${card.border} shadow-[0_0_18px_rgba(32,201,183,0.12)] -translate-y-0.5`
              : 'border-white/[0.08] opacity-80 hover:opacity-100'
          }`}
        >
          <div style={{ color: card.color }} className="font-bold">
            {card.title}
          </div>
          <div className="text-[#A3B1B0] font-sans text-xs leading-relaxed">{card.desc}</div>
        </button>
      ))}
    </div>
  );
}

function SchedulerQueuesDiagram() {
  const [activeIdx, setActiveIdx] = useState(1);
  const items = [
    {
      title: 'Long-Term (Enter)',
      color: '#C4B5FD',
      border: 'border-[rgba(167,139,250,0.48)]',
      body: 'Controls which submitted jobs enter the active Ready pool & regulates multiprogramming degree.',
    },
    {
      title: 'Short-Term (Execute)',
      color: '#5EEAD4',
      border: 'border-[rgba(32,201,183,0.48)]',
      body: 'Runs every few milliseconds—selects the next Ready task from Ready Queue for immediate CPU time.',
    },
    {
      title: 'Medium-Term (Swap)',
      color: '#7DD3FC',
      border: 'border-[rgba(56,189,248,0.48)]',
      body: 'Suspends / swaps tasks out temporarily under memory pressure and restores them later.',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
      {items.map((item, idx) => (
        <button
          key={item.title}
          type="button"
          onClick={() => setActiveIdx(idx)}
          className={`p-4 rounded-xl bg-[#080D0E] border text-left transition-all duration-200 cursor-pointer space-y-1.5 ${
            activeIdx === idx
              ? `${item.border} shadow-[0_0_18px_rgba(32,201,183,0.12)] -translate-y-0.5`
              : 'border-white/[0.08] opacity-85 hover:opacity-100'
          }`}
        >
          <div style={{ color: item.color }} className="font-mono font-bold">
            {item.title}
          </div>
          <p className="text-[#A3B1B0] leading-relaxed">{item.body}</p>
        </button>
      ))}
    </div>
  );
}

function ContextSwitchDiagram() {
  const [activeStep, setActiveStep] = useState(1);
  const steps = [
    { step: '01 · PAUSE', desc: 'Interrupt pauses Task A instruction stream on core', c: '#F4A261' },
    { step: '02 · SAVE PCB A', desc: 'Store Task A PC, SP, and CPU registers into PCB A', c: '#38BDF8' },
    { step: '03 · RESTORE PCB B', desc: 'Load Task B registers & memory context from PCB B', c: '#A78BFA' },
    { step: '04 · RESUME', desc: 'Jump CPU to Task B saved PC · Cache/TLB warms up', c: '#34D399' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs font-mono">
      {steps.map((item, idx) => {
        const active = activeStep === idx;
        return (
          <button
            key={item.step}
            type="button"
            onClick={() => setActiveStep(idx)}
            style={{ borderColor: active ? item.c : undefined }}
            className={`p-3.5 rounded-xl bg-[#080D0E] border text-left transition-all duration-200 cursor-pointer space-y-1.5 ${
              active ? '-translate-y-0.5 shadow-[0_0_16px_rgba(32,201,183,0.12)]' : 'border-white/[0.08]'
            }`}
          >
            <div className="font-bold" style={{ color: item.c }}>
              {item.step}
            </div>
            <div className="font-sans text-[#A3B1B0] leading-snug">{item.desc}</div>
          </button>
        );
      })}
    </div>
  );
}

export default function OSVisualDiagram({ diagramId }: OSVisualDiagramProps) {
  const titles: Record<OSDiagramId, string> = {
    'os-layers': 'OS Abstraction, Syscall Gate & Protection Architecture',
    'process-memory': 'Process Virtual Address Space & Execution State',
    'process-vs-thread': 'Process Isolation vs Shared-Address Threads',
    'process-lifecycle': 'Interactive 5-State Process Transition Model',
    'fork-exec-flow': 'UNIX fork(), exec() & wait() Process Lifecycle',
    'scheduler-queues': 'Long-Term, Short-Term & Medium-Term Schedulers',
    'context-switch': 'CPU Context Switch Execution Sequence',
  };

  return (
    <div className="my-6 rounded-2xl bg-[#0D1415] border border-[rgba(56,189,248,0.22)] p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[rgba(150,190,185,0.12)]">
        <div className="flex items-center gap-2">
          <Layers size={15} className="text-[#38BDF8]" />
          <h4 className="font-display font-bold text-xs sm:text-sm text-[#F5F7F7]">
            {titles[diagramId]}
          </h4>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#38BDF8]">
          <Cpu size={11} />
          <span>Interactive Diagram</span>
        </span>
      </div>

      {diagramId === 'os-layers' && <OSLayersDiagram />}
      {diagramId === 'process-memory' && <ProcessMemoryDiagram />}
      {diagramId === 'process-vs-thread' && <ProcessVsThreadDiagram />}
      {diagramId === 'process-lifecycle' && <ProcessLifecycleDiagram />}
      {diagramId === 'fork-exec-flow' && <ForkExecDiagram />}
      {diagramId === 'scheduler-queues' && <SchedulerQueuesDiagram />}
      {diagramId === 'context-switch' && <ContextSwitchDiagram />}
    </div>
  );
}
