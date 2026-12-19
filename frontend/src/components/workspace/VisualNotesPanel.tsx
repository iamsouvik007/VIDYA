import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  FolderOpen,
  GitBranch,
  HardDrive,
  Layers,
  Lightbulb,
  Link2,
  Lock,
  Maximize2,
  MemoryStick,
  Minimize2,
  RefreshCw,
  RotateCcw,
  Settings,
  Shield,
  Sparkles,
  Table2,
  Terminal,
  Users,
  X,
  Zap,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import '../../styles/visual-notes.css';
import { HandDiagram } from '../../assets/operating-systems/visual-notes/handDiagrams';
import type {
  NoteDoodleKind,
  NoteTone,
  VisualNoteSheet,
} from '../../assets/operating-systems/visual-notes/types';

interface VisualNotesPanelProps {
  lessonTitle: string;
  sheets: VisualNoteSheet[];
}

const TONE_STYLES: Record<
  NoteTone,
  { bg: string; border: string; ink: string; badgeBg: string; dot: string }
> = {
  green: {
    bg: '#ECFDF3',
    border: '#16A34A',
    ink: '#14532D',
    badgeBg: '#DCFCE7',
    dot: '#15803D',
  },
  orange: {
    bg: '#FFF7ED',
    border: '#EA580C',
    ink: '#7C2D12',
    badgeBg: '#FFEDD5',
    dot: '#C2410C',
  },
  purple: {
    bg: '#F5F3FF',
    border: '#7C3AED',
    ink: '#4C1D95',
    badgeBg: '#EDE9FE',
    dot: '#6D28D9',
  },
  blue: {
    bg: '#EFF6FF',
    border: '#2563EB',
    ink: '#1E3A8A',
    badgeBg: '#DBEAFE',
    dot: '#1D4ED8',
  },
  charcoal: {
    bg: '#F8FAFC',
    border: '#475569',
    ink: '#1E293B',
    badgeBg: '#E2E8F0',
    dot: '#334155',
  },
};

const DoodleIcon: React.FC<{ kind?: NoteDoodleKind; color: string }> = ({
  kind = 'bulb',
  color,
}) => {
  const cls = 'h-4 w-4 shrink-0';
  const style = { color };
  switch (kind) {
    case 'cpu':
      return <Cpu className={cls} style={style} />;
    case 'memory':
      return <MemoryStick className={cls} style={style} />;
    case 'disk':
      return <HardDrive className={cls} style={style} />;
    case 'gear':
      return <Settings className={cls} style={style} />;
    case 'shield':
      return <Shield className={cls} style={style} />;
    case 'lock':
      return <Lock className={cls} style={style} />;
    case 'bolt':
      return <Zap className={cls} style={style} />;
    case 'clock':
      return <Clock className={cls} style={style} />;
    case 'users':
      return <Users className={cls} style={style} />;
    case 'layers':
      return <Layers className={cls} style={style} />;
    case 'branch':
      return <GitBranch className={cls} style={style} />;
    case 'alert':
      return <AlertTriangle className={cls} style={style} />;
    case 'folder':
      return <FolderOpen className={cls} style={style} />;
    case 'chart':
      return <BarChart3 className={cls} style={style} />;
    case 'swap':
      return <RefreshCw className={cls} style={style} />;
    case 'terminal':
      return <Terminal className={cls} style={style} />;
    case 'check':
      return <CheckCircle2 className={cls} style={style} />;
    case 'link':
      return <Link2 className={cls} style={style} />;
    case 'table':
      return <Table2 className={cls} style={style} />;
    case 'bulb':
    default:
      return <Lightbulb className={cls} style={style} />;
  }
};

const NotebookSheetCard: React.FC<{
  sheet: VisualNoteSheet;
  sheetIndex: number;
  totalSheets: number;
}> = ({ sheet, sheetIndex, totalSheets }) => {
  const heroTone = TONE_STYLES[sheet.tone];
  const markerClass = `vidya-marker-${sheet.marker ?? 'yellow'}`;

  return (
    <article
      className="vidya-vnote-sheet relative w-full overflow-hidden pl-9 pr-5 py-6 sm:pl-14 sm:pr-8 sm:py-8"
      aria-label={`Visual revision note: ${sheet.title}`}
    >
      {/* Left spiral holes */}
      <div
        className="pointer-events-none absolute left-2 top-8 bottom-8 hidden sm:flex flex-col justify-between"
        aria-hidden="true"
      >
        {Array.from({ length: 7 }).map((_, i) => (
          <span key={i} className="vidya-spiral-hole" />
        ))}
      </div>

      {/* Sheet Header */}
      <header className="relative z-10 flex flex-wrap items-start justify-between gap-3 border-b-2 border-dashed border-slate-300 pb-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="vidya-sketch-chip vidya-vnote-mono inline-flex items-center px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider border"
              style={{
                backgroundColor: heroTone.badgeBg,
                borderColor: heroTone.border,
                color: heroTone.ink,
              }}
            >
              {sheet.unitNumber} · L{sheet.lessonNumber}
            </span>
            <span className="vidya-vnote-callout text-base sm:text-lg font-bold text-slate-600">
              {sheet.conceptTag}
            </span>
          </div>
          <h3 className="vidya-vnote-heading text-2xl sm:text-[30px] font-bold leading-tight text-slate-900">
            <span className={markerClass}>{sheet.title}</span>
          </h3>
        </div>
        <span className="vidya-sketch-chip vidya-vnote-mono shrink-0 border border-slate-300 bg-white px-2.5 py-1 text-[10.5px] font-semibold text-slate-600">
          Sheet {sheetIndex + 1} / {totalSheets}
        </span>
      </header>

      <div className="relative z-10 mt-5 space-y-5">
        {/* Core Idea */}
        <div
          className="vidya-sketch-panel border-2 px-4 py-3"
          style={{
            backgroundColor: heroTone.bg,
            borderColor: heroTone.border,
          }}
        >
          <div className="flex items-start gap-2.5">
            <span
              className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
              style={{ backgroundColor: heroTone.border }}
              aria-hidden="true"
            >
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <p className="vidya-vnote-body text-[15.5px] sm:text-[17px] leading-snug text-slate-800">
              <strong
                className="vidya-vnote-heading mr-1.5 font-bold"
                style={{ color: heroTone.ink }}
              >
                Core Idea:
              </strong>
              {sheet.coreIdea}
            </p>
          </div>
        </div>

        {/* Formula sticky note */}
        {sheet.formula && (
          <div className="vidya-sketch-panel border-2 border-amber-500 bg-amber-50 px-4 py-3 text-center">
            <div className="vidya-vnote-heading text-xs font-bold uppercase tracking-wider text-amber-800">
              {sheet.formula.label}
            </div>
            <div className="vidya-vnote-mono mt-1 text-sm sm:text-base font-bold text-slate-900">
              {sheet.formula.expression}
            </div>
            {sheet.formula.note && (
              <p className="vidya-vnote-body mt-1 text-[13.5px] text-amber-900">
                {sheet.formula.note}
              </p>
            )}
          </div>
        )}

        {/* Hand-drawn Programmatic Diagram */}
        {sheet.diagramId && (
          <div className="vidya-sketch-panel overflow-x-auto border-2 border-slate-300 bg-white/95 p-3 sm:p-4">
            <HandDiagram id={sheet.diagramId} />
          </div>
        )}

        {/* Horizontal Hand-Drawn Flow */}
        {sheet.flow && (
          <div className="space-y-2">
            <h4 className="vidya-vnote-heading text-base font-bold text-slate-800">
              {sheet.flow.title}
            </h4>
            <div className="flex flex-wrap items-center gap-2">
              {sheet.flow.steps.map((st, idx) => {
                const stTone = TONE_STYLES[st.tone];
                return (
                  <React.Fragment key={idx}>
                    <div
                      className="vidya-sketch-panel flex-1 min-w-[115px] border-2 px-3 py-2 text-center"
                      style={{
                        backgroundColor: stTone.bg,
                        borderColor: stTone.border,
                      }}
                    >
                      <div
                        className="vidya-vnote-heading text-[14.5px] font-bold leading-tight"
                        style={{ color: stTone.ink }}
                      >
                        {st.label}
                      </div>
                      {st.detail && (
                        <div className="vidya-vnote-body mt-0.5 text-[12.5px] text-slate-700">
                          {st.detail}
                        </div>
                      )}
                    </div>
                    {idx < sheet.flow!.steps.length - 1 && (
                      <ArrowRight
                        className="hidden sm:block h-4 w-4 shrink-0 text-slate-500"
                        aria-hidden="true"
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}

        {/* Colorful Rounded Information Panels */}
        {sheet.panels && sheet.panels.length > 0 && (
          <div
            className={`grid gap-3.5 ${
              sheet.panels.length === 1
                ? 'grid-cols-1'
                : sheet.panels.length === 3
                ? 'sm:grid-cols-3'
                : 'sm:grid-cols-2'
            }`}
          >
            {sheet.panels.map((panel, pIdx) => {
              const pTone = TONE_STYLES[panel.tone];
              return (
                <section
                  key={pIdx}
                  className="vidya-sketch-panel border-2 p-3.5"
                  style={{
                    backgroundColor: pTone.bg,
                    borderColor: pTone.border,
                  }}
                >
                  <div className="flex items-center gap-2">
                    {panel.number && (
                      <span
                        className="vidya-vnote-heading inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: pTone.border }}
                      >
                        {panel.number}
                      </span>
                    )}
                    <DoodleIcon kind={panel.doodle} color={pTone.ink} />
                    <h4
                      className="vidya-vnote-heading text-[16px] font-bold leading-tight"
                      style={{ color: pTone.ink }}
                    >
                      {panel.title}
                    </h4>
                  </div>
                  <ul className="vidya-vnote-body mt-2 space-y-1 pl-1 text-[14.5px] leading-snug text-slate-800">
                    {panel.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-1.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: pTone.dot }}
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        )}

        {/* Side-by-Side Comparison Table */}
        {sheet.comparison && (
          <div className="vidya-sketch-panel overflow-hidden border-2 border-slate-300 bg-white">
            <div className="border-b border-slate-200 bg-slate-50 px-3.5 py-1.5">
              <span className="vidya-vnote-heading text-sm font-bold text-slate-800">
                {sheet.comparison.title}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[380px] border-collapse text-left text-[13.5px]">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="vidya-vnote-heading px-3 py-1.5 font-bold text-slate-600">
                      Aspect
                    </th>
                    <th
                      className="vidya-vnote-heading px-3 py-1.5 font-bold"
                      style={{ color: TONE_STYLES[sheet.comparison.leftTone].ink }}
                    >
                      {sheet.comparison.leftTitle}
                    </th>
                    <th
                      className="vidya-vnote-heading px-3 py-1.5 font-bold"
                      style={{ color: TONE_STYLES[sheet.comparison.rightTone].ink }}
                    >
                      {sheet.comparison.rightTitle}
                    </th>
                  </tr>
                </thead>
                <tbody className="vidya-vnote-body divide-y divide-slate-200 text-slate-800">
                  {sheet.comparison.rows.map((r) => (
                    <tr key={r.label}>
                      <td className="px-3 py-1.5 font-semibold text-slate-900">
                        {r.label}
                      </td>
                      <td className="px-3 py-1.5">{r.left}</td>
                      <td className="px-3 py-1.5">{r.right}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Worked Example Strip */}
        {sheet.example && (
          <div className="vidya-sketch-panel border-2 border-dashed border-blue-400 bg-blue-50/70 px-4 py-3">
            <div className="vidya-vnote-heading text-sm font-bold text-blue-900">
              Worked Example: {sheet.example.title}
            </div>
            <div className="vidya-vnote-mono mt-1.5 space-y-1 text-[11.5px] sm:text-xs text-slate-800">
              {sheet.example.lines.map((ln, idx) => (
                <div key={idx}>{ln}</div>
              ))}
            </div>
            {sheet.example.result && (
              <div className="vidya-vnote-heading mt-2 inline-block rounded-lg border border-emerald-500 bg-emerald-100 px-2.5 py-0.5 text-sm font-bold text-emerald-900">
                {sheet.example.result}
              </div>
            )}
          </div>
        )}

        {/* Highlighted Bottom Exam Takeaway */}
        <footer className="vidya-sketch-panel flex items-start gap-2.5 border-2 border-yellow-500 bg-yellow-100/90 px-4 py-3">
          <span
            className="vidya-vnote-callout text-xl leading-none font-bold text-amber-800"
            aria-hidden="true"
          >
            ★
          </span>
          <p className="vidya-vnote-body text-[15px] sm:text-[16px] leading-snug text-slate-900">
            <strong className="vidya-vnote-heading mr-1.5 font-bold text-amber-900">
              Exam Takeaway:
            </strong>
            {sheet.takeaway}
          </p>
        </footer>

        {/* Subtle Classroom Color Key */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[11px] font-mono text-slate-500">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-green-600" /> Hardware / Resources
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-orange-600" /> Execution / Ops
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-violet-600" /> Protection / Rules
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-blue-600" /> Architecture / Flow
          </span>
        </div>
      </div>
    </article>
  );
};

export const VisualNotesPanel: React.FC<VisualNotesPanelProps> = ({
  lessonTitle,
  sheets,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);

  const safeIdx = Math.min(activeIdx, Math.max(0, sheets.length - 1));
  const activeSheet = sheets[safeIdx];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'Escape' && fullscreen) setFullscreen(false);
      else if (e.key === 'ArrowRight' && safeIdx < sheets.length - 1) setActiveIdx((i) => i + 1);
      else if (e.key === 'ArrowLeft' && safeIdx > 0) setActiveIdx((i) => i - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen, safeIdx, sheets.length]);

  if (!activeSheet) {
    return (
      <div className="rounded-2xl border border-[#273449] bg-[#111827] p-6 text-center text-sm text-[#94A3B8]">
        No visual revision notes found for {lessonTitle}.
      </div>
    );
  }

  const controls = (inModal = false) => (
    <div className="flex flex-wrap items-center justify-between gap-2.5">
      {/* Sheet navigation pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        {sheets.length > 1 && (
          <button
            type="button"
            onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
            disabled={safeIdx === 0}
            aria-label="Previous visual note sheet"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#273449] bg-[#172033] text-[#CBD5E1] hover:border-[#3B82F6]/50 hover:text-white disabled:opacity-35 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}
        {sheets.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition cursor-pointer ${
              idx === safeIdx
                ? 'border border-[#3B82F6]/60 bg-[#2563EB]/20 text-[#93C5FD]'
                : 'border border-[#273449] bg-[#172033] text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            <span className="font-mono text-[10.5px] font-bold">#{idx + 1}</span>
            <span className="hidden md:inline max-w-[180px] truncate">{s.conceptTag}</span>
          </button>
        ))}
        {sheets.length > 1 && (
          <button
            type="button"
            onClick={() => setActiveIdx((i) => Math.min(sheets.length - 1, i + 1))}
            disabled={safeIdx >= sheets.length - 1}
            aria-label="Next visual note sheet"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#273449] bg-[#172033] text-[#CBD5E1] hover:border-[#3B82F6]/50 hover:text-white disabled:opacity-35 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Zoom & Fullscreen */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
          aria-label="Zoom out"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#273449] bg-[#172033] text-[#CBD5E1] hover:text-white cursor-pointer"
        >
          <ZoomOut className="h-3.5 w-3.5" />
        </button>
        <span className="min-w-[44px] text-center font-mono text-[11px] text-[#CBD5E1]">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.75, +(z + 0.15).toFixed(2)))}
          aria-label="Zoom in"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#273449] bg-[#172033] text-[#CBD5E1] hover:text-white cursor-pointer"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </button>
        {zoom !== 1 && (
          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Reset zoom"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#273449] bg-[#172033] text-[#94A3B8] hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        )}
        <button
          type="button"
          onClick={() => setFullscreen((f) => !f)}
          aria-label={inModal ? 'Close fullscreen' : 'Open fullscreen'}
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#273449] bg-[#172033] px-2.5 text-xs font-medium text-[#CBD5E1] hover:border-[#3B82F6]/50 hover:text-white cursor-pointer"
        >
          {inModal ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">{inModal ? 'Exit' : 'Fullscreen'}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <section
        aria-label="Illustrated Visual Revision Notes"
        className="space-y-4"
      >
        <div className="rounded-2xl border border-[#273449] bg-[#111827] px-4 py-3">
          {controls(false)}
        </div>

        {/* White Handwritten Study-Note Sheet Stage */}
        <div className="overflow-x-auto rounded-2xl bg-[#080D17]/80 p-3 sm:p-5 border border-[#1E293B]">
          <div
            className="mx-auto transition-[width] duration-150"
            style={{
              width: zoom === 1 ? '100%' : `${Math.round(zoom * 100)}%`,
              maxWidth: zoom <= 1 ? '940px' : 'none',
            }}
          >
            <NotebookSheetCard
              sheet={activeSheet}
              sheetIndex={safeIdx}
              totalSheets={sheets.length}
            />
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox rendered via portal above app header & floating bot */}
      {fullscreen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[90] flex flex-col bg-[#050811]/95 backdrop-blur-md p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`Fullscreen visual notes: ${activeSheet.title}`}
          >
            <div className="mx-auto mb-3 flex w-full max-w-[1160px] items-center justify-between gap-3 rounded-xl border border-[#273449] bg-[#0F172A] px-4 py-2.5">
              <div className="flex-1 min-w-0">{controls(true)}</div>
              <button
                type="button"
                onClick={() => setFullscreen(false)}
                aria-label="Close fullscreen visual notes"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#334155] bg-[#172033] text-[#CBD5E1] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-auto">
              <div
                className="mx-auto pb-8 transition-[width] duration-150"
                style={{
                  width: zoom === 1 ? '100%' : `${Math.round(zoom * 100)}%`,
                  maxWidth: zoom <= 1 ? '1060px' : 'none',
                }}
              >
                <NotebookSheetCard
                  sheet={activeSheet}
                  sheetIndex={safeIdx}
                  totalSheets={sheets.length}
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
