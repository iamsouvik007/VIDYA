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
        className="fixed inset-0 bg-[#04070F]/82 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-[#1C2633] bg-[#0B1017] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.75)] space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6FB2AE]">
              Privacy &amp; Sharing
            </span>
            <h3 className="mt-1 font-display text-lg font-semibold text-[#EEF2F6]">
              {resume.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy settings"
            className="p-1.5 rounded-lg text-[#6C7A89] hover:text-[#EEF2F6] hover:bg-[#151E2C] cursor-pointer"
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
                ? 'border-[#6FB2AE]/55 bg-[#0C1D24]'
                : 'border-[#1C2633] bg-[#060A0E] hover:border-[#273545]'
            }`}
          >
            <div className="flex items-center gap-2">
              <Lock size={15} className={selected === 'private' ? 'text-[#8CC8C4]' : 'text-[#6C7A89]'} />
              <span className="font-display text-sm font-semibold text-[#EEF2F6]">Private</span>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#95A2B0]">
              Stored locally only. Blocked from any public share URL route.
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleApply('public')}
            className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
              selected === 'public'
                ? 'border-[#6D98BC]/55 bg-[#0E1722]'
                : 'border-[#1C2633] bg-[#060A0E] hover:border-[#273545]'
            }`}
          >
            <div className="flex items-center gap-2">
              <Globe size={15} className={selected === 'public' ? 'text-[#96B9D6]' : 'text-[#6C7A89]'} />
              <span className="font-display text-sm font-semibold text-[#EEF2F6]">
                Public (Pending Sync)
              </span>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#95A2B0]">
              Preference saved now. Live public links activate once server storage is connected.
            </p>
          </button>
        </div>

        {!backendReady && (
          <div className="rounded-xl border border-[#CCA068]/36 bg-[#141210] p-4 flex items-start gap-2.5 text-xs leading-relaxed text-[#CBD3DC]">
            <ShieldAlert size={16} className="text-[#CCA068] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-semibold text-[#DDB788]">
                Server-side storage is not configured yet
              </div>
              <p className="text-[#95A2B0]">
                Your resumes currently live inside this browser&rsquo;s IndexedDB. VIDYA does not generate fake shareable URLs. Once a persistent backend API is added under <code className="font-mono text-[#CBD3DC]">backend/</code>, public read-only links with revocation will activate automatically for resumes marked Public.
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#1C2633]">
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
