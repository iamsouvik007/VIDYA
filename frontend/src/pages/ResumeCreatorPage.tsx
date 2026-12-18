import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Eye,
  FileJson,
  FileSearch,
  Globe,
  LayoutTemplate,
  Loader2,
  Lock,
  PenSquare,
  Save,
} from 'lucide-react';
import type {
  CreatorStepId,
  ResumeDocument,
  ResumeVisibility,
  SaveStatus,
} from '../types/resume';
import { CREATOR_STEPS, RESUME_TEMPLATES } from '../resume/constants/resumeConfig';
import {
  getResumeById,
  saveResume,
} from '../resume/services/resumeStorage.service';
import {
  exportResumeAsJson,
  printResumeAsPdf,
} from '../resume/services/resumeExport.service';
import {
  computeOverallCompleteness,
  computeStepCompletion,
  createEmptyResume,
} from '../resume/utils/resumeHelpers';
import ResumeDocumentPreview from '../components/resume/ResumeDocumentPreview';
import TemplateAccentPicker from '../components/resume/TemplateAccentPicker';
import ResumeSharePrivacyModal from '../components/resume/ResumeSharePrivacyModal';
import StepPersonalInfo from '../components/resume/ResumeCreatorSteps/StepPersonalInfo';
import StepSummary from '../components/resume/ResumeCreatorSteps/StepSummary';
import StepExperience from '../components/resume/ResumeCreatorSteps/StepExperience';
import StepEducation from '../components/resume/ResumeCreatorSteps/StepEducation';
import StepProjects from '../components/resume/ResumeCreatorSteps/StepProjects';
import StepSkills from '../components/resume/ResumeCreatorSteps/StepSkills';
import '../styles/app-theme.css';
import '../styles/resume.css';

const VALID_STEP_IDS = new Set<CreatorStepId>(CREATOR_STEPS.map((s) => s.id));

function parseStepParam(raw: string | null): CreatorStepId | null {
  if (!raw) return null;
  const candidate = raw.trim().toLowerCase() as CreatorStepId;
  return VALID_STEP_IDS.has(candidate) ? candidate : null;
}

export default function ResumeCreatorPage() {
  const { resumeId } = useParams<{ resumeId?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [resume, setResume] = useState<ResumeDocument | null>(null);
  const [loadedForId, setLoadedForId] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState<CreatorStepId>('personal');
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState<'edit' | 'preview'>('edit');
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const paperRef = useRef<HTMLDivElement | null>(null);
  const createdNewRef = useRef(false);
  const autosaveTimerRef = useRef<number | null>(null);
  const latestDocRef = useRef<ResumeDocument | null>(null);

  const loading = !resumeId || loadedForId !== resumeId;
  const missing = Boolean(resumeId) && loadedForId === resumeId && (!resume || resume.id !== resumeId);

  useEffect(() => {
    latestDocRef.current = resume;
  }, [resume]);

  // Load existing resume or create new one when routed to /resume/new
  useEffect(() => {
    let active = true;
    const stepFromQuery = parseStepParam(searchParams.get('step'));

    if (!resumeId) {
      if (createdNewRef.current) return;
      createdNewRef.current = true;
      const fresh = createEmptyResume('Untitled Resume');
      saveResume(fresh).then((saved) => {
        if (!active) return;
        navigate(`/resume/edit/${saved.id}`, { replace: true });
      });
      return;
    }

    getResumeById(resumeId)
      .then((found) => {
        if (!active) return;
        setResume(found);
        if (found) {
          setActiveStep(stepFromQuery ?? found.lastEditedStep ?? 'personal');
          setSaveStatus('saved');
        }
      })
      .finally(() => {
        if (active) setLoadedForId(resumeId);
      });

    return () => {
      active = false;
    };
  }, [resumeId, navigate, searchParams]);

  // Cleanup pending autosave timer on unmount
  useEffect(() => {
    return () => {
      if (autosaveTimerRef.current) {
        window.clearTimeout(autosaveTimerRef.current);
      }
    };
  }, []);

  const persistNow = useCallback(async (docOverride?: ResumeDocument) => {
    const target = docOverride ?? latestDocRef.current;
    if (!target) return;
    if (autosaveTimerRef.current) {
      window.clearTimeout(autosaveTimerRef.current);
      autosaveTimerRef.current = null;
    }
    setSaveStatus('saving');
    try {
      const saved = await saveResume(target);
      latestDocRef.current = saved;
      setResume((prev) =>
        prev && prev.id === saved.id ? { ...prev, updatedAt: saved.updatedAt } : prev
      );
      setSaveStatus('saved');
    } catch {
      setSaveStatus('failed');
    }
  }, []);

  const scheduleAutosave = useCallback(
    (nextDoc: ResumeDocument) => {
      setSaveStatus('unsaved');
      if (autosaveTimerRef.current) {
        window.clearTimeout(autosaveTimerRef.current);
      }
      autosaveTimerRef.current = window.setTimeout(() => {
        persistNow(nextDoc);
      }, 600);
    },
    [persistNow]
  );

  const updateResume = useCallback(
    (updater: (prev: ResumeDocument) => ResumeDocument) => {
      setResume((prev) => {
        if (!prev) return prev;
        const next = updater(prev);
        latestDocRef.current = next;
        scheduleAutosave(next);
        return next;
      });
    },
    [scheduleAutosave]
  );

  const handleSelectStep = (nextStep: CreatorStepId) => {
    setActiveStep(nextStep);
    if (resume) {
      const updated = { ...resume, lastEditedStep: nextStep };
      setResume(updated);
      latestDocRef.current = updated;
      persistNow(updated);
    }
  };

  const handleOpenAnalyzer = async () => {
    if (!resume) return;
    await persistNow(resume);
    navigate(`/resume/analyze/${resume.id}`);
  };

  const handleDownloadPdf = async () => {
    if (!resume) return;
    setExportNotice(null);
    if (mobilePane === 'edit') {
      // On mobile preview might be hidden; temporarily switch to preview so ref mounts
      setMobilePane('preview');
      await new Promise((r) => window.setTimeout(r, 80));
    }
    try {
      await printResumeAsPdf(paperRef.current, resume.name);
    } catch (err) {
      setExportNotice(err instanceof Error ? err.message : 'PDF export failed.');
    }
  };

  const handleVisibilityChange = (next: ResumeVisibility) => {
    updateResume((prev) => ({ ...prev, visibility: next }));
  };

  if (loading) {
    return (
      <div className="app-deep-slate min-h-screen app-workspace-bg flex items-center justify-center p-6 text-[#94A3B8]">
        <div className="flex items-center gap-2.5 font-mono text-xs">
          <Loader2 size={16} className="animate-spin text-[#60A5FA]" />
          <span>Loading Resume Creator…</span>
        </div>
      </div>
    );
  }

  if (missing || !resume) {
    return (
      <div className="app-deep-slate min-h-screen app-workspace-bg flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl border border-[#273449] bg-[#111827] p-7 text-center space-y-4">
          <div className="mx-auto w-11 h-11 rounded-xl bg-[#1B1218] border border-[#F87171]/40 flex items-center justify-center text-[#F87171]">
            <AlertCircle size={20} />
          </div>
          <h1 className="font-display text-lg font-semibold text-[#F8FAFC]">
            Resume not found
          </h1>
          <p className="text-xs leading-relaxed text-[#94A3B8]">
            This resume may have been deleted or created in a different browser profile. Resumes are saved locally inside this browser&rsquo;s IndexedDB.
          </p>
          <Link
            to="/resume"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg btn-metallic-teal px-4 text-xs font-semibold"
          >
            <ArrowLeft size={13} />
            <span>Back to Resume Studio</span>
          </Link>
        </div>
      </div>
    );
  }

  const stepCompletion = computeStepCompletion(resume);
  const overallPct = computeOverallCompleteness(resume);
  const activeStepMeta = CREATOR_STEPS.find((s) => s.id === activeStep) ?? CREATOR_STEPS[0];
  const activeIdx = activeStepMeta.index;
  const activeTemplate =
    RESUME_TEMPLATES.find((t) => t.id === resume.template) ?? RESUME_TEMPLATES[1];

  const renderSaveIndicator = () => {
    if (saveStatus === 'saving') {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#93C5FD]">
          <Loader2 size={12} className="animate-spin" />
          <span>Saving…</span>
        </span>
      );
    }
    if (saveStatus === 'unsaved') {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#FCD34D]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
          <span>Unsaved</span>
        </span>
      );
    }
    if (saveStatus === 'failed') {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#FCA5A5]">
          <AlertCircle size={12} />
          <span>Save failed</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#6EE7B7]">
        <CheckCircle2 size={12} />
        <span>Saved</span>
      </span>
    );
  };

  return (
    <div className="app-deep-slate min-h-screen app-workspace-bg text-[#CBD5E1] flex flex-col antialiased">
      {/* Top Studio Toolbar */}
      <header className="sticky top-0 z-30 border-b border-[#1E293B] bg-[#080B14]/95 backdrop-blur-md">
        <div className="px-3 sm:px-5 py-2.5 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5">
          {/* Left: Back + Resume Name + Completeness */}
          <div className="flex items-center gap-2.5 min-w-0 w-full md:w-auto md:flex-1">
            <Link
              to="/resume"
              className="inline-flex h-9 w-9 sm:w-auto sm:px-3 items-center justify-center gap-1.5 rounded-lg border border-[#273449] bg-[#111827] text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#334155] shrink-0"
              aria-label="Back to Resume Studio"
            >
              <ArrowLeft size={14} />
              <span className="hidden sm:inline">Studio</span>
            </Link>

            <input
              type="text"
              value={resume.name}
              onChange={(e) =>
                updateResume((prev) => ({ ...prev, name: e.target.value }))
              }
              aria-label="Resume name"
              className="h-9 min-w-0 flex-1 md:max-w-[260px] rounded-lg border border-transparent hover:border-[#273449] focus:border-[#60A5FA] bg-transparent focus:bg-[#0B1120] px-2.5 font-display text-sm font-semibold text-[#F8FAFC] focus:outline-none truncate"
            />

            <div className="hidden xl:flex items-center gap-2 pl-2 border-l border-[#1E293B] shrink-0">
              <div className="w-20 h-1.5 rounded-full bg-[#172033] overflow-hidden">
                <div
                  className="h-full bar-metallic-teal transition-all duration-300"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
              <span className="font-mono text-[10.5px] text-[#93C5FD] tabular-nums">
                {overallPct}%
              </span>
            </div>

            <div className="hidden md:flex pl-2 border-l border-[#1E293B] shrink-0">
              {renderSaveIndicator()}
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center justify-between md:justify-end gap-1.5 sm:gap-2 w-full md:w-auto shrink-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => persistNow()}
                aria-label="Save changes"
                className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-[#273449] bg-[#111827] px-2.5 sm:px-3 text-xs font-medium text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-[#334155] cursor-pointer"
              >
                <Save size={13} className="text-[#60A5FA]" />
                <span className="hidden sm:inline">Save Changes</span>
              </button>

              <button
                type="button"
                onClick={handleOpenAnalyzer}
                className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-[#334155] bg-[#172033] px-2.5 sm:px-3 text-xs font-medium text-[#CBD5E1] hover:border-[#60A5FA]/55 hover:text-[#F8FAFC] cursor-pointer"
              >
                <FileSearch size={13} className="text-[#93C5FD]" />
                <span>Analyze</span>
              </button>

              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                aria-label={`Privacy: ${resume.visibility}`}
                title={`Visibility: ${resume.visibility}`}
                className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border border-[#273449] bg-[#111827] px-2.5 text-xs font-medium text-[#CBD5E1] hover:border-[#334155] cursor-pointer"
              >
                {resume.visibility === 'public' ? (
                  <Globe size={13} className="text-[#93C5FD]" />
                ) : (
                  <Lock size={13} className="text-[#94A3B8]" />
                )}
                <span className="hidden lg:inline capitalize">{resume.visibility}</span>
              </button>

              <button
                type="button"
                onClick={() => exportResumeAsJson(resume)}
                title="Export JSON backup"
                aria-label="Export JSON backup"
                className="inline-flex h-8 sm:h-9 w-8 sm:w-9 items-center justify-center rounded-lg border border-[#273449] bg-[#111827] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#334155] cursor-pointer"
              >
                <FileJson size={14} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg btn-metallic-teal px-3 sm:px-3.5 text-xs font-semibold cursor-pointer shrink-0"
            >
              <Download size={13.5} />
              <span className="hidden sm:inline">Download PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>
          </div>
        </div>

        {/* Mobile Edit / Preview Toggle */}
        <div className="lg:hidden px-3 pb-2.5 flex items-center justify-between gap-2">
          <div className="inline-flex flex-1 rounded-xl border border-[#273449] bg-[#0B1120] p-1">
            <button
              type="button"
              onClick={() => setMobilePane('edit')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 h-8 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                mobilePane === 'edit'
                  ? 'bg-[#142442] text-[#93C5FD] border border-[#2563EB]/45'
                  : 'text-[#94A3B8] border border-transparent'
              }`}
            >
              <PenSquare size={13} />
              <span>Edit Form</span>
            </button>
            <button
              type="button"
              onClick={() => setMobilePane('preview')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 h-8 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                mobilePane === 'preview'
                  ? 'bg-[#142442] text-[#93C5FD] border border-[#2563EB]/45'
                  : 'text-[#94A3B8] border border-transparent'
              }`}
            >
              <Eye size={13} />
              <span>Preview A4</span>
            </button>
          </div>
          <div className="md:hidden shrink-0">{renderSaveIndicator()}</div>
        </div>

        {exportNotice && (
          <div className="px-4 py-2 border-t border-[#F87171]/35 bg-[#1B1218] text-xs text-[#FCA5A5]">
            {exportNotice}
          </div>
        )}
      </header>

      {/* Main Split Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[minmax(0,46%)_minmax(0,54%)] xl:grid-cols-[minmax(0,44%)_minmax(0,56%)] min-h-0">
        {/* Left: Structured Multi-Step Editor */}
        <section
          aria-label="Resume Editor"
          className={`${
            mobilePane === 'edit' ? 'flex' : 'hidden'
          } lg:flex flex-col border-b lg:border-b-0 lg:border-r border-[#1E293B] bg-[#070B14] min-w-0`}
        >
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
            {/* Compact Template & Accent Toggle */}
            <div className="space-y-2.5">
              <button
                type="button"
                aria-expanded={pickerOpen}
                onClick={() => setPickerOpen((v) => !v)}
                className="w-full flex items-center justify-between gap-3 rounded-xl border border-[#273449] bg-[#111827] hover:border-[#334155] px-3.5 py-2.5 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <LayoutTemplate size={15} className="text-[#60A5FA] shrink-0" />
                  <span className="text-xs font-semibold text-[#F8FAFC]">
                    Template &amp; Accent
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#273449] bg-[#0B1120] px-2 py-0.5 text-[10.5px] font-mono text-[#94A3B8]">
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-white/25"
                      style={{ backgroundColor: resume.accentColor }}
                    />
                    <span>{activeTemplate.name}</span>
                  </span>
                </div>
                {pickerOpen ? (
                  <ChevronUp size={15} className="text-[#94A3B8] shrink-0" />
                ) : (
                  <ChevronDown size={15} className="text-[#94A3B8] shrink-0" />
                )}
              </button>

              {pickerOpen && (
                <TemplateAccentPicker
                  template={resume.template}
                  accentColor={resume.accentColor}
                  onSelectTemplate={(tpl) =>
                    updateResume((prev) => ({ ...prev, template: tpl }))
                  }
                  onSelectAccent={(hex) =>
                    updateResume((prev) => ({ ...prev, accentColor: hex }))
                  }
                />
              )}
            </div>

            {/* 6-Step Progress Navigation */}
            <nav aria-label="Resume sections" className="space-y-2.5">
              <div className="flex items-center justify-between text-[10.5px] font-mono">
                <span className="uppercase tracking-wider text-[#94A3B8]">
                  Step {activeIdx + 1} of {CREATOR_STEPS.length}
                </span>
                <span className="text-[#93C5FD] tabular-nums">{overallPct}% complete</span>
              </div>
              <div className="h-1 rounded-full bg-[#172033] overflow-hidden">
                <div
                  className="h-full bar-metallic-teal transition-all duration-300"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                {CREATOR_STEPS.map((step) => {
                  const isActive = step.id === activeStep;
                  const done = stepCompletion[step.id];
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => handleSelectStep(step.id)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`rounded-lg border px-2 py-2 text-center transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#60A5FA]/60 bg-[#142442] text-[#F8FAFC]'
                          : done
                            ? 'border-[#34D399]/32 bg-[#0A1312] text-[#6EE7B7] hover:border-[#34D399]/55'
                            : 'border-[#273449] bg-[#111827] text-[#94A3B8] hover:text-[#CBD5E1] hover:border-[#334155]'
                      }`}
                    >
                      <div className="flex items-center justify-center gap-1 font-mono text-[10px]">
                        {done && !isActive ? (
                          <Check size={10.5} className="text-[#34D399]" />
                        ) : (
                          <span>{step.index + 1}</span>
                        )}
                      </div>
                      <div className="mt-0.5 text-[10px] font-medium truncate">
                        {step.shortLabel}
                      </div>
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Active Step Form Card */}
            <div className="rounded-2xl border border-[#273449] bg-[#111827] p-4 sm:p-5 space-y-5">
              <div className="pb-3.5 border-b border-[#273449]">
                <h1 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  {activeStepMeta.label}
                </h1>
                <p className="mt-1 text-xs text-[#94A3B8]">{activeStepMeta.description}</p>
              </div>

              {activeStep === 'personal' && (
                <StepPersonalInfo
                  resumeId={resume.id}
                  personalInfo={resume.personalInfo}
                  profileImage={resume.profileImage}
                  supportsPhoto={activeTemplate.supportsPhoto}
                  onChangeInfo={(info) =>
                    updateResume((prev) => ({ ...prev, personalInfo: info }))
                  }
                  onChangeImage={(img) =>
                    updateResume((prev) => ({ ...prev, profileImage: img }))
                  }
                />
              )}

              {activeStep === 'summary' && (
                <StepSummary
                  summary={resume.summary}
                  onChange={(next) =>
                    updateResume((prev) => ({ ...prev, summary: next }))
                  }
                />
              )}

              {activeStep === 'experience' && (
                <StepExperience
                  entries={resume.experience}
                  onChange={(next) =>
                    updateResume((prev) => ({ ...prev, experience: next }))
                  }
                />
              )}

              {activeStep === 'education' && (
                <StepEducation
                  entries={resume.education}
                  onChange={(next) =>
                    updateResume((prev) => ({ ...prev, education: next }))
                  }
                />
              )}

              {activeStep === 'projects' && (
                <StepProjects
                  entries={resume.projects}
                  onChange={(next) =>
                    updateResume((prev) => ({ ...prev, projects: next }))
                  }
                />
              )}

              {activeStep === 'skills' && (
                <StepSkills
                  skills={resume.skills}
                  onChange={(next) =>
                    updateResume((prev) => ({ ...prev, skills: next }))
                  }
                />
              )}
            </div>
          </div>

          {/* Step Navigation Footer */}
          <div className="sticky bottom-0 z-10 border-t border-[#1E293B] bg-[#080B14]/95 backdrop-blur-md px-4 sm:px-5 py-3 flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={activeIdx === 0}
              onClick={() => handleSelectStep(CREATOR_STEPS[activeIdx - 1].id)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#273449] bg-[#111827] px-3.5 text-xs font-medium text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-[#334155] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft size={13.5} />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={() => persistNow()}
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#334155] bg-[#172033] px-3.5 text-xs font-medium text-[#CBD5E1] hover:text-[#F8FAFC] cursor-pointer"
            >
              <Save size={13} className="text-[#60A5FA]" />
              <span>Save Changes</span>
            </button>

            {activeIdx < CREATOR_STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => handleSelectStep(CREATOR_STEPS[activeIdx + 1].id)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg btn-metallic-teal px-4 text-xs font-semibold cursor-pointer"
              >
                <span>Next: {CREATOR_STEPS[activeIdx + 1].shortLabel}</span>
                <ArrowRight size={13.5} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleOpenAnalyzer}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg btn-metallic-teal px-4 text-xs font-semibold cursor-pointer"
              >
                <FileSearch size={13.5} />
                <span>Finish &amp; Analyze</span>
              </button>
            )}
          </div>
        </section>

        {/* Right: Live Printable A4 White-Paper Preview */}
        <section
          aria-label="Live A4 Resume Preview"
          className={`${
            mobilePane === 'preview' ? 'block' : 'hidden'
          } lg:block resume-paper-frame overflow-y-auto overflow-x-auto p-4 sm:p-6 xl:p-8 min-w-0`}
        >
          <div className="max-w-[794px] mx-auto mb-3 flex items-center justify-between gap-2 text-[10.5px] font-mono text-[#94A3B8]">
            <span>
              Live A4 Document Preview · {activeTemplate.name}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full border border-white/25"
                style={{ backgroundColor: resume.accentColor }}
              />
              <span className="uppercase">{resume.accentColor}</span>
            </span>
          </div>
          <ResumeDocumentPreview resume={resume} paperRef={paperRef} />
        </section>
      </div>

      <ResumeSharePrivacyModal
        open={privacyOpen}
        resume={resume}
        onChangeVisibility={handleVisibilityChange}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
