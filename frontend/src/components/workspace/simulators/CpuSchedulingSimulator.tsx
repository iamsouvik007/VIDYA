import React, { useEffect, useMemo, useState } from 'react';
import { Cpu, Pause, Play, Plus, RotateCcw, StepForward, Trash2 } from 'lucide-react';
import {
  simulateCpuScheduling,
  type CpuProcessInput,
  type CpuSchedulingAlgorithm,
} from '../../../content/operating-systems/algorithms';

const PRESETS: Record<
  string,
  { label: string; processes: CpuProcessInput[]; algo: CpuSchedulingAlgorithm; quantum: number }
> = {
  convoy: {
    label: 'Convoy Effect (FCFS vs SJF)',
    algo: 'fcfs',
    quantum: 4,
    processes: [
      { id: 'P1', arrivalTime: 0, burstTime: 24, priority: 3 },
      { id: 'P2', arrivalTime: 0, burstTime: 3, priority: 1 },
      { id: 'P3', arrivalTime: 0, burstTime: 3, priority: 2 },
    ],
  },
  srtf: {
    label: 'SJF vs SRTF Benchmark',
    algo: 'srtf',
    quantum: 4,
    processes: [
      { id: 'P1', arrivalTime: 0, burstTime: 7, priority: 3 },
      { id: 'P2', arrivalTime: 2, burstTime: 4, priority: 2 },
      { id: 'P3', arrivalTime: 4, burstTime: 1, priority: 1 },
      { id: 'P4', arrivalTime: 5, burstTime: 4, priority: 4 },
    ],
  },
  rr: {
    label: 'Round Robin (q=4)',
    algo: 'rr',
    quantum: 4,
    processes: [
      { id: 'P1', arrivalTime: 0, burstTime: 5, priority: 2 },
      { id: 'P2', arrivalTime: 1, burstTime: 3, priority: 1 },
      { id: 'P3', arrivalTime: 2, burstTime: 1, priority: 3 },
      { id: 'P4', arrivalTime: 3, burstTime: 2, priority: 4 },
    ],
  },
  priority: {
    label: 'Priority Scheduling',
    algo: 'priority',
    quantum: 4,
    processes: [
      { id: 'P1', arrivalTime: 0, burstTime: 6, priority: 3 },
      { id: 'P2', arrivalTime: 1, burstTime: 4, priority: 1 },
      { id: 'P3', arrivalTime: 2, burstTime: 5, priority: 2 },
      { id: 'P4', arrivalTime: 3, burstTime: 2, priority: 4 },
    ],
  },
};

const PALETTE: Record<string, string> = {
  P1: '#20C9B7',
  P2: '#38BDF8',
  P3: '#A78BFA',
  P4: '#34D399',
  P5: '#F4A261',
  P6: '#FB7185',
  IDLE: '#334155',
};

function colorForPid(pid: string, index: number): string {
  if (PALETTE[pid]) return PALETTE[pid];
  const fallback = ['#20C9B7', '#38BDF8', '#A78BFA', '#34D399', '#F4A261', '#FB7185'];
  return fallback[index % fallback.length];
}

function getDefaultsForCpuLesson(lessonId?: string): {
  algo: CpuSchedulingAlgorithm;
  presetKey: keyof typeof PRESETS;
} {
  switch (lessonId) {
    case 'os-u02-l10':
      return { algo: 'fcfs', presetKey: 'convoy' };
    case 'os-u02-l11':
      return { algo: 'sjf', presetKey: 'srtf' };
    case 'os-u02-l12':
      return { algo: 'rr', presetKey: 'rr' };
    case 'os-u02-l13':
      return { algo: 'srtf', presetKey: 'srtf' };
    case 'os-u02-l14':
    case 'os-u02-l15':
      return { algo: 'priority', presetKey: 'priority' };
    default:
      return { algo: 'fcfs', presetKey: 'srtf' };
  }
}

const ALGO_BEHAVIOR_NOTE: Record<CpuSchedulingAlgorithm, string> = {
  fcfs: 'Non-preemptive FIFO: Processes execute strictly in arrival order until burst completion—simple, zero starvation, yet susceptible to Convoy Effect if a long job arrives first.',
  sjf: 'Non-preemptive Shortest Job First: Whenever the CPU becomes free, selects the arrived job with smallest total burst time and runs it without interruption.',
  srtf: 'Preemptive Shortest Remaining Time First: Interrupts the running process immediately whenever a newly arriving job has strictly shorter remaining burst time.',
  rr: 'Preemptive Round Robin: Runs each process for at most Quantum q units, appends new arrivals up to that time, and re-queues unfinished jobs at the tail.',
  priority:
    'Non-preemptive Priority: Selects the lowest priority number (highest urgency) among arrived processes and runs to burst completion.',
  priority_preemptive:
    'Preemptive Priority: Immediately preempts the active process if a higher-urgency job (lower priority number) arrives in the Ready Queue.',
};

export const CpuSchedulingSimulator: React.FC<{ lessonId?: string }> = ({ lessonId }) => {
  const initialDefaults = useMemo(() => getDefaultsForCpuLesson(lessonId), [lessonId]);
  const [algorithm, setAlgorithm] = useState<CpuSchedulingAlgorithm>(initialDefaults.algo);
  const [quantum, setQuantum] = useState<number>(PRESETS[initialDefaults.presetKey].quantum);
  const [processes, setProcesses] = useState<CpuProcessInput[]>(
    PRESETS[initialDefaults.presetKey].processes
  );
  const [visibleSteps, setVisibleSteps] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);

  const result = useMemo(
    () => simulateCpuScheduling(processes, algorithm, quantum),
    [processes, algorithm, quantum]
  );

  const totalSegments = result.gantt.length;
  const activeStepCount =
    visibleSteps === null ? totalSegments : Math.min(visibleSteps, totalSegments);

  useEffect(() => {
    if (!playing) return;
    if (activeStepCount >= totalSegments) {
      const stopId = window.setTimeout(() => setPlaying(false), 0);
      return () => window.clearTimeout(stopId);
    }
    const timer = window.setTimeout(() => {
      setVisibleSteps((prev) => {
        const current = prev === null ? 0 : prev;
        return Math.min(totalSegments, current + 1);
      });
    }, 550);
    return () => window.clearTimeout(timer);
  }, [playing, activeStepCount, totalSegments]);

  const handleUpdate = (
    idx: number,
    field: 'arrivalTime' | 'burstTime' | 'priority',
    raw: string
  ) => {
    const minVal = field === 'arrivalTime' ? 0 : 1;
    const val = Math.max(minVal, Math.min(99, Number(raw) || 0));
    setPlaying(false);
    setVisibleSteps(null);
    setProcesses((prev) => prev.map((p, i) => (i === idx ? { ...p, [field]: val } : p)));
  };

  const handleAddProcess = () => {
    if (processes.length >= 6) return;
    setPlaying(false);
    setVisibleSteps(null);
    setProcesses((prev) => [
      ...prev,
      { id: `P${prev.length + 1}`, arrivalTime: prev.length, burstTime: 3, priority: prev.length + 1 },
    ]);
  };

  const handleRemoveProcess = (idx: number) => {
    if (processes.length <= 1) return;
    setPlaying(false);
    setVisibleSteps(null);
    setProcesses((prev) => prev.filter((_, i) => i !== idx));
  };

  const applyPreset = (key: keyof typeof PRESETS) => {
    const p = PRESETS[key];
    setPlaying(false);
    setVisibleSteps(null);
    setAlgorithm(p.algo);
    setQuantum(p.quantum);
    setProcesses(p.processes.map((item) => ({ ...item })));
  };

  const handlePlayToggle = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (visibleSteps === null || visibleSteps >= totalSegments) {
      setVisibleSteps(1);
    }
    setPlaying(true);
  };

  const handleStep = () => {
    setPlaying(false);
    setVisibleSteps((prev) => {
      if (prev === null || prev >= totalSegments) return Math.min(1, totalSegments);
      return Math.min(totalSegments, prev + 1);
    });
  };

  const isPriorityMode = algorithm === 'priority' || algorithm === 'priority_preemptive';

  return (
    <div className="my-6 rounded-2xl border border-[#20C9B7]/30 bg-[#0D1618]/90 p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#20C9B7]/15 text-[#36E0CC]">
            <Cpu className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#20C9B7]">
              Interactive Simulator
            </div>
            <h4 className="font-display text-base font-bold text-[#F5F7F7]">
              CPU Scheduling &amp; Gantt Chart Analyzer
            </h4>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {Object.entries(PRESETS).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className="rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1 text-xs text-[#A3B1B0] transition hover:border-[#20C9B7]/40 hover:text-[#F5F7F7] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['fcfs', 'FCFS'],
              ['sjf', 'SJF'],
              ['srtf', 'SRTF'],
              ['rr', 'Round Robin'],
              ['priority', 'Priority'],
              ['priority_preemptive', 'Priority (Preemptive)'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setPlaying(false);
                setVisibleSteps(null);
                setAlgorithm(id);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                algorithm === id
                  ? 'bg-[#20C9B7] text-[#080D0E] shadow-sm'
                  : 'border border-white/10 bg-[#142021] text-[#A3B1B0] hover:text-[#F5F7F7]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isPriorityMode && (
            <span className="rounded-lg border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-2.5 py-1 font-mono text-[11px] text-[#C4B5FD]">
              Lower priority # = Higher urgency
            </span>
          )}
          {algorithm === 'rr' && (
            <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#142021] px-3 py-1.5 text-xs text-[#A3B1B0]">
              <span>Quantum q =</span>
              <input
                type="number"
                min={1}
                max={20}
                value={quantum}
                onChange={(e) => {
                  setPlaying(false);
                  setVisibleSteps(null);
                  setQuantum(Math.max(1, Math.min(20, Number(e.target.value) || 1)));
                }}
                className="w-12 rounded bg-[#080D0E] px-1.5 py-0.5 text-center font-mono text-[#36E0CC] outline-none ring-1 ring-white/10 focus:ring-[#20C9B7]"
              />
            </label>
          )}
        </div>
      </div>

      {/* Editable Process Inputs */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-xs">
          <thead>
            <tr className="border-b border-white/10 text-[#748483]">
              <th className="py-2 pr-3">Process</th>
              <th className="py-2 pr-3">Arrival Time (AT)</th>
              <th className="py-2 pr-3">Burst Time (BT)</th>
              <th className="py-2 pr-3">Priority (1=High)</th>
              <th className="py-2 pr-3">Completion (CT)</th>
              <th className="py-2 pr-3">Turnaround (TAT)</th>
              <th className="py-2 pr-3">Waiting (WT)</th>
              <th className="py-2 pr-3">Response (RT)</th>
              <th className="py-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 font-mono">
            {result.processes.map((proc, idx) => (
              <tr key={proc.id} className="text-[#F5F7F7]">
                <td className="py-2 pr-3 font-semibold" style={{ color: colorForPid(proc.id, idx) }}>
                  {proc.id}
                </td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min={0}
                    max={99}
                    aria-label={`${proc.id} Arrival Time`}
                    value={processes[idx]?.arrivalTime ?? proc.arrivalTime}
                    onChange={(e) => handleUpdate(idx, 'arrivalTime', e.target.value)}
                    className="w-16 rounded bg-[#142021] px-2 py-1 text-[#F5F7F7] outline-none ring-1 ring-white/10 focus:ring-[#20C9B7]"
                  />
                </td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min={1}
                    max={99}
                    aria-label={`${proc.id} Burst Time`}
                    value={processes[idx]?.burstTime ?? proc.burstTime}
                    onChange={(e) => handleUpdate(idx, 'burstTime', e.target.value)}
                    className="w-16 rounded bg-[#142021] px-2 py-1 text-[#F5F7F7] outline-none ring-1 ring-white/10 focus:ring-[#20C9B7]"
                  />
                </td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min={1}
                    max={99}
                    aria-label={`${proc.id} Priority`}
                    value={processes[idx]?.priority ?? proc.priority}
                    onChange={(e) => handleUpdate(idx, 'priority', e.target.value)}
                    className="w-16 rounded bg-[#142021] px-2 py-1 text-[#F5F7F7] outline-none ring-1 ring-white/10 focus:ring-[#20C9B7]"
                  />
                </td>
                <td className="py-2 pr-3 text-[#A3B1B0]">{proc.completionTime}</td>
                <td className="py-2 pr-3 text-[#38BDF8]">{proc.turnaroundTime}</td>
                <td className="py-2 pr-3 text-[#34D399]">{proc.waitingTime}</td>
                <td className="py-2 pr-3 text-[#A78BFA]">{proc.responseTime}</td>
                <td className="py-2 text-right">
                  <button
                    type="button"
                    onClick={() => handleRemoveProcess(idx)}
                    disabled={processes.length <= 1}
                    aria-label={`Remove ${proc.id}`}
                    className="rounded p-1 text-[#748483] transition hover:bg-white/5 hover:text-[#FB7185] disabled:opacity-30 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleAddProcess}
            disabled={processes.length >= 6}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1 text-xs text-[#A3B1B0] hover:border-[#20C9B7]/40 hover:text-[#F5F7F7] disabled:opacity-40 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" /> Add Process
          </button>
          <button
            type="button"
            onClick={() => applyPreset('srtf')}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1 text-xs text-[#A3B1B0] hover:text-[#F5F7F7] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" /> Reset Dataset
          </button>
        </div>
      </div>

      {/* Live Gantt Chart + Start/Pause/Step/Reset Playback */}
      <div className="mt-5 rounded-xl border border-white/10 bg-[#080D0E] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A3B1B0]">
          <span className="flex items-center gap-1.5 font-medium text-[#F5F7F7]">
            <Play className="h-3.5 w-3.5 text-[#20C9B7]" /> Execution Gantt Timeline
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePlayToggle}
              className="inline-flex items-center gap-1 rounded-lg border border-[#20C9B7]/40 bg-[#142021] px-2.5 py-1 text-[11px] font-semibold text-[#36E0CC] hover:bg-[#192728] cursor-pointer"
            >
              {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={handleStep}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1 text-[11px] text-[#A3B1B0] hover:text-[#F5F7F7] cursor-pointer"
            >
              <StepForward className="h-3 w-3" />
              <span>Step ({activeStepCount}/{totalSegments})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setVisibleSteps(null);
              }}
              className="rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1 text-[11px] text-[#A3B1B0] hover:text-[#F5F7F7] cursor-pointer"
            >
              Show All
            </button>
          </div>
        </div>

        <div className="flex w-full overflow-x-auto pb-2">
          <div className="flex min-w-full items-stretch">
            {result.gantt.map((seg, idx) => {
              const duration = seg.end - seg.start;
              const pct = result.totalTime > 0 ? Math.max(7, (duration / result.totalTime) * 100) : 15;
              const bg = colorForPid(seg.processId, idx);
              const revealed = idx < activeStepCount;
              return (
                <div
                  key={`${seg.processId}-${seg.start}-${idx}`}
                  style={{ width: `${pct}%` }}
                  className={`flex flex-col transition-opacity duration-200 ${
                    revealed ? 'opacity-100' : 'opacity-20'
                  }`}
                >
                  <div
                    className="flex h-10 items-center justify-center border-r border-[#080D0E] px-1 text-xs font-bold text-[#080D0E] first:rounded-l-lg last:rounded-r-lg"
                    style={{
                      backgroundColor: seg.processId === 'IDLE' ? '#1E293B' : bg,
                      color: seg.processId === 'IDLE' ? '#94A3B8' : '#080D0E',
                    }}
                  >
                    {seg.processId}
                  </div>
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-[#748483]">
                    <span>{seg.start}</span>
                    {idx === result.gantt.length - 1 && <span>{seg.end}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Metrics Summary */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-white/10 bg-[#142021]/80 p-3">
          <div className="text-[11px] text-[#748483]">Avg Turnaround</div>
          <div className="mt-0.5 font-mono text-lg font-bold text-[#38BDF8]">
            {result.avgTurnaroundTime}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#142021]/80 p-3">
          <div className="text-[11px] text-[#748483]">Avg Waiting</div>
          <div className="mt-0.5 font-mono text-lg font-bold text-[#34D399]">
            {result.avgWaitingTime}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#142021]/80 p-3">
          <div className="text-[11px] text-[#748483]">Avg Response</div>
          <div className="mt-0.5 font-mono text-lg font-bold text-[#A78BFA]">
            {result.avgResponseTime}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#142021]/80 p-3">
          <div className="text-[11px] text-[#748483]">CPU Utilization</div>
          <div className="mt-0.5 font-mono text-lg font-bold text-[#20C9B7]">
            {result.cpuUtilizationPct}%
          </div>
        </div>
      </div>

      {/* Algorithm Preemption & Execution Summary */}
      <div className="mt-3 rounded-xl border border-[rgba(32,201,183,0.2)] bg-[#0A1112] px-3.5 py-2.5 text-xs text-[#CBD8D7]">
        <strong className="font-mono text-[10.5px] uppercase tracking-wider text-[#36E0CC]">
          Active Scheduling Behavior:{' '}
        </strong>
        {ALGO_BEHAVIOR_NOTE[algorithm]}
      </div>
    </div>
  );
};
