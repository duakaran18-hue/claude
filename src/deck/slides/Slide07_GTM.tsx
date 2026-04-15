import Placeholder from './Placeholder';
import Icon from '../ui/Icon';
import { AtmosphericTile } from '../ui/Primitives';
import type { SlideProps } from './index';

const phases = [
  { icon: 'sewing' as const, title: 'Phase 1 · Field', sub: 'Samples + WhatsApp selling', seed: 'fabric', tint: 'bg-bronze-50 text-bronze-700' },
  { icon: 'shop' as const, title: 'Phase 2 · Showroom', sub: 'Hub showrooms for touch-trust', seed: 'showroom', tint: 'bg-gold-100/60 text-gold-600' },
  { icon: 'mobile' as const, title: 'Phase 3 · Digital', sub: 'Mobile app · scale repeat orders', seed: 'd2c', tint: 'bg-clay-400/20 text-clay-600' },
];

export default function Slide07_GTM(props: SlideProps) {
  return (
    <Placeholder
      {...props}
      label="06 · Phygital GTM"
      headline={<>Start human. <span className="gold-text">Scale digital.</span></>}
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {phases.map((p, i) => (
          <div key={p.title} className="card relative overflow-hidden">
            <div className="absolute inset-0 opacity-30"><AtmosphericTile seed={p.seed} className="h-full w-full rounded-none" /></div>
            <div className="relative">
              <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${p.tint}`}>
                <Icon name={p.icon} className="h-5 w-5" />
              </span>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.28em] text-ink-muted">Step {i + 1}</p>
              <h3 className="mt-1 font-display text-xl font-bold text-ink">{p.title}</h3>
              <p className="mt-1 text-sm text-ink-muted">{p.sub}</p>
            </div>
          </div>
        ))}
      </div>
      {/* progress bar */}
      <div className="mt-8 flex items-center gap-3">
        {[1, 2, 3].map((n, i) => (
          <div key={n} className="flex flex-1 items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-xs font-bold text-cream">{n}</span>
            {i < 2 && <div className="h-0.5 flex-1 bg-gradient-to-r from-gold-500 to-gold-400/30" />}
          </div>
        ))}
      </div>
    </Placeholder>
  );
}
