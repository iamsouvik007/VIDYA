import React from 'react';

export type GlassLevel = 'subtle' | 'card' | 'floating';

interface GlassPanelProps {
  children: React.ReactNode;
  level?: GlassLevel;
  className?: string;
}

const LEVEL_CLASSES: Record<GlassLevel, string> = {
  subtle: 'glass-l1',
  card: 'glass-l2',
  floating: 'glass-l3',
};

export default function GlassPanel({
  children,
  level = 'card',
  className = '',
}: GlassPanelProps) {
  return (
    <div
      className={`relative rounded-2xl sm:rounded-3xl ${LEVEL_CLASSES[level]} overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
