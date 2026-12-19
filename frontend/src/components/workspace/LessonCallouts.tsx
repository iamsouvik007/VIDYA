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
    accentHex: '#60A5FA',
    badgeClass: 'text-[#93C5FD]',
    surfaceClass: 'bg-[#090F17] border border-[#60A5FA]/26 hover:border-[#60A5FA]/44',
    borderLeftClass: 'border-l-2 border-l-[#60A5FA]',
    Icon: Lightbulb,
  },
  takeaway: {
    label: 'Key Takeaway',
    accentHex: '#34D399',
    badgeClass: 'text-[#6EE7B7]',
    surfaceClass: 'bg-[#08100F] border border-[#34D399]/26 hover:border-[#34D399]/44',
    borderLeftClass: 'border-l-2 border-l-[#34D399]',
    Icon: CheckCircle2,
  },
  warning: {
    label: 'Common Mistake',
    accentHex: '#F87171',
    badgeClass: 'text-[#FCA5A5]',
    surfaceClass: 'bg-[#120D14] border border-[#F87171]/28 hover:border-[#F87171]/46',
    borderLeftClass: 'border-l-2 border-l-[#F87171]',
    Icon: AlertTriangle,
  },
  technical: {
    label: 'Technical Insight',
    accentHex: '#8A9AD8',
    badgeClass: 'text-[#A6B3E5]',
    surfaceClass: 'bg-[#0B0F1B] border border-[#4C5E9B]/38 hover:border-[#8A9AD8]/48',
    borderLeftClass: 'border-l-2 border-l-[#4C5E9B]',
    Icon: Cpu,
  },
  interview: {
    label: 'Interview Tip',
    accentHex: '#8B5CF6',
    badgeClass: 'text-[#C4B5FD]',
    surfaceClass: 'bg-[#0E0D19] border border-[#8B5CF6]/28 hover:border-[#8B5CF6]/46',
    borderLeftClass: 'border-l-2 border-l-[#8B5CF6]',
    Icon: GraduationCap,
  },
  example: {
    label: 'Real-World Example',
    accentHex: '#F59E0B',
    badgeClass: 'text-[#FCD34D]',
    surfaceClass: 'bg-[#110F12] border border-[#F59E0B]/26 hover:border-[#F59E0B]/44',
    borderLeftClass: 'border-l-2 border-l-[#F59E0B]',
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
 * on Deep Slate Teal surfaces.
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
      <div className="min-w-0 space-y-2 text-[15px] sm:text-[15.5px] text-[#CBD5E1] leading-[1.75]">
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

