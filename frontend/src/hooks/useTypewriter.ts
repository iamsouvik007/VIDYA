import { useState, useEffect } from 'react';

export type TypewriterPhase = 'typing' | 'holding' | 'deleting' | 'pausing';

export function useTypewriter(
  phrases: readonly string[],
  typingSpeed = 65,
  holdDuration = 2400,
  deleteSpeed = 30,
  pauseDuration = 400
) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [phase, setPhase] = useState<TypewriterPhase>('typing');

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const currentPhrase = phrases[phraseIndex % phrases.length];

    switch (phase) {
      case 'typing': {
        if (displayText.length < currentPhrase.length) {
          timer = setTimeout(() => {
            setDisplayText(currentPhrase.slice(0, displayText.length + 1));
          }, typingSpeed);
        } else {
          setPhase('holding');
        }
        break;
      }
      case 'holding': {
        timer = setTimeout(() => {
          setPhase('deleting');
        }, holdDuration);
        break;
      }
      case 'deleting': {
        if (displayText.length > 0) {
          timer = setTimeout(() => {
            setDisplayText(displayText.slice(0, -1));
          }, deleteSpeed);
        } else {
          setPhase('pausing');
        }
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
  }, [displayText, phase, phraseIndex, phrases, typingSpeed, holdDuration, deleteSpeed, pauseDuration]);

  return {
    displayText,
    currentPhrase: phrases[phraseIndex % phrases.length],
    phase,
  };
}
