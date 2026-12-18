import React, { Suspense, lazy } from 'react';
import { BarChart2, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../ui/SectionHeader';

const AnalyticsDashboard = lazy(() => import('./AnalyticsDashboard'));

export default function GrowthVisualized() {
  return (
    <section
      id="analytics"
      className="py-20 sm:py-28 relative bg-[#080B14] border-t border-[rgba(148,163,184,0.13)] scroll-mt-24 overflow-hidden"
    >
      <div
        className="absolute top-12 right-0 w-[640px] h-[440px] pointer-events-none opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 68%)',
        }}
        aria-hidden="true"
      />

      {/* Analytics dashboard width: 1160px (1050-1180px target) */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeader
            align="left"
            eyebrow="Progress Telemetry"
            eyebrowIcon={<BarChart2 size={12} />}
            title="See your progress."
            accentTitle="Build your future."
            subtitle="Conceptual retention, skill velocity, and targeted reinforcement in one view."
            className="mb-0 sm:mb-0"
          />

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 self-start lg:self-end px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#111827] border border-[rgba(148,163,184,0.18)] hover:border-[rgba(59,130,246,0.42)] text-xs font-mono text-[#F8FAFC] transition-colors shrink-0"
          >
            <span>Explore Student Dashboard</span>
            <ArrowUpRight size={14} className="text-[#3B82F6]" />
          </Link>
        </div>

        <Suspense
          fallback={
            <div className="h-[560px] rounded-3xl bg-[#0F172A]/80 border border-[rgba(148,163,184,0.13)] animate-pulse" />
          }
        >
          <AnalyticsDashboard />
        </Suspense>
      </div>
    </section>
  );
}
