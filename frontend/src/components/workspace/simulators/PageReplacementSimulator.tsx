import React, { useMemo, useState } from 'react';
import { Layers, RotateCcw, StepForward } from 'lucide-react';
import {
  simulatePageReplacement,
  type PageReplacementAlgorithm,
} from '../../../content/operating-systems/algorithms';

const PRESETS = [
  {
    label: 'Silberschatz 20-Ref Benchmark',
    frames: 3,
    refs: '7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1',
  },
  {
    label: "Belady's Anomaly (Try 3 vs 4 Frames)",
    frames: 3,
    refs: '1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5',
  },
];

function getDefaultPageAlgorithm(lessonId?: string): PageReplacementAlgorithm {
  if (lessonId === 'os-u05-l09') return 'fifo';
  if (lessonId === 'os-u05-l10') return 'lru';
  return 'lru';
}

export const PageReplacementSimulator: React.FC<{ lessonId?: string }> = ({ lessonId }) => {
  const [algorithm, setAlgorithm] = useState<PageReplacementAlgorithm>(() =>
    getDefaultPageAlgorithm(lessonId)
  );
  const [frameCount, setFrameCount] = useState<number>(3);
  const [refInput, setRefInput] = useState<string>(PRESETS[0].refs);
  const [inspectStepIdx, setInspectStepIdx] = useState<number | null>(null);

  const parsedRefs = useMemo(
    () =>
      refInput
        .split(/[\s,]+/)
        .map((s) => Number(s.trim()))
        .filter((n) => Number.isInteger(n) && n >= 0 && n <= 99)
        .slice(0, 28),
    [refInput]
  );

  const result = useMemo(
    () => simulatePageReplacement(parsedRefs, frameCount, algorithm),
    [parsedRefs, frameCount, algorithm]
  );

  return (
    <div className="my-6 rounded-2xl border border-[#38BDF8]/30 bg-[#0D1618]/90 p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8]">
              Interactive Simulator
            </div>
            <h4 className="font-display text-base font-bold text-[#F5F7F7]">
              Virtual Memory Page Replacement Frame Trace
            </h4>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setFrameCount(preset.frames);
                setRefInput(preset.refs);
              }}
              className="rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1 text-xs text-[#A3B1B0] hover:border-[#38BDF8]/40 hover:text-[#F5F7F7]"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['optimal', 'Optimal'],
              ['fifo', 'FIFO'],
              ['sc', 'Second Chance'],
              ['nru', 'NRU'],
              ['lru', 'LRU'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setAlgorithm(id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                algorithm === id
                  ? 'bg-[#38BDF8] text-[#080D0E]'
                  : 'border border-white/10 bg-[#142021] text-[#A3B1B0] hover:text-[#F5F7F7]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#142021] px-3 py-1.5 text-xs text-[#A3B1B0]">
          <span>Frames:</span>
          <input
            type="number"
            min={1}
            max={7}
            value={frameCount}
            onChange={(e) => setFrameCount(Math.max(1, Math.min(7, Number(e.target.value) || 3)))}
            className="w-12 rounded bg-[#080D0E] px-1.5 py-0.5 text-center font-mono text-[#38BDF8] ring-1 ring-white/10"
          />
        </label>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs text-[#748483]">Reference String:</span>
        <input
          type="text"
          value={refInput}
          onChange={(e) => setRefInput(e.target.value)}
          className="flex-1 rounded-xl border border-white/10 bg-[#080D0E] px-3 py-1.5 font-mono text-xs text-[#F5F7F7] outline-none focus:border-[#38BDF8]"
        />
        <button
          type="button"
          onClick={() => setRefInput(PRESETS[0].refs)}
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1.5 text-xs text-[#A3B1B0] hover:text-[#F5F7F7]"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      {/* Step Matrix */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-[#080D0E] p-3">
        <table className="border-collapse font-mono text-xs">
          <thead>
            <tr>
              <th className="px-2 py-1 text-left text-[#748483]">Ref</th>
              {result.steps.map((st) => (
                <th key={st.step} className="min-w-[34px] px-1.5 py-1 text-center text-[#F5F7F7]">
                  {st.page}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: result.frameCount }).map((_, fIdx) => (
              <tr key={fIdx} className="border-t border-white/5">
                <td className="px-2 py-1 text-[#748483]">F{fIdx}</td>
                {result.steps.map((st) => (
                  <td
                    key={st.step}
                    className={`px-1.5 py-1 text-center ${
                      !st.hit && st.frames[fIdx] === st.page
                        ? 'font-bold text-[#38BDF8]'
                        : 'text-[#A3B1B0]'
                    }`}
                  >
                    {st.frames[fIdx] === null ? '-' : st.frames[fIdx]}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-white/10">
              <td className="px-2 py-1.5 text-[#748483]">Status</td>
              {result.steps.map((st) => (
                <td
                  key={st.step}
                  title={st.note}
                  className={`px-1.5 py-1.5 text-center font-bold ${
                    st.hit ? 'text-[#34D399]' : 'text-[#FB7185]'
                  }`}
                >
                  {st.hit ? 'H' : 'F'}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Totals + Step Inspection */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0A1112] px-3.5 py-2.5 text-xs">
        <div className="text-[#CBD8D7]">
          <strong className="font-mono text-[10.5px] uppercase tracking-wider text-[#38BDF8]">
            Decision Note:{' '}
          </strong>
          {result.steps.length > 0
            ? (result.steps[
                inspectStepIdx !== null && inspectStepIdx < result.steps.length
                  ? inspectStepIdx
                  : result.steps.length - 1
              ]?.note ?? 'Enter page references above.')
            : 'Enter valid page references.'}
        </div>
        {result.steps.length > 0 && (
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                setInspectStepIdx((cur) =>
                  cur === null || cur + 1 >= result.steps.length ? 0 : cur + 1
                )
              }
              className="inline-flex items-center gap-1 rounded-lg border border-[#38BDF8]/35 bg-[#142021] px-2.5 py-1 text-[11px] text-[#7DD3FC] hover:bg-[#192728] cursor-pointer"
            >
              <StepForward className="h-3 w-3" />
              <span>
                Step {inspectStepIdx === null ? result.steps.length : inspectStepIdx + 1}/
                {result.steps.length}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Totals */}
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-white/10 bg-[#142021]/80 p-3">
          <div className="text-[11px] text-[#748483]">Page Faults (F)</div>
          <div className="mt-0.5 font-mono text-lg font-bold text-[#FB7185]">
            {result.pageFaults}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#142021]/80 p-3">
          <div className="text-[11px] text-[#748483]">Page Hits (H)</div>
          <div className="mt-0.5 font-mono text-lg font-bold text-[#34D399]">
            {result.pageHits}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#142021]/80 p-3">
          <div className="text-[11px] text-[#748483]">Hit Ratio</div>
          <div className="mt-0.5 font-mono text-lg font-bold text-[#20C9B7]">
            {result.hitRatioPct}%
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#142021]/80 p-3">
          <div className="text-[11px] text-[#748483]">Fault Ratio</div>
          <div className="mt-0.5 font-mono text-lg font-bold text-[#F4A261]">
            {result.faultRatioPct}%
          </div>
        </div>
      </div>
    </div>
  );
};
