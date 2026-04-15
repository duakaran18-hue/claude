import Placeholder from './Placeholder';
import Icon from '../ui/Icon';
import { AtmosphericTile } from '../ui/Primitives';
import type { SlideProps } from './index';

const stages = [
  { icon: 'mobile' as const, title: 'Retailer orders', sub: 'App · showroom · field', seed: 'retail' },
  { icon: 'dashboard' as const, title: 'Platform orchestrates', sub: 'Aggregate · price · QC', seed: 'map' },
  { icon: 'factory' as const, title: 'Supplier fulfills', sub: 'Factory or wholesaler', seed: 'factory' },
  { icon: 'truck' as const, title: 'Delivered + paid', sub: 'Logistics · guaranteed', seed: 'logistics' },
];

export default function Slide06_HowItWorks(props: SlideProps) {
  return (
    <Placeholder
      {...props}
      label="05 · How It Works"
      headline={<>End-to-end in <span className="gold-text">one thread.</span></>}
    >
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stages.map((s, i) => (
          <div key={s.title} className="card relative overflow-hidden">
            <div className="absolute inset-0 opacity-30"><AtmosphericTile seed={s.seed} className="h-full w-full rounded-none" /></div>
            <div className="relative">
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold-600">Step {i + 1}</span>
              <span className="mt-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cream-200 text-gold-600">
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-ink">{s.title}</h3>
              <p className="mt-1 text-xs text-ink-muted">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 space-y-2 text-xs font-mono uppercase tracking-[0.2em] text-ink-muted">
        <div className="flex items-center gap-2"><span className="dot bg-bronze-500" /> Ready Stock: Retailer → Platform → Wholesaler → Delivery</div>
        <div className="flex items-center gap-2"><span className="dot bg-clay-500" /> MTO: Brand → Platform (design) → Factory → Production → Delivery</div>
      </div>
    </Placeholder>
  );
}
