import type { LucideIcon } from 'lucide-react';
import {
  BookOpen,
  Code2,
  FileText,
  FolderKanban,
  GitBranch,
  GraduationCap,
  Mic,
  Sparkles,
} from 'lucide-react';

export type FeatureId =
  | 'structured-learning'
  | 'coding-practice'
  | 'ai-tutor'
  | 'interview-studio'
  | 'roadmap-builder'
  | 'resume-builder'
  | 'assessments'
  | 'projects';

export type FeatureAvailability = 'active' | 'coming-soon';

export interface FeatureAccentTheme {
  /** Primary hex accent color for subtle glow, icon highlight, and SVG accents */
  accentHex: string;
  /** Secondary hex accent color for subtle dual-tone highlights */
  secondaryHex: string;
  /** Subtle resting border tint */
  borderColor: string;
  /** Elevated border tint on card hover */
  hoverBorderColor: string;
  /** Soft icon container background */
  iconBg: string;
  /** Icon container border */
  iconBorder: string;
  /** Icon color */
  iconColor: string;
  /** Subtle internal card background gradient */
  cardGradient: string;
  /** Subtle hover surface elevation gradient */
  hoverCardGradient: string;
  /** Ambient radial light source behind the main visual demonstration */
  previewGlow: string;
  /** Status badge colors for live features */
  statusPillBg: string;
  statusPillBorder: string;
  statusPillText: string;
  /** Directional arrow button styling */
  arrowBg: string;
  arrowBorder: string;
  arrowColor: string;
}

export interface FeatureBoardItem {
  id: FeatureId;
  title: string;
  description: string;
  icon: LucideIcon;
  availability: FeatureAvailability;
  statusLabel: string;
  href?: string;
  accent: FeatureAccentTheme;
}

/**
 * Eight core VIDYA ecosystem modules ordered cleanly as a 4x2 desktop board:
 * Row 1: Structured Learning, Coding Practice, AI Tutor, Interview Studio
 * Row 2: Roadmap Builder, Resume Builder, Tests & Assessments, Projects
 */
export const FEATURE_BOARD_ITEMS: FeatureBoardItem[] = [
  {
    id: 'structured-learning',
    title: 'Structured Learning',
    description:
      'University-aligned CS lessons with diagrams, simulators, and Book Mode.',
    icon: BookOpen,
    availability: 'active',
    statusLabel: 'Live',
    href: '/learn/operating-systems',
    accent: {
      accentHex: '#14B8A6',
      secondaryHex: '#2DD4BF',
      borderColor: 'rgba(20, 184, 166, 0.24)',
      hoverBorderColor: 'rgba(45, 212, 191, 0.58)',
      iconBg: 'rgba(16, 37, 35, 0.95)',
      iconBorder: 'rgba(45, 212, 191, 0.42)',
      iconColor: '#5EEAD4',
      cardGradient:
        'linear-gradient(180deg, rgba(13, 27, 25, 0.96) 0%, rgba(7, 20, 18, 0.98) 100%)',
      hoverCardGradient:
        'linear-gradient(180deg, rgba(16, 37, 35, 0.98) 0%, rgba(8, 24, 22, 0.99) 100%)',
      previewGlow:
        'radial-gradient(ellipse 85% 75% at 50% 60%, rgba(20, 184, 166, 0.24) 0%, rgba(45, 212, 191, 0.08) 48%, transparent 78%)',
      statusPillBg: 'rgba(20, 184, 166, 0.14)',
      statusPillBorder: 'rgba(45, 212, 191, 0.36)',
      statusPillText: '#5EEAD4',
      arrowBg: 'rgba(16, 37, 35, 0.9)',
      arrowBorder: 'rgba(45, 212, 191, 0.35)',
      arrowColor: '#5EEAD4',
    },
  },
  {
    id: 'coding-practice',
    title: 'Coding Practice',
    description:
      'Solve TypeScript and SQL problems in a dark editor with test checks.',
    icon: Code2,
    availability: 'coming-soon',
    statusLabel: 'Coming Soon',
    accent: {
      accentHex: '#22D3EE',
      secondaryHex: '#0D9488',
      borderColor: 'rgba(34, 211, 238, 0.20)',
      hoverBorderColor: 'rgba(34, 211, 238, 0.50)',
      iconBg: 'rgba(10, 31, 38, 0.95)',
      iconBorder: 'rgba(34, 211, 238, 0.36)',
      iconColor: '#67E8F9',
      cardGradient:
        'linear-gradient(180deg, rgba(10, 24, 30, 0.96) 0%, rgba(6, 15, 20, 0.98) 100%)',
      hoverCardGradient:
        'linear-gradient(180deg, rgba(13, 32, 40, 0.98) 0%, rgba(7, 19, 24, 0.99) 100%)',
      previewGlow:
        'radial-gradient(ellipse 85% 75% at 50% 60%, rgba(34, 211, 238, 0.22) 0%, rgba(13, 148, 136, 0.09) 48%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.72)',
      statusPillBorder: 'rgba(51, 65, 85, 0.7)',
      statusPillText: '#94A3B8',
      arrowBg: 'rgba(12, 24, 32, 0.75)',
      arrowBorder: 'rgba(34, 211, 238, 0.22)',
      arrowColor: '#67E8F9',
    },
  },
  {
    id: 'ai-tutor',
    title: 'AI Tutor',
    description:
      'Context-aware concept guidance linking questions to syllabus lessons.',
    icon: Sparkles,
    availability: 'coming-soon',
    statusLabel: 'Coming Soon',
    accent: {
      accentHex: '#6366F1',
      secondaryHex: '#E879F9',
      borderColor: 'rgba(139, 92, 246, 0.24)',
      hoverBorderColor: 'rgba(139, 92, 246, 0.56)',
      iconBg: 'rgba(24, 22, 54, 0.95)',
      iconBorder: 'rgba(139, 92, 246, 0.42)',
      iconColor: '#E879F9',
      cardGradient:
        'linear-gradient(180deg, rgba(17, 18, 38, 0.96) 0%, rgba(10, 12, 24, 0.98) 100%)',
      hoverCardGradient:
        'linear-gradient(180deg, rgba(22, 23, 48, 0.98) 0%, rgba(12, 14, 28, 0.99) 100%)',
      previewGlow:
        'radial-gradient(ellipse 88% 78% at 50% 62%, rgba(99, 102, 241, 0.28) 0%, rgba(139, 92, 246, 0.16) 44%, rgba(232, 121, 249, 0.08) 64%, transparent 82%)',
      statusPillBg: 'rgba(15, 23, 42, 0.72)',
      statusPillBorder: 'rgba(99, 102, 241, 0.34)',
      statusPillText: '#CBD5E1',
      arrowBg: 'rgba(20, 20, 44, 0.85)',
      arrowBorder: 'rgba(139, 92, 246, 0.28)',
      arrowColor: '#C4B5FD',
    },
  },
  {
    id: 'interview-studio',
    title: 'Interview Studio',
    description:
      'Timed technical interview practice with voice prompts and rubric cues.',
    icon: Mic,
    availability: 'coming-soon',
    statusLabel: 'Coming Soon',
    accent: {
      accentHex: '#60A5FA',
      secondaryHex: '#818CF8',
      borderColor: 'rgba(96, 165, 250, 0.20)',
      hoverBorderColor: 'rgba(129, 140, 248, 0.52)',
      iconBg: 'rgba(17, 25, 48, 0.95)',
      iconBorder: 'rgba(129, 140, 248, 0.38)',
      iconColor: '#93C5FD',
      cardGradient:
        'linear-gradient(180deg, rgba(13, 20, 36, 0.96) 0%, rgba(8, 13, 24, 0.98) 100%)',
      hoverCardGradient:
        'linear-gradient(180deg, rgba(16, 25, 46, 0.98) 0%, rgba(9, 15, 28, 0.99) 100%)',
      previewGlow:
        'radial-gradient(ellipse 85% 75% at 50% 60%, rgba(96, 165, 250, 0.22) 0%, rgba(129, 140, 248, 0.12) 46%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.72)',
      statusPillBorder: 'rgba(51, 65, 85, 0.7)',
      statusPillText: '#94A3B8',
      arrowBg: 'rgba(15, 22, 40, 0.8)',
      arrowBorder: 'rgba(129, 140, 248, 0.24)',
      arrowColor: '#A5B4FC',
    },
  },
  {
    id: 'roadmap-builder',
    title: 'Roadmap Builder',
    description:
      'Dependency-aware skill graphs mapping prerequisites to next milestones.',
    icon: GitBranch,
    availability: 'coming-soon',
    statusLabel: 'Coming Soon',
    accent: {
      accentHex: '#2DD4BF',
      secondaryHex: '#6366F1',
      borderColor: 'rgba(45, 212, 191, 0.20)',
      hoverBorderColor: 'rgba(99, 102, 241, 0.52)',
      iconBg: 'rgba(13, 30, 34, 0.95)',
      iconBorder: 'rgba(45, 212, 191, 0.36)',
      iconColor: '#2DD4BF',
      cardGradient:
        'linear-gradient(180deg, rgba(11, 24, 28, 0.96) 0%, rgba(7, 15, 20, 0.98) 100%)',
      hoverCardGradient:
        'linear-gradient(180deg, rgba(14, 30, 36, 0.98) 0%, rgba(8, 18, 25, 0.99) 100%)',
      previewGlow:
        'radial-gradient(ellipse 85% 75% at 50% 60%, rgba(45, 212, 191, 0.19) 0%, rgba(99, 102, 241, 0.14) 50%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.72)',
      statusPillBorder: 'rgba(51, 65, 85, 0.7)',
      statusPillText: '#94A3B8',
      arrowBg: 'rgba(13, 24, 30, 0.8)',
      arrowBorder: 'rgba(45, 212, 191, 0.24)',
      arrowColor: '#5EEAD4',
    },
  },
  {
    id: 'resume-builder',
    title: 'Resume Builder',
    description:
      'Organize completed CS coursework, projects, and skills into resumes.',
    icon: FileText,
    availability: 'coming-soon',
    statusLabel: 'Coming Soon',
    accent: {
      accentHex: '#8B5CF6',
      secondaryHex: '#94A3B8',
      borderColor: 'rgba(139, 92, 246, 0.20)',
      hoverBorderColor: 'rgba(167, 139, 250, 0.48)',
      iconBg: 'rgba(24, 21, 42, 0.95)',
      iconBorder: 'rgba(139, 92, 246, 0.36)',
      iconColor: '#C4B5FD',
      cardGradient:
        'linear-gradient(180deg, rgba(18, 18, 30, 0.96) 0%, rgba(10, 12, 20, 0.98) 100%)',
      hoverCardGradient:
        'linear-gradient(180deg, rgba(22, 22, 38, 0.98) 0%, rgba(12, 14, 24, 0.99) 100%)',
      previewGlow:
        'radial-gradient(ellipse 85% 75% at 50% 60%, rgba(139, 92, 246, 0.20) 0%, rgba(148, 163, 184, 0.08) 50%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.72)',
      statusPillBorder: 'rgba(51, 65, 85, 0.7)',
      statusPillText: '#94A3B8',
      arrowBg: 'rgba(20, 20, 34, 0.8)',
      arrowBorder: 'rgba(139, 92, 246, 0.24)',
      arrowColor: '#C4B5FD',
    },
  },
  {
    id: 'assessments',
    title: 'Tests & Assessments',
    description:
      'Unit Knowledge Quests, lesson MCQs, and university PYQs with answers.',
    icon: GraduationCap,
    availability: 'active',
    statusLabel: 'Live',
    href: '/learn/operating-systems?tab=quiz',
    accent: {
      accentHex: '#8B5CF6',
      secondaryHex: '#E879F9',
      borderColor: 'rgba(232, 121, 249, 0.22)',
      hoverBorderColor: 'rgba(232, 121, 249, 0.56)',
      iconBg: 'rgba(30, 18, 42, 0.95)',
      iconBorder: 'rgba(232, 121, 249, 0.40)',
      iconColor: '#F0ABFC',
      cardGradient:
        'linear-gradient(180deg, rgba(21, 16, 34, 0.96) 0%, rgba(11, 11, 21, 0.98) 100%)',
      hoverCardGradient:
        'linear-gradient(180deg, rgba(27, 20, 44, 0.98) 0%, rgba(14, 13, 26, 0.99) 100%)',
      previewGlow:
        'radial-gradient(ellipse 85% 75% at 50% 60%, rgba(139, 92, 246, 0.24) 0%, rgba(232, 121, 249, 0.14) 48%, transparent 78%)',
      statusPillBg: 'rgba(232, 121, 249, 0.13)',
      statusPillBorder: 'rgba(232, 121, 249, 0.36)',
      statusPillText: '#F0ABFC',
      arrowBg: 'rgba(30, 18, 42, 0.9)',
      arrowBorder: 'rgba(232, 121, 249, 0.35)',
      arrowColor: '#F0ABFC',
    },
  },
  {
    id: 'projects',
    title: 'Projects',
    description:
      'Milestone-driven engineering builds with task checks and tech tags.',
    icon: FolderKanban,
    availability: 'coming-soon',
    statusLabel: 'Coming Soon',
    accent: {
      accentHex: '#14B8A6',
      secondaryHex: '#22D3EE',
      borderColor: 'rgba(29, 56, 52, 0.9)',
      hoverBorderColor: 'rgba(34, 211, 238, 0.50)',
      iconBg: 'rgba(13, 30, 32, 0.95)',
      iconBorder: 'rgba(20, 184, 166, 0.36)',
      iconColor: '#22D3EE',
      cardGradient:
        'linear-gradient(180deg, rgba(11, 25, 25, 0.96) 0%, rgba(7, 16, 17, 0.98) 100%)',
      hoverCardGradient:
        'linear-gradient(180deg, rgba(14, 32, 32, 0.98) 0%, rgba(8, 20, 22, 0.99) 100%)',
      previewGlow:
        'radial-gradient(ellipse 85% 75% at 50% 60%, rgba(20, 184, 166, 0.21) 0%, rgba(34, 211, 238, 0.10) 48%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.72)',
      statusPillBorder: 'rgba(51, 65, 85, 0.7)',
      statusPillText: '#94A3B8',
      arrowBg: 'rgba(12, 26, 26, 0.8)',
      arrowBorder: 'rgba(34, 211, 238, 0.22)',
      arrowColor: '#5EEAD4',
    },
  },
];
