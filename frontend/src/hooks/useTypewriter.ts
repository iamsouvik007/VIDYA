import { useState, useEffect } from 'react';

export type TypewriterPhase = 'typing' | 'holding' | 'deleting' | 'pausing';

export function useTypewriter(
  phrases: readonly string[],
  typingSpeed = 65,
  holdDuration = 2400,
  deleteSpeed = 30,
  pauseDuration = 400,
  paused = false
) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [phase, setPhase] = useState<TypewriterPhase>('typing');

  useEffect(() => {
    if (paused) return;

    let timer: ReturnType<typeof setTimeout>;
    const currentPhrase = phrases[phraseIndex % phrases.length] ?? '';

    switch (phase) {
      case 'typing': {
        timer = setTimeout(() => {
          const next = currentPhrase.slice(0, displayText.length + 1);
          setDisplayText(next);
          if (next.length >= currentPhrase.length) {
            setPhase('holding');
          }
        }, typingSpeed);
        break;
      }
      case 'holding': {
        timer = setTimeout(() => {
          setPhase('deleting');
        }, holdDuration);
        break;
      }
      case 'deleting': {
        timer = setTimeout(() => {
          const next = displayText.slice(0, -1);
          setDisplayText(next);
          if (next.length === 0) {
            setPhase('pausing');
          }
        }, deleteSpeed);
        break;
      }
      case 'pausing': {
        timer = setTimeout(() => {
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
          setPhase('typing');
        }, pauseDuration);
        break;
      }
    }

    return () => clearTimeout(timer);
  }, [
    displayText,
    phase,
    phraseIndex,
    phrases,
    typingSpeed,
    holdDuration,
    deleteSpeed,
    pauseDuration,
    paused,
  ]);

  return {
    displayText,
    currentPhrase: phrases[phraseIndex % phrases.length] ?? '',
    phase,
  };
}
