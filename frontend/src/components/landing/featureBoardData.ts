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
  headingHex: string;
  iconHex: string;
  iconBg: string;
  iconBorder: string;
  borderColor: string;
  hoverBorderColor: string;
  cardGradient: string;
  hoverCardGradient: string;
  previewGlow: string;
  statusPillBg: string;
  statusPillBorder: string;
  statusPillText: string;
  statusDotHex: string;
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
  bentoSize: 'wide' | 'standard';
  accent: FeatureAccentTheme;
}

/**
 * 8-card VIDYA Bento Board in 2 + 3 + 3 composition (Midnight Spectrum):
 * Row 1 (2 wide cards): Structured Learning (Electric Blue), AI Tutor (Violet)
 * Row 2 (3 cards): Coding Practice (Cyan), Interview Studio (Indigo), Roadmap Builder (Blue)
 * Row 3 (3 cards): Resume Builder (Soft Blue), Tests & Assessments (Pink), Projects (Emerald)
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
      headingHex: '#60A5FA',
      iconHex: '#60A5FA',
      iconBg: 'rgba(23, 35, 56, 0.8)',
      iconBorder: 'rgba(59, 130, 246, 0.36)',
      borderColor: 'rgba(59, 130, 246, 0.25)',
      hoverBorderColor: 'rgba(96, 165, 250, 0.5)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 80% 72% at 50% 60%, rgba(59, 130, 246, 0.16) 0%, rgba(37, 99, 235, 0.06) 50%, transparent 78%)',
      statusPillBg: 'rgba(59, 130, 246, 0.12)',
      statusPillBorder: 'rgba(96, 165, 250, 0.32)',
      statusPillText: '#93C5FD',
      statusDotHex: '#3B82F6',
      arrowBg: 'rgba(23, 35, 56, 0.8)',
      arrowBorder: 'rgba(59, 130, 246, 0.34)',
      arrowColor: '#60A5FA',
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
      iconBg: 'rgba(30, 27, 56, 0.78)',
      iconBorder: 'rgba(139, 92, 246, 0.34)',
      borderColor: 'rgba(139, 92, 246, 0.25)',
      hoverBorderColor: 'rgba(167, 139, 250, 0.48)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 82% 72% at 50% 60%, rgba(139, 92, 246, 0.18) 0%, rgba(99, 102, 241, 0.09) 48%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.65)',
      statusPillBorder: 'rgba(139, 92, 246, 0.28)',
      statusPillText: '#CBD5E1',
      statusDotHex: '#A78BFA',
      arrowBg: 'rgba(27, 24, 50, 0.76)',
      arrowBorder: 'rgba(139, 92, 246, 0.30)',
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
      headingHex: '#22D3EE',
      iconHex: '#22D3EE',
      iconBg: 'rgba(15, 31, 46, 0.78)',
      iconBorder: 'rgba(34, 211, 238, 0.32)',
      borderColor: 'rgba(34, 211, 238, 0.23)',
      hoverBorderColor: 'rgba(34, 211, 238, 0.46)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 80% 72% at 50% 60%, rgba(34, 211, 238, 0.15) 0%, rgba(59, 130, 246, 0.06) 50%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.65)',
      statusPillBorder: 'rgba(34, 211, 238, 0.26)',
      statusPillText: '#CBD5E1',
      statusDotHex: '#22D3EE',
      arrowBg: 'rgba(15, 31, 46, 0.76)',
      arrowBorder: 'rgba(34, 211, 238, 0.28)',
      arrowColor: '#22D3EE',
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
      iconBg: 'rgba(22, 26, 54, 0.78)',
      iconBorder: 'rgba(99, 102, 241, 0.34)',
      borderColor: 'rgba(99, 102, 241, 0.24)',
      hoverBorderColor: 'rgba(129, 140, 248, 0.48)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 80% 72% at 50% 60%, rgba(99, 102, 241, 0.17) 0%, rgba(59, 130, 246, 0.08) 48%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.65)',
      statusPillBorder: 'rgba(99, 102, 241, 0.28)',
      statusPillText: '#CBD5E1',
      statusDotHex: '#818CF8',
      arrowBg: 'rgba(22, 26, 54, 0.76)',
      arrowBorder: 'rgba(99, 102, 241, 0.30)',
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
      headingHex: '#60A5FA',
      iconHex: '#3B82F6',
      iconBg: 'rgba(18, 29, 50, 0.78)',
      iconBorder: 'rgba(59, 130, 246, 0.32)',
      borderColor: 'rgba(59, 130, 246, 0.23)',
      hoverBorderColor: 'rgba(96, 165, 250, 0.46)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 80% 72% at 50% 60%, rgba(59, 130, 246, 0.15) 0%, rgba(34, 211, 238, 0.06) 50%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.65)',
      statusPillBorder: 'rgba(59, 130, 246, 0.26)',
      statusPillText: '#CBD5E1',
      statusDotHex: '#3B82F6',
      arrowBg: 'rgba(18, 29, 50, 0.76)',
      arrowBorder: 'rgba(59, 130, 246, 0.28)',
      arrowColor: '#60A5FA',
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
      headingHex: '#93C5FD',
      iconHex: '#93C5FD',
      iconBg: 'rgba(22, 30, 48, 0.78)',
      iconBorder: 'rgba(147, 197, 253, 0.3)',
      borderColor: 'rgba(147, 197, 253, 0.22)',
      hoverBorderColor: 'rgba(147, 197, 253, 0.44)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 80% 72% at 50% 60%, rgba(147, 197, 253, 0.13) 0%, rgba(59, 130, 246, 0.05) 50%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.65)',
      statusPillBorder: 'rgba(147, 197, 253, 0.24)',
      statusPillText: '#CBD5E1',
      statusDotHex: '#93C5FD',
      arrowBg: 'rgba(22, 30, 48, 0.76)',
      arrowBorder: 'rgba(147, 197, 253, 0.26)',
      arrowColor: '#93C5FD',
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
      headingHex: '#F472B6',
      iconHex: '#F472B6',
      iconBg: 'rgba(42, 20, 38, 0.78)',
      iconBorder: 'rgba(236, 72, 153, 0.34)',
      borderColor: 'rgba(236, 72, 153, 0.24)',
      hoverBorderColor: 'rgba(244, 114, 182, 0.48)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 80% 72% at 50% 60%, rgba(236, 72, 153, 0.15) 0%, rgba(139, 92, 246, 0.08) 48%, transparent 78%)',
      statusPillBg: 'rgba(236, 72, 153, 0.12)',
      statusPillBorder: 'rgba(244, 114, 182, 0.32)',
      statusPillText: '#FBCFE8',
      statusDotHex: '#EC4899',
      arrowBg: 'rgba(42, 20, 38, 0.76)',
      arrowBorder: 'rgba(236, 72, 153, 0.32)',
      arrowColor: '#F472B6',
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
      headingHex: '#34D399',
      iconHex: '#34D399',
      iconBg: 'rgba(15, 32, 30, 0.78)',
      iconBorder: 'rgba(52, 211, 153, 0.32)',
      borderColor: 'rgba(52, 211, 153, 0.22)',
      hoverBorderColor: 'rgba(52, 211, 153, 0.44)',
      cardGradient: 'transparent',
      hoverCardGradient: 'transparent',
      previewGlow:
        'radial-gradient(ellipse 80% 72% at 50% 60%, rgba(52, 211, 153, 0.14) 0%, rgba(34, 197, 94, 0.05) 48%, transparent 78%)',
      statusPillBg: 'rgba(15, 23, 42, 0.65)',
      statusPillBorder: 'rgba(52, 211, 153, 0.26)',
      statusPillText: '#CBD5E1',
      statusDotHex: '#34D399',
      arrowBg: 'rgba(15, 32, 30, 0.76)',
      arrowBorder: 'rgba(52, 211, 153, 0.28)',
      arrowColor: '#34D399',
    },
  },
];
