import React from 'react';
import { Check, LayoutTemplate, Palette } from 'lucide-react';
import type { ResumeTemplateId } from '../../types/resume';
import {
  RESUME_ACCENT_COLORS,
  RESUME_TEMPLATES,
} from '../../resume/constants/resumeConfig';

interface TemplateAccentPickerProps {
  template: ResumeTemplateId;
  accentColor: string;
  onSelectTemplate: (next: ResumeTemplateId) => void;
  onSelectAccent: (hex: string) => void;
}

function MiniTemplateThumbnail({ id, accent }: { id: ResumeTemplateId; accent: string }) {
  return (
    <div className="w-11 h-14 rounded-[4px] bg-white p-1.5 border border-black/15 shrink-0 flex flex-col gap-1 overflow-hidden">
      {id === 'classic' && (
        <>
          <div className="mx-auto w-6 h-1 rounded-full bg-slate-800" />
          <div className="h-[1px] w-full" style={{ backgroundColor: accent }} />
          <div className="h-0.5 w-full bg-slate-300" />
          <div className="h-0.5 w-4/5 bg-slate-300" />
          <div className="h-0.5 w-3 mt-0.5" style={{ backgroundColor: accent }} />
          <div className="h-0.5 w-full bg-slate-300" />
        </>
      )}
      {id === 'modern' && (
        <>
          <div className="w-3 h-[2px] rounded-full" style={{ backgroundColor: accent }} />
          <div className="w-6 h-1 rounded-full bg-slate-900" />
          <div className="flex items-center gap-0.5 mt-0.5">
            <span className="w-0.5 h-1.5 rounded-full" style={{ backgroundColor: accent }} />
            <span className="h-0.5 flex-1 bg-slate-300" />
          </div>
          <div className="h-0.5 w-full bg-slate-300" />
          <div className="h-0.5 w-4/5 bg-slate-300" />
        </>
      )}
      {id === 'minimal-image' && (
        <>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: `${accent}45` }} />
            <div className="flex-1 space-y-0.5">
              <div className="h-1 w-full bg-slate-800 rounded-full" />
              <div className="h-0.5 w-2/3 rounded-full" style={{ backgroundColor: accent }} />
            </div>
          </div>
          <div className="h-[1px] w-full" style={{ backgroundColor: accent }} />
          <div className="h-0.5 w-full bg-slate-300" />
          <div className="h-0.5 w-5/6 bg-slate-300" />
        </>
      )}
      {id === 'minimal' && (
        <>
          <div className="w-5 h-1 bg-slate-900 rounded-full" />
          <div className="h-[1px] w-full bg-slate-300" />
          <div className="h-0.5 w-3" style={{ backgroundColor: accent }} />
          <div className="h-0.5 w-full bg-slate-300" />
          <div className="h-0.5 w-4/5 bg-slate-300" />
          <div className="h-0.5 w-3/5 bg-slate-200" />
        </>
      )}
    </div>
  );
}

export default function TemplateAccentPicker({
  template,
  accentColor,
  onSelectTemplate,
  onSelectAccent,
}: TemplateAccentPickerProps) {
  return (
    <div className="rounded-xl border border-[#1C2633] bg-[#0B1017] p-4 space-y-4">
      <div className="space-y-2.5">
        <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#95A2B0]">
          <LayoutTemplate size={12.5} className="text-[#6FB2AE]" />
          <span>Template</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {RESUME_TEMPLATES.map((tpl) => {
            const active = tpl.id === template;
            return (
              <button
                key={tpl.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectTemplate(tpl.id)}
                className={`relative flex items-start gap-2.5 rounded-xl border p-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#6FB2AE]/55 bg-[#0C1D24]'
                    : 'border-[#1C2633] bg-[#060A0E] hover:border-[#273545]'
                }`}
              >
                <MiniTemplateThumbnail id={tpl.id} accent={accentColor} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display text-xs font-semibold text-[#EEF2F6]">
                      {tpl.name}
                    </span>
                    {active && <Check size={12.5} className="text-[#8CC8C4] shrink-0" />}
                  </div>
                  <p className="mt-0.5 text-[10.5px] leading-snug text-[#6C7A89] line-clamp-2">
                    {tpl.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-3 border-t border-[#1C2633] space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#95A2B0]">
            <Palette size={12.5} className="text-[#6D98BC]" />
            <span>Accent Colour</span>
          </span>
          <span className="font-mono text-[10px] text-[#6C7A89] uppercase">{accentColor}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {RESUME_ACCENT_COLORS.map((swatch) => {
            const active = swatch.hex.toLowerCase() === accentColor.toLowerCase();
            return (
              <button
                key={swatch.id}
                type="button"
                aria-label={`Select ${swatch.label} accent colour`}
                aria-pressed={active}
                title={swatch.label}
                onClick={() => onSelectAccent(swatch.hex)}
                className={`relative h-7 w-7 rounded-full border transition-transform cursor-pointer flex items-center justify-center ${
                  active
                    ? 'scale-110 border-[#EEF2F6] ring-2 ring-[#6FB2AE]/45'
                    : 'border-white/20 hover:scale-105'
                }`}
                style={{ backgroundColor: swatch.hex }}
              >
                {active && <Check size={12} className="text-white drop-shadow" strokeWidth={3} />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
