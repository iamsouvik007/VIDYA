import type { OSLessonMeta } from '../../content/operating-systems/types';
import { getRevisionForLesson } from '../../content/operating-systems/revisions';

export type AssistantTab = 'theory' | 'quiz' | 'revision' | 'qa' | 'notes';

export interface AssistantRequest {
  query: string;
  lesson: OSLessonMeta;
  moduleTitle: string;
  markdownContent: string;
  activeTab: AssistantTab;
}

export interface AssistantResponse {
  status: 'backend_unavailable';
  contextBadge: string;
  heading: string;
  text: string;
  excerptLabel?: string;
  excerpt?: string;
  codeSnippet?: string;
}

export const SUGGESTED_PROMPTS = [
  'Explain this concept simply.',
  'Give me a real-world example.',
  'Compare the core concepts here.',
  'Ask me a practice question.',
  'Summarize key exam points.',
] as const;

/**
 * Extracts verified context strictly from the currently loaded lesson notes
 * and revision bank. Never fabricates live LLM responses: `backend/` does not
 * expose an authenticated AI inference endpoint yet, so every request returns
 * an honest `backend_unavailable` status alongside grounded note excerpts.
 */
export async function requestLessonAssistantContext(
  request: AssistantRequest
): Promise<AssistantResponse> {
  const { query, lesson, moduleTitle, markdownContent, activeTab } = request;

  // Brief non-blocking yield so the composer displays a realistic submitting state.
  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, 220);
  });

  const revision = getRevisionForLesson(lesson.id);
  const lowerQ = query.toLowerCase();

  let excerptLabel: string | undefined;
  let excerpt: string | undefined;

  if (lowerQ.includes('compare') && revision?.comparisons[0]) {
    const comp = revision.comparisons[0];
    const row = comp.rows[0];
    excerptLabel = 'Verified Comparison Excerpt';
    excerpt = row
      ? `${comp.title} (${row.aspect}): ${comp.leftHeading} (${row.left}) vs ${comp.rightHeading} (${row.right})`
      : comp.title;
  } else if (
    (lowerQ.includes('question') || lowerQ.includes('practice') || lowerQ.includes('quiz')) &&
    revision?.activeRecall[0]
  ) {
    excerptLabel = 'Verified Active Recall Prompt';
    excerpt = revision.activeRecall[0].question;
  } else if (revision?.quickSummary.length) {
    excerptLabel = 'Verified Summary From Loaded Notes';
    excerpt = revision.quickSummary.slice(0, 2).join(' ');
  }

  const codeMatch = markdownContent.match(/```[^\n]*\n([\s\S]*?)```/);
  const rawSnippet = codeMatch?.[1]?.trim();
  const shouldIncludeSnippet =
    Boolean(rawSnippet) && (lowerQ.includes('example') || lowerQ.includes('code'));

  return {
    status: 'backend_unavailable',
    contextBadge: `CS-301 · L${lesson.lessonNumber} · ${activeTab.toUpperCase()}`,
    heading: 'Live AI backend not connected',
    text:
      `No inference endpoint is active in backend/ yet, so Ask VIDYA cannot generate live answers right now. ` +
      `Your question and active lesson context (${lesson.title} — ${moduleTitle}) are prepared for integration.`,
    excerptLabel,
    excerpt,
    codeSnippet: shouldIncludeSnippet ? rawSnippet?.slice(0, 280) : undefined,
  };
}
