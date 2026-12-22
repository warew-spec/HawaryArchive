import { useEffect, useState } from 'react';

type CurtainPhase = 'intro' | 'parting' | 'done';

export function OpeningCurtain() {
  const [phase, setPhase] = useState<CurtainPhase>('intro');
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPercent(100);
      const tPart = window.setTimeout(() => setPhase('parting'), 400);
      const tDone = window.setTimeout(() => setPhase('done'), 700);
      return () => {
        window.clearTimeout(tPart);
        window.clearTimeout(tDone);
      };
    }

    const start = performance.now();
    const countDur = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / countDur);
      const eased = 1 - Math.pow(1 - t, 3);
      setPercent(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const tPart = window.setTimeout(() => setPhase('parting'), 1150);
    const tDone = window.setTimeout(() => setPhase('done'), 1950);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(tPart);
      window.clearTimeout(tDone);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`opening-curtain ${phase === 'parting' ? 'is-parting' : ''}`}
      aria-hidden={phase === 'parting'}
      role="status"
      aria-label="Opening Hawary Archive"
    >
      <div className="opening-panel opening-panel--top" />
      <div className="opening-panel opening-panel--bottom" />
      <div className="opening-seam" />

      <div className="opening-center">
        <span className="opening-kicker">HWY · ARCHIVE · 2026</span>
        <div className="opening-title-mask">
          <span className="opening-title">HAWARY ARCHIVE</span>
        </div>
        <span className="opening-counter">{String(percent).padStart(2, '0')}%</span>
      </div>
    </div>
  );
}
