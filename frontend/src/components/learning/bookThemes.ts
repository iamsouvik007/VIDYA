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
 * Subject-specific ultra-dark hardcover textbook palettes.
 * Anodized metallic teal is reserved strictly for unlocked CS-301 (Operating Systems)
 * against the Obsidian Carbon canvas (#06090D).
 */
export const BOOK_PALETTES: Record<string, BookPalette> = {
  'operating-systems': {
    coverGradient: 'linear-gradient(155deg, #102426 0%, #091619 52%, #050C0E 100%)',
    spineBg: 'linear-gradient(90deg, #040A0C 0%, #0D1E21 55%, #050C0E 100%)',
    spineTitle: '#8CC8C4',
    borderDefault: 'rgba(111, 178, 174, 0.34)',
    borderHover: 'rgba(140, 200, 196, 0.62)',
    accentHex: '#2D7D7B',
    accentSoft: '#8CC8C4',
    badgeBg: 'rgba(45, 125, 123, 0.22)',
    badgeBorder: 'rgba(111, 178, 174, 0.44)',
    badgeText: '#8CC8C4',
    ruleColor: 'rgba(111, 178, 174, 0.24)',
    spineShortLabel: 'OPERATING SYSTEMS',
    editionLabel: 'EDITION I · CS-301',
    categoryLabel: 'Systems Engineering',
  },
  dbms: {
    coverGradient: 'linear-gradient(155deg, #0E1824 0%, #091019 55%, #05090F 100%)',
    spineBg: 'linear-gradient(90deg, #04080D 0%, #0C1622 55%, #05090F 100%)',
    spineTitle: '#96B9D6',
    borderDefault: 'rgba(109, 152, 188, 0.22)',
    borderHover: 'rgba(109, 152, 188, 0.44)',
    accentHex: '#6D98BC',
    accentSoft: '#96B9D6',
    badgeBg: 'rgba(109, 152, 188, 0.16)',
    badgeBorder: 'rgba(109, 152, 188, 0.32)',
    badgeText: '#96B9D6',
    ruleColor: 'rgba(109, 152, 188, 0.18)',
    spineShortLabel: 'DATABASE SYSTEMS',
    editionLabel: 'SERIES II · CS-302',
    categoryLabel: 'Data & Storage',
  },
  dsa: {
    coverGradient: 'linear-gradient(155deg, #101526 0%, #0A0E1B 55%, #060912 100%)',
    spineBg: 'linear-gradient(90deg, #05070E 0%, #0E1324 55%, #060912 100%)',
    spineTitle: '#9BAAE0',
    borderDefault: 'rgba(138, 154, 216, 0.20)',
    borderHover: 'rgba(138, 154, 216, 0.40)',
    accentHex: '#4C5E9B',
    accentSoft: '#9BAAE0',
    badgeBg: 'rgba(76, 94, 155, 0.20)',
    badgeBorder: 'rgba(138, 154, 216, 0.30)',
    badgeText: '#A6B3E5',
    ruleColor: 'rgba(138, 154, 216, 0.16)',
    spineShortLabel: 'ALGORITHMS & DS',
    editionLabel: 'SERIES III · CS-201',
    categoryLabel: 'Core Theory',
  },
  oop: {
    coverGradient: 'linear-gradient(155deg, #141323 0%, #0D0C17 55%, #07070E 100%)',
    spineBg: 'linear-gradient(90deg, #06050B 0%, #121121 55%, #07070E 100%)',
    spineTitle: '#B8ADEA',
    borderDefault: 'rgba(150, 135, 220, 0.22)',
    borderHover: 'rgba(150, 135, 220, 0.42)',
    accentHex: '#9687DC',
    accentSoft: '#B8ADEA',
    badgeBg: 'rgba(150, 135, 220, 0.16)',
    badgeBorder: 'rgba(150, 135, 220, 0.30)',
    badgeText: '#B8ADEA',
    ruleColor: 'rgba(150, 135, 220, 0.18)',
    spineShortLabel: 'OBJECT-ORIENTED',
    editionLabel: 'SERIES IV · CS-202',
    categoryLabel: 'Software Design',
  },
  sql: {
    coverGradient: 'linear-gradient(155deg, #191613 0%, #110F0D 55%, #090807 100%)',
    spineBg: 'linear-gradient(90deg, #070605 0%, #161310 55%, #090807 100%)',
    spineTitle: '#CCA068',
    borderDefault: 'rgba(204, 160, 104, 0.22)',
    borderHover: 'rgba(204, 160, 104, 0.42)',
    accentHex: '#CCA068',
    accentSoft: '#DDB788',
    badgeBg: 'rgba(204, 160, 104, 0.14)',
    badgeBorder: 'rgba(204, 160, 104, 0.30)',
    badgeText: '#DDB788',
    ruleColor: 'rgba(204, 160, 104, 0.18)',
    spineShortLabel: 'SQL & TUNING',
    editionLabel: 'SERIES V · CS-303',
    categoryLabel: 'Query Systems',
  },
  'computer-networks': {
    coverGradient: 'linear-gradient(155deg, #0C181E 0%, #081116 55%, #050A0E 100%)',
    spineBg: 'linear-gradient(90deg, #04080B 0%, #0B151B 55%, #050A0E 100%)',
    spineTitle: '#8FB5C2',
    borderDefault: 'rgba(109, 152, 188, 0.18)',
    borderHover: 'rgba(143, 181, 194, 0.38)',
    accentHex: '#5D8F9E',
    accentSoft: '#8FB5C2',
    badgeBg: 'rgba(93, 143, 158, 0.16)',
    badgeBorder: 'rgba(143, 181, 194, 0.28)',
    badgeText: '#9AC0CC',
    ruleColor: 'rgba(143, 181, 194, 0.16)',
    spineShortLabel: 'COMPUTER NETWORKS',
    editionLabel: 'SERIES VI · CS-401',
    categoryLabel: 'Network Protocols',
  },
};

export function getBookPalette(subjectId: string): BookPalette {
  return BOOK_PALETTES[subjectId] ?? BOOK_PALETTES['operating-systems'];
}
