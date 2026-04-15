import Placeholder from './Placeholder';
import Icon from '../ui/Icon';
import type { SlideProps } from './index';

const caps = [
  { icon: 'brain' as const, title: 'Trend Prediction', line: 'Social + POS + runway → what sells next' },
  { icon: 'sparkle' as const, title: 'Design-to-Delivery AI', line: 'Trend → design → production-ready in hours' },
  { icon: 'eye' as const, title: 'Visual Catalog AI', line: 'Auto-tag, categorize, enrich product images' },
  { icon: 'rupee' as const, title: 'Dynamic Pricing', line: 'Real-time optimization by demand + inventory' },
];
const infra = [
  { icon: 'network' as const, label: 'Supplier Mgmt' },
  { icon: 'dashboard' as const, label: 'Order Engine' },
  { icon: 'shield' as const, label: 'Credit Scoring' },
  { icon: 'cycle' as const, label: 'ERP · Tally/Zoho' },
];

export default function Slide05_AIEngine(props: SlideProps) {
  return (
    <Placeholder
      {...props}
      label="04 · AI & Tech Engine"
      headline={<>Purpose-built AI for <span className="gold-text">apparel.</span></>}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-4 lg:col-span-8">
          {caps.map((c) => (
            <div key={c.title} className="card">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-100/60 text-gold-600">
                <Icon name={c.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{c.title}</h3>
              <p className="mt-1 text-sm text-ink-muted">{c.line}</p>
            </div>
          ))}
        </div>
        <div className="lg:col-span-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-bronze-700">Platform infra</p>
          <div className="mt-3 space-y-2">
            {infra.map((i) => (
              <div key={i.label} className="flex items-center gap-3 rounded-xl border border-bronze/15 bg-white/70 px-4 py-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-bronze-50 text-bronze-700">
                  <Icon name={i.icon} className="h-4 w-4" />
                </span>
                <span className="text-sm text-ink">{i.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Placeholder>
  );
}
