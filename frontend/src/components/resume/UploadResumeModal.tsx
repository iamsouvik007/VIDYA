import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  FileText,
  Loader2,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import type { ExtractedResumeData, ResumeDocument } from '../../types/resume';
import {
  parseResumeFile,
  validateResumeFile,
} from '../../resume/services/resumeParser.service';
import {
  saveResume,
  saveSourceFileBlob,
} from '../../resume/services/resumeStorage.service';
import {
  createEmptyResume,
  formatBytes,
} from '../../resume/utils/resumeHelpers';

interface UploadResumeModalProps {
  open: boolean;
  onClose: () => void;
  onImported: (resume: ResumeDocument, destination: 'analyzer' | 'creator') => void;
}

type Stage = 'select' | 'extracting' | 'review';

export default function UploadResumeModal({
  open,
  onClose,
  onImported,
}: UploadResumeModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [stage, setStage] = useState<Stage>('select');
  const [dragActive, setDragActive] = useState(false);
  const [resumeName, setResumeName] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [extracted, setExtracted] = useState<ExtractedResumeData | null>(null);
  const [skillsDraft, setSkillsDraft] = useState('');
  const [saving, setSaving] = useState(false);

  if (!open) return null;

  const resetAll = () => {
    setStage('select');
    setDragActive(false);
    setResumeName('');
    setFile(null);
    setError(null);
    setProgress(0);
    setExtracted(null);
    setSkillsDraft('');
    setSaving(false);
  };

  const handleClose = () => {
    if (stage === 'extracting' || saving) return;
    resetAll();
    onClose();
  };

  const handlePickFile = (picked: File | null) => {
    if (!picked) return;
    setError(null);
    const check = validateResumeFile(picked);
    if (!check.valid) {
      setError(check.error ?? 'Invalid file.');
      setFile(null);
      return;
    }
    setFile(picked);
    if (!resumeName.trim()) {
      setResumeName(picked.name.replace(/\.(pdf|docx)$/i, '').replace(/[_-]+/g, ' ').trim());
    }
  };

  const handleExtract = async () => {
    if (!file) {
      setError('Select a PDF or DOCX file first.');
      return;
    }
    setError(null);
    setStage('extracting');
    setProgress(8);

    try {
      const result = await parseResumeFile(file, (pct) => setProgress(pct));
      setExtracted(result);
      setSkillsDraft(result.skills.join(', '));
      setStage('review');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to parse the uploaded document.');
      setStage('select');
    }
  };

  const handleSaveAndOpen = async (destination: 'analyzer' | 'creator') => {
    if (!extracted || !file) return;
    setSaving(true);
    try {
      const doc = createEmptyResume(resumeName.trim() || file.name.replace(/\.(pdf|docx)$/i, ''));
      let blobKey = '';
      try {
        blobKey = await saveSourceFileBlob(doc.id, file, file.name, file.type);
      } catch {
        // Proceed even if binary blob storage is restricted
      }

      const finalDoc: ResumeDocument = {
        ...doc,
        personalInfo: extracted.personalInfo,
        summary: extracted.summary,
        experience: extracted.experience,
        education: extracted.education,
        projects: extracted.projects,
        skills: Array.from(
          new Set(
            skillsDraft
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          )
        ),
        sourceDocument: {
          blobKey,
          fileName: file.name,
          mimeType: file.type || 'application/octet-stream',
          sizeBytes: file.size,
          pageCount: extracted.pageCount,
          extractedText: extracted.rawText,
          uploadedAt: new Date().toISOString(),
          parseStatus: extracted.parseStatus,
          warnings: extracted.warnings,
        },
      };

      const saved = await saveResume(finalDoc);
      resetAll();
      onImported(saved, destination);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save imported resume.');
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Upload Existing Resume"
    >
      <div
        className="fixed inset-0 bg-[#04070F]/82 backdrop-blur-xs"
        onClick={handleClose}
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border border-[#1C2633] bg-[#0B1017] shadow-[0_28px_70px_rgba(0,0,0,0.78)] overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-6 py-4 border-b border-[#1C2633] bg-[#060A14]">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6FB2AE]">
              <FileSearch size={12} />
              <span>Local Document Extraction · Never Uploaded Externally</span>
            </span>
            <h2 className="mt-1 font-display text-lg font-semibold text-[#EEF2F6]">
              {stage === 'review' ? 'Review Extracted Information' : 'Upload Existing Resume'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close upload dialog"
            className="p-1.5 rounded-lg text-[#6C7A89] hover:text-[#EEF2F6] hover:bg-[#151E2C] cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {stage === 'select' && (
            <>
              <div className="space-y-1.5">
                <label htmlFor="upload-resume-name" className="text-xs font-medium text-[#CBD3DC]">
                  Resume Name
                </label>
                <input
                  id="upload-resume-name"
                  type="text"
                  value={resumeName}
                  onChange={(e) => setResumeName(e.target.value)}
                  placeholder="e.g. Software Engineer Internship 2026"
                  className="w-full h-10 rounded-xl border border-[#1C2633] bg-[#060A0E] px-3.5 text-sm text-[#EEF2F6] placeholder-[#4E5A68] focus:border-[#6FB2AE] focus:outline-none"
                />
              </div>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  handlePickFile(e.dataTransfer.files?.[0] ?? null);
                }}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                className={`rounded-2xl border-2 border-dashed p-8 text-center transition-colors cursor-pointer ${
                  dragActive
                    ? 'border-[#6FB2AE] bg-[#0C1D24]'
                    : file
                      ? 'border-[#72A386]/55 bg-[#0A1614]'
                      : 'border-[#273545] bg-[#060A0E] hover:border-[#6FB2AE]/55'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={(e) => handlePickFile(e.target.files?.[0] ?? null)}
                  className="hidden"
                />

                {file ? (
                  <div className="space-y-2">
                    <div className="mx-auto w-11 h-11 rounded-xl bg-[#72A386]/16 border border-[#72A386]/40 flex items-center justify-center text-[#94C0A6]">
                      <FileText size={20} />
                    </div>
                    <div className="text-sm font-semibold text-[#EEF2F6]">{file.name}</div>
                    <div className="text-xs font-mono text-[#6C7A89]">
                      {formatBytes(file.size)} · Click to replace
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="mx-auto w-11 h-11 rounded-xl bg-[#0C1D24] border border-[#2D7D7B]/40 flex items-center justify-center text-[#8CC8C4]">
                      <Upload size={20} />
                    </div>
                    <div className="text-sm font-medium text-[#EEF2F6]">
                      Drop your resume here or click to browse
                    </div>
                    <p className="text-xs text-[#6C7A89]">
                      Supports text-based <strong className="text-[#95A2B0]">PDF</strong> and{' '}
                      <strong className="text-[#95A2B0]">DOCX</strong> up to 10 MB. Parsed locally in your browser.
                    </p>
                  </div>
                )}
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#C07A8E]/40 bg-[#1B1218] px-4 py-3 text-xs text-[#E4B8C4] flex items-start gap-2"
                >
                  <AlertTriangle size={15} className="shrink-0 mt-0.5 text-[#C07A8E]" />
                  <span>{error}</span>
                </div>
              )}
            </>
          )}

          {stage === 'extracting' && (
            <div className="py-12 text-center space-y-4">
              <Loader2 size={28} className="mx-auto animate-spin text-[#6FB2AE]" />
              <div className="space-y-1">
                <div className="font-display text-base font-semibold text-[#EEF2F6]">
                  Extracting text locally…
                </div>
                <p className="text-xs text-[#6C7A89]">
                  Scanning structure, headings, dates, contact info, and skills inside your browser.
                </p>
              </div>
              <div className="max-w-xs mx-auto h-1.5 rounded-full bg-[#101722] overflow-hidden">
                <div
                  className="h-full bar-metallic-teal transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="font-mono text-[11px] text-[#8CC8C4] tabular-nums">{progress}%</div>
            </div>
          )}

          {stage === 'review' && extracted && (
            <div className="space-y-4">
              {extracted.parseStatus === 'scanned-no-text' || extracted.parseStatus === 'failed' ? (
                <div className="rounded-xl border border-[#CCA068]/45 bg-[#15120F] p-4 flex items-start gap-3 text-xs text-[#CBD3DC]">
                  <AlertTriangle size={17} className="text-[#CCA068] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-semibold text-[#DDB788]">
                      {extracted.parseStatus === 'scanned-no-text'
                        ? 'Scanned or Image-Only PDF Detected'
                        : 'Text Extraction Encountered an Issue'}
                    </div>
                    <p className="leading-relaxed text-[#95A2B0]">
                      {extracted.warnings[0]}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-[#72A386]/36 bg-[#0B1413] p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-[#94C0A6]">
                    <CheckCircle2 size={15} />
                    <span>
                      Parsed {extracted.detectedHeadings.length} heading(s) ·{' '}
                      {extracted.experience.length} role(s) · {extracted.education.length} edu ·{' '}
                      {extracted.projects.length} project(s) · {extracted.skills.length} skill(s)
                    </span>
                  </div>
                  {extracted.pageCount && (
                    <span className="font-mono text-[10.5px] text-[#6C7A89]">
                      {extracted.pageCount} page(s)
                    </span>
                  )}
                </div>
              )}

              {extracted.warnings.length > 0 && extracted.parseStatus !== 'scanned-no-text' && extracted.parseStatus !== 'failed' && (
                <div className="rounded-xl border border-[#CCA068]/28 bg-[#121111] px-3.5 py-2.5 text-[11.5px] text-[#DDB788] space-y-1">
                  {extracted.warnings.map((w, i) => (
                    <div key={i}>• {w}</div>
                  ))}
                </div>
              )}

              {/* Quick inline review / correction form */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono text-[#6C7A89] mb-1">Full Name</label>
                  <input
                    type="text"
                    value={extracted.personalInfo.fullName}
                    onChange={(e) =>
                      setExtracted({
                        ...extracted,
                        personalInfo: { ...extracted.personalInfo, fullName: e.target.value },
                      })
                    }
                    className="w-full h-9 rounded-lg border border-[#1C2633] bg-[#060A0E] px-3 text-xs text-[#EEF2F6] focus:border-[#6FB2AE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-[#6C7A89] mb-1">Email</label>
                  <input
                    type="email"
                    value={extracted.personalInfo.email}
                    onChange={(e) =>
                      setExtracted({
                        ...extracted,
                        personalInfo: { ...extracted.personalInfo, email: e.target.value },
                      })
                    }
                    className="w-full h-9 rounded-lg border border-[#1C2633] bg-[#060A0E] px-3 text-xs text-[#EEF2F6] focus:border-[#6FB2AE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-[#6C7A89] mb-1">Phone</label>
                  <input
                    type="text"
                    value={extracted.personalInfo.phone}
                    onChange={(e) =>
                      setExtracted({
                        ...extracted,
                        personalInfo: { ...extracted.personalInfo, phone: e.target.value },
                      })
                    }
                    className="w-full h-9 rounded-lg border border-[#1C2633] bg-[#060A0E] px-3 text-xs text-[#EEF2F6] focus:border-[#6FB2AE] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-[#6C7A89] mb-1">Professional Title</label>
                  <input
                    type="text"
                    value={extracted.personalInfo.professionalTitle}
                    onChange={(e) =>
                      setExtracted({
                        ...extracted,
                        personalInfo: { ...extracted.personalInfo, professionalTitle: e.target.value },
                      })
                    }
                    className="w-full h-9 rounded-lg border border-[#1C2633] bg-[#060A0E] px-3 text-xs text-[#EEF2F6] focus:border-[#6FB2AE] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-[#6C7A89] mb-1">Summary</label>
                <textarea
                  rows={3}
                  value={extracted.summary}
                  onChange={(e) => setExtracted({ ...extracted, summary: e.target.value })}
                  className="w-full rounded-lg border border-[#1C2633] bg-[#060A0E] p-3 text-xs leading-relaxed text-[#CBD3DC] focus:border-[#6FB2AE] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-[#6C7A89] mb-1">
                  Skills (comma-separated)
                </label>
                <input
                  type="text"
                  value={skillsDraft}
                  onChange={(e) => setSkillsDraft(e.target.value)}
                  className="w-full h-9 rounded-lg border border-[#1C2633] bg-[#060A0E] px-3 text-xs text-[#EEF2F6] focus:border-[#6FB2AE] focus:outline-none"
                />
              </div>

              {extracted.rawText && (
                <details className="rounded-xl border border-[#1C2633] bg-[#060A0E] p-3">
                  <summary className="text-[11px] font-mono text-[#95A2B0] cursor-pointer">
                    Inspect raw extracted text ({extracted.rawText.length} chars)
                  </summary>
                  <pre className="mt-2 max-h-40 overflow-y-auto whitespace-pre-wrap font-mono text-[10.5px] leading-relaxed text-[#6C7A89]">
                    {extracted.rawText}
                  </pre>
                </details>
              )}

              {error && (
                <div className="rounded-xl border border-[#C07A8E]/40 bg-[#1B1218] px-3.5 py-2.5 text-xs text-[#E4B8C4]">
                  {error}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 border-t border-[#1C2633] bg-[#060A14]">
          <button
            type="button"
            onClick={stage === 'review' ? () => setStage('select') : handleClose}
            disabled={stage === 'extracting' || saving}
            className="h-10 px-4 rounded-xl border border-[#1C2633] bg-[#0B1017] text-xs font-medium text-[#95A2B0] hover:text-[#EEF2F6] disabled:opacity-40 cursor-pointer"
          >
            {stage === 'review' ? 'Back' : 'Cancel'}
          </button>

          {stage === 'select' && (
            <button
              type="button"
              disabled={!file}
              onClick={handleExtract}
              className="inline-flex h-10 items-center gap-2 px-5 rounded-xl btn-metallic-teal text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              <Sparkles size={14} />
              <span>Extract &amp; Review</span>
              <ArrowRight size={14} />
            </button>
          )}

          {stage === 'review' && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSaveAndOpen('creator')}
                className="inline-flex h-10 items-center gap-1.5 px-4 rounded-xl border border-[#273545] bg-[#101722] text-xs font-semibold text-[#EEF2F6] hover:border-[#6FB2AE]/55 cursor-pointer"
              >
                <span>Save &amp; Edit in Creator</span>
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSaveAndOpen('analyzer')}
                className="inline-flex h-10 items-center gap-1.5 px-4 rounded-xl btn-metallic-teal text-xs font-semibold cursor-pointer"
              >
                <FileSearch size={14} />
                <span>{saving ? 'Saving…' : 'Save & Analyze'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
