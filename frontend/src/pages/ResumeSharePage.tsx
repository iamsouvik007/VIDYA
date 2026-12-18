import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Globe, Lock, ShieldAlert } from 'lucide-react';
import VidyaLogo from '../components/ui/VidyaLogo';
import {
  getResumeById,
  isBackendPersistenceConfigured,
} from '../resume/services/resumeStorage.service';
import type { ResumeDocument } from '../types/resume';
import '../styles/app-theme.css';

/**
 * Honest share-link boundary route.
 * Resumes marked private are blocked. Public shareable links require server-side
 * persistence & revocation endpoints under backend/ (currently not configured).
 */
export default function ResumeSharePage() {
  const { resumeId } = useParams<{ resumeId?: string }>();
  const backendReady = isBackendPersistenceConfigured();
  const [checkedForId, setCheckedForId] = useState<string | null>(null);
  const [localDoc, setLocalDoc] = useState<ResumeDocument | null>(null);
  const checked = !resumeId || checkedForId === resumeId;

  useEffect(() => {
    let active = true;
    if (!resumeId) return;
    getResumeById(resumeId)
      .then((found) => {
        if (active) setLocalDoc(found);
      })
      .finally(() => {
        if (active) setCheckedForId(resumeId);
      });
    return () => {
      active = false;
    };
  }, [resumeId]);

  const isPrivate = !localDoc || localDoc.visibility === 'private';

  return (
    <div className="app-deep-slate min-h-screen app-workspace-bg flex flex-col items-center justify-center p-6 text-[#CBD5E1]">
      <div className="max-w-lg w-full rounded-2xl border border-[#273449] bg-[#111827] p-7 sm:p-8 space-y-5 shadow-[0_24px_60px_rgba(2,6,23,0.65)]">
        <VidyaLogo size={28} showWordmark={true} />

        {!checked ? (
          <p className="text-xs font-mono text-[#94A3B8]">Checking access status…</p>
        ) : !backendReady ? (
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#F59E0B]/38 bg-[#15120F] px-3 py-1.5 text-[11px] font-mono text-[#FCD34D]">
              {isPrivate ? <Lock size={13} /> : <Globe size={13} />}
              <span>
                {isPrivate ? 'Private / Unavailable' : 'Backend Persistence Pending'}
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-xl font-bold text-[#F8FAFC]">
                {isPrivate
                  ? 'This resume is not publicly accessible'
                  : 'Public share links require server storage'}
              </h1>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#94A3B8]">
                {isPrivate
                  ? 'Resumes default to Private and are strictly blocked from unauthenticated public routes. Because this repository currently stores resumes locally in IndexedDB only, private documents cannot be viewed via share URLs.'
                  : 'This resume is marked Public in this browser, but live cross-device read-only links with revocation require a persistent API under backend/. VIDYA never exposes fake public URLs.'}
              </p>
            </div>

            <div className="rounded-xl border border-[#273449] bg-[#0B1120] p-3.5 flex items-start gap-2.5 text-[11.5px] text-[#94A3B8]">
              <ShieldAlert size={15} className="text-[#F59E0B] shrink-0 mt-0.5" />
              <span>
                Resume ID: <code className="font-mono text-[#CBD5E1]">{resumeId || 'missing'}</code>
              </span>
            </div>
          </div>
        ) : null}

        <div className="pt-3 border-t border-[#273449] flex flex-wrap items-center justify-between gap-2">
          <Link
            to="/resume"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg btn-metallic-teal px-4 text-xs font-semibold"
          >
            <ArrowLeft size={13} />
            <span>Open Resume Studio</span>
          </Link>
          <Link
            to="/"
            className="text-xs text-[#94A3B8] hover:text-[#F8FAFC]"
          >
            VIDYA Home
          </Link>
        </div>
      </div>
    </div>
  );
}
