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
    accentHex: '#75A8CC',
    badgeClass: 'text-[#89B8D8]',
    surfaceClass: 'bg-[#101D2A] border border-[#75A8CC]/28 hover:border-[#75A8CC]/48',
    borderLeftClass: 'border-l-2 border-l-[#75A8CC]',
    Icon: Lightbulb,
  },
  takeaway: {
    label: 'Key Takeaway',
    accentHex: '#78AE8D',
    badgeClass: 'text-[#92C2A4]',
    surfaceClass: 'bg-[#101E22] border border-[#78AE8D]/28 hover:border-[#78AE8D]/48',
    borderLeftClass: 'border-l-2 border-l-[#78AE8D]',
    Icon: CheckCircle2,
  },
  warning: {
    label: 'Common Mistake',
    accentHex: '#C47D91',
    badgeClass: 'text-[#D698AA]',
    surfaceClass: 'bg-[#1A1822] border border-[#C47D91]/32 hover:border-[#C47D91]/52',
    borderLeftClass: 'border-l-2 border-l-[#C47D91]',
    Icon: AlertTriangle,
  },
  technical: {
    label: 'Technical Insight',
    accentHex: '#8E9FE0',
    badgeClass: 'text-[#A2B0E8]',
    surfaceClass: 'bg-[#141C2E] border border-[#5368AA]/42 hover:border-[#8E9FE0]/56',
    borderLeftClass: 'border-l-2 border-l-[#5368AA]',
    Icon: Cpu,
  },
  interview: {
    label: 'Interview Tip',
    accentHex: '#9B8AE5',
    badgeClass: 'text-[#B2A5EE]',
    surfaceClass: 'bg-[#17192B] border border-[#9B8AE5]/30 hover:border-[#9B8AE5]/50',
    borderLeftClass: 'border-l-2 border-l-[#9B8AE5]',
    Icon: GraduationCap,
  },
  example: {
    label: 'Real-World Example',
    accentHex: '#D9A66C',
    badgeClass: 'text-[#E1B684]',
    surfaceClass: 'bg-[#181B23] border border-[#D9A66C]/28 hover:border-[#D9A66C]/48',
    borderLeftClass: 'border-l-2 border-l-[#D9A66C]',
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

