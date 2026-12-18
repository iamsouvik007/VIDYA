import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';
import { Code2, Play, CheckCircle2, Terminal } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type TabKey = 'ts' | 'sql';

interface EditorSnippet {
  filename: string;
  lines: Array<{
    num: number;
    content: React.ReactNode;
  }>;
  typedLine: string;
  outputHeader: string;
  outputDetail: string;
  metric: string;
}

const SNIPPETS: Record<TabKey, EditorSnippet> = {
  ts: {
    filename: 'LRU_Cache.ts',
    lines: [
      {
        num: 1,
        content: (
          <>
            <span className="text-[#7DD3FC]">get</span>(key:{' '}
            <span className="text-[#93C5FD]">K</span>):{' '}
            <span className="text-[#93C5FD]">V</span> |{' '}
            <span className="text-[#C4B5FD]">null</span> {'{'}
          </>
        ),
      },
      {
        num: 2,
        content: (
          <span className="pl-3">
            <span className="text-[#7DD3FC]">const</span> node ={' '}
            <span className="text-[#F8FAFC]">this</span>.map.
            <span className="text-[#7DD3FC]">get</span>(key);
          </span>
        ),
      },
      {
        num: 3,
        content: (
          <span className="pl-3">
            <span className="text-[#7DD3FC]">if</span> (!node){' '}
            <span className="text-[#7DD3FC]">return</span>{' '}
            <span className="text-[#C4B5FD]">null</span>;
          </span>
        ),
      },
      {
        num: 4,
        content: (
          <span className="pl-3">
            <span className="text-[#F8FAFC]">this</span>.
            <span className="text-[#7DD3FC]">promoteToHead</span>(node);
          </span>
        ),
      },
    ],
    typedLine: '  return node.value;',
    outputHeader: '4 / 4 Assertions Passed',
    outputDetail: 'Runtime: 11ms · O(1) Lookup',
    metric: 'Beats 98.4%',
  },
  sql: {
    filename: 'query_plan.sql',
    lines: [
      {
        num: 1,
        content: (
          <>
            <span className="text-[#7DD3FC]">EXPLAIN ANALYZE SELECT</span> u.id,
          </>
        ),
      },
      {
        num: 2,
        content: (
          <span className="pl-3">
            <span className="text-[#93C5FD]">COUNT</span>(s.id){' '}
            <span className="text-[#7DD3FC]">AS</span> solved
          </span>
        ),
      },
      {
        num: 3,
        content: (
          <span className="pl-3">
            <span className="text-[#7DD3FC]">FROM</span> users u{' '}
            <span className="text-[#7DD3FC]">JOIN</span> submissions s
          </span>
        ),
      },
      {
        num: 4,
        content: (
          <span className="pl-3">
            <span className="text-[#7DD3FC]">ON</span> u.id = s.user_id
          </span>
        ),
      },
    ],
    typedLine: '  WHERE s.passed = true GROUP BY u.id;',
    outputHeader: 'Index Only Scan (idx_sub_user)',
    outputDetail: 'Execution: 4.2ms · Cost 18.4',
    metric: '0 Seq Scans',
  },
};

export default function CodeEditorPreview() {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const [activeTab, setActiveTab] = useState<TabKey>('ts');
  const [typedChars, setTypedChars] = useState<number>(0);
  const [runState, setRunState] = useState<'idle' | 'running' | 'passed'>('passed');

  const snippet = SNIPPETS[activeTab];
  const effectiveChars = reducedMotion ? snippet.typedLine.length : typedChars;

  useEffect(() => {
    if (!isInView || reducedMotion) return;

    const interval = window.setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= snippet.typedLine.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 34);

    return () => window.clearInterval(interval);
  }, [isInView, activeTab, reducedMotion, snippet.typedLine.length]);

  const handleRun = () => {
    if (runState === 'running') return;
    setRunState('running');
    window.setTimeout(() => {
      setRunState('passed');
    }, reducedMotion ? 80 : 380);
  };

  return (
    <div ref={ref} className="flex flex-col justify-between h-full gap-5">
      {/* Top Production Card Header with Bold Feature Copy */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#38BDF8]/12 border border-[#7DD3FC]/28 text-[#7DD3FC] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] flex items-center justify-center shrink-0">
            <Code2 size={17} />
          </div>
          <div className="min-w-0">
            <h3 className="text-[18px] sm:text-[20px] font-display font-bold text-[#F8FAFC] tracking-[-0.025em] leading-tight">
              Coding & SQL Practice
            </h3>
            <p className="mt-1 text-[13px] font-bold text-[#CBD8D7] leading-snug">
              In-browser code and SQL sandboxes with live benchmarks.
            </p>
          </div>
        </div>
      </div>

      {/* Recessed Sandbox Instrument Canvas */}
      <div className="rounded-2xl bg-[#070B0C]/90 border border-white/[0.075] shadow-[inset_0_2px_12px_rgba(2,6,23,0.45)] overflow-hidden flex-1 flex flex-col justify-between">
        {/* Minimal Monochrome IDE Top Chrome */}
        <div className="flex items-center justify-between px-3.5 py-2.5 bg-white/[0.025] border-b border-white/[0.06]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-white/18" />
              <span className="w-2 h-2 rounded-full bg-white/18" />
              <span className="w-2 h-2 rounded-full bg-white/18" />
            </div>

            <div className="flex items-center gap-1" role="tablist" aria-label="Editor file tabs">
              {(['ts', 'sql'] as TabKey[]).map((key) => {
                const item = SNIPPETS[key];
                const isSelected = activeTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveTab(key);
                      setTypedChars(0);
                      setRunState('passed');
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#38BDF8]/12 text-[#7DD3FC] border border-[#7DD3FC]/28'
                        : 'text-[#839594] hover:text-[#F8FAFC] border border-transparent'
                    }`}
                  >
                    {item.filename}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-gradient-to-r from-[#0284C7] to-[#38BDF8] hover:brightness-105 text-[11px] font-mono font-bold text-[#051015] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-all cursor-pointer shrink-0"
            aria-label={`Run ${snippet.filename}`}
          >
            <Play size={10} className="fill-current" />
            <span>{runState === 'running' ? 'Running' : 'Run'}</span>
          </button>
        </div>

        {/* Code Body */}
        <div className="p-4 font-mono text-xs leading-[1.7] text-[#94A3B8] space-y-0.5 bg-[#050809] overflow-x-auto flex-1">
          {snippet.lines.map((line) => (
            <div key={line.num} className="flex items-center gap-3 whitespace-nowrap">
              <span className="text-[#4B5B5B] select-none w-3 text-right tabular-nums">{line.num}</span>
              <span className="text-[#F8FAFC]">{line.content}</span>
            </div>
          ))}
          <div className="flex items-center gap-3 whitespace-nowrap">
            <span className="text-[#4B5B5B] select-none w-3 text-right tabular-nums">5</span>
            <span className="text-[#93C5FD]">
              {snippet.typedLine.slice(0, effectiveChars)}
              {!reducedMotion && (
                <span
                  className="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-[#7DD3FC] animate-cursor-blink"
                  aria-hidden="true"
                />
              )}
            </span>
          </div>
          {activeTab === 'ts' && (
            <div className="flex items-center gap-3 whitespace-nowrap">
              <span className="text-[#4B5B5B] select-none w-3 text-right tabular-nums">6</span>
              <span className="text-[#F8FAFC]">{'}'}</span>
            </div>
          )}
        </div>

        {/* Benchmark Terminal Output */}
        <div className="px-4 py-3 bg-white/[0.02] border-t border-white/[0.06] font-mono text-[11px]">
          {runState === 'running' ? (
            <div className="flex items-center gap-2 text-[#7DD3FC]">
              <Terminal size={12} />
              <span>Executing sandbox test cases...</span>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[#6EE7B7] font-semibold">
                <CheckCircle2 size={13} />
                <span>{snippet.outputHeader}</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-white/[0.05] text-[#DCE6E5] font-semibold tabular-nums">
                {snippet.metric}
              </span>
            </div>
          )}
          {runState !== 'running' && (
            <div className="text-[#839594] mt-1 tabular-nums">{snippet.outputDetail}</div>
          )}
        </div>
      </div>
    </div>
  );
}
