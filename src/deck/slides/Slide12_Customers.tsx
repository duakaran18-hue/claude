import Placeholder from './Placeholder';
import Icon from '../ui/Icon';
import { AtmosphericTile } from '../ui/Primitives';
import type { SlideProps } from './index';

const segments = [
  { icon: 'shop' as const, title: 'Retailers', line: 'Tier 2/3 multi-brand · regional chains', tag: 'Our volume engine', seed: 'retail' },
  { icon: 'sparkle' as const, title: 'D2C Brands', line: 'Need design + manufacturing + speed', tag: 'Our AI engine', seed: 'd2c' },
  { icon: 'factory' as const, title: 'Value Chain Brands', line: 'Private labels · bulk sourcing', tag: 'Our scale engine', seed: 'factory' },
];

export default function Slide12_Customers(props: SlideProps) {
  return (
    <Placeholder
      {...props}
      label="11 · Customers"
      headline={<>Three segments. <span className="gold-text">One platform.</span></>}
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {segments.map((s) => (
          <div key={s.title} className="card relative overflow-hidden">
            <div className="absolute inset-0 opacity-30"><AtmosphericTile seed={s.seed} className="h-full w-full rounded-none" /></div>
            <div className="relative">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-gold-600 shadow-soft">
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-ink">{s.title}</h3>
              <p className="mt-1 text-sm text-ink-muted">{s.line}</p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-100/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-gold-600">
                {s.tag}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Placeholder>
  );
}
