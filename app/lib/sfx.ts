/**
 * Tiny synthesized UI sound effects (Web Audio API).
 *
 * Generated in code, so no copyrighted game audio is shipped. Every call is
 * best-effort: if audio is unavailable or still locked by the browser's
 * autoplay policy, it silently does nothing.
 */

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

let ctx: AudioContext | null = null;

function hasUserActivation(): boolean {
  const activation = (navigator as Navigator & {
    userActivation?: { hasBeenActive: boolean };
  }).userActivation;
  // Browsers without the API: assume yes and let resume() decide.
  return activation ? activation.hasBeenActive : true;
}

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  // Creating a context before any gesture only logs warnings — skip it.
  if (!ctx && !hasUserActivation()) return null;

  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }
  return ctx;
}

interface ToneOptions {
  freq: number;
  start?: number; // seconds from now
  duration: number;
  type?: OscillatorType;
  volume?: number;
}

function tone(ac: AudioContext, { freq, start = 0, duration, type = 'square', volume = 0.06 }: ToneOptions) {
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const gain = ac.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
}

/** Short menu-cursor tick. */
export function playCursorTick() {
  const ac = getContext();
  if (!ac) return;
  tone(ac, { freq: 1760, duration: 0.04, type: 'square', volume: 0.035 });
}

/** Confirmation jingle played the moment "Save" is chosen. */
export function playSaveConfirm() {
  const ac = getContext();
  if (!ac) return;
  tone(ac, { freq: 988, duration: 0.09, type: 'square', volume: 0.05 });
  tone(ac, { freq: 1319, start: 0.09, duration: 0.16, type: 'square', volume: 0.05 });
}

/** Soft blip used while the save is in progress. */
export function playSavingBlip() {
  const ac = getContext();
  if (!ac) return;
  tone(ac, { freq: 660, duration: 0.05, type: 'triangle', volume: 0.04 });
}

/** Two-note chime when a menu popup opens. */
export function playMenuConfirm() {
  const ac = getContext();
  if (!ac) return;
  tone(ac, { freq: 880, duration: 0.16, type: 'sine', volume: 0.1 });
  tone(ac, { freq: 1320, start: 0.055, duration: 0.16, type: 'sine', volume: 0.1 });
}

/** Falling swoop when a menu popup closes. */
export function playMenuBack() {
  const ac = getContext();
  if (!ac) return;
  const t0 = ac.currentTime;
  const osc = ac.createOscillator();
  const gain = ac.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(540, t0);
  osc.frequency.exponentialRampToValueAtTime(240, t0 + 0.12);
  gain.gain.setValueAtTime(0.09, t0);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.13);

  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + 0.15);
}

/** "Ding" for "Save completed." */
export function playSaveComplete() {
  const ac = getContext();
  if (!ac) return;
  tone(ac, { freq: 1568, duration: 0.55, type: 'sine', volume: 0.09 });
  tone(ac, { freq: 2093, start: 0.06, duration: 0.6, type: 'sine', volume: 0.06 });
}
