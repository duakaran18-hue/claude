import Placeholder from './Placeholder';
import Icon from '../ui/Icon';
import type { SlideProps } from './index';

const layers = [
  { icon: 'eye' as const, name: 'Discovery', line: 'Curated catalog · AI search · trend match', width: 'w-[60%]' },
  { icon: 'rupee' as const, name: 'Pricing', line: 'Standardized · transparent · benchmarked', width: 'w-[72%]' },
  { icon: 'network' as const, name: 'Supply', line: 'QC-graded vendors · order aggregation', width: 'w-[86%]' },
  { icon: 'shield' as const, name: 'Credit', line: 'BNPL · working capital · txn-backed underwriting', width: 'w-full' },
];

export default function Slide08_Layers(props: SlideProps) {
  return (
    <Placeholder
      {...props}
      label="07 · What We Control"
      headline={<>Four layers. <span className="gold-text">One lock-in.</span></>}
      lead="Credit = the biggest moat. It controls both sides of the market."
    >
      <div className="space-y-3">
        {layers.map((l, i) => (
          <div
            key={l.name}
            className={`${l.width} flex items-center gap-4 rounded-2xl border border-bronze/15 px-5 py-4 shadow-soft`}
            style={{
              background: `linear-gradient(90deg, rgba(188,141,44, ${0.08 + i * 0.05}) 0%, rgba(110,76,37,${0.05 + i * 0.03}) 100%)`,
            }}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-muted">0{i + 1}</span>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-gold-600 shadow-soft">
              <Icon name={l.icon} className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="font-display text-lg font-bold text-ink">{l.name}</p>
              <p className="text-sm text-ink-muted">{l.line}</p>
            </div>
            {i === 3 && (
              <span className="rounded-full border border-gold-400/40 bg-gold-100/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.28em] text-gold-600">
                Moat
              </span>
            )}
          </div>
        ))}
      </div>
    </Placeholder>
  );
}
