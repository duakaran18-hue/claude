import type { ReactNode } from 'react';

type SlideFrameProps = {
  number: number;
  total: number;
  label?: string;
  tone?: 'paper' | 'ivory' | 'deep';
  children: ReactNode;
  className?: string;
};

/**
 * Cream paper-stock slide frame. Three tonal variants:
 *  - paper: the default cream palette
 *  - ivory: brightest — for hero / finale slides
 *  - deep:  dusty sepia — for dramatic slides (problem, vision)
 */
export default function SlideFrame({
  number,
  total,
  label,
  tone = 'paper',
  children,
  className = '',
}: SlideFrameProps) {
  const bg =
    tone === 'ivory'
      ? 'bg-cream-50'
      : tone === 'deep'
      ? 'bg-cream-300'
      : 'paper';

  return (
    <div className={`slide noise relative ${bg} text-ink ${className}`}>
      {/* Subtle paper grid */}
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-60" />

      {/* Slide chrome */}
      <div className="relative z-10 flex items-center justify-between px-10 pt-6 sm:px-14 md:px-20 text-ink/60">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-bronze-700">
            Urban Global
          </span>
          <span className="divider-gold" />
          {label && (
            <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-gold-600">
              {label}
            </span>
          )}
        </div>
        <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-bronze-700">
          {String(number).padStart(2, '0')}
          <span className="mx-2 opacity-40">/</span>
          {String(total).padStart(2, '0')}
        </div>
      </div>

      {/* Slide body */}
      <div className="relative z-10 flex flex-1 flex-col slide-pad pt-6">{children}</div>

      {/* Footer tag */}
      <div className="relative z-10 flex items-center justify-between px-10 pb-6 sm:px-14 md:px-20 text-ink/50">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Confidential · 2026</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Seed Round</span>
      </div>
    </div>
  );
}
