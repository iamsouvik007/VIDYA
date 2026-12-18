import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2, X } from 'lucide-react';
import type { ProjectEntry } from '../../../types/resume';
import {
  createEmptyProject,
  moveArrayItem,
} from '../../../resume/utils/resumeHelpers';

interface StepProjectsProps {
  entries: ProjectEntry[];
  onChange: (next: ProjectEntry[]) => void;
}

export default function StepProjects({ entries, onChange }: StepProjectsProps) {
  const [techDrafts, setTechDrafts] = useState<Record<string, string>>({});

  const updateEntry = (id: string, patch: Partial<ProjectEntry>) => {
    onChange(entries.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const addEntry = () => onChange([...entries, createEmptyProject()]);
  const removeEntry = (id: string) => onChange(entries.filter((p) => p.id !== id));

  const addTech = (id: string) => {
    const raw = (techDrafts[id] ?? '').trim();
    if (!raw) return;
    const entry = entries.find((p) => p.id === id);
    if (!entry) return;
    const items = raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const merged = Array.from(new Set([...entry.technologies, ...items]));
    updateEntry(id, { technologies: merged });
    setTechDrafts((prev) => ({ ...prev, [id]: '' }));
  };

  const removeTech = (id: string, tech: string) => {
    const entry = entries.find((p) => p.id === id);
    if (!entry) return;
    updateEntry(id, { technologies: entry.technologies.filter((t) => t !== tech) });
  };

  const inputCls =
    'w-full h-9 rounded-lg border border-[#273449] bg-[#0B1120] px-3 text-xs text-[#F8FAFC] placeholder-[#64748B] focus:border-[#60A5FA] focus:outline-none';

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={addEntry}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg btn-metallic-teal px-3.5 text-xs font-semibold cursor-pointer"
      >
        <Plus size={14} />
        <span>Add Project</span>
      </button>

      {entries.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#334155] bg-[#111827] p-6 text-center space-y-2">
          <p className="text-xs font-medium text-[#CBD5E1]">No projects added yet</p>
          <p className="text-[11.5px] text-[#94A3B8]">
            Highlight personal, hackathon, academic, or open-source builds with stack and links.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((prj, idx) => (
            <div
              key={prj.id}
              className="rounded-xl border border-[#273449] bg-[#111827] p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#273449]">
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#8B5CF6] font-semibold">
                  Project #{idx + 1}{prj.name ? ` · ${prj.name}` : ''}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => onChange(moveArrayItem(entries, idx, idx - 1))}
                    aria-label="Move project up"
                    className="p-1 rounded border border-[#273449] text-[#94A3B8] hover:text-[#F8FAFC] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp size={12} />
                  </button>
                  <button
                    type="button"
                    disabled={idx === entries.length - 1}
                    onClick={() => onChange(moveArrayItem(entries, idx, idx + 1))}
                    aria-label="Move project down"
                    className="p-1 rounded border border-[#273449] text-[#94A3B8] hover:text-[#F8FAFC] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeEntry(prj.id)}
                    aria-label="Delete project entry"
                    className="p-1 rounded border border-[#273449] text-[#94A3B8] hover:border-[#F87171]/45 hover:text-[#FCA5A5] cursor-pointer"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-[#94A3B8]">Project Name</label>
                  <input
                    type="text"
                    value={prj.name}
                    onChange={(e) => updateEntry(prj.id, { name: e.target.value })}
                    placeholder="VIDYA Learning Workspace"
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-[#94A3B8]">Category / Type</label>
                  <input
                    type="text"
                    value={prj.category}
                    onChange={(e) => updateEntry(prj.id, { category: e.target.value })}
                    placeholder="Full-Stack Web App"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-[#94A3B8]">Description</label>
                <textarea
                  rows={3}
                  value={prj.description}
                  onChange={(e) => updateEntry(prj.id, { description: e.target.value })}
                  placeholder="Describe the problem solved, architecture, and measurable outcome..."
                  className="w-full rounded-lg border border-[#273449] bg-[#0B1120] p-2.5 text-xs leading-relaxed text-[#F8FAFC] placeholder-[#64748B] focus:border-[#60A5FA] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] text-[#94A3B8]">Technologies Used</label>
                {prj.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {prj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1 rounded-md border border-[#8B5CF6]/32 bg-[#141323] px-2 py-0.5 text-[11px] font-mono text-[#C4B5FD]"
                      >
                        <span>{tech}</span>
                        <button
                          type="button"
                          onClick={() => removeTech(prj.id, tech)}
                          aria-label={`Remove ${tech}`}
                          className="text-[#94A3B8] hover:text-[#FCA5A5] cursor-pointer"
                        >
                          <X size={11} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={techDrafts[prj.id] ?? ''}
                    onChange={(e) =>
                      setTechDrafts((prev) => ({ ...prev, [prj.id]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addTech(prj.id);
                      }
                    }}
                    placeholder="TypeScript, React, PostgreSQL (Enter to add)"
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() => addTech(prj.id)}
                    className="h-9 px-3 rounded-lg border border-[#334155] bg-[#172033] text-xs font-medium text-[#F8FAFC] hover:border-[#60A5FA]/55 shrink-0 cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-[#94A3B8]">Live URL (optional)</label>
                  <input
                    type="url"
                    value={prj.projectUrl}
                    onChange={(e) => updateEntry(prj.id, { projectUrl: e.target.value })}
                    placeholder="https://example.com"
                    className={inputCls}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-[#94A3B8]">GitHub Link (optional)</label>
                  <input
                    type="url"
                    value={prj.githubUrl}
                    onChange={(e) => updateEntry(prj.id, { githubUrl: e.target.value })}
                    placeholder="https://github.com/user/repo"
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
