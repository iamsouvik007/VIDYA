import React, { useState } from 'react';
import { VidyaSymbol } from '../ui/VidyaLogo';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { JOURNEY_STAGES, JourneyStageId } from './journeyData';
import JourneyStage from './JourneyStage';
import JourneyDetailPanel from './JourneyDetailPanel';

const LOOP_PATH =
  'M 240 54 C 372 54, 418 108, 418 220 C 418 332, 372 386, 240 386 C 108 386, 62 332, 62 220 C 62 108, 108 54, 240 54 Z';

const SEGMENT_PATHS: Record<JourneyStageId, string> = {
  discover: 'M 148 80 C 204 48, 276 48, 332 80',
  learn: 'M 396 122 C 428 178, 428 262, 396 318',
  practice: 'M 332 360 C 276 392, 204 392, 148 360',
  improve: 'M 84 318 C 52 262, 52 178, 84 122',
};

const STAR_PARTICLES = [
  { x: 240, y: 26, r: 1.6, c: '#3B82F6' },
  { x: 432, y: 140, r: 1.4, c: '#38BDF8' },
  { x: 438, y: 310, r: 1.5, c: '#34D399' },
  { x: 240, y: 414, r: 1.6, c: '#3B82F6' },
  { x: 48, y: 300, r: 1.4, c: '#A78BFA' },
  { x: 52, y: 130, r: 1.5, c: '#60A5FA' },
];

export default function LearningJourney() {
  const reducedMotion = useReducedMotion();
  const [activeStageId, setActiveStageId] = useState<JourneyStageId>('discover');

  const activeStage =
    JOURNEY_STAGES.find((stage) => stage.id === activeStageId) ?? JOURNEY_STAGES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
      {/* Left: Prominent Orbital Learning Engine (6 cols) */}
      <div className="lg:col-span-6 rounded-3xl glass-l2 p-5 sm:p-7 flex flex-col justify-center relative overflow-hidden min-h-[500px]">
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/45 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Subtle Central Illumination */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.14) 0%, ${activeStage.accentSoft} 30%, transparent 66%)`,
          }}
          aria-hidden="true"
        />

        {/* Desktop & Tablet Orbital Engine */}
        <div className="hidden sm:flex relative min-h-[450px] items-center justify-center">
          <svg
            viewBox="0 0 480 440"
            className="absolute inset-0 w-full h-full pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            {/* Outer Orbital Rings */}
            <ellipse
              cx="240"
              cy="220"
              rx="200"
              ry="176"
              stroke="rgba(148, 163, 184, 0.1)"
              strokeWidth="1"
              strokeDasharray="3 7"
            />
            <circle
              cx="240"
              cy="220"
              r="142"
              stroke="rgba(59, 130, 246, 0.14)"
              strokeWidth="1"
              strokeDasharray="6 6"
            />

            {/* Fine Star Particles */}
            {STAR_PARTICLES.map((pt, idx) => (
              <circle key={idx} cx={pt.x} cy={pt.y} r={pt.r} fill={pt.c} fillOpacity="0.55" />
            ))}

            {/* Closed Orbital Path */}
            <path d={LOOP_PATH} stroke="rgba(148, 163, 184, 0.16)" strokeWidth="1.4" fill="none" />

            {/* Curved Stage Connectors */}
            {(Object.keys(SEGMENT_PATHS) as JourneyStageId[]).map((id) => {
              const stage = JOURNEY_STAGES.find((s) => s.id === id)!;
              const isHighlighted = id === activeStageId;
              return (
                <path
                  key={id}
                  d={SEGMENT_PATHS[id]}
                  stroke={stage.accent}
                  strokeWidth={isHighlighted ? '2.8' : '1.4'}
                  strokeOpacity={isHighlighted ? '0.94' : '0.28'}
                  strokeLinecap="round"
                  strokeDasharray={id === 'improve' ? '6 4' : undefined}
                  className="transition-all duration-300"
                />
              );
            })}

            {/* Slow-Moving Glowing Progress Pulse */}
            {!reducedMotion && (
              <g>
                <circle r="7" fill="#3B82F6" fillOpacity="0.28">
                  <animateMotion dur="9.5s" repeatCount="indefinite" path={LOOP_PATH} />
                </circle>
                <circle r="3.4" fill="#F8FAFC">
                  <animateMotion dur="9.5s" repeatCount="indefinite" path={LOOP_PATH} />
                </circle>
              </g>
            )}
          </svg>

          {/* Central Floating Glass Learning Engine Emblem */}
          <div className="relative z-10 w-48 h-48 rounded-full glass-l3 flex flex-col items-center justify-center text-center p-4 shadow-[0_0_52px_rgba(59,130,246,0.18)]">
            <svg
              viewBox="0 0 200 200"
              className={`absolute -inset-2.5 w-[calc(100%+20px)] h-[calc(100%+20px)] pointer-events-none ${
                reducedMotion ? '' : 'animate-energy-ring'
              }`}
              aria-hidden="true"
            >
              <circle
                cx="100"
                cy="100"
                r="95"
                fill="none"
                stroke="#3B82F6"
                strokeOpacity="0.52"
                strokeWidth="1.5"
                strokeDasharray="10 8 4 8"
              />
            </svg>

            <VidyaSymbol size={38} />
            <span className="mt-2 text-xs font-display font-bold tracking-[0.22em] text-[#F8FAFC]">
              VIDYA
            </span>
            <span className="mt-0.5 text-[10px] font-mono font-semibold tracking-[0.14em] uppercase text-[#3B82F6]">
              Learning Engine
            </span>
            <span
              className="mt-1 text-[11px] font-mono font-semibold transition-colors"
              style={{ color: activeStage.accent }}
            >
              {activeStage.step} · {activeStage.title}
            </span>
          </div>

          {/* 4 Interactive Stage Nodes */}
          <JourneyStage
            stage={JOURNEY_STAGES[0]}
            isActive={activeStageId === 'discover'}
            onSelect={() => setActiveStageId('discover')}
            className="absolute top-2 left-2 z-20"
          />
          <JourneyStage
            stage={JOURNEY_STAGES[1]}
            isActive={activeStageId === 'learn'}
            onSelect={() => setActiveStageId('learn')}
            className="absolute top-2 right-2 z-20"
          />
          <JourneyStage
            stage={JOURNEY_STAGES[2]}
            isActive={activeStageId === 'practice'}
            onSelect={() => setActiveStageId('practice')}
            className="absolute bottom-2 right-2 z-20"
          />
          <JourneyStage
            stage={JOURNEY_STAGES[3]}
            isActive={activeStageId === 'improve'}
            onSelect={() => setActiveStageId('improve')}
            className="absolute bottom-2 left-2 z-20"
          />
        </div>

        {/* Mobile Vertical Interactive Journey (< sm) */}
        <div className="sm:hidden relative z-10 space-y-3">
          <div className="flex items-center justify-center gap-3 py-3.5 rounded-2xl glass-l3">
            <VidyaSymbol size={28} />
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#3B82F6] font-bold">
                VIDYA · Learning Engine
              </div>
              <div className="text-xs font-mono text-[#F8FAFC]">
                {activeStage.step} · {activeStage.title}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {JOURNEY_STAGES.map((stage) => (
              <JourneyStage
                key={stage.id}
                stage={stage}
                isActive={activeStageId === stage.id}
                onSelect={() => setActiveStageId(stage.id)}
                className="min-w-0 w-full"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right: Dynamic Floating Glass Stage Panel (6 cols) */}
      <div className="lg:col-span-6">
        <JourneyDetailPanel activeStage={activeStage} onSelectStage={setActiveStageId} />
      </div>
    </div>
  );
}
