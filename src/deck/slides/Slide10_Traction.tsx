import SlideFrame from '../ui/SlideFrame';
import Icon from '../ui/Icon';
import { Pill } from '../ui/Primitives';
import type { SlideProps } from './index';

const metrics = [
  { icon: 'cycle' as const, label: 'Repeat buyers', sub: 'Across all segments' },
  { icon: 'chart' as const, label: 'Supplier base', sub: 'Growing, verified' },
  { icon: 'tag' as const, label: 'Menswear · Womenswear · Kids', sub: 'Live categories' },
];

export default function Slide10_Traction({ number, total }: SlideProps) {
  return (
    <SlideFrame number={number} total={total} label="09 · Traction" tone="ivory">
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center text-center">
        <Pill tone="gold">Already working</Pill>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.32em] text-bronze-700">
          FY revenue · and climbing
        </p>

        <div className="relative mt-6 shine">
          <h2 className="hero-num gold-text font-extrabold tracking-tight">₹11 Cr</h2>
          <span className="absolute inset-0 hero-num font-extrabold tracking-tight text-gold-400/25 blur-3xl">
            ₹11 Cr
          </span>
        </div>

        <p className="mt-6 max-w-xl font-display text-xl font-light text-ink-soft">
          VMart · V2 · The Souled Store —{' '}
          <span className="font-semibold text-ink">already onboard.</span>
        </p>

        <div className="mt-10 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          {metrics.map((m) => (
            <div key={m.label} className="card text-left">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gold-100/60 text-gold-600">
                <Icon name={m.icon} className="h-4 w-4" />
              </span>
              <p className="mt-3 font-display font-bold text-ink">{m.label}</p>
              <p className="text-xs text-ink-muted">{m.sub}</p>
            </div>
          ))}
        </div>

        {/* Faux client logos */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 opacity-80">
          {['VMart', 'V2', 'The Souled Store'].map((n) => (
            <span
              key={n}
              className="rounded-full border border-bronze/20 bg-white/70 px-4 py-1.5 font-display text-sm font-bold tracking-wide text-bronze-700"
            >
              {n}
            </span>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
