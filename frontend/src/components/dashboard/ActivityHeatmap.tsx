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
    if (count === 0) return 'bg-[#0D181D] border-[#20333B]';
    if (count === 1) return 'bg-[#174046] border-[#269B8D]/40';
    if (count === 2) return 'bg-[#21706D] border-[#35B4A5]/55';
    return 'bg-[#35B4A5] border-[#63C8B9]';
  };

  return (
    <div className="app-card rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#243840]">
        <div className="flex items-center gap-2">
          <Calendar size={17} className="text-[#35B4A5]" />
          <h3 className="font-display font-bold text-sm sm:text-base text-[#E8EFF1]">
            Weekly Learning Activity
          </h3>
        </div>
        <div className="text-[11px] font-mono text-[#B3C0C5] tabular-nums">
          {totalActions} recorded action{totalActions === 1 ? '' : 's'} in past {daysCount} days
        </div>
      </div>

      {totalActions === 0 && (
        <div className="rounded-xl border border-dashed border-[#30464D] bg-[#0D181D] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="w-11 h-11 rounded-xl bg-[#15262D] border border-[#243840] flex items-center justify-center text-[#35B4A5] shrink-0">
              <Flame size={20} />
            </div>
            <div>
              <h4 className="font-display font-bold text-sm text-[#E8EFF1]">
                No learning activity recorded yet
              </h4>
              <p className="text-xs text-[#B3C0C5] mt-0.5 leading-relaxed max-w-md">
                Complete lessons, submit topic quizzes, or mark revisions in Operating Systems to build your local calendar.
              </p>
            </div>
          </div>

          <Link
            to="/learn/operating-systems"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#15262D] hover:bg-[#1A2D34] text-[#63C8B9] border border-[#269B8D]/40 font-display font-semibold text-xs transition-colors shrink-0"
          >
            <span>Start Learning</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      )}

      <div className="space-y-2">
        <div className="flex justify-between px-1 text-[10px] font-mono text-[#82939A]">
          {visibleMonths.map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>

        <div className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto py-1">
          {days.map((d) => (
            <div
              key={d.dateKey}
              title={`${d.label}: ${d.count} learning action${d.count === 1 ? '' : 's'}`}
              className={`w-3.5 h-3.5 rounded-xs border transition-colors hover:border-[#63C8B9] ${getIntensityClass(
                d.count
              )}`}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-2 text-[11px] font-mono text-[#82939A] border-t border-[#243840]">
        <p className="text-[11px]">
          Tracks lesson completions, quiz submissions, and completed topic revisions locally.
        </p>

        <div className="flex items-center gap-1.5 self-end sm:self-auto text-[10px]">
          <span>Less</span>
          <span className="w-2.5 h-2.5 rounded-xs bg-[#0D181D] border border-[#20333B]" />
          <span className="w-2.5 h-2.5 rounded-xs bg-[#174046]" />
          <span className="w-2.5 h-2.5 rounded-xs bg-[#21706D]" />
          <span className="w-2.5 h-2.5 rounded-xs bg-[#35B4A5]" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
