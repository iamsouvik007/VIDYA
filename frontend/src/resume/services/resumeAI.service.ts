import type {
  ResumeAIRequest,
  ResumeAIResponse,
  ResumeAIStatus,
} from '../../types/resume';

/**
 * Provider-independent AI service abstraction for VIDYA Resume Studio.
 *
 * Security rule: API keys must NEVER be hardcoded or exposed via public VITE_* variables.
 * When you are ready to enable AI features, configure a server-side proxy endpoint inside
 * `backend/` and pass ONLY the proxy URL via `VITE_RESUME_AI_ENDPOINT`.
 */
const PROXY_ENDPOINT =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_RESUME_AI_ENDPOINT
    ? String(import.meta.env.VITE_RESUME_AI_ENDPOINT).trim()
    : '';

export function getResumeAIStatus(): ResumeAIStatus {
  if (!PROXY_ENDPOINT) {
    return {
      configured: false,
      provider: null,
      mode: 'unavailable',
      message:
        'AI enhancement is unavailable until a server-side AI endpoint and provider API key are configured in backend/. All creator, parser, template, analyzer, JD-matching, save, and PDF export features work offline without an API key.',
      envPlaceholder: ['RESUME_AI_PROVIDER', 'RESUME_AI_API_KEY', 'RESUME_AI_MODEL'],
    };
  }

  return {
    configured: true,
    provider: 'backend-proxy',
    mode: 'backend-proxy',
    message: 'Connected to configured server-side AI proxy endpoint.',
    envPlaceholder: ['RESUME_AI_PROVIDER', 'RESUME_AI_API_KEY', 'RESUME_AI_MODEL'],
  };
}

export async function requestResumeAI<T = string>(
  request: ResumeAIRequest
): Promise<ResumeAIResponse<T>> {
  const status = getResumeAIStatus();
  if (!status.configured || !PROXY_ENDPOINT) {
    return {
      ok: false,
      status: 'unavailable',
      message: status.message,
    };
  }

  try {
    const response = await fetch(PROXY_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      return {
        ok: false,
        status: 'error',
        message: `AI proxy returned HTTP ${response.status}.`,
      };
    }

    const payload = (await response.json()) as { data?: T; message?: string };
    return {
      ok: true,
      status: 'configured',
      data: payload.data,
      message: payload.message ?? 'AI suggestion ready.',
    };
  } catch (err) {
    return {
      ok: false,
      status: 'error',
      message:
        err instanceof Error ? err.message : 'Unable to reach server-side AI endpoint.',
    };
  }
}
