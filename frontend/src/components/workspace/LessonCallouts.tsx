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
    accentHex: '#269B8D',
    badgeClass: 'text-[#63C8B9]',
    surfaceClass: 'bg-[#0F2026] border border-[#243840] hover:border-[#30464D]',
    borderLeftClass: 'border-l-2 border-l-[#269B8D]',
    Icon: Lightbulb,
  },
  takeaway: {
    label: 'Key Takeaway',
    accentHex: '#35B4A5',
    badgeClass: 'text-[#63C8B9]',
    surfaceClass: 'bg-[#0F2126] border border-[#243840] hover:border-[#30464D]',
    borderLeftClass: 'border-l-2 border-l-[#35B4A5]',
    Icon: CheckCircle2,
  },
  warning: {
    label: 'Common Mistake',
    accentHex: '#D1965C',
    badgeClass: 'text-[#D9A773]',
    surfaceClass: 'bg-[#171E22] border border-[#2A353B] hover:border-[#D1965C]/45',
    borderLeftClass: 'border-l-2 border-l-[#D1965C]',
    Icon: AlertTriangle,
  },
  technical: {
    label: 'Technical Insight',
    accentHex: '#4FA7BD',
    badgeClass: 'text-[#7CC0D3]',
    surfaceClass: 'bg-[#0F1E28] border border-[#243840] hover:border-[#315F83]',
    borderLeftClass: 'border-l-2 border-l-[#4FA7BD]',
    Icon: Cpu,
  },
  interview: {
    label: 'Interview Tip',
    accentHex: '#315F83',
    badgeClass: 'text-[#8CBCE0]',
    surfaceClass: 'bg-[#0F1D28] border border-[#243840] hover:border-[#315F83]',
    borderLeftClass: 'border-l-2 border-l-[#4FA7BD]',
    Icon: GraduationCap,
  },
  example: {
    label: 'Real-World Example',
    accentHex: '#63C8B9',
    badgeClass: 'text-[#8FD6CB]',
    surfaceClass: 'bg-[#112026] border border-[#243840] hover:border-[#30464D]',
    borderLeftClass: 'border-l-2 border-l-[#63C8B9]',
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
      <div className="space-y-2 text-[15px] sm:text-[15.5px] text-[#D8E2E6] leading-[1.72]">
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

