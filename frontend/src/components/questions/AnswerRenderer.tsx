import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  Lightbulb,
  Play,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import type { CanonicalPYQ, PYQAnswerSection } from '../../content/operating-systems/types';
import { OSUnitDiagram } from '../workspace/OSUnitDiagrams';
import { SimulatorHost } from '../workspace/simulators/SimulatorHost';
import PremiumCodeBlock from '../workspace/PremiumCodeBlock';

interface AnswerRendererProps {
  pyq: CanonicalPYQ;
}

const SectionBlock: React.FC<{ section: PYQAnswerSection }> = ({ section }) => (
  <div className="rounded-xl border border-[#243840] bg-[#111F25] p-4">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#243840] pb-2">
      <h4 className="font-display text-xs font-semibold tracking-wide text-[#63C8B9]">
        {section.heading}
      </h4>
      {section.badge && (
        <span className="rounded-md border border-[#269B8D]/30 bg-[#269B8D]/12 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#63C8B9]">
          {section.badge}
        </span>
      )}
    </div>

    {section.paragraphs && section.paragraphs.length > 0 && (
      <div className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#D2DCDF]">
        {section.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
    )}

    {section.numberedPoints && section.numberedPoints.length > 0 && (
      <ol className="mt-2.5 list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-[#E8EFF1] marker:font-mono marker:font-semibold marker:text-[#35B4A5]">
        {section.numberedPoints.map((pt, idx) => (
          <li key={idx}>{pt}</li>
        ))}
      </ol>
    )}

    {section.bullets && section.bullets.length > 0 && (
      <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[#B3C0C5] marker:text-[#4FA7BD]">
        {section.bullets.map((b, idx) => (
          <li key={idx}>{b}</li>
        ))}
      </ul>
    )}
  </div>
);

export const AnswerRenderer: React.FC<AnswerRendererProps> = ({ pyq }) => {
  const { answer } = pyq;
  const [showSimulator, setShowSimulator] = useState(false);

  return (
    <div className="space-y-4 border-t border-[#243840] bg-[#0D181D] p-5 text-sm leading-relaxed text-[#D2DCDF]">
      {/* Neutral Verification Notice for incomplete / ambiguous paper transcriptions */}
      {(pyq.requiresVerification || pyq.missingSourceData) && pyq.verificationNote && (
        <div className="rounded-xl border border-[#D1965C]/40 bg-[#D1965C]/10 p-3.5 text-xs text-[#E8EFF1]">
          <div className="flex items-center gap-1.5 font-mono font-semibold uppercase tracking-wider text-[#D1965C]">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            <span>
              {pyq.missingSourceData
                ? 'Source Paper Numerical Data Verification Notice'
                : 'Source Verification & Assumption Notice'}
            </span>
          </div>
          <p className="mt-1 leading-relaxed text-[#D2DCDF]">{pyq.verificationNote}</p>
        </div>
      )}

      {/* Group A Direct Answer */}
      {answer.directAnswer && (
        <div className="rounded-xl border border-[#35B4A5]/35 bg-[#269B8D]/12 p-3.5">
          <div className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#63C8B9]">
            Direct Examination Answer
          </div>
          <div className="mt-1 font-display text-sm font-semibold text-[#E8EFF1]">
            {answer.directAnswer}
          </div>
        </div>
      )}

      {/* 1. Core Definition / Introduction */}
      <div className="rounded-xl border border-[#30464D] bg-[#15262D] p-3.5">
        <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#4FA7BD]">
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          <span>1. Definition &amp; Introduction</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#E8EFF1] sm:text-[13px]">
          {answer.definition}
        </p>
      </div>

      {/* Easy-to-Remember Hook / Mnemonic */}
      {answer.memoryTrick && (
        <div className="rounded-xl border border-[#D1965C]/30 bg-[#D1965C]/10 p-3.5 text-xs">
          <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#D1965C]">
            <Lightbulb className="h-3.5 w-3.5 shrink-0" />
            <span>Easy Memory Hook / Quick Revision Trick</span>
          </div>
          <p className="mt-1 font-medium text-[#E8EFF1]">{answer.memoryTrick}</p>
        </div>
      )}

      {/* Structured Exam Sections (Headings, Subheadings, Numbered Points & Examples) */}
      {answer.sections && answer.sections.length > 0 ? (
        <div className="space-y-3">
          {answer.sections.map((section, idx) => (
            <SectionBlock key={idx} section={section} />
          ))}
        </div>
      ) : (
        answer.explanation.length > 0 && (
          <div>
            <div className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#4FA7BD]">
              Detailed Explanation
            </div>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-xs leading-relaxed marker:text-[#35B4A5] sm:text-[13px]">
              {answer.explanation.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </div>
        )
      )}

      {/* Step-by-Step Working Mechanism (when provided separately) */}
      {answer.steps && answer.steps.length > 0 && (
        <div className="rounded-xl border border-[#315F83]/45 bg-[#101E24] p-4">
          <div className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#8EC5E8]">
            Step-by-Step Working Mechanism
          </div>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-[#E8EFF1] marker:font-mono marker:font-semibold marker:text-[#4FA7BD]">
            {answer.steps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      {/* Multi-Part Subparts */}
      {answer.subparts && answer.subparts.length > 0 && (
        <div className="space-y-3">
          {answer.subparts.map((sub, idx) => (
            <div
              key={idx}
              className="space-y-2.5 rounded-xl border border-[#243840] bg-[#111F25] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#243840] pb-2">
                <span className="font-display text-xs font-semibold text-[#63C8B9]">
                  {sub.label}
                </span>
                {sub.marks !== undefined && (
                  <span className="rounded border border-[#269B8D]/30 bg-[#269B8D]/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#63C8B9]">
                    {sub.marks} Marks
                  </span>
                )}
              </div>

              {sub.definition && (
                <p className="rounded-lg border border-[#30464D] bg-[#15262D] px-3 py-2 text-xs text-[#E8EFF1]">
                  <strong className="text-[#8EC5E8]">Definition: </strong>
                  {sub.definition}
                </p>
              )}

              {sub.sections && sub.sections.length > 0 ? (
                <div className="space-y-2.5">
                  {sub.sections.map((sec, sIdx) => (
                    <SectionBlock key={sIdx} section={sec} />
                  ))}
                </div>
              ) : (
                <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[#D2DCDF] marker:text-[#35B4A5]">
                  {sub.content.map((line, lIdx) => (
                    <li key={lIdx}>{line}</li>
                  ))}
                </ul>
              )}

              {sub.table && (
                <div className="overflow-x-auto rounded-lg border border-[#243840] bg-[#0B1519] p-2.5">
                  <table className="w-full min-w-[420px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#243840] text-[#63C8B9]">
                        {sub.table.headers.map((h) => (
                          <th key={h} className="px-3 py-2 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#243840]/60 text-[#D2DCDF]">
                      {sub.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-3 py-2">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sub.codeBlock && (
                <PremiumCodeBlock lang={sub.codeBlock.lang} code={sub.codeBlock.code} />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Formulas */}
      {answer.formulas && answer.formulas.length > 0 && (
        <div className="rounded-xl border border-[#315F83]/45 bg-[#0B1519] p-3.5 font-mono text-xs text-[#8EC5E8]">
          <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#4FA7BD]">
            Key Formulas &amp; Conditions
          </div>
          <div className="space-y-1">
            {answer.formulas.map((f, i) => (
              <div key={i}>{f}</div>
            ))}
          </div>
        </div>
      )}

      {/* Structured Comparison Table */}
      {answer.table && (
        <div className="overflow-x-auto rounded-xl border border-[#243840] bg-[#0B1519] p-3">
          <table className="w-full min-w-[440px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#243840] text-[#63C8B9]">
                {answer.table.headers.map((h) => (
                  <th key={h} className="px-3 py-2 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#243840]/60 text-[#D2DCDF]">
              {answer.table.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Code Answer */}
      {answer.codeBlock && (
        <PremiumCodeBlock lang={answer.codeBlock.lang} code={answer.codeBlock.code} />
      )}

      {/* Complete 7-Point Numerical Working */}
      {answer.numericalWorking && (
        <div className="space-y-3 rounded-xl border border-[#269B8D]/35 bg-[#101E24] p-4">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#63C8B9]">
            <Calculator className="h-3.5 w-3.5" />
            <span>Step-by-Step Numerical Solution</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-[#243840] bg-[#0B1519] p-3">
              <div className="font-semibold text-[#B3C0C5]">Given Data:</div>
              <ul className="mt-1 list-disc space-y-1 pl-4 font-mono text-[11px] text-[#E8EFF1]">
                {answer.numericalWorking.givenData.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-[#243840] bg-[#0B1519] p-3">
              <div className="font-semibold text-[#B3C0C5]">Required &amp; Algorithm:</div>
              <p className="mt-1 text-[#E8EFF1]">{answer.numericalWorking.required}</p>
              <p className="mt-1 font-mono text-[11px] text-[#8EC5E8]">
                {answer.numericalWorking.formulaOrAlgorithm}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[#243840] bg-[#0B1519] p-3 font-mono text-xs text-[#D2DCDF]">
            <div className="mb-1.5 font-sans text-[11px] font-semibold text-[#B3C0C5]">
              Calculation Trace:
            </div>
            <div className="space-y-1.5">
              {answer.numericalWorking.calculations.map((step, idx) => (
                <div key={idx}>{step}</div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5 rounded-lg border border-[#35B4A5]/35 bg-[#269B8D]/12 p-3 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-[#63C8B9]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Final Answer: {answer.numericalWorking.finalAnswer}</span>
            </div>
            <div className="text-[11px] text-[#B3C0C5]">
              <strong>Verification Check: </strong>
              {answer.numericalWorking.verification}
            </div>
          </div>
        </div>
      )}

      {/* Diagram Anchor */}
      {pyq.diagramId && <OSUnitDiagram diagramId={pyq.diagramId} />}

      {/* Interactive Simulator Launcher */}
      {pyq.simulatorPreset && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setShowSimulator((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#269B8D]/45 bg-[#15262D] px-3.5 py-2 text-xs font-semibold text-[#63C8B9] transition hover:bg-[#1A2D34]"
          >
            <Play className="h-3.5 w-3.5" />
            <span>
              {showSimulator ? 'Hide Interactive Simulator' : pyq.simulatorPreset.label}
            </span>
          </button>
          {showSimulator && <SimulatorHost simulatorId={pyq.simulatorPreset.simulatorId} />}
        </div>
      )}

      {/* Advantages / Disadvantages */}
      {((answer.advantages && answer.advantages.length > 0) ||
        (answer.disadvantages && answer.disadvantages.length > 0)) && (
          <div className="grid gap-3 sm:grid-cols-2">
            {answer.advantages && answer.advantages.length > 0 && (
              <div className="rounded-xl border border-[#35B4A5]/28 bg-[#101E24] p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#63C8B9]">
                  <ThumbsUp className="h-3.5 w-3.5 shrink-0" />
                  <span>Advantages</span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[#D2DCDF] marker:text-[#35B4A5]">
                  {answer.advantages.map((adv, i) => (
                    <li key={i}>{adv}</li>
                  ))}
                </ul>
              </div>
            )}

            {answer.disadvantages && answer.disadvantages.length > 0 && (
              <div className="rounded-xl border border-[#D1965C]/28 bg-[#151D21] p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#D1965C]">
                  <ThumbsDown className="h-3.5 w-3.5 shrink-0" />
                  <span>Disadvantages / Limitations</span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[#D2DCDF] marker:text-[#D1965C]">
                  {answer.disadvantages.map((dis, i) => (
                    <li key={i}>{dis}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

      {/* Applications */}
      {answer.applications && answer.applications.length > 0 && (
        <div className="rounded-xl border border-[#315F83]/35 bg-[#101E24] p-3.5 text-xs">
          <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#4FA7BD]">
            Practical OS Applications
          </div>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[#D2DCDF] marker:text-[#4FA7BD]">
            {answer.applications.map((app, i) => (
              <li key={i}>{app}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Key Points & Common Mistakes */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[#243840] bg-[#111F25] p-3.5">
          <div className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#63C8B9]">
            Examination Key Points
          </div>
          <ul className="mt-1.5 space-y-1 text-xs text-[#B3C0C5]">
            {answer.keyPoints.map((kp, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#35B4A5]" />
                <span>{kp}</span>
              </li>
            ))}
          </ul>
        </div>

        {answer.commonMistakes && answer.commonMistakes.length > 0 && (
          <div className="rounded-xl border border-[#C97B8A]/30 bg-[#C97B8A]/10 p-3.5">
            <div className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#DF9AA7]">
              Common Mistakes to Avoid
            </div>
            <ul className="mt-1.5 space-y-1 text-xs text-[#F2CFD6]">
              {answer.commonMistakes.map((cm, i) => (
                <li key={i}>{cm}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Mark-Aligned Exam Writing Tip */}
      {answer.examTip && (
        <div className="rounded-xl border border-[#269B8D]/30 bg-[#269B8D]/10 p-3 text-xs text-[#D2DCDF]">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#63C8B9]">
            <Award className="h-3.5 w-3.5 shrink-0" />
            <span>How to Score Full Marks</span>
          </div>
          <p className="mt-1">{answer.examTip}</p>
        </div>
      )}

      <div className="border-t border-[#243840] pt-3 text-xs italic text-[#B3C0C5]">
        <strong className="not-italic text-[#63C8B9]">Conclusion: </strong>
        {answer.conclusion}
      </div>
    </div>
  );
};
