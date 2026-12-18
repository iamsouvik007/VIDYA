import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import type { FeatureBoardItem } from './featureBoardData';
import FeaturePreview from './FeaturePreview';

interface FeatureCardProps {
  feature: FeatureBoardItem;
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  const Icon = feature.icon;
  const isLive = feature.availability === 'active' && Boolean(feature.href);
  const { accent } = feature;

  const cardStyle = {
    '--fc-border': accent.borderColor,
    '--fc-hover-border': accent.hoverBorderColor,
    '--fc-bg': accent.cardGradient,
    '--fc-hover-bg': accent.hoverCardGradient,
  } as React.CSSProperties;

  return (
    <article
      style={cardStyle}
      className="lp-feature-card group relative h-full min-h-[396px] xl:min-h-[408px] flex flex-col rounded-[18px] overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 focus-within:-translate-y-1 focus-within:ring-2 focus-within:ring-[#2DD4BF]/70 shadow-[inset_0_1px_0_rgba(248,250,252,0.06),0_18px_40px_rgba(2,6,23,0.45)]"
    >
      {/* Top specular hairline */}
      <div
        className="pointer-events-none absolute inset-x-8 top-0 h-px opacity-55 group-hover:opacity-95 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${accent.accentHex}88 50%, transparent 100%)`,
        }}
        aria-hidden="true"
      />

      {/* Top Header + Description */}
      <div className="relative z-10 px-4 xl:px-5 pt-5 pb-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* Accent-tinted Squircle Feature Icon */}
            <div
              className="w-8 h-8 xl:w-9 xl:h-9 rounded-[10px] border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-[1.04]"
              style={{
                backgroundColor: accent.iconBg,
                borderColor: accent.iconBorder,
                color: accent.iconColor,
              }}
            >
              <Icon size={16} />
            </div>

            <div className="min-w-0">
              {isLive && feature.href ? (
                <Link
                  to={feature.href}
                  className="font-display font-semibold text-[14.5px] xl:text-[15.5px] leading-tight tracking-[-0.015em] text-[#F8FAFC] hover:text-[#5EEAD4] transition-colors block truncate focus-visible:outline-none after:absolute after:inset-0 after:z-10"
                >
                  {feature.title}
                </Link>
              ) : (
                <h3 className="font-display font-semibold text-[14.5px] xl:text-[15.5px] leading-tight tracking-[-0.015em] text-[#F8FAFC] truncate">
                  {feature.title}
                </h3>
              )}

              <div className="mt-1">
                {isLive ? (
                  <span
                    className="inline-flex items-center gap-1.5 px-2 py-[1px] rounded-full border font-mono text-[9.5px] font-medium"
                    style={{
                      backgroundColor: accent.statusPillBg,
                      borderColor: accent.statusPillBorder,
                      color: accent.statusPillText,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: accent.secondaryHex }}
                    />
                    <span>Available Now</span>
                  </span>
                ) : (
                  <span
                    className="inline-flex items-center px-2 py-[1px] rounded-full border font-mono text-[9.5px] font-medium"
                    style={{
                      backgroundColor: accent.statusPillBg,
                      borderColor: accent.statusPillBorder,
                      color: accent.statusPillText,
                    }}
                  >
                    {feature.statusLabel}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Small Directional Arrow Button in Top-Right */}
          <span
            className="w-7 h-7 rounded-[8px] border flex items-center justify-center shrink-0 transition-all duration-300"
            style={{
              backgroundColor: accent.arrowBg,
              borderColor: accent.arrowBorder,
              color: accent.arrowColor,
            }}
            aria-hidden="true"
          >
            {isLive ? (
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
              />
            ) : (
              <ChevronRight
                size={14}
                className="opacity-75 transition-transform duration-300 group-hover:translate-x-[2px] group-hover:opacity-100"
              />
            )}
          </span>
        </div>

        {/* Concise 2-Line Readable Description */}
        <p className="mt-3 text-[12.5px] xl:text-[13px] leading-[1.45] text-[#94A3B8] min-h-[38px]">
          {feature.description}
        </p>
      </div>

      {/* Thin Subtle Visual Separator */}
      <div
        className="relative z-10 h-px w-full shrink-0"
        style={{
          background: `linear-gradient(90deg, rgba(29, 56, 52, 0.25) 0%, ${accent.accentHex}40 50%, rgba(29, 56, 52, 0.25) 100%)`,
        }}
        aria-hidden="true"
      />

      {/* Main Product Visual Demonstration (~60-64% of Card Area) */}
      <div className="relative flex-1 px-4 pt-3.5 pb-4 flex items-center justify-center overflow-hidden">
        {/* Subtle Ambient Light Source Behind Demonstration */}
        <div
          className="pointer-events-none absolute inset-0 opacity-70 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: accent.previewGlow }}
          aria-hidden="true"
        />

        {/* Crisp Scaled Miniature Product Interface */}
        <div className="relative z-10 w-full transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.012]">
          <FeaturePreview featureId={feature.id} />
        </div>
      </div>
    </article>
  );
}
