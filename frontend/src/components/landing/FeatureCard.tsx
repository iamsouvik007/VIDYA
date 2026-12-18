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
  const isWide = feature.bentoSize === 'wide';

  const cardStyle = {
    '--fc-border': accent.borderColor,
    '--fc-hover-border': accent.hoverBorderColor,
  } as React.CSSProperties;

  const spanClass = isWide ? 'lp-bento-span-6' : 'lp-bento-span-4';

  return (
    <article
      style={cardStyle}
      className={`lp-feature-card ${spanClass} group relative h-full min-h-[416px] lg:min-h-[428px] flex flex-col rounded-[18px] overflow-hidden transition-transform duration-300 ease-out hover:-translate-y-0.5 focus-within:-translate-y-0.5 focus-within:ring-2 focus-within:ring-[#60A5FA]/70`}
    >
      {/* Minimal dark-transparent surface + slightly stronger 1px tinted border that softly fades over the lower ~24% */}
      <div
        className="lp-feature-card-shell pointer-events-none absolute inset-0 rounded-[18px] z-0"
        aria-hidden="true"
      />

      {/* Fine upper-edge highlight */}
      <div
        className="pointer-events-none absolute inset-x-10 top-0 h-px z-[1] opacity-45 group-hover:opacity-90 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${accent.headingHex}70 50%, transparent 100%)`,
        }}
        aria-hidden="true"
      />

      {/* Restrained Illumination Behind Product Preview on Hover (blends into ::after fade at z-[5]) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[36%] bottom-0 z-[2] opacity-35 group-hover:opacity-85 transition-opacity duration-300"
        style={{ background: accent.previewGlow }}
        aria-hidden="true"
      />

      {/* Header + Concise Neutral Description */}
      <div className="relative z-10 px-5 sm:px-6 pt-5 sm:pt-6 pb-4">
        <div className="flex items-start justify-between gap-3">
          {/* Left: Prominent Feature Icon + Accent-Colored Heading + Status */}
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-9 h-9 rounded-[10px] border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
              style={{
                backgroundColor: accent.iconBg,
                borderColor: accent.iconBorder,
                color: accent.iconHex,
              }}
            >
              <Icon size={18} />
            </div>

            <div className="min-w-0">
              {isLive && feature.href ? (
                <Link
                  to={feature.href}
                  style={{ color: accent.headingHex }}
                  className="font-display font-bold text-[17.5px] sm:text-[18.5px] leading-tight tracking-[-0.02em] transition-opacity hover:opacity-90 block focus-visible:outline-none after:absolute after:inset-0 after:z-10"
                >
                  {feature.title}
                </Link>
              ) : (
                <h3
                  style={{ color: accent.headingHex }}
                  className="font-display font-bold text-[17.5px] sm:text-[18.5px] leading-tight tracking-[-0.02em]"
                >
                  {feature.title}
                </h3>
              )}

              <div className="mt-1">
                <span
                  className="inline-flex items-center gap-1.5 px-2 py-[1px] rounded-full border font-mono text-[9.5px] font-medium"
                  style={{
                    backgroundColor: accent.statusPillBg,
                    borderColor: accent.statusPillBorder,
                    color: accent.statusPillText,
                  }}
                >
                  {isLive && (
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: accent.statusDotHex }}
                    />
                  )}
                  <span>{feature.statusLabel}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right: Accent Arrow Control */}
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
                className="opacity-80 transition-transform duration-300 group-hover:translate-x-[2px] group-hover:opacity-100"
              />
            )}
          </span>
        </div>

        {/* Neutral Slate Description */}
        <p className="mt-3 text-[13.5px] sm:text-[14px] leading-[1.55] text-[#94A3B8] min-h-[44px]">
          {feature.description}
        </p>
      </div>

      {/* Subtle Minimal Divider */}
      <div
        className="relative z-10 mx-5 sm:mx-6 h-px shrink-0"
        style={{
          background: `linear-gradient(90deg, transparent 0%, rgba(148, 163, 184, 0.14) 22%, ${accent.headingHex}28 50%, rgba(148, 163, 184, 0.14) 78%, transparent 100%)`,
        }}
        aria-hidden="true"
      />

      {/* Separately Framed Product Demonstration Area */}
      <div className="relative z-10 flex-1 px-4 sm:px-5 pt-4 pb-5 flex items-center justify-center">
        {/* Crisp Separately Framed Miniature Product Interface with Soft Lower-Edge Feather */}
        <div className="lp-fade-bottom-preview relative z-10 w-full transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
          <FeaturePreview featureId={feature.id} wide={isWide} />
        </div>
      </div>
    </article>
  );
}
