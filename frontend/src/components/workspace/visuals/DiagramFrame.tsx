import React from 'react';
import {
  Activity,
  BarChart3,
  Cpu,
  GitBranch,
  HardDrive,
  Layers,
  Table2,
} from 'lucide-react';

export type VisualBadgeKind =
  | 'Diagram'
  | 'Algorithm Trace'
  | 'Gantt Chart'
  | 'Comparison'
  | 'Timeline'
  | 'Architecture'
  | 'Disk Track'
  | 'Frame Table'
  | 'Memory Map'
  | 'Matrix Trace';

export interface DiagramFrameProps {
  title: string;
  caption: string;
  accent?: string;
  badge?: VisualBadgeKind;
  subtitle?: string;
  children: React.ReactNode;
}

const BadgeIcon: React.FC<{ badge: VisualBadgeKind }> = ({ badge }) => {
  switch (badge) {
    case 'Gantt Chart':
    case 'Algorithm Trace':
      return <Activity className="h-3.5 w-3.5" />;
    case 'Comparison':
    case 'Frame Table':
    case 'Matrix Trace':
      return <Table2 className="h-3.5 w-3.5" />;
    case 'Disk Track':
      return <HardDrive className="h-3.5 w-3.5" />;
    case 'Memory Map':
      return <Cpu className="h-3.5 w-3.5" />;
    case 'Timeline':
      return <GitBranch className="h-3.5 w-3.5" />;
    case 'Architecture':
      return <BarChart3 className="h-3.5 w-3.5" />;
    case 'Diagram':
    default:
      return <Layers className="h-3.5 w-3.5" />;
  }
};

export const DiagramFrame: React.FC<DiagramFrameProps> = ({
  title,
  caption,
  accent = '#60A5FA',
  badge = 'Diagram',
  subtitle,
  children,
}) => {
  return (
    <figure className="my-5 w-full overflow-hidden rounded-xl border border-[#273449] bg-[#090F1D] shadow-[inset_0_1px_0_rgba(241,245,249,0.05),0_10px_28px_rgba(2,6,23,0.34)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E293B] bg-[#0F172A]/95 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border"
            style={{
              borderColor: `${accent}45`,
              backgroundColor: `${accent}18`,
              color: accent,
            }}
            aria-hidden="true"
          >
            <BadgeIcon badge={badge} />
          </span>
          <div className="min-w-0">
            <div className="truncate font-display text-[12px] font-semibold uppercase tracking-wider text-[#F1F5F9]">
              {title}
            </div>
            {subtitle && (
              <div className="truncate text-[10.5px] font-mono text-[#94A3B8]">
                {subtitle}
              </div>
            )}
          </div>
        </div>
        <span
          className="shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium"
          style={{
            borderColor: `${accent}38`,
            backgroundColor: `${accent}12`,
            color: accent,
          }}
        >
          {badge}
        </span>
      </div>
      <div className="overflow-x-auto p-3 sm:p-4 lg:p-5">{children}</div>
      <figcaption className="border-t border-[#1E293B] bg-[#070B14] px-4 py-2.5 text-xs leading-relaxed text-[#94A3B8]">
        {caption}
      </figcaption>
    </figure>
  );
};
