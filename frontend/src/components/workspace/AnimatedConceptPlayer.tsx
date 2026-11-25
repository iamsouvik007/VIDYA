import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
} from 'lucide-react';
import { ConceptExplainerScript } from '../../data/conceptExplainerScenes';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import ConceptStageCanvas from './ConceptStageCanvas';

interface AnimatedConceptPlayerProps {
  script: ConceptExplainerScript;
  lessonNumber: string;
  lessonTitle: string;
}

const SPEED_OPTIONS = [0.5, 1, 1.5, 2] as const;
const STEP_DURATION_MS = 3400;
const TICK_INTERVAL_MS = 50;

interface PlaybackState {
  stepIndex: number;
  stepProgress: number;
  isPlaying: boolean;
}

export default function AnimatedConceptPlayer({
  script,
  lessonNumber,
  lessonTitle,
}: AnimatedConceptPlayerProps) {
  const reducedMotion = useReducedMotion();
  const totalSteps = script.steps.length;

  const [speed, setSpeed] = useState<number>(1);
  const [playback, setPlayback] = useState<PlaybackState>({
    stepIndex: 0,
    stepProgress: 0,
    isPlaying: false,
  });

  const safeIndex = Math.min(playback.stepIndex, Math.max(0, totalSteps - 1));
  const currentStep = script.steps[safeIndex];

  useEffect(() => {
    if (!playback.isPlaying || totalSteps <= 0) return;

    const deltaPct = (TICK_INTERVAL_MS / (STEP_DURATION_MS / speed)) * 100;
    const id = window.setInterval(() => {
      setPlayback((prev) => {
        if (!prev.isPlaying) return prev;
        const nextProgress = prev.stepProgress + deltaPct;

        if (nextProgress < 100) {
          return { ...prev, stepProgress: nextProgress };
        }

        if (prev.stepIndex + 1 >= totalSteps) {
          return { stepIndex: prev.stepIndex, stepProgress: 100, isPlaying: false };
        }

        return {
          stepIndex: prev.stepIndex + 1,
          stepProgress: 0,
          isPlaying: true,
        };
      });
    }, TICK_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [playback.isPlaying, speed, totalSteps]);

  if (!currentStep) return null;

  const overallProgressPct =
    totalSteps > 1
      ? Math.round(
          ((safeIndex + playback.stepProgress / 100) / totalSteps) * 100
        )
      : Math.round(playback.stepProgress);

  const handleRestart = () => {
    setPlayback({ stepIndex: 0, stepProgress: 0, isPlaying: true });
  };

  const handleTogglePlay = () => {
    setPlayback((prev) => {
      if (prev.stepIndex >= totalSteps - 1 && prev.stepProgress >= 99 && !prev.isPlaying) {
        return { stepIndex: 0, stepProgress: 0, isPlaying: true };
      }
      return { ...prev, isPlaying: !prev.isPlaying };
    });
  };

  const jumpToStep = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(totalSteps - 1, nextIdx));
    setPlayback((prev) => ({
      stepIndex: clamped,
      stepProgress: 0,
      isPlaying: prev.isPlaying,
    }));
  };

  return (
    <section
      aria-label={`Interactive Concept Explainer for Lesson ${lessonNumber}: ${lessonTitle}`}
      className="rounded-2xl bg-[#0B1213] border border-[rgba(32,201,183,0.24)] shadow-[0_18px_45px_rgba(0,0,0,0.34)] overflow-hidden"
    >
      {/* Top Cinema Header */}
      <div className="px-4 sm:px-5 py-3 bg-gradient-to-r from-[#0F191B] via-[#122021] to-[#0E1819] border-b border-[rgba(150,190,185,0.12)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#20C9B7]/14 border border-[rgba(32,201,183,0.34)] text-[10px] font-mono font-bold uppercase tracking-wider text-[#5EEAD4]">
            {playback.isPlaying && !reducedMotion ? (
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#36E0CC] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#36E0CC]" />
              </span>
            ) : (
              <Sparkles size={11} />
            )}
            <span>{script.badgeLabel}</span>
          </span>
          <h3 className="font-display font-bold text-xs sm:text-sm text-[#F5F7F7] truncate">
            {script.headline}
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {playback.isPlaying && (
            <span className="px-2 py-0.5 rounded-md bg-[#20C9B7]/12 text-[#36E0CC] text-[10px] font-mono font-bold">
              PLAYING {speed}x
            </span>
          )}
          <span className="text-[11px] font-mono text-[#889B9A] tabular-nums">
            Step {safeIndex + 1} / {totalSteps}
          </span>
        </div>
      </div>

      {/* Animated Concept SVG Stage */}
      <div className="relative bg-radial-[at_50%_0%] from-[#20C9B7]/[0.08] via-[#080D0E] to-[#080D0E] border-b border-[rgba(150,190,185,0.11)]">
        <ConceptStageCanvas
          visualType={script.visualType}
          step={currentStep}
          stepIndex={safeIndex}
          isPlaying={playback.isPlaying}
        />

        {/* Continuous Sub-Step Progress Line */}
        <div className="mx-4 sm:mx-6 h-[2px] rounded-full bg-[#131F20] overflow-hidden mb-3">
          <div
            className="h-full bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] transition-[width] duration-75"
            style={{ width: `${playback.stepProgress}%` }}
          />
        </div>

        {/* Synchronized Animated Explanation Banner */}
        <div className="px-4 sm:px-6 pb-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${script.lessonId}-${safeIndex}`}
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="rounded-xl bg-[#0D1415]/92 border border-[rgba(150,190,185,0.14)] px-4 py-3"
            >
              <div className="font-display font-bold text-xs sm:text-sm text-[#5EEAD4]">
                {currentStep.title}
              </div>
              <p className="text-xs sm:text-[13.5px] text-[#D0DDDD] leading-relaxed mt-1">
                {currentStep.caption}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Liquid-Glass Transport & Timeline Controls */}
      <div className="px-4 sm:px-5 py-3 bg-[#0E1617]/95 backdrop-blur-md space-y-2.5">
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={0}
            max={Math.max(0, totalSteps - 1)}
            value={safeIndex}
            aria-label="Concept timeline step scrubber"
            onChange={(e) => {
              setPlayback({
                stepIndex: Number(e.target.value),
                stepProgress: 0,
                isPlaying: false,
              });
            }}
            className="w-full h-1.5 rounded-full accent-[#20C9B7] cursor-pointer"
          />
          <span className="text-[10.5px] font-mono text-[#748483] tabular-nums w-9 text-right">
            {overallProgressPct}%
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#20C9B7] hover:bg-[#36E0CC] text-[#080D0E] font-display font-bold text-xs transition-colors cursor-pointer"
            >
              {playback.isPlaying ? <Pause size={13} /> : <Play size={13} fill="currentColor" />}
              <span>
                {playback.isPlaying
                  ? 'Pause'
                  : safeIndex >= totalSteps - 1 && playback.stepProgress >= 99
                  ? 'Replay'
                  : 'Play'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart explainer"
              title="Restart"
              className="p-1.5 rounded-lg bg-[#142021] hover:bg-[#192728] border border-[rgba(150,190,185,0.16)] text-[#CBD8D7] hover:text-[#36E0CC] transition-colors cursor-pointer"
            >
              <RotateCcw size={13} />
            </button>

            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={() => jumpToStep(safeIndex - 1)}
              aria-label="Previous step"
              title="Previous step"
              className="p-1.5 rounded-lg bg-[#142021] hover:bg-[#192728] disabled:opacity-40 border border-[rgba(150,190,185,0.16)] text-[#CBD8D7] hover:text-[#36E0CC] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <SkipBack size={13} />
            </button>

            <button
              type="button"
              disabled={safeIndex >= totalSteps - 1}
              onClick={() => jumpToStep(safeIndex + 1)}
              aria-label="Next step"
              title="Next step"
              className="p-1.5 rounded-lg bg-[#142021] hover:bg-[#192728] disabled:opacity-40 border border-[rgba(150,190,185,0.16)] text-[#CBD8D7] hover:text-[#36E0CC] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <SkipForward size={13} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1">
              {script.steps.map((st, idx) => (
                <button
                  key={st.title}
                  type="button"
                  onClick={() =>
                    setPlayback({ stepIndex: idx, stepProgress: 0, isPlaying: false })
                  }
                  aria-label={`Jump to step ${idx + 1}: ${st.title}`}
                  className={`h-2 rounded-full transition-all motion-reduce:transition-none cursor-pointer ${idx === safeIndex
                    ? 'w-5 bg-[#36E0CC]'
                    : idx < safeIndex
                      ? 'w-2 bg-[#20C9B7]/60'
                      : 'w-2 bg-[#293837] hover:bg-[#3A4E4C]'
                    }`}
                />
              ))}
            </div>

            <div
              className="inline-flex items-center rounded-lg bg-[#080D0E] border border-[rgba(150,190,185,0.15)] p-0.5"
              role="group"
              aria-label="Playback speed"
            >
              {SPEED_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSpeed(opt)}
                  className={`px-2 py-0.5 rounded-md text-[10.5px] font-mono transition-colors cursor-pointer ${speed === opt
                    ? 'bg-[#20C9B7]/20 text-[#36E0CC] font-bold'
                    : 'text-[#889B9A] hover:text-[#F5F7F7]'
                    }`}
                >
                  {opt}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
