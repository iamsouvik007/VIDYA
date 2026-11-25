import React from 'react';
import { motion } from 'framer-motion';
import { ExplainerStep, ExplainerVisualType } from '../../data/conceptExplainerScenes';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ConceptStageCanvasProps {
  visualType: ExplainerVisualType;
  step: ExplainerStep;
  stepIndex: number;
  isPlaying: boolean;
}

const ACCENT_HEX: Record<ExplainerStep['accentColor'], string> = {
  teal: '#20C9B7',
  violet: '#A78BFA',
  blue: '#38BDF8',
  emerald: '#34D399',
  amber: '#F4A261',
  rose: '#F87171',
};

function NodeBox({
  x,
  y,
  w,
  h,
  title,
  sub,
  active,
  accent,
  reducedMotion,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  active: boolean;
  accent: string;
  reducedMotion: boolean;
}) {
  return (
    <g>
      {active && !reducedMotion && (
        <rect
          x={x - 4}
          y={y - 4}
          width={w + 8}
          height={h + 8}
          rx={15}
          fill="none"
          stroke={accent}
          strokeWidth={1.5}
          className="animate-node-halo pointer-events-none"
        />
      )}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        fill={active ? `${accent}1E` : '#0F1819'}
        stroke={active ? accent : 'rgba(150,190,185,0.22)'}
        strokeWidth={active ? 2 : 1.2}
        className="transition-colors duration-300"
      />
      <text
        x={x + w / 2}
        y={y + h / 2 - 4}
        textAnchor="middle"
        fill={active ? '#F5F7F7' : '#9EB0AF'}
        fontSize={12.5}
        fontWeight={700}
        fontFamily="Space Grotesk, Inter, sans-serif"
      >
        {title}
      </text>
      <text
        x={x + w / 2}
        y={y + h / 2 + 13}
        textAnchor="middle"
        fill={active ? accent : '#6E7F7E'}
        fontSize={10}
        fontFamily="JetBrains Mono, monospace"
      >
        {sub}
      </text>
    </g>
  );
}

function FlowStream({
  d,
  color,
  active,
  reducedMotion,
  dur = '2s',
}: {
  d: string;
  color: string;
  active: boolean;
  reducedMotion: boolean;
  dur?: string;
}) {
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={active ? color : 'rgba(150,190,185,0.25)'}
        strokeWidth={active ? 2 : 1.3}
        strokeDasharray="6 6"
        className={active && !reducedMotion ? 'animate-dash-flow' : undefined}
      />
      {active && !reducedMotion && (
        <circle r={4} fill={color} fillOpacity={0.95}>
          <animateMotion dur={dur} repeatCount="indefinite" path={d} />
        </circle>
      )}
    </g>
  );
}

export default function ConceptStageCanvas({
  visualType,
  step,
  stepIndex,
  isPlaying,
}: ConceptStageCanvasProps) {
  const reducedMotion = useReducedMotion();
  const accent = ACCENT_HEX[step.accentColor];
  const has = (id: string) => step.activeNodes.includes(id);

  if (visualType === 'gantt' && step.ganttSegment) {
    const segs = step.ganttSegment.timeline;
    const maxEnd = Math.max(11, ...segs.map((s) => s.end));
    const scaleX = (t: number) => 48 + (t / maxEnd) * 624;
    const cursorX = scaleX(step.ganttSegment.cursorTime);

    return (
      <div className="w-full px-4 sm:px-7 py-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
          <span className="text-[#CBD8D7]">{step.ganttSegment.queueState}</span>
          <span
            className="px-2.5 py-0.5 rounded-full border font-semibold"
            style={{
              backgroundColor: `${accent}18`,
              borderColor: `${accent}55`,
              color: accent,
            }}
          >
            t = {step.ganttSegment.cursorTime} ms · {step.ganttSegment.metricCallout}
          </span>
        </div>

        <svg viewBox="0 0 720 138" className="w-full h-auto">
          <line x1={48} y1={94} x2={680} y2={94} stroke="rgba(150,190,185,0.22)" strokeWidth={1.5} />

          {segs.map((seg, idx) => {
            const x = scaleX(seg.start);
            const width = Math.max(24, scaleX(seg.end) - x);
            const isNewest = idx === segs.length - 1;

            return (
              <g key={`${seg.proc}-${seg.start}-${idx}-${stepIndex}`}>
                <motion.rect
                  x={x}
                  y={24}
                  initial={reducedMotion || !isNewest ? { width: width - 2, opacity: 1 } : { width: 6, opacity: 0.4 }}
                  animate={{ width: width - 2, opacity: 1 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  height={54}
                  rx={8}
                  fill={`${seg.color}2A`}
                  stroke={seg.color}
                  strokeWidth={isNewest ? 2.2 : 1.5}
                />
                <text
                  x={x + (width - 2) / 2}
                  y={55}
                  textAnchor="middle"
                  fill="#F5F7F7"
                  fontSize={12.5}
                  fontWeight={700}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {seg.proc}
                </text>
                <text
                  x={x}
                  y={112}
                  textAnchor="middle"
                  fill="#889B9A"
                  fontSize={10.5}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {seg.start}
                </text>
                {idx === segs.length - 1 && (
                  <text
                    x={scaleX(seg.end)}
                    y={112}
                    textAnchor="middle"
                    fill={accent}
                    fontWeight={700}
                    fontSize={10.5}
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {seg.end}
                  </text>
                )}
              </g>
            );
          })}

          {/* Animated Time Scan Cursor */}
          <motion.g
            animate={{ x: cursorX }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.45, ease: 'easeOut' }}
          >
            <line
              x1={0}
              y1={16}
              x2={0}
              y2={96}
              stroke={accent}
              strokeWidth={1.8}
              strokeDasharray="3 3"
            />
            <circle
              cx={0}
              cy={16}
              r={4}
              fill={accent}
              className={!reducedMotion && isPlaying ? 'animate-pulse-glow' : undefined}
            />
          </motion.g>
        </svg>
      </div>
    );
  }

  const streamSpeed = isPlaying ? '1.35s' : '2.4s';

  return (
    <div className="w-full px-3 sm:px-6 py-4">
      <svg viewBox="0 0 720 220" className="w-full h-auto">
        {visualType === 'layers' && (
          <>
            <NodeBox x={45} y={14} w={630} h={40} title="User-Space Applications" sub="Browser · Editor · Music · Shell" active={has('apps')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M360 54 L360 72" color={accent} active={has('apps') || has('syscall')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={135} y={72} w={450} h={34} title="System Call & Protection Gate" sub="read() · fork() · execve() · Ring Switch" active={has('syscall')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M360 106 L360 124" color={accent} active={has('syscall') || has('kernel')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={45} y={124} w={630} h={40} title="OS Kernel (Resource Manager & Guard)" sub="CPU Scheduler · Virtual Memory · VFS · I/O Drivers" active={has('kernel')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M360 164 L360 180" color={accent} active={has('kernel') || has('hardware')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={45} y={180} w={630} h={32} title="Physical Hardware" sub="CPU Cores · RAM Frames · SSD · Devices" active={has('hardware')} accent={accent} reducedMotion={reducedMotion} />
          </>
        )}

        {visualType === 'launch' && (
          <>
            <NodeBox x={26} y={72} w={144} h={64} title="Program Binary" sub="Passive on SSD" active={has('disk')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M170 104 L214 64" color={accent} active={has('disk') || has('pcb')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <FlowStream d="M170 104 L214 144" color={accent} active={has('disk') || has('vas')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={214} y={32} w={156} h={58} title="Kernel PCB" sub="PID + Registers" active={has('pcb')} accent={accent} reducedMotion={reducedMotion} />
            <NodeBox x={214} y={114} w={156} h={58} title="Virtual Memory" sub="Demand Paged Map" active={has('vas')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M370 64 L414 104" color={accent} active={has('vas') || has('ready')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <FlowStream d="M370 144 L414 104" color={accent} active={has('vas') || has('ready')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={414} y={72} w={135} h={64} title="Ready Queue" sub="Runnable State" active={has('ready')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M549 104 L586 104" color={accent} active={has('cpu')} reducedMotion={reducedMotion} dur="1.1s" />
            <NodeBox x={586} y={72} w={108} h={64} title="CPU Core" sub="Executing" active={has('cpu')} accent={accent} reducedMotion={reducedMotion} />
          </>
        )}

        {visualType === 'multitask' && (
          <>
            <NodeBox x={28} y={24} w={196} h={154} title="Thread Queues" sub="Shared Heap + Private Stacks" active={has('threads')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M224 66 L264 60" color={accent} active={has('threads') || has('single-core')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <FlowStream d="M224 136 L264 144" color={accent} active={has('threads') || has('multi-core')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={264} y={24} w={210} h={70} title="Single-Core Time-Slicing" sub="T1 -> T2 -> T3 Rapid Interleave" active={has('single-core')} accent={accent} reducedMotion={reducedMotion} />
            <NodeBox x={264} y={108} w={210} h={70} title="Multi-Core Parallelism" sub="Core 0 & Core 1 Simultaneously" active={has('multi-core')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M474 60 L512 84" color={accent} active={has('single-core') || has('multi-core')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <FlowStream d="M474 144 L512 120" color={accent} active={has('multi-core')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={512} y={24} w={180} h={154} title="Physical CPU + RAM" sub="Hardware Execution Slots" active={has('threads') || has('multi-core')} accent={accent} reducedMotion={reducedMotion} />

            {/* Live Animated Time-Slice Bar under Single/Multi Core */}
            {!reducedMotion && (
              <g>
                <rect x={282} y={78} width={174} height={6} rx={3} fill="#080D0E" />
                <rect x={288} y={78} width={38} height={6} rx={3} fill={accent} className="animate-slice-slide" />
              </g>
            )}
          </>
        )}

        {visualType === 'memory' && (
          <>
            <NodeBox x={35} y={20} w={205} h={168} title="Kernel PCB" sub="PID · PPID · FD Table (0,1,2)" active={has('pcb')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M240 42 L280 36" color={accent} active={has('stack') || has('pcb')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <FlowStream d="M240 84 L280 82" color={accent} active={has('heap')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <FlowStream d="M240 128 L280 128" color={accent} active={has('data')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <FlowStream d="M240 172 L280 172" color={accent} active={has('text')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={280} y={14} w={395} h={38} title="Stack (Grows Down ↓)" sub="Call Frames · Return Addrs · Locals" active={has('stack')} accent={accent} reducedMotion={reducedMotion} />
            <NodeBox x={280} y={62} w={395} h={38} title="Heap (Grows Up ↑)" sub="malloc() · Dynamic Allocations" active={has('heap')} accent={accent} reducedMotion={reducedMotion} />
            <NodeBox x={280} y={108} w={395} h={38} title="Data & BSS" sub="Globals & Static Variables" active={has('data')} accent={accent} reducedMotion={reducedMotion} />
            <NodeBox x={280} y={154} w={395} h={38} title="Text (Read-Only)" sub="Compiled Executable Instructions" active={has('text')} accent={accent} reducedMotion={reducedMotion} />
          </>
        )}

        {visualType === 'states' && (
          <>
            <FlowStream d="M142 96 L176 96" color={accent} active={has('new') || has('ready')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <FlowStream d="M308 88 L348 88" color={accent} active={has('ready') || has('running')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <FlowStream d="M348 106 L308 106" color="#F4A261" active={has('running')} reducedMotion={reducedMotion} dur="2.1s" />
            <FlowStream d="M488 96 L528 96" color="#34D399" active={has('terminated')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <FlowStream d="M418 124 L390 144" color="#A78BFA" active={has('waiting')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <FlowStream d="M262 144 L242 124" color={accent} active={has('waiting') || has('ready')} reducedMotion={reducedMotion} dur={streamSpeed} />

            <NodeBox x={24} y={66} w={118} h={58} title="NEW" sub="PCB Created" active={has('new')} accent={accent} reducedMotion={reducedMotion} />
            <NodeBox x={176} y={66} w={132} h={58} title="READY" sub="Runnable Queue" active={has('ready')} accent={accent} reducedMotion={reducedMotion} />
            <NodeBox x={348} y={66} w={140} h={58} title="RUNNING" sub="CPU Executing" active={has('running')} accent={accent} reducedMotion={reducedMotion} />
            <NodeBox x={528} y={66} w={162} h={58} title="TERMINATED" sub="Reap Exit Code" active={has('terminated')} accent={accent} reducedMotion={reducedMotion} />
            <NodeBox x={256} y={144} w={228} h={50} title="WAITING / BLOCKED" sub="Awaiting I/O, Sleep, or Lock" active={has('waiting')} accent={accent} reducedMotion={reducedMotion} />
          </>
        )}

        {visualType === 'forkexec' && (
          <>
            <NodeBox x={32} y={70} w={146} h={64} title="Parent (PID 100)" sub="Calls fork()" active={has('parent')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M178 102 L214 102" color={accent} active={has('cow')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={214} y={70} w={156} h={64} title="Copy-on-Write" sub="Shared Read-Only Pages" active={has('cow')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M370 96 L406 55" color={accent} active={has('child')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <FlowStream d="M476 86 L476 114" color={accent} active={has('exec')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={406} y={24} w={140} h={62} title="Child (PID 101)" sub="fork() returns 0" active={has('child')} accent={accent} reducedMotion={reducedMotion} />
            <NodeBox x={406} y={114} w={140} h={62} title="execve()" sub="Replaces Binary" active={has('exec')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M546 144 L580 106" color={accent} active={has('wait')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={580} y={70} w={114} h={64} title="wait()" sub="Reaps Child Exit" active={has('wait')} accent={accent} reducedMotion={reducedMotion} />
          </>
        )}

        {visualType === 'queues' && (
          <>
            <NodeBox x={26} y={70} w={142} h={64} title="Long-Term (LTS)" sub="Job Admission" active={has('lts')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M168 102 L202 102" color={accent} active={has('lts') || has('ready')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={202} y={70} w={144} h={64} title="Ready Queue" sub="STS Picks Next" active={has('ready')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M346 102 L380 102" color={accent} active={has('cpu')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={380} y={70} w={132} h={64} title="CPU Core" sub="Dispatched Burst" active={has('cpu')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M512 96 L548 56" color={accent} active={has('waitq')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <FlowStream d="M548 148 L512 108" color="#F4A261" active={has('swap')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={548} y={24} w={144} h={62} title="Wait / I/O Queue" sub="Blocked Tasks" active={has('waitq')} accent={accent} reducedMotion={reducedMotion} />
            <NodeBox x={548} y={116} w={144} h={62} title="Medium-Term" sub="Swap Out / In" active={has('swap')} accent={accent} reducedMotion={reducedMotion} />
          </>
        )}

        {visualType === 'context' && (
          <>
            <NodeBox x={28} y={24} w={166} h={64} title="Process A Running" sub="Pauses on Interrupt" active={has('procA')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M111 88 L111 114" color={accent} active={has('pcbA') || has('procA')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={28} y={114} w={166} h={64} title="PCB-A Snapshot" sub="Save PC + Registers" active={has('pcbA')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M194 146 L246 112" color={accent} active={has('pcbA') || has('kernel')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={246} y={70} w={224} h={64} title="Kernel Context Switch" sub="Save A · Page Table / TLB · Load B" active={has('kernel') || has('cpu')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M470 112 L522 146" color={accent} active={has('pcbB') || has('kernel')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={522} y={24} w={166} h={64} title="Process B Resumes" sub="Runs on Core" active={has('procB')} accent={accent} reducedMotion={reducedMotion} />
            <FlowStream d="M605 114 L605 88" color={accent} active={has('procB') || has('pcbB')} reducedMotion={reducedMotion} dur={streamSpeed} />
            <NodeBox x={522} y={114} w={166} h={64} title="PCB-B Restore" sub="Reload Saved Context" active={has('pcbB')} accent={accent} reducedMotion={reducedMotion} />
          </>
        )}

        {step.highlightLabel && (
          <text
            x={360}
            y={212}
            textAnchor="middle"
            fill={accent}
            fontSize={11}
            fontWeight={600}
            fontFamily="JetBrains Mono, monospace"
          >
            {step.highlightLabel}
          </text>
        )}
      </svg>
    </div>
  );
}
