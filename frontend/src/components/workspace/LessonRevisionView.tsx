import React, { useState } from 'react';
import {
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Clock,
  BookOpen,
} from 'lucide-react';
import type { LessonRevisionData } from '../../data/osRevisions';
import OSVisualDiagram from './OSVisualDiagrams';

interface LessonRevisionViewProps {
  lessonTitle: string;
  data: LessonRevisionData;
  revisionStatus?: 'revised' | 'needs-review';
  onSetRevisionStatus: (status: 'revised' | 'needs-review') => void;
}

export default function LessonRevisionView({
  lessonTitle,
  data,
  revisionStatus,
  onSetRevisionStatus,
}: LessonRevisionViewProps) {
  const [cardIdx, setCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [revealedRecall, setRevealedRecall] = useState<Record<string, boolean>>({});

  const card = data.flashcards[cardIdx];

  return (
    <div className="space-y-6">
      {/* Revision Status Control Header */}
      <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.14)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#20C9B7] font-bold">
            Active Recall &amp; Rapid Revision
          </span>
          <h2 className="font-display font-bold text-base sm:text-lg text-[#F5F7F7]">
            {lessonTitle}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSetRevisionStatus('revised')}
            aria-pressed={revisionStatus === 'revised'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border transition-all cursor-pointer ${
              revisionStatus === 'revised'
                ? 'bg-[#34D399]/16 border-[#34D399] text-[#6EE7B7]'
                : 'bg-[#142021] border-white/[0.1] text-[#A3B1B0] hover:text-[#F5F7F7]'
            }`}
          >
            <CheckCircle2 size={13} />
            <span>{revisionStatus === 'revised' ? 'Marked Revised' : 'Mark as Revised'}</span>
          </button>

          <button
            type="button"
            onClick={() => onSetRevisionStatus('needs-review')}
            aria-pressed={revisionStatus === 'needs-review'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border transition-all cursor-pointer ${
              revisionStatus === 'needs-review'
                ? 'bg-[#F4A261]/16 border-[#F4A261] text-[#FDBA74]'
                : 'bg-[#142021] border-white/[0.1] text-[#A3B1B0] hover:text-[#F5F7F7]'
            }`}
          >
            <Clock size={13} />
            <span>Needs Review</span>
          </button>
        </div>
      </div>

      {/* 1. Quick Revision Summary */}
      <section className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#20C9B7]">
          <RotateCcw size={14} />
          <span>Quick Revision Takeaways</span>
        </div>

        <ul className="space-y-2.5 text-sm text-[#CBD8D7]">
          {data.quickReview.map((pt, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <CheckCircle2 size={14} className="text-[#34D399] shrink-0 mt-1" />
              <span className="leading-relaxed">{pt}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. Key Concepts & Definitions Grid */}
      <section className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#38BDF8]">
          <BookOpen size={14} />
          <span>Key Concepts</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {data.keyConcepts.map((item) => (
            <div
              key={item.term}
              className="p-4 rounded-xl bg-[#080D0E] border border-[rgba(150,190,185,0.12)] space-y-1.5"
            >
              <div className="font-display font-bold text-sm text-[#5EEAD4]">{item.term}</div>
              <p className="text-xs text-[#A3B1B0] leading-relaxed">{item.definition}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Side-by-Side Comparison Panels */}
      {data.comparisons.length > 0 && (
        <section className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-5 sm:p-6 space-y-4">
          {data.comparisons.map((comp) => (
            <div key={comp.aspect} className="space-y-3">
              <div className="text-xs font-mono font-bold uppercase text-[#A3B1B0]">
                Comparison: {comp.aspect}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-[#080D0E] border border-[rgba(32,201,183,0.24)] space-y-1">
                  <div className="text-xs font-mono font-bold text-[#36E0CC]">{comp.leftTitle}</div>
                  <p className="text-xs text-[#CBD8D7] leading-relaxed">{comp.leftDetail}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#080D0E] border border-[rgba(56,189,248,0.24)] space-y-1">
                  <div className="text-xs font-mono font-bold text-[#7DD3FC]">{comp.rightTitle}</div>
                  <p className="text-xs text-[#CBD8D7] leading-relaxed">{comp.rightDetail}</p>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* 4. Interactive Flip Flashcards */}
      {card && (
        <section className="rounded-2xl bg-[#0D1415] border border-[rgba(167,139,250,0.24)] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#C4B5FD]">
              <Sparkles size={14} />
              <span>Interactive Flashcards</span>
            </div>
            <span className="text-xs font-mono text-[#A3B1B0] tabular-nums">
              Card {cardIdx + 1} / {data.flashcards.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsFlipped((prev) => !prev)}
            className="w-full min-h-[170px] rounded-2xl bg-[#080D0E] border border-[rgba(167,139,250,0.3)] hover:border-[#A78BFA] p-6 flex flex-col items-center justify-center text-center gap-3 transition-all cursor-pointer"
          >
            <span className="px-2.5 py-0.5 rounded-full bg-[#A78BFA]/14 text-[10px] font-mono uppercase tracking-wider text-[#C4B5FD] font-bold">
              {isFlipped ? 'Answer Revealed' : 'Prompt · Click to Flip'}
            </span>
            <p className="font-display font-bold text-base sm:text-lg text-[#F5F7F7] max-w-xl leading-snug">
              {isFlipped ? card.back : card.front}
            </p>
          </button>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setIsFlipped(false);
                setCardIdx((prev) => (prev - 1 + data.flashcards.length) % data.flashcards.length);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#142021] border border-white/[0.1] text-xs font-mono text-[#CBD8D7] hover:text-[#F5F7F7] cursor-pointer"
            >
              <ChevronLeft size={14} />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={() => setIsFlipped((prev) => !prev)}
              className="text-xs font-mono text-[#C4B5FD] hover:underline cursor-pointer"
            >
              {isFlipped ? 'Show Question' : 'Reveal Answer'}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsFlipped(false);
                setCardIdx((prev) => (prev + 1) % data.flashcards.length);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#142021] border border-white/[0.1] text-xs font-mono text-[#CBD8D7] hover:text-[#F5F7F7] cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </section>
      )}

      {/* 5. Common Mistakes Warning */}
      <section className="rounded-2xl bg-[#F4A261]/[0.06] border border-[rgba(244,162,97,0.28)] p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#F4A261]">
          <AlertTriangle size={14} />
          <span>Common Mistakes to Avoid</span>
        </div>
        <ul className="space-y-2 text-xs sm:text-sm text-[#E5EEED] list-disc pl-5 marker:text-[#F4A261]">
          {data.commonMistakes.map((mistake, idx) => (
            <li key={idx} className="leading-relaxed pl-1">
              {mistake}
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Key Visual Diagram Reference (when relevant to lesson) */}
      {data.diagramId && <OSVisualDiagram diagramId={data.diagramId} />}

      {/* 7. Quick Recall Memory Checks */}
      <section className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-5 sm:p-6 space-y-4">
        <div className="text-xs font-mono font-bold uppercase text-[#34D399]">
          Quick Recall Check
        </div>

        <div className="space-y-3">
          {data.quickRecall.map((item) => {
            const shown = !!revealedRecall[item.id];
            return (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-[#080D0E] border border-[rgba(150,190,185,0.12)] space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs sm:text-sm font-semibold text-[#F5F7F7]">{item.question}</p>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedRecall((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#142021] border border-white/[0.1] text-[11px] font-mono text-[#36E0CC] shrink-0 cursor-pointer"
                  >
                    {shown ? <EyeOff size={12} /> : <Eye size={12} />}
                    <span>{shown ? 'Hide' : 'Reveal'}</span>
                  </button>
                </div>

                {shown && (
                  <p className="pt-2 border-t border-white/[0.08] text-xs text-[#6EE7B7] leading-relaxed">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
