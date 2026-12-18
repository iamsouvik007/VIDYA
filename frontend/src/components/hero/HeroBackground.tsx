import React from 'react';

export default function HeroBackground() {
  return (
    <div
      className="absolute inset-0 -z-10 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* 1. Deep Midnight Obsidian Canvas */}
      <div className="absolute inset-0 z-0 bg-[#080B14]" />

      {/* 2. Precision Architectural Grid */}
      <div
        className="absolute inset-0 z-0 opacity-[0.055]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148, 163, 184, 0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.28) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* 3. Subtle Radial Teal Spotlight behind the right-hand book */}
      <div
        className="absolute z-0 top-1/4 right-[4%] w-[680px] h-[520px] rounded-full blur-[140px] opacity-25"
        style={{
          background: 'radial-gradient(circle, #2563EB 0%, #3B82F6 28%, transparent 70%)',
        }}
      />

      {/* 4. Soft Ambient Top Light below Navbar */}
      <div
        className="absolute z-0 -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[220px] rounded-full blur-[120px] opacity-16"
        style={{
          background:
            'radial-gradient(ellipse at center, #3B82F6 0%, #2563EB 40%, transparent 75%)',
        }}
      />

      {/* 5. Minimal Distant Knowledge Constellation Nodes */}
      <div className="absolute z-0 top-[18%] left-[12%] w-1.5 h-1.5 rounded-full bg-[#3B82F6] opacity-40 animate-pulse-glow" />
      <div className="absolute z-0 top-[42%] left-[6%] w-1 h-1 rounded-full bg-[#38BDF8] opacity-30" />
      <div className="absolute z-0 top-[15%] right-[22%] w-1.5 h-1.5 rounded-full bg-[#60A5FA] opacity-45 animate-pulse-glow" />
      <div className="absolute z-0 top-[65%] right-[10%] w-1 h-1 rounded-full bg-[#A78BFA] opacity-30" />

      {/* 6. Delicate Connected Faint Orbital Arcs */}
      <svg className="absolute inset-0 z-0 w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
        <circle
          cx="50%"
          cy="48%"
          r="420"
          fill="none"
          stroke="rgba(148, 163, 184, 0.35)"
          strokeWidth="0.75"
          strokeDasharray="3 6"
        />
        <circle
          cx="50%"
          cy="48%"
          r="680"
          fill="none"
          stroke="rgba(148, 163, 184, 0.22)"
          strokeWidth="0.75"
          strokeDasharray="4 8"
        />
      </svg>

      {/*
        7. OVERSIZED BACKGROUND VIDYA WATERMARK
        Shifted ~180–225px left of center on desktop (~90–120px further left than before)
        so the entire wordmark including its final "A" stays clearly recognizable in the
        left/central negative space, strictly behind foreground hero text & animated book.
      */}
      <div className="absolute inset-x-0 z-10 top-[30%] sm:top-[34%] lg:top-1/2 -translate-y-1/2 flex items-center justify-center overflow-hidden">
        <span
          className="font-display font-bold tracking-[0.1em] uppercase text-center whitespace-nowrap select-none pointer-events-none translate-x-0 md:-translate-x-14 lg:-translate-x-52 xl:-translate-x-64 2xl:-translate-x-72 -translate-y-[4%]"
          style={{
            fontSize: 'clamp(4rem, 14vw, 13.75rem)',
            lineHeight: 0.86,
            color: 'transparent',
            backgroundImage:
              'linear-gradient(180deg, rgba(96, 165, 250, 0.105) 0%, rgba(59, 130, 246, 0.042) 60%, rgba(8, 13, 14, 0.01) 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 12px 32px rgba(0, 0, 0, 0.55))',
          }}
        >
          VIDYA
        </span>
      </div>
    </div>
  );
}
