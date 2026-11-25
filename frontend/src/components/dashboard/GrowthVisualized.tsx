import React, { Suspense, lazy } from 'react';
import { BarChart2, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../ui/SectionHeader';

const AnalyticsDashboard = lazy(() => import('./AnalyticsDashboard'));

export default function GrowthVisualized() {
  return (
    <section
      id="analytics"
      className="py-20 sm:py-28 relative bg-[#080D0E] border-t border-[rgba(150,190,185,0.13)] scroll-mt-24 overflow-hidden"
    >
      <div
        className="absolute top-12 right-0 w-[640px] h-[440px] pointer-events-none opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(32, 201, 183, 0.08) 0%, transparent 68%)',
        }}
        aria-hidden="true"
      />

      {/* Analytics dashboard width: 1120px (1000-1150px target) */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeader
            align="left"
            eyebrow="Progress Telemetry"
            eyebrowIcon={<BarChart2 size={12} />}
            title="See your progress."
            accentTitle="Build your future."
            subtitle="Gain immediate visibility into your conceptual retention, skill velocity, and precise areas needing targeted reinforcement."
            className="mb-0 sm:mb-0"
          />

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 self-start lg:self-end px-4 py-2.5 rounded-xl bg-[#0D1415] hover:bg-[#142021] border border-[rgba(150,190,185,0.18)] hover:border-[rgba(32,201,183,0.42)] text-xs font-mono text-[#F5F7F7] transition-colors shrink-0"
          >
            <span>Explore Student Dashboard</span>
            <ArrowUpRight size={14} className="text-[#20C9B7]" />
          </Link>
        </div>

        <Suspense
          fallback={
            <div className="h-[560px] rounded-3xl bg-[#0D1415]/80 border border-[rgba(150,190,185,0.13)] animate-pulse" />
          }
        >
          <AnalyticsDashboard />
        </Suspense>
      </div>
    </section>
  );
}
