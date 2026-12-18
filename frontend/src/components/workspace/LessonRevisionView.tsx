import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  RotateCw,
  Search,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import {
  ALL_OS_GLOSSARY_TERMS,
  getRevisionForLesson,
} from '../../content/operating-systems/revisions';
import type { OSLessonMeta, OSUnitMeta } from '../../content/operating-systems/types';
import type { FlashcardReviewState } from '../../services/learningProgress';
import { OSUnitDiagram } from './OSUnitDiagrams';

interface LessonRevisionViewProps {
  lesson: OSLessonMeta;
  unit: OSUnitMeta;
  isRevised: boolean;
  flashcardReviews: Record<string, FlashcardReviewState>;
  onMarkRevised: (lessonId: string) => void;
  onRecordFlashcardReview: (cardId: string, status: 'known' | 'needs-revision') => void;
}

export default function LessonRevisionView({
  lesson,
  unit,
  isRevised,
  flashcardReviews,
  onMarkRevised,
  onRecordFlashcardReview,
}: LessonRevisionViewProps) {
  const bundle = useMemo(() => getRevisionForLesson(lesson.id), [lesson.id]);

  const [deckOrder, setDeckOrder] = useState<number[]>(() =>
    bundle.flashcards.map((_, i) => i)
  );
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const [glossaryScope, setGlossaryScope] = useState<'lesson' | 'unit' | 'course'>('unit');
  const [glossarySearch, setGlossarySearch] = useState('');
  const [revealedRecallIds, setRevealedRecallIds] = useState<Record<string, boolean>>({});

  const activeFlashcard =
    bundle.flashcards[deckOrder[cardIndex] ?? 0] ?? bundle.flashcards[0];

  const handleShuffle = () => {
    const indices = bundle.flashcards.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    setDeckOrder(indices);
    setCardIndex(0);
    setFlipped(false);
  };

  const knownCardsCount = bundle.flashcards.filter(
    (c) => flashcardReviews[c.id]?.status === 'known'
  ).length;
  const needsReviewCount = bundle.flashcards.filter(
    (c) => flashcardReviews[c.id]?.status === 'needs-revision'
  ).length;

  const glossaryPool = useMemo(() => {
    const source =
      glossaryScope === 'lesson'
        ? bundle.glossaryTerms
        : glossaryScope === 'unit'
          ? ALL_OS_GLOSSARY_TERMS.filter((g) => g.unitId === unit.id)
          : ALL_OS_GLOSSARY_TERMS;
    const q = glossarySearch.trim().toLowerCase();
    if (!q) return source;
    return source.filter(
      (item) =>
        item.term.toLowerCase().includes(q) || item.definition.toLowerCase().includes(q)
    );
  }, [glossaryScope, glossarySearch, bundle.glossaryTerms, unit.id]);

  return (
    <div className="space-y-6">
      {/* Top Status & Revision Progress */}
      <div className="rounded-2xl border border-[#243840] bg-[#111F25] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#269B8D]/35 bg-[#269B8D]/12 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#63C8B9]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Active Recall &amp; Spaced Repetition</span>
            </div>
            <h2 className="mt-2 font-display text-xl font-semibold text-[#E8EFF1]">
              Revision Lab — {lesson.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#82939A]">
              Flashcards Known: {knownCardsCount}/{bundle.flashcards.length} · Needs Review: {needsReviewCount}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onMarkRevised(lesson.id)}
            className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-semibold transition cursor-pointer ${
              isRevised
                ? 'border border-[#35B4A5]/45 bg-[#269B8D]/16 text-[#63C8B9]'
                : 'bg-[#269B8D] text-[#080F13] hover:bg-[#35B4A5]'
            }`}
          >
            <BookOpenCheck className="h-4 w-4" />
            <span>{isRevised ? 'Lesson Revised' : 'Mark Lesson as Revised'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Flashcards */}
      {activeFlashcard && (
        <section className="rounded-2xl border border-[#243840] bg-[#111F25] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <h3 className="font-display text-base font-semibold text-[#E8EFF1]">
              Flashcards ({cardIndex + 1} / {bundle.flashcards.length})
            </h3>
            <div className="flex items-center gap-2">
              {flashcardReviews[activeFlashcard.id]?.status && (
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    flashcardReviews[activeFlashcard.id].status === 'known'
                      ? 'border-[#35B4A5]/40 bg-[#269B8D]/14 text-[#63C8B9]'
                      : 'border-[#D1965C]/40 bg-[#D1965C]/12 text-[#D1965C]'
                  }`}
                >
                  {flashcardReviews[activeFlashcard.id].status === 'known'
                    ? 'Known'
                    : 'Needs Revision'}
                </span>
              )}
              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex items-center gap-1 rounded-lg border border-[#243840] bg-[#15262D] px-2.5 py-1.5 text-xs text-[#B3C0C5] hover:text-[#E8EFF1] cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" /> Shuffle
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="flex min-h-[168px] w-full flex-col items-center justify-center rounded-2xl border border-[#30464D] bg-gradient-to-br from-[#15262D] to-[#0D181D] p-6 text-center transition hover:border-[#269B8D]/55 cursor-pointer"
          >
            <span className="mb-2 rounded-md border border-[#243840] bg-[#0B1519] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#82939A]">
              {flipped ? 'Answer Back — Click to Flip' : 'Prompt Front — Click to Reveal'}
            </span>
            <p className="font-display text-base font-semibold leading-relaxed text-[#E8EFF1] sm:text-lg">
              {flipped ? activeFlashcard.back : activeFlashcard.front}
            </p>
            <RotateCw className="mt-4 h-4 w-4 text-[#35B4A5]" />
          </button>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setCardIndex((i) => Math.max(0, i - 1));
                  setFlipped(false);
                }}
                disabled={cardIndex === 0}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#243840] bg-[#15262D] px-3 text-xs text-[#B3C0C5] hover:text-[#E8EFF1] disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Prev
              </button>
              <button
                type="button"
                onClick={() => {
                  setCardIndex((i) => Math.min(bundle.flashcards.length - 1, i + 1));
                  setFlipped(false);
                }}
                disabled={cardIndex >= bundle.flashcards.length - 1}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#243840] bg-[#15262D] px-3 text-xs text-[#B3C0C5] hover:text-[#E8EFF1] disabled:opacity-40 cursor-pointer"
              >
                Next <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onRecordFlashcardReview(activeFlashcard.id, 'needs-revision');
                  if (cardIndex < bundle.flashcards.length - 1) {
                    setCardIndex((i) => i + 1);
                    setFlipped(false);
                  }
                }}
                className="h-9 rounded-lg border border-[#D1965C]/40 bg-[#D1965C]/12 px-3 text-xs font-semibold text-[#D1965C] hover:bg-[#D1965C]/20 cursor-pointer"
              >
                Needs Revision
              </button>
              <button
                type="button"
                onClick={() => {
                  onRecordFlashcardReview(activeFlashcard.id, 'known');
                  if (cardIndex < bundle.flashcards.length - 1) {
                    setCardIndex((i) => i + 1);
                    setFlipped(false);
                  }
                }}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#35B4A5]/45 bg-[#269B8D]/16 px-3 text-xs font-semibold text-[#63C8B9] hover:bg-[#269B8D]/24 cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> Mark Known
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Quick Summary & Formulas */}
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-2xl border border-[#243840] bg-[#111F25] p-5">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#63C8B9]">
            Quick Revision Summary
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#D2DCDF] marker:text-[#35B4A5]">
            {bundle.quickSummary.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-[#D1965C]/28 bg-[#111F25] p-5">
          <h3 className="flex items-center gap-1.5 font-display text-sm font-semibold uppercase tracking-wider text-[#D1965C]">
            <AlertTriangle className="h-4 w-4" />
            <span>Formulas &amp; Common Pitfalls</span>
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#D2DCDF]">
            {bundle.formulasAndMistakes.map((item, i) => (
              <li key={i} className="rounded-lg border border-[#243840] bg-[#15262D] px-3 py-2 text-xs">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Compare & Contrast Cards */}
      {bundle.comparisons.length > 0 && (
        <section className="space-y-4">
          {bundle.comparisons.map((cmp) => (
            <div
              key={cmp.title}
              className="overflow-hidden rounded-2xl border border-[#243840] bg-[#111F25] p-5"
            >
              <h3 className="font-display text-base font-semibold text-[#E8EFF1]">{cmp.title}</h3>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[420px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#243840] text-[#82939A]">
                      <th className="py-2 pr-3">Aspect</th>
                      <th className="py-2 pr-3 text-[#63C8B9]">{cmp.leftHeading}</th>
                      <th className="py-2 text-[#4FA7BD]">{cmp.rightHeading}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#243840]/70 text-[#B3C0C5]">
                    {cmp.rows.map((r) => (
                      <tr key={r.aspect}>
                        <td className="py-2 pr-3 font-semibold text-[#E8EFF1]">{r.aspect}</td>
                        <td className="py-2 pr-3">{r.left}</td>
                        <td className="py-2">{r.right}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Diagram Anchor */}
      {bundle.diagramId && <OSUnitDiagram diagramId={bundle.diagramId} />}

      {/* Active Recall Self-Check */}
      {bundle.activeRecall.length > 0 && (
        <section className="rounded-2xl border border-[#243840] bg-[#111F25] p-5">
          <h3 className="font-display text-base font-semibold text-[#E8EFF1]">
            Active Recall Prompts
          </h3>
          <div className="mt-3 space-y-2.5">
            {bundle.activeRecall.map((item) => {
              const revealed = Boolean(revealedRecallIds[item.id]);
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#243840] bg-[#15262D] p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium text-[#E8EFF1]">{item.question}</p>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedRecallIds((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }))
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-[#269B8D]/40 bg-[#269B8D]/12 px-2.5 py-1 text-xs font-semibold text-[#63C8B9] cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>{revealed ? 'Hide Answer' : 'Reveal Answer'}</span>
                    </button>
                  </div>
                  {revealed && (
                    <p className="mt-2.5 border-t border-[#243840] pt-2.5 text-xs leading-relaxed text-[#63C8B9]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Searchable Terms Glossary */}
      <section className="rounded-2xl border border-[#243840] bg-[#111F25] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#243840] pb-3">
          <h3 className="font-display text-base font-semibold text-[#E8EFF1]">
            Key Terms &amp; Glossary
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['lesson', 'This Lesson'],
                ['unit', unit.unitNumber],
                ['course', 'All OS'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setGlossaryScope(id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                  glossaryScope === id
                    ? 'bg-[#269B8D] text-[#080F13]'
                    : 'border border-[#243840] bg-[#15262D] text-[#B3C0C5] hover:text-[#E8EFF1]'
                }`}
              >
                {label}
              </button>
            ))}
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-[#82939A]" />
              <input
                type="text"
                value={glossarySearch}
                onChange={(e) => setGlossarySearch(e.target.value)}
                placeholder="Filter terms..."
                className="rounded-xl border border-[#243840] bg-[#0D181D] py-1 pl-8 pr-3 text-xs text-[#E8EFF1] placeholder:text-[#627178] focus:border-[#269B8D] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {glossaryPool.map((g, idx) => (
            <div
              key={`${g.term}-${idx}`}
              className="rounded-xl border border-[#243840] bg-[#15262D] p-3"
            >
              <div className="text-xs font-semibold text-[#63C8B9]">{g.term}</div>
              <p className="mt-1 text-xs leading-relaxed text-[#B3C0C5]">{g.definition}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
