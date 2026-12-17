import React from 'react';
import type { EvaluatedQuestStage } from '../../content/operating-systems/knowledgeQuest';
import QuestConnector, { ConnectorSegmentPoint } from './QuestConnector';
import QuestNode from './QuestNode';
import QuestMascot from './QuestMascot';

interface QuestPathProps {
  stages: EvaluatedQuestStage[];
  moduleUnlocked: boolean;
  isUnitCompleted: boolean;
  selectedStageId: string | null;
  onSelectStage: (stage: EvaluatedQuestStage) => void;
}

// Alternating winding X coordinates in percentage (and 0..400 SVG space)
const WINDING_X_PCT = [50, 29, 71, 31, 50];
const TOP_PADDING_PX = 82;
const ROW_STEP_PX = 186;
const BOTTOM_PADDING_PX = 104;

export default function QuestPath({
  stages,
  moduleUnlocked,
  isUnitCompleted,
  selectedStageId,
  onSelectStage,
}: QuestPathProps) {
  const totalHeight =
    TOP_PADDING_PX + Math.max(0, stages.length - 1) * ROW_STEP_PX + BOTTOM_PADDING_PX;

  const activeStageIndex = Math.max(
    0,
    stages.findIndex((s) => s.state === 'current')
  );
  const mascotStageIndex = isUnitCompleted
    ? stages.length - 1
    : moduleUnlocked
    ? activeStageIndex
    : 0;

  const segments: ConnectorSegmentPoint[] = stages.slice(0, -1).map((cur, idx) => {
    const next = stages[idx + 1];
    const fromXPct = WINDING_X_PCT[idx % WINDING_X_PCT.length];
    const toXPct = WINDING_X_PCT[(idx + 1) % WINDING_X_PCT.length];
    const fromY = TOP_PADDING_PX + idx * ROW_STEP_PX;
    const toY = TOP_PADDING_PX + (idx + 1) * ROW_STEP_PX;

    return {
      fromX: (fromXPct / 100) * 400,
      fromY,
      toX: (toXPct / 100) * 400,
      toY,
      completed: cur.state === 'completed' || cur.state === 'perfect',
      unlockedTarget: next.state !== 'locked',
      targetState: next.state,
    };
  });

  const mascotMessage = isUnitCompleted
    ? 'Mastery achieved across this entire unit! Replay any stage or refine weak spots anytime.'
    : !moduleUnlocked
    ? 'Complete this module’s lessons first—then meet me at Stage 01 to begin your quest!'
    : stages[mascotStageIndex]
    ? `Ready for Stage ${stages[mascotStageIndex].stage.stageNumber}: ${stages[mascotStageIndex].stage.displayName}! Tap the glowing node to start.`
    : 'Let’s conquer the next stage!';

  return (
    <div className="relative rounded-3xl bg-gradient-to-b from-[#080D1A]/95 via-[#070B14] to-[#080D1A] border border-[rgba(148,163,184,0.14)] px-3 sm:px-8 py-6 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      {/* Mobile-friendly Compact Mascot Greeting Bar */}
      <div className="sm:hidden mb-4 flex justify-center">
        <QuestMascot
          mood={isUnitCompleted ? 'celebrate' : moduleUnlocked ? 'guide' : 'locked'}
          message={mascotMessage}
        />
      </div>

      {/* Main Vertical Winding Path Canvas */}
      <div
        className="relative mx-auto max-w-[660px]"
        style={{ height: `${totalHeight}px` }}
      >
        <QuestConnector segments={segments} totalHeight={totalHeight} />

        {/* Desktop & Tablet Companion Mascot Floating Beside Active Node */}
        <div
          className="hidden sm:block absolute z-20 -translate-y-1/2 transition-all duration-500 motion-reduce:transition-none"
          style={{
            top: `${TOP_PADDING_PX + mascotStageIndex * ROW_STEP_PX - 12}px`,
            ...(WINDING_X_PCT[mascotStageIndex % WINDING_X_PCT.length] >= 50
              ? { left: '4%' }
              : { right: '4%' }),
          }}
        >
          <QuestMascot
            mood={isUnitCompleted ? 'celebrate' : moduleUnlocked ? 'guide' : 'locked'}
            message={mascotMessage}
            align={
              WINDING_X_PCT[mascotStageIndex % WINDING_X_PCT.length] >= 50 ? 'left' : 'right'
            }
          />
        </div>

        {/* Circular Level Nodes along Winding Trail */}
        {stages.map((stageEntry, idx) => {
          const xPct = WINDING_X_PCT[idx % WINDING_X_PCT.length];
          const yPx = TOP_PADDING_PX + idx * ROW_STEP_PX;

          return (
            <div
              key={stageEntry.stage.id}
              style={{ left: `${xPct}%`, top: `${yPx}px` }}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            >
              <QuestNode
                evaluatedStage={stageEntry}
                isSelected={selectedStageId === stageEntry.stage.id}
                onSelect={() => onSelectStage(stageEntry)}
                index={idx}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
