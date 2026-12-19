import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Cpu, Mic } from 'lucide-react';
import VidyaLogo from '../ui/VidyaLogo';

interface LandingFinalCTAProps {
  onOpenAuth?: (mode?: 'signup' | 'login') => void;
}

const CONSTELLATION_NODES = [
  { id: 'os', label: 'OS', cx: 340, cy: 48, color: '#60A5FA', lx: 340, ly: 28, anchor: 'middle' as const },
  { id: 'dsa', label: 'DSA', cx: 654, cy: 52, color: '#22D3EE', lx: 676, ly: 56, anchor: 'start' as const },
  { id: 'ai', label: 'AI', cx: 214, cy: 176, color: '#A78BFA', lx: 192, ly: 180, anchor: 'end' as const },
  { id: 'dbms', label: 'DBMS', cx: 766, cy: 174, color: '#38BDF8', lx: 788, ly: 178, anchor: 'start' as const },
  { id: 'sql', label: 'SQL', cx: 318, cy: 306, color: '#60A5FA', lx: 318, ly: 330, anchor: 'middle' as const },
  { id: 'sys', label: 'SYS', cx: 662, cy: 306, color: '#818CF8', lx: 662, ly: 330, anchor: 'middle' as const },
];

export default function LandingFinalCTA({ onOpenAuth }: LandingFinalCTAProps) {
  return (
    <section
      id="get-started"
      className="relative bg-[#080B14] overflow-x-clip isolate scroll-mt-28 pt-10 pb-20 sm:pb-24"
    >
      {/* Top rounded subtle architectural boundary */}
      <div
        className="pointer-events-none max-w-[1040px] mx-auto px-4 sm:px-6"
        aria-hidden="true"
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#1F3A38] to-transparent" />
      </div>

      {/* Side edge vignette */}
      <div className="lp-edge-vignette pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      {/* Centered ambient deep teal radial bloom */}
      <div
        className="pointer-events-none absolute top-[18%] left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full blur-[130px] opacity-24 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.34) 0%, rgba(16, 46, 52, 0.22) 52%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      {/* Constellation / Knowledge Graph Ring SVG */}
      <div
        className="pointer-events-none absolute left-1/2 top-[96px] sm:top-[104px] -translate-x-1/2 w-[960px] max-w-[120vw] h-[360px] opacity-65 z-[2]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 980 350" className="w-full h-full" fill="none">
          {/* Concentric dashed orbit ring */}
          <ellipse
            cx="490"
            cy="176"
            rx="196"
            ry="136"
            stroke="rgba(96, 165, 250, 0.14)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <ellipse
            cx="490"
            cy="176"
            rx="132"
            ry="90"
            stroke="rgba(148, 163, 184, 0.06)"
            strokeWidth="1"
          />

          {/* Polygonal node links */}
          <path
            d="M340 48 L654 52 L766 174 L662 306 L318 306 L214 176 Z"
            stroke="rgba(96, 165, 250, 0.14)"
            strokeWidth="1"
          />
          <line x1="340" y1="48" x2="214" y2="176" stroke="rgba(167, 139, 250, 0.14)" strokeWidth="1" />
          <line x1="654" y1="52" x2="662" y2="306" stroke="rgba(34, 211, 238, 0.08)" strokeWidth="1" />
          <line x1="340" y1="48" x2="766" y2="174" stroke="rgba(56, 189, 248, 0.07)" strokeWidth="1" />
          <line x1="214" y1="176" x2="662" y2="306" stroke="rgba(96, 165, 250, 0.07)" strokeWidth="1" />

          {/* Orbiting CS domain nodes */}
          {CONSTELLATION_NODES.map((node) => (
            <g key={node.id}>
              <circle
                cx={node.cx}
                cy={node.cy}
                r="14"
                fill="rgba(5, 16, 17, 0.72)"
                stroke={node.color}
                strokeOpacity="0.32"
                strokeWidth="1"
              />
              <circle cx={node.cx} cy={node.cy} r="2.6" fill={node.color} fillOpacity="0.75" />
              <text
                x={node.lx}
                y={node.ly}
                textAnchor={node.anchor}
                fill="rgba(148, 163, 184, 0.56)"
                fontSize="10"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
                letterSpacing="0.08em"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="relative z-10 max-w-[920px] mx-auto px-4 sm:px-6 text-center">
        {/* Floating square glass V emblem */}
        <div className="flex justify-center mb-10 sm:mb-12">
          <div className="relative -mt-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0C1D1E] border border-[#60A5FA]/30 shadow-[0_0_28px_rgba(96,165,250,0.22),inset_0_1px_0_rgba(255,255,255,0.14)]">
            <VidyaLogo size={26} showWordmark={false} variant="teal" />
          </div>
        </div>

        {/* Two-line hero headline matching reference */}
        <h2
          className="font-display font-bold text-[#F8FAFC] tracking-[-0.032em] leading-[1.08]"
          style={{ fontSize: 'clamp(2.25rem, 5vw, 3.9rem)' }}
        >
          Your future starts{' '}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: 'linear-gradient(95deg, #60A5FA 0%, #93C5FD 55%, #34D3C0 100%)',
            }}
          >
            with what
            <br />
            you learn today.
          </span>
        </h2>

        <p className="mt-5 text-[15px] sm:text-[16.5px] text-[#94A3B8] max-w-[460px] mx-auto leading-relaxed">
          Discover a smarter way to learn, grow, and prepare for your career.
        </p>

        {/* Pill CTAs */}
        <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => onOpenAuth?.('signup')}
            className="w-full sm:w-auto px-7 py-3 rounded-full text-[13.5px] font-semibold bg-gradient-to-r from-[#1FBFAD] via-[#60A5FA] to-[#93C5FD] hover:brightness-105 text-[#051212] shadow-[0_0_28px_rgba(96,165,250,0.34),inset_0_1px_0_rgba(255,255,255,0.42)] transition-all hover:scale-[1.02] active:scale-[0.98] inline-flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Start Your Journey</span>
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </button>

          <Link
            to="/learn/operating-systems"
            className="w-full sm:w-auto px-6 py-3 rounded-full text-[13.5px] font-medium bg-[#0A1617]/88 hover:bg-[#102223] text-[#E2E8F0] border border-[#1E3634] hover:border-[#60A5FA]/45 transition-colors inline-flex items-center justify-center gap-2"
          >
            <Compass size={14.5} className="text-[#93C5FD]" />
            <span>Explore VIDYA</span>
          </Link>
        </div>

        {/* Hairline divider + monospace capability strip */}
        <div className="mt-14 pt-6 border-t border-[#152524] max-w-[920px] mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11.5px] font-mono text-[#94A3B8]">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 size={13} className="text-[#60A5FA] shrink-0" />
              <span>Discover → Learn → Practice → Grow</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Cpu size={13} className="text-[#22D3EE] shrink-0" />
              <span>First-Principles CS Curriculum</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Mic size={13} className="text-[#A78BFA] shrink-0" />
              <span>AI Skill &amp; Interview Readiness</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
