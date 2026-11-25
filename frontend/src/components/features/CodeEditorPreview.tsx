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
            <span className="text-[#38BDF8]">get</span>(key:{' '}
            <span className="text-[#80E8DA]">K</span>):{' '}
            <span className="text-[#80E8DA]">V</span> |{' '}
            <span className="text-[#A78BFA]">null</span> {'{'}
          </>
        ),
      },
      {
        num: 2,
        content: (
          <span className="pl-3">
            <span className="text-[#38BDF8]">const</span> node ={' '}
            <span className="text-[#F5F7F7]">this</span>.map.
            <span className="text-[#38BDF8]">get</span>(key);
          </span>
        ),
      },
      {
        num: 3,
        content: (
          <span className="pl-3">
            <span className="text-[#38BDF8]">if</span> (!node){' '}
            <span className="text-[#38BDF8]">return</span>{' '}
            <span className="text-[#A78BFA]">null</span>;
          </span>
        ),
      },
      {
        num: 4,
        content: (
          <span className="pl-3">
            <span className="text-[#F5F7F7]">this</span>.
            <span className="text-[#38BDF8]">promoteToHead</span>(node);
          </span>
        ),
      },
    ],
    typedLine: '  return node.value;',
    outputHeader: '✓ 4 / 4 Assertions Passed',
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
            <span className="text-[#38BDF8]">EXPLAIN ANALYZE SELECT</span> u.id,
          </>
        ),
      },
      {
        num: 2,
        content: (
          <span className="pl-3">
            <span className="text-[#80E8DA]">COUNT</span>(s.id){' '}
            <span className="text-[#38BDF8]">AS</span> solved
          </span>
        ),
      },
      {
        num: 3,
        content: (
          <span className="pl-3">
            <span className="text-[#38BDF8]">FROM</span> users u{' '}
            <span className="text-[#38BDF8]">JOIN</span> submissions s
          </span>
        ),
      },
      {
        num: 4,
        content: (
          <span className="pl-3">
            <span className="text-[#38BDF8]">ON</span> u.id = s.user_id
          </span>
        ),
      },
    ],
    typedLine: '  WHERE s.passed = true GROUP BY u.id;',
    outputHeader: '✓ Index Only Scan (idx_sub_user)',
    outputDetail: 'Execution: 4.2ms · Cost 18.4',
    metric: '0 Seq Scans',
  },
};

export default function CodeEditorPreview() {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const [activeTab, setActiveTab] = useState<TabKey>('ts');
  const [typedChars, setTypedChars] = useState<number>(reducedMotion ? 999 : 0);
  const [runState, setRunState] = useState<'idle' | 'running' | 'passed'>('passed');

  const snippet = SNIPPETS[activeTab];

  useEffect(() => {
    if (!isInView) return;
    if (reducedMotion) {
      setTypedChars(snippet.typedLine.length);
      return;
    }

    setTypedChars(0);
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
    <div ref={ref} className="flex flex-col justify-between h-full gap-6">
      <div className="rounded-2xl bg-[#080D0E]/95 border border-[rgba(150,190,185,0.14)] overflow-hidden">
        {/* IDE Top Chrome */}
        <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#0D1415] border-b border-[rgba(150,190,185,0.11)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-[#FB7185]/70" />
              <span className="w-2 h-2 rounded-full bg-[#F4A261]/70" />
              <span className="w-2 h-2 rounded-full bg-[#34D399]/70" />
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
                      setRunState('passed');
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#142021] text-[#38BDF8] border border-[rgba(56,189,248,0.28)]'
                        : 'text-[#748483] hover:text-[#F5F7F7] border border-transparent'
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
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-gradient-to-r from-[#0D9488] to-[#20C9B7] hover:brightness-105 text-[11px] font-mono font-semibold text-[#080D0E] transition-all cursor-pointer shrink-0"
            aria-label={`Run ${snippet.filename}`}
          >
            <Play size={10} className="fill-current" />
            <span>{runState === 'running' ? 'Running' : 'Run'}</span>
          </button>
        </div>

        {/* Code Body */}
        <div className="p-4 font-mono text-xs leading-[1.65] text-[#A3B1B0] space-y-0.5 bg-[#080D0E] overflow-x-auto">
          {snippet.lines.map((line) => (
            <div key={line.num} className="flex items-center gap-3 whitespace-nowrap">
              <span className="text-[#515F5E] select-none w-3 text-right">{line.num}</span>
              <span className="text-[#F5F7F7]">{line.content}</span>
            </div>
          ))}
          <div className="flex items-center gap-3 whitespace-nowrap">
            <span className="text-[#515F5E] select-none w-3 text-right">5</span>
            <span className="text-[#36E0CC]">
              {snippet.typedLine.slice(0, typedChars)}
              {!reducedMotion && (
                <span
                  className="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-[#38BDF8] animate-cursor-blink"
                  aria-hidden="true"
                />
              )}
            </span>
          </div>
          {activeTab === 'ts' && (
            <div className="flex items-center gap-3 whitespace-nowrap">
              <span className="text-[#515F5E] select-none w-3 text-right">6</span>
              <span className="text-[#F5F7F7]">{'}'}</span>
            </div>
          )}
        </div>

        {/* Terminal Output */}
        <div className="px-4 py-3 bg-[#0D1415] border-t border-[rgba(150,190,185,0.11)] font-mono text-[11px]">
          {runState === 'running' ? (
            <div className="flex items-center gap-2 text-[#38BDF8]">
              <Terminal size={12} />
              <span>Executing sandbox test cases...</span>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[#34D399] font-semibold">
                <CheckCircle2 size={13} />
                <span>{snippet.outputHeader}</span>
              </div>
              <span className="text-[#A3B1B0]">{snippet.metric}</span>
            </div>
          )}
          {runState !== 'running' && (
            <div className="text-[#748483] mt-0.5">{snippet.outputDetail}</div>
          )}
        </div>
      </div>

      {/* Card Identity */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#142021] border border-[rgba(56,189,248,0.28)] text-[#38BDF8] flex items-center justify-center">
            <Code2 size={15} />
          </div>
          <h3 className="text-[18px] sm:text-[19px] font-display font-bold text-[#F5F7F7]">
            Coding & SQL Practice
          </h3>
        </div>
        <p className="text-[13px] text-[#A3B1B0] leading-relaxed">
          Interactive code and SQL sandboxes with AST checks, query plans, and execution telemetry.
        </p>
      </div>
    </div>
  );
}
