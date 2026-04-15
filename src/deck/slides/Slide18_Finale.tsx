import SlideFrame from '../ui/SlideFrame';
import { Pill } from '../ui/Primitives';
import type { SlideProps } from './index';

/**
 * THE REVEAL — threads converge and the brand name itself appears to be woven
 * from gold fiber. We stack three text layers to get a luminous, textured feel:
 *   1. a wide blurred gold shadow for glow
 *   2. a woven-gradient fill (the `.thread-text` utility)
 *   3. a tight stroke for "fiber edge"
 */
export default function Slide18_Finale({ number, total }: SlideProps) {
  return (
    <SlideFrame number={number} total={total} label="The Reveal" tone="ivory">
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center text-center">
        <Pill tone="gold">Urban Global · 2026</Pill>

        <div className="relative mt-10">
          {/* Blurred glow layer */}
          <h1 className="absolute inset-0 select-none font-display text-[72px] font-extrabold tracking-tight text-gold-400/35 blur-[18px] sm:text-[112px] md:text-[160px]">
            URBAN&nbsp;GLOBAL
          </h1>
          {/* Woven fill layer */}
          <h1 className="relative font-display text-[72px] font-extrabold tracking-tight thread-text sm:text-[112px] md:text-[160px]">
            URBAN&nbsp;GLOBAL
          </h1>
          {/* Subtle fiber edge */}
          <h1
            className="pointer-events-none absolute inset-0 font-display text-[72px] font-extrabold tracking-tight sm:text-[112px] md:text-[160px]"
            style={{
              WebkitTextStroke: '0.7px rgba(110,76,37,0.55)',
              color: 'transparent',
            }}
          >
            URBAN&nbsp;GLOBAL
          </h1>
        </div>

        {/* Woven underline — fabric cradle */}
        <svg viewBox="0 0 600 40" className="mt-6 h-6 w-[420px] sm:w-[520px]">
          <defs>
            <linearGradient id="s18-uline" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#BC8D2C" stopOpacity="0" />
              <stop offset="0.5" stopColor="#BC8D2C" stopOpacity="1" />
              <stop offset="1" stopColor="#BC8D2C" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M10 20 C 120 0, 220 40, 300 20 S 480 0, 590 20"
            stroke="url(#s18-uline)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M10 20 C 120 0, 220 40, 300 20 S 480 0, 590 20"
            stroke="#F6E7B8"
            strokeWidth="0.7"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="2 10"
            opacity="0.7"
          />
        </svg>

        <p className="mt-10 max-w-2xl font-display text-2xl font-light italic text-ink-soft sm:text-3xl">
          "Let's weave India's apparel future."
        </p>

        <div className="mt-12 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-bronze/20 bg-white/70 px-4 py-3 text-left">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-bronze-700">Email</p>
            <p className="mt-1 font-semibold text-ink">hello@urbanglobal.in</p>
          </div>
          <div className="rounded-xl border border-bronze/20 bg-white/70 px-4 py-3 text-left">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-bronze-700">Phone</p>
            <p className="mt-1 font-semibold text-ink">+91 · ask for intro</p>
          </div>
          <div className="rounded-xl border border-bronze/20 bg-white/70 px-4 py-3 text-left">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-bronze-700">Stage</p>
            <p className="mt-1 font-semibold text-ink">Seed · 2026</p>
          </div>
        </div>

        <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.32em] text-ink-muted">
          Confidential — For Investor Use Only
        </p>
      </div>
    </SlideFrame>
  );
}
