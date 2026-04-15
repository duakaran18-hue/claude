import SlideFrame from '../ui/SlideFrame';
import Icon from '../ui/Icon';
import { AtmosphericTile, Pill } from '../ui/Primitives';
import type { SlideProps } from './index';

const problems = [
  { icon: 'plug' as const, label: '95% Offline', sub: 'No digital rails' },
  { icon: 'blindfold' as const, label: 'Zero Price Transparency', sub: 'Margin arbitrage everywhere' },
  { icon: 'chart' as const, label: '$50B → $80B', sub: 'Unbranded wholesale · 5 yrs' },
];

export default function Slide02_Problem({ number, total }: SlideProps) {
  return (
    <SlideFrame number={number} total={total} label="01 · The Problem" tone="deep">
      <div className="relative z-10 grid flex-1 gap-10 lg:grid-cols-12">
        {/* Split panel visuals */}
        <div className="lg:col-span-5">
          <div className="grid h-full gap-4">
            <AtmosphericTile seed="market" label="Gandhi Nagar · Delhi wholesale" className="h-40" />
            <AtmosphericTile seed="retail" label="Tier-2 retailer · overwhelmed" className="h-40" />
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <Pill tone="clay">The broken loop</Pill>
            <h2 className="mt-5 font-display text-5xl font-extrabold leading-[1.02] sm:text-6xl text-ink">
              ₹8–9 <span className="gold-text">Lakh Crore</span> market.
              <br />
              <span className="text-bronze/70">Still broken.</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {problems.map((p) => (
              <div key={p.label} className="card">
                <div className="flex items-center gap-2">
                  <span className="dot bg-clay-500" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-clay-600">
                    Pain point
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-clay-400/15 text-clay-600">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <p className="font-display text-lg font-bold text-ink">{p.label}</p>
                </div>
                <p className="mt-2 text-sm text-ink-muted">{p.sub}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-xl font-display text-lg font-light text-ink-soft">
            Wholesalers <span className="text-ink">can't scale assortment.</span>{' '}
            Retailers <span className="text-ink">waste days sourcing.</span>
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}
