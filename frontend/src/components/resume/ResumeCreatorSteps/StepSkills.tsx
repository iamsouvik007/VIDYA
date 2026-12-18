import React, { useState } from 'react';
import { Lightbulb, Plus, X } from 'lucide-react';
import { EXAMPLE_SKILL_IDEAS } from '../../../resume/constants/resumeConfig';

interface StepSkillsProps {
  skills: string[];
  onChange: (next: string[]) => void;
}

export default function StepSkills({ skills, onChange }: StepSkillsProps) {
  const [draft, setDraft] = useState('');
  const [dupNotice, setDupNotice] = useState<string | null>(null);

  const addSkills = (raw: string) => {
    const candidates = raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (candidates.length === 0) return;

    const existingLower = new Set(skills.map((s) => s.toLowerCase()));
    const added: string[] = [];
    const duplicates: string[] = [];

    for (const c of candidates) {
      if (existingLower.has(c.toLowerCase())) {
        duplicates.push(c);
      } else {
        existingLower.add(c.toLowerCase());
        added.push(c);
      }
    }

    if (added.length > 0) {
      onChange([...skills, ...added]);
    }
    setDupNotice(
      duplicates.length > 0 ? `Already added: ${duplicates.join(', ')}` : null
    );
    setDraft('');
  };

  const removeSkill = (target: string) => {
    onChange(skills.filter((s) => s !== target));
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="resume-skill-input" className="text-xs font-medium text-[#CBD3DC]">
          Add Skills (press Enter or click Add)
        </label>
        <div className="flex gap-2">
          <input
            id="resume-skill-input"
            type="text"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              if (dupNotice) setDupNotice(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addSkills(draft);
              }
            }}
            placeholder="Type a skill (or comma-separated list)..."
            className="flex-1 h-10 rounded-xl border border-[#1C2633] bg-[#060A0E] px-3.5 text-sm text-[#EEF2F6] placeholder-[#4E5A68] focus:border-[#6FB2AE] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => addSkills(draft)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl btn-metallic-teal px-4 text-xs font-semibold shrink-0 cursor-pointer"
          >
            <Plus size={14} />
            <span>Add</span>
          </button>
        </div>
        {dupNotice && <p className="text-[11px] text-[#CCA068]">{dupNotice}</p>}
      </div>

      {/* Selected skill chips */}
      <div className="rounded-xl border border-[#1C2633] bg-[#0B1017] p-4 min-h-[112px]">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#95A2B0]">
            Your Skills ({skills.length})
          </span>
          {skills.length > 0 && (
            <button
              type="button"
              onClick={() => onChange([])}
              className="text-[11px] text-[#6C7A89] hover:text-[#D89FB0] cursor-pointer"
            >
              Clear all
            </button>
          )}
        </div>

        {skills.length === 0 ? (
          <p className="text-xs text-[#6C7A89]">
            No skills added yet. Type any technical or soft skill above to build your list.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#2D7D7B]/45 bg-[#0C1D24] px-2.5 py-1 text-xs font-medium text-[#E2F4F2]"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  aria-label={`Remove skill ${skill}`}
                  className="text-[#8CC8C4]/80 hover:text-[#D89FB0] cursor-pointer"
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Guidance + optional non-auto-inserted example suggestions */}
      <div className="rounded-xl border border-[#1C2633] bg-[#0B1017] p-4 space-y-3">
        <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#6D98BC]">
          <Lightbulb size={13} />
          <span>Guidance — Balanced Technical &amp; Soft Skills</span>
        </div>
        <p className="text-xs leading-relaxed text-[#95A2B0]">
          Aim for <strong className="text-[#CBD3DC]">6–16 genuine skills</strong> balancing core languages, frameworks, developer tools, and collaboration strengths. Only click an example below if you genuinely know it—nothing is added automatically.
        </p>

        <div className="flex flex-wrap gap-1.5">
          {EXAMPLE_SKILL_IDEAS.map((idea) => {
            const added = skills.some((s) => s.toLowerCase() === idea.toLowerCase());
            return (
              <button
                key={idea}
                type="button"
                disabled={added}
                onClick={() => addSkills(idea)}
                className={`rounded-md border px-2 py-1 text-[11px] font-mono transition-colors ${
                  added
                    ? 'border-[#72A386]/35 bg-[#72A386]/10 text-[#94C0A6] cursor-default'
                    : 'border-[#1C2633] bg-[#060A0E] text-[#6C7A89] hover:border-[#6FB2AE]/45 hover:text-[#EEF2F6] cursor-pointer'
                }`}
              >
                {added ? `✓ ${idea}` : `+ ${idea}`}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
