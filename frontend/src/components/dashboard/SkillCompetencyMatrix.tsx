import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Minus } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface CompetencyItem {
  id: string;
  name: string;
  level: number;
  status: 'Mastered' | 'Advanced' | 'Proficient' | 'In Progress';
  trend: 'up' | 'stable';
  delta: string;
  focusNote: string;
}

const SKILLS: CompetencyItem[] = [
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    level: 95,
    status: 'Mastered',
    trend: 'up',
    delta: '+4%',
    focusNote: 'Trees, Graphs & DP optimal · Next: Segment Trees',
  },
  {
    id: 'os',
    name: 'Operating Systems',
    level: 92,
    status: 'Mastered',
    trend: 'up',
    delta: '+6%',
    focusNote: 'Strongest: CPU Scheduling · Reinforce: Page Tables',
  },
  {
    id: 'cn',
    name: 'Computer Networks',
    level: 90,
    status: 'Advanced',
    trend: 'stable',
    delta: '+3%',
    focusNote: 'TCP Congestion Control verified · Next: QUIC / HTTP3',
  },
  {
    id: 'dbms',
    name: 'Database Management Systems',
    level: 88,
    status: 'Proficient',
    trend: 'up',
    delta: '+5%',
    focusNote: 'ACID & B+Tree Indexing strong · Next: MVCC Isolation',
  },
  {
    id: 'sys',
    name: 'System Design',
    level: 91,
    status: 'Advanced',
    trend: 'up',
    delta: '+7%',
    focusNote: 'Caching & Rate Limiting 96% · Next: Geo-Replication',
  },
  {
    id: 'dist',
    name: 'Distributed Systems',
    level: 82,
    status: 'In Progress',
    trend: 'up',
    delta: '+9%',
    focusNote: 'Raft Leader Election active · Next: Vector Clocks',
  },
];

interface SkillCompetencyMatrixProps {
  inView: boolean;
}

export default function SkillCompetencyMatrix({ inView }: SkillCompetencyMatrixProps) {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>('os');
  const activeSkill = SKILLS.find((s) => s.id === selectedId) ?? SKILLS[1];

  return (
    <div className="rounded-2xl bg-[#080D0E]/92 border border-[rgba(150,190,185,0.14)] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(150,190,185,0.11)]">
        <div>
          <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#F5F7F7]">
            Skill Competency Matrix
          </h3>
          <p className="text-xs text-[#748483] mt-0.5">
            Select a domain to inspect verified sub-topic progress
          </p>
        </div>
        <span className="text-xs font-mono text-[#20C9B7]">Calibrated by Assessments</span>
      </div>

      <div className="space-y-2.5" role="listbox" aria-label="Skill competency domains">
        {SKILLS.map((skill, idx) => {
          const isSelected = skill.id === selectedId;
          const statusColor =
            skill.status === 'Mastered'
              ? 'text-[#34D399]'
              : skill.status === 'In Progress'
              ? 'text-[#38BDF8]'
              : 'text-[#20C9B7]';

          const barGradient =
            skill.status === 'Mastered'
              ? 'from-[#10B981] to-[#34D399]'
              : skill.status === 'In Progress'
              ? 'from-[#0284C7] to-[#38BDF8]'
              : 'from-[#0D9488] to-[#36E0CC]';

          return (
            <button
              key={skill.id}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => setSelectedId(skill.id)}
              onMouseEnter={() => setSelectedId(skill.id)}
              className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#142021] border-[rgba(32,201,183,0.34)]'
                  : 'bg-transparent border-transparent hover:bg-[#0D1415]'
              }`}
            >
              <div className="flex items-center justify-between gap-3 text-[13px] font-mono mb-2">
                <span className="text-[#F5F7F7] font-medium truncate">{skill.name}</span>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className={`hidden sm:inline text-[11px] ${statusColor}`}>
                    {skill.status}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[11px] text-[#34D399]">
                    {skill.trend === 'up' ? <ArrowUpRight size={12} /> : <Minus size={12} />}
                    {skill.delta}
                  </span>
                  <span className="text-xs font-bold text-[#F5F7F7] tabular-nums w-9 text-right">
                    {skill.level}%
                  </span>
                </div>
              </div>

              <div className="w-full h-1.5 rounded-full bg-[#192728] overflow-hidden">
                <motion.div
                  initial={reducedMotion ? { width: `${skill.level}%` } : { width: 0 }}
                  animate={inView || reducedMotion ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`h-full rounded-full bg-gradient-to-r ${barGradient}`}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="px-3.5 py-3 rounded-xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-[#20C9B7] font-semibold">{activeSkill.name}</span>
        <span className="text-[#A3B1B0]">{activeSkill.focusNote}</span>
      </div>
    </div>
  );
}
