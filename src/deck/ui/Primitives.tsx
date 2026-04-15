import type { ReactNode } from 'react';

export function StatCard({
  value,
  label,
  sub,
}: {
  value: ReactNode;
  label: ReactNode;
  sub?: ReactNode;
}) {
  return (
    <div className="card">
      <p className="font-display text-4xl font-extrabold gold-text sm:text-5xl">{value}</p>
      <p className="mt-2 font-semibold text-ink">{label}</p>
      {sub && <p className="mt-1 text-sm text-ink-muted">{sub}</p>}
    </div>
  );
}

export function HeroNumber({
  value,
  className = '',
}: {
  value: string;
  className?: string;
}) {
  return (
    <div className={`relative inline-block ${className}`}>
      <span className="hero-num gold-text font-extrabold tracking-tight">{value}</span>
      <span className="absolute inset-0 hero-num font-extrabold tracking-tight text-gold-400/20 blur-2xl">
        {value}
      </span>
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function DividerGold({ className = '' }: { className?: string }) {
  return <span className={`divider-gold ${className}`} />;
}

/** Pills — warm tones on cream */
export function Pill({
  children,
  tone = 'gold',
}: {
  children: ReactNode;
  tone?: 'gold' | 'bronze' | 'clay' | 'ivory';
}) {
  const map: Record<string, string> = {
    gold: 'border-gold-400/50 text-gold-600 bg-gold-100/50',
    bronze: 'border-bronze/30 text-bronze-700 bg-bronze-50',
    clay: 'border-clay/40 text-clay-600 bg-clay-400/10',
    ivory: 'border-bronze/15 text-bronze-700 bg-white/70',
  };
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] ${map[tone]}`}
    >
      {children}
    </span>
  );
}

/** Fabric weave pattern (subtle) */
export function WeavePattern({ className = '', density = 28 }: { className?: string; density?: number }) {
  return (
    <svg
      aria-hidden
      className={`pointer-events-none ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id="weave-p" width={100 / density} height={100 / density} patternUnits="userSpaceOnUse">
          <path d={`M0 ${50 / density} L${100 / density} ${50 / density}`} stroke="rgba(110,76,37,0.14)" strokeWidth="0.2" />
          <path d={`M${50 / density} 0 L${50 / density} ${100 / density}`} stroke="rgba(188,141,44,0.14)" strokeWidth="0.2" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill="url(#weave-p)" />
    </svg>
  );
}

/**
 * Atmospheric textile tile — generates a premium, photograph-feeling gradient
 * composition using the warm cream/bronze/gold palette. Used as image stand-ins.
 */
export function AtmosphericTile({
  seed = 'default',
  label,
  className = '',
}: {
  seed?: string;
  label?: string;
  className?: string;
}) {
  const palettes: Record<string, string[]> = {
    market:    ['#F0E2C6', '#C99A5C', '#8B6434', '#422B14'],
    factory:   ['#E4D9C1', '#C9A97B', '#6E4C25', '#2E1E0E'],
    fabric:    ['#F6E7B8', '#D4A843', '#A35C36', '#422B14'],
    runway:    ['#EFE8D9', '#C87A52', '#803F1F', '#2E1E0E'],
    map:       ['#EFE8D9', '#D6C6A3', '#A98250', '#6E4C25'],
    d2c:       ['#F6E7B8', '#E8C27A', '#A35C36', '#422B14'],
    cotton:    ['#FBFAF6', '#EFE8D9', '#C9A97B', '#6E4C25'],
    showroom:  ['#F0E2C6', '#D6C6A3', '#8B6434', '#2E1E0E'],
    logistics: ['#EFE8D9', '#D4A843', '#6E4C25', '#2E1E0E'],
    retail:    ['#F6E7B8', '#C87A52', '#803F1F', '#422B14'],
    default:   ['#F6F1E8', '#D6C6A3', '#BC8D2C', '#6E4C25'],
  };
  const c = palettes[seed] ?? palettes.default;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl ring-1 ring-bronze/15 ${className}`}
      style={{
        background:
          `radial-gradient(60% 60% at 20% 20%, ${c[0]}, transparent 60%),` +
          `radial-gradient(55% 55% at 80% 30%, ${c[1]}BB, transparent 55%),` +
          `radial-gradient(70% 70% at 60% 85%, ${c[2]}AA, transparent 55%),` +
          `linear-gradient(135deg, ${c[1]} 0%, ${c[3]} 100%)`,
      }}
    >
      {/* woven fabric texture */}
      <div
        className="absolute inset-0 mix-blend-overlay opacity-55"
        style={{
          backgroundImage:
            `repeating-linear-gradient(45deg, rgba(255,255,255,0.25) 0 1px, transparent 1px 6px),` +
            `repeating-linear-gradient(-45deg, rgba(46,30,14,0.22) 0 1px, transparent 1px 7px)`,
        }}
      />
      {label && (
        <div className="absolute bottom-3 left-3 rounded-full bg-cream/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-700 backdrop-blur-sm">
          {label}
        </div>
      )}
    </div>
  );
}
