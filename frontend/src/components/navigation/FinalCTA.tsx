import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, CheckCircle2, Cpu, Mic } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VidyaSymbol } from '../ui/VidyaLogo';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface FinalCTAProps {
  onOpenAuth?: (mode?: 'signup' | 'login') => void;
}

const CONSTELLATION_NODES = [
  { x: 250, y: 112, label: 'OS', color: '#3B82F6' },
  { x: 670, y: 128, label: 'DSA', color: '#38BDF8' },
  { x: 752, y: 270, label: 'DBMS', color: '#3B82F6' },
  { x: 640, y: 386, label: 'SYS', color: '#34D399' },
  { x: 230, y: 378, label: 'SQL', color: '#38BDF8' },
  { x: 148, y: 245, label: 'AI', color: '#A78BFA' },
];

export default function FinalCTA({ onOpenAuth }: FinalCTAProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="get-started"
      className="py-24 sm:py-32 relative bg-[#080B14] border-t border-[rgba(148,163,184,0.13)] overflow-hidden isolate scroll-mt-24"
    >
      {/* Subtle Centered Radial Teal Illumination */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[460px] rounded-full pointer-events-none -z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.14) 0%, rgba(37, 99, 235, 0.05) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Orbital Constellation System */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10 opacity-75"
        aria-hidden="true"
      >
        <svg viewBox="0 0 900 500" className="w-full max-w-5xl h-auto opacity-85" fill="none">
          <g
            style={{ transformOrigin: '450px 250px' }}
            className={reducedMotion ? '' : 'animate-orbit-cw-slow'}
          >
            <circle
              cx="450"
              cy="250"
              r="225"
              stroke="rgba(148, 163, 184, 0.1)"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
          </g>

          <g
            style={{ transformOrigin: '450px 250px' }}
            className={reducedMotion ? '' : 'animate-orbit-ccw-medium'}
          >
            <circle
              cx="450"
              cy="250"
              r="165"
              stroke="rgba(59, 130, 246, 0.15)"
              strokeWidth="1"
              strokeDasharray="2 6"
            />
          </g>

          <g
            style={{ transformOrigin: '450px 250px' }}
            className={reducedMotion ? '' : 'animate-orbit-cw-fast'}
          >
            <circle
              cx="450"
              cy="250"
              r="105"
              stroke="rgba(148, 163, 184, 0.08)"
              strokeWidth="1"
            />
          </g>

          <g className="hidden sm:inline">
            <polyline
              points="148,245 250,112 670,128 752,270 640,386 230,378 148,245"
              stroke="rgba(59, 130, 246, 0.13)"
              strokeWidth="1"
              fill="none"
            />

            {!reducedMotion && (
              <circle r="2.6" fill="#60A5FA" fillOpacity="0.9">
                <animateMotion
                  dur="16s"
                  repeatCount="indefinite"
                  path="M 148 245 L 250 112 L 670 128 L 752 270 L 640 386 L 230 378 Z"
                />
              </circle>
            )}

            {CONSTELLATION_NODES.map((node) => (
              <g key={node.label}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="14"
                  fill="#0F172A"
                  stroke="rgba(59, 130, 246, 0.28)"
                  strokeWidth="1"
                />
                <circle cx={node.x} cy={node.y} r="2.6" fill={node.color} />
                <text
                  x={node.x}
                  y={node.y + 25}
                  textAnchor="middle"
                  fill="#748483"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>

      {/* Main Focal Content */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10"
      >
        {/* Floating Level-3 Glass VIDYA Brand Mark */}
        <div className="flex justify-center mb-8">
          <div
            className={`relative w-16 h-16 rounded-2xl glass-l3 flex items-center justify-center ${
              reducedMotion ? '' : 'animate-gentle-float'
            }`}
          >
            <div
              className="absolute -inset-4 rounded-full pointer-events-none -z-10"
              style={{
                background:
                  'radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, transparent 70%)',
              }}
              aria-hidden="true"
            />
            <VidyaSymbol size={36} />
          </div>
        </div>

        {/* Editorial Headline */}
        <h2
          style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
          className="font-display font-bold text-[#F8FAFC] tracking-[-0.035em] leading-[1.06] max-w-4xl mx-auto"
        >
          Your future starts{' '}
          <span className="bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] bg-clip-text text-transparent">
            with what you learn today.
          </span>
        </h2>

        <p
          style={{ fontSize: 'clamp(1rem, 1.3vw, 1.15rem)' }}
          className="mt-5 text-[#94A3B8] max-w-xl mx-auto leading-relaxed"
        >
          Discover a smarter way to learn, grow, and prepare for your career.
        </p>

        {/* Action Buttons */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
          <button
            type="button"
            onClick={() => onOpenAuth?.('signup')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] text-[#080B14] shadow-[0_8px_32px_rgba(59,130,246,0.28)] hover:brightness-105 transition-all hover:scale-[1.02] active:scale-[0.98] inline-flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Start Your Journey</span>
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </button>

          <Link
            to="/learn"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full text-sm sm:text-base font-medium bg-[#0F172A] hover:bg-[#111827] text-[#F8FAFC] border border-[rgba(148,163,184,0.2)] hover:border-[rgba(59,130,246,0.45)] transition-colors inline-flex items-center justify-center gap-2"
          >
            <Compass size={16} className="text-[#3B82F6]" />
            <span>Explore VIDYA</span>
          </Link>
        </div>

        <div className="mt-12 pt-7 border-t border-[rgba(148,163,184,0.12)] flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-[#94A3B8] font-mono">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-[#3B82F6] shrink-0" />
            <span>Discover</span>
            <ArrowRight size={11} className="text-[#3B82F6]" aria-hidden="true" />
            <span>Learn</span>
            <ArrowRight size={11} className="text-[#3B82F6]" aria-hidden="true" />
            <span>Practice</span>
            <ArrowRight size={11} className="text-[#3B82F6]" aria-hidden="true" />
            <span>Grow</span>
          </div>
          <div className="flex items-center gap-2">
            <Cpu size={14} className="text-[#38BDF8] shrink-0" />
            <span>First-Principles CS Curriculum</span>
          </div>
          <div className="flex items-center gap-2">
            <Mic size={14} className="text-[#A78BFA] shrink-0" />
            <span>AI Skill & Interview Readiness</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
