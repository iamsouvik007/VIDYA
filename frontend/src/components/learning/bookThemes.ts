export interface BookPalette {
  coverGradient: string;
  spineBg: string;
  spineTitle: string;
  borderDefault: string;
  borderHover: string;
  accentHex: string;
  accentSoft: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  ruleColor: string;
  spineShortLabel: string;
  editionLabel: string;
  categoryLabel: string;
}

/**
 * Subject-specific muted hardcover textbook palettes.
 * Keeps covers distinct while remaining cohesive against Deep Slate Teal (#0D181D).
 */
export const BOOK_PALETTES: Record<string, BookPalette> = {
  'operating-systems': {
    coverGradient: 'linear-gradient(155deg, #133135 0%, #0E2427 52%, #0A1A1D 100%)',
    spineBg: 'linear-gradient(90deg, #071416 0%, #0E2629 55%, #071618 100%)',
    spineTitle: '#8FD6CB',
    borderDefault: 'rgba(55, 158, 145, 0.48)',
    borderHover: 'rgba(99, 191, 178, 0.72)',
    accentHex: '#379E91',
    accentSoft: '#63BFB2',
    badgeBg: 'rgba(55, 158, 145, 0.20)',
    badgeBorder: 'rgba(99, 191, 178, 0.46)',
    badgeText: '#8FD6CB',
    ruleColor: 'rgba(55, 158, 145, 0.34)',
    spineShortLabel: 'OPERATING SYSTEMS',
    editionLabel: 'EDITION I · CS-301',
    categoryLabel: 'Systems Engineering',
  },
  dbms: {
    coverGradient: 'linear-gradient(155deg, #142437 0%, #0E1B2A 55%, #0A131F 100%)',
    spineBg: 'linear-gradient(90deg, #070F18 0%, #101F31 55%, #08111B 100%)',
    spineTitle: '#9DC4DF',
    borderDefault: 'rgba(117, 168, 204, 0.32)',
    borderHover: 'rgba(117, 168, 204, 0.56)',
    accentHex: '#75A8CC',
    accentSoft: '#96C1DE',
    badgeBg: 'rgba(49, 95, 131, 0.26)',
    badgeBorder: 'rgba(117, 168, 204, 0.40)',
    badgeText: '#9DC4DF',
    ruleColor: 'rgba(117, 168, 204, 0.28)',
    spineShortLabel: 'DATABASE SYSTEMS',
    editionLabel: 'SERIES II · CS-302',
    categoryLabel: 'Data & Storage',
  },
  dsa: {
    coverGradient: 'linear-gradient(155deg, #1A2138 0%, #12172A 55%, #0D1120 100%)',
    spineBg: 'linear-gradient(90deg, #090C17 0%, #151B30 55%, #0B0E1A 100%)',
    spineTitle: '#A5B4E8',
    borderDefault: 'rgba(116, 140, 219, 0.24)',
    borderHover: 'rgba(128, 154, 232, 0.46)',
    accentHex: '#7B93DF',
    accentSoft: '#9FB2EC',
    badgeBg: 'rgba(84, 108, 190, 0.22)',
    badgeBorder: 'rgba(123, 147, 223, 0.34)',
    badgeText: '#B2C1F0',
    ruleColor: 'rgba(123, 147, 223, 0.24)',
    spineShortLabel: 'ALGORITHMS & DS',
    editionLabel: 'SERIES III · CS-201',
    categoryLabel: 'Core Theory',
  },
  oop: {
    coverGradient: 'linear-gradient(155deg, #212035 0%, #161524 55%, #100F1B 100%)',
    spineBg: 'linear-gradient(90deg, #0B0A13 0%, #1B192B 55%, #0D0C17 100%)',
    spineTitle: '#C8BFEF',
    borderDefault: 'rgba(155, 138, 229, 0.30)',
    borderHover: 'rgba(155, 138, 229, 0.54)',
    accentHex: '#9B8AE5',
    accentSoft: '#B9ACF0',
    badgeBg: 'rgba(124, 108, 188, 0.22)',
    badgeBorder: 'rgba(155, 138, 229, 0.36)',
    badgeText: '#C8BFEF',
    ruleColor: 'rgba(155, 138, 229, 0.26)',
    spineShortLabel: 'OBJECT-ORIENTED',
    editionLabel: 'SERIES IV · CS-202',
    categoryLabel: 'Software Design',
  },
  sql: {
    coverGradient: 'linear-gradient(155deg, #26221C 0%, #191714 55%, #12110F 100%)',
    spineBg: 'linear-gradient(90deg, #0D0C0A 0%, #1E1B16 55%, #0F0E0B 100%)',
    spineTitle: '#D9A66C',
    borderDefault: 'rgba(217, 166, 108, 0.30)',
    borderHover: 'rgba(217, 166, 108, 0.52)',
    accentHex: '#D9A66C',
    accentSoft: '#E3BC8F',
    badgeBg: 'rgba(217, 166, 108, 0.16)',
    badgeBorder: 'rgba(217, 166, 108, 0.36)',
    badgeText: '#E3BC8F',
    ruleColor: 'rgba(217, 166, 108, 0.26)',
    spineShortLabel: 'SQL & TUNING',
    editionLabel: 'SERIES V · CS-303',
    categoryLabel: 'Query Systems',
  },
  'computer-networks': {
    coverGradient: 'linear-gradient(155deg, #12242E 0%, #0C1A22 55%, #091319 100%)',
    spineBg: 'linear-gradient(90deg, #060E13 0%, #0F1F28 55%, #071016 100%)',
    spineTitle: '#9AC5D1',
    borderDefault: 'rgba(91, 163, 181, 0.24)',
    borderHover: 'rgba(116, 184, 200, 0.46)',
    accentHex: '#5FA3B4',
    accentSoft: '#88C0CE',
    badgeBg: 'rgba(71, 134, 152, 0.22)',
    badgeBorder: 'rgba(95, 163, 180, 0.34)',
    badgeText: '#A2CAD4',
    ruleColor: 'rgba(95, 163, 180, 0.24)',
    spineShortLabel: 'COMPUTER NETWORKS',
    editionLabel: 'SERIES VI · CS-401',
    categoryLabel: 'Network Protocols',
  },
};

export function getBookPalette(subjectId: string): BookPalette {
  return BOOK_PALETTES[subjectId] ?? BOOK_PALETTES['operating-systems'];
}
