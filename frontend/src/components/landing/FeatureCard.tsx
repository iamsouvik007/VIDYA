import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, type LucideIcon } from 'lucide-react';
import FeatureCardPreview, { type FeaturePreviewType } from './FeatureCardPreview';

export type FeatureCategory = 'Learn' | 'Practice' | 'AI Tools' | 'Career';

export interface RaycastFeatureItem {
  id: FeaturePreviewType;
  title: string;
  description: string;
  icon: LucideIcon;
  categories: FeatureCategory[];
  status: 'Active' | 'Coming Soon';
  href?: string;
  surfaceTint: string;
}

export default function FeatureCard({ feature }: { feature: RaycastFeatureItem }) {
  const Icon = feature.icon;
  const isLive = feature.status === 'Active';

  const cardInner = (
    <div
      className="group relative h-full flex flex-col justify-between rounded-[20px] border border-[#1E293B] hover:border-[#3B82F6]/55 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 shadow-[inset_0_1px_0_rgba(248,250,252,0.06),0_18px_46px_rgba(2,6,23,0.65)] hover:shadow-[inset_0_1px_0_rgba(147,197,253,0.16),0_24px_56px_rgba(59,130,246,0.14)] overflow-hidden"
      style={{ background: feature.surfaceTint }}
    >
      {/* Subtle Top Blue Radial Hover Glow */}
      <div
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-36 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Top Header: Icon + Title + Arrow CTA */}
      <div className="relative z-10 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#070B14] border border-[#334155]/80 flex items-center justify-center text-[#60A5FA] group-hover:border-[#60A5FA]/60 transition-colors shrink-0">
              <Icon size={17} />
            </div>
            <div className="min-w-0">
              <h3 className="font-display font-bold text-base sm:text-[17px] text-[#F8FAFC] truncate">
                {feature.title}
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9.5px] font-mono font-semibold border ${
                    isLive
                      ? 'bg-[#3B82F6]/15 border-[#60A5FA]/40 text-[#93C5FD]'
                      : 'bg-[#070B14]/70 border-[#1E293B] text-[#64748B]'
                  }`}
                >
                  {isLive ? 'Available Now' : 'Coming Soon'}
                </span>
              </div>
            </div>
          </div>

          <span
            className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
              isLive
                ? 'border-[#334155] bg-[#070B14] text-[#93C5FD] group-hover:border-[#60A5FA] group-hover:bg-[#3B82F6] group-hover:text-[#F8FAFC]'
                : 'border-[#1E293B] bg-[#070B14]/70 text-[#64748B] group-hover:border-[#334155] group-hover:text-[#CBD5E1]'
            }`}
            aria-hidden="true"
          >
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>

        {/* Middle Area: Short Description */}
        <p className="text-xs sm:text-[13px] text-[#94A3B8] leading-relaxed">
          {feature.description}
        </p>
      </div>

      {/* Bottom Area: Distinct Miniature Product Demonstration */}
      <div className="relative z-10 mt-5 pt-2">
        <FeatureCardPreview type={feature.id} />
      </div>
    </div>
  );

  if (feature.href) {
    return (
      <Link to={feature.href} className="block h-full focus-visible:outline-none">
        {cardInner}
      </Link>
    );
  }

  return <div className="h-full">{cardInner}</div>;
}
