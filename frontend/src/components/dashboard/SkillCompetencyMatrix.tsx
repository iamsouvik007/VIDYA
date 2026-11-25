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
  { id: 'dsa', name: 'Data Structures & Algorithms', level: 95, status: 'Mastered', trend: 'up', delta: '+4%', focusNote: 'Trees & DP verified · Next: Segment Trees' },
  { id: 'os', name: 'Operating Systems', level: 92, status: 'Mastered', trend: 'up', delta: '+6%', focusNote: 'Strength: Scheduling · Focus: Page Tables' },
  { id: 'cn', name: 'Computer Networks', level: 90, status: 'Advanced', trend: 'stable', delta: '+3%', focusNote: 'TCP Congestion verified · Next: QUIC' },
  { id: 'dbms', name: 'Database Management Systems', level: 88, status: 'Proficient', trend: 'up', delta: '+5%', focusNote: 'B+Tree Indexing strong · Next: MVCC' },
  { id: 'sys', name: 'System Design', level: 91, status: 'Advanced', trend: 'up', delta: '+7%', focusNote: 'Rate Limiting 96% · Next: Replication' },
  { id: 'dist', name: 'Distributed Systems', level: 82, status: 'In Progress', trend: 'up', delta: '+9%', focusNote: 'Raft Election active · Next: Vector Clocks' },
];

interface SkillCompetencyMatrixProps {
  inView: boolean;
}

export default function SkillCompetencyMatrix({ inView }: SkillCompetencyMatrixProps) {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>('os');
  const activeSkill = SKILLS.find((s) => s.id === selectedId) ?? SKILLS[1];

  return (
    <div className="rounded-2xl glass-l1 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(150,190,185,0.11)]">
        <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#F5F7F7]">
          Skill Competency Matrix
        </h3>
        <span className="text-xs font-mono text-[#20C9B7]">Verified Mastery</span>
      </div>

      <div className="space-y-1.5" role="listbox" aria-label="Skill competency domains">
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
              className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors cursor-pointer ${
                isSelected ? 'bg-[#142021]/90' : 'bg-transparent hover:bg-white/[0.03]'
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

      <div className="px-3.5 py-2.5 rounded-xl bg-[#080D0E]/70 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-[#20C9B7] font-semibold">{activeSkill.name}</span>
        <span className="text-[#A3B1B0]">{activeSkill.focusNote}</span>
      </div>
    </div>
  );
}
