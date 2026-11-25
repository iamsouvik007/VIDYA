import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Flame, ArrowRight } from 'lucide-react';

interface ActivityHeatmapProps {
  daysCount?: number;
}

export default function ActivityHeatmap({ daysCount = 84 }: ActivityHeatmapProps) {
  const days = Array.from({ length: daysCount }, (_, i) => ({
    dayIndex: i,
    count: 0,
  }));

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentMonthIdx = new Date().getMonth();
  const visibleMonths = [
    months[(currentMonthIdx - 2 + 12) % 12],
    months[(currentMonthIdx - 1 + 12) % 12],
    months[currentMonthIdx],
  ];

  return (
    <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-5 sm:p-6 space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.11)]">
        <div className="flex items-center gap-2">
          <Calendar size={18} className="text-[#20C9B7]" />
          <h3 className="font-display font-bold text-sm sm:text-base text-[#F5F7F7]">
            Activity Heatmap
          </h3>
        </div>
        <div className="text-[11px] font-mono text-[#748483]">
          0 submissions in past 90 days
        </div>
      </div>

      <div className="rounded-xl border border-dashed border-[rgba(150,190,185,0.18)] bg-[#101819]/80 p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-[#142021] border border-[rgba(32,201,183,0.3)] flex items-center justify-center text-[#20C9B7]">
          <Flame size={22} />
        </div>

        <div className="space-y-1 max-w-md">
          <h4 className="font-display font-bold text-base text-[#F5F7F7]">
            Activate Streak Tracking
          </h4>
          <p className="text-xs text-[#A3B1B0] leading-relaxed">
            Start your dynamic developer learning streak today! Complete daily challenges and timed tests to build your active calendar.
          </p>
        </div>

        <Link
          to="/learn"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#142021] hover:bg-[#192728] text-[#36E0CC] border border-[rgba(32,201,183,0.35)] font-display font-bold text-xs transition-all shadow-xs"
        >
          <span>Start Learning Journey</span>
          <ArrowRight size={13} />
        </Link>
      </div>

      <div className="flex justify-between px-2 text-[10px] font-mono text-[#748483]">
        {visibleMonths.map((m, i) => (
          <span key={i}>{m}</span>
        ))}
      </div>

      <div className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto py-1">
        {days.map((d) => (
          <div
            key={d.dayIndex}
            title="0 lessons completed"
            className="w-3.5 h-3.5 rounded-xs bg-[#101819] border border-[rgba(150,190,185,0.1)] transition-colors hover:border-[rgba(32,201,183,0.5)]"
          />
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-2 text-[11px] font-mono text-[#748483] border-t border-[rgba(150,190,185,0.1)]">
        <p className="text-[11px]">
          Streaks increment upon lesson quiz submissions and mock test completions.
        </p>

        <div className="flex items-center gap-1.5 self-end sm:self-auto text-[10px]">
          <span>Less</span>
          <span className="w-2.5 h-2.5 rounded-xs bg-[#101819] border border-[rgba(150,190,185,0.12)]" />
          <span className="w-2.5 h-2.5 rounded-xs bg-[#0E3530]" />
          <span className="w-2.5 h-2.5 rounded-xs bg-[#0D9488]" />
          <span className="w-2.5 h-2.5 rounded-xs bg-[#20C9B7]" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
