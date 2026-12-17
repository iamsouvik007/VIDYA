import React, { useState, useMemo } from 'react';
import {
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  Circle,
  Link2,
  Terminal,
  HelpCircle,
} from 'lucide-react';
import type {
  QuestTask,
  QuestMatchingTask,
  QuestDiagramKey,
} from '../../content/operating-systems/knowledgeQuest';

export interface TaskAnswerSubmission {
  summaryLabel: string;
  correctSummaryLabel: string;
}

export interface TaskDraftAnswer {
  selectedIndices: number[];
  orderIndices: number[];
  matchedPairs: Record<string, string>;
}

export function createInitialDraft(task: QuestTask): TaskDraftAnswer {
  return {
    selectedIndices: [],
    orderIndices: task.format === 'ordering' ? task.items.map((_, i) => i) : [],
    matchedPairs: {},
  };
}

export function isDraftComplete(task: QuestTask, draft: TaskDraftAnswer): boolean {
  if (task.format === 'matching') {
    return Object.keys(draft.matchedPairs).length === task.pairs.length;
  }
  if (task.format === 'ordering') {
    return draft.orderIndices.length === task.items.length;
  }
  return draft.selectedIndices.length > 0;
}

export function evaluateTaskDraft(
  task: QuestTask,
  draft: TaskDraftAnswer
): { isCorrect: boolean; submission: TaskAnswerSubmission } {
  if (task.format === 'ordering') {
    const isCorrect =
      draft.orderIndices.length === task.correctOrder.length &&
      draft.orderIndices.every((val, i) => val === task.correctOrder[i]);
    return {
      isCorrect,
      submission: {
        summaryLabel: draft.orderIndices.map((idx, i) => `${i + 1}. ${task.items[idx]}`).join(' -> '),
        correctSummaryLabel: task.correctOrder
          .map((idx, i) => `${i + 1}. ${task.items[idx]}`)
          .join(' -> '),
      },
    };
  }

  if (task.format === 'matching') {
    const isCorrect = task.pairs.every((p) => draft.matchedPairs[p.left] === p.right);
    return {
      isCorrect,
      submission: {
        summaryLabel: task.pairs
          .map((p) => `${p.left} -> ${draft.matchedPairs[p.left] ?? 'Unmatched'}`)
          .join(' | '),
        correctSummaryLabel: task.pairs.map((p) => `${p.left} -> ${p.right}`).join(' | '),
      },
    };
  }

  if (task.format === 'multiple-select') {
    const picked = [...draft.selectedIndices].sort((a, b) => a - b);
    const expected = [...task.correctIndices].sort((a, b) => a - b);
    const isCorrect =
      picked.length === expected.length && picked.every((v, i) => v === expected[i]);
    return {
      isCorrect,
      submission: {
        summaryLabel: picked.map((i) => task.options[i]).join('; '),
        correctSummaryLabel: expected.map((i) => task.options[i]).join('; '),
      },
    };
  }

  const pickedIdx = draft.selectedIndices[0];
  const isCorrect = pickedIdx === task.correctIndex;
  return {
    isCorrect,
    submission: {
      summaryLabel: pickedIdx !== undefined ? task.options[pickedIdx] : 'No selection',
      correctSummaryLabel: task.options[task.correctIndex],
    },
  };
}

function DiagramPromptGraphic({
  diagramKey,
  highlightSlot,
}: {
  diagramKey: QuestDiagramKey;
  highlightSlot?: string;
}) {
  const isHi = (slot: string) => slot === highlightSlot;

  return (
    <div className="my-4 rounded-2xl bg-[#070B0C] border border-[rgba(56,189,248,0.28)] p-4">
      <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#38BDF8] mb-2 flex items-center gap-1.5">
        <HelpCircle size={12} />
        <span>Inspect Highlighted Component [?]</span>
      </div>

      <svg viewBox="0 0 600 138" className="w-full h-auto">
        {diagramKey === 'os-layers' && (
          <>
            {[
              { id: 'apps', y: 8, w: 500, x: 50, title: 'User-Mode Applications', c: '#38BDF8' },
              { id: 'gate', y: 44, w: 360, x: 120, title: isHi('gate') ? '[ ? ] Highlighted Boundary' : 'Syscall Boundary', c: '#A78BFA' },
              { id: 'kernel', y: 80, w: 500, x: 50, title: isHi('kernel') ? '[ ? ] Core Layer (Scheduler / MMU / VFS)' : 'Kernel Core', c: '#20C9B7' },
              { id: 'hw', y: 112, w: 500, x: 50, title: 'Physical Hardware (CPU · RAM · Storage)', c: '#34D399' },
            ].map((b) => (
              <g key={b.id}>
                <rect
                  x={b.x}
                  y={b.y}
                  width={b.w}
                  height={26}
                  rx={8}
                  fill={isHi(b.id) ? `${b.c}30` : '#0E1718'}
                  stroke={isHi(b.id) ? '#F4A261' : b.c}
                  strokeWidth={isHi(b.id) ? 2.2 : 1.2}
                />
                <text
                  x={300}
                  y={b.y + 17}
                  textAnchor="middle"
                  fill={isHi(b.id) ? '#FCD34D' : '#CBD8D7'}
                  fontSize={11.5}
                  fontWeight={isHi(b.id) ? 700 : 500}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {b.title}
                </text>
              </g>
            ))}
          </>
        )}

        {diagramKey === 'virtual-memory' && (
          <>
            {[
              { id: 'stack', y: 8, title: isHi('stack') ? '[ ? ] Grows Downward ↓ on Calls' : 'Stack ↓', c: '#A78BFA' },
              { id: 'heap', y: 40, title: 'Heap ↑ (Dynamic Allocations)', c: '#38BDF8' },
              { id: 'data', y: 72, title: 'Data & BSS (Globals)', c: '#20C9B7' },
              { id: 'text', y: 104, title: 'Text Segment (Machine Instructions)', c: '#34D399' },
            ].map((b) => (
              <g key={b.id}>
                <rect
                  x={110}
                  y={b.y}
                  width={380}
                  height={26}
                  rx={8}
                  fill={isHi(b.id) ? `${b.c}32` : '#0E1718'}
                  stroke={isHi(b.id) ? '#F4A261' : b.c}
                  strokeWidth={isHi(b.id) ? 2.2 : 1.2}
                />
                <text
                  x={300}
                  y={b.y + 17}
                  textAnchor="middle"
                  fill={isHi(b.id) ? '#FCD34D' : '#CBD8D7'}
                  fontSize={11.5}
                  fontWeight={isHi(b.id) ? 700 : 500}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {b.title}
                </text>
              </g>
            ))}
          </>
        )}

        {diagramKey === 'process-states' && (
          <>
            <line x1={120} y1={46} x2={480} y2={46} stroke="rgba(150,190,185,0.28)" strokeWidth={1.6} />
            <path d="M 355 64 C 355 96, 330 105, 300 105 C 260 105, 225 96, 225 64" fill="none" stroke="#F4A261" strokeWidth={1.6} strokeDasharray="4 3" />
            {[
              { id: 'new', x: 75, y: 46, t: 'NEW' },
              { id: 'ready', x: 205, y: 46, t: 'READY' },
              { id: 'running', x: 355, y: 46, t: 'RUNNING' },
              { id: 'terminated', x: 515, y: 46, t: 'TERMINATED' },
              { id: 'waiting', x: 280, y: 105, t: isHi('waiting') ? '[ ? ] On Disk read()' : 'WAITING' },
            ].map((n) => (
              <g key={n.id}>
                <rect
                  x={n.x - 62}
                  y={n.y - 18}
                  width={124}
                  height={36}
                  rx={9}
                  fill={isHi(n.id) ? 'rgba(244,162,97,0.22)' : '#0E1718'}
                  stroke={isHi(n.id) ? '#F4A261' : '#20C9B7'}
                  strokeWidth={isHi(n.id) ? 2.2 : 1.2}
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fill={isHi(n.id) ? '#FCD34D' : '#F5F7F7'}
                  fontSize={10.5}
                  fontWeight={700}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {n.t}
                </text>
              </g>
            ))}
          </>
        )}

        {diagramKey === 'fork-exec' && (
          <>
            <line x1={130} y1={68} x2={470} y2={68} stroke="rgba(150,190,185,0.28)" strokeWidth={1.6} />
            {[
              { id: 'parent', x: 85, y: 68, t: 'fork()' },
              { id: 'child', x: 230, y: 68, t: 'Child CoW' },
              { id: 'exec', x: 380, y: 68, t: isHi('exec') ? '[ ? ] New Binary' : 'exec()' },
              { id: 'wait', x: 520, y: 68, t: 'wait()' },
            ].map((n) => (
              <g key={n.id}>
                <rect
                  x={n.x - 56}
                  y={n.y - 20}
                  width={112}
                  height={40}
                  rx={9}
                  fill={isHi(n.id) ? 'rgba(167,139,250,0.25)' : '#0E1718'}
                  stroke={isHi(n.id) ? '#F4A261' : '#38BDF8'}
                  strokeWidth={isHi(n.id) ? 2.2 : 1.2}
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fill={isHi(n.id) ? '#FCD34D' : '#F5F7F7'}
                  fontSize={10.5}
                  fontWeight={700}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {n.t}
                </text>
              </g>
            ))}
          </>
        )}

        {diagramKey === 'scheduler-queues' && (
          <>
            <line x1={140} y1={52} x2={440} y2={52} stroke="rgba(150,190,185,0.28)" strokeWidth={1.6} />
            {[
              { id: 'lts', x: 85, y: 52, t: 'LTS Admit' },
              { id: 'ready', x: 245, y: 52, t: 'Ready Queue' },
              { id: 'cpu', x: 405, y: 52, t: 'CPU Core' },
              { id: 'waitq', x: 495, y: 105, t: isHi('waitq') ? '[ ? ] Disk/Lock Stall' : 'Wait Queue' },
            ].map((n) => (
              <g key={n.id}>
                <rect
                  x={n.x - 66}
                  y={n.y - 18}
                  width={132}
                  height={36}
                  rx={9}
                  fill={isHi(n.id) ? 'rgba(244,162,97,0.22)' : '#0E1718'}
                  stroke={isHi(n.id) ? '#F4A261' : '#20C9B7'}
                  strokeWidth={isHi(n.id) ? 2.2 : 1.2}
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fill={isHi(n.id) ? '#FCD34D' : '#F5F7F7'}
                  fontSize={10.5}
                  fontWeight={700}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {n.t}
                </text>
              </g>
            ))}
          </>
        )}

        {diagramKey === 'mlfq-queues' && (
          <>
            {[
              { id: 'q0', y: 12, t: 'Q0 · Top Priority (Short Quantum q=2)', c: '#20C9B7' },
              { id: 'q1', y: 50, t: 'Q1 · Medium Priority (q=4)', c: '#38BDF8' },
              { id: 'q2', y: 88, t: isHi('q2') ? '[ ? ] Q2 · Demoted CPU-Intensive Tier' : 'Q2 · Low Tier (q=8)', c: '#A78BFA' },
            ].map((q) => (
              <g key={q.id}>
                <rect
                  x={75}
                  y={q.y}
                  width={450}
                  height={30}
                  rx={8}
                  fill={isHi(q.id) ? 'rgba(244,162,97,0.22)' : '#0E1718'}
                  stroke={isHi(q.id) ? '#F4A261' : q.c}
                  strokeWidth={isHi(q.id) ? 2.2 : 1.2}
                />
                <text
                  x={300}
                  y={q.y + 19}
                  textAnchor="middle"
                  fill={isHi(q.id) ? '#FCD34D' : '#DCE7E6'}
                  fontSize={11}
                  fontWeight={700}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {q.t}
                </text>
              </g>
            ))}
          </>
        )}
      </svg>
    </div>
  );
}

const MATCH_PAIR_COLORS = [
  'bg-[#20C9B7]/16 border-[#20C9B7] text-[#5EEAD4]',
  'bg-[#A78BFA]/16 border-[#A78BFA] text-[#C4B5FD]',
  'bg-[#38BDF8]/16 border-[#38BDF8] text-[#7DD3FC]',
];

function MatchingBoard({
  task,
  draft,
  submitted,
  onChangeDraft,
}: {
  task: QuestMatchingTask;
  draft: TaskDraftAnswer;
  submitted: boolean;
  onChangeDraft: (next: TaskDraftAnswer) => void;
}) {
  const [activeLeft, setActiveLeft] = useState<string | null>(task.pairs[0]?.left ?? null);

  // Stable deterministic shuffle by rotating options cleanly (no impure Math.random)
  const rightOptions = useMemo(() => {
    const rights = task.pairs.map((p) => p.right);
    if (rights.length <= 1) return rights;
    return [...rights.slice(1), rights[0]];
  }, [task.pairs]);

  const handleAssignRight = (rightText: string) => {
    if (submitted || !activeLeft) return;
    const cleaned = { ...draft.matchedPairs };
    // Unbind this rightText if already paired to another left term
    for (const [lKey, rVal] of Object.entries(cleaned)) {
      if (rVal === rightText) {
        delete cleaned[lKey];
      }
    }
    cleaned[activeLeft] = rightText;
    onChangeDraft({ ...draft, matchedPairs: cleaned });

    // Auto-advance cursor to next unpaired left item cleanly
    const nextUnpaired = task.pairs.find((p) => p.left !== activeLeft && !cleaned[p.left]);
    if (nextUnpaired) {
      setActiveLeft(nextUnpaired.left);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-[11px] font-mono text-[#889B9A]">
        <Link2 size={12.5} className="text-[#20C9B7]" />
        <span>Select a term on the left, then click its matching definition on the right.</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Left column: Terms */}
        <div className="space-y-2">
          {task.pairs.map((pair, idx) => {
            const pairedRight = draft.matchedPairs[pair.left];
            const isSelectedLeft = activeLeft === pair.left;
            const pairRightMatch = submitted ? pairedRight === pair.right : null;
            const toneClass = MATCH_PAIR_COLORS[idx % MATCH_PAIR_COLORS.length];

            return (
              <button
                key={pair.id}
                type="button"
                disabled={submitted}
                onClick={() => setActiveLeft(pair.left)}
                className={`w-full p-3.5 rounded-xl border text-left transition-all cursor-pointer disabled:cursor-default ${
                  submitted
                    ? pairRightMatch
                      ? 'bg-[#34D399]/14 border-[#34D399] text-[#6EE7B7]'
                      : 'bg-[#F87171]/12 border-[#F87171] text-[#FCA5A5]'
                    : isSelectedLeft
                    ? 'bg-[#142929] border-[#36E0CC] text-[#F5F7F7] shadow-[0_0_16px_rgba(32,201,183,0.16)]'
                    : pairedRight
                    ? toneClass
                    : 'bg-[#080D0E] border-[rgba(150,190,185,0.16)] text-[#DCE7E6] hover:border-[rgba(32,201,183,0.38)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-xs">{pair.left}</span>
                  <span className="text-[10px] font-mono opacity-80">
                    {pairedRight ? `Linked #${rightOptions.indexOf(pairedRight) + 1}` : 'Select'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right column: Target Descriptions */}
        <div className="space-y-2">
          {rightOptions.map((rightText, idx) => {
            const linkedLeftIdx = task.pairs.findIndex(
              (p) => draft.matchedPairs[p.left] === rightText
            );
            const isLinked = linkedLeftIdx >= 0;
            const linkedTone = isLinked
              ? MATCH_PAIR_COLORS[linkedLeftIdx % MATCH_PAIR_COLORS.length]
              : '';

            return (
              <button
                key={rightText}
                type="button"
                disabled={submitted}
                onClick={() => handleAssignRight(rightText)}
                className={`w-full p-3.5 rounded-xl border text-left text-xs leading-relaxed transition-all cursor-pointer disabled:cursor-default ${
                  isLinked
                    ? linkedTone
                    : 'bg-[#080D0E] border-[rgba(150,190,185,0.16)] text-[#CBD8D7] hover:bg-[#101819] hover:border-[rgba(32,201,183,0.38)]'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span className="px-1.5 py-0.5 rounded bg-[#142021] border border-white/[0.1] font-mono text-[10px] font-bold shrink-0">
                    #{idx + 1}
                  </span>
                  <span>{rightText}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface ChallengeTaskProps {
  task: QuestTask;
  draft: TaskDraftAnswer;
  submitted: boolean;
  onChangeDraft: (next: TaskDraftAnswer) => void;
}

const FORMAT_LABELS: Record<QuestTask['format'], string> = {
  'single-choice': 'Concept Check',
  'multiple-select': 'Select All Correct',
  'true-false': 'True / False Claim',
  ordering: 'Sequence Builder',
  matching: 'Concept Matching',
  'diagram-id': 'Diagram Inspector',
  scenario: 'Systems Scenario',
};

export default function ChallengeTask({
  task,
  draft,
  submitted,
  onChangeDraft,
}: ChallengeTaskProps) {
  const handleToggleOption = (idx: number) => {
    if (submitted) return;
    if (task.format === 'multiple-select') {
      const exists = draft.selectedIndices.includes(idx);
      const next = exists
        ? draft.selectedIndices.filter((i) => i !== idx)
        : [...draft.selectedIndices, idx];
      onChangeDraft({ ...draft, selectedIndices: next });
    } else {
      onChangeDraft({ ...draft, selectedIndices: [idx] });
    }
  };

  const handleMoveOrder = (posIdx: number, delta: -1 | 1) => {
    if (submitted) return;
    const swapIdx = posIdx + delta;
    if (swapIdx < 0 || swapIdx >= draft.orderIndices.length) return;
    const copy = [...draft.orderIndices];
    const tmp = copy[posIdx];
    copy[posIdx] = copy[swapIdx];
    copy[swapIdx] = tmp;
    onChangeDraft({ ...draft, orderIndices: copy });
  };

  return (
    <div className="space-y-5">
      {/* Task Format + Topic Header */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="px-2.5 py-0.5 rounded-full bg-[#A78BFA]/14 border border-[rgba(167,139,250,0.34)] text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#C4B5FD]">
          {FORMAT_LABELS[task.format]}
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-[#142021] border border-[rgba(150,190,185,0.16)] text-[10.5px] font-mono text-[#5EEAD4]">
          {task.topicTag}
        </span>
      </div>

      {/* Scenario Context Box (when present) */}
      {'scenarioContext' in task && task.scenarioContext && (
        <div className="rounded-xl bg-[#070B0C] border border-[rgba(56,189,248,0.28)] p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#38BDF8]">
            <Terminal size={12.5} />
            <span>Runtime Scenario</span>
          </div>
          <p className="text-xs sm:text-sm text-[#DCE7E6] font-mono leading-relaxed">
            {task.scenarioContext}
          </p>
        </div>
      )}

      {/* Diagram Identification Graphic (when present) */}
      {task.format === 'diagram-id' && task.diagramKey && (
        <DiagramPromptGraphic
          diagramKey={task.diagramKey}
          highlightSlot={task.diagramHighlightSlot}
        />
      )}

      {/* Prompt Heading */}
      <h4 className="font-display font-bold text-lg sm:text-xl text-[#F5F7F7] leading-snug">
        {task.prompt}
      </h4>

      {/* Interactive Format Body */}
      {task.format === 'ordering' ? (
        <div className="space-y-2.5">
          <p className="text-xs font-mono text-[#748483]">
            Use Up / Down controls to arrange steps into exact operational order:
          </p>
          {draft.orderIndices.map((itemIdx, pos) => {
            const matchesPos = submitted && task.correctOrder[pos] === itemIdx;
            return (
              <div
                key={`${itemIdx}`}
                className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                  submitted
                    ? matchesPos
                      ? 'bg-[#34D399]/12 border-[#34D399]'
                      : 'bg-[#F87171]/12 border-[#F87171]'
                    : 'bg-[#080D0E] border-[rgba(150,190,185,0.16)]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-[#142021] border border-[rgba(32,201,183,0.3)] flex items-center justify-center text-xs font-mono font-bold text-[#36E0CC] shrink-0 tabular-nums">
                    {pos + 1}
                  </span>
                  <span className="text-xs sm:text-sm text-[#E5EEED] font-medium">
                    {task.items[itemIdx]}
                  </span>
                </div>

                {!submitted && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={pos === 0}
                      onClick={() => handleMoveOrder(pos, -1)}
                      aria-label={`Move step ${pos + 1} up`}
                      className="p-1.5 rounded-lg bg-[#142021] hover:bg-[#192728] disabled:opacity-30 border border-[rgba(150,190,185,0.16)] text-[#A3B1B0] hover:text-[#36E0CC] cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      type="button"
                      disabled={pos === draft.orderIndices.length - 1}
                      onClick={() => handleMoveOrder(pos, 1)}
                      aria-label={`Move step ${pos + 1} down`}
                      className="p-1.5 rounded-lg bg-[#142021] hover:bg-[#192728] disabled:opacity-30 border border-[rgba(150,190,185,0.16)] text-[#A3B1B0] hover:text-[#36E0CC] cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ArrowDown size={13} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : task.format === 'matching' ? (
        <MatchingBoard
          task={task}
          draft={draft}
          submitted={submitted}
          onChangeDraft={onChangeDraft}
        />
      ) : (
        <div
          className={
            task.format === 'true-false'
              ? 'grid grid-cols-1 sm:grid-cols-2 gap-3'
              : 'space-y-2.5'
          }
        >
          {task.options.map((opt, idx) => {
            const isPicked = draft.selectedIndices.includes(idx);
            const isRightOpt =
              task.format === 'multiple-select'
                ? task.correctIndices.includes(idx)
                : task.correctIndex === idx;

            let toneClass =
              'bg-[#080D0E] border-[rgba(150,190,185,0.16)] text-[#DCE7E6] hover:bg-[#101819] hover:border-[rgba(32,201,183,0.38)]';
            if (submitted) {
              if (isRightOpt) {
                toneClass = 'bg-[#34D399]/14 border-[#34D399] text-[#6EE7B7]';
              } else if (isPicked) {
                toneClass = 'bg-[#F87171]/12 border-[#F87171] text-[#FCA5A5]';
              } else {
                toneClass = 'bg-[#080D0E]/60 border-[rgba(150,190,185,0.1)] text-[#748483]';
              }
            } else if (isPicked) {
              toneClass =
                'bg-[#142929] border-[#36E0CC] text-[#F5F7F7] shadow-[0_0_16px_rgba(32,201,183,0.14)]';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={submitted}
                onClick={() => handleToggleOption(idx)}
                className={`w-full p-4 rounded-xl border text-left text-xs sm:text-[14px] flex items-center justify-between gap-3 transition-all cursor-pointer disabled:cursor-default ${toneClass}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {isPicked || (submitted && isRightOpt) ? (
                    <CheckCircle2
                      size={17}
                      className={submitted && !isRightOpt ? 'text-[#FCA5A5]' : 'text-[#36E0CC] shrink-0'}
                    />
                  ) : (
                    <Circle size={17} className="text-[#515F5E] shrink-0" />
                  )}
                  <span className="leading-snug">{opt}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
