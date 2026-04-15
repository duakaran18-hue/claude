import Placeholder from './Placeholder';
import Icon from '../ui/Icon';
import type { SlideProps } from './index';

const allocation = [
  { pct: 35, label: 'Supply Expansion', sub: '500+ suppliers · QC infra', color: '#BC8D2C', icon: 'network' as const },
  { pct: 25, label: 'Credit Layer', sub: 'BNPL book · underwriting', color: '#A35C36', icon: 'shield' as const },
  { pct: 20, label: 'Showrooms', sub: '5–8 phygital hubs', color: '#D4A843', icon: 'shop' as const },
  { pct: 20, label: 'Team & Tech', sub: 'AI, product, GTM', color: '#6E4C25', icon: 'brain' as const },
];

/** Donut chart built as stacked SVG arcs so it matches the paper aesthetic. */
function Donut() {
  const R = 90;
  const C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <svg viewBox="0 0 240 240" className="h-64 w-64">
      <circle cx="120" cy="120" r={R} fill="none" stroke="#E4D9C1" strokeWidth="30" />
      {allocation.map((a) => {
        const len = (a.pct / 100) * C;
        const el = (
          <circle
            key={a.label}
            cx="120"
            cy="120"
            r={R}
            fill="none"
            stroke={a.color}
            strokeWidth="30"
            strokeDasharray={`${len} ${C - len}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 120 120)"
            strokeLinecap="butt"
          />
        );
        offset += len;
        return el;
      })}
      <text x="120" y="118" textAnchor="middle" className="fill-bronze-700 font-display text-[20px] font-bold">Use of</text>
      <text x="120" y="144" textAnchor="middle" className="fill-bronze-700 font-display text-[20px] font-bold">Funds</text>
    </svg>
  );
}

export default function Slide15_Capital(props: SlideProps) {
  return (
    <Placeholder
      {...props}
      label="14 · Capital Deployment"
      headline={<>How we <span className="gold-text">deploy capital.</span></>}
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="flex justify-center lg:col-span-5">
          <Donut />
        </div>
        <div className="space-y-3 lg:col-span-7">
          {allocation.map((a) => (
            <div key={a.label} className="flex items-center gap-4 rounded-2xl border border-bronze/15 bg-white/70 px-5 py-4 shadow-soft">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-cream"
                style={{ background: a.color }}
              >
                <Icon name={a.icon} className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <p className="font-display text-lg font-bold text-ink">{a.label}</p>
                <p className="text-sm text-ink-muted">{a.sub}</p>
              </div>
              <p className="font-display text-3xl font-extrabold gold-text">{a.pct}%</p>
            </div>
          ))}
        </div>
      </div>
    </Placeholder>
  );
}
