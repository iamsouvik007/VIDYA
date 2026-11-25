import React, { useState } from 'react';
import { VidyaSymbol } from '../ui/VidyaLogo';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { JOURNEY_STAGES, JourneyStageId } from './journeyData';
import JourneyStage from './JourneyStage';
import JourneyDetailPanel from './JourneyDetailPanel';

const LOOP_PATH =
  'M 240 58 C 365 58, 412 110, 412 220 C 412 330, 365 382, 240 382 C 115 382, 68 330, 68 220 C 68 110, 115 58, 240 58 Z';

const SEGMENT_PATHS: Record<JourneyStageId, string> = {
  discover: 'M 148 82 C 204 52, 276 52, 332 82',
  learn: 'M 392 124 C 422 178, 422 262, 392 316',
  practice: 'M 332 358 C 276 388, 204 388, 148 358',
  improve: 'M 88 316 C 58 262, 58 178, 88 124',
};

export default function LearningJourney() {
  const reducedMotion = useReducedMotion();
  const [activeStageId, setActiveStageId] = useState<JourneyStageId>('discover');

  const activeStage =
    JOURNEY_STAGES.find((stage) => stage.id === activeStageId) ?? JOURNEY_STAGES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
      {/* Left: Prominent Orbital Learning Engine (6 cols) */}
      <div className="lg:col-span-6 rounded-3xl bg-gradient-to-b from-[#142021]/90 to-[#0D1415]/96 border border-[rgba(150,190,185,0.14)] p-5 sm:p-7 flex flex-col justify-center relative overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)] min-h-[480px]">
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#20C9B7]/45 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Subtle Teal Brand Illumination + Stage Tint */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(circle at 50% 50%, rgba(32,201,183,0.12) 0%, ${activeStage.accentSoft} 32%, transparent 68%)`,
          }}
          aria-hidden="true"
        />

        {/* Desktop & Tablet Spatial Orbital Diagram */}
        <div className="hidden sm:flex relative min-h-[430px] items-center justify-center">
          <svg
            viewBox="0 0 480 440"
            className="absolute inset-0 w-full h-full pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            {/* Outer Orbital Ring */}
            <ellipse
              cx="240"
              cy="220"
              rx="186"
              ry="162"
              stroke="rgba(150, 190, 185, 0.12)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />

            {/* Closed Loop Path */}
            <path
              d={LOOP_PATH}
              stroke="rgba(150, 190, 185, 0.16)"
              strokeWidth="1.4"
              fill="none"
            />

            {/* Stage Arcs */}
            {(Object.keys(SEGMENT_PATHS) as JourneyStageId[]).map((id) => {
              const stage = JOURNEY_STAGES.find((s) => s.id === id)!;
              const isHighlighted = id === activeStageId;
              return (
                <path
                  key={id}
                  d={SEGMENT_PATHS[id]}
                  stroke={stage.accent}
                  strokeWidth={isHighlighted ? '2.8' : '1.4'}
                  strokeOpacity={isHighlighted ? '0.92' : '0.3'}
                  strokeLinecap="round"
                  strokeDasharray={id === 'improve' ? '6 4' : undefined}
                  className="transition-all duration-300"
                />
              );
            })}

            {/* Moving Orbital Progress Indicator */}
            {!reducedMotion && (
              <g>
                <circle r="6.5" fill="#20C9B7" fillOpacity="0.28">
                  <animateMotion dur="9s" repeatCount="indefinite" path={LOOP_PATH} />
                </circle>
                <circle r="3.2" fill="#F5F7F7">
                  <animateMotion dur="9s" repeatCount="indefinite" path={LOOP_PATH} />
                </circle>
              </g>
            )}
          </svg>

          {/* Larger Central VIDYA Learning Engine Emblem */}
          <div className="relative z-10 w-48 h-48 rounded-full bg-[#080D0E]/96 border border-[rgba(32,201,183,0.3)] flex flex-col items-center justify-center text-center p-4 shadow-[0_0_48px_rgba(32,201,183,0.16)]">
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
                stroke="#20C9B7"
                strokeOpacity="0.48"
                strokeWidth="1.5"
                strokeDasharray="10 8 4 8"
              />
            </svg>

            <VidyaSymbol size={38} />
            <span className="mt-2 text-xs font-display font-bold tracking-[0.2em] text-[#F5F7F7]">
              VIDYA
            </span>
            <span className="mt-0.5 text-[10px] font-mono font-semibold tracking-[0.14em] uppercase text-[#20C9B7]">
              Learning Engine
            </span>
            <span
              className="mt-1 text-[11px] font-mono font-semibold transition-colors"
              style={{ color: activeStage.accent }}
            >
              {activeStage.step} · {activeStage.title}
            </span>
          </div>

          {/* 4 Visible Stage Nodes */}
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

        {/* Mobile Interactive Vertical Sequence (< sm) */}
        <div className="sm:hidden relative z-10 space-y-4">
          <div className="flex items-center justify-center gap-3 py-3.5 rounded-2xl bg-[#080D0E]/92 border border-[rgba(32,201,183,0.24)]">
            <VidyaSymbol size={28} />
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#20C9B7] font-bold">
                VIDYA · Learning Engine
              </div>
              <div className="text-xs font-mono text-[#F5F7F7]">
                {activeStage.step} · {activeStage.title}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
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

      {/* Right: Contextual Dynamic Preview Panel (6 cols) */}
      <div className="lg:col-span-6">
        <JourneyDetailPanel
          activeStage={activeStage}
          onSelectStage={setActiveStageId}
        />
      </div>
    </div>
  );
}
