import SlideFrame from '../ui/SlideFrame';
import { Pill } from '../ui/Primitives';
import type { SlideProps } from './index';

type PlaceholderProps = SlideProps & {
  label: string;
  headline: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  tone?: 'paper' | 'ivory' | 'deep';
  pillTone?: 'gold' | 'bronze' | 'clay' | 'ivory';
};

/**
 * Consistent layout shell for slides — typography, thread motif and
 * cream-palette chrome are all shared from here.
 */
export default function Placeholder({
  number,
  total,
  label,
  headline,
  lead,
  children,
  tone = 'paper',
  pillTone = 'gold',
}: PlaceholderProps) {
  return (
    <SlideFrame number={number} total={total} label={label} tone={tone}>
      <div className="relative z-10 flex flex-1 flex-col justify-between">
        <div className="max-w-4xl">
          <Pill tone={pillTone}>{label}</Pill>
          <h2 className="mt-5 font-display text-5xl font-extrabold leading-[1.02] sm:text-6xl text-ink">
            {headline}
          </h2>
          {lead && <p className="mt-5 max-w-2xl font-display text-lg font-light text-ink-muted">{lead}</p>}
        </div>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </SlideFrame>
  );
}
