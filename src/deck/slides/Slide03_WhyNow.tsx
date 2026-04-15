import SlideFrame from '../ui/SlideFrame';
import Icon from '../ui/Icon';
import { AtmosphericTile, Pill } from '../ui/Primitives';
import type { SlideProps } from './index';

const cards = [
  {
    label: 'Retail boom',
    stat: '50M+',
    unit: 'sq ft / year',
    icon: 'shop' as const,
    seed: 'retail',
    sub: 'New organized retail coming online annually',
  },
  {
    label: '5,000+ D2C brands',
    stat: '5,000+',
    unit: 'all need sourcing',
    icon: 'sparkle' as const,
    seed: 'd2c',
    sub: 'Instagram-first labels hungry for supply',
  },
  {
    label: 'Global mfg clusters',
    stat: '7',
    unit: 'cluster cities',
    icon: 'mapPin' as const,
    seed: 'map',
    sub: 'Surat · Tirupur · Delhi NCR · Jaipur · Ludhiana · Bengaluru · Ahmedabad',
  },
  {
    label: 'No dominant player',
    stat: 'Greenfield',
    unit: 'winner-take-most',
    icon: 'trophy' as const,
    seed: 'runway',
    sub: 'Fragmented — no category king exists yet',
  },
];

export default function Slide03_WhyNow({ number, total }: SlideProps) {
  return (
    <SlideFrame number={number} total={total} label="02 · Why Now">
      <div className="relative z-10 max-w-3xl">
        <Pill tone="bronze">Market timing</Pill>
        <h2 className="mt-5 font-display text-5xl font-extrabold leading-[1.02] sm:text-6xl text-ink">
          The window is <span className="gold-text">wide open.</span>
        </h2>
      </div>

      <div className="relative z-10 mt-auto grid grid-cols-2 gap-4 pt-10 lg:grid-cols-4">
        {cards.map((c) => (
          <article key={c.label} className="card relative overflow-hidden">
            <div className="absolute inset-0 opacity-30">
              <AtmosphericTile seed={c.seed} className="h-full w-full rounded-none" />
            </div>
            <div className="relative">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gold-100/60 text-gold-600">
                  <Icon name={c.icon} className="h-4 w-4" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-700">
                  {c.label}
                </span>
              </div>
              <p className="mt-6 font-display text-4xl font-extrabold bronze-text">{c.stat}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold-600">{c.unit}</p>
              <p className="mt-4 text-sm text-ink-muted">{c.sub}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="relative z-10 mt-8 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-mono uppercase tracking-[0.26em] text-ink-muted">Active clusters</span>
        <div className="flex flex-1 flex-wrap items-center gap-2">
          {['Surat', 'Tirupur', 'Delhi NCR', 'Jaipur', 'Ludhiana', 'Bengaluru', 'Ahmedabad'].map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-100/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-gold-600"
            >
              <span className="dot bg-gold-500 animate-pulse-soft" />
              {c}
            </span>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
