'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import SectionContent from './SectionContent';
import { playMenuBack, playMenuConfirm } from '@/app/lib/sfx';
import type { MenuItem } from '@/app/data/portfolio';

interface MenuModalProps {
  item: MenuItem;
  /** Called after the popup has finished its close animation. */
  onClose: () => void;
}

const CLOSE_MS = 220;
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * WE10-style popup that opens a menu section: blurred backdrop, crimson
 * framed card, "ESC ✕" in the header and "Back to Menu" in the footer.
 */
export default function MenuModal({ item, onClose }: MenuModalProps) {
  const [closing, setClosing] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | null>(null);

  // Open: chime, focus the close button, lock page scroll.
  // Unmount: restore focus to whatever opened the popup.
  useEffect(() => {
    playMenuConfirm();
    const opener = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, []);

  const requestClose = useCallback(() => {
    if (timerRef.current !== null) return;
    playMenuBack();
    setClosing(true);
    timerRef.current = window.setTimeout(onClose, CLOSE_MS);
  }, [onClose]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        requestClose();
        return;
      }

      // Keep Tab inside the popup.
      if (event.key === 'Tab' && cardRef.current) {
        const nodes = Array.from(
          cardRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
        );
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && (active === first || !cardRef.current.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [requestClose]);

  return (
    <div
      className={`pes-modal-backdrop${closing ? ' is-closing' : ''}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        ref={cardRef}
        className="pes-modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pes-modal-title"
      >
        <div className="pes-modal-head">
          <div className="pes-modal-heading">
            <h2 id="pes-modal-title" className="pes-modal-title">
              {item.label}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="pes-modal-close"
            onClick={requestClose}
            aria-label="Tutup (Esc)"
          >
            <span>ESC</span>
            <span className="pes-modal-close-x" aria-hidden="true">
              ✕
            </span>
          </button>
        </div>

        <div className="pes-modal-body">
          <SectionContent id={item.id} />
        </div>
      </div>
    </div>
  );
}
