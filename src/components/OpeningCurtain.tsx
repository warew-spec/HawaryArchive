import { useEffect, useState } from 'react';

type CurtainPhase = 'closed' | 'parting' | 'done';

export function OpeningCurtain() {
  const [phase, setPhase] = useState<CurtainPhase>('closed');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const tPart = window.setTimeout(() => setPhase('parting'), 400);
      const tDone = window.setTimeout(() => setPhase('done'), 750);
      return () => {
        window.clearTimeout(tPart);
        window.clearTimeout(tDone);
      };
    }

    const tPart = window.setTimeout(() => setPhase('parting'), 1350);
    const tDone = window.setTimeout(() => setPhase('done'), 3150);

    return () => {
      window.clearTimeout(tPart);
      window.clearTimeout(tDone);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`opening-velvet ${phase === 'parting' ? 'is-parting' : ''}`}
      aria-hidden={phase === 'parting'}
      role="status"
      aria-label="Opening Hawary Archive"
    >
      {/* Left Plush Crimson Velvet Curtain */}
      <div className="velvet-drape velvet-drape--left">
        <div className="velvet-pleats" />
        <div className="velvet-trim velvet-trim--left" />
      </div>

      {/* Right Plush Crimson Velvet Curtain */}
      <div className="velvet-drape velvet-drape--right">
        <div className="velvet-pleats" />
        <div className="velvet-trim velvet-trim--right" />
      </div>

      {/* Sweeping Warm Tungsten Gallery Spotlights */}
      <div className="velvet-spotlights" aria-hidden="true">
        <div className="velvet-spot velvet-spot--left" />
        <div className="velvet-spot velvet-spot--right" />
        <div className="velvet-spot velvet-spot--center" />
      </div>

      {/* Entrance Museum Placard */}
      <div className="opening-placard">
        <span className="opening-kicker">PRIVATE EXHIBITION</span>
        <span className="opening-title">HAWARY ARCHIVE</span>
      </div>
    </div>
  );
}
