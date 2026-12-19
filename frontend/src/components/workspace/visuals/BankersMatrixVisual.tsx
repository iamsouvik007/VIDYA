import React from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';

export interface BankersProcessRow {
  pid: string;
  alloc: string;
  maxOrReq: string;
  need?: string;
  status?: 'safe' | 'deadlocked' | 'running';
}

export interface BankersTraceStep {
  pid: string;
  workBefore: string;
  needOrReq: string;
  workAfter: string;
}

export const BankersMatrixVisual: React.FC<{
  mode: 'safety' | 'detection';
  resourceLabel: string;
  secondColLabel: string;
  initialAvail: string;
  rows: BankersProcessRow[];
  steps: BankersTraceStep[];
  sequenceLabel: string;
  outcome: 'safe' | 'deadlock';
}> = ({
  mode,
  resourceLabel,
  secondColLabel,
  initialAvail,
  rows,
  steps,
  sequenceLabel,
  outcome,
}) => {
  const accent = outcome === 'safe' ? '#34D399' : '#F87171';

  return (
    <div className="grid gap-3.5 lg:grid-cols-[1.08fr_1fr]">
      {/* Matrix Table */}
      <div className="overflow-x-auto rounded-lg border border-[#1E293B] bg-[#0B1120]">
        <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#0F172A] px-3 py-1.5 font-mono text-[10px]">
          <span className="uppercase tracking-wider text-[#94A3B8]">
            {mode === 'safety' ? "State Matrices" : "Snapshot Matrices"} ({resourceLabel})
          </span>
          <span className="rounded border border-[#60A5FA]/35 bg-[#60A5FA]/12 px-2 py-0.5 text-[#93C5FD]">
            Avail = {initialAvail}
          </span>
        </div>
        <table className="w-full border-collapse text-center font-mono text-[11px]">
          <thead>
            <tr className="border-b border-[#1E293B] text-[#94A3B8]">
              <th className="px-2.5 py-1.5 text-left font-medium">Proc</th>
              <th className="px-2 py-1.5 font-medium">Alloc</th>
              <th className="px-2 py-1.5 font-medium">{secondColLabel}</th>
              {mode === 'safety' && (
                <th className="px-2 py-1.5 font-medium text-[#C4B5FD]">Need</th>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr
                key={r.pid}
                className={`border-t border-[#1E293B]/60 ${
                  r.status === 'deadlocked' ? 'bg-[#F87171]/10' : ''
                }`}
              >
                <td className="px-2.5 py-1.5 text-left font-semibold text-[#F1F5F9]">
                  {r.pid}
                </td>
                <td className="px-2 py-1.5 text-[#93C5FD]">{r.alloc}</td>
                <td className="px-2 py-1.5 text-[#CBD5E1]">{r.maxOrReq}</td>
                {mode === 'safety' && (
                  <td className="px-2 py-1.5 font-semibold text-[#C4B5FD]">{r.need}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Step-by-Step Work Trace */}
      <div className="flex flex-col justify-between gap-2.5 rounded-lg border border-[#1E293B] bg-[#0B1120] p-3">
        <div className="space-y-2">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
            {mode === 'safety' ? 'Safety Algorithm Execution' : 'Detection Work Vector Trace'}
          </div>
          {steps.map((s, idx) => (
            <div
              key={idx}
              className="flex flex-wrap items-center gap-1.5 rounded-md border border-[#1E293B] bg-[#0F172A] px-2.5 py-1.5 font-mono text-[10.5px]"
            >
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#3B82F6]/20 text-[9.5px] font-bold text-[#93C5FD]">
                {idx + 1}
              </span>
              <span className="font-bold text-[#F1F5F9]">{s.pid}</span>
              <span className="text-[#94A3B8]">({s.needOrReq} &le; {s.workBefore})</span>
              <ArrowRight className="h-3 w-3 text-[#64748B]" />
              <span className="text-[#6EE7B7]">Work={s.workAfter}</span>
            </div>
          ))}
        </div>

        <div
          className="flex items-center gap-2 rounded-md border px-2.5 py-2 font-mono text-[10.5px] font-semibold"
          style={{
            borderColor: `${accent}45`,
            backgroundColor: `${accent}14`,
            color: outcome === 'safe' ? '#6EE7B7' : '#FCA5A5',
          }}
        >
          {outcome === 'safe' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#34D399]" />
          ) : (
            <XCircle className="h-4 w-4 shrink-0 text-[#F87171]" />
          )}
          <span>{sequenceLabel}</span>
        </div>
      </div>
    </div>
  );
};
