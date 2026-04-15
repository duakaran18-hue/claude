import { useEffect, useRef } from 'react';

/**
 * The persistent Golden Thread that runs through every slide.
 * Each slide provides a unique SVG path — the thread animates from the previous
 * path to the new one on slide change, giving the deck a single, continuous motif.
 *
 * The thread is drawn with three layers:
 *  - a soft outer glow (wide stroke, low opacity, gold)
 *  - the main fiber (thin gold gradient stroke)
 *  - a subtle highlight (ivory, narrow, dashed — catches "light")
 */

export type ThreadPath = {
  d: string;
  // optional visual hints
  dash?: string;
  opacity?: number;
  // for slides where the thread transforms into fabric or letters
  variant?: 'line' | 'tangle' | 'weave' | 'braid' | 'spool';
};

type ThreadProps = {
  path: ThreadPath;
  slideKey: string | number;
};

export default function Thread({ path, slideKey }: ThreadProps) {
  const mainRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    const length = el.getTotalLength();
    el.style.strokeDasharray = `${length}`;
    el.style.strokeDashoffset = `${length}`;
    // force reflow
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    el.getBoundingClientRect();
    el.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(0.77, 0, 0.175, 1)';
    el.style.strokeDashoffset = '0';
  }, [slideKey, path.d]);

  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
    >
      <defs>
        <linearGradient id="thread-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D4A843" />
          <stop offset="45%" stopColor="#8B6434" />
          <stop offset="100%" stopColor="#422B14" />
        </linearGradient>
        <linearGradient id="thread-gold-soft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#BC8D2C" stopOpacity="0" />
          <stop offset="50%" stopColor="#BC8D2C" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#BC8D2C" stopOpacity="0" />
        </linearGradient>
        <filter id="thread-glow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="thread-glow-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* Soft outer glow — warm halo */}
      <path
        d={path.d}
        stroke="url(#thread-gold-soft)"
        strokeWidth={12}
        strokeLinecap="round"
        fill="none"
        opacity={0.45}
        filter="url(#thread-glow-soft)"
      />

      {/* Shadow fiber — gives the thread depth on cream */}
      <path
        d={path.d}
        stroke="#422B14"
        strokeWidth={2.6}
        strokeLinecap="round"
        fill="none"
        opacity={0.18}
        transform="translate(0.8,1)"
      />

      {/* Main fiber — rich gold→bronze gradient */}
      <path
        ref={mainRef}
        d={path.d}
        stroke="url(#thread-gold)"
        strokeWidth={2.2}
        strokeLinecap="round"
        fill="none"
        filter="url(#thread-glow)"
        opacity={path.opacity ?? 0.95}
      />

      {/* Highlight fiber — bright gold catches the "light" */}
      <path
        d={path.d}
        stroke="#F6E7B8"
        strokeWidth={0.8}
        strokeLinecap="round"
        strokeDasharray={path.dash ?? '3 18'}
        fill="none"
        opacity={0.85}
      />
    </svg>
  );
}
