import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  GraduationCap,
  Pause,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import type { WorkflowStageId, WorkflowStageItem } from './workflowData';

interface WorkflowDetailPanelProps {
  stages: WorkflowStageItem[];
  activeIdx: number;
  reducedMotion: boolean;
  isAutoPlaying: boolean;
  isHoveredOrFocused: boolean;
  hasManualSelection: boolean;
  onToggleAutoPlay: () => void;
  onSelectStage: (index: number) => void;
}

function StageProductPreview({ stage }: { stage: WorkflowStageItem }) {
  const { theme } = stage;

  const renderBody = (id: WorkflowStageId) => {
    switch (id) {
      case 'discover':
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#93C5FD] font-semibold">
                <Compass size={12} />
                <span>Operating Systems · CS-301</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#172033] border border-[#2563EB]/35 text-[#93C5FD] text-[10px]">
                Active · 6 Units
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10.5px] font-mono">
              {[
                { label: '01. OS Core', state: 'Done' },
                { label: '02. Scheduling', state: 'Active' },
                { label: '03. IPC & Sync', state: 'Next' },
                { label: '04. Deadlocks', state: 'Mapped' },
              ].map((node, idx) => (
                <div
                  key={node.label}
                  className={`rounded-lg px-2.5 py-2 border ${idx === 1
                    ? 'bg-[#172033] border-[#60A5FA]/50 text-[#F8FAFC]'
                    : 'bg-[#071112] border-[#273449]/80 text-[#CBD5E1]'
                    }`}
                >
                  <div className="truncate font-medium">{node.label}</div>
                  <div className="text-[9.5px] mt-0.5 text-[#93C5FD]">{node.state}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[10px] font-mono text-[#94A3B8]">
              <span>Upcoming Tracks: DBMS · DSA · Networks (Coming Soon)</span>
            </div>
          </div>
        );

      case 'learn':
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#93C5FD] font-semibold">
                <BookOpen size={12} />
                <span>Unit 02 · Lesson 11: SJF &amp; SRTF</span>
              </span>
              <span className="text-[#94A3B8] text-[10px]">Theory + Book Mode</span>
            </div>

            <div className="rounded-lg bg-[#071112] border border-[#273449] p-2.5 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8]">
                <span>Inline Gantt Diagram</span>
                <span className="text-[#60A5FA]">Preemptive Trace</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 font-mono text-[10px] text-center">
                <div className="py-1.5 rounded bg-[#2563EB]/30 border border-[#2563EB]/45 text-[#F8FAFC]">
                  P1 · 0–2ms
                </div>
                <div className="py-1.5 rounded bg-[#2563EB]/35 border border-[#60A5FA]/55 text-[#F8FAFC]">
                  P2 · 2–6ms
                </div>
                <div className="py-1.5 rounded bg-[#2563EB]/25 border border-[#2563EB]/35 text-[#CBD5E1]">
                  P1 · 6–9ms
                </div>
                <div className="py-1.5 rounded bg-[#172033] border border-[#273449] text-[#94A3B8]">
                  P3 · 9–12ms
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8]">
              <span>56 structured OS lessons with worked numericals</span>
            </div>
          </div>
        );

      case 'practice':
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#67E8F9] font-semibold">
                <Cpu size={12} />
                <span>Interactive Simulators &amp; Lab Preview</span>
              </span>
              <span className="text-[#22D3EE] text-[10px]">Round Robin · q = 2ms</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-[10.5px]">
              <div className="rounded-lg bg-[#071115] border border-[#22D3EE]/35 p-2.5 space-y-1.5">
                <div className="flex items-center justify-between text-[9.5px]">
                  <span className="text-[#67E8F9] font-semibold">OS Scheduler Lab</span>
                  <span className="text-[#93C5FD]">Live</span>
                </div>
                <div className="text-[#F8FAFC]">Queue: P1 → P3 → P2</div>
                <div className="text-[9.5px] text-[#94A3B8]">Avg Turnaround: 6.4 ms</div>
              </div>

              <div className="rounded-lg bg-[#060E14] border border-[#1E293B] p-2.5 space-y-1.5">
                <div className="flex items-center justify-between text-[9.5px]">
                  <span className="inline-flex items-center gap-1 text-[#94A3B8]">
                    <Terminal size={10} className="text-[#22D3EE]" />
                    <span>Code / SQL</span>
                  </span>
                  <span className="text-[#64748B]">Coming Soon</span>
                </div>
                <div className="text-[#CBD5E1] truncate">SELECT unit_id, AVG(score)</div>
                <div className="text-[9.5px] text-[#64748B]">IDE checks preview</div>
              </div>
            </div>
          </div>
        );

      case 'evaluate':
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#A5B4FC] font-semibold">
                <GraduationCap size={12} />
                <span>Unit 05 Knowledge Quest · Q 3/5</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#161938] border border-[#6366F1]/40 text-[#A5B4FC] text-[10px]">
                Quizzes + PYQs Live
              </span>
            </div>

            <div className="rounded-lg bg-[#090C1C] border border-[#6366F1]/32 p-2.5 space-y-2">
              <div className="text-[11.5px] font-medium text-[#F8FAFC]">
                Which page replacement policy exhibits Belady&apos;s Anomaly?
              </div>
              <div className="flex items-center justify-between rounded-md bg-[#172033] border border-[#60A5FA]/45 px-2.5 py-1.5 text-[11px] text-[#F8FAFC]">
                <span>B. FIFO Page Replacement</span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#93C5FD]">
                  <CheckCircle2 size={11} />
                  <span>Verified</span>
                </span>
              </div>
            </div>

            <div className="text-[10px] font-mono text-[#94A3B8]">
              186 quiz questions &amp; 101 canonical university PYQs available
            </div>
          </div>
        );

      case 'improve':
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#C4B5FD] font-semibold">
                <RotateCcw size={12} />
                <span>Revision &amp; Next-Step Loop</span>
              </span>
              <span className="text-[#A78BFA] text-[10px]">Feeds back to Stage 01</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[10.5px] font-mono">
              <div className="rounded-lg bg-[#121024] border border-[#8B5CF6]/35 p-2.5 space-y-1">
                <div className="text-[9.5px] text-[#C4B5FD]">Flagged Topic</div>
                <div className="text-[#F8FAFC] font-semibold">Thrashing &amp; Working Set</div>
                <div className="text-[9.5px] text-[#94A3B8]">Flashcards + Lesson Notes</div>
              </div>

              <div className="rounded-lg bg-[#0B1717] border border-[#2563EB]/35 p-2.5 space-y-1">
                <div className="text-[9.5px] text-[#93C5FD]">Recommended Next</div>
                <div className="text-[#F8FAFC] font-semibold">Unit 05 · Lesson 08</div>
                <div className="text-[9.5px] text-[#94A3B8]">Closes gap before Unit 06</div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className="rounded-2xl border p-4 sm:p-5 bg-[#060E12]/90 relative overflow-hidden"
      style={{ borderColor: `${theme.accentHex}38` }}
    >
      <div
        className="pointer-events-none absolute -top-16 -right-12 w-52 h-40 rounded-full blur-3xl opacity-35"
        style={{ background: theme.accentHex }}
        aria-hidden="true"
      />
      <div className="relative z-10">{renderBody(stage.id)}</div>
    </div>
  );
}

export default function WorkflowDetailPanel({
  stages,
  activeIdx,
  reducedMotion,
  isAutoPlaying,
  isHoveredOrFocused,
  hasManualSelection,
  onToggleAutoPlay,
  onSelectStage,
}: WorkflowDetailPanelProps) {
  const activeStage = stages[activeIdx];
  const { theme } = activeStage;

  const statusLabel = reducedMotion
    ? 'Static View'
    : isAutoPlaying && !isHoveredOrFocused
      ? 'Auto-Demo'
      : hasManualSelection && !isAutoPlaying
        ? 'Manual Explore'
        : isHoveredOrFocused
          ? 'Inspecting'
          : 'Paused';

  return (
    <div
      id={`workflow-panel-${activeStage.id}`}
      role="tabpanel"
      aria-labelledby={`workflow-tab-${activeStage.id}`}
      className="border-t border-[#273449]/80 bg-[#060E12]/85 p-6 sm:p-8 lg:p-9 relative"
    >
      {/* Subtle Top Accent Hairline Synchronized with Active Stage */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px transition-all duration-500"
        style={{
          background: `linear-gradient(90deg, transparent 5%, ${theme.accentHex}88 50%, transparent 95%)`,
        }}
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Left: Active Stage Narrative, Outcome & Interactive Controls */}
        <div className="lg:col-span-6 space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3.5"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-[11px] font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: theme.softBg,
                    borderColor: theme.borderColor,
                    color: theme.textColor,
                  }}
                >
                  STAGE {activeStage.num} · {activeStage.title}
                </span>
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  {statusLabel}
                </span>
              </div>

              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F8FAFC] tracking-[-0.02em]">
                {activeStage.title} — {activeStage.shortDesc}
              </h3>

              <p className="text-sm sm:text-[15.5px] text-[#94A3B8] leading-relaxed">
                {activeStage.description}
              </p>

              {/* Explicit Expected Outcome Callout */}
              <div className="rounded-xl bg-[#0A1718]/90 border border-[#273449] px-4 py-3 text-xs sm:text-[13.5px] text-[#F8FAFC]">
                <span className="font-mono font-semibold mr-2" style={{ color: theme.textColor }}>
                  Outcome:
                </span>
                <span className="text-[#CBD5E1]">{activeStage.outcome}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls + Stage Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-1.5">
              {stages.map((s, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onSelectStage(idx)}
                    aria-label={`Select Stage ${s.num}: ${s.title}`}
                    className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold border transition-colors cursor-pointer ${selected
                      ? 'text-[#080B14]'
                      : 'bg-[#0F172A] border-[#273449] text-[#94A3B8] hover:text-[#F8FAFC]'
                      }`}
                    style={
                      selected
                        ? {
                          backgroundColor: s.theme.accentHex,
                          borderColor: s.theme.accentHex,
                        }
                        : undefined
                    }
                  >
                    {s.num}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={onToggleAutoPlay}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F172A] hover:bg-[#172033] border border-[#273449] text-[11px] font-mono text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                  aria-label={isAutoPlaying ? 'Pause workflow tour' : 'Play workflow tour'}
                >
                  {isAutoPlaying ? <Pause size={12} /> : <Play size={12} />}
                  <span>{isAutoPlaying ? 'Pause' : 'Auto-Play'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onSelectStage((activeIdx - 1 + stages.length) % stages.length)}
                aria-label="Previous workflow stage"
                className="w-8 h-8 rounded-lg bg-[#0F172A] hover:bg-[#172033] border border-[#273449] text-[#94A3B8] hover:text-[#F8FAFC] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft size={14} />
              </button>

              <button
                type="button"
                onClick={() => onSelectStage((activeIdx + 1) % stages.length)}
                aria-label="Next workflow stage"
                className="w-8 h-8 rounded-lg bg-[#172033] hover:brightness-110 border text-[#F8FAFC] flex items-center justify-center transition-all cursor-pointer"
                style={{ borderColor: theme.borderColor }}
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Product-Specific Stage Preview */}
        <div className="lg:col-span-6 space-y-2.5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`preview-${activeStage.id}`}
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2.5"
            >
              <StageProductPreview stage={activeStage} />

              {activeStage.ctaHref && activeStage.ctaLabel && (
                <div className="flex items-center justify-between px-1">
                  <span className="font-mono text-[10.5px] text-[#94A3B8]">
                    {activeStage.previewBadge}
                  </span>
                  <Link
                    to={activeStage.ctaHref}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold transition-colors hover:brightness-110 group"
                    style={{ color: theme.textColor }}
                  >
                    <span>{activeStage.ctaLabel}</span>
                    <ArrowRight
                      size={12}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
