import SlideFrame from '../ui/SlideFrame';
import Icon from '../ui/Icon';
import { Pill, WeavePattern } from '../ui/Primitives';
import type { SlideProps } from './index';

const phases = [
  { icon: 'network' as const, title: 'Sourcing', line: "Build India's most trusted B2B apparel sourcing platform" },
  { icon: 'factory' as const, title: 'Manufacturing', line: 'Vertically integrate design-to-delivery for every brand' },
  { icon: 'shield' as const, title: 'Credit & Fintech', line: 'Underwrite the entire apparel supply chain' },
];

export default function Slide17_Vision({ number, total }: SlideProps) {
  return (
    <SlideFrame number={number} total={total} label="16 · Vision" tone="deep">
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <WeavePattern className="h-full w-full" density={60} />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-between">
        <div className="max-w-4xl">
          <Pill tone="gold">The endgame</Pill>
          <h2 className="mt-5 font-display text-5xl font-extrabold leading-[1.02] sm:text-6xl text-ink">
            From thread to <span className="gold-text">fabric.</span>
          </h2>
          <p className="mt-5 max-w-2xl font-display text-lg font-light text-ink-soft">
            Strands converge. A single platform becomes the country's apparel infrastructure.
          </p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {phases.map((p, i) => (
            <div key={p.title} className="card">
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold-600">
                Phase {i + 1}
              </span>
              <div className="mt-3 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-bronze-50 text-bronze-700">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-ink">{p.title}</h3>
              </div>
              <p className="mt-3 text-sm text-ink-muted">{p.line}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-3xl font-display text-2xl font-bold gold-text sm:text-3xl">
          Become the infrastructure layer India's apparel industry runs on.
        </p>
      </div>
    </SlideFrame>
  );
}
