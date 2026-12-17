import React, { useState } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import {
  QUEST_CONFIG,
  computeQuestStars,
  type KnowledgeQuestUnit,
  type QuestStageDefinition,
} from '../../content/operating-systems/knowledgeQuest';
import ChallengeTask, {
  createInitialDraft,
  evaluateTaskDraft,
  isDraftComplete,
  type TaskDraftAnswer,
} from './ChallengeTask';
import AnswerFeedback from './AnswerFeedback';
import XPReward from './XPReward';
import QuestCompletionScreen, { type QuestTaskOutcome } from './QuestCompletionScreen';

interface StageChallengeProps {
  unit: KnowledgeQuestUnit;
  stage: QuestStageDefinition;
  alreadyClaimedXpBefore: boolean;
  alreadyClaimedCoinsBefore?: boolean;
  hasNextStage: boolean;
  onRecordResult: (
    stageId: string,
    accuracy: number,
    stars: 0 | 1 | 2 | 3,
    passed: boolean,
    xpReward: number,
    missedTopics: string[],
    coinReward?: number
  ) => void;
  onUnlockAndNextStage?: () => void;
  onExitToMap: () => void;
  onReturnToCurriculum: () => void;
}

export default function StageChallenge({
  unit,
  stage,
  alreadyClaimedXpBefore,
  hasNextStage,
  onRecordResult,
  onUnlockAndNextStage,
  onExitToMap,
  onReturnToCurriculum,
}: StageChallengeProps) {
  const [taskIdx, setTaskIdx] = useState(0);
  const [draft, setDraft] = useState<TaskDraftAnswer>(() =>
    createInitialDraft(stage.tasks[0])
  );
  const [submitted, setSubmitted] = useState(false);
  const [currentIsCorrect, setCurrentIsCorrect] = useState(false);
  const [outcomes, setOutcomes] = useState<QuestTaskOutcome[]>([]);
  const [stageCompleted, setStageCompleted] = useState(false);

  const currentTask = stage.tasks[taskIdx];
  const mistakeCount = outcomes.filter((o) => !o.correct).length;
  const progressPct = Math.round(
    ((taskIdx + (submitted ? 1 : 0)) / Math.max(1, stage.tasks.length)) * 100
  );

  const handleCheck = () => {
    if (!currentTask || submitted || !isDraftComplete(currentTask, draft)) return;
    const { isCorrect, submission } = evaluateTaskDraft(currentTask, draft);
    setCurrentIsCorrect(isCorrect);
    setSubmitted(true);
    setOutcomes((prev) => [
      ...prev,
      {
        taskId: currentTask.id,
        topicTag: currentTask.topicTag,
        prompt: currentTask.prompt,
        correct: isCorrect,
        userAnswerSummary: submission.summaryLabel,
        expectedAnswerSummary: submission.correctSummaryLabel,
        explanation: currentTask.explanation,
      },
    ]);
  };

  const handleContinue = () => {
    if (taskIdx < stage.tasks.length - 1) {
      const nextIdx = taskIdx + 1;
      setTaskIdx(nextIdx);
      setDraft(createInitialDraft(stage.tasks[nextIdx]));
      setSubmitted(false);
      setCurrentIsCorrect(false);
      return;
    }

    const total = stage.tasks.length;
    const correctCount = outcomes.filter((o) => o.correct).length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const passed = accuracy >= QUEST_CONFIG.passThresholdPct;
    const stars = computeQuestStars(accuracy);
    const missedTopics = Array.from(
      new Set(outcomes.filter((o) => !o.correct).map((o) => o.topicTag))
    );

    setStageCompleted(true);
    onRecordResult(
      stage.id,
      accuracy,
      stars,
      passed,
      stage.xpReward,
      missedTopics,
      stage.coinReward
    );
  };

  const handleReplay = () => {
    setTaskIdx(0);
    setDraft(createInitialDraft(stage.tasks[0]));
    setSubmitted(false);
    setCurrentIsCorrect(false);
    setOutcomes([]);
    setStageCompleted(false);
  };

  if (stageCompleted) {
    const total = outcomes.length;
    const correctCount = outcomes.filter((o) => o.correct).length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const passed = accuracy >= QUEST_CONFIG.passThresholdPct;
    const stars = computeQuestStars(accuracy);

    return (
      <QuestCompletionScreen
        unit={unit}
        stage={stage}
        outcomes={outcomes}
        accuracy={accuracy}
        stars={stars}
        passed={passed}
        xpAwardedThisRun={passed && !alreadyClaimedXpBefore ? stage.xpReward : 0}
        alreadyClaimedXpBefore={alreadyClaimedXpBefore}
        hasNextStage={hasNextStage}
        onUnlockAndNextStage={onUnlockAndNextStage}
        onReplayStage={handleReplay}
        onReturnToQuestMap={onExitToMap}
        onReturnToCurriculum={onReturnToCurriculum}
      />
    );
  }

  if (!currentTask) return null;

  return (
    <div className="space-y-5">
      {/* Focused Challenge Top Control Strip */}
      <div className="rounded-2xl bg-[#0D1415] border border-[rgba(32,201,183,0.24)] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onExitToMap}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A3B1B0] hover:text-[#F5F7F7] transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Exit Stage</span>
          </button>

          <div className="text-xs font-mono font-bold text-[#5EEAD4]">
            Stage {stage.stageNumber} · {stage.displayName}
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <XPReward xp={stage.xpReward} alreadyClaimed={alreadyClaimedXpBefore} />
            <span className="px-2 py-0.5 rounded-full bg-[#142021] border border-[rgba(150,190,185,0.16)] text-[10.5px] text-[#A3B1B0] tabular-nums">
              {mistakeCount} {mistakeCount === 1 ? 'Mistake' : 'Mistakes'}
            </span>
          </div>
        </div>

        {/* Continuous Progress Track */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-[#080D0E] border border-[rgba(150,190,185,0.12)] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-[11px] font-mono text-[#889B9A] tabular-nums shrink-0">
            Task {taskIdx + 1} / {stage.tasks.length}
          </span>
        </div>
      </div>

      {/* Main Centered Interactive Challenge Card */}
      <div className="rounded-3xl bg-[#0D1415] border border-[rgba(150,190,185,0.16)] p-5 sm:p-8 shadow-[0_18px_48px_rgba(0,0,0,0.34)]">
        <ChallengeTask
          task={currentTask}
          draft={draft}
          submitted={submitted}
          onChangeDraft={setDraft}
        />

        {!submitted ? (
          <div className="mt-6 pt-4 border-t border-[rgba(150,190,185,0.1)] flex items-center justify-between gap-3">
            <span className="text-[11px] font-mono text-[#748483]">
              Pass mark: {QUEST_CONFIG.passThresholdPct}% accuracy
            </span>
            <button
              type="button"
              disabled={!isDraftComplete(currentTask, draft)}
              onClick={handleCheck}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] font-display font-bold text-xs sm:text-sm disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-all"
            >
              <ShieldCheck size={15} />
              <span>Check Answer</span>
            </button>
          </div>
        ) : (
          <AnswerFeedback
            isCorrect={currentIsCorrect}
            explanation={currentTask.explanation}
            isLastTask={taskIdx >= stage.tasks.length - 1}
            onContinue={handleContinue}
          />
        )}
      </div>
    </div>
  );
}
