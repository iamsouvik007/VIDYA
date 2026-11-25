import { Compass, BookOpen, Code2, TrendingUp } from 'lucide-react';

export type JourneyStageId = 'discover' | 'learn' | 'practice' | 'improve';

export interface JourneyStageConfig {
  id: JourneyStageId;
  step: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  accent: string;
  accentSoft: string;
  borderAccent: string;
  icon: typeof Compass;
}

/**
 * Semantic Stage Color Mapping:
 * 01 DISCOVER -> Violet (#A78BFA) — AI assessment & baseline knowledge
 * 02 LEARN    -> Teal   (#20C9B7) — Brand courses, modules & learning progression
 * 03 PRACTICE -> Blue   (#38BDF8) — Coding, SQL & problem-solving
 * 04 IMPROVE  -> Green  (#34D399) — Evaluation, revision & mastery
 */
export const JOURNEY_STAGES: JourneyStageConfig[] = [
  {
    id: 'discover',
    step: '01',
    title: 'DISCOVER',
    shortLabel: 'AI Assessment',
    subtitle: 'Baseline Skill & Gap Mapping',
    description:
      'Calibrate your current mastery across core CS domains and isolate conceptual blind spots before studying.',
    accent: '#A78BFA',
    accentSoft: 'rgba(167, 139, 250, 0.14)',
    borderAccent: 'rgba(167, 139, 250, 0.45)',
    icon: Compass,
  },
  {
    id: 'learn',
    step: '02',
    title: 'LEARN',
    shortLabel: 'Guided Modules',
    subtitle: 'Structured Courses & Roadmaps',
    description:
      'Progress through structured systems modules and interactive concept explainers prioritized by your roadmap.',
    accent: '#20C9B7',
    accentSoft: 'rgba(32, 201, 183, 0.14)',
    borderAccent: 'rgba(32, 201, 183, 0.45)',
    icon: BookOpen,
  },
  {
    id: 'practice',
    step: '03',
    title: 'PRACTICE',
    shortLabel: 'Code & SQL Labs',
    subtitle: 'Execution Benchmarks & Challenges',
    description:
      'Turn mental models into working systems code with deterministic test suites and SQL query plans.',
    accent: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    borderAccent: 'rgba(56, 189, 248, 0.45)',
    icon: Code2,
  },
  {
    id: 'improve',
    step: '04',
    title: 'IMPROVE',
    shortLabel: 'Mastery Telemetry',
    subtitle: 'Retention & Targeted Revision',
    description:
      'Track retention decay, reinforce fragile topics with micro-drills, and feed mastery signals back into learning.',
    accent: '#34D399',
    accentSoft: 'rgba(52, 211, 153, 0.14)',
    borderAccent: 'rgba(52, 211, 153, 0.45)',
    icon: TrendingUp,
  },
];
