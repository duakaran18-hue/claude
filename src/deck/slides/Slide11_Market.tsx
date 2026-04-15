import Placeholder from './Placeholder';
import type { SlideProps } from './index';

const tiers = [
  { label: 'TAM', stat: '₹8–9 LCr', sub: "India's total apparel market", width: 'w-full', bg: 'bg-bronze-50' },
  { label: 'SAM', stat: '₹2–3 LCr', sub: 'B2B wholesale addressable', width: 'w-4/5', bg: 'bg-gold-100/60' },
  { label: 'SOM', stat: '₹5–10k Cr', sub: 'Achievable in 5–7 years', width: 'w-3/5', bg: 'bg-gold-200/70' },
];

export default function Slide11_Market(props: SlideProps) {
  return (
    <Placeholder
      {...props}
      label="10 · Market Opportunity"
      headline={<>Massive. Fragmented. <span className="gold-text">Ours to win.</span></>}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          {tiers.map((t) => (
            <div
              key={t.label}
              className={`${t.width} ${t.bg} mx-auto flex items-center justify-between rounded-2xl border border-bronze/20 px-6 py-5 shadow-soft`}
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-bronze-700">{t.label}</p>
                <p className="mt-2 font-display text-4xl font-extrabold bronze-text">{t.stat}</p>
                <p className="mt-1 text-sm text-ink-muted">{t.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <aside className="lg:col-span-4">
          <div className="card">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold-600">Category tailwind</p>
            <p className="mt-3 font-display text-3xl font-extrabold gold-text">$50B → $80B</p>
            <p className="mt-1 text-sm text-ink-muted">Unbranded wholesale · India · 5-year window</p>
            <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-cream-300">
              <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-gold-400 to-gold-600" />
            </div>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-ink-muted">CAGR ≈ 10%+</p>
          </div>
        </aside>
      </div>
    </Placeholder>
  );
}
