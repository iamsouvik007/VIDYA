import React from 'react';
import { Lightbulb } from 'lucide-react';
import AIActionBadge from '../AIActionBadge';

interface StepSummaryProps {
  summary: string;
  onChange: (next: string) => void;
}

export default function StepSummary({ summary, onChange }: StepSummaryProps) {
  const words = summary.trim().split(/\s+/).filter(Boolean).length;
  const chars = summary.length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor="resume-summary" className="text-xs font-medium text-[#CBD3DC]">
          Professional Summary
        </label>
        <AIActionBadge
          label="Enhance with AI"
          compact
          featureHint="AI summary enhancement activates once a server-side AI proxy endpoint and API key are configured in backend/."
        />
      </div>

      <textarea
        id="resume-summary"
        rows={6}
        value={summary}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Example structure: [Role / Year CS student] specializing in [2–3 core areas]. Built [concrete project or internship impact with real scale]. Seeking [target role] to contribute to [type of engineering team]."
        className="w-full resize-y rounded-xl border border-[#1C2633] bg-[#060A0E] p-4 text-sm leading-relaxed text-[#EEF2F6] placeholder-[#4E5A68] focus:border-[#6FB2AE] focus:outline-none"
      />

      <div className="flex items-center justify-between text-[11px] font-mono">
        <span
          className={
            words >= 20 && words <= 85
              ? 'text-[#72A386]'
              : words === 0
                ? 'text-[#6C7A89]'
                : 'text-[#CCA068]'
          }
        >
          {words} words · {chars} characters (target: 25–70 words)
        </span>
        <span className="text-[#4E5A68]">Updates preview live</span>
      </div>

      <div className="rounded-xl border border-[#1C2633] bg-[#0B1017] p-4 space-y-2 text-xs text-[#95A2B0]">
        <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#6D98BC]">
          <Lightbulb size={13} />
          <span>Writing Guide (Non-AI Template)</span>
        </div>
        <ul className="list-disc pl-4 space-y-1 leading-relaxed">
          <li>Sentence 1: State your current role or degree focus plus strongest technical domain.</li>
          <li>Sentence 2: Highlight one concrete project, internship, or engineering result.</li>
          <li>Sentence 3: Mention the role type and problems you want to solve next.</li>
          <li>Avoid generic clichés like &ldquo;hardworking team player&rdquo; or &ldquo;go-getter&rdquo;.</li>
        </ul>
      </div>
    </div>
  );
}
