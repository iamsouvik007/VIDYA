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
    badgeClass: 'text-[#5EEAD4]',
    surfaceClass: 'bg-[#090C0D] border border-white/[0.07] hover:border-white/[0.12]',
    borderLeftClass: 'border-l-2 border-l-[#20C9B7]',
    Icon: Lightbulb,
  },
  takeaway: {
    label: 'Key Takeaway',
    accentHex: '#34D399',
    badgeClass: 'text-[#6EE7B7]',
    surfaceClass: 'bg-[#090C0D] border border-white/[0.07] hover:border-white/[0.12]',
    borderLeftClass: 'border-l-2 border-l-[#34D399]',
    Icon: CheckCircle2,
  },
  warning: {
    label: 'Common Mistake',
    accentHex: '#F87171',
    badgeClass: 'text-[#FCA5A5]',
    surfaceClass: 'bg-[#090C0D] border border-white/[0.07] hover:border-white/[0.12]',
    borderLeftClass: 'border-l-2 border-l-[#F87171]',
    Icon: AlertTriangle,
  },
  technical: {
    label: 'Technical Insight',
    accentHex: '#A78BFA',
    badgeClass: 'text-[#C4B5FD]',
    surfaceClass: 'bg-[#090C0D] border border-white/[0.07] hover:border-white/[0.12]',
    borderLeftClass: 'border-l-2 border-l-[#A78BFA]',
    Icon: Cpu,
  },
  interview: {
    label: 'Interview Tip',
    accentHex: '#38BDF8',
    badgeClass: 'text-[#7DD3FC]',
    surfaceClass: 'bg-[#090C0D] border border-white/[0.07] hover:border-white/[0.12]',
    borderLeftClass: 'border-l-2 border-l-[#38BDF8]',
    Icon: GraduationCap,
  },
  example: {
    label: 'Real-World Example',
    accentHex: '#F4A261',
    badgeClass: 'text-[#FCD34D]',
    surfaceClass: 'bg-[#090C0D] border border-white/[0.07] hover:border-white/[0.12]',
    borderLeftClass: 'border-l-2 border-l-[#F4A261]',
    Icon: Sparkles,
  },
};

export interface LessonCalloutProps {
  variant: CalloutVariant;
  title?: string;
  children: React.ReactNode;
}

/**
 * Clean minimal callout block engineered for focused visual scanning
 * on uniform deep-black surfaces.
 */
export function LessonCallout({ variant, title, children }: LessonCalloutProps) {
  const theme = CALLOUT_THEMES[variant];
  const Icon = theme.Icon;

  return (
    <aside
      aria-label={title ?? theme.label}
      className={`my-5 rounded-xl p-4 sm:p-4.5 ${theme.surfaceClass} ${theme.borderLeftClass} transition-colors duration-150 motion-reduce:transition-none`}
    >
      <div className="flex items-center gap-1.5 mb-2">
        <span
          className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-medium uppercase tracking-wider ${theme.badgeClass}`}
        >
          <Icon size={12.5} />
          <span>{title ?? theme.label}</span>
        </span>
      </div>
      <div className="space-y-2 text-[15px] sm:text-[15.5px] text-[#D7E2E1] leading-[1.72]">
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

