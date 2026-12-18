import type {
  AccentColorOption,
  CreatorStepMeta,
  ResumeTemplateMeta,
} from '../../types/resume';

export const RESUME_SCHEMA_VERSION = 1;
export const MAX_RESUME_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_PROFILE_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB
export const ACCEPTED_RESUME_EXTENSIONS = ['.pdf', '.docx'];
export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const RESUME_TEMPLATES: ResumeTemplateMeta[] = [
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional single-column layout with serif-inspired hierarchy and crisp rules.',
    atsNote: 'High parse clarity',
    supportsPhoto: false,
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Contemporary header accent bar with clean two-tone hierarchy and spacious rhythm.',
    atsNote: 'Balanced structure',
    supportsPhoto: false,
  },
  {
    id: 'minimal-image',
    name: 'Minimal Image',
    description: 'Refined editorial header featuring a circular portrait beside structured contact details.',
    atsNote: 'Ideal for portfolio roles',
    supportsPhoto: true,
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Typography-driven, compact layout stripped of unnecessary decoration.',
    atsNote: 'Very clean reading order',
    supportsPhoto: false,
  },
];

export const RESUME_ACCENT_COLORS: AccentColorOption[] = [
  { id: 'blue', label: 'Blue', hex: '#2563EB', softBg: '#EFF6FF' },
  { id: 'indigo', label: 'Indigo', hex: '#4F46E5', softBg: '#EEF2FF' },
  { id: 'purple', label: 'Purple', hex: '#7C3AED', softBg: '#F5F3FF' },
  { id: 'green', label: 'Green', hex: '#059669', softBg: '#ECFDF5' },
  { id: 'red', label: 'Red', hex: '#DC2626', softBg: '#FEF2F2' },
  { id: 'orange', label: 'Orange', hex: '#EA580C', softBg: '#FFF7ED' },
  { id: 'teal', label: 'Teal', hex: '#0D9488', softBg: '#F0FDFA' },
  { id: 'pink', label: 'Pink', hex: '#DB2777', softBg: '#FDF2F8' },
  { id: 'grey', label: 'Grey', hex: '#475569', softBg: '#F8FAFC' },
  { id: 'black', label: 'Black', hex: '#111827', softBg: '#F3F4F6' },
];

export const CREATOR_STEPS: CreatorStepMeta[] = [
  {
    id: 'personal',
    index: 0,
    label: 'Personal Information',
    shortLabel: 'Personal',
    description: 'Contact details, professional title, links, and optional portrait.',
  },
  {
    id: 'summary',
    index: 1,
    label: 'Professional Summary',
    shortLabel: 'Summary',
    description: 'A crisp 2–4 sentence snapshot of your background and focus.',
  },
  {
    id: 'experience',
    index: 2,
    label: 'Professional Experience',
    shortLabel: 'Experience',
    description: 'Roles, internships, impact bullets, and measurable outcomes.',
  },
  {
    id: 'education',
    index: 3,
    label: 'Education',
    shortLabel: 'Education',
    description: 'Degrees, coursework, academic institutions, and dates.',
  },
  {
    id: 'projects',
    index: 4,
    label: 'Projects',
    shortLabel: 'Projects',
    description: 'Technical builds, open-source work, stack, and live links.',
  },
  {
    id: 'skills',
    index: 5,
    label: 'Skills',
    shortLabel: 'Skills',
    description: 'Curated technical proficiencies and collaborative strengths.',
  },
];

export const EXAMPLE_SKILL_IDEAS = [
  'JavaScript',
  'TypeScript',
  'Python',
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'PostgreSQL',
  'Docker',
  'AWS',
  'Git',
  'Communication',
];

export const STRONG_ACTION_VERBS = new Set([
  'architected', 'automated', 'built', 'created', 'debugged', 'decreased',
  'delivered', 'deployed', 'designed', 'developed', 'drove', 'engineered',
  'enhanced', 'established', 'executed', 'expanded', 'implemented', 'improved',
  'increased', 'integrated', 'launched', 'led', 'maintained', 'mentored',
  'migrated', 'optimized', 'orchestrated', 'pioneered', 'published', 'reduced',
  'refactored', 'resolved', 'scaled', 'shipped', 'simplified', 'spearheaded',
  'streamlined', 'tested', 'transformed', 'upgraded', 'validated',
]);

export const VAGUE_PHRASES = [
  'responsible for',
  'worked on',
  'helped with',
  'assisted with',
  'duties included',
  'various tasks',
  'hardworking',
  'team player',
  'self-starter',
  'go-getter',
  'synergy',
  'etc.',
];

export const KNOWN_TECH_TERMS = [
  'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'go', 'golang', 'rust',
  'sql', 'nosql', 'postgresql', 'postgres', 'mysql', 'mongodb', 'redis', 'sqlite',
  'react', 'next.js', 'nextjs', 'vue', 'angular', 'node.js', 'nodejs', 'express',
  'fastapi', 'django', 'flask', 'spring', 'spring boot', 'graphql', 'rest', 'grpc',
  'html', 'css', 'tailwind', 'tailwindcss', 'sass', 'vite', 'webpack',
  'docker', 'kubernetes', 'k8s', 'aws', 'gcp', 'azure', 'terraform', 'ci/cd',
  'github actions', 'jenkins', 'linux', 'unix', 'git', 'github', 'nginx',
  'kafka', 'rabbitmq', 'elasticsearch', 'prisma', 'sequelize', 'mongoose',
  'jest', 'vitest', 'cypress', 'playwright', 'pytest', 'unit testing',
  'machine learning', 'deep learning', 'pytorch', 'tensorflow', 'pandas', 'numpy',
  'operating systems', 'dbms', 'data structures', 'algorithms', 'system design',
  'distributed systems', 'microservices', 'networking', 'tcp/ip', 'http',
  'agile', 'scrum', 'jira', 'figma', 'ui/ux', 'accessibility', 'performance',
  'security', 'oauth', 'jwt', 'authentication', 'caching', 'observability',
  'communication', 'leadership', 'mentoring', 'collaboration', 'problem solving',
];
