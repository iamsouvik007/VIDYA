import React from 'react';
import { Globe, Lock, ShieldAlert, X } from 'lucide-react';
import type { ResumeDocument, ResumeVisibility } from '../../types/resume';
import { isBackendPersistenceConfigured } from '../../resume/services/resumeStorage.service';

interface ResumeSharePrivacyModalProps {
  open: boolean;
  resume: ResumeDocument;
  onChangeVisibility: (next: ResumeVisibility) => void;
  onClose: () => void;
}

export default function ResumeSharePrivacyModal({
  open,
  resume,
  onChangeVisibility,
  onClose,
}: ResumeSharePrivacyModalProps) {
  const backendReady = isBackendPersistenceConfigured();
  const selected = resume.visibility;

  if (!open) return null;

  const handleApply = (next: ResumeVisibility) => {
    onChangeVisibility(next);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Resume Privacy and Sharing"
    >
      <div
        className="fixed inset-0 bg-[#080B14]/82 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-[#273449] bg-[#111827] p-6 shadow-[0_24px_60px_rgba(2,6,23,0.75)] space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#60A5FA]">
              Privacy &amp; Sharing
            </span>
            <h3 className="mt-1 font-display text-lg font-semibold text-[#F8FAFC]">
              {resume.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy settings"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B] cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleApply('private')}
            className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
              selected === 'private'
                ? 'border-[#60A5FA]/55 bg-[#142442]'
                : 'border-[#273449] bg-[#0B1120] hover:border-[#334155]'
            }`}
          >
            <div className="flex items-center gap-2">
              <Lock size={15} className={selected === 'private' ? 'text-[#93C5FD]' : 'text-[#94A3B8]'} />
              <span className="font-display text-sm font-semibold text-[#F8FAFC]">Private</span>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#94A3B8]">
              Stored locally only. Blocked from any public share URL route.
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleApply('public')}
            className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
              selected === 'public'
                ? 'border-[#60A5FA]/55 bg-[#0E1722]'
                : 'border-[#273449] bg-[#0B1120] hover:border-[#334155]'
            }`}
          >
            <div className="flex items-center gap-2">
              <Globe size={15} className={selected === 'public' ? 'text-[#93C5FD]' : 'text-[#94A3B8]'} />
              <span className="font-display text-sm font-semibold text-[#F8FAFC]">
                Public (Pending Sync)
              </span>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#94A3B8]">
              Preference saved now. Live public links activate once server storage is connected.
            </p>
          </button>
        </div>

        {!backendReady && (
          <div className="rounded-xl border border-[#F59E0B]/36 bg-[#141210] p-4 flex items-start gap-2.5 text-xs leading-relaxed text-[#CBD5E1]">
            <ShieldAlert size={16} className="text-[#F59E0B] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-semibold text-[#FCD34D]">
                Server-side storage is not configured yet
              </div>
              <p className="text-[#94A3B8]">
                Your resumes currently live inside this browser&rsquo;s IndexedDB. VIDYA does not generate fake shareable URLs. Once a persistent backend API is added under <code className="font-mono text-[#CBD5E1]">backend/</code>, public read-only links with revocation will activate automatically for resumes marked Public.
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#273449]">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-4 rounded-lg btn-metallic-teal text-xs font-semibold cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
