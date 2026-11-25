import React from 'react';
import {
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  GraduationCap,
  Sparkles,
} from 'lucide-react';

export type CalloutVariant =
  | 'concept'
  | 'takeaway'
  | 'warning'
  | 'technical'
  | 'interview'
  | 'example';

interface VariantTheme {
  label: string;
  accentHex: string;
  badgeClass: string;
  surfaceClass: string;
  borderLeftClass: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
}

const CALLOUT_THEMES: Record<CalloutVariant, VariantTheme> = {
  concept: {
    label: 'Core Concept',
    accentHex: '#20C9B7',
    badgeClass: 'bg-[#20C9B7]/14 text-[#5EEAD4] border-[rgba(32,201,183,0.32)]',
    surfaceClass:
      'bg-gradient-to-br from-[#20C9B7]/[0.08] via-[#0D1415] to-[#0B1213] border-y border-r border-y-[rgba(32,201,183,0.18)] border-r-[rgba(32,201,183,0.18)] hover:border-y-[rgba(32,201,183,0.32)]',
    borderLeftClass: 'border-l-[3px] border-l-[#20C9B7]',
    Icon: Lightbulb,
  },
  takeaway: {
    label: 'Key Takeaway',
    accentHex: '#34D399',
    badgeClass: 'bg-[#34D399]/14 text-[#6EE7B7] border-[rgba(52,211,153,0.32)]',
    surfaceClass:
      'bg-gradient-to-br from-[#34D399]/[0.08] via-[#0D1415] to-[#0B1213] border-y border-r border-y-[rgba(52,211,153,0.18)] border-r-[rgba(52,211,153,0.18)] hover:border-y-[rgba(52,211,153,0.32)]',
    borderLeftClass: 'border-l-[3px] border-l-[#34D399]',
    Icon: CheckCircle2,
  },
  warning: {
    label: 'Common Mistake',
    accentHex: '#F87171',
    badgeClass: 'bg-[#F87171]/14 text-[#FCA5A5] border-[rgba(248,113,113,0.32)]',
    surfaceClass:
      'bg-gradient-to-br from-[#F87171]/[0.08] via-[#0D1415] to-[#130D0E] border-y border-r border-y-[rgba(248,113,113,0.2)] border-r-[rgba(248,113,113,0.2)] hover:border-y-[rgba(248,113,113,0.34)]',
    borderLeftClass: 'border-l-[3px] border-l-[#F87171]',
    Icon: AlertTriangle,
  },
  technical: {
    label: 'Technical Insight',
    accentHex: '#A78BFA',
    badgeClass: 'bg-[#A78BFA]/14 text-[#C4B5FD] border-[rgba(167,139,250,0.32)]',
    surfaceClass:
      'bg-gradient-to-br from-[#A78BFA]/[0.08] via-[#0D1415] to-[#100E16] border-y border-r border-y-[rgba(167,139,250,0.2)] border-r-[rgba(167,139,250,0.2)] hover:border-y-[rgba(167,139,250,0.34)]',
    borderLeftClass: 'border-l-[3px] border-l-[#A78BFA]',
    Icon: Cpu,
  },
  interview: {
    label: 'Interview Tip',
    accentHex: '#38BDF8',
    badgeClass: 'bg-[#38BDF8]/14 text-[#7DD3FC] border-[rgba(56,189,248,0.32)]',
    surfaceClass:
      'bg-gradient-to-br from-[#38BDF8]/[0.08] via-[#0D1415] to-[#0B1218] border-y border-r border-y-[rgba(56,189,248,0.2)] border-r-[rgba(56,189,248,0.2)] hover:border-y-[rgba(56,189,248,0.34)]',
    borderLeftClass: 'border-l-[3px] border-l-[#38BDF8]',
    Icon: GraduationCap,
  },
  example: {
    label: 'Real-World Example',
    accentHex: '#F4A261',
    badgeClass: 'bg-[#F4A261]/14 text-[#FCD34D] border-[rgba(244,162,97,0.34)]',
    surfaceClass:
      'bg-gradient-to-br from-[#F4A261]/[0.08] via-[#0D1415] to-[#15110C] border-y border-r border-y-[rgba(244,162,97,0.2)] border-r-[rgba(244,162,97,0.2)] hover:border-y-[rgba(244,162,97,0.34)]',
    borderLeftClass: 'border-l-[3px] border-l-[#F4A261]',
    Icon: Sparkles,
  },
};

export interface LessonCalloutProps {
  variant: CalloutVariant;
  title?: string;
  children: React.ReactNode;
}

/**
 * Colour-coded semantic callout box engineered for effortless visual scanning
 * without sacrificing reading calm on Midnight Teal dark surfaces.
 */
export function LessonCallout({ variant, title, children }: LessonCalloutProps) {
  const theme = CALLOUT_THEMES[variant];
  const Icon = theme.Icon;

  return (
    <aside
      aria-label={title ?? theme.label}
      className={`my-6 rounded-xl p-4 sm:p-5 ${theme.surfaceClass} ${theme.borderLeftClass} shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors duration-200 motion-reduce:transition-none`}
    >
      <div className="flex items-center gap-2 mb-2.5">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10.5px] font-mono font-bold uppercase tracking-wider ${theme.badgeClass}`}
        >
          <Icon size={12.5} />
          <span>{title ?? theme.label}</span>
        </span>
      </div>
      <div className="space-y-2 text-[15px] sm:text-[16px] text-[#E3ECEB] leading-[1.72]">
        {children}
      </div>
    </aside>
  );
}

export function ConceptCard({
  term,
  children,
}: {
  term?: string;
  children: React.ReactNode;
}) {
  return (
    <LessonCallout variant="concept" title={term ? `Core Concept · ${term}` : undefined}>
      {children}
    </LessonCallout>
  );
}

export function TakeawayCard({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <LessonCallout variant="takeaway" title={title ?? 'Key Takeaway'}>
      {children}
    </LessonCallout>
  );
}

export function WarningCallout({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <LessonCallout variant="warning" title={title ?? 'Common Pitfall'}>
      {children}
    </LessonCallout>
  );
}

export function TechnicalInsight({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <LessonCallout variant="technical" title={title ?? 'Architecture & Kernel Detail'}>
      {children}
    </LessonCallout>
  );
}

export function InterviewTip({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <LessonCallout variant="interview" title={title ?? 'Interview Focus'}>
      {children}
    </LessonCallout>
  );
}

export function PracticalExample({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <LessonCallout variant="example" title={title ?? 'Worked Example'}>
      {children}
    </LessonCallout>
  );
}

