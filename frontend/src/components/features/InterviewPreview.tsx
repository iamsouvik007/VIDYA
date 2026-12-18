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
    speaker: 'AI Architect · Listening',
    score: '94 / 100',
    readiness: 'Strong Signal',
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
    speaker: 'Candidate · Speaking',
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
    speaker: 'AI Interviewer · Scoring',
    score: '93 / 100',
    readiness: 'Strong Signal',
    metrics: [
      { label: 'Query Plan', value: 95 },
      { label: 'Indexing', value: 92 },
      { label: 'Clarity', value: 91 },
    ],
  },
];

/* Harmonic Analogous Emerald -> Teal -> Sky Color-Science Gradient Bars */
const WAVEFORM_BARS = [
  { h: 16, c: '#34D399' },
  { h: 28, c: '#6EE7B7' },
  { h: 22, c: '#3B82F6' },
  { h: 38, c: '#34D399' },
  { h: 30, c: '#93C5FD' },
  { h: 18, c: '#7DD3FC' },
  { h: 40, c: '#6EE7B7' },
  { h: 42, c: '#34D399' },
  { h: 26, c: '#3B82F6' },
  { h: 20, c: '#93C5FD' },
  { h: 34, c: '#34D399' },
  { h: 16, c: '#6EE7B7' },
  { h: 30, c: '#7DD3FC' },
  { h: 22, c: '#3B82F6' },
  { h: 34, c: '#6EE7B7' },
  { h: 18, c: '#93C5FD' },
  { h: 28, c: '#34D399' },
  { h: 36, c: '#6EE7B7' },
  { h: 22, c: '#3B82F6' },
  { h: 16, c: '#34D399' },
];

export default function InterviewPreview() {
  const reducedMotion = useReducedMotion();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const scenario = SCENARIOS[scenarioIdx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
      {/* Left Narrative & Controls (5 cols) */}
      <div className="lg:col-span-5 space-y-5">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#34D399]/12 border border-[#6EE7B7]/28 text-[#6EE7B7] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] flex items-center justify-center shrink-0">
            <Mic size={18} />
          </div>
          <div>
            <h3 className="text-[20px] sm:text-[22px] font-display font-bold text-[#F8FAFC] tracking-[-0.025em] leading-tight">
              Interview & Career Preparation
            </h3>
            <p className="mt-1.5 text-[13.5px] sm:text-[14px] font-bold text-[#CBD8D7] leading-snug">
              Live voice mock interviews with instant technical rubric scoring.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Interview mock scenarios">
          {SCENARIOS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === scenarioIdx}
              onClick={() => setScenarioIdx(idx)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-mono font-semibold border transition-all cursor-pointer ${
                idx === scenarioIdx
                  ? 'bg-[#34D399]/16 text-[#6EE7B7] border-[#6EE7B7]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                  : 'bg-white/[0.03] text-[#839594] border-white/[0.08] hover:text-[#F8FAFC]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="pt-3 flex items-center justify-between text-xs font-mono border-t border-white/[0.08]">
          <span className="font-semibold text-[#839594]">Interview Studio</span>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] hover:border-[#6EE7B7]/40 text-[#6EE7B7] font-semibold transition-all"
          >
            <span>Open Track</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>

      {/* Right Dominant Recessed Voice Studio Preview (7 cols) */}
      <div className="lg:col-span-7 rounded-2xl bg-[#070B0C]/88 border border-white/[0.075] shadow-[inset_0_2px_12px_rgba(2,6,23,0.45)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.07]">
          <div className="flex items-center gap-2.5 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#34D399]/14 text-[#6EE7B7] border border-[#6EE7B7]/30 font-semibold">
              <Volume2 size={12} />
              <span>{isPlaying ? 'LIVE' : 'PAUSED'}</span>
            </span>
            <span className="font-medium text-[#F8FAFC] truncate">{scenario.speaker}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#839594] tabular-nums">{scenario.step}</span>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="p-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-[#6EE7B7] hover:border-[#6EE7B7]/35 transition-colors cursor-pointer"
              aria-label={isPlaying ? 'Pause waveform simulation' : 'Resume waveform simulation'}
            >
              {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            </button>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] text-sm font-semibold text-[#F8FAFC]">
          <span className="font-mono font-bold text-[#6EE7B7] mr-2">Prompt:</span>
          {scenario.prompt}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          <div className="sm:col-span-6 p-4 rounded-xl bg-[#0A1012] border border-white/[0.06] flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 h-11" aria-hidden="true">
              {WAVEFORM_BARS.map((bar, idx) => (
                <span
                  key={idx}
                  className="w-1 rounded-full origin-center"
                  style={{
                    height: `${bar.h}px`,
                    backgroundColor: bar.c,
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
              <div className="text-base font-bold text-[#F8FAFC] tabular-nums">{scenario.score}</div>
              <div className="text-[11px] text-[#6EE7B7] font-semibold">
                {scenario.readiness}
              </div>
            </div>
          </div>

          <div className="sm:col-span-6 grid grid-cols-3 gap-2.5">
            {scenario.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.065] space-y-1.5 font-mono"
              >
                <div className="text-[11px] text-[#94A3B8] font-medium truncate">{metric.label}</div>
                <div className="text-sm font-bold text-[#F8FAFC] tabular-nums">{metric.value}%</div>
                <div className="w-full h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#059669] to-[#6EE7B7] transition-all duration-500"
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
