import React, { useMemo, useState } from 'react';
import { HardDrive, RotateCcw } from 'lucide-react';
import {
  simulateDiskScheduling,
  type DiskSchedulingAlgorithm,
} from '../../../content/operating-systems/algorithms';

const DEFAULT_REQUESTS = '98, 183, 37, 122, 14, 124, 65, 67';

function getDefaultDiskAlgorithm(lessonId?: string): DiskSchedulingAlgorithm {
  if (lessonId === 'os-u06-l06') return 'sstf';
  if (lessonId === 'os-u06-l07') return 'scan';
  return 'sstf';
}

export const DiskSchedulingSimulator: React.FC<{ lessonId?: string }> = ({ lessonId }) => {
  const [algorithm, setAlgorithm] = useState<DiskSchedulingAlgorithm>(() =>
    getDefaultDiskAlgorithm(lessonId)
  );
  const [initialHead, setInitialHead] = useState<number>(53);
  const [maxCylinder, setMaxCylinder] = useState<number>(199);
  const [direction, setDirection] = useState<'up' | 'down'>('down');
  const [reqInput, setReqInput] = useState<string>(DEFAULT_REQUESTS);

  const parsedRequests = useMemo(
    () =>
      reqInput
        .split(/[\s,]+/)
        .map((s) => Number(s.trim()))
        .filter((n) => Number.isInteger(n) && n >= 0 && n <= maxCylinder)
        .slice(0, 20),
    [reqInput, maxCylinder]
  );

  const result = useMemo(
    () => simulateDiskScheduling(parsedRequests, initialHead, maxCylinder, direction, algorithm),
    [parsedRequests, initialHead, maxCylinder, direction, algorithm]
  );

  const svgWidth = 640;
  const stepHeight = 26;
  const svgHeight = Math.max(120, result.sequence.length * stepHeight + 36);
  const xForTrack = (track: number) => 28 + (track / Math.max(1, result.maxCylinder)) * (svgWidth - 56);

  return (
    <div className="my-6 rounded-2xl border border-[#F4A261]/30 bg-[#0D1618]/90 p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4A261]/15 text-[#F4A261]">
            <HardDrive className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F4A261]">
              Interactive Simulator
            </div>
            <h4 className="font-display text-base font-bold text-[#F5F7F7]">
              Disk Arm Seek Trajectory & Cylinder Counter
            </h4>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setInitialHead(53);
            setMaxCylinder(199);
            setReqInput(DEFAULT_REQUESTS);
            setDirection('down');
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1 text-xs text-[#A3B1B0] hover:text-[#F5F7F7]"
        >
          <RotateCcw className="h-3 w-3" /> Load Benchmark (Head 53)
        </button>
      </div>

      {/* Algorithm + Parameters */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['fcfs', 'FCFS'],
              ['sstf', 'SSTF'],
              ['scan', 'SCAN (Elevator)'],
              ['cscan', 'C-SCAN'],
              ['look', 'LOOK'],
              ['clook', 'C-LOOK'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setAlgorithm(id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                algorithm === id
                  ? 'bg-[#F4A261] text-[#080D0E]'
                  : 'border border-white/10 bg-[#142021] text-[#A3B1B0] hover:text-[#F5F7F7]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#A3B1B0]">
          <label className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#142021] px-2.5 py-1">
            <span>Head:</span>
            <input
              type="number"
              min={0}
              max={maxCylinder}
              value={initialHead}
              onChange={(e) =>
                setInitialHead(Math.max(0, Math.min(maxCylinder, Number(e.target.value) || 0)))
              }
              className="w-14 rounded bg-[#080D0E] px-1.5 py-0.5 text-center font-mono text-[#36E0CC]"
            />
          </label>
          <label className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#142021] px-2.5 py-1">
            <span>Max Track:</span>
            <input
              type="number"
              min={50}
              max={999}
              value={maxCylinder}
              onChange={(e) => setMaxCylinder(Math.max(50, Math.min(999, Number(e.target.value) || 199)))}
              className="w-14 rounded bg-[#080D0E] px-1.5 py-0.5 text-center font-mono text-[#F5F7F7]"
            />
          </label>
          {(algorithm === 'scan' || algorithm === 'cscan' || algorithm === 'look' || algorithm === 'clook') && (
            <select
              value={direction}
              onChange={(e) => setDirection(e.target.value as 'up' | 'down')}
              className="rounded-xl border border-white/10 bg-[#142021] px-2.5 py-1 text-xs text-[#F4A261]"
            >
              <option value="down">Direction: Toward 0</option>
              <option value="up">Direction: Toward {maxCylinder}</option>
            </select>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span className="text-xs text-[#748483]">Request Queue:</span>
        <input
          type="text"
          value={reqInput}
          onChange={(e) => setReqInput(e.target.value)}
          className="flex-1 rounded-xl border border-white/10 bg-[#080D0E] px-3 py-1.5 font-mono text-xs text-[#F5F7F7] outline-none focus:border-[#F4A261]"
        />
      </div>

      {/* SVG Head Trajectory Diagram */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-[#080D0E] p-3">
        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full min-w-[520px]">
          <line x1={28} y1={24} x2={svgWidth - 28} y2={24} stroke="#334155" strokeWidth={2} />
          {[0, Math.round(result.maxCylinder / 2), result.maxCylinder].map((tick) => (
            <text
              key={tick}
              x={xForTrack(tick)}
              y={14}
              textAnchor="middle"
              fill="#748483"
              fontSize={10}
              fontFamily="monospace"
            >
              {tick}
            </text>
          ))}
          {result.sequence.map((track, idx) => {
            const x = xForTrack(track);
            const y = 34 + idx * stepHeight;
            const prevTrack = idx > 0 ? result.sequence[idx - 1] : null;
            return (
              <g key={`${track}-${idx}`}>
                {prevTrack !== null && (
                  <line
                    x1={xForTrack(prevTrack)}
                    y1={34 + (idx - 1) * stepHeight}
                    x2={x}
                    y2={y}
                    stroke="#20C9B7"
                    strokeWidth={2}
                    strokeDasharray={
                      algorithm === 'cscan' && Math.abs(track - prevTrack) === result.maxCylinder
                        ? '4 4'
                        : undefined
                    }
                  />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={4.5}
                  fill={idx === 0 ? '#F4A261' : '#36E0CC'}
                  stroke="#080D0E"
                  strokeWidth={1.5}
                />
                <text
                  x={x + (x > svgWidth - 70 ? -24 : 8)}
                  y={y + 4}
                  fill="#F5F7F7"
                  fontSize={10}
                  fontFamily="monospace"
                >
                  {track}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Metrics */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#142021]/80 p-3">
          <div className="text-[11px] text-[#748483]">Total Head Movement</div>
          <div className="mt-0.5 font-mono text-lg font-bold text-[#F4A261]">
            {result.totalHeadMovement} cylinders
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#142021]/80 p-3">
          <div className="text-[11px] text-[#748483]">Avg Seek per Request</div>
          <div className="mt-0.5 font-mono text-lg font-bold text-[#20C9B7]">
            {result.avgSeekDistance} cylinders
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#142021]/80 p-3">
          <div className="text-[11px] text-[#748483]">Service Sequence</div>
          <div className="mt-1 truncate font-mono text-xs text-[#A3B1B0]" title={result.sequence.join(' -> ')}>
            {result.sequence.join(' -> ')}
          </div>
        </div>
      </div>
    </div>
  );
};
