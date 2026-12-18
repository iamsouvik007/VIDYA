import React from 'react';

interface BookArtworkProps {
  subjectId: string;
  accentHex: string;
  accentSoft: string;
}

/**
 * Distinct, restrained geometric technical illustrations for each CS textbook cover.
 */
export default function BookArtwork({
  subjectId,
  accentHex,
  accentSoft,
}: BookArtworkProps) {
  switch (subjectId) {
    case 'operating-systems':
      // Layered kernel rings + CPU scheduler bus traces
      return (
        <svg viewBox="0 0 220 92" className="w-full h-[86px]" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="208" height="80" rx="8" stroke={accentHex} strokeOpacity="0.22" strokeWidth="1" />
          {/* Scheduler lanes */}
          <line x1="22" y1="26" x2="198" y2="26" stroke={accentHex} strokeOpacity="0.16" strokeDasharray="3 4" />
          <line x1="22" y1="46" x2="198" y2="46" stroke={accentHex} strokeOpacity="0.16" strokeDasharray="3 4" />
          <line x1="22" y1="66" x2="198" y2="66" stroke={accentHex} strokeOpacity="0.16" strokeDasharray="3 4" />
          {/* Execution time quanta blocks */}
          <rect x="28" y="19" width="38" height="14" rx="3" fill={accentHex} fillOpacity="0.22" stroke={accentHex} strokeOpacity="0.5" strokeWidth="1" />
          <rect x="74" y="39" width="48" height="14" rx="3" fill={accentSoft} fillOpacity="0.18" stroke={accentSoft} strokeOpacity="0.45" strokeWidth="1" />
          <rect x="130" y="59" width="32" height="14" rx="3" fill={accentHex} fillOpacity="0.22" stroke={accentHex} strokeOpacity="0.5" strokeWidth="1" />
          {/* Concentric Kernel / User Protection Rings */}
          <g transform="translate(174, 46)">
            <circle r="24" stroke={accentHex} strokeOpacity="0.26" strokeWidth="1" />
            <circle r="15" stroke={accentSoft} strokeOpacity="0.42" strokeWidth="1" />
            <circle r="6" fill={accentHex} fillOpacity="0.45" stroke={accentSoft} strokeWidth="1" />
          </g>
          {/* Context switch arcs */}
          <path d="M66 26 C70 26, 70 46, 74 46" stroke={accentSoft} strokeOpacity="0.55" strokeWidth="1.2" />
          <path d="M122 46 C126 46, 126 66, 130 66" stroke={accentSoft} strokeOpacity="0.55" strokeWidth="1.2" />
        </svg>
      );

    case 'dbms':
      // B+Tree index nodes & relational cylinder stack
      return (
        <svg viewBox="0 0 220 92" className="w-full h-[86px]" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="208" height="80" rx="8" stroke={accentHex} strokeOpacity="0.20" strokeWidth="1" />
          {/* Storage cylinders left */}
          <g transform="translate(30, 20)">
            <ellipse cx="22" cy="8" rx="20" ry="6" fill={accentHex} fillOpacity="0.18" stroke={accentHex} strokeOpacity="0.5" />
            <path d="M2 8 V24 C2 27.3 11 30 22 30 C33 30 42 27.3 42 24 V8" stroke={accentHex} strokeOpacity="0.42" />
            <path d="M2 24 V40 C2 43.3 11 46 22 46 C33 46 42 43.3 42 40 V24" stroke={accentSoft} strokeOpacity="0.34" />
          </g>
          {/* B+Tree hierarchy right */}
          <line x1="142" y1="26" x2="108" y2="50" stroke={accentHex} strokeOpacity="0.38" strokeWidth="1" />
          <line x1="142" y1="26" x2="142" y2="50" stroke={accentHex} strokeOpacity="0.38" strokeWidth="1" />
          <line x1="142" y1="26" x2="178" y2="50" stroke={accentHex} strokeOpacity="0.38" strokeWidth="1" />
          <rect x="120" y="16" width="44" height="14" rx="3" fill={accentHex} fillOpacity="0.2" stroke={accentSoft} strokeOpacity="0.5" />
          <rect x="92" y="50" width="28" height="16" rx="3" fill={accentHex} fillOpacity="0.14" stroke={accentHex} strokeOpacity="0.4" />
          <rect x="128" y="50" width="28" height="16" rx="3" fill={accentHex} fillOpacity="0.14" stroke={accentHex} strokeOpacity="0.4" />
          <rect x="164" y="50" width="28" height="16" rx="3" fill={accentHex} fillOpacity="0.14" stroke={accentHex} strokeOpacity="0.4" />
          <line x1="120" y1="58" x2="128" y2="58" stroke={accentSoft} strokeOpacity="0.5" strokeDasharray="2 2" />
          <line x1="156" y1="58" x2="164" y2="58" stroke={accentSoft} strokeOpacity="0.5" strokeDasharray="2 2" />
        </svg>
      );

    case 'dsa':
      // Balanced binary graph + asymptotic curve
      return (
        <svg viewBox="0 0 220 92" className="w-full h-[86px]" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="208" height="80" rx="8" stroke={accentHex} strokeOpacity="0.20" strokeWidth="1" />
          {/* Binary tree left */}
          <line x1="58" y1="24" x2="36" y2="48" stroke={accentHex} strokeOpacity="0.4" />
          <line x1="58" y1="24" x2="80" y2="48" stroke={accentHex} strokeOpacity="0.4" />
          <line x1="36" y1="48" x2="24" y2="70" stroke={accentHex} strokeOpacity="0.32" />
          <line x1="36" y1="48" x2="48" y2="70" stroke={accentHex} strokeOpacity="0.32" />
          <line x1="80" y1="48" x2="68" y2="70" stroke={accentHex} strokeOpacity="0.32" />
          <line x1="80" y1="48" x2="92" y2="70" stroke={accentHex} strokeOpacity="0.32" />
          <circle cx="58" cy="24" r="6" fill={accentHex} fillOpacity="0.32" stroke={accentSoft} />
          <circle cx="36" cy="48" r="5" fill={accentHex} fillOpacity="0.2" stroke={accentHex} />
          <circle cx="80" cy="48" r="5" fill={accentHex} fillOpacity="0.2" stroke={accentHex} />
          <circle cx="24" cy="70" r="3.5" fill={accentSoft} fillOpacity="0.35" />
          <circle cx="48" cy="70" r="3.5" fill={accentSoft} fillOpacity="0.35" />
          <circle cx="68" cy="70" r="3.5" fill={accentSoft} fillOpacity="0.35" />
          <circle cx="92" cy="70" r="3.5" fill={accentSoft} fillOpacity="0.35" />
          {/* Complexity plot right */}
          <path d="M124 70 H196" stroke={accentHex} strokeOpacity="0.35" />
          <path d="M124 70 V20" stroke={accentHex} strokeOpacity="0.35" />
          <path d="M124 68 Q154 62 194 24" stroke={accentSoft} strokeOpacity="0.65" strokeWidth="1.4" />
          <path d="M124 68 Q164 56 194 46" stroke={accentHex} strokeOpacity="0.45" strokeDasharray="3 3" />
        </svg>
      );

    case 'oop':
      // Modular architectural blocks & inheritance connectors
      return (
        <svg viewBox="0 0 220 92" className="w-full h-[86px]" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="208" height="80" rx="8" stroke={accentHex} strokeOpacity="0.20" strokeWidth="1" />
          <rect x="74" y="16" width="72" height="22" rx="4" fill={accentHex} fillOpacity="0.20" stroke={accentSoft} strokeOpacity="0.5" />
          <line x1="84" y1="27" x2="136" y2="27" stroke={accentSoft} strokeOpacity="0.4" />
          <path d="M110 38 V48 M54 48 H166 M54 48 V56 M110 48 V56 M166 48 V56" stroke={accentHex} strokeOpacity="0.45" />
          <rect x="28" y="56" width="52" height="20" rx="4" fill={accentHex} fillOpacity="0.14" stroke={accentHex} strokeOpacity="0.42" />
          <rect x="84" y="56" width="52" height="20" rx="4" fill={accentHex} fillOpacity="0.14" stroke={accentHex} strokeOpacity="0.42" />
          <rect x="140" y="56" width="52" height="20" rx="4" fill={accentHex} fillOpacity="0.14" stroke={accentHex} strokeOpacity="0.42" />
        </svg>
      );

    case 'sql':
      // Relational schema grid & query plan lines
      return (
        <svg viewBox="0 0 220 92" className="w-full h-[86px]" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="208" height="80" rx="8" stroke={accentHex} strokeOpacity="0.20" strokeWidth="1" />
          {/* Table A */}
          <rect x="24" y="20" width="72" height="52" rx="4" fill={accentHex} fillOpacity="0.08" stroke={accentHex} strokeOpacity="0.42" />
          <line x1="24" y1="34" x2="96" y2="34" stroke={accentHex} strokeOpacity="0.35" />
          <line x1="24" y1="48" x2="96" y2="48" stroke={accentHex} strokeOpacity="0.18" />
          <line x1="24" y1="60" x2="96" y2="60" stroke={accentHex} strokeOpacity="0.18" />
          <line x1="50" y1="34" x2="50" y2="72" stroke={accentHex} strokeOpacity="0.2" />
          {/* Foreign key connector */}
          <path d="M96 42 H112 V54 H124" stroke={accentSoft} strokeOpacity="0.6" strokeWidth="1.2" />
          <circle cx="96" cy="42" r="2.5" fill={accentSoft} />
          <circle cx="124" cy="54" r="2.5" fill={accentSoft} />
          {/* Table B */}
          <rect x="124" y="20" width="72" height="52" rx="4" fill={accentHex} fillOpacity="0.08" stroke={accentSoft} strokeOpacity="0.42" />
          <line x1="124" y1="34" x2="196" y2="34" stroke={accentSoft} strokeOpacity="0.35" />
          <line x1="124" y1="48" x2="196" y2="48" stroke={accentHex} strokeOpacity="0.18" />
          <line x1="124" y1="60" x2="196" y2="60" stroke={accentHex} strokeOpacity="0.18" />
          <line x1="152" y1="34" x2="152" y2="72" stroke={accentHex} strokeOpacity="0.2" />
        </svg>
      );

    case 'computer-networks':
    default:
      // Packet mesh topology
      return (
        <svg viewBox="0 0 220 92" className="w-full h-[86px]" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="208" height="80" rx="8" stroke={accentHex} strokeOpacity="0.20" strokeWidth="1" />
          <path d="M36 58 L78 26 L132 34 L182 22 M36 58 L92 66 L132 34 L166 66 L182 22" stroke={accentHex} strokeOpacity="0.32" strokeWidth="1.1" />
          <path d="M78 26 L92 66" stroke={accentSoft} strokeOpacity="0.4" strokeDasharray="3 3" />
          <circle cx="36" cy="58" r="5" fill={accentHex} fillOpacity="0.24" stroke={accentSoft} />
          <circle cx="78" cy="26" r="5.5" fill={accentHex} fillOpacity="0.28" stroke={accentSoft} />
          <circle cx="92" cy="66" r="4.5" fill={accentHex} fillOpacity="0.20" stroke={accentHex} />
          <circle cx="132" cy="34" r="6" fill={accentSoft} fillOpacity="0.28" stroke={accentSoft} />
          <circle cx="166" cy="66" r="4.5" fill={accentHex} fillOpacity="0.20" stroke={accentHex} />
          <circle cx="182" cy="22" r="5" fill={accentHex} fillOpacity="0.24" stroke={accentSoft} />
        </svg>
      );
  }
}
