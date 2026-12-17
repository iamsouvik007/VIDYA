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
  <div className="rounded-xl border border-white/10 bg-[#101819]/85 p-4">
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
      <h4 className="font-display text-xs font-bold tracking-wide text-[#36E0CC]">
        {section.heading}
      </h4>
      {section.badge && (
        <span className="rounded-md border border-[#20C9B7]/30 bg-[#20C9B7]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5EEAD4]">
          {section.badge}
        </span>
      )}
    </div>

    {section.paragraphs && section.paragraphs.length > 0 && (
      <div className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#D7E2E1]">
        {section.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
    )}

    {section.numberedPoints && section.numberedPoints.length > 0 && (
      <ol className="mt-2.5 list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-[#E2E8F0] marker:font-mono marker:font-bold marker:text-[#20C9B7]">
        {section.numberedPoints.map((pt, idx) => (
          <li key={idx}>{pt}</li>
        ))}
      </ol>
    )}

    {section.bullets && section.bullets.length > 0 && (
      <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[#CBD8D7] marker:text-[#38BDF8]">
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
    <div className="space-y-4 border-t border-white/10 bg-[#091011] p-5 text-sm leading-relaxed text-[#D7E2E1]">
      {/* Neutral Verification Notice for incomplete / ambiguous paper transcriptions */}
      {(pyq.requiresVerification || pyq.missingSourceData) && pyq.verificationNote && (
        <div className="rounded-xl border border-[#F4A261]/45 bg-[#F4A261]/10 p-3.5 text-xs text-[#FDE68A]">
          <div className="flex items-center gap-1.5 font-mono font-bold uppercase tracking-wider text-[#F4A261]">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            <span>
              {pyq.missingSourceData
                ? 'Source Paper Numerical Data Verification Notice'
                : 'Source Verification & Assumption Notice'}
            </span>
          </div>
          <p className="mt-1 leading-relaxed text-[#E2E8F0]">{pyq.verificationNote}</p>
        </div>
      )}

      {/* Group A Direct Answer */}
      {answer.directAnswer && (
        <div className="rounded-xl border border-[#34D399]/35 bg-[#34D399]/10 p-3.5">
          <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#34D399]">
            Direct Examination Answer
          </div>
          <div className="mt-1 font-display text-sm font-bold text-[#F5F7F7]">
            {answer.directAnswer}
          </div>
        </div>
      )}

      {/* 1. Core Definition / Introduction */}
      <div className="rounded-xl border border-[#A78BFA]/30 bg-[#A78BFA]/10 p-3.5">
        <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#C4B5FD]">
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          <span>1. Definition &amp; Introduction</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#F5F7F7] sm:text-[13px]">
          {answer.definition}
        </p>
      </div>

      {/* Easy-to-Remember Hook / Mnemonic */}
      {answer.memoryTrick && (
        <div className="rounded-xl border border-[#F4A261]/35 bg-[#F4A261]/10 p-3.5 text-xs">
          <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#F4A261]">
            <Lightbulb className="h-3.5 w-3.5 shrink-0" />
            <span>Easy Memory Hook / Quick Revision Trick</span>
          </div>
          <p className="mt-1 font-medium text-[#FEF3C7]">{answer.memoryTrick}</p>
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
            <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#38BDF8]">
              Detailed Explanation
            </div>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-xs leading-relaxed marker:text-[#20C9B7] sm:text-[13px]">
              {answer.explanation.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </div>
        )
      )}

      {/* Step-by-Step Working Mechanism (when provided separately) */}
      {answer.steps && answer.steps.length > 0 && (
        <div className="rounded-xl border border-[#38BDF8]/30 bg-[#0D1820]/90 p-4">
          <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#38BDF8]">
            Step-by-Step Working Mechanism
          </div>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-[#E2E8F0] marker:font-mono marker:font-bold marker:text-[#38BDF8]">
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
              className="space-y-2.5 rounded-xl border border-white/10 bg-[#101819] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
                <span className="font-display text-xs font-bold text-[#36E0CC]">
                  {sub.label}
                </span>
                {sub.marks !== undefined && (
                  <span className="rounded bg-[#20C9B7]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#5EEAD4]">
                    {sub.marks} Marks
                  </span>
                )}
              </div>

              {sub.definition && (
                <p className="rounded-lg border border-[#A78BFA]/25 bg-[#A78BFA]/10 px-3 py-2 text-xs text-[#F5F7F7]">
                  <strong className="text-[#C4B5FD]">Definition: </strong>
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
                <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[#D7E2E1] marker:text-[#20C9B7]">
                  {sub.content.map((line, lIdx) => (
                    <li key={lIdx}>{line}</li>
                  ))}
                </ul>
              )}

              {sub.table && (
                <div className="overflow-x-auto rounded-lg border border-white/10 bg-[#0B1213] p-2.5">
                  <table className="w-full min-w-[420px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-[#36E0CC]">
                        {sub.table.headers.map((h) => (
                          <th key={h} className="px-3 py-2 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-[#D7E2E1]">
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
        <div className="rounded-xl border border-[#38BDF8]/30 bg-[#0D1820] p-3.5 font-mono text-xs text-[#7DD3FC]">
          <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#38BDF8]">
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
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#101819] p-3">
          <table className="w-full min-w-[440px] text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-[#36E0CC]">
                {answer.table.headers.map((h) => (
                  <th key={h} className="px-3 py-2 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-[#D7E2E1]">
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
        <div className="space-y-3 rounded-xl border border-[#20C9B7]/35 bg-[#0D1819] p-4">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#36E0CC]">
            <Calculator className="h-3.5 w-3.5" />
            <span>Step-by-Step Numerical Solution</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-white/10 bg-[#080D0E] p-3">
              <div className="font-semibold text-[#A3B1B0]">Given Data:</div>
              <ul className="mt-1 list-disc space-y-1 pl-4 font-mono text-[11px] text-[#E2E8F0]">
                {answer.numericalWorking.givenData.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#080D0E] p-3">
              <div className="font-semibold text-[#A3B1B0]">Required &amp; Algorithm:</div>
              <p className="mt-1 text-[#F5F7F7]">{answer.numericalWorking.required}</p>
              <p className="mt-1 font-mono text-[11px] text-[#7DD3FC]">
                {answer.numericalWorking.formulaOrAlgorithm}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#080D0E] p-3 font-mono text-xs text-[#D7E2E1]">
            <div className="mb-1.5 font-sans text-[11px] font-semibold text-[#A3B1B0]">
              Calculation Trace:
            </div>
            <div className="space-y-1.5">
              {answer.numericalWorking.calculations.map((step, idx) => (
                <div key={idx}>{step}</div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5 rounded-lg border border-[#34D399]/35 bg-[#34D399]/10 p-3 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-[#34D399]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Final Answer: {answer.numericalWorking.finalAnswer}</span>
            </div>
            <div className="text-[11px] text-[#CBD8D7]">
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
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#20C9B7]/45 bg-[#20C9B7]/15 px-3.5 py-2 text-xs font-bold text-[#36E0CC] transition hover:bg-[#20C9B7]/25"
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
            <div className="rounded-xl border border-[#34D399]/25 bg-[#0D1A18] p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#34D399]">
                <ThumbsUp className="h-3.5 w-3.5 shrink-0" />
                <span>Advantages</span>
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[#D7E2E1] marker:text-[#34D399]">
                {answer.advantages.map((adv, i) => (
                  <li key={i}>{adv}</li>
                ))}
              </ul>
            </div>
          )}

          {answer.disadvantages && answer.disadvantages.length > 0 && (
            <div className="rounded-xl border border-[#F4A261]/25 bg-[#19130D] p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#F4A261]">
                <ThumbsDown className="h-3.5 w-3.5 shrink-0" />
                <span>Disadvantages / Limitations</span>
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[#E2E8F0] marker:text-[#F4A261]">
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
        <div className="rounded-xl border border-[#38BDF8]/25 bg-[#0D161A] p-3.5 text-xs">
          <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#38BDF8]">
            Practical OS Applications
          </div>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[#D7E2E1] marker:text-[#38BDF8]">
            {answer.applications.map((app, i) => (
              <li key={i}>{app}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Key Points & Common Mistakes */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-[#101819] p-3.5">
          <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#34D399]">
            Examination Key Points
          </div>
          <ul className="mt-1.5 space-y-1 text-xs text-[#A3B1B0]">
            {answer.keyPoints.map((kp, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34D399]" />
                <span>{kp}</span>
              </li>
            ))}
          </ul>
        </div>

        {answer.commonMistakes && answer.commonMistakes.length > 0 && (
          <div className="rounded-xl border border-[#FB7185]/30 bg-[#FB7185]/10 p-3.5">
            <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#FB7185]">
              Common Mistakes to Avoid
            </div>
            <ul className="mt-1.5 space-y-1 text-xs text-[#FDA4AF]">
              {answer.commonMistakes.map((cm, i) => (
                <li key={i}>{cm}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Mark-Aligned Exam Writing Tip */}
      {answer.examTip && (
        <div className="rounded-xl border border-[#20C9B7]/30 bg-[#20C9B7]/10 p-3 text-xs text-[#CBD8D7]">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#36E0CC]">
            <Award className="h-3.5 w-3.5 shrink-0" />
            <span>How to Score Full Marks</span>
          </div>
          <p className="mt-1">{answer.examTip}</p>
        </div>
      )}

      <div className="border-t border-white/10 pt-3 text-xs italic text-[#A3B1B0]">
        <strong className="not-italic text-[#36E0CC]">Conclusion: </strong>
        {answer.conclusion}
      </div>
    </div>
  );
};
