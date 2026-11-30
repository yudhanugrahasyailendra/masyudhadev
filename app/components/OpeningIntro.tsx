'use client';

import Image from 'next/image';
import { useEffect } from 'react';

interface OpeningIntroProps {
  onComplete: () => void;
}

export const OPENING_DURATION_MS = 2400;

/**
 * Transparent version of public/images/logo/masyudhadev.jfif for dark
 * backgrounds (white background removed, "PORTFOLIO" text turned white).
 * Served unoptimized so MainMenu can preload this exact URL ahead of time.
 */
export const LOGO_SRC = '/images/logo/masyudhadev-intro.png';

export default function OpeningIntro({ onComplete }: OpeningIntroProps) {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const timer = window.setTimeout(
      onComplete,
      reducedMotion ? 350 : OPENING_DURATION_MS
    );

    const handleSkipKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onComplete();
      }
    };

    window.addEventListener('keydown', handleSkipKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleSkipKey);
    };
  }, [onComplete]);

  return (
    <div className="pes-intro" aria-hidden="true">
      <div className="pes-intro-black" />

      <svg
        className="pes-intro-hex-svg"
        viewBox="0 0 640 480"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id="pes-hex-blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <filter id="pes-flash-blur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>

        {/* Soft expanding crimson hexagon aura */}
        <polygon
          className="pes-intro-hex-glow"
          points="205,72 435,72 548,240 435,408 205,408 92,240"
          fill="none"
          stroke="#c81e28"
          strokeWidth="18"
          filter="url(#pes-hex-blur)"
        />

        {/* 6 individual red hexagon border lines drawing around the emblem */}
        <g className="pes-intro-hex-lines" fill="none" stroke="#e0303a" strokeWidth="3.5" strokeLinecap="round">
          <line className="pes-hex-seg" x1="205" y1="72" x2="435" y2="72" />
          <line className="pes-hex-seg" x1="435" y1="72" x2="548" y2="240" />
          <line className="pes-hex-seg" x1="548" y1="240" x2="435" y2="408" />
          <line className="pes-hex-seg" x1="435" y1="408" x2="205" y2="408" />
          <line className="pes-hex-seg" x1="205" y1="408" x2="92" y2="240" />
          <line className="pes-hex-seg" x1="92" y1="240" x2="205" y2="72" />
        </g>

        {/* Expanding white hexagon flash wipe */}
        <polygon
          className="pes-intro-hex-flash"
          points="205,72 435,72 548,240 435,408 205,408 92,240"
          fill="#ffffff"
          filter="url(#pes-flash-blur)"
        />
      </svg>

      {/* Center emblem: the Masyudha.DEV portfolio logo */}
      <div className="pes-intro-emblem">
        <Image
          className="pes-intro-logo"
          src={LOGO_SRC}
          alt=""
          width={1200}
          height={426}
          unoptimized
        />
      </div>

      {/* Fullscreen white flash peak */}
      <div className="pes-intro-whitewash" />
    </div>
  );
}
