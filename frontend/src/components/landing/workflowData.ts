import type { LucideIcon } from 'lucide-react';
import { BookOpen, Code2, Compass, Target, TrendingUp } from 'lucide-react';

export type WorkflowStageId = 'discover' | 'learn' | 'practice' | 'evaluate' | 'improve';

export interface WorkflowStageTheme {
  accentHex: string;
  secondaryHex: string;
  softBg: string;
  borderColor: string;
  glowShadow: string;
  textColor: string;
}

export interface WorkflowStageItem {
  id: WorkflowStageId;
  num: string;
  title: string;
  shortDesc: string;
  description: string;
  outcome: string;
  icon: LucideIcon;
  ctaLabel?: string;
  ctaHref?: string;
  previewBadge: string;
  theme: WorkflowStageTheme;
}

/**
 * Five-stage connected learning journey:
 * Discover (Deep Teal) -> Learn (Electric Turquoise) -> Practice (Cyan) -> Evaluate (Indigo) -> Improve (Violet)
 */
export const WORKFLOW_STAGES: WorkflowStageItem[] = [
  {
    id: 'discover',
    num: '01',
    title: 'Discover',
    shortDesc: 'Map syllabus & prerequisites',
    description:
      'Start with a structured view of the Computer Science syllabus, prerequisite chains, and where to begin.',
    outcome: 'Understand the syllabus, prerequisites and learning direction.',
    icon: Compass,
    ctaLabel: 'Explore OS Syllabus',
    ctaHref: '/learn/operating-systems',
    previewBadge: 'CS-301 Curriculum Live',
    theme: {
      accentHex: '#14B8A6',
      secondaryHex: '#0D9488',
      softBg: 'rgba(13, 148, 136, 0.14)',
      borderColor: 'rgba(20, 184, 166, 0.48)',
      glowShadow: '0 0 28px rgba(20, 184, 166, 0.36)',
      textColor: '#5EEAD4',
    },
  },
  {
    id: 'learn',
    num: '02',
    title: 'Learn',
    shortDesc: 'Visual lessons & diagrams',
    description:
      'Read structured lessons with inline architectural diagrams, worked examples, and distraction-free Book Mode.',
    outcome: 'Build conceptual understanding through structured lessons and diagrams.',
    icon: BookOpen,
    ctaLabel: 'Open Lesson 11',
    ctaHref: '/learn/operating-systems?lesson=os-u02-l11',
    previewBadge: '56 Lessons Active',
    theme: {
      accentHex: '#2DD4BF',
      secondaryHex: '#5EEAD4',
      softBg: 'rgba(45, 212, 191, 0.14)',
      borderColor: 'rgba(45, 212, 191, 0.54)',
      glowShadow: '0 0 30px rgba(45, 212, 191, 0.42)',
      textColor: '#5EEAD4',
    },
  },
  {
    id: 'practice',
    num: '03',
    title: 'Practice',
    shortDesc: 'Simulators, coding & SQL',
    description:
      'Manipulate real CPU schedulers, page replacement labs, and upcoming coding & SQL problem exercises.',
    outcome:
      'Apply concepts through coding challenges, SQL exercises and interactive activities.',
    icon: Code2,
    ctaLabel: 'Try OS Simulator',
    ctaHref: '/learn/operating-systems?lesson=os-u02-l09',
    previewBadge: 'Simulators Live · IDE Preview',
    theme: {
      accentHex: '#22D3EE',
      secondaryHex: '#67E8F9',
      softBg: 'rgba(34, 211, 238, 0.14)',
      borderColor: 'rgba(34, 211, 238, 0.52)',
      glowShadow: '0 0 28px rgba(34, 211, 238, 0.36)',
      textColor: '#67E8F9',
    },
  },
  {
    id: 'evaluate',
    num: '04',
    title: 'Evaluate',
    shortDesc: 'Quizzes, PYQs & Quests',
    description:
      'Validate conceptual accuracy using lesson MCQs, university PYQ answer guides, and staged Unit Knowledge Quests.',
    outcome: 'Identify knowledge gaps through assessments and targeted questions.',
    icon: Target,
    ctaLabel: 'Try Unit Quizzes',
    ctaHref: '/learn/operating-systems?tab=quiz',
    previewBadge: '186 Quiz Items Live',
    theme: {
      accentHex: '#6366F1',
      secondaryHex: '#818CF8',
      softBg: 'rgba(99, 102, 241, 0.16)',
      borderColor: 'rgba(129, 140, 248, 0.54)',
      glowShadow: '0 0 28px rgba(99, 102, 241, 0.38)',
      textColor: '#A5B4FC',
    },
  },
  {
    id: 'improve',
    num: '05',
    title: 'Improve',
    shortDesc: 'Revise gaps & loop forward',
    description:
      'Review missed concepts, drill revision flashcards, and feed progress back into the next learning cycle.',
    outcome: 'Review mistakes, revise weak concepts and choose the next learning activity.',
    icon: TrendingUp,
    ctaLabel: 'View Dashboard',
    ctaHref: '/dashboard',
    previewBadge: 'Revision & Next Steps Live',
    theme: {
      accentHex: '#8B5CF6',
      secondaryHex: '#A78BFA',
      softBg: 'rgba(139, 92, 246, 0.16)',
      borderColor: 'rgba(167, 139, 250, 0.54)',
      glowShadow: '0 0 28px rgba(139, 92, 246, 0.40)',
      textColor: '#C4B5FD',
    },
  },
];
