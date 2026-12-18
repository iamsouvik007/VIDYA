import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { JOURNEY_STAGES, JourneyStageConfig, JourneyStageId } from './journeyData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface JourneyDetailPanelProps {
  activeStage: JourneyStageConfig;
  onSelectStage: (id: JourneyStageId) => void;
}

function DiscoverPreview() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2.5 border-b border-[rgba(148,163,184,0.11)] font-mono text-xs">
        <span className="text-[#A78BFA] font-semibold">DIAGNOSTIC RADAR</span>
        <span className="text-[#F8FAFC] font-bold">Baseline 84 / 100</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-5 flex items-center justify-center p-2.5 rounded-xl bg-[#080B14]/75 border border-[rgba(148,163,184,0.11)]">
          <svg viewBox="0 0 180 156" className="w-40 h-36" aria-label="Skill gap radar visualization">
            <polygon points="90,22 142,60 122,120 58,120 38,60" fill="none" stroke="rgba(148, 163, 184, 0.18)" />
            <polygon points="90,44 121,67 109,104 71,104 59,67" fill="none" stroke="rgba(148, 163, 184, 0.13)" />
            <line x1="90" y1="77" x2="90" y2="22" stroke="rgba(148, 163, 184, 0.12)" />
            <line x1="90" y1="77" x2="142" y2="60" stroke="rgba(148, 163, 184, 0.12)" />
            <line x1="90" y1="77" x2="122" y2="120" stroke="rgba(148, 163, 184, 0.12)" />
            <line x1="90" y1="77" x2="58" y2="120" stroke="rgba(148, 163, 184, 0.12)" />
            <line x1="90" y1="77" x2="38" y2="60" stroke="rgba(148, 163, 184, 0.12)" />
            <polygon
              points="90,28 134,63 112,110 68,99 48,62"
              fill="rgba(167,139,250,0.22)"
              stroke="#A78BFA"
              strokeWidth="1.8"
            />
            <text x="90" y="14" textAnchor="middle" fill="#94A3B8" fontSize="10.5" fontFamily="JetBrains Mono">OS</text>
            <text x="150" y="63" textAnchor="start" fill="#94A3B8" fontSize="10.5" fontFamily="JetBrains Mono">DSA</text>
            <text x="128" y="136" textAnchor="middle" fill="#94A3B8" fontSize="10.5" fontFamily="JetBrains Mono">SQL</text>
            <text x="52" y="136" textAnchor="middle" fill="#F4A261" fontSize="10.5" fontFamily="JetBrains Mono">MEM</text>
            <text x="30" y="63" textAnchor="end" fill="#94A3B8" fontSize="10.5" fontFamily="JetBrains Mono">NET</text>
          </svg>
        </div>

        <div className="sm:col-span-7 space-y-2.5 font-mono text-xs">
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#111827]/90 border border-[rgba(148,163,184,0.11)]">
            <span className="text-[#F8FAFC]">CPU Scheduling</span>
            <span className="text-[#34D399] font-semibold">96%</span>
          </div>
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#111827]/90 border border-[rgba(251,113,133,0.3)]">
            <span className="text-[#F8FAFC]">Multi-Level Paging</span>
            <span className="text-[#FB7185] font-semibold">62% Gap</span>
          </div>
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#111827]/90 border border-[rgba(148,163,184,0.11)]">
            <span className="text-[#F8FAFC]">ACID & Locking</span>
            <span className="text-[#3B82F6] font-semibold">88%</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#111827]/90 border border-[rgba(167,139,250,0.28)] text-xs text-[#F8FAFC]">
        <Sparkles size={14} className="text-[#A78BFA] shrink-0" />
        <span>Next: 15m Page Table Lab inserted ahead of Concurrency.</span>
      </div>
    </div>
  );
}

function LearnPreview() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2.5 border-b border-[rgba(148,163,184,0.11)] font-mono text-xs">
        <span className="text-[#3B82F6] font-semibold">CS-301 · CPU SCHEDULING</span>
        <span className="text-[#F8FAFC] font-bold">Lesson 2 / 4</span>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs font-mono text-[#94A3B8]">
          <span>Multi-Level Feedback Queue</span>
          <span className="text-[#60A5FA] font-semibold">65%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-[#080B14] overflow-hidden">
          <div className="h-full w-[65%] rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA]" />
        </div>
      </div>

      {/* Visual Priority Queue Ladder */}
      <div className="grid grid-cols-3 gap-2 font-mono text-xs">
        <div className="p-3 rounded-xl bg-[#111827]/90 border border-[rgba(59,130,246,0.3)]">
          <div className="text-[10px] text-[#3B82F6]">Q2 · HIGH</div>
          <div className="text-[#F8FAFC] font-semibold mt-1">10ms Quantum</div>
        </div>
        <div className="p-3 rounded-xl bg-[#111827]/90 border border-[rgba(148,163,184,0.14)]">
          <div className="text-[10px] text-[#94A3B8]">Q1 · MED</div>
          <div className="text-[#F8FAFC] font-semibold mt-1">20ms Quantum</div>
        </div>
        <div className="p-3 rounded-xl bg-[#080B14]/75 border border-[rgba(148,163,184,0.1)]">
          <div className="text-[10px] text-[#748483]">Q0 · LOW</div>
          <div className="text-[#94A3B8] font-semibold mt-1">Priority Boost</div>
        </div>
      </div>

      <div className="flex items-center justify-between p-3 rounded-xl bg-[#080B14]/75 border border-[rgba(148,163,184,0.13)] text-xs">
        <div>
          <div className="text-[10px] font-mono text-[#748483]">UP NEXT</div>
          <div className="text-[#F8FAFC] font-medium mt-0.5">Linux CFS & Virtual Runtime</div>
        </div>
        <Link
          to="/learn/operating-systems"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#172033] border border-[rgba(59,130,246,0.34)] text-xs font-mono text-[#60A5FA] hover:text-[#F8FAFC] transition-colors shrink-0"
        >
          <span>Open</span>
          <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  );
}

function PracticePreview() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2.5 border-b border-[rgba(148,163,184,0.11)] font-mono text-xs">
        <span className="text-[#38BDF8] font-semibold">BOUNDED_QUEUE.TS</span>
        <span className="text-[#34D399] font-bold">Accepted · 11ms</span>
      </div>

      <div className="p-3.5 rounded-xl bg-[#080B14]/85 border border-[rgba(56,189,248,0.2)] font-mono text-xs text-[#94A3B8] space-y-1">
        <div>
          <span className="text-[#38BDF8]">while</span> (queue.length === capacity) {'{'}
        </div>
        <div className="pl-3 text-[#F8FAFC]">
          <span className="text-[#38BDF8]">await</span> notFull.wait(mutex);
        </div>
        <div>{'}'}</div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
        <div className="p-3 rounded-xl bg-[#111827]/90 border border-[rgba(52,211,153,0.26)] flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[#F8FAFC]">
            <CheckCircle2 size={13} className="text-[#34D399]" />
            <span>Test Suite</span>
          </span>
          <span className="text-[#34D399] font-bold">6 / 6</span>
        </div>

        <div className="p-3 rounded-xl bg-[#111827]/90 border border-[rgba(56,189,248,0.24)] flex items-center justify-between">
          <span className="text-[#94A3B8]">Efficiency</span>
          <span className="text-[#38BDF8] font-bold">99.1%</span>
        </div>
      </div>
    </div>
  );
}

function ImprovePreview() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2.5 border-b border-[rgba(148,163,184,0.11)] font-mono text-xs">
        <span className="text-[#34D399] font-semibold">RETENTION TELEMETRY</span>
        <span className="text-[#F8FAFC] font-bold">94.8% Mastery</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 font-mono">
        <div className="p-3 rounded-xl bg-[#111827]/90 border border-[rgba(148,163,184,0.13)]">
          <div className="text-[11px] text-[#748483]">14-DAY DELTA</div>
          <div className="text-lg font-display font-bold text-[#34D399] mt-0.5">+14.2%</div>
        </div>
        <div className="p-3 rounded-xl bg-[#111827]/90 border border-[rgba(148,163,184,0.13)]">
          <div className="text-[11px] text-[#748483]">SM-2 RECALL</div>
          <div className="text-lg font-display font-bold text-[#F8FAFC] mt-0.5">Optimal</div>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-[#111827]/90 border border-[rgba(244,162,97,0.3)] flex items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#F4A261]">
            <AlertCircle size={12} />
            <span>Targeted Revision</span>
          </div>
          <div className="text-xs text-[#F8FAFC] font-medium">TLB Shootdowns · 3 drills</div>
        </div>
        <Link
          to="/learn/operating-systems"
          className="px-3 py-1.5 rounded-lg bg-[#080B14] border border-[rgba(52,211,153,0.32)] text-xs font-mono text-[#34D399] hover:text-[#F8FAFC] transition-colors shrink-0"
        >
          Revise
        </Link>
      </div>

      <div className="flex items-center justify-between text-xs font-mono pt-1">
        <span className="text-[#748483]">Feeds back into Stage 02</span>
        <span className="inline-flex items-center gap-1 text-[#34D399] font-semibold">
          <RotateCcw size={12} />
          <span>Continuous Loop</span>
        </span>
      </div>
    </div>
  );
}

export default function JourneyDetailPanel({
  activeStage,
  onSelectStage,
}: JourneyDetailPanelProps) {
  const reducedMotion = useReducedMotion();
  const Icon = activeStage.icon;
  const activeIdx = JOURNEY_STAGES.findIndex((s) => s.id === activeStage.id);

  const handleStep = (delta: number) => {
    const nextIdx = (activeIdx + delta + JOURNEY_STAGES.length) % JOURNEY_STAGES.length;
    onSelectStage(JOURNEY_STAGES[nextIdx].id);
  };

  return (
    <div
      className="rounded-3xl glass-l2 p-6 sm:p-8 flex flex-col justify-between min-h-[500px] relative overflow-hidden transition-colors duration-500"
      style={{ borderColor: activeStage.borderAccent }}
    >
      <div
        className="absolute inset-x-0 top-0 h-px pointer-events-none transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${activeStage.accent}, transparent)`,
          opacity: 0.65,
        }}
        aria-hidden="true"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-5 flex-1 flex flex-col justify-between"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(148,163,184,0.13)]">
              <div className="flex items-center gap-2.5">
                <span
                  className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold border"
                  style={{
                    color: activeStage.accent,
                    backgroundColor: activeStage.accentSoft,
                    borderColor: activeStage.borderAccent,
                  }}
                >
                  STAGE {activeStage.step}
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                  {activeStage.subtitle}
                </span>
              </div>

              <Icon size={18} style={{ color: activeStage.accent }} />
            </div>

            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-2xl font-display font-bold text-[#F8FAFC]">
                {activeStage.title}
              </h3>
            </div>
            <p className="text-sm text-[#94A3B8] leading-snug">{activeStage.shortLabel}</p>
          </div>

          <div className="rounded-2xl glass-l3 p-4 sm:p-5">
            {activeStage.id === 'discover' && <DiscoverPreview />}
            {activeStage.id === 'learn' && <LearnPreview />}
            {activeStage.id === 'practice' && <PracticePreview />}
            {activeStage.id === 'improve' && <ImprovePreview />}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 pt-4 border-t border-[rgba(148,163,184,0.13)] flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Select ecosystem stage">
          {JOURNEY_STAGES.map((stage) => {
            const selected = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onSelectStage(stage.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                  selected
                    ? 'text-[#080B14] shadow-sm'
                    : 'bg-[#080B14]/80 text-[#748483] hover:text-[#F8FAFC] border border-[rgba(148,163,184,0.13)]'
                }`}
                style={selected ? { backgroundColor: stage.accent } : undefined}
              >
                {stage.step}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            className="p-2 rounded-lg bg-[#080B14]/80 border border-[rgba(148,163,184,0.15)] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[rgba(59,130,246,0.4)] transition-colors cursor-pointer"
            aria-label="Previous stage"
          >
            <ArrowLeft size={14} />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            className="p-2 rounded-lg bg-[#080B14]/80 border border-[rgba(148,163,184,0.15)] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[rgba(59,130,246,0.4)] transition-colors cursor-pointer"
            aria-label="Next stage"
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
