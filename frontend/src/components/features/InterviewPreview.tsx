import React, { useState } from 'react';
import { Mic, Volume2, Pause, Play, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface InterviewScenario {
  id: string;
  label: string;
  prompt: string;
  step: string;
  speaker: string;
  score: string;
  readiness: string;
  metrics: Array<{ label: string; value: number }>;
}

const SCENARIOS: InterviewScenario[] = [
  {
    id: 'sys-design',
    label: 'System Design',
    prompt: 'Design a distributed token-bucket rate limiter handling 50k req/sec.',
    step: 'Q 03 / 05',
    speaker: 'AI Architect · Probing Redis Lua atomicity',
    score: '94 / 100',
    readiness: 'Strong Hire Signal',
    metrics: [
      { label: 'Architecture', value: 96 },
      { label: 'Trade-offs', value: 92 },
      { label: 'Clarity', value: 94 },
    ],
  },
  {
    id: 'dsa-live',
    label: 'DSA Live',
    prompt: 'Analyze time-space trade-offs in lock-free ring buffer queues.',
    step: 'Q 02 / 04',
    speaker: 'Candidate · Explaining CAS memory barriers',
    score: '91 / 100',
    readiness: 'Loop Ready',
    metrics: [
      { label: 'Complexity', value: 94 },
      { label: 'Edge Cases', value: 89 },
      { label: 'Clarity', value: 90 },
    ],
  },
  {
    id: 'sql-tuning',
    label: 'SQL Tuning',
    prompt: 'Diagnose why a composite B-Tree index missed a range predicate.',
    step: 'Q 04 / 04',
    speaker: 'AI Interviewer · Evaluating cardinality estimate',
    score: '93 / 100',
    readiness: 'Strong Hire Signal',
    metrics: [
      { label: 'Query Plan', value: 95 },
      { label: 'Indexing', value: 92 },
      { label: 'Clarity', value: 91 },
    ],
  },
];

const WAVEFORM_BARS = [
  14, 26, 20, 34, 28, 16, 36, 40, 24, 18, 32, 14, 28, 20, 30, 16, 24, 34, 20, 14,
];

export default function InterviewPreview() {
  const reducedMotion = useReducedMotion();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const scenario = SCENARIOS[scenarioIdx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
      {/* Left Narrative & Controls (4 cols) */}
      <div className="lg:col-span-4 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#142021] border border-[rgba(52,211,153,0.3)] text-[#34D399] flex items-center justify-center">
            <Mic size={16} />
          </div>
          <h3 className="text-[18px] sm:text-[20px] font-display font-bold text-[#F5F7F7]">
            Interview & Career Preparation
          </h3>
        </div>

        <p className="text-[13px] sm:text-sm text-[#A3B1B0] leading-relaxed">
          Voice-enabled mock technical interviews with live follow-up probing, rubric grading, and readiness benchmarks.
        </p>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Interview mock scenarios">
          {SCENARIOS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === scenarioIdx}
              onClick={() => setScenarioIdx(idx)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-mono border transition-colors cursor-pointer ${
                idx === scenarioIdx
                  ? 'bg-[#142021] text-[#36E0CC] border-[rgba(32,201,183,0.36)]'
                  : 'bg-[#080D0E] text-[#748483] border-[rgba(150,190,185,0.11)] hover:text-[#F5F7F7]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="pt-2 flex items-center justify-between text-xs font-mono border-t border-[rgba(150,190,185,0.11)]">
          <span className="text-[#748483]">Interview Studio</span>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1 text-[#20C9B7] hover:text-[#36E0CC] transition-colors"
          >
            <span>Open Track</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>

      {/* Right Dominant Product Preview (8 cols) */}
      <div className="lg:col-span-8 rounded-2xl bg-[#080D0E]/95 border border-[rgba(150,190,185,0.14)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(150,190,185,0.11)]">
          <div className="flex items-center gap-2.5 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#142021] text-[#20C9B7] border border-[rgba(32,201,183,0.3)]">
              <Volume2 size={12} />
              <span>{isPlaying ? 'LIVE SESSION' : 'PAUSED'}</span>
            </span>
            <span className="text-[#A3B1B0] truncate">{scenario.speaker}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#748483]">{scenario.step}</span>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="p-1.5 rounded-lg bg-[#142021] border border-[rgba(32,201,183,0.24)] text-[#20C9B7] hover:text-[#36E0CC] transition-colors cursor-pointer"
              aria-label={isPlaying ? 'Pause waveform simulation' : 'Resume waveform simulation'}
            >
              {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            </button>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#0D1415] border border-[rgba(150,190,185,0.11)] text-[13px] sm:text-sm font-medium text-[#F5F7F7]">
          <span className="font-mono text-[#20C9B7] mr-2">Prompt:</span>
          {scenario.prompt}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          <div className="sm:col-span-6 p-4 rounded-xl bg-[#0D1415] border border-[rgba(150,190,185,0.11)] flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 h-10" aria-hidden="true">
              {WAVEFORM_BARS.map((height, idx) => (
                <span
                  key={idx}
                  className="w-1 rounded-full bg-gradient-to-t from-[#0D9488] via-[#20C9B7] to-[#36E0CC] origin-center"
                  style={{
                    height: `${height}px`,
                    animation:
                      isPlaying && !reducedMotion
                        ? `waveformOscillate ${0.9 + (idx % 5) * 0.16}s ease-in-out infinite`
                        : 'none',
                    animationDelay: `${idx * 65}ms`,
                    opacity: isPlaying ? 0.92 : 0.4,
                  }}
                />
              ))}
            </div>

            <div className="text-right font-mono shrink-0">
              <div className="text-base font-bold text-[#F5F7F7]">{scenario.score}</div>
              <div className="text-[11px] text-[#34D399] font-semibold">
                {scenario.readiness}
              </div>
            </div>
          </div>

          <div className="sm:col-span-6 grid grid-cols-3 gap-2.5">
            {scenario.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-3 rounded-xl bg-[#142021] border border-[rgba(150,190,185,0.11)] space-y-1.5 font-mono"
              >
                <div className="text-[11px] text-[#A3B1B0] truncate">{metric.label}</div>
                <div className="text-sm font-bold text-[#F5F7F7]">{metric.value}%</div>
                <div className="w-full h-1.5 rounded-full bg-[#080D0E] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#34D399] transition-all duration-500"
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
