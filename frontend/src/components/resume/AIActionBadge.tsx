import React, { useState } from 'react';
import { Info, Lock, Sparkles } from 'lucide-react';
import { getResumeAIStatus } from '../../resume/services/resumeAI.service';

interface AIActionBadgeProps {
  label?: string;
  featureHint?: string;
  compact?: boolean;
}

/**
 * Honest AI enhancement control wired to `resumeAI.service.ts`.
 * Remains visibly disabled with a clear configuration explanation until a server-side
 * AI proxy endpoint and provider key are added in backend/. Never fabricates output.
 */
export default function AIActionBadge({
  label = 'Enhance with AI',
  featureHint = 'AI rewriting activates once a backend AI proxy endpoint and API key are configured.',
  compact = false,
}: AIActionBadgeProps) {
  const status = getResumeAIStatus();
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="relative inline-flex items-center gap-1.5">
      <button
        type="button"
        disabled={!status.configured}
        aria-disabled={!status.configured}
        onClick={() => {
          if (!status.configured) setShowInfo((v) => !v);
        }}
        title={status.configured ? label : 'AI provider not configured yet'}
        className={`inline-flex items-center gap-1.5 rounded-lg border font-medium transition-colors ${
          compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
        } ${
          status.configured
            ? 'border-[#8B5CF6]/45 bg-[#141323] text-[#C4B5FD] hover:border-[#8B5CF6]/70 cursor-pointer'
            : 'border-[#8B5CF6]/24 bg-[#11101E] text-[#9E93C9]/85 cursor-not-allowed'
        }`}
      >
        <Sparkles size={compact ? 11.5 : 13} className="text-[#8B5CF6]" />
        <span>{label}</span>
        {!status.configured && (
          <span className="inline-flex items-center gap-0.5 rounded bg-[#0A0A14] border border-[#8B5CF6]/24 px-1 py-0.2 text-[9px] font-mono uppercase tracking-wide text-[#8B5CF6]">
            <Lock size={8} />
            <span>API Pending</span>
          </span>
        )}
      </button>

      {!status.configured && (
        <button
          type="button"
          onClick={() => setShowInfo((v) => !v)}
          aria-label="Why AI enhancement is unavailable"
          className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[#273449] bg-[#111827] text-[#94A3B8] hover:text-[#C4B5FD] hover:border-[#8B5CF6]/40 cursor-pointer"
        >
          <Info size={12} />
        </button>
      )}

      {showInfo && !status.configured && (
        <div
          role="note"
          className="absolute right-0 top-full z-40 mt-2 w-72 rounded-xl border border-[#8B5CF6]/35 bg-[#0A0C16] p-3 text-[11.5px] leading-relaxed text-[#CBD5E1] shadow-[0_18px_40px_rgba(2,6,23,0.7)]"
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C4B5FD]">
              AI Configuration Required
            </span>
            <button
              type="button"
              onClick={() => setShowInfo(false)}
              className="text-[10px] font-mono text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
            >
              Close
            </button>
          </div>
          <p>{featureHint}</p>
          <p className="mt-1.5 font-mono text-[10px] text-[#94A3B8]">
            Server env placeholders: {status.envPlaceholder.join(', ')}
          </p>
        </div>
      )}
    </div>
  );
}
