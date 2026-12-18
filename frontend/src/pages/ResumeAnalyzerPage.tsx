import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Download,
  Edit3,
  Loader2,
  RefreshCw,
  Upload,
} from 'lucide-react';
import StudentLayout from '../components/dashboard/StudentLayout';
import AnalyzerReportView from '../components/resume/analyzer/AnalyzerReportView';
import ResumeDocumentPreview from '../components/resume/ResumeDocumentPreview';
import UploadResumeModal from '../components/resume/UploadResumeModal';
import type { CreatorStepId, ResumeDocument } from '../types/resume';
import { RESUME_TEMPLATES } from '../resume/constants/resumeConfig';
import { analyzeResumeLocally } from '../resume/services/resumeAnalyzer.service';
import { printResumeAsPdf } from '../resume/services/resumeExport.service';
import { getResumeById, saveResume } from '../resume/services/resumeStorage.service';
import '../styles/resume.css';

export default function ResumeAnalyzerPage() {
  const { resumeId } = useParams<{ resumeId?: string }>();
  const navigate = useNavigate();

  const [resume, setResume] = useState<ResumeDocument | null>(null);
  const [loadedForId, setLoadedForId] = useState<string | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [activeJdForReport, setActiveJdForReport] = useState('');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const printPaperRef = useRef<HTMLDivElement | null>(null);

  const loading = Boolean(resumeId) && loadedForId !== resumeId;

  useEffect(() => {
    let active = true;
    if (!resumeId) return;
    getResumeById(resumeId)
      .then((found) => {
        if (!active) return;
        setResume(found);
        const jd = found?.targetJobDescription ?? '';
        setJobDescription(jd);
        setActiveJdForReport(jd);
      })
      .finally(() => {
        if (active) setLoadedForId(resumeId);
      });
    return () => {
      active = false;
    };
  }, [resumeId]);

  const report = useMemo(() => {
    if (!resume) return null;
    return analyzeResumeLocally(resume, activeJdForReport);
  }, [resume, activeJdForReport]);

  const handleRunAnalysis = useCallback(async () => {
    if (!resume) return;
    setActiveJdForReport(jobDescription);
    const updated: ResumeDocument = {
      ...resume,
      targetJobDescription: jobDescription,
    };
    setResume(updated);
    try {
      const saved = await saveResume(updated);
      setResume(saved);
    } catch {
      // Non-fatal: still display fresh local analysis
    }
  }, [resume, jobDescription]);

  const handleJumpToStep = (step: CreatorStepId) => {
    if (!resume) return;
    navigate(`/resume/edit/${resume.id}?step=${step}`);
  };

  const handleDownloadPdf = async () => {
    if (!resume) return;
    setExportError(null);
    try {
      await printResumeAsPdf(printPaperRef.current, resume.name);
    } catch (err) {
      setExportError(err instanceof Error ? err.message : 'Unable to start PDF export.');
    }
  };

  const templateName = resume
    ? RESUME_TEMPLATES.find((t) => t.id === resume.template)?.name ?? resume.template
    : '';

  return (
    <StudentLayout
      activeModule="resume-builder"
      breadcrumbs={[
        { label: 'Resume Studio', href: '/resume' },
        { label: 'Analyzer' },
      ]}
      canvasClassName="app-workspace-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {loading ? (
          <div className="py-24 flex items-center justify-center gap-2.5 font-mono text-xs text-[#95A2B0]">
            <Loader2 size={16} className="animate-spin text-[#6FB2AE]" />
            <span>Running local heuristic analysis…</span>
          </div>
        ) : !resume || !report ? (
          <div className="max-w-md mx-auto my-12 rounded-2xl border border-[#1C2633] bg-[#0B1017] p-7 text-center space-y-4">
            <div className="mx-auto w-11 h-11 rounded-xl bg-[#1B1218] border border-[#C07A8E]/40 flex items-center justify-center text-[#C07A8E]">
              <AlertCircle size={20} />
            </div>
            <h1 className="font-display text-lg font-semibold text-[#EEF2F6]">
              Resume not found
            </h1>
            <p className="text-xs leading-relaxed text-[#95A2B0]">
              We couldn&rsquo;t find this resume inside your browser&rsquo;s local storage. Return to Resume Studio to pick a saved resume or upload a new PDF/DOCX.
            </p>
            <Link
              to="/resume"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg btn-metallic-teal px-4 text-xs font-semibold"
            >
              <ArrowLeft size={13} />
              <span>Back to Resume Studio</span>
            </Link>
          </div>
        ) : (
          <>
            {/* Top Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#1A2832]">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono">
                  <Link
                    to="/resume"
                    className="inline-flex items-center gap-1 text-[#6C7A89] hover:text-[#EEF2F6]"
                  >
                    <ArrowLeft size={12} />
                    <span>Resume Studio</span>
                  </Link>
                  <span className="text-[#4E5A68]">/</span>
                  <span className="text-[#6FB2AE] uppercase tracking-wider font-semibold">
                    Local Analyzer
                  </span>
                  <span className="rounded border border-[#1C2633] bg-[#0B1017] px-2 py-0.5 text-[#95A2B0]">
                    {templateName}
                  </span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#EEF2F6] truncate">
                  {resume.name}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleRunAnalysis}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#1C2633] bg-[#0B1017] px-3.5 text-xs font-medium text-[#CBD3DC] hover:border-[#273545] hover:text-[#EEF2F6] cursor-pointer"
                >
                  <RefreshCw size={13} className="text-[#6FB2AE]" />
                  <span>Re-run Analysis</span>
                </button>

                <button
                  type="button"
                  onClick={() => setUploadOpen(true)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#1C2633] bg-[#0B1017] px-3.5 text-xs font-medium text-[#CBD3DC] hover:border-[#6D98BC]/55 hover:text-[#EEF2F6] cursor-pointer"
                >
                  <Upload size={13} className="text-[#96B9D6]" />
                  <span>Upload Another</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#273545] bg-[#101722] px-3.5 text-xs font-medium text-[#EEF2F6] hover:border-[#6FB2AE]/55 cursor-pointer"
                >
                  <Download size={13.5} />
                  <span>PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate(`/resume/edit/${resume.id}`)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg btn-metallic-teal px-4 text-xs font-semibold cursor-pointer"
                >
                  <Edit3 size={13.5} />
                  <span>Edit in Resume Creator</span>
                </button>
              </div>
            </div>

            {exportError && (
              <div className="rounded-xl border border-[#C07A8E]/40 bg-[#1B1218] px-4 py-2.5 text-xs text-[#E4B8C4]">
                {exportError}
              </div>
            )}

            <AnalyzerReportView
              resume={resume}
              report={report}
              jobDescription={jobDescription}
              onChangeJobDescription={setJobDescription}
              onRunAnalysis={handleRunAnalysis}
              onJumpToStep={handleJumpToStep}
              onOpenCreator={() => navigate(`/resume/edit/${resume.id}`)}
            />

            {/* Hidden isolated A4 print surface so PDF download works straight from Analyzer */}
            <div
              className="fixed -left-[10000px] top-0 w-[794px] pointer-events-none"
              aria-hidden="true"
            >
              <ResumeDocumentPreview resume={resume} paperRef={printPaperRef} />
            </div>
          </>
        )}
      </div>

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
    </StudentLayout>
  );
}
