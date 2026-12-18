import React from 'react';
import type { BookPalette } from './bookThemes';

interface BookSpineProps {
  palette: BookPalette;
  code: string;
  isActive: boolean;
}

/**
 * Narrow left hardcover spine with subtle binding groove, vertical title, and VIDYA mark.
 */
export default function BookSpine({ palette, code, isActive }: BookSpineProps) {
  return (
    <div
      className="relative w-7 sm:w-8 shrink-0 rounded-l-[10px] flex flex-col items-center justify-between py-4 select-none overflow-hidden border-r border-black/40"
      style={{ background: palette.spineBg }}
      aria-hidden="true"
    >
      {/* Active left spine metallic edge bar */}
      {isActive && (
        <span
          className="absolute inset-y-0 left-0 w-[2.5px]"
          style={{
            background: 'linear-gradient(180deg, #93C5FD 0%, #2563EB 55%, #1D4ED8 100%)',
          }}
        />
      )}

      {/* Subtle cloth binding hinge highlight */}
      <span
        className="pointer-events-none absolute inset-y-0 right-[3px] w-px opacity-30"
        style={{ backgroundColor: palette.accentSoft }}
      />

      {/* Tiny VIDYA diamond mark */}
      <span
        className="w-2.5 h-2.5 rotate-45 rounded-[1px] opacity-85"
        style={{
          border: `1px solid ${palette.accentHex}`,
          backgroundColor: isActive ? `${palette.accentHex}40` : 'transparent',
        }}
      />

      {/* Vertical Subject Spine Title */}
      <div
        className="text-[8.5px] font-mono font-semibold tracking-[0.22em] whitespace-nowrap uppercase opacity-80"
        style={{
          color: palette.spineTitle,
          writingMode: 'vertical-rl',
          transform: 'rotate(180deg)',
        }}
      >
        {palette.spineShortLabel}
      </div>

      {/* Tiny vertical code stamp */}
      <div
        className="text-[8px] font-mono tracking-wider opacity-65"
        style={{ color: palette.spineTitle }}
      >
        {code.replace('CS-', '')}
      </div>
    </div>
  );
}
