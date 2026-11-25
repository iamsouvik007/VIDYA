import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Cpu,
  Database,
  Binary,
  Layers,
  Terminal,
  Network,
  Lock,
  ArrowRight,
  BookOpen,
  Search,
} from 'lucide-react';
import StudentLayout from '../components/dashboard/StudentLayout';
import LiquidGlassCard from '../components/ui/LiquidGlassCard';

interface SubjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Cpu;
  status: 'unlocked' | 'coming-soon';
  path: string;
  colorVariant: 'teal' | 'cyan' | 'indigo' | 'graphite' | 'violet' | 'emerald';
  accentColor: string;
}

export const SUBJECTS_CATALOG: SubjectItem[] = [
  {
    id: 'operating-systems',
    code: 'CS-301',
    title: 'Operating Systems',
    subtitle: 'Kernel Architecture & Concurrency',
    description: 'Hardware abstractions, process scheduling, virtual memory management, and file systems.',
    icon: Cpu,
    status: 'unlocked',
    path: '/learn/operating-systems',
    colorVariant: 'teal',
    accentColor: '#20C9B7',
  },
  {
    id: 'dbms',
    code: 'CS-302',
    title: 'Database Management Systems',
    subtitle: 'Relational Theory & Storage',
    description: 'Relational algebra, transaction management (ACID), B+Tree storage engines, and WAL replication.',
    icon: Database,
    status: 'coming-soon',
    path: '#',
    colorVariant: 'cyan',
    accentColor: '#38BDF8',
  },
  {
    id: 'dsa',
    code: 'CS-201',
    title: 'Data Structures & Algorithms',
    subtitle: 'Algorithmic Complexity & Structures',
    description: 'Asymptotic analysis, trees, graphs, dynamic programming, and memory-efficient data representations.',
    icon: Binary,
    status: 'coming-soon',
    path: '#',
    colorVariant: 'indigo',
    accentColor: '#818CF8',
  },
  {
    id: 'oop',
    code: 'CS-202',
    title: 'Object-Oriented Programming',
    subtitle: 'Design Patterns & Principles',
    description: 'Encapsulation, inheritance, polymorphism, abstract design patterns, and SOLID architecture.',
    icon: Layers,
    status: 'coming-soon',
    path: '#',
    colorVariant: 'violet',
    accentColor: '#A78BFA',
  },
  {
    id: 'sql',
    code: 'CS-303',
    title: 'SQL & Query Optimization',
    subtitle: 'Declarative Querying & Tuning',
    description: 'Relational joins, execution query plan analysis, indexing strategies, and database benchmarks.',
    icon: Terminal,
    status: 'coming-soon',
    path: '#',
    colorVariant: 'graphite',
    accentColor: '#38BDF8',
  },
  {
    id: 'computer-networks',
    code: 'CS-401',
    title: 'Computer Networks',
    subtitle: 'Protocols & Packet Transport',
    description: 'OSI layers, TCP/IP flow control, DNS resolution, TLS encryption, and distributed socket routing.',
    icon: Network,
    status: 'coming-soon',
    path: '#',
    colorVariant: 'emerald',
    accentColor: '#34D399',
  },
];

export default function LearningHubPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSubjects = SUBJECTS_CATALOG.filter(
    (subj) =>
      subj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subj.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subj.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <StudentLayout activeModule="learn" breadcrumbs={[{ label: 'Choose Your Subject' }]}>
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142021] border border-[rgba(32,201,183,0.3)] text-xs font-mono text-[#20C9B7]">
            <BookOpen size={14} />
            <span>LEARNING HUB</span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F5F7F7] tracking-tight">
            Choose Your Subject
          </h1>

          <p className="text-sm sm:text-base text-[#A3B1B0] leading-relaxed">
            Explore your computer science subjects and continue your learning journey.
          </p>

          <div className="pt-2 relative max-w-md">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#748483]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter subjects by name or code..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0D1415] border border-[rgba(150,190,185,0.16)] text-xs text-[#F5F7F7] placeholder-[#748483] focus:outline-hidden focus:border-[#20C9B7] transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {filteredSubjects.map((subject) => {
            const Icon = subject.icon;
            const isUnlocked = subject.status === 'unlocked';

            if (isUnlocked) {
              return (
                <Link
                  key={subject.id}
                  to={subject.path}
                  className="group relative block focus:outline-hidden"
                >
                  <LiquidGlassCard
                    colorVariant={subject.colorVariant}
                    className="p-6 h-full flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-xl bg-[#192728] border border-[rgba(32,201,183,0.35)] flex items-center justify-center text-[#20C9B7] group-hover:scale-105 transition-transform">
                          <Icon size={24} />
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-[#36E0CC] font-bold px-2.5 py-0.5 rounded-full bg-[#20C9B7]/15 border border-[rgba(32,201,183,0.3)]">
                            Active
                          </span>
                          <span className="font-mono text-xs text-[#748483]">{subject.code}</span>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <h2 className="font-display font-bold text-lg text-[#F5F7F7] group-hover:text-[#36E0CC] transition-colors">
                          {subject.title}
                        </h2>
                        <div className="text-xs font-mono text-[#20C9B7]">{subject.subtitle}</div>
                        <p className="text-xs text-[#A3B1B0] leading-relaxed pt-1">
                          {subject.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-[rgba(150,190,185,0.13)] flex items-center justify-between text-xs font-display font-bold text-[#20C9B7] group-hover:text-[#F5F7F7] transition-colors">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                        <span>Ready to Study</span>
                      </div>
                      <div className="flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                        <span>Start Learning</span>
                        <ArrowRight size={14} />
                      </div>
                    </div>
                  </LiquidGlassCard>
                </Link>
              );
            }

            return (
              <div
                key={subject.id}
                className="rounded-2xl bg-[#0D1415]/90 border border-[rgba(150,190,185,0.12)] p-6 flex flex-col justify-between opacity-75 cursor-not-allowed select-none relative overflow-hidden"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className="w-12 h-12 rounded-xl bg-[#101819] border border-[rgba(150,190,185,0.14)] flex items-center justify-center"
                      style={{ color: subject.accentColor, opacity: 0.7 }}
                    >
                      <Icon size={22} />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 font-mono text-[10px] text-[#748483] px-2.5 py-0.5 rounded-full bg-[#142021] border border-[rgba(150,190,185,0.13)]">
                        <Lock size={10} />
                        <span>Coming Soon</span>
                      </span>
                      <span className="font-mono text-xs text-[#515F5E]">{subject.code}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="font-display font-bold text-lg text-[#A3B1B0]">{subject.title}</h2>
                    <div className="text-xs font-mono text-[#748483]">{subject.subtitle}</div>
                    <p className="text-xs text-[#748483] leading-relaxed pt-1">
                      {subject.description}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-[rgba(150,190,185,0.1)] flex items-center justify-between text-xs font-mono text-[#515F5E]">
                  <span>Curriculum in development</span>
                  <div className="flex items-center gap-1">
                    <Lock size={12} />
                    <span>Locked</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </StudentLayout>
  );
}
