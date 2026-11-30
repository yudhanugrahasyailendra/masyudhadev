'use client';

import { useEffect } from 'react';

interface PressStartProps {
  onStart: () => void;
}

/**
 * Winning Eleven style "PRESS START" gate shown before the opening intro.
 *
 * Browsers only allow audible playback after a user gesture, so this screen
 * provides that gesture: pressing it starts the soundtrack and the intro at
 * the same time.
 */
export default function PressStart({ onStart }: PressStartProps) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onStart();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onStart]);

  return (
    <button
      type="button"
      className="pes-start"
      onClick={onStart}
      aria-label="Press start untuk masuk dan memutar musik"
    >
      <span className="pes-start-brand">
        MASYUDHA<span className="pes-brand-dot">.</span>DEV
      </span>
      <span className="pes-start-prompt">PRESS START BUTTON</span>
      <span className="pes-start-hint">Klik / Tap / Enter</span>
    </button>
  );
}
