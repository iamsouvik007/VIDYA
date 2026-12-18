import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Check,
  Copy,
  Download,
  Edit3,
  Eye,
  FilePlus2,
  FileSearch,
  FileText,
  Globe,
  HardDrive,
  Lock,
  Pencil,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import StudentLayout from '../components/dashboard/StudentLayout';
import ResumeDocumentPreview from '../components/resume/ResumeDocumentPreview';
import UploadResumeModal from '../components/resume/UploadResumeModal';
import type { ResumeDocument } from '../types/resume';
import { CREATOR_STEPS, RESUME_TEMPLATES } from '../resume/constants/resumeConfig';
import {
  deleteResume,
  duplicateResume,
  getStorageModeLabel,
  listResumes,
  renameResume,
  saveResume,
} from '../resume/services/resumeStorage.service';
import { printResumeAsPdf } from '../resume/services/resumeExport.service';
import {
  computeOverallCompleteness,
  countResumeWords,
  createEmptyResume,
  formatRelativeDate,
} from '../resume/utils/resumeHelpers';
import '../styles/resume.css';

const TEMPLATE_NAME_MAP = RESUME_TEMPLATES.reduce(
  (acc, t) => {
    acc[t.id] = t.name;
    return acc;
  },
  {} as Record<string, string>
);

const STEP_NAME_MAP = CREATOR_STEPS.reduce(
  (acc, s) => {
    acc[s.id] = s.shortLabel;
    return acc;
  },
  {} as Record<string, string>
);

export default function ResumeStudioPage() {
  const navigate = useNavigate();
  const [resumes, setResumes] = useState<ResumeDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<ResumeDocument | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ResumeDocument | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const previewPaperRef = useRef<HTMLDivElement | null>(null);

  const loadAll = useCallback(async () => {
    try {
      const items = await listResumes();
      setResumes(items);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const showToast = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleCreateNew = async () => {
    if (creating) return;
    setCreating(true);
    try {
      const fresh = createEmptyResume('Untitled Resume');
      const saved = await saveResume(fresh);
      navigate(`/resume/edit/${saved.id}`);
    } finally {
      setCreating(false);
    }
  };

  const handleDuplicate = async (id: string) => {
    const dup = await duplicateResume(id);
    if (dup) {
      await loadAll();
      showToast(`Duplicated "${dup.name}"`);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const removedName = deleteTarget.name;
    await deleteResume(deleteTarget.id);
    setDeleteTarget(null);
    if (previewDoc?.id === deleteTarget.id) setPreviewDoc(null);
    await loadAll();
    showToast(`Deleted "${removedName}"`);
  };

  const startRename = (doc: ResumeDocument) => {
    setRenamingId(doc.id);
    setRenameDraft(doc.name);
  };

  const commitRename = async () => {
    if (!renamingId) return;
    const trimmed = renameDraft.trim();
    if (trimmed) {
      await renameResume(renamingId, trimmed);
      await loadAll();
      showToast(`Renamed to "${trimmed}"`);
    }
    setRenamingId(null);
    setRenameDraft('');
  };

  const handlePreviewPrint = async () => {
    if (!previewDoc) return;
    setExportError(null);
    try {
      await printResumeAsPdf(previewPaperRef.current, previewDoc.name);
    } catch (err) {
      setExportError(err instanceof Error ? err.message : 'Unable to start PDF export.');
    }
  };

  const storageLabel = getStorageModeLabel();

  return (
    <StudentLayout
      activeModule="resume-builder"
      breadcrumbs={[{ label: 'Resume Studio' }]}
      canvasClassName="app-workspace-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#1A2832]">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#6FB2AE]">
              <FileText size={13} />
              <span>VIDYA Resume Studio</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#EEF2F6]">
              Build, analyze &amp; export resumes.
            </h1>
            <p className="text-sm leading-relaxed text-[#95A2B0]">
              Draft structured resumes with a live printable A4 preview, or upload an existing PDF/DOCX to run local heuristic checks and jump straight into editing without re-uploading.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-[#1C2633] bg-[#0B1017] px-3.5 py-2 text-[11px] font-mono text-[#95A2B0]">
            <HardDrive size={13} className="text-[#6FB2AE] shrink-0" />
            <span>{storageLabel}</span>
          </div>
        </div>

        {statusMessage && (
          <div
            role="status"
            className="rounded-xl border border-[#72A386]/40 bg-[#0A1412] px-4 py-2.5 text-xs text-[#A6CEB6] flex items-center gap-2"
          >
            <Check size={14} />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Primary Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <button
            type="button"
            onClick={handleCreateNew}
            disabled={creating}
            className="group relative rounded-2xl border border-[#2D7D7B]/45 bg-[#0A161B] hover:border-[#6FB2AE]/70 hover:bg-[#0D1E24] p-6 sm:p-7 text-left transition-all cursor-pointer shadow-[inset_0_1px_0_rgba(140,200,196,0.08)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#2D7D7B]/20 border border-[#6FB2AE]/40 flex items-center justify-center text-[#8CC8C4] group-hover:scale-[1.03] transition-transform">
                <FilePlus2 size={22} />
              </div>
              <span className="rounded-md border border-[#2D7D7B]/40 bg-[#061015] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8CC8C4]">
                6-Step Creator
              </span>
            </div>
            <h2 className="mt-5 font-display text-lg font-semibold text-[#EEF2F6]">
              {creating ? 'Creating Resume…' : 'Create Resume'}
            </h2>
            <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#95A2B0]">
              Start from a clean document with guided steps, four real printable A4 templates, custom accent colours, IndexedDB autosave, and instant PDF export.
            </p>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8CC8C4] group-hover:translate-x-0.5 transition-transform">
              <span>Start blank resume</span>
              <span aria-hidden="true">→</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setUploadOpen(true)}
            className="group relative rounded-2xl border border-[#1C2633] bg-[#0B1017] hover:border-[#6D98BC]/55 hover:bg-[#0E151F] p-6 sm:p-7 text-left transition-all cursor-pointer shadow-[inset_0_1px_0_rgba(238,242,246,0.04)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#6D98BC]/14 border border-[#6D98BC]/35 flex items-center justify-center text-[#96B9D6] group-hover:scale-[1.03] transition-transform">
                <Upload size={22} />
              </div>
              <span className="rounded-md border border-[#1C2633] bg-[#060A0E] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#96B9D6]">
                PDF · DOCX
              </span>
            </div>
            <h2 className="mt-5 font-display text-lg font-semibold text-[#EEF2F6]">
              Upload Existing Resume
            </h2>
            <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#95A2B0]">
              Extract text locally in your browser (files stay private on your device), review parsed fields, run local heuristic analysis, and edit directly in Creator.
            </p>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#96B9D6] group-hover:translate-x-0.5 transition-transform">
              <span>Import &amp; analyze document</span>
              <span aria-hidden="true">→</span>
            </div>
          </button>
        </div>

        {/* My Resumes */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <h2 className="font-display text-lg font-semibold text-[#EEF2F6]">
                My Resumes
              </h2>
              <span className="rounded-md border border-[#1C2633] bg-[#0B1017] px-2 py-0.5 font-mono text-[11px] text-[#95A2B0] tabular-nums">
                {resumes.length}
              </span>
            </div>
            <span className="text-[11px] font-mono text-[#6C7A89]">
              Sorted by most recently updated
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-52 rounded-2xl border border-[#1C2633] bg-[#0B1017] animate-pulse"
                />
              ))}
            </div>
          ) : resumes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#273545] bg-[#0B1017]/80 px-6 py-14 text-center space-y-4">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-[#0C1D24] border border-[#2D7D7B]/35 flex items-center justify-center text-[#6FB2AE]">
                <FileText size={22} />
              </div>
              <div className="space-y-1 max-w-md mx-auto">
                <h3 className="font-display text-base font-semibold text-[#EEF2F6]">
                  No saved resumes yet
                </h3>
                <p className="text-xs leading-relaxed text-[#95A2B0]">
                  Create your first structured resume from scratch or import an existing PDF/DOCX to extract, evaluate, and refine it right here.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCreateNew}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg btn-metallic-teal px-4 text-xs font-semibold cursor-pointer"
                >
                  <FilePlus2 size={14} />
                  <span>Create Resume</span>
                </button>
                <button
                  type="button"
                  onClick={() => setUploadOpen(true)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#273545] bg-[#101722] px-4 text-xs font-semibold text-[#EEF2F6] hover:border-[#6FB2AE]/55 cursor-pointer"
                >
                  <Upload size={14} />
                  <span>Upload PDF / DOCX</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {resumes.map((doc) => {
                const completion = computeOverallCompleteness(doc);
                const words = countResumeWords(doc);
                const isRenaming = renamingId === doc.id;
                return (
                  <article
                    key={doc.id}
                    className="rounded-2xl border border-[#1C2633] bg-[#0B1017] hover:border-[#273545] p-5 flex flex-col justify-between gap-4 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          {isRenaming ? (
                            <div className="flex items-center gap-1.5">
                              <input
                                type="text"
                                value={renameDraft}
                                onChange={(e) => setRenameDraft(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') commitRename();
                                  if (e.key === 'Escape') setRenamingId(null);
                                }}
                                autoFocus
                                aria-label="Rename resume"
                                className="h-8 w-full rounded-lg border border-[#6FB2AE] bg-[#060A0E] px-2.5 text-xs text-[#EEF2F6] focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={commitRename}
                                aria-label="Save resume name"
                                className="h-8 w-8 shrink-0 rounded-lg bg-[#0C1D24] border border-[#2D7D7B]/50 text-[#8CC8C4] flex items-center justify-center cursor-pointer"
                              >
                                <Check size={13} />
                              </button>
                              <button
                                type="button"
                                onClick={() => setRenamingId(null)}
                                aria-label="Cancel rename"
                                className="h-8 w-8 shrink-0 rounded-lg border border-[#1C2633] text-[#6C7A89] flex items-center justify-center cursor-pointer"
                              >
                                <X size={13} />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5 min-w-0">
                              <h3 className="font-display text-[15px] font-semibold text-[#EEF2F6] truncate">
                                {doc.name}
                              </h3>
                              <button
                                type="button"
                                onClick={() => startRename(doc)}
                                aria-label={`Rename ${doc.name}`}
                                className="p-1 rounded text-[#526270] hover:text-[#CBD3DC] cursor-pointer shrink-0"
                              >
                                <Pencil size={12} />
                              </button>
                            </div>
                          )}

                          <div className="mt-1 flex flex-wrap items-center gap-2 text-[10.5px] font-mono text-[#6C7A89]">
                            <span className="inline-flex items-center gap-1">
                              <span
                                className="h-2 w-2 rounded-full border border-white/25"
                                style={{ backgroundColor: doc.accentColor }}
                              />
                              <span>{TEMPLATE_NAME_MAP[doc.template] ?? doc.template}</span>
                            </span>
                            <span>·</span>
                            <span>{formatRelativeDate(doc.updatedAt)}</span>
                          </div>
                        </div>

                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono text-[9.5px] uppercase ${
                            doc.visibility === 'public'
                              ? 'border-[#6D98BC]/40 bg-[#0E1722] text-[#96B9D6]'
                              : 'border-[#1C2633] bg-[#060A0E] text-[#6C7A89]'
                          }`}
                        >
                          {doc.visibility === 'public' ? <Globe size={9.5} /> : <Lock size={9.5} />}
                          <span>{doc.visibility}</span>
                        </span>
                      </div>

                      {doc.sourceDocument && (
                        <div className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-[#1C2633] bg-[#060A0E] px-2 py-1 text-[10.5px] font-mono text-[#95A2B0]">
                          <Upload size={11} className="text-[#6D98BC] shrink-0" />
                          <span className="truncate">{doc.sourceDocument.fileName}</span>
                        </div>
                      )}

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-[#95A2B0]">Completion</span>
                          <span className="text-[#8CC8C4] tabular-nums">{completion}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#101722] overflow-hidden">
                          <div
                            className="h-full bar-metallic-teal transition-all duration-300"
                            style={{ width: `${completion}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[10.5px] font-mono text-[#6C7A89]">
                          <span>{words} words</span>
                          {doc.lastEditedStep && (
                            <span>Last step: {STEP_NAME_MAP[doc.lastEditedStep] ?? doc.lastEditedStep}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#1C2633] flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => navigate(`/resume/edit/${doc.id}`)}
                        className="inline-flex h-8 flex-1 min-w-[74px] items-center justify-center gap-1.5 rounded-lg btn-metallic-teal px-3 text-[11.5px] font-semibold cursor-pointer"
                      >
                        <Edit3 size={12.5} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(`/resume/analyze/${doc.id}`)}
                        className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-[#273545] bg-[#101722] px-2.5 text-[11px] font-medium text-[#CBD3DC] hover:border-[#6D98BC]/55 cursor-pointer"
                      >
                        <FileSearch size={12.5} className="text-[#96B9D6]" />
                        <span>Analyze</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setExportError(null);
                          setPreviewDoc(doc);
                        }}
                        aria-label={`Preview ${doc.name}`}
                        title="Preview"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#1C2633] bg-[#060A0E] text-[#95A2B0] hover:text-[#EEF2F6] hover:border-[#273545] cursor-pointer"
                      >
                        <Eye size={13.5} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDuplicate(doc.id)}
                        aria-label={`Duplicate ${doc.name}`}
                        title="Duplicate"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#1C2633] bg-[#060A0E] text-[#95A2B0] hover:text-[#EEF2F6] hover:border-[#273545] cursor-pointer"
                      >
                        <Copy size={13.5} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(doc)}
                        aria-label={`Delete ${doc.name}`}
                        title="Delete"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#1C2633] bg-[#060A0E] text-[#95A2B0] hover:text-[#E4B8C4] hover:border-[#C07A8E]/45 cursor-pointer"
                      >
                        <Trash2 size={13.5} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Upload Existing Resume Modal */}
      <UploadResumeModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onImported={(saved, destination) => {
          setUploadOpen(false);
          if (destination === 'analyzer') {
            navigate(`/resume/analyze/${saved.id}`);
          } else {
            navigate(`/resume/edit/${saved.id}`);
          }
        }}
      />

      {/* Preview Modal */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewDoc.name}`}
        >
          <div
            className="fixed inset-0 bg-[#04070F]/85 backdrop-blur-xs"
            onClick={() => setPreviewDoc(null)}
          />
          <div className="relative z-10 w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl border border-[#1C2633] bg-[#0B1017] shadow-[0_28px_80px_rgba(0,0,0,0.82)] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#1C2633] bg-[#060A14]">
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#6FB2AE]">
                  A4 Print Preview
                </div>
                <div className="font-display text-sm font-semibold text-[#EEF2F6] truncate">
                  {previewDoc.name}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const id = previewDoc.id;
                    setPreviewDoc(null);
                    navigate(`/resume/edit/${id}`);
                  }}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#273545] bg-[#101722] px-3 text-xs font-medium text-[#EEF2F6] cursor-pointer"
                >
                  <Edit3 size={13} />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={handlePreviewPrint}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg btn-metallic-teal px-3 text-xs font-semibold cursor-pointer"
                >
                  <Download size={13} />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label="Close preview"
                  className="h-8 w-8 rounded-lg flex items-center justify-center text-[#6C7A89] hover:text-[#EEF2F6] hover:bg-[#151E2C] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            {exportError && (
              <div className="px-5 py-2 bg-[#1B1218] border-b border-[#C07A8E]/35 text-xs text-[#E4B8C4]">
                {exportError}
              </div>
            )}
            <div className="flex-1 overflow-y-auto p-4 sm:p-8 resume-paper-frame bg-[#080D1A]">
              <ResumeDocumentPreview resume={previewDoc} paperRef={previewPaperRef} />
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm delete resume"
        >
          <div
            className="fixed inset-0 bg-[#04070F]/82 backdrop-blur-xs"
            onClick={() => setDeleteTarget(null)}
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#C07A8E]/38 bg-[#0B1017] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.75)] space-y-4">
            <div className="space-y-1">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C07A8E]">
                Confirm Deletion
              </span>
              <h3 className="font-display text-lg font-semibold text-[#EEF2F6]">
                Delete &ldquo;{deleteTarget.name}&rdquo;?
              </h3>
              <p className="text-xs leading-relaxed text-[#95A2B0]">
                This permanently removes the resume, its uploaded source document blob, and profile portrait from this browser&rsquo;s IndexedDB. This cannot be undone.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#1C2633]">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="h-9 px-4 rounded-lg border border-[#1C2633] bg-[#060A0E] text-xs font-medium text-[#CBD3DC] hover:text-[#EEF2F6] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="h-9 px-4 rounded-lg border border-[#C07A8E]/55 bg-[#28151C] text-xs font-semibold text-[#F1CBD5] hover:bg-[#361C25] cursor-pointer"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </StudentLayout>
  );
}
