import { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';

interface UseCountUpOptions {
  end: number;
  duration?: number;
  decimals?: number;
  enabled: boolean;
}

/**
 * Counts smoothly from 0 to `end` exactly once when `enabled` becomes true.
 * Respects prefers-reduced-motion by jumping directly to `end`.
 */
export function useCountUp({
  end,
  duration = 1100,
  decimals = 0,
  enabled,
}: UseCountUpOptions): string {
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState<number>(prefersReduced ? end : 0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!enabled || prefersReduced) return;

    if (hasAnimatedRef.current) {
      const rafSync = requestAnimationFrame(() => setValue(end));
      return () => cancelAnimationFrame(rafSync);
    }

    hasAnimatedRef.current = true;
    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out for crisp SaaS telemetry settle
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(end * eased);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(end);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled, end, duration, prefersReduced]);

  const resolved = prefersReduced ? end : value;
  return decimals > 0 ? resolved.toFixed(decimals) : Math.round(resolved).toString();
}
