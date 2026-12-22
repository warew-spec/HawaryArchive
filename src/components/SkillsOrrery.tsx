import { useEffect, useRef, useState } from 'react';
import { museumAudio } from '../audio/museumAudio';
import { SKILLS, type SkillItem } from '../data/projects';
import { IconArrowLeft, IconArrowRight } from './Icons';

interface SkillsOrreryProps {
  active: boolean;
  visible: boolean;
  onOpenSkill: (idx: number) => void;
  onActiveSkillChange?: (idx: number) => void;
}

const CALIBRATION_LEVELS: Record<SkillItem['id'], number> = {
  frontend: 11,
  backend: 10,
  database: 10,
  erp: 9,
  motion: 10,
  ai: 10,
};

function AstrolabeIcon({ icon }: { icon: SkillItem['icon'] }) {
  switch (icon) {
    case 'frontend':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 'backend':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="6.5" rx="2" />
          <rect x="3" y="13.5" width="18" height="6.5" rx="2" />
          <line x1="7" y1="7.25" x2="7.01" y2="7.25" />
          <line x1="7" y1="16.75" x2="7.01" y2="16.75" />
        </svg>
      );
    case 'database':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5.5" rx="8.5" ry="3" />
          <path d="M20.5 12c0 1.66-3.8 3-8.5 3s-8.5-1.34-8.5-3" />
          <path d="M3.5 5.5v13c0 1.66 3.8 3 8.5 3s8.5-1.34 8.5-3v-13" />
        </svg>
      );
    case 'erp':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
        </svg>
      );
    case 'motion':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.5L3.5 7.2v9.6L12 21.5l8.5-4.7V7.2L12 2.5z" />
          <polyline points="3.5 7.2 12 12 20.5 7.2" />
          <line x1="12" y1="21.5" x2="12" y2="12" />
        </svg>
      );
    case 'ai':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l2.2 5.9L20 11.2l-5.8 2.2L12 19.5l-2.2-6.1L4 11.2l5.8-2.3L12 3z" />
        </svg>
      );
  }
}

function shortestAngleDelta(from: number, to: number): number {
  let delta = ((to - from) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
  if (delta < -Math.PI) delta += Math.PI * 2;
  return delta;
}

function cubicPoint(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number
): [number, number] {
  const mt = 1 - t;
  const x =
    mt * mt * mt * p0[0] +
    3 * mt * mt * t * p1[0] +
    3 * mt * t * t * p2[0] +
    t * t * t * p3[0];
  const y =
    mt * mt * mt * p0[1] +
    3 * mt * mt * t * p1[1] +
    3 * mt * t * t * p2[1] +
    t * t * t * p3[1];
  return [x, y];
}

export function SkillsOrrery({
  active,
  visible,
  onOpenSkill,
  onActiveSkillChange,
}: SkillsOrreryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const mountedSkillRef = useRef(false);
  activeIdxRef.current = activeIdx;

  useEffect(() => {
    onActiveSkillChange?.(activeIdx);
    if (!mountedSkillRef.current) {
      mountedSkillRef.current = true;
      return;
    }
    museumAudio.playOrreryTick();
  }, [activeIdx, onActiveSkillChange]);

  const activeRef = useRef(active);
  activeRef.current = active;

  const stageRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const beamAngleRef = useRef(-Math.PI / 2);
  const tiltRef = useRef({ x: 0, y: 0 });
  const targetTiltRef = useRef({ x: 0, y: 0 });

  // Keyboard navigation while Chapter II is active
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        setActiveIdx((prev) => (prev + 1) % SKILLS.length);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        setActiveIdx((prev) => (prev - 1 + SKILLS.length) % SKILLS.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  // Pointer-driven 3D gyroscope tilt (pure GPU transform, zero React re-renders)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onMove = (e: PointerEvent) => {
      if (!activeRef.current) {
        targetTiltRef.current.x = 0;
        targetTiltRef.current.y = 0;
        return;
      }
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetTiltRef.current.y = nx * 11;
      targetTiltRef.current.x = ny * -9;
    };

    const onLeave = () => {
      targetTiltRef.current.x = 0;
      targetTiltRef.current.y = 0;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // 60fps Horological Astrolabe Canvas & damped gyroscope loop
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = 560;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setupCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    setupCanvas();
    window.addEventListener('resize', setupCanvas);

    const sparks = Array.from({ length: 18 }, (_, i) => ({
      angle: (i / 18) * Math.PI * 2,
      radiusOffset: (i % 3) * 14 - 14,
      speed: (i % 2 === 0 ? 1 : -1) * (0.08 + (i % 5) * 0.025),
      size: 0.9 + (i % 3) * 0.55,
      alpha: 0.25 + (i % 4) * 0.14,
    }));

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const render = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        rafId = requestAnimationFrame(render);
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      if (!prefersReduced) elapsed += dt;

      // Smooth 3D gyroscope tilt on .orrery-rig
      const tiltAlpha = 1 - Math.exp(-6.5 * dt);
      tiltRef.current.x += (targetTiltRef.current.x - tiltRef.current.x) * tiltAlpha;
      tiltRef.current.y += (targetTiltRef.current.y - tiltRef.current.y) * tiltAlpha;
      if (rigRef.current) {
        rigRef.current.style.transform = `perspective(1100px) rotateX(${tiltRef.current.x.toFixed(
          2
        )}deg) rotateY(${tiltRef.current.y.toFixed(2)}deg)`;
      }

      // Spring-interpolate lock-on beam toward active skill node angle
      const targetAngle = (activeIdxRef.current / SKILLS.length) * Math.PI * 2 - Math.PI / 2;
      const beamAlpha = 1 - Math.exp(-7.5 * dt);
      beamAngleRef.current += shortestAngleDelta(beamAngleRef.current, targetAngle) * beamAlpha;
      const lockAngle = beamAngleRef.current;

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const orbitR = 212;

      // Soft warm ambient halo behind the astrolabe
      const backHalo = ctx.createRadialGradient(cx, cy, 24, cx, cy, 265);
      backHalo.addColorStop(0, 'rgba(233, 194, 122, 0.14)');
      backHalo.addColorStop(0.42, 'rgba(130, 28, 34, 0.12)');
      backHalo.addColorStop(1, 'rgba(18, 3, 5, 0)');
      ctx.fillStyle = backHalo;
      ctx.beginPath();
      ctx.arc(cx, cy, 265, 0, Math.PI * 2);
      ctx.fill();

      // Luminous rotating optical lock-on sector wedge
      ctx.save();
      const wedgeSpread = 0.28;
      const wedgeGrad = ctx.createRadialGradient(cx, cy, 52, cx, cy, orbitR + 48);
      wedgeGrad.addColorStop(0, 'rgba(255, 228, 168, 0.24)');
      wedgeGrad.addColorStop(0.55, 'rgba(233, 194, 122, 0.11)');
      wedgeGrad.addColorStop(1, 'rgba(233, 194, 122, 0)');
      ctx.fillStyle = wedgeGrad;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, orbitR + 48, lockAngle - wedgeSpread, lockAngle + wedgeSpread);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Ring 1 (Outer): Precision-engraved 72-tick degree dial slowly rotating clockwise
      const outerR = 252;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(elapsed * 0.045);

      ctx.strokeStyle = 'rgba(233, 194, 122, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, outerR, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const isMajor = i % 6 === 0;
        const isMid = i % 3 === 0;
        const inner = isMajor ? outerR - 12 : isMid ? outerR - 7 : outerR - 4;
        ctx.strokeStyle = isMajor
          ? 'rgba(255, 226, 168, 0.62)'
          : isMid
            ? 'rgba(233, 194, 122, 0.34)'
            : 'rgba(233, 194, 122, 0.18)';
        ctx.lineWidth = isMajor ? 1.4 : 0.85;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
        ctx.lineTo(Math.cos(a) * outerR, Math.sin(a) * outerR);
        ctx.stroke();
      }
      ctx.restore();

      // Ring 2 (Middle Orbital Track): Dashed brass ring rotating counter-clockwise
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-elapsed * 0.075);
      ctx.strokeStyle = 'rgba(233, 194, 122, 0.26)';
      ctx.lineWidth = 1.1;
      ctx.setLineDash([7, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, orbitR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Ring 3 (Inner): Sweeping split astrolabe arcs
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(elapsed * 0.14);
      ctx.strokeStyle = 'rgba(255, 232, 186, 0.38)';
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 3; i++) {
        const start = (i * Math.PI * 2) / 3;
        ctx.beginPath();
        ctx.arc(0, 0, 128, start + 0.18, start + 1.42);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(233, 194, 122, 0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, 114, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Fine reticle arc highlighting the active lock-on angle
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 232, 178, 0.85)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx, cy, orbitR + 28, lockAngle - 0.14, lockAngle + 0.14);
      ctx.stroke();
      ctx.restore();

      // Dynamic cubic-bezier energy filaments connecting core to all 6 orbital Skill nodes
      for (let i = 0; i < SKILLS.length; i++) {
        const isCurrent = i === activeIdxRef.current;
        const ang = (i / SKILLS.length) * Math.PI * 2 - Math.PI / 2;
        const startR = 66;
        const endR = orbitR - 30;
        const p0: [number, number] = [cx + Math.cos(ang) * startR, cy + Math.sin(ang) * startR];
        const p3: [number, number] = [cx + Math.cos(ang) * endR, cy + Math.sin(ang) * endR];

        const wave = Math.sin(elapsed * 1.1 + i * 1.3) * (isCurrent ? 18 : 10);
        const perp = ang + Math.PI / 2;
        const p1: [number, number] = [
          cx + Math.cos(ang) * 116 + Math.cos(perp) * wave,
          cy + Math.sin(ang) * 116 + Math.sin(perp) * wave,
        ];
        const p2: [number, number] = [
          cx + Math.cos(ang) * 158 - Math.cos(perp) * (wave * 0.7),
          cy + Math.sin(ang) * 158 - Math.sin(perp) * (wave * 0.7),
        ];

        ctx.strokeStyle = isCurrent
          ? 'rgba(255, 228, 166, 0.76)'
          : 'rgba(233, 194, 122, 0.18)';
        ctx.lineWidth = isCurrent ? 1.8 : 1;
        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
        ctx.stroke();

        // Traveling golden light pulses along the active filament
        if (isCurrent && !prefersReduced) {
          for (let k = 0; k < 2; k++) {
            const pt = (elapsed * 0.85 + k * 0.5) % 1;
            const [px, py] = cubicPoint(p0, p1, p2, p3, pt);
            const pulseGlow = ctx.createRadialGradient(px, py, 0.5, px, py, 10);
            pulseGlow.addColorStop(0, 'rgba(255, 250, 232, 0.95)');
            pulseGlow.addColorStop(0.45, 'rgba(233, 194, 122, 0.45)');
            pulseGlow.addColorStop(1, 'rgba(233, 194, 122, 0)');
            ctx.fillStyle = pulseGlow;
            ctx.beginPath();
            ctx.arc(px, py, 10, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Delicate orbiting calibration sparks along outer rim
      for (const s of sparks) {
        const a = s.angle + elapsed * s.speed;
        const r = outerR - 22 + s.radiusOffset;
        const sx = cx + Math.cos(a) * r;
        const sy = cy + Math.sin(a) * r;
        ctx.fillStyle = `rgba(255, 232, 184, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', setupCanvas);
    };
  }, [visible]);

  const activeSkill = SKILLS[activeIdx];
  const level = CALIBRATION_LEVELS[activeSkill.id] ?? 10;

  return (
    <div className="orrery-layout">
      {/* Left/Center-Left: Interactive 3D Horological Astrolabe */}
      <div ref={stageRef} className="orrery-stage">
        <div ref={rigRef} className="orrery-rig">
          <canvas ref={canvasRef} className="orrery-canvas" aria-hidden="true" />

          {/* Central Sculpted Obsidian-Gold Medallion */}
          <div className="orrery-core" aria-hidden="true">
            <div className="orrery-core-ring" />
            <span className="orrery-core-icon">
              <AstrolabeIcon icon={activeSkill.icon} />
            </span>
            <span className="orrery-core-index">{activeSkill.index}</span>
          </div>

          {/* 6 Interactive Orbital Skill Medallions */}
          {SKILLS.map((skill, idx) => {
            const angleDeg = (idx / SKILLS.length) * 360 - 90;
            const isCurrent = idx === activeIdx;

            return (
              <button
                key={skill.id}
                type="button"
                className={`orrery-node ${isCurrent ? 'is-active' : ''}`}
                style={{ '--node-angle': `${angleDeg}deg` } as React.CSSProperties}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => {
                  if (idx === activeIdx) {
                    onOpenSkill(idx);
                  } else {
                    setActiveIdx(idx);
                  }
                }}
                aria-label={`${skill.index} ${skill.title} — ${isCurrent ? 'open skill dossier' : 'select skill'}`}
                aria-pressed={isCurrent}
              >
                <span className="orrery-node-jewel">
                  <span className="orrery-node-icon">
                    <AstrolabeIcon icon={skill.icon} />
                  </span>
                </span>
                <span className="orrery-node-meta">
                  <span className="orrery-node-num">{skill.index}</span>
                  <span className="orrery-node-label">{skill.title}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Borderless Architectural Museum Dossier */}
      <div className="orrery-dossier">
        <div className="orrery-dossier-top">
          <div className="orrery-odometer" aria-hidden="true">
            <span className="orrery-odometer-digit">0</span>
            <span className="orrery-odometer-roller">
              <span
                className="orrery-odometer-track"
                style={{ transform: `translate3d(0, ${-activeIdx}em, 0)` }}
              >
                {SKILLS.map((s) => (
                  <span key={s.id} className="orrery-odometer-digit">
                    {s.index.slice(1)}
                  </span>
                ))}
              </span>
            </span>
          </div>
          <span className="orrery-category">{activeSkill.category.toUpperCase()}</span>
        </div>

        {/* Persistent stacked zero-blink crossfade title & summary */}
        <div className="orrery-slide-stack orrery-title-stack">
          {SKILLS.map((skill, idx) => (
            <h2
              key={skill.id}
              className={`orrery-title-slide ${idx === activeIdx ? 'is-active' : ''}`}
              aria-hidden={idx !== activeIdx}
            >
              {skill.title}
            </h2>
          ))}
        </div>

        <div className="orrery-slide-stack orrery-summary-stack">
          {SKILLS.map((skill, idx) => (
            <p
              key={skill.id}
              className={`orrery-summary-slide ${idx === activeIdx ? 'is-active' : ''}`}
              aria-hidden={idx !== activeIdx}
            >
              {skill.summary}
            </p>
          ))}
        </div>

        {/* 12-Tick Horological Brass Precision Depth Gauge */}
        <div className="orrery-gauge-block">
          <div className="orrery-gauge-meta">
            <span>CALIBRATION DEPTH</span>
            <span>{level}/12</span>
          </div>
          <div className="orrery-gauge" aria-label={`Skill depth ${level} of 12`}>
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className={`orrery-tick ${i < level ? 'is-lit' : ''}`} />
            ))}
          </div>
        </div>

        {/* Core Tooling Pills */}
        <div className="orrery-tools" aria-label="Core stack">
          {activeSkill.tools.map((tool) => (
            <span key={tool} className="orrery-tool-pill">
              {tool}
            </span>
          ))}
        </div>

        {/* Controls Row */}
        <div className="orrery-actions">
          <button
            type="button"
            className="cta-primary"
            onClick={() => onOpenSkill(activeIdx)}
          >
            <span>Inspect Full Dossier</span>
            <IconArrowRight size={13} />
          </button>

          <div className="orrery-step-group" role="group" aria-label="Cycle skills">
            <button
              type="button"
              className="orrery-step-btn"
              aria-label="Previous skill"
              onClick={() => setActiveIdx((prev) => (prev - 1 + SKILLS.length) % SKILLS.length)}
            >
              <IconArrowLeft size={14} />
            </button>
            <button
              type="button"
              className="orrery-step-btn"
              aria-label="Next skill"
              onClick={() => setActiveIdx((prev) => (prev + 1) % SKILLS.length)}
            >
              <IconArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
