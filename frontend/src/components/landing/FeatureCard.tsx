import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, type LucideIcon } from 'lucide-react';
import FeatureCardPreview, { type FeaturePreviewType } from './FeatureCardPreview';

export interface BentoAccentTheme {
  accentHex: string;
  iconBoxClass: string;
  borderHoverClass: string;
  liveBadgeClass: string;
  arrowHoverClass: string;
  glowGradient: string;
  previewBorderClass: string;
  previewBgTint: string;
}

export interface RaycastFeatureItem {
  id: FeaturePreviewType;
  title: string;
  description: string;
  icon: LucideIcon;
  status: 'Active' | 'Coming Soon';
  href?: string;
  spanClass: string;
  widePreview?: boolean;
  accent: BentoAccentTheme;
}

export default function FeatureCard({ feature }: { feature: RaycastFeatureItem }) {
  const Icon = feature.icon;
  const isLive = feature.status === 'Active' && Boolean(feature.href);
  const { accent } = feature;

  return (
    <article
      className={`group relative h-full flex flex-col justify-between rounded-2xl bg-[#090E1B] border border-[#1E293B] ${accent.borderHoverClass} p-5 sm:p-6 transition-all duration-300 ${isLive ? 'hover:-translate-y-0.5 cursor-pointer' : 'hover:-translate-y-0.5'
        } shadow-[inset_0_1px_0_rgba(248,250,252,0.04)] overflow-hidden`}
    >
      {/* Subtle corner radial light on hover (restrained, non-glossy) */}
      <div
        className="pointer-events-none absolute -top-20 -right-14 w-64 h-44 rounded-full blur-3xl opacity-0 group-hover:opacity-65 transition-opacity duration-300"
        style={{ background: accent.glowGradient }}
        aria-hidden="true"
      />

      {/* Header + Concise Value Copy */}
      <div className="relative z-10 space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${accent.iconBoxClass}`}
            >
              <Icon size={17} />
            </div>

            <div className="min-w-0">
              {isLive && feature.href ? (
                <Link
                  to={feature.href}
                  className="font-display font-bold text-base sm:text-[18px] text-[#F8FAFC] hover:text-[#5EEAD4] transition-colors truncate block focus-visible:outline-none after:absolute after:inset-0 after:z-0"
                >
                  {feature.title}
                </Link>
              ) : (
                <h3 className="font-display font-bold text-base sm:text-[18px] text-[#F8FAFC] truncate">
                  {feature.title}
                </h3>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9.5px] font-mono font-medium border ${isLive
                ? accent.liveBadgeClass
                : 'bg-[#070B14] border-[#1E293B] text-[#64748B]'
                }`}
            >
              {isLive ? 'Available Now' : 'Coming Soon'}
            </span>

            {isLive && (
              <span
                className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-200 ${accent.arrowHoverClass}`}
                aria-hidden="true"
              >
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            )}
          </div>
        </div>

        <p className="text-xs sm:text-[13.5px] text-[#94A3B8] leading-relaxed max-w-xl">
          {feature.description}
        </p>
      </div>

      {/* Bottom Interactive Preview with Vercel-Inspired Gradual Bottom Fade into Card Background */}
      <div className="relative z-20 mt-5 pt-1">
        <div className="lp-fade-bottom-card">
          <FeatureCardPreview
            type={feature.id}
            wide={Boolean(feature.widePreview)}
            previewBorderClass={accent.previewBorderClass}
          />
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#090E1B] via-[#090E1B]/70 to-transparent"
          aria-hidden="true"
        />
      </div>
    </article>
  );
}
