import React, { useState } from 'react';
import {
  evaluateModuleQuest,
  type EvaluatedQuestStage,
} from '../../content/operating-systems/knowledgeQuest';
import type { OSLessonMeta, OSUnitMeta } from '../../content/operating-systems/types';
import type { QuestStageProgress } from '../../services/learningProgress';
import QuestUnitHeader from './QuestUnitHeader';
import QuestPath from './QuestPath';
import StagePreview from './StagePreview';
import StageChallenge from './StageChallenge';

interface KnowledgeQuestPageProps {
  unitDef: OSUnitMeta;
  completedLessonIds: string[];
  questProgress: Record<string, QuestStageProgress>;
  streakDays: number;
  onRecordStageAttempt: (
    stageId: string,
    accuracy: number,
    stars: 0 | 1 | 2 | 3,
    passed: boolean,
    xpReward: number,
    missedTopics: string[],
    coinReward?: number
  ) => void;
  onJumpToLesson: (lesson: OSLessonMeta) => void;
  onReturnToCurriculum: () => void;
}

export default function KnowledgeQuestPage({
  unitDef,
  completedLessonIds,
  questProgress,
  streakDays,
  onRecordStageAttempt,
  onJumpToLesson,
  onReturnToCurriculum,
}: KnowledgeQuestPageProps) {
  const evaluatedUnit = evaluateModuleQuest(
    unitDef,
    completedLessonIds,
    questProgress
  );

  const [selectedStageId, setSelectedStageId] = useState<string | null>(null);
  const [runningStageId, setRunningStageId] = useState<string | null>(null);

  const selectedStage: EvaluatedQuestStage | null =
    evaluatedUnit.stages.find((s) => s.stage.id === selectedStageId) ?? null;

  const runningStageIdx = evaluatedUnit.stages.findIndex(
    (s) => s.stage.id === runningStageId
  );
  const runningStage =
    runningStageIdx >= 0 ? evaluatedUnit.stages[runningStageIdx] : null;
  const nextStageAfterRunning =
    runningStageIdx >= 0 && runningStageIdx + 1 < evaluatedUnit.stages.length
      ? evaluatedUnit.stages[runningStageIdx + 1]
      : null;

  const handleContinueJourney = () => {
    if (!evaluatedUnit.moduleUnlocked) return;
    const current = evaluatedUnit.stages.find((s) => s.state === 'current');
    if (current) {
      setSelectedStageId(current.stage.id);
    } else {
      const mastery = evaluatedUnit.stages[evaluatedUnit.stages.length - 1];
      if (mastery) setSelectedStageId(mastery.stage.id);
    }
  };

  if (runningStage) {
    return (
      <div className="space-y-6">
        <StageChallenge
          key={`${runningStage.stage.id}-${runningStage.progress?.attempts ?? 0}`}
          unit={evaluatedUnit.unit}
          stage={runningStage.stage}
          alreadyClaimedXpBefore={Boolean(runningStage.progress?.xpAwarded)}
          hasNextStage={Boolean(nextStageAfterRunning)}
          onRecordResult={onRecordStageAttempt}
          onUnlockAndNextStage={() => {
            if (nextStageAfterRunning) {
              setRunningStageId(nextStageAfterRunning.stage.id);
              setSelectedStageId(null);
            }
          }}
          onExitToMap={() => setRunningStageId(null)}
          onReturnToCurriculum={onReturnToCurriculum}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <QuestUnitHeader
        evaluatedUnit={evaluatedUnit}
        streakDays={streakDays}
        onContinueQuest={handleContinueJourney}
        onJumpToLesson={onJumpToLesson}
      />

      <QuestPath
        stages={evaluatedUnit.stages}
        moduleUnlocked={evaluatedUnit.moduleUnlocked}
        isUnitCompleted={evaluatedUnit.isUnitCompleted}
        selectedStageId={selectedStageId}
        onSelectStage={(stage) => setSelectedStageId(stage.stage.id)}
      />

      {selectedStage && (
        <StagePreview
          evaluatedStage={selectedStage}
          nextIncompleteLesson={evaluatedUnit.nextIncompleteLesson}
          onClose={() => setSelectedStageId(null)}
          onStartStage={() => {
            if (selectedStage.state !== 'locked') {
              setSelectedStageId(null);
              setRunningStageId(selectedStage.stage.id);
            }
          }}
          onJumpToLesson={onJumpToLesson}
        />
      )}
    </div>
  );
}
