import SlideFrame from '../ui/SlideFrame';
import { AtmosphericTile, Pill } from '../ui/Primitives';
import type { SlideProps } from './index';

/** A spinning spool — slowly unwinding gold thread. */
function SpoolGIF() {
  return (
    <div className="relative flex items-center gap-3">
      <div className="relative h-14 w-14 animate-spin-slow">
        <svg viewBox="0 0 60 60" className="h-full w-full">
          <defs>
            <linearGradient id="s1-spool" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#D4A843" />
              <stop offset="1" stopColor="#6E4C25" />
            </linearGradient>
          </defs>
          <circle cx="30" cy="30" r="24" stroke="url(#s1-spool)" strokeWidth="2" fill="none" opacity="0.7" />
          <circle cx="30" cy="30" r="14" stroke="url(#s1-spool)" strokeWidth="2" fill="none" opacity="0.9" />
          <circle cx="30" cy="30" r="4" fill="#BC8D2C" />
          <path d="M30 6 L30 14" stroke="#BC8D2C" strokeWidth="2" strokeLinecap="round" />
          <path d="M6 30 L14 30" stroke="#BC8D2C" strokeWidth="2" strokeLinecap="round" />
          <path d="M30 54 L30 46" stroke="#BC8D2C" strokeWidth="2" strokeLinecap="round" />
          <path d="M54 30 L46 30" stroke="#BC8D2C" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <div className="leading-tight">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold-600">Unwinding</p>
        <p className="text-sm text-ink-muted">a new thread in Indian retail</p>
      </div>
    </div>
  );
}

export default function Slide01_Title({ number, total }: SlideProps) {
  return (
    <SlideFrame number={number} total={total} label="Cover" tone="ivory">
      {/* Atmospheric textile tile, softened into background */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <AtmosphericTile seed="market" className="h-full w-full rounded-none" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cream-50 via-cream-50/70 to-transparent" />

      <div className="relative z-10 flex flex-1 flex-col justify-between">
        <div className="flex items-center gap-3">
          <Pill tone="gold">Seed Round · 2026</Pill>
          <Pill tone="ivory">Investor Deck</Pill>
        </div>

        <div className="max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-gold-600">Urban Global</p>
          <h1 className="mt-4 font-display text-[64px] font-extrabold leading-[0.95] tracking-tight sm:text-[96px] md:text-[128px]">
            <span className="block bronze-text">Urban</span>
            <span className="block gold-text">Global</span>
          </h1>
          <div className="mt-8 h-px w-36 bg-gradient-to-r from-gold-500 via-gold-400/60 to-transparent" />
          <p className="mt-6 max-w-2xl font-display text-xl font-light tracking-wide text-ink-soft sm:text-2xl md:text-3xl">
            The AI-first B2B platform for India's apparel ecosystem.
          </p>
          <p className="mt-3 font-mono text-sm uppercase tracking-[0.32em] text-gold-600">
            Design to Delivery <span className="mx-2 text-bronze/40">·</span> Wholesale Marketplace
          </p>
        </div>

        <div className="flex items-end justify-between gap-6">
          <SpoolGIF />
          <div className="hidden text-right font-mono text-[10px] uppercase tracking-[0.28em] text-ink-muted sm:block">
            <p>Prepared for institutional investors</p>
            <p className="mt-1 text-gold-600">hello@urbanglobal.in</p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
