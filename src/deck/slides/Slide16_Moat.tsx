import Placeholder from './Placeholder';
import Icon from '../ui/Icon';
import type { SlideProps } from './index';

const moats = [
  { icon: 'flywheel' as const, title: 'Data Flywheel', line: 'Every order trains better AI → attracts users → more data' },
  { icon: 'network' as const, title: 'Network Effects', line: 'More retailers ↔ more suppliers ↔ better assortment' },
  { icon: 'lock' as const, title: 'Credit Lock-In', line: 'Active credit lines + guaranteed payments = high switching cost' },
  { icon: 'factory' as const, title: 'Vertical Integration', line: 'Manufacturing + design = cost + speed advantage' },
];

export default function Slide16_Moat(props: SlideProps) {
  return (
    <Placeholder
      {...props}
      label="15 · Moat"
      headline={<>Gets stronger with <span className="gold-text">every transaction.</span></>}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {moats.map((m) => (
          <div key={m.title} className="card">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-100/60 text-gold-600">
                <Icon name={m.icon} className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-bold text-ink">{m.title}</h3>
            </div>
            <p className="mt-3 text-sm text-ink-muted">{m.line}</p>
          </div>
        ))}
      </div>
    </Placeholder>
  );
}
