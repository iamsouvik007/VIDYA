import { Cpu, Database, Binary, Layers, Terminal, Network } from 'lucide-react';
import type { GlassColorVariant } from '../components/ui/LiquidGlassCard';

export interface SubjectItem {
  id: string;
  slug: string;
  aliases: string[];
  code: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Cpu;
  status: 'unlocked' | 'coming-soon';
  path: string;
  colorVariant: GlassColorVariant;
  accentColor: string;
}

/**
 * Centralized Subject Availability & Route Access Configuration.
 * STRICT RULE: Only Operating Systems (CS-301) is unlocked.
 * All other CS subjects remain locked and return a Coming Soon / Unavailable view.
 */
export const SUBJECTS_CATALOG: SubjectItem[] = [
  {
    id: 'operating-systems',
    slug: 'operating-systems',
    aliases: ['os', 'cs-301'],
    code: 'CS-301',
    title: 'Operating Systems',
    subtitle: '6 Units · 56 Lessons · MAKAUT CS-301 (37 Hours)',
    description:
      'Complete MAKAUT Operating Systems curriculum: OS architectures, Process/Thread scheduling, IPC, Deadlocks & Banker’s Algorithm, Virtual Memory paging & replacement, I/O, DMA, Disk scheduling & File systems.',
    icon: Cpu,
    status: 'unlocked',
    path: '/learn/operating-systems',
    colorVariant: 'teal',
    accentColor: '#3B82F6',
  },
  {
    id: 'dbms',
    slug: 'dbms',
    aliases: ['database-management-systems', 'cs-302'],
    code: 'CS-302',
    title: 'Database Management Systems',
    subtitle: 'Relational Theory & Storage',
    description:
      'Relational algebra, ACID transaction isolation, B+Tree storage engines, and write-ahead logging replication.',
    icon: Database,
    status: 'coming-soon',
    path: '/learn/dbms',
    colorVariant: 'cyan',
    accentColor: '#38BDF8',
  },
  {
    id: 'dsa',
    slug: 'dsa',
    aliases: ['data-structures-algorithms', 'cs-201'],
    code: 'CS-201',
    title: 'Data Structures & Algorithms',
    subtitle: 'Algorithmic Complexity & Structures',
    description:
      'Asymptotic analysis, trees, graphs, dynamic programming, and memory-efficient data representations.',
    icon: Binary,
    status: 'coming-soon',
    path: '/learn/dsa',
    colorVariant: 'indigo',
    accentColor: '#818CF8',
  },
  {
    id: 'oop',
    slug: 'oop',
    aliases: ['object-oriented-programming', 'cs-202'],
    code: 'CS-202',
    title: 'Object-Oriented Programming',
    subtitle: 'Design Patterns & Principles',
    description:
      'Encapsulation, inheritance, polymorphism, behavioral design patterns, and SOLID architecture.',
    icon: Layers,
    status: 'coming-soon',
    path: '/learn/oop',
    colorVariant: 'violet',
    accentColor: '#A78BFA',
  },
  {
    id: 'sql',
    slug: 'sql',
    aliases: ['sql-query-optimization', 'cs-303'],
    code: 'CS-303',
    title: 'SQL & Query Optimization',
    subtitle: 'Declarative Querying & Tuning',
    description:
      'Relational joins, query execution plans, composite indexing strategies, and latency tuning.',
    icon: Terminal,
    status: 'coming-soon',
    path: '/learn/sql',
    colorVariant: 'graphite',
    accentColor: '#38BDF8',
  },
  {
    id: 'computer-networks',
    slug: 'computer-networks',
    aliases: ['networks', 'cn', 'cs-401'],
    code: 'CS-401',
    title: 'Computer Networks',
    subtitle: 'Protocols & Packet Transport',
    description:
      'TCP/IP flow and congestion control, DNS resolution, TLS encryption, and socket routing.',
    icon: Network,
    status: 'coming-soon',
    path: '/learn/computer-networks',
    colorVariant: 'emerald',
    accentColor: '#34D399',
  },
];

export function findSubjectBySlug(slug: string | undefined): SubjectItem | undefined {
  if (!slug) return undefined;
  const normalized = slug.toLowerCase().trim();
  return SUBJECTS_CATALOG.find(
    (item) => item.slug === normalized || item.aliases.includes(normalized)
  );
}

export function isSubjectUnlocked(slug: string | undefined): boolean {
  const found = findSubjectBySlug(slug);
  return found?.status === 'unlocked';
}
