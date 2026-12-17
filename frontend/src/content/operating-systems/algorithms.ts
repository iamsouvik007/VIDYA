// Deterministic, testable Operating Systems algorithm engines for interactive simulators.

export type CpuSchedulingAlgorithm =
  | 'fcfs'
  | 'sjf'
  | 'srtf'
  | 'rr'
  | 'priority'
  | 'priority_preemptive';

export interface CpuProcessInput {
  id: string;
  arrivalTime: number;
  burstTime: number;
  priority?: number;
}

export interface GanttSegment {
  processId: string | 'IDLE';
  start: number;
  end: number;
}

export interface CpuProcessResult {
  id: string;
  arrivalTime: number;
  burstTime: number;
  priority: number;
  completionTime: number;
  turnaroundTime: number;
  waitingTime: number;
  responseTime: number;
}

export interface CpuSchedulingResult {
  algorithm: CpuSchedulingAlgorithm;
  quantum: number;
  gantt: GanttSegment[];
  processes: CpuProcessResult[];
  avgTurnaroundTime: number;
  avgWaitingTime: number;
  avgResponseTime: number;
  totalTime: number;
  cpuUtilizationPct: number;
  throughput: number;
}

function mergeAdjacentSegments(segments: GanttSegment[]): GanttSegment[] {
  const merged: GanttSegment[] = [];
  for (const seg of segments) {
    if (seg.end <= seg.start) continue;
    const prev = merged[merged.length - 1];
    if (prev && prev.processId === seg.processId && prev.end === seg.start) {
      prev.end = seg.end;
    } else {
      merged.push({ ...seg });
    }
  }
  return merged;
}

export function simulateCpuScheduling(
  inputs: CpuProcessInput[],
  algorithm: CpuSchedulingAlgorithm,
  quantum = 4
): CpuSchedulingResult {
  const cleanInputs = inputs
    .filter((p) => p.burstTime > 0 && p.arrivalTime >= 0)
    .map((p, idx) => ({
      id: p.id.trim() || `P${idx + 1}`,
      arrivalTime: Math.floor(p.arrivalTime),
      burstTime: Math.floor(p.burstTime),
      priority: Number.isFinite(p.priority) ? Math.floor(p.priority!) : 1,
      order: idx,
    }));

  if (cleanInputs.length === 0) {
    return {
      algorithm,
      quantum,
      gantt: [],
      processes: [],
      avgTurnaroundTime: 0,
      avgWaitingTime: 0,
      avgResponseTime: 0,
      totalTime: 0,
      cpuUtilizationPct: 0,
      throughput: 0,
    };
  }

  const remaining = cleanInputs.map((p) => p.burstTime);
  const firstStart = new Array<number>(cleanInputs.length).fill(-1);
  const completion = new Array<number>(cleanInputs.length).fill(0);
  const gantt: GanttSegment[] = [];
  const safeQuantum = Math.max(1, Math.floor(quantum));

  if (algorithm === 'fcfs') {
    const sortedIndices = cleanInputs
      .map((_, i) => i)
      .sort((a, b) =>
        cleanInputs[a].arrivalTime !== cleanInputs[b].arrivalTime
          ? cleanInputs[a].arrivalTime - cleanInputs[b].arrivalTime
          : cleanInputs[a].order - cleanInputs[b].order
      );
    let t = 0;
    for (const idx of sortedIndices) {
      const p = cleanInputs[idx];
      if (t < p.arrivalTime) {
        gantt.push({ processId: 'IDLE', start: t, end: p.arrivalTime });
        t = p.arrivalTime;
      }
      firstStart[idx] = t;
      t += p.burstTime;
      completion[idx] = t;
      gantt.push({ processId: p.id, start: firstStart[idx], end: t });
    }
  } else if (algorithm === 'sjf') {
    const done = new Array<boolean>(cleanInputs.length).fill(false);
    let finished = 0;
    let t = 0;
    while (finished < cleanInputs.length) {
      const ready = cleanInputs
        .map((_, i) => i)
        .filter((i) => !done[i] && cleanInputs[i].arrivalTime <= t);
      if (ready.length === 0) {
        const nextArrival = Math.min(
          ...cleanInputs.filter((_, i) => !done[i]).map((p) => p.arrivalTime)
        );
        gantt.push({ processId: 'IDLE', start: t, end: nextArrival });
        t = nextArrival;
        continue;
      }
      ready.sort((a, b) => {
        if (cleanInputs[a].burstTime !== cleanInputs[b].burstTime) {
          return cleanInputs[a].burstTime - cleanInputs[b].burstTime;
        }
        if (cleanInputs[a].arrivalTime !== cleanInputs[b].arrivalTime) {
          return cleanInputs[a].arrivalTime - cleanInputs[b].arrivalTime;
        }
        return cleanInputs[a].order - cleanInputs[b].order;
      });
      const chosen = ready[0];
      firstStart[chosen] = t;
      t += cleanInputs[chosen].burstTime;
      completion[chosen] = t;
      done[chosen] = true;
      finished += 1;
      gantt.push({ processId: cleanInputs[chosen].id, start: firstStart[chosen], end: t });
    }
  } else if (algorithm === 'srtf') {
    let finished = 0;
    let t = 0;
    while (finished < cleanInputs.length) {
      const ready = cleanInputs
        .map((_, i) => i)
        .filter((i) => remaining[i] > 0 && cleanInputs[i].arrivalTime <= t);
      if (ready.length === 0) {
        const nextArrival = Math.min(
          ...cleanInputs.filter((_, i) => remaining[i] > 0).map((p) => p.arrivalTime)
        );
        gantt.push({ processId: 'IDLE', start: t, end: nextArrival });
        t = nextArrival;
        continue;
      }
      ready.sort((a, b) => {
        if (remaining[a] !== remaining[b]) return remaining[a] - remaining[b];
        if (cleanInputs[a].arrivalTime !== cleanInputs[b].arrivalTime) {
          return cleanInputs[a].arrivalTime - cleanInputs[b].arrivalTime;
        }
        return cleanInputs[a].order - cleanInputs[b].order;
      });
      const chosen = ready[0];
      if (firstStart[chosen] === -1) firstStart[chosen] = t;
      gantt.push({ processId: cleanInputs[chosen].id, start: t, end: t + 1 });
      remaining[chosen] -= 1;
      t += 1;
      if (remaining[chosen] === 0) {
        completion[chosen] = t;
        finished += 1;
      }
    }
  } else if (algorithm === 'priority') {
    const done = new Array<boolean>(cleanInputs.length).fill(false);
    let finished = 0;
    let t = 0;
    while (finished < cleanInputs.length) {
      const ready = cleanInputs
        .map((_, i) => i)
        .filter((i) => !done[i] && cleanInputs[i].arrivalTime <= t);
      if (ready.length === 0) {
        const nextArrival = Math.min(
          ...cleanInputs.filter((_, i) => !done[i]).map((p) => p.arrivalTime)
        );
        gantt.push({ processId: 'IDLE', start: t, end: nextArrival });
        t = nextArrival;
        continue;
      }
      ready.sort((a, b) => {
        if (cleanInputs[a].priority !== cleanInputs[b].priority) {
          return cleanInputs[a].priority - cleanInputs[b].priority; // Lower number = higher priority
        }
        if (cleanInputs[a].arrivalTime !== cleanInputs[b].arrivalTime) {
          return cleanInputs[a].arrivalTime - cleanInputs[b].arrivalTime;
        }
        return cleanInputs[a].order - cleanInputs[b].order;
      });
      const chosen = ready[0];
      firstStart[chosen] = t;
      t += cleanInputs[chosen].burstTime;
      completion[chosen] = t;
      done[chosen] = true;
      finished += 1;
      gantt.push({ processId: cleanInputs[chosen].id, start: firstStart[chosen], end: t });
    }
  } else if (algorithm === 'priority_preemptive') {
    let finished = 0;
    let t = 0;
    while (finished < cleanInputs.length) {
      const ready = cleanInputs
        .map((_, i) => i)
        .filter((i) => remaining[i] > 0 && cleanInputs[i].arrivalTime <= t);
      if (ready.length === 0) {
        const nextArrival = Math.min(
          ...cleanInputs.filter((_, i) => remaining[i] > 0).map((p) => p.arrivalTime)
        );
        gantt.push({ processId: 'IDLE', start: t, end: nextArrival });
        t = nextArrival;
        continue;
      }
      ready.sort((a, b) => {
        if (cleanInputs[a].priority !== cleanInputs[b].priority) {
          return cleanInputs[a].priority - cleanInputs[b].priority;
        }
        if (cleanInputs[a].arrivalTime !== cleanInputs[b].arrivalTime) {
          return cleanInputs[a].arrivalTime - cleanInputs[b].arrivalTime;
        }
        return cleanInputs[a].order - cleanInputs[b].order;
      });
      const chosen = ready[0];
      if (firstStart[chosen] === -1) firstStart[chosen] = t;
      gantt.push({ processId: cleanInputs[chosen].id, start: t, end: t + 1 });
      remaining[chosen] -= 1;
      t += 1;
      if (remaining[chosen] === 0) {
        completion[chosen] = t;
        finished += 1;
      }
    }
  } else {
    // Round Robin
    const byArrival = cleanInputs
      .map((_, i) => i)
      .sort((a, b) =>
        cleanInputs[a].arrivalTime !== cleanInputs[b].arrivalTime
          ? cleanInputs[a].arrivalTime - cleanInputs[b].arrivalTime
          : cleanInputs[a].order - cleanInputs[b].order
      );
    const inQueue = new Array<boolean>(cleanInputs.length).fill(false);
    const queue: number[] = [];
    let t = 0;
    let finished = 0;

    const enqueueArrivalsUpTo = (time: number) => {
      for (const idx of byArrival) {
        if (!inQueue[idx] && remaining[idx] > 0 && cleanInputs[idx].arrivalTime <= time) {
          queue.push(idx);
          inQueue[idx] = true;
        }
      }
    };

    enqueueArrivalsUpTo(t);
    while (finished < cleanInputs.length) {
      if (queue.length === 0) {
        const nextArrival = Math.min(
          ...cleanInputs.filter((_, i) => remaining[i] > 0).map((p) => p.arrivalTime)
        );
        gantt.push({ processId: 'IDLE', start: t, end: nextArrival });
        t = nextArrival;
        enqueueArrivalsUpTo(t);
        continue;
      }
      const chosen = queue.shift()!;
      if (firstStart[chosen] === -1) firstStart[chosen] = t;
      const runFor = Math.min(safeQuantum, remaining[chosen]);
      gantt.push({ processId: cleanInputs[chosen].id, start: t, end: t + runFor });
      t += runFor;
      remaining[chosen] -= runFor;
      enqueueArrivalsUpTo(t);
      if (remaining[chosen] > 0) {
        queue.push(chosen);
      } else {
        completion[chosen] = t;
        finished += 1;
      }
    }
  }

  const mergedGantt = mergeAdjacentSegments(gantt);
  const totalTime = mergedGantt.length > 0 ? mergedGantt[mergedGantt.length - 1].end : 0;
  const totalBurst = cleanInputs.reduce((acc, p) => acc + p.burstTime, 0);

  const processes: CpuProcessResult[] = cleanInputs.map((p, idx) => {
    const ct = completion[idx];
    const tat = ct - p.arrivalTime;
    const wt = tat - p.burstTime;
    const rt = firstStart[idx] - p.arrivalTime;
    return {
      id: p.id,
      arrivalTime: p.arrivalTime,
      burstTime: p.burstTime,
      priority: p.priority,
      completionTime: ct,
      turnaroundTime: tat,
      waitingTime: wt,
      responseTime: rt,
    };
  });

  const n = processes.length;
  const avgTurnaroundTime = processes.reduce((s, p) => s + p.turnaroundTime, 0) / n;
  const avgWaitingTime = processes.reduce((s, p) => s + p.waitingTime, 0) / n;
  const avgResponseTime = processes.reduce((s, p) => s + p.responseTime, 0) / n;

  return {
    algorithm,
    quantum: safeQuantum,
    gantt: mergedGantt,
    processes,
    avgTurnaroundTime: Number(avgTurnaroundTime.toFixed(2)),
    avgWaitingTime: Number(avgWaitingTime.toFixed(2)),
    avgResponseTime: Number(avgResponseTime.toFixed(2)),
    totalTime,
    cpuUtilizationPct: totalTime > 0 ? Number(((totalBurst / totalTime) * 100).toFixed(1)) : 0,
    throughput: totalTime > 0 ? Number((n / totalTime).toFixed(3)) : 0,
  };
}

// ---------- BANKER'S ALGORITHM ----------

export interface BankerProcessInput {
  id: string;
  allocation: number[];
  max: number[];
}

export interface BankerStep {
  processId: string;
  need: number[];
  workBefore: number[];
  workAfter: number[];
}

export interface BankersSafetyResult {
  isSafe: boolean;
  needMatrix: number[][];
  safeSequence: string[];
  steps: BankerStep[];
  blockedProcesses: string[];
  requestEvaluation?: {
    processId: string;
    requestVector: number[];
    granted: boolean;
    reason: string;
    resultingAvailable: number[];
  };
}

function leqVector(a: number[], b: number[]): boolean {
  return a.every((val, i) => val <= (b[i] ?? 0));
}

function addVectors(a: number[], b: number[]): number[] {
  return a.map((val, i) => val + (b[i] ?? 0));
}

function subVectors(a: number[], b: number[]): number[] {
  return a.map((val, i) => val - (b[i] ?? 0));
}

function runSafetyCheck(
  processes: BankerProcessInput[],
  available: number[]
): Omit<BankersSafetyResult, 'requestEvaluation'> {
  const n = processes.length;
  const needMatrix = processes.map((p) => subVectors(p.max, p.allocation));
  const finish = new Array<boolean>(n).fill(false);
  let work = [...available];
  const safeSequence: string[] = [];
  const steps: BankerStep[] = [];

  let progressed = true;
  while (progressed) {
    progressed = false;
    for (let i = 0; i < n; i++) {
      if (!finish[i] && leqVector(needMatrix[i], work)) {
        const workBefore = [...work];
        work = addVectors(work, processes[i].allocation);
        finish[i] = true;
        safeSequence.push(processes[i].id);
        steps.push({
          processId: processes[i].id,
          need: [...needMatrix[i]],
          workBefore,
          workAfter: [...work],
        });
        progressed = true;
      }
    }
  }

  const blockedProcesses = processes.filter((_, i) => !finish[i]).map((p) => p.id);
  return {
    isSafe: blockedProcesses.length === 0,
    needMatrix,
    safeSequence,
    steps,
    blockedProcesses,
  };
}

export function runBankersAlgorithm(
  processes: BankerProcessInput[],
  available: number[],
  request?: { processIndex: number; vector: number[] }
): BankersSafetyResult {
  const baseSafety = runSafetyCheck(processes, available);

  if (!request || request.processIndex < 0 || request.processIndex >= processes.length) {
    return baseSafety;
  }

  const target = processes[request.processIndex];
  const targetNeed = baseSafety.needMatrix[request.processIndex];

  if (!leqVector(request.vector, targetNeed)) {
    return {
      ...baseSafety,
      requestEvaluation: {
        processId: target.id,
        requestVector: [...request.vector],
        granted: false,
        reason: `Error: ${target.id} requested [${request.vector.join(', ')}] exceeding its declared Need [${targetNeed.join(', ')}].`,
        resultingAvailable: [...available],
      },
    };
  }

  if (!leqVector(request.vector, available)) {
    return {
      ...baseSafety,
      requestEvaluation: {
        processId: target.id,
        requestVector: [...request.vector],
        granted: false,
        reason: `Wait: Requested [${request.vector.join(', ')}] exceeds currently Available [${available.join(', ')}]. ${target.id} must block.`,
        resultingAvailable: [...available],
      },
    };
  }

  const pretendAvailable = subVectors(available, request.vector);
  const pretendProcesses = processes.map((p, idx) =>
    idx === request.processIndex
      ? { ...p, allocation: addVectors(p.allocation, request.vector) }
      : p
  );

  const pretendSafety = runSafetyCheck(pretendProcesses, pretendAvailable);
  if (pretendSafety.isSafe) {
    return {
      ...pretendSafety,
      requestEvaluation: {
        processId: target.id,
        requestVector: [...request.vector],
        granted: true,
        reason: `Granted safely! New Safe Sequence: <${pretendSafety.safeSequence.join(', ')}>`,
        resultingAvailable: pretendAvailable,
      },
    };
  }

  return {
    ...baseSafety,
    requestEvaluation: {
      processId: target.id,
      requestVector: [...request.vector],
      granted: false,
      reason: `Denied! Granting [${request.vector.join(', ')}] to ${target.id} leads to an UNSAFE state (blocked: ${pretendSafety.blockedProcesses.join(', ')}). Request rolled back.`,
      resultingAvailable: [...available],
    },
  };
}

// ---------- PAGE REPLACEMENT ALGORITHMS ----------

export type PageReplacementAlgorithm = 'fifo' | 'optimal' | 'lru' | 'sc' | 'nru';

export interface PageStepResult {
  step: number;
  page: number;
  hit: boolean;
  evictedPage: number | null;
  frames: (number | null)[];
  note: string;
}

export interface PageReplacementResult {
  algorithm: PageReplacementAlgorithm;
  frameCount: number;
  references: number[];
  steps: PageStepResult[];
  pageFaults: number;
  pageHits: number;
  hitRatioPct: number;
  faultRatioPct: number;
}

export function simulatePageReplacement(
  references: number[],
  frameCount: number,
  algorithm: PageReplacementAlgorithm
): PageReplacementResult {
  const cap = Math.max(1, Math.min(8, Math.floor(frameCount)));
  const cleanRefs = references.filter((n) => Number.isFinite(n) && n >= 0);

  if (cleanRefs.length === 0) {
    return {
      algorithm,
      frameCount: cap,
      references: [],
      steps: [],
      pageFaults: 0,
      pageHits: 0,
      hitRatioPct: 0,
      faultRatioPct: 0,
    };
  }

  const frames: (number | null)[] = new Array<number | null>(cap).fill(null);
  const steps: PageStepResult[] = [];
  let pageFaults = 0;
  let pageHits = 0;

  // FIFO & Second Chance queue state
  let fifoNextSlot = 0;
  const scOrder: number[] = []; // stores frame indices in queue order
  const refBits = new Map<number, number>(); // page -> 0|1
  const lastUsed = new Map<number, number>(); // page -> step index

  for (let i = 0; i < cleanRefs.length; i++) {
    const page = cleanRefs[i];
    const existingIdx = frames.indexOf(page);

    if (existingIdx !== -1) {
      pageHits += 1;
      refBits.set(page, 1);
      lastUsed.set(page, i);
      steps.push({
        step: i + 1,
        page,
        hit: true,
        evictedPage: null,
        frames: [...frames],
        note: `Page ${page} already resident in Frame ${existingIdx}`,
      });
      continue;
    }

    pageFaults += 1;
    const emptyIdx = frames.indexOf(null);
    let evictedPage: number | null = null;
    let targetIdx = emptyIdx;
    let note = '';

    if (emptyIdx !== -1) {
      frames[emptyIdx] = page;
      if (algorithm === 'sc') {
        scOrder.push(emptyIdx);
      }
      refBits.set(page, 1);
      lastUsed.set(page, i);
      note = `Loaded Page ${page} into free Frame ${emptyIdx}`;
    } else {
      if (algorithm === 'fifo') {
        targetIdx = fifoNextSlot;
        evictedPage = frames[targetIdx];
        frames[targetIdx] = page;
        fifoNextSlot = (fifoNextSlot + 1) % cap;
        note = `FIFO evicted oldest Frame ${targetIdx} (Page ${evictedPage})`;
      } else if (algorithm === 'optimal') {
        let farthestNextUse = -1;
        targetIdx = 0;
        for (let f = 0; f < cap; f++) {
          const candidate = frames[f]!;
          const nextIdx = cleanRefs.indexOf(candidate, i + 1);
          const dist = nextIdx === -1 ? Number.POSITIVE_INFINITY : nextIdx;
          if (dist > farthestNextUse) {
            farthestNextUse = dist;
            targetIdx = f;
          }
        }
        evictedPage = frames[targetIdx];
        frames[targetIdx] = page;
        note =
          farthestNextUse === Number.POSITIVE_INFINITY
            ? `Optimal evicted Page ${evictedPage} (never used again)`
            : `Optimal evicted Page ${evictedPage} (next use at step ${farthestNextUse + 1})`;
      } else if (algorithm === 'lru') {
        let oldestUse = Number.POSITIVE_INFINITY;
        targetIdx = 0;
        for (let f = 0; f < cap; f++) {
          const candidate = frames[f]!;
          const usedAt = lastUsed.get(candidate) ?? -1;
          if (usedAt < oldestUse) {
            oldestUse = usedAt;
            targetIdx = f;
          }
        }
        evictedPage = frames[targetIdx];
        frames[targetIdx] = page;
        lastUsed.set(page, i);
        note = `LRU evicted least recently used Page ${evictedPage} (last used step ${oldestUse + 1})`;
      } else if (algorithm === 'sc') {
        while (scOrder.length > 0) {
          const frontSlot = scOrder.shift()!;
          const candidate = frames[frontSlot]!;
          const r = refBits.get(candidate) ?? 0;
          if (r === 1) {
            refBits.set(candidate, 0);
            scOrder.push(frontSlot);
          } else {
            targetIdx = frontSlot;
            evictedPage = candidate;
            frames[frontSlot] = page;
            scOrder.push(frontSlot);
            refBits.set(page, 1);
            break;
          }
        }
        note = `Clock/Second-Chance evicted Page ${evictedPage} (R=0)`;
      } else {
        // NRU simulation: periodically clear R bits every 4 accesses so R=0 class forms
        if (i > 0 && i % 4 === 0) {
          for (const fr of frames) {
            if (fr !== null) refBits.set(fr, 0);
          }
        }
        // Class 0: R=0 (and simulated M=(page % 2 === 1 ? 1 : 0))
        let bestClass = 99;
        targetIdx = 0;
        for (let f = 0; f < cap; f++) {
          const candidate = frames[f]!;
          const r = refBits.get(candidate) ?? 0;
          const m = candidate % 2 === 1 ? 1 : 0; // deterministic write pattern for demo
          const cls = r * 2 + m;
          if (cls < bestClass) {
            bestClass = cls;
            targetIdx = f;
          }
        }
        evictedPage = frames[targetIdx];
        frames[targetIdx] = page;
        refBits.set(page, 1);
        note = `NRU evicted Page ${evictedPage} from lowest Class ${bestClass}`;
      }
      if (algorithm !== 'lru') lastUsed.set(page, i);
      if (algorithm !== 'sc' && algorithm !== 'nru') refBits.set(page, 1);
    }

    steps.push({
      step: i + 1,
      page,
      hit: false,
      evictedPage,
      frames: [...frames],
      note,
    });
  }

  const total = cleanRefs.length;
  return {
    algorithm,
    frameCount: cap,
    references: cleanRefs,
    steps,
    pageFaults,
    pageHits,
    hitRatioPct: Number(((pageHits / total) * 100).toFixed(1)),
    faultRatioPct: Number(((pageFaults / total) * 100).toFixed(1)),
  };
}

// ---------- DISK SCHEDULING ALGORITHMS ----------

export type DiskSchedulingAlgorithm = 'fcfs' | 'sstf' | 'scan' | 'cscan' | 'look' | 'clook';

export interface DiskSegment {
  from: number;
  to: number;
  distance: number;
}

export interface DiskSchedulingResult {
  algorithm: DiskSchedulingAlgorithm;
  initialHead: number;
  maxCylinder: number;
  direction: 'up' | 'down';
  sequence: number[];
  segments: DiskSegment[];
  totalHeadMovement: number;
  avgSeekDistance: number;
}

export function simulateDiskScheduling(
  requests: number[],
  initialHead: number,
  maxCylinder = 199,
  direction: 'up' | 'down' = 'up',
  algorithm: DiskSchedulingAlgorithm = 'fcfs'
): DiskSchedulingResult {
  const maxC = Math.max(10, Math.floor(maxCylinder));
  const start = Math.max(0, Math.min(maxC, Math.floor(initialHead)));
  const cleanReqs = requests
    .filter((r) => Number.isFinite(r) && r >= 0 && r <= maxC)
    .map((r) => Math.floor(r));

  const sequence: number[] = [start];

  if (algorithm === 'fcfs') {
    sequence.push(...cleanReqs);
  } else if (algorithm === 'sstf') {
    const pending = [...cleanReqs];
    let current = start;
    while (pending.length > 0) {
      let bestIdx = 0;
      let bestDist = Math.abs(pending[0] - current);
      for (let i = 1; i < pending.length; i++) {
        const d = Math.abs(pending[i] - current);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      const next = pending.splice(bestIdx, 1)[0];
      sequence.push(next);
      current = next;
    }
  } else if (algorithm === 'scan') {
    const lower = cleanReqs.filter((r) => r < start).sort((a, b) => b - a);
    const upper = cleanReqs.filter((r) => r >= start).sort((a, b) => a - b);
    if (direction === 'down') {
      sequence.push(...lower);
      if (upper.length > 0 && sequence[sequence.length - 1] !== 0) {
        sequence.push(0);
      }
      sequence.push(...upper);
    } else {
      sequence.push(...upper);
      if (lower.length > 0 && sequence[sequence.length - 1] !== maxC) {
        sequence.push(maxC);
      }
      sequence.push(...lower);
    }
  } else if (algorithm === 'look') {
    const lower = cleanReqs.filter((r) => r < start).sort((a, b) => b - a);
    const upper = cleanReqs.filter((r) => r >= start).sort((a, b) => a - b);
    if (direction === 'down') {
      sequence.push(...lower, ...upper);
    } else {
      sequence.push(...upper, ...lower);
    }
  } else if (algorithm === 'clook') {
    const lower = cleanReqs.filter((r) => r < start).sort((a, b) => a - b);
    const upper = cleanReqs.filter((r) => r >= start).sort((a, b) => a - b);
    if (direction === 'up') {
      sequence.push(...upper, ...lower);
    } else {
      sequence.push(...[...lower].reverse(), ...[...upper].reverse());
    }
  } else {
    // C-SCAN
    const lower = cleanReqs.filter((r) => r < start).sort((a, b) => a - b);
    const upper = cleanReqs.filter((r) => r >= start).sort((a, b) => a - b);
    if (direction === 'up') {
      sequence.push(...upper);
      if (lower.length > 0) {
        if (sequence[sequence.length - 1] !== maxC) sequence.push(maxC);
        sequence.push(0);
        sequence.push(...lower);
      }
    } else {
      const lowerDesc = [...lower].reverse();
      const upperDesc = [...upper].reverse();
      sequence.push(...lowerDesc);
      if (upperDesc.length > 0) {
        if (sequence[sequence.length - 1] !== 0) sequence.push(0);
        sequence.push(maxC);
        sequence.push(...upperDesc);
      }
    }
  }

  const segments: DiskSegment[] = [];
  for (let i = 1; i < sequence.length; i++) {
    segments.push({
      from: sequence[i - 1],
      to: sequence[i],
      distance: Math.abs(sequence[i] - sequence[i - 1]),
    });
  }
  const totalHeadMovement = segments.reduce((sum, s) => sum + s.distance, 0);

  return {
    algorithm,
    initialHead: start,
    maxCylinder: maxC,
    direction,
    sequence,
    segments,
    totalHeadMovement,
    avgSeekDistance:
      cleanReqs.length > 0 ? Number((totalHeadMovement / cleanReqs.length).toFixed(2)) : 0,
  };
}

// ---------- CONTIGUOUS MEMORY ALLOCATION (FIRST / BEST / WORST FIT) ----------

export type MemoryFitStrategy = 'first-fit' | 'best-fit' | 'worst-fit';

export interface MemoryAllocationStep {
  processLabel: string;
  requestedSize: number;
  allocatedPartitionIndex: number | null;
  originalPartitionSize: number | null;
  remainingHoleAfter: number | null;
  allocated: boolean;
}

export interface MemoryAllocationResult {
  strategy: MemoryFitStrategy;
  steps: MemoryAllocationStep[];
  remainingPartitions: number[];
  allocatedCount: number;
  unallocatedCount: number;
  totalUsed: number;
  totalCapacity: number;
}

export function simulateMemoryAllocation(
  partitions: number[],
  requests: number[],
  strategy: MemoryFitStrategy
): MemoryAllocationResult {
  const original = partitions.map((p) => Math.max(0, Math.floor(p)));
  const free = [...original];
  const steps: MemoryAllocationStep[] = [];
  let allocatedCount = 0;
  let totalUsed = 0;

  requests.forEach((req, pIdx) => {
    const size = Math.max(1, Math.floor(req));
    let chosenIdx = -1;

    if (strategy === 'first-fit') {
      chosenIdx = free.findIndex((hole) => hole >= size);
    } else if (strategy === 'best-fit') {
      let bestSize = Number.POSITIVE_INFINITY;
      for (let i = 0; i < free.length; i++) {
        if (free[i] >= size && free[i] < bestSize) {
          bestSize = free[i];
          chosenIdx = i;
        }
      }
    } else {
      let worstSize = -1;
      for (let i = 0; i < free.length; i++) {
        if (free[i] >= size && free[i] > worstSize) {
          worstSize = free[i];
          chosenIdx = i;
        }
      }
    }

    if (chosenIdx !== -1) {
      free[chosenIdx] -= size;
      allocatedCount += 1;
      totalUsed += size;
      steps.push({
        processLabel: `P${pIdx + 1}`,
        requestedSize: size,
        allocatedPartitionIndex: chosenIdx,
        originalPartitionSize: original[chosenIdx],
        remainingHoleAfter: free[chosenIdx],
        allocated: true,
      });
    } else {
      steps.push({
        processLabel: `P${pIdx + 1}`,
        requestedSize: size,
        allocatedPartitionIndex: null,
        originalPartitionSize: null,
        remainingHoleAfter: null,
        allocated: false,
      });
    }
  });

  return {
    strategy,
    steps,
    remainingPartitions: free,
    allocatedCount,
    unallocatedCount: requests.length - allocatedCount,
    totalUsed,
    totalCapacity: original.reduce((s, v) => s + v, 0),
  };
}
