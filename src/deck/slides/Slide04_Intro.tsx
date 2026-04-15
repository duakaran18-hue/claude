import SlideFrame from '../ui/SlideFrame';
import Icon from '../ui/Icon';
import { Pill } from '../ui/Primitives';
import type { SlideProps } from './index';

const pillars = [
  {
    icon: 'factory' as const,
    label: 'Manufacturing Access',
    line: 'Direct factory partnerships. Fewer layers, better pricing.',
    accent: 'text-clay-600 border-clay/40 bg-clay-400/10',
  },
  {
    icon: 'sparkle' as const,
    label: 'AI-Led Design',
    line: 'Trend intelligence → production-ready collections.',
    accent: 'text-gold-600 border-gold-400/50 bg-gold-100/50',
  },
  {
    icon: 'network' as const,
    label: 'Aggregated Supply',
    line: 'Factory + wholesaler inventory — unified.',
    accent: 'text-bronze-700 border-bronze/30 bg-bronze-50',
  },
];

export default function Slide04_Intro({ number, total }: SlideProps) {
  return (
    <SlideFrame number={number} total={total} label="03 · Introducing">
      <div className="relative z-10 max-w-4xl">
        <Pill tone="gold">Urban Global</Pill>
        <h2 className="mt-5 font-display text-5xl font-extrabold leading-[1.02] sm:text-6xl text-ink">
          One platform. <span className="gold-text">Three engines.</span>
        </h2>
        <p className="mt-4 max-w-xl font-display text-lg font-light text-ink-muted">
          Powered by AI. Built for India.
        </p>
      </div>

      <div className="relative z-10 mt-auto grid gap-8 lg:grid-cols-12">
        {/* Product mockup — cream card with bronze chrome */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-bronze/20 bg-cream-50 p-5 shadow-soft">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.26em] text-bronze-700">
              <span>urbanglobal.app</span>
              <span className="flex items-center gap-1 text-gold-600">
                <span className="dot bg-gold-500 animate-pulse-soft" /> Live
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {['#A35C36', '#BC8D2C', '#6E4C25', '#D6C6A3', '#D4A843', '#8B6434'].map((c) => (
                <div
                  key={c}
                  className="aspect-[3/4] rounded-md ring-1 ring-bronze/10"
                  style={{ background: `linear-gradient(160deg, ${c}, ${c}55)` }}
                />
              ))}
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between rounded-md bg-cream-200/60 px-3 py-2 text-xs">
                <span className="text-ink-soft">AW'26 drop · menswear</span>
                <span className="text-gold-600 font-semibold">42 SKUs</span>
              </div>
              <div className="flex items-center justify-between rounded-md bg-cream-200/60 px-3 py-2 text-xs">
                <span className="text-ink-soft">Supplier match</span>
                <span className="text-bronze-700 font-semibold">Tirupur · 3 factories</span>
              </div>
              <div className="flex items-center justify-between rounded-md bg-cream-200/60 px-3 py-2 text-xs">
                <span className="text-ink-soft">Go-live</span>
                <span className="text-ink font-semibold">T + 26 days</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:col-span-7">
          {pillars.map((p, i) => (
            <article key={p.label} className="card relative">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-ink-faint">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${p.accent}`}>
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">{p.label}</h3>
                  <p className="text-sm text-ink-muted">{p.line}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
