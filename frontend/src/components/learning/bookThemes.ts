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
    borderDefault: 'rgba(53, 180, 165, 0.42)',
    borderHover: 'rgba(99, 200, 185, 0.68)',
    accentHex: '#35B4A5',
    accentSoft: '#63C8B9',
    badgeBg: 'rgba(38, 155, 141, 0.20)',
    badgeBorder: 'rgba(53, 180, 165, 0.44)',
    badgeText: '#8FD6CB',
    ruleColor: 'rgba(53, 180, 165, 0.30)',
    spineShortLabel: 'OPERATING SYSTEMS',
    editionLabel: 'EDITION I · CS-301',
    categoryLabel: 'Systems Engineering',
  },
  dbms: {
    coverGradient: 'linear-gradient(155deg, #142437 0%, #0E1B2A 55%, #0A131F 100%)',
    spineBg: 'linear-gradient(90deg, #070F18 0%, #101F31 55%, #08111B 100%)',
    spineTitle: '#9DC4DF',
    borderDefault: 'rgba(79, 167, 189, 0.24)',
    borderHover: 'rgba(106, 168, 210, 0.46)',
    accentHex: '#6BA7D0',
    accentSoft: '#8BC0E3',
    badgeBg: 'rgba(49, 95, 131, 0.26)',
    badgeBorder: 'rgba(107, 167, 208, 0.34)',
    badgeText: '#9DC4DF',
    ruleColor: 'rgba(107, 167, 208, 0.24)',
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
    coverGradient: 'linear-gradient(155deg, #21202D 0%, #161520 55%, #100F18 100%)',
    spineBg: 'linear-gradient(90deg, #0B0A11 0%, #1B1927 55%, #0D0C14 100%)',
    spineTitle: '#BEB4D9',
    borderDefault: 'rgba(155, 138, 196, 0.24)',
    borderHover: 'rgba(173, 158, 210, 0.46)',
    accentHex: '#9E8EC7',
    accentSoft: '#BEB4D9',
    badgeBg: 'rgba(124, 108, 168, 0.20)',
    badgeBorder: 'rgba(158, 142, 199, 0.32)',
    badgeText: '#C9C0E0',
    ruleColor: 'rgba(158, 142, 199, 0.24)',
    spineShortLabel: 'OBJECT-ORIENTED',
    editionLabel: 'SERIES IV · CS-202',
    categoryLabel: 'Software Design',
  },
  sql: {
    coverGradient: 'linear-gradient(155deg, #24221E 0%, #191714 55%, #12110F 100%)',
    spineBg: 'linear-gradient(90deg, #0D0C0A 0%, #1E1B17 55%, #0F0E0B 100%)',
    spineTitle: '#CFBA9E',
    borderDefault: 'rgba(181, 143, 102, 0.26)',
    borderHover: 'rgba(199, 164, 125, 0.46)',
    accentHex: '#B58F66',
    accentSoft: '#CEB290',
    badgeBg: 'rgba(156, 120, 82, 0.20)',
    badgeBorder: 'rgba(181, 143, 102, 0.34)',
    badgeText: '#D5BFA1',
    ruleColor: 'rgba(181, 143, 102, 0.24)',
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
