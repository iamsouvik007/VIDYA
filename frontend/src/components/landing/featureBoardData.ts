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
  | 'ai-tutor'
  | 'coding-practice'
  | 'interview-studio'
  | 'roadmap-builder'
  | 'resume-builder'
  | 'assessments'
  | 'projects';

export type FeatureAvailability = 'active' | 'coming-soon';

export interface FeatureAccentTheme {
  /** Coordinated card heading & primary feature accent hex */
  headingHex: string;
  /** Icon glyph color */
  iconHex: string;
  /** Icon box background & border */
  iconBg: string;
  iconBorder: string;
  /** Card border resting & hover colors */
  borderColor: string;
  hoverBorderColor: string;
  /** Card dark teal-tinted base & hover surfaces */
  cardGradient: string;
  hoverCardGradient: string;
  /** Gentle ambient light behind the product preview */
  previewGlow: string;
  /** Status badge colors */
  statusPillBg: string;
  statusPillBorder: string;
  statusPillText: string;
  statusDotHex: string;
  /** Directional arrow control colors */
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
  /** Row 1 spans 6 cols (2 wide cards); Rows 2 & 3 span 4 cols (3 cards each) */
  bentoSize: 'wide' | 'standard';
  accent: FeatureAccentTheme;
}

/**
 * 8-card VIDYA Bento Board in 2 + 3 + 3 composition:
 * Row 1 (2 wide cards): Structured Learning, AI Tutor
 * Row 2 (3 cards): Coding Practice, Interview Studio, Roadmap Builder
 * Row 3 (3 cards): Resume Builder, Tests & Assessments, Projects
 */
export const FEATURE_BOARD_ITEMS: FeatureBoardItem[] = [
  {
    id: 'structured-learning',
    title: 'Structured Learning',
    description:
      'University-aligned Computer Science lessons pairing structured theory, technical diagrams, live simulators, and Book Mode.',
    icon: BookOpen,
    availability: 'active',
    statusLabel: 'Available Now',
    href: '/learn/operating-systems',
    bentoSize: 'wide',
    accent: {
      headingHex: '#2DD4BF',
      iconHex: '#2DD4BF',
      iconBg: 'rgba(13, 34, 32, 0.72)',
      iconBorder: 'rgba(45, 212, 191, 0.34)',
      borderColor: 'rgba(45, 212, 191, 0.25)',
      hoverBorderColor: 'rgba(45, 212, 191, 0.48)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 80% 72% at 50% 60%, rgba(45, 212, 191, 0.16) 0%, rgba(20, 184, 166, 0.05) 50%, transparent 78%)',
      statusPillBg: 'rgba(45, 212, 191, 0.10)',
      statusPillBorder: 'rgba(45, 212, 191, 0.30)',
      statusPillText: '#5EEAD4',
      statusDotHex: '#2DD4BF',
      arrowBg: 'rgba(13, 34, 32, 0.72)',
      arrowBorder: 'rgba(45, 212, 191, 0.32)',
      arrowColor: '#2DD4BF',
    },
  },
  {
    id: 'ai-tutor',
    title: 'AI Tutor',
    description:
      'Context-aware concept guidance connecting student questions directly to visual explanations and relevant syllabus modules.',
    icon: Sparkles,
    availability: 'coming-soon',
    statusLabel: 'Coming Soon',
    bentoSize: 'wide',
    accent: {
      headingHex: '#A78BFA',
      iconHex: '#A78BFA',
      iconBg: 'rgba(24, 23, 46, 0.68)',
      iconBorder: 'rgba(167, 139, 250, 0.32)',
      borderColor: 'rgba(167, 139, 250, 0.24)',
      hoverBorderColor: 'rgba(167, 139, 250, 0.46)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 82% 72% at 50% 60%, rgba(167, 139, 250, 0.18) 0%, rgba(99, 102, 241, 0.09) 48%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.56)',
      statusPillBorder: 'rgba(167, 139, 250, 0.26)',
      statusPillText: '#CBD5E1',
      statusDotHex: '#A78BFA',
      arrowBg: 'rgba(22, 22, 42, 0.68)',
      arrowBorder: 'rgba(167, 139, 250, 0.28)',
      arrowColor: '#A78BFA',
    },
  },
  {
    id: 'coding-practice',
    title: 'Coding Practice',
    description:
      'Solve algorithms and SQL problems in a clean dark editor with instant test output checks.',
    icon: Code2,
    availability: 'coming-soon',
    statusLabel: 'Coming Soon',
    bentoSize: 'standard',
    accent: {
      headingHex: '#38BDF8',
      iconHex: '#38BDF8',
      iconBg: 'rgba(12, 30, 42, 0.68)',
      iconBorder: 'rgba(56, 189, 248, 0.32)',
      borderColor: 'rgba(56, 189, 248, 0.23)',
      hoverBorderColor: 'rgba(56, 189, 248, 0.46)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 80% 72% at 50% 60%, rgba(56, 189, 248, 0.16) 0%, rgba(13, 148, 136, 0.05) 50%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.56)',
      statusPillBorder: 'rgba(56, 189, 248, 0.26)',
      statusPillText: '#CBD5E1',
      statusDotHex: '#38BDF8',
      arrowBg: 'rgba(12, 28, 38, 0.68)',
      arrowBorder: 'rgba(56, 189, 248, 0.28)',
      arrowColor: '#38BDF8',
    },
  },
  {
    id: 'interview-studio',
    title: 'Interview Studio',
    description:
      'Timed systems and CS interview simulations with voice pacing and rubric evaluation.',
    icon: Mic,
    availability: 'coming-soon',
    statusLabel: 'Coming Soon',
    bentoSize: 'standard',
    accent: {
      headingHex: '#818CF8',
      iconHex: '#818CF8',
      iconBg: 'rgba(20, 24, 50, 0.68)',
      iconBorder: 'rgba(129, 140, 248, 0.32)',
      borderColor: 'rgba(129, 140, 248, 0.24)',
      hoverBorderColor: 'rgba(129, 140, 248, 0.48)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 80% 72% at 50% 60%, rgba(129, 140, 248, 0.17) 0%, rgba(56, 189, 248, 0.08) 48%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.56)',
      statusPillBorder: 'rgba(129, 140, 248, 0.26)',
      statusPillText: '#CBD5E1',
      statusDotHex: '#818CF8',
      arrowBg: 'rgba(18, 22, 46, 0.68)',
      arrowBorder: 'rgba(129, 140, 248, 0.28)',
      arrowColor: '#818CF8',
    },
  },
  {
    id: 'roadmap-builder',
    title: 'Roadmap Builder',
    description:
      'Dependency-aware learning graphs mapping core prerequisites to advanced milestones.',
    icon: GitBranch,
    availability: 'coming-soon',
    statusLabel: 'Coming Soon',
    bentoSize: 'standard',
    accent: {
      headingHex: '#22D3EE',
      iconHex: '#22D3EE',
      iconBg: 'rgba(11, 32, 38, 0.68)',
      iconBorder: 'rgba(34, 211, 238, 0.32)',
      borderColor: 'rgba(34, 211, 238, 0.23)',
      hoverBorderColor: 'rgba(34, 211, 238, 0.46)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 80% 72% at 50% 60%, rgba(34, 211, 238, 0.16) 0%, rgba(20, 184, 166, 0.05) 50%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.56)',
      statusPillBorder: 'rgba(34, 211, 238, 0.26)',
      statusPillText: '#CBD5E1',
      statusDotHex: '#22D3EE',
      arrowBg: 'rgba(11, 30, 36, 0.68)',
      arrowBorder: 'rgba(34, 211, 238, 0.28)',
      arrowColor: '#22D3EE',
    },
  },
  {
    id: 'resume-builder',
    title: 'Resume Builder',
    description:
      'Organize completed coursework, projects, and technical proficiencies into structured resumes.',
    icon: FileText,
    availability: 'coming-soon',
    statusLabel: 'Coming Soon',
    bentoSize: 'standard',
    accent: {
      headingHex: '#C4B5FD',
      iconHex: '#C4B5FD',
      iconBg: 'rgba(24, 22, 42, 0.68)',
      iconBorder: 'rgba(196, 181, 253, 0.32)',
      borderColor: 'rgba(196, 181, 253, 0.22)',
      hoverBorderColor: 'rgba(196, 181, 253, 0.45)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 80% 72% at 50% 60%, rgba(196, 181, 253, 0.15) 0%, rgba(148, 163, 184, 0.05) 50%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.56)',
      statusPillBorder: 'rgba(196, 181, 253, 0.26)',
      statusPillText: '#CBD5E1',
      statusDotHex: '#C4B5FD',
      arrowBg: 'rgba(22, 22, 38, 0.68)',
      arrowBorder: 'rgba(196, 181, 253, 0.26)',
      arrowColor: '#C4B5FD',
    },
  },
  {
    id: 'assessments',
    title: 'Tests & Assessments',
    description:
      'Unit Knowledge Quests, lesson MCQs, and university PYQs with instant answer explanations.',
    icon: GraduationCap,
    availability: 'active',
    statusLabel: 'Available Now',
    href: '/learn/operating-systems?tab=quiz',
    bentoSize: 'standard',
    accent: {
      headingHex: '#E879F9',
      iconHex: '#E879F9',
      iconBg: 'rgba(34, 18, 42, 0.72)',
      iconBorder: 'rgba(232, 121, 249, 0.34)',
      borderColor: 'rgba(232, 121, 249, 0.24)',
      hoverBorderColor: 'rgba(232, 121, 249, 0.48)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 80% 72% at 50% 60%, rgba(232, 121, 249, 0.16) 0%, rgba(139, 92, 246, 0.08) 48%, transparent 78%)',
      statusPillBg: 'rgba(232, 121, 249, 0.10)',
      statusPillBorder: 'rgba(232, 121, 249, 0.30)',
      statusPillText: '#F5D0FE',
      statusDotHex: '#E879F9',
      arrowBg: 'rgba(34, 18, 42, 0.72)',
      arrowBorder: 'rgba(232, 121, 249, 0.32)',
      arrowColor: '#E879F9',
    },
  },
  {
    id: 'projects',
    title: 'Projects',
    description:
      'Milestone-driven engineering builds with stack verification and architecture checkpoints.',
    icon: FolderKanban,
    availability: 'coming-soon',
    statusLabel: 'Coming Soon',
    bentoSize: 'standard',
    accent: {
      headingHex: '#5EEAD4',
      iconHex: '#5EEAD4',
      iconBg: 'rgba(13, 33, 31, 0.68)',
      iconBorder: 'rgba(94, 234, 212, 0.32)',
      borderColor: 'rgba(94, 234, 212, 0.23)',
      hoverBorderColor: 'rgba(94, 234, 212, 0.46)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 80% 72% at 50% 60%, rgba(94, 234, 212, 0.16) 0%, rgba(20, 184, 166, 0.06) 48%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.56)',
      statusPillBorder: 'rgba(94, 234, 212, 0.26)',
      statusPillText: '#CBD5E1',
      statusDotHex: '#5EEAD4',
      arrowBg: 'rgba(12, 32, 30, 0.68)',
      arrowBorder: 'rgba(94, 234, 212, 0.28)',
      arrowColor: '#5EEAD4',
    },
  },
];
