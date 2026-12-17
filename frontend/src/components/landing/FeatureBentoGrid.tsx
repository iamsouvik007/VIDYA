import React from 'react';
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
import FeatureCard, { type RaycastFeatureItem } from './FeatureCard';

const BENTO_FEATURES: RaycastFeatureItem[] = [
  // Row 1 — Two spacious 6-column showcase cards
  {
    id: 'structured-learning',
    title: 'Structured Learning',
    description:
      'University-aligned Computer Science lessons pairing structured theory, technical diagrams, live simulators, and Book Mode.',
    icon: BookOpen,
    status: 'Active',
    href: '/learn/operating-systems',
    spanClass: 'md:col-span-1 lg:col-span-6',
    widePreview: true,
    accent: {
      accentHex: '#20C9B7',
      iconBoxClass:
        'bg-[#111C32] border-[#20C9B7]/45 text-[#36E0CC] group-hover:border-[#36E0CC]',
      borderHoverClass: 'hover:border-[#20C9B7]/65',
      liveBadgeClass: 'bg-[#20C9B7]/15 border-[#36E0CC]/45 text-[#80E8DA]',
      arrowHoverClass:
        'border-[#334155] bg-[#070B14] text-[#80E8DA] group-hover:border-[#36E0CC] group-hover:bg-[#20C9B7] group-hover:text-[#080D0E]',
      glowGradient:
        'radial-gradient(circle, rgba(32, 201, 183, 0.28) 0%, transparent 70%)',
      previewBorderClass: 'border-[#20C9B7]/28',
      previewBgTint:
        'linear-gradient(180deg, transparent 0%, rgba(32, 201, 183, 0.05) 100%)',
    },
  },
  {
    id: 'ai-tutor',
    title: 'AI Tutor',
    description:
      'Context-aware concept guidance connecting student questions directly to visual explanations and relevant syllabus modules.',
    icon: Sparkles,
    status: 'Coming Soon',
    spanClass: 'md:col-span-1 lg:col-span-6',
    widePreview: true,
    accent: {
      accentHex: '#818CF8',
      iconBoxClass:
        'bg-[#131836] border-[#818CF8]/45 text-[#F472B6] group-hover:border-[#F472B6]/70',
      borderHoverClass: 'hover:border-[#818CF8]/60',
      liveBadgeClass: 'bg-[#818CF8]/15 border-[#818CF8]/40 text-[#C7D2FE]',
      arrowHoverClass:
        'border-[#1E293B] bg-[#070B14]/85 text-[#818CF8] group-hover:border-[#818CF8]/60 group-hover:text-[#F9A8D4]',
      glowGradient:
        'radial-gradient(circle, rgba(129, 140, 248, 0.28) 0%, rgba(244, 114, 182, 0.16) 45%, transparent 72%)',
      previewBorderClass: 'border-[#818CF8]/26',
      previewBgTint:
        'linear-gradient(180deg, transparent 0%, rgba(129, 140, 248, 0.06) 100%)',
    },
  },

  // Row 2 — Three cohesive 4-column feature cards
  {
    id: 'coding-practice',
    title: 'Coding Practice',
    description:
      'Solve algorithms and SQL problems in a clean dark editor with execution output checks.',
    icon: Code2,
    status: 'Coming Soon',
    spanClass: 'md:col-span-1 lg:col-span-4',
    accent: {
      accentHex: '#38BDF8',
      iconBoxClass:
        'bg-[#0D1B2E] border-[#38BDF8]/40 text-[#38BDF8] group-hover:border-[#38BDF8]',
      borderHoverClass: 'hover:border-[#38BDF8]/55',
      liveBadgeClass: 'bg-[#38BDF8]/15 border-[#38BDF8]/40 text-[#7DD3FC]',
      arrowHoverClass:
        'border-[#1E293B] bg-[#070B14]/85 text-[#64748B] group-hover:border-[#38BDF8]/55 group-hover:text-[#7DD3FC]',
      glowGradient:
        'radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, transparent 70%)',
      previewBorderClass: 'border-[#38BDF8]/25',
      previewBgTint:
        'linear-gradient(180deg, transparent 0%, rgba(56, 189, 248, 0.05) 100%)',
    },
  },
  {
    id: 'interview-studio',
    title: 'Interview Studio',
    description:
      'Timed systems and CS interview simulations with voice rhythm and rubric evaluation.',
    icon: Mic,
    status: 'Coming Soon',
    spanClass: 'md:col-span-1 lg:col-span-4',
    accent: {
      accentHex: '#818CF8',
      iconBoxClass:
        'bg-[#111936] border-[#818CF8]/40 text-[#A5B4FC] group-hover:border-[#818CF8]',
      borderHoverClass: 'hover:border-[#818CF8]/55',
      liveBadgeClass: 'bg-[#818CF8]/15 border-[#818CF8]/40 text-[#C7D2FE]',
      arrowHoverClass:
        'border-[#1E293B] bg-[#070B14]/85 text-[#64748B] group-hover:border-[#818CF8]/55 group-hover:text-[#C7D2FE]',
      glowGradient:
        'radial-gradient(circle, rgba(129, 140, 248, 0.26) 0%, transparent 70%)',
      previewBorderClass: 'border-[#818CF8]/24',
      previewBgTint:
        'linear-gradient(180deg, transparent 0%, rgba(129, 140, 248, 0.05) 100%)',
    },
  },
  {
    id: 'roadmap-builder',
    title: 'Roadmap Builder',
    description:
      'Dependency-aware learning graphs mapping core prerequisites to advanced milestones.',
    icon: GitBranch,
    status: 'Coming Soon',
    spanClass: 'md:col-span-1 lg:col-span-4',
    accent: {
      accentHex: '#22D3EE',
      iconBoxClass:
        'bg-[#0D1E2E] border-[#22D3EE]/38 text-[#67E8F9] group-hover:border-[#22D3EE]',
      borderHoverClass: 'hover:border-[#22D3EE]/55',
      liveBadgeClass: 'bg-[#22D3EE]/15 border-[#22D3EE]/40 text-[#A5F3FC]',
      arrowHoverClass:
        'border-[#1E293B] bg-[#070B14]/85 text-[#64748B] group-hover:border-[#22D3EE]/55 group-hover:text-[#67E8F9]',
      glowGradient:
        'radial-gradient(circle, rgba(34, 211, 238, 0.25) 0%, transparent 70%)',
      previewBorderClass: 'border-[#22D3EE]/24',
      previewBgTint:
        'linear-gradient(180deg, transparent 0%, rgba(34, 211, 238, 0.045) 100%)',
    },
  },

  // Row 3 — Three cohesive 4-column feature cards
  {
    id: 'resume-builder',
    title: 'Resume Builder',
    description:
      'Organize completed coursework, projects, and technical proficiencies into structured resumes.',
    icon: FileText,
    status: 'Coming Soon',
    spanClass: 'md:col-span-1 lg:col-span-4',
    accent: {
      accentHex: '#A78BFA',
      iconBoxClass:
        'bg-[#171530] border-[#A78BFA]/40 text-[#C4B5FD] group-hover:border-[#A78BFA]',
      borderHoverClass: 'hover:border-[#A78BFA]/55',
      liveBadgeClass: 'bg-[#A78BFA]/15 border-[#A78BFA]/40 text-[#DDD6FE]',
      arrowHoverClass:
        'border-[#1E293B] bg-[#070B14]/85 text-[#64748B] group-hover:border-[#A78BFA]/55 group-hover:text-[#C4B5FD]',
      glowGradient:
        'radial-gradient(circle, rgba(167, 139, 250, 0.25) 0%, transparent 70%)',
      previewBorderClass: 'border-[#A78BFA]/24',
      previewBgTint:
        'linear-gradient(180deg, transparent 0%, rgba(167, 139, 250, 0.05) 100%)',
    },
  },
  {
    id: 'assessments',
    title: 'Tests & Assessments',
    description:
      'Unit Knowledge Quests, lesson MCQs, and university PYQs with instant answer explanations.',
    icon: GraduationCap,
    status: 'Active',
    href: '/learn/operating-systems?tab=quiz',
    spanClass: 'md:col-span-1 lg:col-span-4',
    accent: {
      accentHex: '#F472B6',
      iconBoxClass:
        'bg-[#1F1224] border-[#F472B6]/45 text-[#F472B6] group-hover:border-[#F9A8D4]',
      borderHoverClass: 'hover:border-[#F472B6]/60',
      liveBadgeClass: 'bg-[#F472B6]/15 border-[#F472B6]/45 text-[#F9A8D4]',
      arrowHoverClass:
        'border-[#334155] bg-[#070B14] text-[#F9A8D4] group-hover:border-[#F472B6] group-hover:bg-[#F472B6] group-hover:text-[#070B14]',
      glowGradient:
        'radial-gradient(circle, rgba(244, 114, 182, 0.28) 0%, transparent 70%)',
      previewBorderClass: 'border-[#F472B6]/26',
      previewBgTint:
        'linear-gradient(180deg, transparent 0%, rgba(244, 114, 182, 0.055) 100%)',
    },
  },
  {
    id: 'projects',
    title: 'Projects',
    description:
      'Milestone-driven engineering builds with stack verification and architecture checkpoints.',
    icon: FolderKanban,
    status: 'Coming Soon',
    spanClass: 'md:col-span-1 lg:col-span-4',
    accent: {
      accentHex: '#20C9B7',
      iconBoxClass:
        'bg-[#111C32] border-[#20C9B7]/45 text-[#5EEAD4] group-hover:border-[#36E0CC]',
      borderHoverClass: 'hover:border-[#20C9B7]/60',
      liveBadgeClass: 'bg-[#20C9B7]/15 border-[#36E0CC]/40 text-[#80E8DA]',
      arrowHoverClass:
        'border-[#1E293B] bg-[#070B14]/85 text-[#64748B] group-hover:border-[#20C9B7]/55 group-hover:text-[#80E8DA]',
      glowGradient:
        'radial-gradient(circle, rgba(32, 201, 183, 0.26) 0%, transparent 70%)',
      previewBorderClass: 'border-[#20C9B7]/24',
      previewBgTint:
        'linear-gradient(180deg, transparent 0%, rgba(32, 201, 183, 0.045) 100%)',
    },
  },
];

export default function FeatureBentoGrid() {
  return (
    <section
      id="features"
      className="py-24 sm:py-32 relative bg-[#070B14] border-t border-[#1E293B] scroll-mt-28 overflow-x-clip"
    >
      {/* Top Teal Radial Glow in Background Layer */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[960px] h-[380px] rounded-full blur-[130px] opacity-16 z-0"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(32, 201, 183, 0.34) 0%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Side Edge Vignette on Background Layer Only */}
      <div className="lp-edge-vignette pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Vercel-Inspired Editorial Header */}
        <div className="max-w-3xl space-y-4 mb-12 sm:mb-16">
          <p className="text-[11px] font-mono tracking-[0.16em] uppercase text-[#36E0CC]">
            The VIDYA Ecosystem
          </p>

          <h2
            className="font-display font-bold text-[#F8FAFC] tracking-[-0.035em] leading-[1.04]"
            style={{ fontSize: 'clamp(2.3rem, 4.1vw, 3.5rem)' }}
          >
            Everything you need{' '}
            <span className="text-[#36E0CC]">to grow.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl">
            From mastering computer science fundamentals to developing career-ready skills, everything comes together in one learning ecosystem.
          </p>
        </div>

        {/* Complete 12-Column Editorial Grid — All 8 Feature Cards Visible Together */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 items-stretch">
          {BENTO_FEATURES.map((feature) => (
            <div key={feature.id} className={feature.spanClass}>
              <FeatureCard feature={feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
