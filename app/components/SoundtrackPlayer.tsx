'use client';

import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';

const TRACK_SRC = encodeURI('/sounds/Winning Eleven 10 - Edit Funk Jam.mp3');
const DEFAULT_VOLUME = 0.45;

export default function SoundtrackPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const skipBtnRef = useRef<HTMLButtonElement | null>(null);
  const manualPauseRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [needsInteraction, setNeedsInteraction] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let cancelled = false;
    audio.volume = DEFAULT_VOLUME;

    const tryAutoplay = async () => {
      if (manualPauseRef.current) return;
      try {
        await audio.play();
        if (!cancelled) {
          setNeedsInteraction(false);
        }
      } catch (error) {
        if (cancelled) return;
        const isNotAllowed =
          error instanceof DOMException && error.name === 'NotAllowedError';
        if (isNotAllowed || audio.paused) {
          setNeedsInteraction(true);
        }
      }
    };

    void tryAutoplay();

    return () => {
      cancelled = true;
    };
  }, []);

  const enterWithMusic = useCallback(() => {
    const audio = audioRef.current;
    manualPauseRef.current = false;
    setNeedsInteraction(false);

    if (audio) {
      audio.volume = DEFAULT_VOLUME;
      audio.muted = false;
      const playPromise = audio.play();
      if (playPromise) {
        playPromise.catch(() => {
          // Ignore if playback cannot start
        });
      }
    }
  }, []);

  const enterWithoutMusic = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    manualPauseRef.current = true;
    setNeedsInteraction(false);
    audioRef.current?.pause();
  }, []);

  useEffect(() => {
    if (!needsInteraction) return;

    const handleEnterKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (
        skipBtnRef.current &&
        document.activeElement === skipBtnRef.current &&
        (event.key === 'Enter' || event.key === ' ')
      ) {
        return;
      }

      if (event.key === ' ') {
        event.preventDefault();
      }
      enterWithMusic();
    };

    window.addEventListener('keydown', handleEnterKey);
    return () => window.removeEventListener('keydown', handleEnterKey);
  }, [needsInteraction, enterWithMusic]);

  const togglePlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      manualPauseRef.current = false;
      setNeedsInteraction(false);
      audio.volume = DEFAULT_VOLUME;
      const playPromise = audio.play();
      if (playPromise) {
        playPromise.catch(() => {
          // Ignore playback errors
        });
      }
    } else {
      manualPauseRef.current = true;
      audio.pause();
    }
  }, []);

  useEffect(() => {
    if (needsInteraction) return;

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
  }, [needsInteraction, togglePlayback]);

  return (
    <>
      <audio
        ref={audioRef}
        src={TRACK_SRC}
        autoPlay
        loop
        preload="auto"
        playsInline
        onPlay={() => {
          setIsPlaying(true);
          setNeedsInteraction(false);
        }}
        onPause={() => setIsPlaying(false)}
      />

      <button
        type="button"
        className={`pes-bgm-btn${isPlaying ? ' is-playing' : ''}`}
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

      {needsInteraction && (
        <div
          className="pes-audio-gate"
          role="dialog"
          aria-modal="true"
          aria-label="Masuk ke portofolio dan putar soundtrack"
          onClick={enterWithMusic}
        >
          <div className="pes-audio-gate-card">
            <div className="pes-audio-gate-brand">
              MASYUDHA<span className="pes-brand-dot">.</span>DEV
            </div>

            <div className="pes-badge pes-audio-gate-badge" aria-hidden="true">
              <span className="pes-badge-text">Yudha Dev.</span>
              <span className="pes-badge-num">26</span>
            </div>

            <div className="pes-audio-gate-track">
              <span className="pes-bgm-eq pes-audio-gate-eq" aria-hidden="true">
                <span className="pes-bgm-bar" />
                <span className="pes-bgm-bar" />
                <span className="pes-bgm-bar" />
              </span>
              <span>SOUNDTRACK: WINNING ELEVEN 10 — EDIT FUNK JAM</span>
            </div>

            <button
              type="button"
              className="pes-audio-gate-btn"
              onClick={(event) => {
                event.stopPropagation();
                enterWithMusic();
              }}
              autoFocus
            >
              PRESS START — MASUK
            </button>

            <p className="pes-audio-gate-hint">
              Klik di mana saja atau tekan tombol apa saja untuk masuk &amp; memutar musik
            </p>

            <button
              ref={skipBtnRef}
              type="button"
              className="pes-audio-gate-skip"
              onClick={enterWithoutMusic}
            >
              Masuk tanpa musik
            </button>
          </div>
        </div>
      )}
    </>
  );
}
