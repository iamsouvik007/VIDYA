import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CalendarClock,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type { ExperienceEntry } from '../../../types/resume';
import {
  createEmptyExperience,
  moveArrayItem,
  sortExperienceChronologically,
} from '../../../resume/utils/resumeHelpers';
import AIActionBadge from '../AIActionBadge';

interface StepExperienceProps {
  entries: ExperienceEntry[];
  onChange: (next: ExperienceEntry[]) => void;
}

export default function StepExperience({ entries, onChange }: StepExperienceProps) {
  const [bulletDrafts, setBulletDrafts] = useState<Record<string, string>>({});

  const updateEntry = (id: string, patch: Partial<ExperienceEntry>) => {
    onChange(entries.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  };

  const addEntry = () => onChange([...entries, createEmptyExperience()]);
  const removeEntry = (id: string) => onChange(entries.filter((e) => e.id !== id));

  const addBullet = (id: string) => {
    const raw = (bulletDrafts[id] ?? '').trim();
    if (!raw) return;
    const entry = entries.find((e) => e.id === id);
    if (!entry) return;
    updateEntry(id, { achievements: [...entry.achievements, raw] });
    setBulletDrafts((prev) => ({ ...prev, [id]: '' }));
  };

  const removeBullet = (id: string, idx: number) => {
    const entry = entries.find((e) => e.id === id);
    if (!entry) return;
    updateEntry(id, { achievements: entry.achievements.filter((_, i) => i !== idx) });
  };

  const inputCls =
    'w-full h-9 rounded-lg border border-[#1C2633] bg-[#060A0E] px-3 text-xs text-[#EEF2F6] placeholder-[#4E5A68] focus:border-[#6FB2AE] focus:outline-none disabled:opacity-45';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={addEntry}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg btn-metallic-teal px-3.5 text-xs font-semibold cursor-pointer"
          >
            <Plus size={14} />
            <span>Add Experience</span>
          </button>

          {entries.length > 1 && (
            <button
              type="button"
              onClick={() => onChange(sortExperienceChronologically(entries))}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#1C2633] bg-[#0B1017] px-3 text-xs text-[#95A2B0] hover:text-[#EEF2F6] hover:border-[#273545] cursor-pointer"
            >
              <CalendarClock size={13} className="text-[#6D98BC]" />
              <span>Sort Chronologically</span>
            </button>
          )}
        </div>

        <AIActionBadge
          label="Enhance Bullets"
          compact
          featureHint="AI bullet rewriting activates once a server-side AI proxy endpoint is configured."
        />
      </div>

      {entries.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#273545] bg-[#0B1017] p-6 text-center space-y-2">
          <p className="text-xs font-medium text-[#CBD3DC]">No experience entries yet</p>
          <p className="text-[11.5px] text-[#6C7A89]">
            Add internships, full-time roles, research assistantships, or freelance engineering work.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry, idx) => (
            <div
              key={entry.id}
              className="rounded-xl border border-[#1C2633] bg-[#0B1017] p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#1C2633]">
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#6FB2AE] font-semibold">
                  Role #{idx + 1}{entry.company ? ` · ${entry.company}` : ''}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => onChange(moveArrayItem(entries, idx, idx - 1))}
                    aria-label="Move experience up"
                    className="p-1 rounded border border-[#1C2633] text-[#6C7A89] hover:text-[#EEF2F6] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp size={12} />
                  </button>
                  <button
                    type="button"
                    disabled={idx === entries.length - 1}
                    onClick={() => onChange(moveArrayItem(entries, idx, idx + 1))}
                    aria-label="Move experience down"
                    className="p-1 rounded border border-[#1C2633] text-[#6C7A89] hover:text-[#EEF2F6] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeEntry(entry.id)}
                    aria-label="Delete experience entry"
                    className="p-1 rounded border border-[#1C2633] text-[#6C7A89] hover:border-[#C07A8E]/45 hover:text-[#D89FB0] cursor-pointer"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-[#95A2B0]">Job Title</label>
                  <input
                    type="text"
                    value={entry.jobTitle}
                    onChange={(e) => updateEntry(entry.id, { jobTitle: e.target.value })}
                    placeholder="Software Engineer Intern"
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-[#95A2B0]">Company Name</label>
                  <input
                    type="text"
                    value={entry.company}
                    onChange={(e) => updateEntry(entry.id, { company: e.target.value })}
                    placeholder="Acme Systems"
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[11px] text-[#95A2B0]">Location (optional)</label>
                  <input
                    type="text"
                    value={entry.location}
                    onChange={(e) => updateEntry(entry.id, { location: e.target.value })}
                    placeholder="Bengaluru / Remote"
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-[#95A2B0]">Start Date</label>
                  <input
                    type="month"
                    value={/^\d{4}-\d{2}$/.test(entry.startDate) ? entry.startDate : ''}
                    onChange={(e) => updateEntry(entry.id, { startDate: e.target.value })}
                    className={inputCls}
                  />
                  {entry.startDate && !/^\d{4}-\d{2}$/.test(entry.startDate) && (
                    <span className="text-[10px] font-mono text-[#6C7A89]">
                      Parsed: {entry.startDate}
                    </span>
                  )}
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-[#95A2B0]">End Date</label>
                  <input
                    type="month"
                    disabled={entry.currentlyWorking}
                    value={/^\d{4}-\d{2}$/.test(entry.endDate) ? entry.endDate : ''}
                    onChange={(e) => updateEntry(entry.id, { endDate: e.target.value })}
                    className={inputCls}
                  />
                  {entry.endDate && !entry.currentlyWorking && !/^\d{4}-\d{2}$/.test(entry.endDate) && (
                    <span className="text-[10px] font-mono text-[#6C7A89]">
                      Parsed: {entry.endDate}
                    </span>
                  )}
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-[#CBD3DC] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={entry.currentlyWorking}
                  onChange={(e) =>
                    updateEntry(entry.id, {
                      currentlyWorking: e.target.checked,
                      endDate: e.target.checked ? '' : entry.endDate,
                    })
                  }
                  className="accent-[#6FB2AE]"
                />
                <span>Currently working here (displays &ldquo;Present&rdquo;)</span>
              </label>

              <div className="space-y-1">
                <label className="text-[11px] text-[#95A2B0]">Role Overview / Description</label>
                <textarea
                  rows={2}
                  value={entry.description}
                  onChange={(e) => updateEntry(entry.id, { description: e.target.value })}
                  placeholder="Brief 1-sentence context on the team or system you worked on..."
                  className="w-full rounded-lg border border-[#1C2633] bg-[#060A0E] p-2.5 text-xs leading-relaxed text-[#EEF2F6] placeholder-[#4E5A68] focus:border-[#6FB2AE] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] text-[#95A2B0]">
                  Responsibilities &amp; Achievements (Bullet Points)
                </label>

                {entry.achievements.length > 0 && (
                  <ul className="space-y-1.5">
                    {entry.achievements.map((b, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start justify-between gap-2 rounded-lg border border-[#1C2633] bg-[#060A0E] px-3 py-2 text-xs text-[#CBD3DC]"
                      >
                        <span className="leading-snug">• {b}</span>
                        <button
                          type="button"
                          onClick={() => removeBullet(entry.id, bIdx)}
                          aria-label="Remove achievement bullet"
                          className="text-[#6C7A89] hover:text-[#D89FB0] shrink-0 cursor-pointer"
                        >
                          <X size={13} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={bulletDrafts[entry.id] ?? ''}
                    onChange={(e) =>
                      setBulletDrafts((prev) => ({ ...prev, [entry.id]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addBullet(entry.id);
                      }
                    }}
                    placeholder="e.g. Reduced API p95 latency by 34% by adding Redis caching..."
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() => addBullet(entry.id)}
                    className="h-9 px-3 rounded-lg border border-[#273545] bg-[#101722] text-xs font-medium text-[#EEF2F6] hover:border-[#6FB2AE]/55 shrink-0 cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
