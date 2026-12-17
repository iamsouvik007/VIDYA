import React from 'react';

export default function LandingHeroBackground() {
  return (
    <div
      className="absolute inset-0 -z-10 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* 1. Deep Midnight Navy Canvas */}
      <div className="absolute inset-0 z-0 bg-[#070B14]" />

      {/* 2. Precision Architectural Technical Grid (Slate 800 subtle lines) */}
      <div
        className="absolute inset-0 z-0 opacity-[0.36]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(30, 41, 59, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 41, 59, 0.45) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 82% 74% at 50% 42%, black 32%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 82% 74% at 50% 42%, black 32%, transparent 100%)',
        }}
      />

      {/* Horizontal Background-Only Edge Vignette darkening outer 8-12% to Deep Navy */}
      <div className="lp-edge-vignette absolute inset-0 z-[1]" />

      {/* 3. Subtle Teal Spotlight behind Right-Hand Book */}
      <div
        className="absolute z-0 top-[22%] right-[3%] w-[640px] h-[500px] rounded-full blur-[140px] opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(32, 201, 183, 0.36) 0%, rgba(54, 224, 204, 0.12) 38%, transparent 72%)',
        }}
      />

      {/* 4. Soft Ambient Top Light below Glass Navbar + restrained AI pink trace */}
      <div
        className="absolute z-0 -top-32 left-1/2 -translate-x-1/2 w-[820px] h-[240px] rounded-full blur-[120px] opacity-16"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(32, 201, 183, 0.42) 0%, rgba(244, 114, 182, 0.12) 55%, transparent 80%)',
        }}
      />

      {/* 5. Minimal Distant Starlight Nodes */}
      <div className="absolute z-0 top-[18%] left-[12%] w-1.5 h-1.5 rounded-full bg-[#20C9B7] opacity-45 animate-pulse-glow" />
      <div className="absolute z-0 top-[42%] left-[6%] w-1 h-1 rounded-full bg-[#80E8DA] opacity-35" />
      <div className="absolute z-0 top-[15%] right-[22%] w-1.5 h-1.5 rounded-full bg-[#36E0CC] opacity-45 animate-pulse-glow" />
      <div className="absolute z-0 top-[64%] right-[10%] w-1.5 h-1.5 rounded-full bg-[#F472B6] opacity-35" />

      {/* 6. Faint Orbital Geometry */}
      <svg className="absolute inset-0 z-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <circle
          cx="50%"
          cy="48%"
          r="420"
          fill="none"
          stroke="rgba(51, 65, 85, 0.55)"
          strokeWidth="0.75"
          strokeDasharray="3 6"
        />
        <circle
          cx="50%"
          cy="48%"
          r="680"
          fill="none"
          stroke="rgba(30, 41, 59, 0.7)"
          strokeWidth="0.75"
          strokeDasharray="4 8"
        />
      </svg>

      {/* 7. Oversized Background VIDYA Watermark — shifted left cleanly so trailing "A" stays recognizable */}
      <div className="absolute inset-x-0 z-10 top-[30%] sm:top-[34%] lg:top-1/2 -translate-y-1/2 flex items-center justify-center overflow-hidden">
        <span
          className="font-display font-bold tracking-[0.1em] uppercase text-center whitespace-nowrap select-none pointer-events-none translate-x-0 md:-translate-x-14 lg:-translate-x-52 xl:-translate-x-64 2xl:-translate-x-72 -translate-y-[4%]"
          style={{
            fontSize: 'clamp(4rem, 14vw, 13.75rem)',
            lineHeight: 0.86,
            color: 'transparent',
            backgroundImage:
              'linear-gradient(180deg, rgba(54, 224, 204, 0.085) 0%, rgba(32, 201, 183, 0.032) 60%, rgba(7, 11, 20, 0.01) 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 12px 32px rgba(2, 6, 23, 0.65))',
          }}
        >
          VIDYA
        </span>
      </div>
    </div>
  );
}
