import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileText,
  Info,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  XCircle,
} from 'lucide-react';
import type {
  AnalysisCheck,
  AnalysisReport,
  CheckSeverity,
  CreatorStepId,
  ResumeDocument,
} from '../../../types/resume';
import { CREATOR_STEPS } from '../../../resume/constants/resumeConfig';
import { formatBytes, formatRelativeDate } from '../../../resume/utils/resumeHelpers';
import AIActionBadge from '../AIActionBadge';

interface AnalyzerReportViewProps {
  resume: ResumeDocument;
  report: AnalysisReport;
  jobDescription: string;
  onChangeJobDescription: (next: string) => void;
  onRunAnalysis: () => void;
  onJumpToStep: (step: CreatorStepId) => void;
  onOpenCreator: () => void;
}

const CATEGORY_META: Record<
  AnalysisCheck['category'],
  { label: string; subtitle: string; accent: string }
> = {
  contact: {
    label: 'Contact Details',
    subtitle: 'Identity, reachability, and professional profile links.',
    accent: '#6FB2AE',
  },
  structure: {
    label: 'Resume Structure',
    subtitle: 'Core sections reviewers and parsers look for first.',
    accent: '#6D98BC',
  },
  content: {
    label: 'Content Quality',
    subtitle: 'Action verbs, measurable impact, date clarity, and conciseness.',
    accent: '#9687DC',
  },
  formatting: {
    label: 'Formatting & Readability',
    subtitle: 'Extractable text quality and balanced overall length.',
    accent: '#72A386',
  },
};

const STEP_LABEL_MAP: Record<CreatorStepId, string> = CREATOR_STEPS.reduce(
  (acc, step) => {
    acc[step.id] = step.shortLabel;
    return acc;
  },
  {} as Record<CreatorStepId, string>
);

function statusIcon(status: CheckSeverity) {
  if (status === 'pass') return <CheckCircle2 size={15} className="text-[#72A386] shrink-0 mt-0.5" />;
  if (status === 'warning') return <AlertTriangle size={15} className="text-[#CCA068] shrink-0 mt-0.5" />;
  if (status === 'issue') return <XCircle size={15} className="text-[#C07A8E] shrink-0 mt-0.5" />;
  return <Info size={15} className="text-[#6D98BC] shrink-0 mt-0.5" />;
}

function parsingLabel(quality: AnalysisReport['parsingQuality']): {
  label: string;
  tone: string;
} {
  switch (quality) {
    case 'good':
      return {
        label: 'Good Parse',
        tone: 'border-[#72A386]/40 bg-[#0B1513] text-[#94C0A6]',
      };
    case 'fair':
      return {
        label: 'Partial Parse',
        tone: 'border-[#CCA068]/40 bg-[#15120F] text-[#DDB788]',
      };
    case 'limited':
      return {
        label: 'Limited Text',
        tone: 'border-[#C07A8E]/40 bg-[#1A1116] text-[#E4B8C4]',
      };
    default:
      return {
        label: 'Creator Input',
        tone: 'border-[#2D7D7B]/40 bg-[#0C1D24] text-[#8CC8C4]',
      };
  }
}

export default function AnalyzerReportView({
  resume,
  report,
  jobDescription,
  onChangeJobDescription,
  onRunAnalysis,
  onJumpToStep,
  onOpenCreator,
}: AnalyzerReportViewProps) {
  const categories: AnalysisCheck['category'][] = [
    'contact',
    'structure',
    'content',
    'formatting',
  ];
  const parseMeta = parsingLabel(report.parsingQuality);
  const jd = report.jobDescriptionMatch;
  const passCount = report.checks.filter((c) => c.status === 'pass').length;
  const warningCount = report.checks.filter((c) => c.status === 'warning').length;
  const issueCount = report.checks.filter((c) => c.status === 'issue').length;

  return (
    <div className="space-y-6">
      {/* Honest Heuristic Transparency Notice */}
      <div className="rounded-2xl border border-[#273545] bg-[#0A1019] px-4 py-3.5 flex items-start gap-3">
        <ShieldCheck size={17} className="text-[#6FB2AE] shrink-0 mt-0.5" />
        <div className="space-y-0.5 text-xs leading-relaxed">
          <div className="font-semibold text-[#EEF2F6]">
            Local Heuristic Evaluation — Not a Guaranteed ATS Score
          </div>
          <p className="text-[#95A2B0]">{report.disclaimer}</p>
        </div>
      </div>

      {/* Overview Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Heuristic Quality Indicator */}
        <div className="rounded-2xl border border-[#2D7D7B]/40 bg-[#0B1017] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6FB2AE]">
              Heuristic Quality
            </span>
            <span className="font-mono text-[10px] text-[#6C7A89]">Local</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-[#EEF2F6] tabular-nums">
              {report.heuristicScore}
            </span>
            <span className="font-mono text-xs text-[#6C7A89]">/ 100 guide</span>
          </div>
          <div className="h-1.5 rounded-full bg-[#101722] overflow-hidden">
            <div
              className="h-full bar-metallic-teal transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(0, report.heuristicScore))}%` }}
            />
          </div>
          <div className="flex items-center gap-3 text-[10.5px] font-mono text-[#95A2B0]">
            <span className="text-[#94C0A6]">{passCount} pass</span>
            <span className="text-[#DDB788]">{warningCount} warn</span>
            <span className="text-[#E4B8C4]">{issueCount} issue</span>
          </div>
        </div>

        {/* Completeness */}
        <div className="rounded-2xl border border-[#1C2633] bg-[#0B1017] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6D98BC]">
              Completeness
            </span>
            <span className="font-mono text-[10px] text-[#6C7A89]">
              {report.extractedSections.length}/6 sections
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-3xl font-bold text-[#EEF2F6] tabular-nums">
              {report.completenessPct}%
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-[#101722] overflow-hidden">
            <div
              className="h-full bg-[#6D98BC] transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(0, report.completenessPct))}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-1">
            {CREATOR_STEPS.map((s) => {
              const present = report.extractedSections.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onJumpToStep(s.id)}
                  className={`rounded px-1.5 py-0.5 text-[9.5px] font-mono border cursor-pointer transition-colors ${
                    present
                      ? 'border-[#2D7D7B]/40 bg-[#0C1D24] text-[#8CC8C4]'
                      : 'border-[#1C2633] bg-[#060A0E] text-[#526270] hover:text-[#CBD3DC]'
                  }`}
                >
                  {s.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Word Count */}
        <div className="rounded-2xl border border-[#1C2633] bg-[#0B1017] p-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#9687DC]">
              Word Count
            </span>
            <span className="font-mono text-[10px] text-[#6C7A89]">Target 180–650</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-[#EEF2F6] tabular-nums">
              {report.wordCount}
            </span>
            <span className="text-xs text-[#6C7A89]">words</span>
          </div>
          <p className="text-[11.5px] leading-relaxed text-[#95A2B0]">
            {report.wordCount < 120
              ? 'Light on detail—consider expanding project outcomes and experience bullets.'
              : report.wordCount > 750
                ? 'Slightly dense—trim older or redundant phrasing for quick scanning.'
                : 'Well-balanced density for a concise 1–2 page engineering resume.'}
          </p>
        </div>

        {/* Parsing Quality & Source Meta */}
        <div className="rounded-2xl border border-[#1C2633] bg-[#0B1017] p-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#72A386]">
              Parsing Quality
            </span>
            <span className={`rounded-md border px-2 py-0.5 text-[10px] font-mono font-semibold ${parseMeta.tone}`}>
              {parseMeta.label}
            </span>
          </div>
          {resume.sourceDocument ? (
            <div className="space-y-1 text-[11.5px]">
              <div className="flex items-center gap-1.5 text-[#EEF2F6] font-medium truncate">
                <FileText size={13} className="text-[#6FB2AE] shrink-0" />
                <span className="truncate">{resume.sourceDocument.fileName}</span>
              </div>
              <div className="font-mono text-[10.5px] text-[#6C7A89]">
                {formatBytes(resume.sourceDocument.sizeBytes)}
                {resume.sourceDocument.pageCount ? ` · ${resume.sourceDocument.pageCount}p` : ''}
                {' · '}
                {formatRelativeDate(resume.sourceDocument.uploadedAt)}
              </div>
            </div>
          ) : (
            <p className="text-[11.5px] leading-relaxed text-[#95A2B0]">
              Built directly in VIDYA Resume Creator—clean structured HTML with selectable PDF text export.
            </p>
          )}
          <div className="pt-1 text-[10px] font-mono text-[#526270]">
            Analyzed {formatRelativeDate(report.analyzedAt)}
          </div>
        </div>
      </div>

      {/* Job Description Keyword Matcher */}
      <section className="rounded-2xl border border-[#1C2633] bg-[#0B1017] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#6D98BC]">
              <Target size={13} />
              <span>Job Description Keyword Matcher</span>
            </div>
            <h2 className="font-display text-lg font-semibold text-[#EEF2F6]">
              Compare against a target role
            </h2>
            <p className="text-xs text-[#95A2B0] max-w-2xl">
              Paste a job description to see exact term overlap across your resume sections and spot missing genuine skills worth mentioning.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {jobDescription.trim() && (
              <button
                type="button"
                onClick={() => {
                  onChangeJobDescription('');
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#1C2633] bg-[#060A0E] px-3 text-xs text-[#95A2B0] hover:text-[#EEF2F6] hover:border-[#273545] cursor-pointer"
              >
                <Trash2 size={13} />
                <span>Clear</span>
              </button>
            )}
            <button
              type="button"
              onClick={onRunAnalysis}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg btn-metallic-teal px-4 text-xs font-semibold cursor-pointer"
            >
              <RefreshCw size={13} />
              <span>Match Keywords</span>
            </button>
          </div>
        </div>

        <textarea
          rows={5}
          value={jobDescription}
          onChange={(e) => onChangeJobDescription(e.target.value)}
          placeholder="Paste the job requirements, responsibilities, or preferred tech stack here (stays saved locally in IndexedDB)…"
          aria-label="Target job description"
          className="w-full resize-y rounded-xl border border-[#1C2633] bg-[#060A0E] p-3.5 text-xs sm:text-[13px] leading-relaxed text-[#EEF2F6] placeholder-[#4E5A68] focus:border-[#6FB2AE] focus:outline-none"
        />

        {jd.hasJobDescription && (
          <div className="space-y-4 pt-2 border-t border-[#1C2633]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-display text-2xl font-bold text-[#EEF2F6] tabular-nums">
                  {jd.overlapPct}%
                </span>
                <div className="text-xs text-[#95A2B0]">
                  exact keyword overlap ({jd.matchedKeywords.length} of {jd.extractedKeywords.length} extracted terms)
                </div>
              </div>
              <div className="w-full sm:w-52 h-2 rounded-full bg-[#101722] overflow-hidden">
                <div
                  className="h-full bar-metallic-teal transition-all duration-300"
                  style={{ width: `${jd.overlapPct}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#72A386]/28 bg-[#0A1412] p-3.5 space-y-2">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#94C0A6]">
                  Matched Keywords ({jd.matchedKeywords.length})
                </div>
                {jd.matchedKeywords.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {jd.matchedKeywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-md border border-[#72A386]/35 bg-[#72A386]/12 px-2 py-0.5 text-[11px] font-mono text-[#A6CEB6]"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#6C7A89]">No exact keyword matches found yet.</p>
                )}
              </div>

              <div className="rounded-xl border border-[#CCA068]/28 bg-[#14110D] p-3.5 space-y-2">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#DDB788]">
                  Missing Keywords ({jd.missingKeywords.length})
                </div>
                {jd.missingKeywords.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {jd.missingKeywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-md border border-[#CCA068]/35 bg-[#CCA068]/10 px-2 py-0.5 text-[11px] font-mono text-[#E3C59B]"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#94C0A6]">Every extracted term already appears in your resume.</p>
                )}
              </div>
            </div>

            {jd.missingSkills.length > 0 && (
              <div className="rounded-xl border border-[#1C2633] bg-[#060A0E] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="text-[#CBD3DC]">
                  <span className="font-semibold text-[#EEF2F6]">Missing technical terms: </span>
                  <span className="font-mono text-[#DDB788]">{jd.missingSkills.slice(0, 8).join(', ')}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onJumpToStep('skills')}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#8CC8C4] hover:text-[#EEF2F6] cursor-pointer"
                >
                  <span>Edit Skills</span>
                  <ArrowRight size={12} />
                </button>
              </div>
            )}

            {jd.guidance.length > 0 && (
              <ul className="space-y-1.5 text-xs text-[#CBD3DC] list-disc pl-4">
                {jd.guidance.map((g, idx) => (
                  <li key={idx}>{g}</li>
                ))}
              </ul>
            )}

            <p className="text-[11px] text-[#6C7A89] italic">{jd.disclaimer}</p>
          </div>
        )}
      </section>

      {/* Prioritized Recommendations & Positive Findings */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <section className="xl:col-span-2 rounded-2xl border border-[#1C2633] bg-[#0B1017] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#CCA068]">
                Action Plan
              </span>
              <h2 className="font-display text-base font-semibold text-[#EEF2F6]">
                Prioritized Recommendations ({report.recommendations.length})
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenCreator}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#8CC8C4] hover:text-[#EEF2F6] cursor-pointer"
            >
              <span>Open Creator</span>
              <ArrowRight size={13} />
            </button>
          </div>

          {report.recommendations.length === 0 ? (
            <div className="rounded-xl border border-[#72A386]/32 bg-[#0A1412] p-4 text-xs text-[#94C0A6] flex items-center gap-2">
              <CheckCircle2 size={16} />
              <span>All core local heuristic recommendations are satisfied. Consider tailoring against a specific job description above.</span>
            </div>
          ) : (
            <div className="space-y-2.5">
              {report.recommendations.map((rec) => {
                const priorityTone =
                  rec.priority === 'high'
                    ? 'border-[#C07A8E]/40 bg-[#C07A8E]/12 text-[#E4B8C4]'
                    : rec.priority === 'medium'
                      ? 'border-[#CCA068]/40 bg-[#CCA068]/12 text-[#DDB788]'
                      : 'border-[#6D98BC]/35 bg-[#6D98BC]/12 text-[#96B9D6]';
                return (
                  <div
                    key={rec.id}
                    className="rounded-xl border border-[#1C2633] bg-[#060A0E] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded border px-1.5 py-0.5 font-mono text-[9.5px] uppercase font-semibold ${priorityTone}`}>
                          {rec.priority}
                        </span>
                        <span className="font-display text-[13px] font-semibold text-[#EEF2F6]">
                          {rec.title}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[#95A2B0]">{rec.detail}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onJumpToStep(rec.linkedStep)}
                      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-[#2D7D7B]/45 bg-[#0C1D24] px-3 text-[11px] font-semibold text-[#8CC8C4] hover:border-[#6FB2AE] hover:text-[#E2F4F2] cursor-pointer"
                    >
                      <span>{rec.actionLabel}</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-[#1C2633] bg-[#0B1017] p-5 space-y-4">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#72A386]">
              Working Well
            </span>
            <h2 className="font-display text-base font-semibold text-[#EEF2F6]">
              Positive Findings ({report.positiveFindings.length})
            </h2>
          </div>

          {report.positiveFindings.length === 0 ? (
            <p className="text-xs text-[#6C7A89]">
              Add contact details, summary, experience, and skills to unlock positive checks.
            </p>
          ) : (
            <ul className="space-y-2 text-xs text-[#CBD3DC]">
              {report.positiveFindings.slice(0, 8).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#72A386] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="pt-3 border-t border-[#1C2633] space-y-2.5">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#9687DC]">
              <Sparkles size={12.5} />
              <span>Deep AI Review</span>
            </div>
            <p className="text-[11.5px] leading-relaxed text-[#95A2B0]">
              Semantic bullet rewriting, skill-gap explanations, and role-tailoring suggestions are architected in <code className="font-mono text-[#CBD3DC]">resumeAI.service.ts</code>.
            </p>
            <AIActionBadge
              label="Deep AI Analysis"
              compact
              featureHint="Connect a server-side AI proxy endpoint and API key in backend/ to enable semantic resume reviews and tailoring."
            />
          </div>
        </section>
      </div>

      {/* Categorized Check Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {categories.map((cat) => {
          const meta = CATEGORY_META[cat];
          const items = report.checks.filter((c) => c.category === cat);
          return (
            <section
              key={cat}
              className="rounded-2xl border border-[#1C2633] bg-[#0B1017] p-5 space-y-3.5"
            >
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#1C2633]">
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#EEF2F6]" style={{ color: meta.accent }}>
                    {meta.label}
                  </h3>
                  <p className="text-[11.5px] text-[#6C7A89] mt-0.5">{meta.subtitle}</p>
                </div>
                <span className="font-mono text-[10.5px] text-[#95A2B0] tabular-nums shrink-0">
                  {items.filter((i) => i.status === 'pass').length}/{items.length} pass
                </span>
              </div>

              <div className="space-y-2.5">
                {items.map((check) => (
                  <div
                    key={check.id}
                    className="rounded-xl border border-[#16202C] bg-[#060A0E] p-3 flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      {statusIcon(check.status)}
                      <div className="space-y-0.5 min-w-0">
                        <div className="text-xs font-semibold text-[#EEF2F6]">
                          {check.title}
                        </div>
                        <div className="text-[11.5px] text-[#CBD3DC] break-words">
                          {check.detail}
                        </div>
                        <div className="text-[10.5px] leading-snug text-[#6C7A89]">
                          {check.reason}
                        </div>
                      </div>
                    </div>

                    {check.linkedStep && check.status !== 'pass' && (
                      <button
                        type="button"
                        onClick={() => onJumpToStep(check.linkedStep!)}
                        className="shrink-0 rounded-md border border-[#1C2633] bg-[#0B1017] px-2.5 py-1 font-mono text-[10px] text-[#8CC8C4] hover:border-[#6FB2AE]/55 hover:text-[#EEF2F6] cursor-pointer"
                      >
                        Fix in {STEP_LABEL_MAP[check.linkedStep]}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
