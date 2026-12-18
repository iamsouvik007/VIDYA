import React, { useMemo, useState } from 'react';
import { ShieldCheck, ShieldAlert, RotateCcw } from 'lucide-react';
import {
  runBankersAlgorithm,
  type BankerProcessInput,
} from '../../../content/operating-systems/algorithms';

const INITIAL_PROCESSES: BankerProcessInput[] = [
  { id: 'P0', allocation: [0, 1, 0], max: [7, 5, 3] },
  { id: 'P1', allocation: [2, 0, 0], max: [3, 2, 2] },
  { id: 'P2', allocation: [3, 0, 2], max: [9, 0, 2] },
  { id: 'P3', allocation: [2, 1, 1], max: [2, 2, 2] },
  { id: 'P4', allocation: [0, 0, 2], max: [4, 3, 3] },
];

const INITIAL_AVAILABLE = [3, 3, 2];

export const BankersSimulator: React.FC = () => {
  const [processes, setProcesses] = useState<BankerProcessInput[]>(INITIAL_PROCESSES);
  const [available, setAvailable] = useState<number[]>(INITIAL_AVAILABLE);
  const [reqProcIdx, setReqProcIdx] = useState<number>(1);
  const [reqVector, setReqVector] = useState<number[]>([1, 0, 2]);
  const [testRequest, setTestRequest] = useState<boolean>(true);

  const result = useMemo(
    () =>
      runBankersAlgorithm(
        processes,
        available,
        testRequest ? { processIndex: reqProcIdx, vector: reqVector } : undefined
      ),
    [processes, available, testRequest, reqProcIdx, reqVector]
  );

  const updateMatrix = (
    pIdx: number,
    matrix: 'allocation' | 'max',
    resIdx: number,
    raw: string
  ) => {
    const val = Math.max(0, Math.min(20, Number(raw) || 0));
    setProcesses((prev) =>
      prev.map((p, i) =>
        i === pIdx
          ? {
              ...p,
              [matrix]: p[matrix].map((v, r) => (r === resIdx ? val : v)),
            }
          : p
      )
    );
  };

  const resetBenchmark = () => {
    setProcesses(INITIAL_PROCESSES.map((p) => ({ ...p, allocation: [...p.allocation], max: [...p.max] })));
    setAvailable([...INITIAL_AVAILABLE]);
    setReqProcIdx(1);
    setReqVector([1, 0, 2]);
    setTestRequest(true);
  };

  return (
    <div className="my-5 rounded-xl border border-[#1C2633] bg-[#060A0E] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1C2633] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#A78BFA]/15 text-[#A78BFA]">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A78BFA]">
              Interactive Simulator
            </div>
            <h4 className="font-display text-base font-bold text-[#EEF2F6]">
              Dijkstra&apos;s Banker&apos;s Safety & Resource-Request Verifier
            </h4>
          </div>
        </div>
        <button
          type="button"
          onClick={resetBenchmark}
          className="inline-flex items-center gap-1 rounded-lg border border-[#1C2633] bg-[#101722] px-2.5 py-1 text-xs text-[#95A2B0] hover:text-[#EEF2F6]"
        >
          <RotateCcw className="h-3 w-3" /> Load Silberschatz Benchmark
        </button>
      </div>

      {/* Available Vector & Request Simulator */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#1C2633] bg-[#101722]/60 p-3.5">
          <div className="text-xs font-semibold text-[#EEF2F6]">Available Vector [A, B, C]</div>
          <div className="mt-2 flex gap-2">
            {['A', 'B', 'C'].map((label, rIdx) => (
              <label key={label} className="flex flex-col text-[11px] text-[#748483]">
                <span>{label}</span>
                <input
                  type="number"
                  min={0}
                  max={25}
                  value={available[rIdx]}
                  onChange={(e) => {
                    const val = Math.max(0, Math.min(25, Number(e.target.value) || 0));
                    setAvailable((prev) => prev.map((v, i) => (i === rIdx ? val : v)));
                  }}
                  className="mt-1 w-14 rounded bg-[#060A0E] px-2 py-1 font-mono text-xs text-[#6FB2AE] ring-1 ring-[#1C2633] outline-none focus:ring-[#2D7D7B]"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#1C2633] bg-[#101722]/60 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#EEF2F6]">Simulate Incoming Request</span>
            <label className="flex items-center gap-1.5 text-xs text-[#95A2B0]">
              <input
                type="checkbox"
                checked={testRequest}
                onChange={(e) => setTestRequest(e.target.checked)}
                className="accent-[#2D7D7B]"
              />
              Enable Request Check
            </label>
          </div>
          {testRequest && (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <select
                value={reqProcIdx}
                onChange={(e) => setReqProcIdx(Number(e.target.value))}
                className="rounded bg-[#060A0E] px-2 py-1 font-mono text-xs text-[#EEF2F6] ring-1 ring-[#1C2633]"
              >
                {processes.map((p, idx) => (
                  <option key={p.id} value={idx}>
                    {p.id}
                  </option>
                ))}
              </select>
              <span className="text-xs text-[#748483]">requests</span>
              {[0, 1, 2].map((rIdx) => (
                <input
                  key={rIdx}
                  type="number"
                  min={0}
                  max={20}
                  value={reqVector[rIdx]}
                  onChange={(e) => {
                    const val = Math.max(0, Math.min(20, Number(e.target.value) || 0));
                    setReqVector((prev) => prev.map((v, i) => (i === rIdx ? val : v)));
                  }}
                  className="w-12 rounded bg-[#060A0E] px-2 py-1 font-mono text-xs text-[#CCA068] ring-1 ring-[#1C2633]"
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Allocation, Max, Need Matrix */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[500px] text-left text-xs">
          <thead>
            <tr className="border-b border-[#1C2633] text-[#748483]">
              <th className="py-2 pr-3">Process</th>
              <th className="py-2 pr-3">Allocation (A B C)</th>
              <th className="py-2 pr-3">Max (A B C)</th>
              <th className="py-2">Calculated Need = Max - Alloc</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 font-mono">
            {processes.map((proc, pIdx) => (
              <tr key={proc.id}>
                <td className="py-2 pr-3 font-bold text-[#6FB2AE]">{proc.id}</td>
                <td className="py-2 pr-3">
                  <div className="flex gap-1.5">
                    {proc.allocation.map((val, rIdx) => (
                      <input
                        key={rIdx}
                        type="number"
                        min={0}
                        max={20}
                        value={val}
                        onChange={(e) => updateMatrix(pIdx, 'allocation', rIdx, e.target.value)}
                        className="w-11 rounded bg-[#101722] px-1.5 py-1 text-center text-[#EEF2F6] ring-1 ring-[#1C2633]"
                      />
                    ))}
                  </div>
                </td>
                <td className="py-2 pr-3">
                  <div className="flex gap-1.5">
                    {proc.max.map((val, rIdx) => (
                      <input
                        key={rIdx}
                        type="number"
                        min={0}
                        max={20}
                        value={val}
                        onChange={(e) => updateMatrix(pIdx, 'max', rIdx, e.target.value)}
                        className="w-11 rounded bg-[#101722] px-1.5 py-1 text-center text-[#EEF2F6] ring-1 ring-[#1C2633]"
                      />
                    ))}
                  </div>
                </td>
                <td className="py-2 text-[#A78BFA]">
                  [{result.needMatrix[pIdx].join(', ')}]
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Output Verdict + Work Trace */}
      <div
        className={`mt-4 rounded-xl border p-4 ${
          result.isSafe
            ? 'border-[#72A386]/35 bg-[#72A386]/10'
            : 'border-[#C07A8E]/35 bg-[#C07A8E]/10'
        }`}
      >
        <div className="flex items-center gap-2 text-sm font-bold text-[#EEF2F6]">
          {result.isSafe ? (
            <ShieldCheck className="h-4 w-4 text-[#72A386]" />
          ) : (
            <ShieldAlert className="h-4 w-4 text-[#C07A8E]" />
          )}
          <span>
            {result.isSafe
              ? `SAFE STATE — Sequence: <${result.safeSequence.join(', ')}>`
              : `UNSAFE STATE — Blocked: ${result.blockedProcesses.join(', ')}`}
          </span>
        </div>

        {result.requestEvaluation && (
          <div
            className={`mt-2 rounded-lg border px-3 py-2 text-xs font-medium ${
              result.requestEvaluation.granted
                ? 'border-[#2D7D7B]/30 bg-[#060A0E]/70 text-[#6FB2AE]'
                : 'border-[#C07A8E]/30 bg-[#060A0E]/70 text-[#D89FB0]'
            }`}
          >
            {result.requestEvaluation.reason}
          </div>
        )}

        {result.steps.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {result.steps.map((st, idx) => (
              <div
                key={`${st.processId}-${idx}`}
                className="rounded-lg border border-[#1C2633] bg-[#060A0E]/80 px-2.5 py-1.5 font-mono text-[11px] text-[#95A2B0]"
              >
                <span className="font-bold text-[#72A386]">{st.processId}</span>{' '}
                <span>Need[{st.need.join(',')}]</span> &le;{' '}
                <span>Work[{st.workBefore.join(',')}]</span> &rarr;{' '}
                <span className="text-[#6FB2AE]">[{st.workAfter.join(',')}]</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
