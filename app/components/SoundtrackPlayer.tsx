'use client';

import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type Ref,
} from 'react';

const TRACK_SRC = encodeURI('/sounds/Winning Eleven 10 - Edit Funk Jam.mp3');
const DEFAULT_VOLUME = 0.45;

export interface SoundtrackHandle {
  /** Start the music. Must be called from inside a user gesture handler. */
  start: () => void;
}

interface SoundtrackPlayerProps {
  ref?: Ref<SoundtrackHandle>;
}

/**
 * Background music player.
 *
 * - Music starts when the visitor presses the PRESS START screen (via `ref`).
 * - Afterwards it is controlled only by the BGM button or the "M" shortcut;
 *   clicks elsewhere on the page never toggle it.
 * - If playback is still refused, the BGM button blinks as a hint.
 */
export default function SoundtrackPlayer({ ref }: SoundtrackPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  // True once the visitor explicitly paused, so we never auto-resume.
  const manualPauseRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  // True when the browser refused playback — the BGM button blinks as a hint.
  const [needsGesture, setNeedsGesture] = useState(false);

  const startPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return Promise.resolve(false);

    audio.volume = DEFAULT_VOLUME;
    audio.muted = false;

    return audio
      .play()
      .then(() => true)
      // NotAllowedError = blocked by browser autoplay policy.
      .catch(() => false);
  }, []);

  // Called by the PRESS START screen. It runs synchronously inside that
  // click/keydown handler, so the browser treats it as a user gesture and
  // allows audible playback.
  useImperativeHandle(
    ref,
    () => ({
      start: () => {
        const audio = audioRef.current;
        if (!audio || !audio.paused || manualPauseRef.current) return;
        void startPlayback().then((started) => {
          if (!started) setNeedsGesture(true);
        });
      },
    }),
    [startPlayback]
  );

  const togglePlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused || audio.muted) {
      manualPauseRef.current = false;
      setNeedsGesture(false);
      void startPlayback();
    } else {
      manualPauseRef.current = true;
      audio.pause();
    }
  }, [startPlayback]);

  // "M" keyboard shortcut toggles the music.
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key.toLowerCase() === 'm') {
        event.preventDefault();
        togglePlayback();
      }
    };

    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [togglePlayback]);

  return (
    <>
      <audio
        ref={audioRef}
        src={TRACK_SRC}
        loop
        preload="auto"
        playsInline
        onPlay={() => {
          setIsPlaying(true);
          setNeedsGesture(false);
        }}
        onPause={() => setIsPlaying(false)}
      />

      <button
        type="button"
        className={`pes-bgm-btn${isPlaying ? ' is-playing' : ''}${
          needsGesture && !isPlaying ? ' needs-gesture' : ''
        }`}
        onClick={togglePlayback}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying
            ? 'Matikan musik latar Winning Eleven 10 - Edit Funk Jam'
            : 'Putar musik latar Winning Eleven 10 - Edit Funk Jam'
        }
        title="Winning Eleven 10 - Edit Funk Jam (Tekan M untuk Play/Pause)"
      >
        <span className="pes-bgm-eq" aria-hidden="true">
          <span className="pes-bgm-bar" />
          <span className="pes-bgm-bar" />
          <span className="pes-bgm-bar" />
        </span>
        <span className="pes-bgm-label">BGM {isPlaying ? 'ON' : 'OFF'}</span>
        <span className="pes-bgm-track">WE10 · EDIT FUNK JAM</span>
      </button>
    </>
  );
}
