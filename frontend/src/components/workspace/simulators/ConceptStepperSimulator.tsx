import React, { useEffect, useState } from 'react';
import {
  Activity,
  Cpu,
  Lock,
  Pause,
  Play,
  RotateCcw,
  StepForward,
  Utensils,
} from 'lucide-react';

// ---------- 1. INTERACTIVE PROCESS STATES & CONTEXT SWITCH SIMULATOR ----------

type ProcState = 'NEW' | 'READY' | 'RUNNING' | 'WAITING' | 'TERMINATED';

interface PcbSnapshot {
  pid: string;
  state: ProcState;
  pc: string;
  burstDone: number;
  burstTotal: number;
}

const INITIAL_PROCESSES: PcbSnapshot[] = [
  { pid: 'P1 (Browser)', state: 'RUNNING', pc: '0x4012A0', burstDone: 2, burstTotal: 5 },
  { pid: 'P2 (Compiler)', state: 'READY', pc: '0x802010', burstDone: 1, burstTotal: 4 },
  { pid: 'P3 (Downloader)', state: 'WAITING', pc: '0x2004F4', burstDone: 1, burstTotal: 3 },
];

const STATE_BADGE: Record<ProcState, string> = {
  NEW: 'border-[#94A3B8]/40 bg-[#94A3B8]/10 text-[#CBD5E1]',
  READY: 'border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#7DD3FC]',
  RUNNING: 'border-[#20C9B7]/50 bg-[#20C9B7]/20 text-[#5EEAD4]',
  WAITING: 'border-[#F4A261]/45 bg-[#F4A261]/15 text-[#FDBA74]',
  TERMINATED: 'border-[#34D399]/40 bg-[#34D399]/15 text-[#6EE7B7]',
};

export const ProcessStateStepper: React.FC = () => {
  const [procs, setProcs] = useState<PcbSnapshot[]>(INITIAL_PROCESSES);
  const [eventLog, setEventLog] = useState<string>(
    'P1 is actively executing on CPU Core 0 while P2 sits in Ready Queue and P3 awaits Disk I/O.'
  );

  const runningIdx = procs.findIndex((p) => p.state === 'RUNNING');
  const firstReadyIdx = procs.findIndex((p) => p.state === 'READY');
  const firstWaitingIdx = procs.findIndex((p) => p.state === 'WAITING');

  const dispatchNextReady = (list: PcbSnapshot[]): PcbSnapshot[] => {
    const idx = list.findIndex((p) => p.state === 'READY');
    if (idx === -1) return list;
    return list.map((p, i) => (i === idx ? { ...p, state: 'RUNNING' } : p));
  };

  const handleTimerPreempt = () => {
    if (runningIdx === -1) {
      setProcs((prev) => dispatchNextReady(prev));
      setEventLog('Dispatcher scheduled next Ready PCB onto CPU.');
      return;
    }
    const runner = procs[runningIdx];
    const updated = procs.map((p, i) =>
      i === runningIdx
        ? {
            ...p,
            state: 'READY' as const,
            pc: `0x4012${(20 + p.burstDone * 4).toString(16).toUpperCase()}`,
          }
        : p
    );
    const nextReady = updated.findIndex((p, i) => i !== runningIdx && p.state === 'READY');
    if (nextReady !== -1) {
      updated[nextReady] = { ...updated[nextReady], state: 'RUNNING' };
      setEventLog(
        `Context Switch: Saved ${runner.pid} into PCB (RUNNING -> READY), restored ${updated[nextReady].pid} (READY -> RUNNING).`
      );
    } else {
      updated[runningIdx] = { ...updated[runningIdx], state: 'RUNNING' };
      setEventLog(`${runner.pid} remained on CPU (no sibling READY process).`);
    }
    setProcs(updated);
  };

  const handleIoWait = () => {
    if (runningIdx === -1) return;
    const runner = procs[runningIdx];
    const withWait = procs.map((p, i) =>
      i === runningIdx ? { ...p, state: 'WAITING' as const } : p
    );
    const dispatched = dispatchNextReady(withWait);
    const newRunner = dispatched.find((p) => p.state === 'RUNNING');
    setProcs(dispatched);
    setEventLog(
      `${runner.pid} invoked blocking I/O (RUNNING -> WAITING). ${newRunner ? `Scheduler dispatched ${newRunner.pid}.` : 'CPU idle.'}`
    );
  };

  const handleIoComplete = () => {
    if (firstWaitingIdx === -1) return;
    const woken = procs[firstWaitingIdx];
    setProcs((prev) =>
      prev.map((p, i) => (i === firstWaitingIdx ? { ...p, state: 'READY' } : p))
    );
    setEventLog(
      `Disk IRQ arrived: ${woken.pid} moved WAITING -> READY (never straight to RUNNING!).`
    );
  };

  const handleCpuTick = () => {
    if (runningIdx === -1) {
      if (firstReadyIdx !== -1) {
        setProcs((prev) => dispatchNextReady(prev));
        setEventLog('Dispatcher loaded next READY process onto CPU.');
      }
      return;
    }
    const runner = procs[runningIdx];
    const nextDone = runner.burstDone + 1;
    if (nextDone >= runner.burstTotal) {
      const doneList = procs.map((p, i) =>
        i === runningIdx
          ? { ...p, burstDone: nextDone, state: 'TERMINATED' as const }
          : p
      );
      setProcs(dispatchNextReady(doneList));
      setEventLog(`${runner.pid} completed burst (RUNNING -> TERMINATED). PCB awaits exit reap.`);
    } else {
      setProcs((prev) =>
        prev.map((p, i) => (i === runningIdx ? { ...p, burstDone: nextDone } : p))
      );
      setEventLog(`${runner.pid} executed 1 CPU cycle (${nextDone}/${runner.burstTotal}).`);
    }
  };

  return (
    <div className="my-6 rounded-2xl border border-[#20C9B7]/30 bg-[#0D1618]/90 p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#20C9B7]/15 text-[#36E0CC]">
            <Activity className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#20C9B7]">
              Interactive State Simulator
            </div>
            <h4 className="font-display text-base font-bold text-[#F5F7F7]">
              5-State Process Transition &amp; Context Switch Inspector
            </h4>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setProcs(INITIAL_PROCESSES);
            setEventLog('Reset to initial 3-process Ready/Running/Waiting snapshot.');
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1 text-xs text-[#A3B1B0] hover:text-[#F5F7F7] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleCpuTick}
          className="rounded-xl bg-[#20C9B7] px-3 py-1.5 text-xs font-bold text-[#080D0E] hover:brightness-105 cursor-pointer"
        >
          Execute 1 CPU Tick
        </button>
        <button
          type="button"
          onClick={handleTimerPreempt}
          className="rounded-xl border border-[#38BDF8]/40 bg-[#142021] px-3 py-1.5 text-xs font-semibold text-[#7DD3FC] hover:bg-[#192728] cursor-pointer"
        >
          Timer Preempt (Context Switch)
        </button>
        <button
          type="button"
          disabled={runningIdx === -1}
          onClick={handleIoWait}
          className="rounded-xl border border-[#F4A261]/40 bg-[#142021] px-3 py-1.5 text-xs font-semibold text-[#FDBA74] disabled:opacity-40 cursor-pointer"
        >
          Request Blocking I/O
        </button>
        <button
          type="button"
          disabled={firstWaitingIdx === -1}
          onClick={handleIoComplete}
          className="rounded-xl border border-[#34D399]/40 bg-[#142021] px-3 py-1.5 text-xs font-semibold text-[#6EE7B7] disabled:opacity-40 cursor-pointer"
        >
          I/O Complete IRQ
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {procs.map((p) => (
          <div
            key={p.pid}
            className="rounded-xl border border-white/10 bg-[#080D0E] p-3.5 text-xs space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display font-bold text-[#F5F7F7]">{p.pid}</span>
              <span
                className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${STATE_BADGE[p.state]}`}
              >
                {p.state}
              </span>
            </div>
            <div className="flex justify-between font-mono text-[11px] text-[#889B9A]">
              <span>PC: {p.pc}</span>
              <span>
                Burst: {p.burstDone}/{p.burstTotal}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-white/10 bg-[#101819] px-3.5 py-2.5 text-xs text-[#CBD8D7]">
        <strong className="font-mono text-[#36E0CC]">Kernel Trace: </strong>
        {eventLog}
      </div>
    </div>
  );
};

// ---------- 2. INTERACTIVE PETERSON'S ALGORITHM STEPPER ----------

interface PetersonStep {
  label: string;
  flag0: boolean;
  flag1: boolean;
  turn: 0 | 1;
  p0State: string;
  p1State: string;
  note: string;
}

const PETERSON_TRACE: PetersonStep[] = [
  {
    label: 'Initial State',
    flag0: false,
    flag1: false,
    turn: 0,
    p0State: 'Remainder',
    p1State: 'Remainder',
    note: 'Neither process wants the Critical Section (`flag[0] = false, flag[1] = false`).',
  },
  {
    label: 'Step 1: P0 sets flag[0] = true',
    flag0: true,
    flag1: false,
    turn: 0,
    p0State: 'Entry (flag[0]=T)',
    p1State: 'Remainder',
    note: 'P0 announces intent to enter its Critical Section.',
  },
  {
    label: 'Step 2: P0 sets turn = 1 (Preempted right before while!)',
    flag0: true,
    flag1: false,
    turn: 1,
    p0State: 'Entry (turn=1)',
    p1State: 'Remainder',
    note: 'P0 politely yields turn = 1, then timer interrupts P0 and switches to P1.',
  },
  {
    label: 'Step 3: P1 sets flag[1] = true',
    flag0: true,
    flag1: true,
    turn: 1,
    p0State: 'Entry (paused)',
    p1State: 'Entry (flag[1]=T)',
    note: 'Now BOTH processes want entry (`flag[0] == true` AND `flag[1] == true`).',
  },
  {
    label: 'Step 4: P1 sets turn = 0 & evaluates while',
    flag0: true,
    flag1: true,
    turn: 0,
    p0State: 'Entry',
    p1State: 'Blocked in while(flag[0] && turn==0)',
    note: 'P1 overwrote `turn = 0` SECOND! Since `flag[0] == true` AND `turn == 0`, P1 MUST spin—Mutual Exclusion holds!',
  },
  {
    label: 'Step 5: P0 evaluates while -> ENTERS CS!',
    flag0: true,
    flag1: true,
    turn: 0,
    p0State: 'INSIDE CRITICAL SECTION',
    p1State: 'Blocked waiting',
    note: 'When P0 resumes, `turn == 0` (NOT 1!), so P0 exits its while loop and enters Critical Section safely.',
  },
  {
    label: 'Step 6: P0 exits (`flag[0] = false`) -> P1 ENTERS CS!',
    flag0: false,
    flag1: true,
    turn: 0,
    p0State: 'Remainder',
    p1State: 'INSIDE CRITICAL SECTION',
    note: 'Once P0 clears `flag[0] = false`, P1’s while guard breaks and P1 enters immediately (Progress + Bounded Waiting satisfied!).',
  },
];

export const PetersonStepper: React.FC = () => {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= PETERSON_TRACE.length - 1) {
      const stop = window.setTimeout(() => setPlaying(false), 0);
      return () => window.clearTimeout(stop);
    }
    const id = window.setTimeout(() => {
      setStepIdx((i) => Math.min(PETERSON_TRACE.length - 1, i + 1));
    }, 1100);
    return () => window.clearTimeout(id);
  }, [playing, stepIdx]);

  const cur = PETERSON_TRACE[stepIdx];

  return (
    <div className="my-6 rounded-2xl border border-[#A78BFA]/30 bg-[#0D1618]/90 p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#A78BFA]/15 text-[#C4B5FD]">
            <Lock className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#C4B5FD]">
              Interactive Mutual Exclusion Trace
            </div>
            <h4 className="font-display text-base font-bold text-[#F5F7F7]">
              Peterson’s Algorithm Adversarial Interleaving Stepper
            </h4>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= PETERSON_TRACE.length - 1) setStepIdx(0);
              setPlaying((v) => !v);
            }}
            className="inline-flex items-center gap-1 rounded-xl bg-[#A78BFA] px-3 py-1.5 text-xs font-bold text-[#080D0E] cursor-pointer"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.min(PETERSON_TRACE.length - 1, i + 1));
            }}
            disabled={stepIdx >= PETERSON_TRACE.length - 1}
            className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-[#142021] px-3 py-1.5 text-xs text-[#F5F7F7] disabled:opacity-40 cursor-pointer"
          >
            <StepForward className="h-3.5 w-3.5" />
            <span>Step ({stepIdx + 1}/{PETERSON_TRACE.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            className="rounded-xl border border-white/10 bg-[#142021] p-1.5 text-[#A3B1B0] hover:text-[#F5F7F7] cursor-pointer"
            aria-label="Reset Peterson trace"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3 font-mono text-xs">
        <div className="rounded-xl border border-white/10 bg-[#080D0E] p-3">
          <div className="text-[#748483]">Shared Variables</div>
          <div className="mt-1.5 flex flex-wrap gap-2">
            <span className={cur.flag0 ? 'text-[#34D399]' : 'text-[#889B9A]'}>
              flag[0]={String(cur.flag0)}
            </span>
            <span className={cur.flag1 ? 'text-[#34D399]' : 'text-[#889B9A]'}>
              flag[1]={String(cur.flag1)}
            </span>
            <span className="text-[#FDBA74]">turn={cur.turn}</span>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#080D0E] p-3">
          <div className="text-[#748483]">Process P0 Status</div>
          <div
            className={`mt-1.5 font-bold ${
              cur.p0State.includes('INSIDE') ? 'text-[#34D399]' : 'text-[#F5F7F7]'
            }`}
          >
            {cur.p0State}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#080D0E] p-3">
          <div className="text-[#748483]">Process P1 Status</div>
          <div
            className={`mt-1.5 font-bold ${
              cur.p1State.includes('INSIDE')
                ? 'text-[#34D399]'
                : cur.p1State.includes('Blocked')
                  ? 'text-[#FDBA74]'
                  : 'text-[#F5F7F7]'
            }`}
          >
            {cur.p1State}
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-[#A78BFA]/25 bg-[#101819] px-3.5 py-2.5 text-xs text-[#E2E8F0]">
        <strong className="font-mono text-[#C4B5FD]">{cur.label}: </strong>
        {cur.note}
      </div>
    </div>
  );
};

// ---------- 3. INTERACTIVE PRODUCER-CONSUMER SEMAPHORE BUFFER ----------

const BUF_CAP = 4;

export const ProducerConsumerSimulator: React.FC = () => {
  const [buffer, setBuffer] = useState<(string | null)[]>([
    'Item #1',
    'Item #2',
    null,
    null,
  ]);
  const [inPtr, setInPtr] = useState(2);
  const [outPtr, setOutPtr] = useState(0);
  const [nextItemId, setNextItemId] = useState(3);
  const [log, setLog] = useState(
    'Initialized 4-slot Bounded Buffer: mutex = 1, empty = 2 free slots, full = 2 items.'
  );

  const fullCount = buffer.filter((x) => x !== null).length;
  const emptyCount = BUF_CAP - fullCount;

  const produce = () => {
    if (emptyCount === 0) {
      setLog(
        'empty == 0! Producer sleeps inside wait(&empty) BEFORE touching wait(&mutex) — preventing buffer overflow and deadlock.'
      );
      return;
    }
    const label = `Item #${nextItemId}`;
    const nextBuf = [...buffer];
    nextBuf[inPtr] = label;
    setBuffer(nextBuf);
    setInPtr((inPtr + 1) % BUF_CAP);
    setNextItemId((n) => n + 1);
    setLog(
      `Producer ran wait(&empty)->wait(&mutex), wrote ${label} at slot ${inPtr}, released mutex, and called signal(&full).`
    );
  };

  const consume = () => {
    if (fullCount === 0) {
      setLog(
        'full == 0! Consumer sleeps inside wait(&full) BEFORE touching wait(&mutex) — preventing buffer underflow.'
      );
      return;
    }
    const removed = buffer[outPtr];
    const nextBuf = [...buffer];
    nextBuf[outPtr] = null;
    setBuffer(nextBuf);
    setOutPtr((outPtr + 1) % BUF_CAP);
    setLog(
      `Consumer ran wait(&full)->wait(&mutex), removed ${removed} from slot ${outPtr}, released mutex, and called signal(&empty).`
    );
  };

  return (
    <div className="my-6 rounded-2xl border border-[#34D399]/30 bg-[#0D1618]/90 p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#34D399]/15 text-[#34D399]">
            <Cpu className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#34D399]">
              Interactive Semaphore Visualizer
            </div>
            <h4 className="font-display text-base font-bold text-[#F5F7F7]">
              Bounded-Buffer Producer-Consumer (`N = 4`)
            </h4>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setBuffer(['Item #1', 'Item #2', null, null]);
            setInPtr(2);
            setOutPtr(0);
            setNextItemId(3);
            setLog('Reset buffer: mutex = 1, empty = 2, full = 2.');
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1 text-xs text-[#A3B1B0] hover:text-[#F5F7F7] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={produce}
            className="rounded-xl bg-[#20C9B7] px-3.5 py-1.5 text-xs font-bold text-[#080D0E] hover:brightness-105 cursor-pointer"
          >
            + Producer: wait(empty) &amp; Insert
          </button>
          <button
            type="button"
            onClick={consume}
            className="rounded-xl border border-[#38BDF8]/45 bg-[#142021] px-3.5 py-1.5 text-xs font-bold text-[#7DD3FC] hover:bg-[#192728] cursor-pointer"
          >
            - Consumer: wait(full) &amp; Remove
          </button>
        </div>

        <div className="flex gap-2 font-mono text-xs">
          <span className="rounded-lg border border-white/10 bg-[#080D0E] px-2.5 py-1 text-[#5EEAD4]">
            mutex = 1
          </span>
          <span className="rounded-lg border border-white/10 bg-[#080D0E] px-2.5 py-1 text-[#34D399]">
            empty = {emptyCount}
          </span>
          <span className="rounded-lg border border-white/10 bg-[#080D0E] px-2.5 py-1 text-[#FDBA74]">
            full = {fullCount}
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2.5">
        {buffer.map((slot, idx) => (
          <div
            key={idx}
            className={`rounded-xl border p-3 text-center font-mono text-xs ${
              slot
                ? 'border-[#20C9B7]/45 bg-[#142929] text-[#F5F7F7]'
                : 'border-dashed border-white/15 bg-[#080D0E] text-[#64748B]'
            }`}
          >
            <div className="text-[10px] text-[#889B9A]">
              Slot {idx} {idx === inPtr ? '(in)' : ''} {idx === outPtr ? '(out)' : ''}
            </div>
            <div className="mt-1 font-bold">{slot ?? 'EMPTY'}</div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-white/10 bg-[#101819] px-3.5 py-2.5 text-xs text-[#CBD8D7]">
        {log}
      </div>
    </div>
  );
};

// ---------- 4. INTERACTIVE DINING PHILOSOPHERS MONITOR SIMULATOR ----------

type PhilState = 'THINKING' | 'HUNGRY' | 'EATING';

export const DiningPhilosophersSimulator: React.FC = () => {
  const [states, setStates] = useState<PhilState[]>([
    'THINKING',
    'THINKING',
    'THINKING',
    'THINKING',
    'THINKING',
  ]);
  const [note, setNote] = useState(
    'Click any philosopher to invoke Monitor pickup(i) / putdown(i) and observe atomic neighbor checking.'
  );

  const tryTest = (arr: PhilState[], i: number) => {
    const left = (i + 4) % 5;
    const right = (i + 1) % 5;
    if (arr[left] !== 'EATING' && arr[i] === 'HUNGRY' && arr[right] !== 'EATING') {
      arr[i] = 'EATING';
      return true;
    }
    return false;
  };

  const togglePhilosopher = (i: number) => {
    const next = [...states];
    if (next[i] === 'THINKING') {
      next[i] = 'HUNGRY';
      const granted = tryTest(next, i);
      setNote(
        granted
          ? `P${i} called pickup(${i}): both neighbors free -> P${i} entered EATING (acquired both chopsticks atomically!).`
          : `P${i} called pickup(${i}) -> waiting HUNGRY because an adjacent neighbor is EATING.`
      );
    } else if (next[i] === 'EATING') {
      next[i] = 'THINKING';
      const left = (i + 4) % 5;
      const right = (i + 1) % 5;
      const wLeft = tryTest(next, left);
      const wRight = tryTest(next, right);
      setNote(
        `P${i} called putdown(${i}) -> THINKING.${wLeft ? ` Woke left P${left}!` : ''}${wRight ? ` Woke right P${right}!` : ''}`
      );
    } else {
      setNote(`P${i} is already HUNGRY waiting cleanly inside condition self[${i}].`);
    }
    setStates(next);
  };

  return (
    <div className="my-6 rounded-2xl border border-[#F4A261]/30 bg-[#0D1618]/90 p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4A261]/15 text-[#F4A261]">
            <Utensils className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#F4A261]">
              Interactive Monitor Simulator
            </div>
            <h4 className="font-display text-base font-bold text-[#F5F7F7]">
              Dining Philosophers Monitor (`test(i)` Neighbor Rule)
            </h4>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setStates(['THINKING', 'THINKING', 'THINKING', 'THINKING', 'THINKING']);
            setNote('All 5 philosophers reset to THINKING.');
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1 text-xs text-[#A3B1B0] hover:text-[#F5F7F7] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {states.map((st, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => togglePhilosopher(idx)}
            className={`rounded-xl border p-3 text-left transition cursor-pointer ${
              st === 'EATING'
                ? 'border-[#34D399]/60 bg-[#34D399]/15 text-[#6EE7B7]'
                : st === 'HUNGRY'
                  ? 'border-[#F4A261]/60 bg-[#F4A261]/15 text-[#FDBA74]'
                  : 'border-white/10 bg-[#080D0E] text-[#CBD8D7] hover:border-[#20C9B7]/45'
            }`}
          >
            <div className="font-mono text-xs font-bold">Philosopher P{idx}</div>
            <div className="mt-1 font-mono text-[11px] font-semibold">{st}</div>
            <div className="mt-1.5 text-[10px] opacity-75">
              {st === 'THINKING'
                ? 'Click -> pickup()'
                : st === 'EATING'
                  ? 'Click -> putdown()'
                  : 'Waiting on neighbor'}
            </div>
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-white/10 bg-[#101819] px-3.5 py-2.5 text-xs text-[#CBD8D7]">
        {note}
      </div>
    </div>
  );
};
