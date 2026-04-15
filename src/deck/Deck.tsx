import { useCallback, useEffect, useMemo, useState } from 'react';
import Thread from './Thread';
import { threadPaths } from './threadPaths';
import { slides } from './slides';

export default function Deck() {
  const [index, setIndex] = useState<number>(() => {
    const hash = Number(window.location.hash.replace('#', ''));
    if (!Number.isNaN(hash) && hash >= 1 && hash <= slides.length) return hash - 1;
    return 0;
  });
  const [helpOpen, setHelpOpen] = useState(false);

  const total = slides.length;

  const go = useCallback(
    (i: number) => {
      const next = Math.max(0, Math.min(total - 1, i));
      setIndex(next);
      window.history.replaceState(null, '', `#${next + 1}`);
    },
    [total],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        go(index + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        go(index - 1);
      } else if (e.key === 'Home') {
        go(0);
      } else if (e.key === 'End') {
        go(total - 1);
      } else if (e.key === '?') {
        setHelpOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, go, total]);

  useEffect(() => {
    const onHash = () => {
      const h = Number(window.location.hash.replace('#', ''));
      if (!Number.isNaN(h) && h >= 1 && h <= total) setIndex(h - 1);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [total]);

  const SlideComp = slides[index].component;
  const threadPath = useMemo(() => threadPaths[index], [index]);

  return (
    <div className="relative flex h-screen w-screen flex-col bg-cream-100 text-ink">
      {/* Slide stage */}
      <div className="relative flex-1 overflow-hidden">
        {/* Persistent thread layer (sits behind the slide content) */}
        <div className="absolute inset-0">
          <Thread path={threadPath} slideKey={index} />
        </div>

        {/* Slide */}
        <div
          key={index}
          className="absolute inset-0 animate-fade-up"
          style={{ animationDuration: '0.65s' }}
        >
          <SlideComp number={index + 1} total={total} />
        </div>
      </div>

      {/* Progress rail */}
      <div className="relative z-20 border-t border-bronze/15 bg-cream-50/90 px-4 py-3 backdrop-blur sm:px-8">
        <div className="mx-auto flex max-w-[1280px] items-center gap-4">
          <button
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className="btn-nav"
            aria-label="Previous slide"
            title="Previous (←)"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="flex flex-1 items-center gap-1">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => go(i)}
                className={`group relative flex-1 overflow-hidden rounded-full transition-all ${
                  i === index ? 'h-1.5' : 'h-[3px] hover:h-1'
                }`}
                aria-label={`Go to slide ${i + 1}: ${s.title}`}
                title={`${i + 1}. ${s.title}`}
              >
                <span
                  className={`block h-full w-full rounded-full ${
                    i < index
                      ? 'bg-gold-500/80'
                      : i === index
                      ? 'bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600/60'
                      : 'bg-bronze/15 group-hover:bg-bronze/30'
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            onClick={() => go(index + 1)}
            disabled={index === total - 1}
            className="btn-nav"
            aria-label="Next slide"
            title="Next (→)"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="hidden items-center gap-2 border-l border-bronze/20 pl-4 sm:flex">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-bronze-700">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span className="hidden font-mono text-[11px] tracking-[0.18em] text-gold-600 md:inline">
              {slides[index].title}
            </span>
          </div>

          <button
            onClick={() => setHelpOpen((o) => !o)}
            className="btn-nav"
            aria-label="Keyboard help"
            title="Help (?)"
          >
            <span className="font-mono text-xs">?</span>
          </button>
        </div>
      </div>

      {helpOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-bronze-900/40 p-6 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-bronze/20 bg-cream-50 p-6 shadow-lifted">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-ink">Deck navigation</h3>
              <button onClick={() => setHelpOpen(false)} className="btn-nav">✕</button>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-ink/80">
              <li><span className="font-mono text-gold-600">→ / Space</span> — Next slide</li>
              <li><span className="font-mono text-gold-600">←</span> — Previous slide</li>
              <li><span className="font-mono text-gold-600">Home / End</span> — First / Last</li>
              <li><span className="font-mono text-gold-600">?</span> — Toggle this help</li>
              <li><span className="font-mono text-gold-600">Click</span> a dot to jump</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
