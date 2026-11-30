'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { preload } from 'react-dom';
import LogoBadge, { BADGE_LOGO_SRC } from './LogoBadge';
import MemoryCardDialog, { type OptionFileChoice } from './MemoryCardDialog';
import MenuModal from './MenuModal';
import OpeningIntro, { LOGO_SRC } from './OpeningIntro';
import SoundtrackPlayer, { type SoundtrackHandle } from './SoundtrackPlayer';
import { MENU_ITEMS, type MenuId } from '@/app/data/portfolio';
import { playCursorTick } from '@/app/lib/sfx';

interface MainMenuProps {
  initialTab?: MenuId;
}

type Phase = 'start' | 'intro' | 'done';

export default function MainMenu({ initialTab = 'profile' }: MainMenuProps) {
  // Fetch both logo versions while the memory card dialog is still up.
  preload(LOGO_SRC, { as: 'image' });
  preload(BADGE_LOGO_SRC, { as: 'image' });

  const initialIndex = Math.max(
    0,
    MENU_ITEMS.findIndex((item) => item.id === initialTab)
  );
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const selectedRef = useRef(initialIndex);
  const soundtrackRef = useRef<SoundtrackHandle>(null);

  // Popup showing the selected menu's content.
  const [modalOpen, setModalOpen] = useState(false);

  const goTo = useCallback((index: number) => {
    if (index === selectedRef.current) return;
    selectedRef.current = index;
    setSelectedIndex(index);
    playCursorTick();
  }, []);

  const openMenu = useCallback(
    (index: number) => {
      goTo(index);
      setModalOpen(true);
    },
    [goTo]
  );

  const handleModalClose = useCallback(() => setModalOpen(false), []);

  // The memory card dialog is shown on every page load.
  const [phase, setPhase] = useState<Phase>('start');

  const currentItem = MENU_ITEMS[selectedIndex];

  // Runs inside the "Save" click, while the browser still allows audio.
  const handleSaveGesture = useCallback(() => {
    soundtrackRef.current?.unlock();
  }, []);

  const handleDialogClose = useCallback(
    (choice: OptionFileChoice) => {
      if (choice === 'saved') soundtrackRef.current?.start();
      setPhase('intro');
    },
    []
  );

  const handleIntroComplete = useCallback(() => {
    setPhase('done');
  }, []);

  useEffect(() => {
    // The memory card dialog handles its own keys, and so does the popup.
    if (phase === 'start' || modalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const current = selectedRef.current;
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        goTo((current - 1 + MENU_ITEMS.length) % MENU_ITEMS.length);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        goTo((current + 1) % MENU_ITEMS.length);
      } else if (event.key === 'Escape') {
        goTo(0);
      } else if (event.key === 'Enter' && phase === 'done') {
        // A focused link/button handles Enter itself (menu buttons via onClick).
        const target = event.target as HTMLElement | null;
        if (target?.closest('a, button, input, textarea, select')) return;
        event.preventDefault();
        openMenu(current);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, modalOpen, goTo, openMenu]);

  const handleSelectNext = () => {
    goTo((selectedRef.current + 1) % MENU_ITEMS.length);
  };

  const handleBackToHome = () => {
    goTo(0);
  };

  return (
    <div className={`pes-shell${phase === 'intro' ? ' is-intro' : ''}`}>
      {phase === 'start' && (
        <MemoryCardDialog
          onSaveGesture={handleSaveGesture}
          onClose={handleDialogClose}
        />
      )}
      {phase === 'intro' && <OpeningIntro onComplete={handleIntroComplete} />}
      {phase === 'done' && modalOpen && (
        <MenuModal item={currentItem} onClose={handleModalClose} />
      )}
      <svg aria-hidden="true" className="pes-bg-svg">
        <defs>
          <pattern id="hex" width="168" height="97" patternUnits="userSpaceOnUse">
            <path
              d="M28 0H84L112 48.5L84 97H28L0 48.5Z M112 48.5H168"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.06"
              strokeWidth="3"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hex)" />
        <line
          x1="6%"
          y1="0"
          x2="38%"
          y2="100%"
          stroke="#e0303a"
          strokeOpacity="0.55"
          strokeWidth="2"
        />
      </svg>

      <header className="pes-header">
        <div className="pes-brand">
          MASYUDHA<span className="pes-brand-dot">.</span>DEV
        </div>
        <div className="pes-controls">
          <SoundtrackPlayer ref={soundtrackRef} />
          <button
            type="button"
            className="pes-control-btn"
            onClick={handleSelectNext}
            title="Pilih menu berikutnya (panah bawah)"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <circle
                cx="9"
                cy="9"
                r="8"
                fill="none"
                stroke="#ff5a63"
                strokeWidth="2"
              />
            </svg>
            PILIH
          </button>
          <button
            type="button"
            className="pes-control-btn"
            onClick={handleBackToHome}
            title="Kembali ke menu utama (Esc)"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M4 4L14 14M14 4L4 14"
                stroke="#7fb2ff"
                strokeWidth="2.4"
              />
            </svg>
            KEMBALI
          </button>
        </div>
      </header>

      <main className="pes-main">
        {/* The visible name now lives in the popup; keep a page heading. */}
        <h1 className="pes-sr-only">Yudha Nugraha Syailendra — Fullstack Developer</h1>
        <div className="pes-left">
          <nav aria-label="Menu utama" className="pes-nav">
            {MENU_ITEMS.map((item, index) => {
              const isActive = index === selectedIndex;
              const style = { '--menu-index': index } as CSSProperties;

              return (
                <button
                  key={item.id}
                  type="button"
                  className="mi"
                  style={style}
                  aria-pressed={isActive}
                  onClick={() => openMenu(index)}
                >
                  {isActive ? (
                    <span className="mi-active-outer">
                      <span className="mi-active-inner">
                        <span className="lbl">{item.label}</span>
                      </span>
                    </span>
                  ) : (
                    <span className="mi-inactive">
                      <span className="lbl">{item.label}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="pes-badge" aria-hidden="true">
            <LogoBadge />
          </div>
        </div>
      </main>

      <footer className="pes-ticker-footer">
        <div className="tk">
          <span>{currentItem.hint}</span>
          <span>{currentItem.hint}</span>
          <span>{currentItem.hint}</span>
          <span>{currentItem.hint}</span>
        </div>
      </footer>

      <div className="pes-copyright">© 2026 YUDHA. ALL RIGHTS RESERVED</div>
    </div>
  );
}
