import Placeholder from './Placeholder';
import type { SlideProps } from './index';

const milestones = [
  { year: 'Y1', rev: '₹50 Cr', sub: '1–2 cities · prove unit economics' },
  { year: 'Y2', rev: '₹300 Cr', sub: '5 cities · launch credit layer' },
  { year: 'Y3', rev: '₹700 Cr', sub: '10+ cities · mfg at scale' },
  { year: 'Y4+', rev: '₹3,000 Cr', sub: 'National · full-stack · IPO-track' },
];

export default function Slide13_Roadmap(props: SlideProps) {
  return (
    <Placeholder
      {...props}
      label="12 · Roadmap"
      headline={<>The path to <span className="gold-text">₹3,000 Cr.</span></>}
    >
      <div className="relative">
        <div className="absolute left-0 right-0 top-[38px] h-0.5 bg-gradient-to-r from-bronze/30 via-gold-400 to-gold-600" />
        <div className="relative grid gap-4 lg:grid-cols-4">
          {milestones.map((m, i) => (
            <div key={m.year} className="relative">
              <div className="flex flex-col items-center">
                <span className="flex h-[76px] w-[76px] items-center justify-center rounded-full border-2 border-gold-500 bg-cream-50 font-display text-lg font-extrabold text-bronze-700 shadow-soft">
                  {m.year}
                </span>
                <div className="mt-5 w-full rounded-2xl border border-bronze/15 bg-white/80 p-4 text-center shadow-soft">
                  <p className="font-display text-3xl font-extrabold gold-text leading-none">{m.rev}</p>
                  <p className="mt-2 text-xs text-ink-muted">{m.sub}</p>
                </div>
              </div>
              {i < milestones.length - 1 && (
                <div className="absolute right-[-8px] top-[34px] hidden h-2 w-2 rotate-45 bg-gold-500 lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </Placeholder>
  );
}
