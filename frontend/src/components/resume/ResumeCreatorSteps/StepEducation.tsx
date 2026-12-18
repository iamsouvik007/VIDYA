import React from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type { EducationEntry } from '../../../types/resume';
import {
  createEmptyEducation,
  moveArrayItem,
} from '../../../resume/utils/resumeHelpers';

interface StepEducationProps {
  entries: EducationEntry[];
  onChange: (next: EducationEntry[]) => void;
}

export default function StepEducation({ entries, onChange }: StepEducationProps) {
  const updateEntry = (id: string, patch: Partial<EducationEntry>) => {
    onChange(entries.map((ed) => (ed.id === id ? { ...ed, ...patch } : ed)));
  };

  const addEntry = () => onChange([...entries, createEmptyEducation()]);
  const removeEntry = (id: string) => onChange(entries.filter((ed) => ed.id !== id));

  const inputCls =
    'w-full h-9 rounded-lg border border-[#1C2633] bg-[#060A0E] px-3 text-xs text-[#EEF2F6] placeholder-[#4E5A68] focus:border-[#6FB2AE] focus:outline-none disabled:opacity-45';

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={addEntry}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg btn-metallic-teal px-3.5 text-xs font-semibold cursor-pointer"
      >
        <Plus size={14} />
        <span>Add Education</span>
      </button>

      {entries.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#273545] bg-[#0B1017] p-6 text-center space-y-2">
          <p className="text-xs font-medium text-[#CBD3DC]">No education entries yet</p>
          <p className="text-[11.5px] text-[#6C7A89]">
            Add your degree, university, expected graduation year, and optional GPA/coursework.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((ed, idx) => (
            <div
              key={ed.id}
              className="rounded-xl border border-[#1C2633] bg-[#0B1017] p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#1C2633]">
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#6D98BC] font-semibold">
                  Education #{idx + 1}{ed.institution ? ` · ${ed.institution}` : ''}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => onChange(moveArrayItem(entries, idx, idx - 1))}
                    aria-label="Move education up"
                    className="p-1 rounded border border-[#1C2633] text-[#6C7A89] hover:text-[#EEF2F6] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp size={12} />
                  </button>
                  <button
                    type="button"
                    disabled={idx === entries.length - 1}
                    onClick={() => onChange(moveArrayItem(entries, idx, idx + 1))}
                    aria-label="Move education down"
                    className="p-1 rounded border border-[#1C2633] text-[#6C7A89] hover:text-[#EEF2F6] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeEntry(ed.id)}
                    aria-label="Delete education entry"
                    className="p-1 rounded border border-[#1C2633] text-[#6C7A89] hover:border-[#C07A8E]/45 hover:text-[#D89FB0] cursor-pointer"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-[11px] text-[#95A2B0]">Institution Name</label>
                  <input
                    type="text"
                    value={ed.institution}
                    onChange={(e) => updateEntry(ed.id, { institution: e.target.value })}
                    placeholder="Maulana Abul Kalam Azad University of Technology"
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-[#95A2B0]">Degree</label>
                  <input
                    type="text"
                    value={ed.degree}
                    onChange={(e) => updateEntry(ed.id, { degree: e.target.value })}
                    placeholder="B.Tech"
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-[#95A2B0]">Field of Study</label>
                  <input
                    type="text"
                    value={ed.fieldOfStudy}
                    onChange={(e) => updateEntry(ed.id, { fieldOfStudy: e.target.value })}
                    placeholder="Computer Science & Engineering"
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-[#95A2B0]">Location (optional)</label>
                  <input
                    type="text"
                    value={ed.location}
                    onChange={(e) => updateEntry(ed.id, { location: e.target.value })}
                    placeholder="West Bengal, India"
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-[#95A2B0]">Grade / GPA (optional)</label>
                  <input
                    type="text"
                    value={ed.grade}
                    onChange={(e) => updateEntry(ed.id, { grade: e.target.value })}
                    placeholder="CGPA: 8.8 / 10"
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-[#95A2B0]">Start Date</label>
                  <input
                    type="month"
                    value={/^\d{4}-\d{2}$/.test(ed.startDate) ? ed.startDate : ''}
                    onChange={(e) => updateEntry(ed.id, { startDate: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-[#95A2B0]">End Date</label>
                  <input
                    type="month"
                    disabled={ed.currentlyStudying}
                    value={/^\d{4}-\d{2}$/.test(ed.endDate) ? ed.endDate : ''}
                    onChange={(e) => updateEntry(ed.id, { endDate: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-[#CBD3DC] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={ed.currentlyStudying}
                  onChange={(e) =>
                    updateEntry(ed.id, {
                      currentlyStudying: e.target.checked,
                      endDate: e.target.checked ? '' : ed.endDate,
                    })
                  }
                  className="accent-[#6FB2AE]"
                />
                <span>Currently studying here (displays &ldquo;Present&rdquo;)</span>
              </label>

              <div className="space-y-1">
                <label className="text-[11px] text-[#95A2B0]">
                  Relevant Details / Coursework (optional)
                </label>
                <textarea
                  rows={2}
                  value={ed.details}
                  onChange={(e) => updateEntry(ed.id, { details: e.target.value })}
                  placeholder="Operating Systems, DBMS, Algorithms, Computer Networks"
                  className="w-full rounded-lg border border-[#1C2633] bg-[#060A0E] p-2.5 text-xs text-[#EEF2F6] placeholder-[#4E5A68] focus:border-[#6FB2AE] focus:outline-none"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
