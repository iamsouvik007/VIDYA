import type { OSLessonMeta, OSUnitMeta } from './types';
import { QUEST_UNITS_U01_U03 } from './data/questUnits-u01-u03';
import { QUEST_UNITS_U04_U06 } from './data/questUnits-u04-u06';
import type { QuestStageProgress } from '../../services/learningProgress';

export const QUEST_CONFIG = {
  passThresholdPct: 70,
  twoStarThresholdPct: 85,
  threeStarThresholdPct: 100,
  requireModuleLessonsForQuestUnlock: false,
  stageXpRewards: [50, 75, 100, 125, 200] as const,
  stageCoinRewards: [15, 25, 35, 50, 100] as const,
};

export type QuestStageRole =
  | 'foundation'
  | 'explorer'
  | 'application'
  | 'reasoning'
  | 'mastery';

export type QuestTaskFormat =
  | 'single-choice'
  | 'multiple-select'
  | 'true-false'
  | 'ordering'
  | 'matching'
  | 'diagram-id'
  | 'scenario';

export type QuestDiagramKey =
  | 'os-layers'
  | 'virtual-memory'
  | 'process-states'
  | 'fork-exec'
  | 'scheduler-queues'
  | 'mlfq-queues';

export interface QuestChoiceTask {
  id: string;
  format: 'single-choice' | 'true-false' | 'diagram-id' | 'scenario';
  topicTag: string;
  prompt: string;
  scenarioContext?: string;
  diagramKey?: QuestDiagramKey;
  diagramHighlightSlot?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuestMultiSelectTask {
  id: string;
  format: 'multiple-select';
  topicTag: string;
  prompt: string;
  options: string[];
  correctIndices: number[];
  explanation: string;
}

export interface QuestOrderingTask {
  id: string;
  format: 'ordering';
  topicTag: string;
  prompt: string;
  items: string[];
  correctOrder: number[];
  explanation: string;
}

export interface QuestMatchingTask {
  id: string;
  format: 'matching';
  topicTag: string;
  prompt: string;
  pairs: Array<{ id: string; left: string; right: string }>;
  explanation: string;
}

export type QuestTask =
  | QuestChoiceTask
  | QuestMultiSelectTask
  | QuestOrderingTask
  | QuestMatchingTask;

export interface QuestStageDefinition {
  id: string;
  stageNumber: string;
  displayName: string;
  subtitle: string;
  role: QuestStageRole;
  objective: string;
  topicsCovered: string[];
  estimatedMinutes: number;
  xpReward: number;
  coinReward: number;
  tasks: QuestTask[];
}

export interface KnowledgeQuestUnit {
  unitNumber: string;
  unitId: string;
  questTitle: string;
  subtitle: string;
  stages: QuestStageDefinition[];
}

export const KNOWLEDGE_QUEST_UNITS: KnowledgeQuestUnit[] = [
  ...QUEST_UNITS_U01_U03,
  ...QUEST_UNITS_U04_U06,
];

export type QuestStageState = 'locked' | 'current' | 'completed' | 'perfect';
export type QuestNodeState = QuestStageState;

export interface EvaluatedQuestStage {
  stage: QuestStageDefinition;
  state: QuestStageState;
  progress: QuestStageProgress | undefined;
  unlockRequirementText: string;
  unlockReason: string;
}

export interface EvaluatedQuestUnit {
  unit: KnowledgeQuestUnit;
  moduleUnlocked: boolean;
  completedLessonsInModule: number;
  totalLessonsInModule: number;
  nextIncompleteLesson: OSLessonMeta | null;
  stages: EvaluatedQuestStage[];
  stagesPassedCount: number;
  totalXpEarned: number;
  totalXpPossible: number;
  totalCoinsEarned: number;
  totalCoinsPossible: number;
  totalStarsEarned: number;
  totalStarsPossible: number;
  rank: string;
  isUnitCompleted: boolean;
}

export function computeQuestStars(accuracyPct: number): 0 | 1 | 2 | 3 {
  if (accuracyPct >= QUEST_CONFIG.threeStarThresholdPct) return 3;
  if (accuracyPct >= QUEST_CONFIG.twoStarThresholdPct) return 2;
  if (accuracyPct >= QUEST_CONFIG.passThresholdPct) return 1;
  return 0;
}

export function getQuestUnitForModule(unitId: string): KnowledgeQuestUnit {
  return (
    KNOWLEDGE_QUEST_UNITS.find((u) => u.unitId === unitId) ?? KNOWLEDGE_QUEST_UNITS[0]
  );
}

function getQuestRank(stagesPassed: number, totalStages: number, stars: number): string {
  if (stagesPassed === totalStages && stars >= totalStages * 2.6) {
    return 'Grandmaster';
  }
  if (stagesPassed === totalStages) return 'Kernel Architect';
  if (stagesPassed >= 3) return 'Systems Pathfinder';
  if (stagesPassed >= 1) return 'Quest Apprentice';
  return 'Initiate';
}

export function evaluateModuleQuest(
  unitDef: OSUnitMeta,
  completedLessonIds: string[],
  questProgress: Record<string, QuestStageProgress>
): EvaluatedQuestUnit {
  const questUnit = getQuestUnitForModule(unitDef.id);
  const completedSet = new Set(completedLessonIds);
  const completedLessonsInModule = unitDef.lessons.filter((l) =>
    completedSet.has(l.id)
  ).length;
  const totalLessonsInModule = unitDef.lessons.length;
  const nextIncompleteLesson =
    unitDef.lessons.find((l) => !completedSet.has(l.id)) ?? null;

  const moduleUnlocked = QUEST_CONFIG.requireModuleLessonsForQuestUnlock
    ? completedLessonsInModule >= totalLessonsInModule
    : true;

  let stagesPassedCount = 0;
  let totalXpEarned = 0;
  let totalCoinsEarned = 0;
  let totalStarsEarned = 0;

  const evaluatedStages: EvaluatedQuestStage[] = [];
  let previousPassed = moduleUnlocked;

  for (let i = 0; i < questUnit.stages.length; i++) {
    const stage = questUnit.stages[i];
    const prog = questProgress[stage.id];
    const isPassed = Boolean(prog?.passed);

    let state: QuestStageState = 'locked';
    let unlockRequirementText = '';

    if (isPassed) {
      state = prog?.stars === 3 ? 'perfect' : 'completed';
      stagesPassedCount += 1;
      totalXpEarned += prog?.xpAwarded ? stage.xpReward : 0;
      totalCoinsEarned += prog?.coinsAwarded ? stage.coinReward : 0;
      totalStarsEarned += prog?.stars ?? 0;
      previousPassed = true;
    } else if (previousPassed) {
      state = 'current';
      previousPassed = false;
    } else {
      state = 'locked';
      const prevStage = questUnit.stages[i - 1];
      unlockRequirementText = prevStage
        ? `Complete Stage ${prevStage.stageNumber} (${prevStage.displayName}) with >=${QUEST_CONFIG.passThresholdPct}% accuracy to unlock.`
        : `Unlock ${unitDef.title} to start.`;
    }

    evaluatedStages.push({
      stage,
      state,
      progress: prog,
      unlockRequirementText,
      unlockReason: unlockRequirementText,
    });
  }

  const totalXpPossible = questUnit.stages.reduce((s, st) => s + st.xpReward, 0);
  const totalCoinsPossible = questUnit.stages.reduce((s, st) => s + st.coinReward, 0);
  const totalStarsPossible = questUnit.stages.length * 3;
  const isUnitCompleted = stagesPassedCount === questUnit.stages.length;

  return {
    unit: questUnit,
    moduleUnlocked,
    completedLessonsInModule,
    totalLessonsInModule,
    nextIncompleteLesson,
    stages: evaluatedStages,
    stagesPassedCount,
    totalXpEarned,
    totalXpPossible,
    totalCoinsEarned,
    totalCoinsPossible,
    totalStarsEarned,
    totalStarsPossible,
    rank: getQuestRank(stagesPassedCount, questUnit.stages.length, totalStarsEarned),
    isUnitCompleted,
  };
}

export function evaluateTotalQuestStats(
  units: OSUnitMeta[],
  completedLessonIds: string[],
  questProgress: Record<string, QuestStageProgress>
) {
  let stagesCompleted = 0;
  let totalStages = 0;
  let questXp = 0;
  let questCoins = 0;
  let starsEarned = 0;
  let totalStars = 0;

  for (const unit of units) {
    const evalUnit = evaluateModuleQuest(unit, completedLessonIds, questProgress);
    stagesCompleted += evalUnit.stagesPassedCount;
    totalStages += evalUnit.stages.length;
    questXp += evalUnit.totalXpEarned;
    questCoins += evalUnit.totalCoinsEarned;
    starsEarned += evalUnit.totalStarsEarned;
    totalStars += evalUnit.totalStarsPossible;
  }

  return {
    stagesCompleted,
    totalStages,
    questXp,
    questCoins,
    starsEarned,
    totalStars,
  };
}
