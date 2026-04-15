import Placeholder from './Placeholder';
import Icon from '../ui/Icon';
import type { SlideProps } from './index';

const streams = [
  { icon: 'factory' as const, pct: '15–30%', title: 'Manufacturing', sub: 'In-house production · vertical integration' },
  { icon: 'cycle' as const, pct: '8–15%', title: 'Sourcing Commission', sub: 'Marketplace take-rate per transaction' },
  { icon: 'coin' as const, pct: '1.5–3%', unit: '/ month', title: 'Credit Spread', sub: 'BNPL spread on select retailers' },
];

export default function Slide09_BusinessModel(props: SlideProps) {
  return (
    <Placeholder
      {...props}
      label="08 · Business Model"
      headline={<>Multiple <span className="gold-text">margin engines.</span></>}
      lead="+ Logistics margin on every order."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {streams.map((s) => (
          <div key={s.title} className="card relative flex flex-col">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-100/60 text-gold-600">
              <Icon name={s.icon} className="h-5 w-5" />
            </span>
            <p className="mt-6 font-display text-6xl font-extrabold gold-text leading-none">{s.pct}</p>
            {s.unit && <p className="mt-1 font-mono text-xs uppercase tracking-[0.3em] text-ink-muted">{s.unit}</p>}
            <h3 className="mt-6 font-display text-xl font-bold text-ink">{s.title}</h3>
            <p className="mt-1 text-sm text-ink-muted">{s.sub}</p>
          </div>
        ))}
      </div>
    </Placeholder>
  );
}
