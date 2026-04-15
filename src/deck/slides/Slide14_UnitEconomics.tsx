import Placeholder from './Placeholder';
import type { SlideProps } from './index';

const steps = [
  { label: 'Avg Order Value', value: '₹50k', tint: 'bg-bronze-50 text-bronze-700 border-bronze/20' },
  { label: 'Gross Margin', value: '₹6k', pct: '~12%', tint: 'bg-gold-100/60 text-gold-600 border-gold-400/30' },
  { label: 'Operating Cost', value: '₹2k', pct: '~4%', tint: 'bg-cream-200 text-ink border-bronze/15' },
  { label: 'Net Contribution', value: '₹4k', pct: '~8%', hero: true },
];

export default function Slide14_UnitEconomics(props: SlideProps) {
  return (
    <Placeholder
      {...props}
      label="13 · Unit Economics"
      headline={<>Profitable from <span className="gold-text">order one.</span></>}
      lead="Credit income adds an additional 1–2% to contribution."
    >
      <div className="grid gap-3 lg:grid-cols-4">
        {steps.map((s, i) => (
          <div
            key={s.label}
            className={`relative rounded-2xl border p-5 shadow-soft ${
              s.hero
                ? 'border-gold-500/70 bg-gradient-to-br from-gold-100 to-gold-200 shadow-glow'
                : s.tint
            }`}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] opacity-70">
              Step {i + 1}
            </p>
            <p className={`mt-4 font-display text-5xl font-extrabold leading-none ${s.hero ? 'gold-text' : ''}`}>
              {s.value}
            </p>
            {s.pct && (
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.26em] opacity-70">{s.pct}</p>
            )}
            <p className={`mt-4 font-display text-sm font-bold ${s.hero ? 'text-bronze-700' : ''}`}>
              {s.label}
            </p>
            {i < steps.length - 1 && (
              <span className="pointer-events-none absolute right-[-12px] top-1/2 hidden h-0 w-0 -translate-y-1/2 border-y-[12px] border-l-[14px] border-y-transparent border-l-bronze/40 lg:block" />
            )}
          </div>
        ))}
      </div>
    </Placeholder>
  );
}
