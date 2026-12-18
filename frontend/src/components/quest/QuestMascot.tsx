import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export type MascotMood = 'guide' | 'locked' | 'celebrate';

interface QuestMascotProps {
  mood?: MascotMood;
  message: string;
  align?: 'left' | 'right';
}

/**
 * Original VIDYA Knowledge Companion ("Vidi"):
 * A friendly, intelligent Midnight-Teal robot-book scholar with an open holographic book crest,
 * soft glowing eyes, and signal spark antenna. Distinct from any third-party branding.
 */
export default function QuestMascot({
  mood = 'guide',
  message,
  align = 'left',
}: QuestMascotProps) {
  const reducedMotion = useReducedMotion();

  const accentHex =
    mood === 'celebrate' ? '#34D399' : mood === 'locked' ? '#A78BFA' : '#60A5FA';

  return (
    <div
      className={`flex items-center gap-3 ${
        align === 'right' ? 'flex-row-reverse text-right' : 'flex-row text-left'
      }`}
    >
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : mood === 'celebrate'
            ? { y: [0, -6, 0], rotate: [-2, 2, -2] }
            : { y: [0, -4, 0] }
        }
        transition={
          reducedMotion
            ? undefined
            : { duration: mood === 'celebrate' ? 2.2 : 3.6, repeat: Infinity, ease: 'easeInOut' }
        }
        className="shrink-0 drop-shadow-[0_10px_22px_rgba(59,130,246,0.22)]"
      >
        <svg
          width="66"
          height="66"
          viewBox="0 0 72 72"
          fill="none"
          aria-label="VIDYA Knowledge Quest companion mascot"
          role="img"
        >
          {/* Open Holographic Book Wings / Collar behind companion */}
          <path
            d="M12 48 C22 44, 30 46, 36 51 C42 46, 50 44, 60 48 L57 60 C48 56, 41 58, 36 62 C31 58, 24 56, 15 60 Z"
            fill="#102526"
            stroke={accentHex}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <line x1="36" y1="51" x2="36" y2="62" stroke={accentHex} strokeWidth="1.4" />

          {/* Antenna Spark */}
          <line x1="36" y1="8" x2="36" y2="15" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
          <motion.circle
            cx="36"
            cy="7"
            r="3"
            fill={accentHex}
            animate={reducedMotion ? undefined : { opacity: [0.65, 1, 0.65], scale: [0.92, 1.12, 0.92] }}
            transition={reducedMotion ? undefined : { duration: 2.2, repeat: Infinity }}
          />

          {/* Compact Teal Head Shell */}
          <rect
            x="17"
            y="15"
            width="38"
            height="31"
            rx="12"
            fill="#080D1A"
            stroke="#93C5FD"
            strokeWidth="2"
          />

          {/* Visor Screen */}
          <rect x="22" y="21" width="28" height="15" rx="6" fill="#060B0C" />

          {/* Expressive Eyes with Subtle Blink */}
          <motion.g
            animate={reducedMotion ? undefined : { scaleY: [1, 1, 0.15, 1, 1] }}
            transition={
              reducedMotion
                ? undefined
                : { duration: 4.6, repeat: Infinity, times: [0, 0.9, 0.93, 0.96, 1] }
            }
            style={{ originY: '28px' }}
          >
            {mood === 'celebrate' ? (
              <>
                <path d="M27 29.5 C28.5 26.5, 31.5 26.5, 33 29.5" stroke="#34D399" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                <path d="M39 29.5 C40.5 26.5, 43.5 26.5, 45 29.5" stroke="#34D399" strokeWidth="2.4" strokeLinecap="round" fill="none" />
              </>
            ) : (
              <>
                <circle cx="30" cy="28.5" r="2.7" fill={accentHex} />
                <circle cx="42" cy="28.5" r="2.7" fill={accentHex} />
                <circle cx="29.1" cy="27.6" r="0.85" fill="#F8FAFC" />
                <circle cx="41.1" cy="27.6" r="0.85" fill="#F8FAFC" />
              </>
            )}
          </motion.g>

          {/* Subtle Smile */}
          <path
            d={mood === 'locked' ? 'M31 40.5 Q36 39.5 41 40.5' : 'M30.5 39.5 C33 42, 39 42, 41.5 39.5'}
            stroke="#93C5FD"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />

          {/* Gentle Waving Hand Accent */}
          <motion.circle
            cx={align === 'right' ? 11 : 61}
            cy="41"
            r="4.2"
            fill="#142B2C"
            stroke={accentHex}
            strokeWidth="1.6"
            animate={reducedMotion ? undefined : { y: [0, -3, 0] }}
            transition={reducedMotion ? undefined : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </motion.div>

      <div className="max-w-[230px] rounded-2xl bg-[#0F172A]/95 backdrop-blur-md border border-[rgba(59,130,246,0.28)] px-3.5 py-2.5 shadow-[0_12px_28px_rgba(2,6,23,0.35)]">
        <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#3B82F6] mb-0.5">
          Vidi · Study Companion
        </div>
        <p className="text-xs text-[#CBD5E1] leading-snug">{message}</p>
      </div>
    </div>
  );
}
