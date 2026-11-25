import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Flame, ArrowRight } from 'lucide-react';

interface ActivityHeatmapProps {
  activityByDate: Record<string, number>;
  daysCount?: number;
}

interface DayCell {
  dateKey: string;
  label: string;
  count: number;
}

export default function ActivityHeatmap({
  activityByDate,
  daysCount = 84,
}: ActivityHeatmapProps) {
  const today = new Date();
  const days: DayCell[] = [];

  for (let i = daysCount - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;
    const label = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    days.push({
      dateKey: key,
      label,
      count: activityByDate[key] ?? 0,
    });
  }

  const totalActions = days.reduce((sum, cell) => sum + cell.count, 0);

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentMonthIdx = today.getMonth();
  const visibleMonths = [
    months[(currentMonthIdx - 2 + 12) % 12],
    months[(currentMonthIdx - 1 + 12) % 12],
    months[currentMonthIdx],
  ];

  const getIntensityClass = (count: number) => {
    if (count === 0) return 'bg-[#101819] border-[rgba(150,190,185,0.1)]';
    if (count === 1) return 'bg-[#0E3A35] border-[#0D9488]/40';
    if (count === 2) return 'bg-[#0D9488] border-[#20C9B7]/50';
    return 'bg-[#20C9B7] border-[#36E0CC] shadow-[0_0_8px_rgba(32,201,183,0.45)]';
  };

  return (
    <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(150,190,185,0.11)]">
        <div className="flex items-center gap-2">
          <Calendar size={17} className="text-[#20C9B7]" />
          <h3 className="font-display font-bold text-sm sm:text-base text-[#F5F7F7]">
            Weekly Learning Activity
          </h3>
        </div>
        <div className="text-[11px] font-mono text-[#A3B1B0] tabular-nums">
          {totalActions} recorded action{totalActions === 1 ? '' : 's'} in past {daysCount} days
        </div>
      </div>

      {totalActions === 0 && (
        <div className="rounded-xl border border-dashed border-[rgba(150,190,185,0.18)] bg-[#101819]/80 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="w-11 h-11 rounded-xl bg-[#142021] border border-[rgba(32,201,183,0.3)] flex items-center justify-center text-[#20C9B7] shrink-0">
              <Flame size={20} />
            </div>
            <div>
              <h4 className="font-display font-bold text-sm text-[#F5F7F7]">
                No learning activity recorded yet
              </h4>
              <p className="text-xs text-[#A3B1B0] mt-0.5 leading-relaxed max-w-md">
                Complete lessons, submit topic quizzes, or mark revisions in Operating Systems to build your local calendar.
              </p>
            </div>
          </div>

          <Link
            to="/learn/operating-systems"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#142021] hover:bg-[#192728] text-[#36E0CC] border border-[rgba(32,201,183,0.35)] font-display font-bold text-xs transition-all shrink-0"
          >
            <span>Start Learning</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      )}

      <div className="space-y-2">
        <div className="flex justify-between px-1 text-[10px] font-mono text-[#748483]">
          {visibleMonths.map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>

        <div className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto py-1">
          {days.map((d) => (
            <div
              key={d.dateKey}
              title={`${d.label}: ${d.count} learning action${d.count === 1 ? '' : 's'}`}
              className={`w-3.5 h-3.5 rounded-xs border transition-colors hover:border-[#36E0CC] ${getIntensityClass(
                d.count
              )}`}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-2 text-[11px] font-mono text-[#748483] border-t border-[rgba(150,190,185,0.1)]">
        <p className="text-[11px]">
          Tracks lesson completions, quiz submissions, and completed topic revisions locally.
        </p>

        <div className="flex items-center gap-1.5 self-end sm:self-auto text-[10px]">
          <span>Less</span>
          <span className="w-2.5 h-2.5 rounded-xs bg-[#101819] border border-[rgba(150,190,185,0.12)]" />
          <span className="w-2.5 h-2.5 rounded-xs bg-[#0E3A35]" />
          <span className="w-2.5 h-2.5 rounded-xs bg-[#0D9488]" />
          <span className="w-2.5 h-2.5 rounded-xs bg-[#20C9B7]" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
