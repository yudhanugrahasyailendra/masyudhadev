'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  playCursorTick,
  playSaveComplete,
  playSaveConfirm,
  playSavingBlip,
} from '@/app/lib/sfx';

export type OptionFileChoice = 'saved' | 'cancelled';

interface MemoryCardDialogProps {
  /**
   * Called synchronously inside the "Save" click/keypress, so the caller can
   * unlock audio while the browser still counts it as a user gesture.
   */
  onSaveGesture: () => void;
  /** Called after the dialog has finished its fade-out. */
  onClose: (choice: OptionFileChoice) => void;
}

type Status = 'idle' | 'saving' | 'done';

const SAVING_MS = 2600;
const COMPLETED_HOLD_MS = 1000;
const FADE_OUT_MS = 200;
const SAVING_BLIP_MS = 520;

const OPTIONS = [
  { label: 'Load Portfolio', choice: 'saved' },
  { label: 'Continue Anyway', choice: 'cancelled' },
] as const;

/**
 * Winning Eleven 10 style "Option File" memory card dialog shown on entry.
 *
 * - Save: confirm sound → "Saving..." with progress bar → "Save completed."
 *   → fade out. Background music is unlocked by this click.
 * - Cancel: no sound at all, quick fade out.
 */
export default function MemoryCardDialog({
  onSaveGesture,
  onClose,
}: MemoryCardDialogProps) {
  const [selected, setSelected] = useState(0);
  const [status, setStatus] = useState<Status>('idle');
  const [closing, setClosing] = useState(false);

  const selectedRef = useRef(0);
  const busyRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const later = useCallback((fn: () => void, ms: number) => {
    timersRef.current.push(window.setTimeout(fn, ms));
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  // Save is focused by default, like the game's cursor.
  useEffect(() => {
    buttonRefs.current[0]?.focus();
  }, []);

  const select = useCallback((index: number, moveFocus: boolean) => {
    if (busyRef.current) return;
    if (index !== selectedRef.current) {
      selectedRef.current = index;
      setSelected(index);
      playCursorTick();
    }
    if (moveFocus) buttonRefs.current[index]?.focus();
  }, []);

  const close = useCallback(
    (choice: OptionFileChoice) => {
      setClosing(true);
      later(() => onClose(choice), FADE_OUT_MS);
    },
    [later, onClose],
  );

  const confirm = useCallback(
    (index: number) => {
      if (busyRef.current) return;
      busyRef.current = true;

      if (OPTIONS[index].choice === 'cancelled') {
        // Cancel: completely silent.
        close('cancelled');
        return;
      }

      playSaveConfirm();
      onSaveGesture();
      setStatus('saving');

      for (let t = SAVING_BLIP_MS; t < SAVING_MS; t += SAVING_BLIP_MS) {
        later(playSavingBlip, t);
      }
      later(() => {
        setStatus('done');
        playSaveComplete();
      }, SAVING_MS);
      later(() => close('saved'), SAVING_MS + COMPLETED_HOLD_MS);
    },
    [close, later, onSaveGesture],
  );

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (busyRef.current) {
        // Swallow navigation/confirm keys while saving or closing.
        if (
          ['Enter', ' ', 'Tab', 'Escape', 'ArrowUp', 'ArrowDown'].includes(
            event.key,
          )
        ) {
          event.preventDefault();
        }
        return;
      }

      const current = selectedRef.current;

      switch (event.key) {
        case 'ArrowUp':
        case 'ArrowDown':
        case 'Tab':
          // Arrow keys move the cursor; Tab is trapped inside the dialog.
          event.preventDefault();
          select(current === 0 ? 1 : 0, true);
          break;
        case 'Escape':
          event.preventDefault();
          if (current === 1) confirm(1);
          else select(1, true);
          break;
        case 'Enter':
        case ' ':
          event.preventDefault();
          confirm(current);
          break;
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [confirm, select]);

  const busy = status !== 'idle' || closing;

  return (
    <div
      className={`pes-start${closing ? ' is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pes-mc-title"
      aria-describedby="pes-mc-text"
    >
      <div className="pes-mc">
        <div className="pes-mc-inner">
          <div className="pes-mc-body">
            <div className="pes-mc-copy">
              <p id="pes-mc-title" className="pes-mc-title">
                MEMORY CARD slot 1
              </p>

              <div id="pes-mc-text" className="pes-mc-text" aria-live="polite">
                {status === 'idle' && (
                  <p>
                    Visitor data for masyudhadev.com has not been loaded yet.
                    <br />
                    Create a new session to explore featured projects, experiments, and developer
                    <br className="pes-mc-br" /> logs from Masyudha
                  </p>
                )}
                {status === 'saving' && (
                  <p>
                    Loading masyudhadev.com portfolio data... Do not close this browser tab or reset the page while loading.
                  </p>
                )}
                {status === 'done' && <p>Load completed.</p>}
              </div>
            </div>

            <div className="pes-mc-footer">
              {status !== 'idle' && (
                <div
                  className={`pes-mc-progress${status === 'done' ? ' is-done' : ''}`}
                  role="progressbar"
                  aria-label="Saving"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={status === 'done' ? 100 : undefined}
                  style={{ ['--mc-save-ms' as string]: `${SAVING_MS}ms` }}
                >
                  <span className="pes-mc-progress-fill" />
                </div>
              )}

              {status === 'idle' && (
                <div className="pes-mc-actions">
                  {OPTIONS.map((option, index) => (
                    <button
                      key={option.label}
                      ref={(el) => {
                        buttonRefs.current[index] = el;
                      }}
                      type="button"
                      className={`pes-mc-btn${selected === index ? ' is-selected' : ''}`}
                      disabled={busy}
                      onMouseEnter={() => select(index, true)}
                      onFocus={() => select(index, false)}
                      onClick={() => confirm(index)}
                      aria-label={
                        option.choice === 'saved'
                          ? 'Save — masuk dan putar musik'
                          : 'Cancel — masuk tanpa musik'
                      }
                    >
                      <span className="pes-mc-btn-label">{option.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
