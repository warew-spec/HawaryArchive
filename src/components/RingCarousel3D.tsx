import { useEffect, useMemo, useRef, useState } from 'react';
import { museumAudio } from '../audio/museumAudio';
import { PROJECTS, RING_PLATES } from '../data/projects';
import { IconArrowLeft, IconArrowRight } from './Icons';

interface RingCarousel3DProps {
  interactive: boolean;
  scrollSweepProgressRef: React.MutableRefObject<number>;
  activeProjectIndex: number;
  onActiveProjectChange: (idx: number) => void;
  onOpenProject: (idx: number) => void;
}

function normalizeDeg(deg: number): number {
  let d = ((deg % 360) + 360) % 360;
  if (d > 180) d -= 360;
  return d;
}

export function RingCarousel3D({
  interactive,
  scrollSweepProgressRef,
  activeProjectIndex,
  onActiveProjectChange,
  onOpenProject,
}: RingCarousel3DProps) {
  const rotorRef = useRef<HTMLDivElement>(null);
  const streakRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const floorShadowRef = useRef<HTMLDivElement>(null);
  const hudControlsRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);
  const frontSpotRef = useRef<HTMLDivElement>(null);
  const plateRefs = useRef<(HTMLElement | null)[]>([]);
  const frontRefs = useRef<(HTMLDivElement | null)[]>([]);
  const backRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shadeRefs = useRef<(HTMLDivElement | null)[]>([]);

  const targetAngleRef = useRef(0);
  const currentAngleRef = useRef(0);
  const cursorVelRef = useRef(0);
  const targetCursorVelRef = useRef(0);
  const lastTimeRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartAngleRef = useRef(0);
  const lastActiveRef = useRef(activeProjectIndex);
  const hoveredSlotRef = useRef<number | null>(null);
  const smoothPRef = useRef(scrollSweepProgressRef.current);
  const touchSwipeRef = useRef<{
    x: number;
    y: number;
    startAngle: number;
    locked: 'none' | 'x' | 'y';
  }>({ x: 0, y: 0, startAngle: 0, locked: 'none' });

  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null);
  const [radius, setRadius] = useState(560);
  const mountedProjectRef = useRef(false);

  useEffect(() => {
    if (!mountedProjectRef.current) {
      mountedProjectRef.current = true;
      return;
    }
    if (interactive) {
      museumAudio.playRingStep();
    }
  }, [activeProjectIndex, interactive]);

  hoveredSlotRef.current = hoveredSlot;

  const featuredSlots = useMemo(
    () =>
      RING_PLATES.filter((p) => p.project !== undefined).map((p) => ({
        angleDeg: p.angleDeg,
        projectIndex: PROJECTS.findIndex((pr) => pr.id === p.project!.id),
      })),
    []
  );

  // Responsive ring radius (18 slots = 20deg spacing) so laptop mockups stay crisp on mobile, tablet & desktop
  useEffect(() => {
    const updateRadius = () => {
      const vw = window.innerWidth;
      if (vw < 640) {
        setRadius(Math.round(Math.max(210, vw * 0.58)));
      } else if (vw < 1024) {
        setRadius(Math.round(Math.max(330, vw * 0.46)));
      } else {
        setRadius(Math.round(Math.min(640, Math.max(440, vw * 0.44))));
      }
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  const focusProject = (idx: number) => {
    const targetSlot = featuredSlots.find((s) => s.projectIndex === idx);
    if (!targetSlot) return;
    const desired = -targetSlot.angleDeg;
    const diff = normalizeDeg(desired - targetAngleRef.current);
    targetAngleRef.current += diff;
  };

  // Delta-time normalized inertia + GPU-composited fade + hysteresis HUD switching
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    lastTimeRef.current = 0;

    const tick = (now: number) => {
      const dt = lastTimeRef.current
        ? Math.min(0.05, Math.max(0.001, (now - lastTimeRef.current) / 1000))
        : 1 / 60;
      lastTimeRef.current = now;

      const desiredVel =
        !interactive || hoveredSlotRef.current !== null || isDraggingRef.current
          ? 0
          : targetCursorVelRef.current;
      const velAlpha = 1 - Math.exp(-7 * dt);
      cursorVelRef.current += (desiredVel - cursorVelRef.current) * velAlpha;

      if (Math.abs(cursorVelRef.current) > 0.002) {
        targetAngleRef.current += cursorVelRef.current * (dt * 60);
      }

      const prevAngle = currentAngleRef.current;
      const posAlpha = 1 - Math.exp(-6.8 * dt);
      currentAngleRef.current += (targetAngleRef.current - currentAngleRef.current) * posAlpha;
      const angularSpeed = Math.abs(currentAngleRef.current - prevAngle) / (dt * 60);

      const rawP = scrollSweepProgressRef.current;
      const pAlpha = 1 - Math.exp(-11 * dt);
      smoothPRef.current += (rawP - smoothPRef.current) * pAlpha;
      const p = smoothPRef.current;

      // Stage 1 (0.46 -> 0.70): Compact 6-project miniature ring rises smoothly from bottom-center -> dead-center
      const riseRaw = Math.min(1, Math.max(0, (p - 0.46) / 0.24));
      const riseEased = riseRaw * riseRaw * riseRaw * (riseRaw * (riseRaw * 6 - 15) + 10);
      const rotorY = (1 - riseEased) * 260;

      // Stage 2 (0.66 -> 0.90): Overlapping smooth expansion from dead-center outward to full Chapter III radius
      const expandRaw = Math.min(1, Math.max(0, (p - 0.66) / 0.24));
      const expandEased =
        expandRaw < 0.5
          ? 4 * expandRaw * expandRaw * expandRaw
          : 1 - Math.pow(-2 * expandRaw + 2, 3) / 2;

      const spinRaw = Math.min(1, Math.max(0, (p - 0.46) / 0.44));
      const spinEased = 1 - Math.pow(1 - spinRaw, 3);
      const scrollSpinOffset = (1 - spinEased) * -108;

      const pitchX = -22 + 13 * expandEased;
      const effectiveAngle = currentAngleRef.current + scrollSpinOffset;

      if (rotorRef.current) {
        rotorRef.current.style.transform = `translate3d(0, ${rotorY.toFixed(1)}px, ${(
          -radius *
          0.16 *
          expandEased
        ).toFixed(1)}px) rotateX(${pitchX.toFixed(2)}deg) rotateY(${effectiveAngle.toFixed(3)}deg)`;
      }

      if (burstRef.current) {
        const flashAlpha = prefersReduced ? 0 : Math.sin(expandRaw * Math.PI) * 0.36;
        const flashScale = 0.2 + expandEased * 2.0;
        burstRef.current.style.opacity = flashAlpha.toFixed(3);
        burstRef.current.style.transform = `translate(-50%, -50%) scale(${flashScale.toFixed(3)})`;
      }

      const hudAlpha = Math.min(1, Math.max(0, (p - 0.78) / 0.12));
      if (ghostRef.current) {
        ghostRef.current.style.opacity = hudAlpha.toFixed(3);
      }
      if (floorShadowRef.current) {
        floorShadowRef.current.style.opacity = hudAlpha.toFixed(3);
      }
      if (frontSpotRef.current) {
        frontSpotRef.current.style.opacity = hudAlpha.toFixed(3);
      }
      if (hudControlsRef.current) {
        hudControlsRef.current.style.opacity = hudAlpha.toFixed(3);
        hudControlsRef.current.style.visibility = hudAlpha > 0.02 ? 'visible' : 'hidden';
      }

      if (!prefersReduced && streakRef.current) {
        const streakOpacity = Math.min(0.55, Math.max(0, (angularSpeed - 0.35) * 0.11));
        streakRef.current.style.opacity = streakOpacity.toFixed(3);
      }

      // Hide the 12 tonal spacer rectangles while small; fade them in smoothly during the second half of expansion
      const spacerRaw = Math.min(1, Math.max(0, (expandRaw - 0.35) / 0.55));
      const spacerAlpha = spacerRaw * spacerRaw * (3 - 2 * spacerRaw);

      // Pure GPU opacity crossfade, 6-project miniature ring -> smooth radial expansion & shade overlay
      for (let i = 0; i < RING_PLATES.length; i++) {
        const el = plateRefs.current[i];
        if (!el) continue;
        const plate = RING_PLATES[i];
        const relRad = (normalizeDeg(effectiveAngle + plate.angleDeg) * Math.PI) / 180;
        const facing = Math.cos(relRad);
        const isHovered = hoveredSlotRef.current === plate.slot;

        const baseRadius = plate.project ? radius + 54 : radius;
        const miniR = 96 + riseEased * 24;
        const currentZ = miniR + (baseRadius - miniR) * expandEased;
        const miniScale = 0.25 + riseEased * 0.06;
        const plateScale = miniScale + (1 - miniScale) * expandEased;

        el.style.transform =
          expandRaw >= 0.999
            ? `rotateY(${plate.angleDeg}deg) translateZ(${baseRadius}px)`
            : `rotateY(${plate.angleDeg}deg) translateZ(${currentZ.toFixed(1)}px) scale(${plateScale.toFixed(3)})`;

        if (plate.project) {
          const frontEl = frontRefs.current[i];
          const backEl = backRefs.current[i];
          const shadeEl = shadeRefs.current[i];
          const frontRaw = Math.min(1, Math.max(0, facing / 0.42));
          const backRaw = Math.min(1, Math.max(0, -facing / 0.42));
          const smoothFront = frontRaw * frontRaw * (3 - 2 * frontRaw);
          const smoothBack = backRaw * backRaw * (3 - 2 * backRaw);
          if (frontEl) {
            frontEl.style.opacity = smoothFront.toFixed(3);
            frontEl.style.visibility = smoothFront > 0.001 ? 'visible' : 'hidden';
          }
          if (backEl) {
            backEl.style.opacity = smoothBack.toFixed(3);
            backEl.style.visibility = smoothBack > 0.001 ? 'visible' : 'hidden';
          }
          if (shadeEl) {
            shadeEl.style.opacity = isHovered
              ? '0'
              : ((1 - Math.max(0, facing)) * 0.48).toFixed(3);
          }
          const plateOpacity = isHovered ? 1 : 0.55 + ((facing + 1) * 0.5) * 0.45;
          el.style.opacity = plateOpacity.toFixed(3);
          el.style.visibility = 'visible';
          el.style.pointerEvents = interactive && expandRaw > 0.75 && smoothFront > 0.35 ? 'auto' : 'none';
        } else {
          const plateOpacity = (0.34 + ((facing + 1) * 0.5) * 0.56) * spacerAlpha;
          el.style.opacity = plateOpacity.toFixed(3);
          el.style.visibility = spacerAlpha > 0.005 ? 'visible' : 'hidden';
        }
      }

      let closestIdx = lastActiveRef.current;
      let bestAbs = 999;
      let currentSlotDiff = 999;
      for (const s of featuredSlots) {
        const diff = Math.abs(normalizeDeg(currentAngleRef.current + s.angleDeg));
        if (s.projectIndex === lastActiveRef.current) {
          currentSlotDiff = diff;
        }
        if (diff < bestAbs) {
          bestAbs = diff;
          closestIdx = s.projectIndex;
        }
      }
      if (closestIdx !== lastActiveRef.current && bestAbs + 4 < currentSlotDiff) {
        lastActiveRef.current = closestIdx;
        onActiveProjectChange(closestIdx);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [featuredSlots, interactive, onActiveProjectChange, radius, scrollSweepProgressRef]);

  useEffect(() => {
    if (!interactive) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        focusProject((lastActiveRef.current + 1) % PROJECTS.length);
      } else if (e.key === 'ArrowLeft') {
        focusProject((lastActiveRef.current - 1 + PROJECTS.length) % PROJECTS.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [interactive]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!interactive) return;
    if ((e.target as HTMLElement).closest('button')) return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartAngleRef.current = targetAngleRef.current;
    targetCursorVelRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!interactive || e.pointerType === 'touch') return;
    if (isDraggingRef.current) {
      const dx = e.clientX - dragStartXRef.current;
      targetAngleRef.current = dragStartAngleRef.current + dx * 0.28;
      return;
    }

    if (hoveredSlotRef.current !== null) {
      targetCursorVelRef.current = 0;
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    if (Math.abs(nx) < 0.22) {
      targetCursorVelRef.current = 0;
    } else {
      const strength = (Math.abs(nx) - 0.22) / 0.78;
      targetCursorVelRef.current = Math.sign(nx) * -0.34 * strength;
    }
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!interactive || e.touches.length !== 1) return;
    const t = e.touches[0];
    touchSwipeRef.current = {
      x: t.clientX,
      y: t.clientY,
      startAngle: targetAngleRef.current,
      locked: 'none',
    };
    targetCursorVelRef.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!interactive || e.touches.length !== 1) return;
    const t = e.touches[0];
    const st = touchSwipeRef.current;
    const dx = t.clientX - st.x;
    const dy = t.clientY - st.y;
    if (st.locked === 'none') {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      st.locked = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }
    if (st.locked === 'x') {
      targetAngleRef.current = st.startAngle + dx * 0.42;
    }
  };

  const handleTouchEnd = () => {
    touchSwipeRef.current.locked = 'none';
  };

  const activeProject = PROJECTS[activeProjectIndex] ?? PROJECTS[0];

  return (
    <div
      className="ring-hall"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onPointerLeave={() => {
        isDraggingRef.current = false;
        targetCursorVelRef.current = 0;
        setHoveredSlot(null);
      }}
    >
      {/* Luminous Index Watermark (static "0" + smooth vertical odometer roller for 1..6) */}
      <div ref={ghostRef} className="ring-ghost-stage" aria-hidden="true">
        <div className="ring-ghost-odometer">
          <span className="ring-ghost-digit">0</span>
          <span className="ring-ghost-roller">
            <span
              className="ring-ghost-track"
              style={{ transform: `translate3d(0, ${-activeProjectIndex}em, 0)` }}
            >
              {PROJECTS.map((proj) => (
                <span key={proj.id} className="ring-ghost-digit">
                  {proj.index.slice(1)}
                </span>
              ))}
            </span>
          </span>
        </div>
      </div>

      {/* Warm golden radial shockwave flash during sparse-to-full ring burst */}
      <div ref={burstRef} className="ring-burst-flash" aria-hidden="true" />

      {/* Grounded 3D Floor Shadow beneath the carousel */}
      <div ref={floorShadowRef} className="ring-floor-shadow" aria-hidden="true" />

      {/* 3D Ring Carousel */}
      <div className="ring-scene">
        <div ref={rotorRef} className="ring-rotor">
          {RING_PLATES.map((plate, i) => {
            const plateRadius = plate.project ? radius + 54 : radius;
            const baseTransform = `rotateY(${plate.angleDeg}deg) translateZ(${plateRadius}px)`;

            if (!plate.project) {
              return (
                <div
                  key={plate.slot}
                  ref={(el) => {
                    plateRefs.current[i] = el;
                  }}
                  className="ring-plate ring-plate--tonal"
                  style={{
                    transform: baseTransform,
                    background: plate.tone,
                    borderColor: plate.accent,
                  }}
                  aria-hidden="true"
                />
              );
            }

            const projIdx = PROJECTS.findIndex((p) => p.id === plate.project!.id);
            const isSelected = projIdx === activeProjectIndex;
            const isHovered = hoveredSlot === plate.slot;

            return (
              <button
                key={plate.slot}
                ref={(el) => {
                  plateRefs.current[i] = el;
                }}
                type="button"
                className={`ring-plate ring-plate--laptop ${isSelected ? 'is-active' : ''} ${
                  isHovered ? 'is-hovered' : ''
                }`}
                style={{ transform: baseTransform }}
                onPointerEnter={() => setHoveredSlot(plate.slot)}
                onPointerLeave={() =>
                  setHoveredSlot((prev) => (prev === plate.slot ? null : prev))
                }
                onFocus={() => setHoveredSlot(plate.slot)}
                onBlur={() => setHoveredSlot((prev) => (prev === plate.slot ? null : prev))}
                onClick={() => onOpenProject(projIdx)}
                aria-label={`${plate.project.title} — click to view raw project preview`}
              >
                {/* Solid matte back face so cards rotated away never show mirrored text */}
                <div
                  ref={(el) => {
                    backRefs.current[i] = el;
                  }}
                  className="ring-laptop-backface"
                  aria-hidden="true"
                >
                  <span>{plate.project.index}</span>
                </div>

                {/* Front laptop mockup framing the full uncropped project window */}
                <div
                  ref={(el) => {
                    frontRefs.current[i] = el;
                  }}
                  className="ring-laptop-front"
                >
                  <div className="ring-laptop-lid">
                    <span className="ring-laptop-cam" aria-hidden="true" />
                    <div className="ring-laptop-screen">
                      <img src={plate.project.image} alt={plate.project.title} />
                      <div className="ring-plate-glass-glint" />
                      <span className="ring-plate-hover-pill">View Full Preview</span>
                    </div>
                    <div
                      ref={(el) => {
                        shadeRefs.current[i] = el;
                      }}
                      className="ring-laptop-shade"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="ring-laptop-base" aria-hidden="true">
                    <div className="ring-laptop-notch" />
                  </div>
                  <div className="ring-laptop-shadow" aria-hidden="true" />
                  <div className="ring-laptop-caption">
                    <span>
                      {plate.project.index} · {plate.project.shortTitle}
                    </span>
                    <span>{plate.project.year}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Front Volumetric Spotlight & Velocity Streak */}
      <div ref={frontSpotRef} className="ring-front-spotlight" aria-hidden="true">
        <div className="front-spot-cone" />
        <div className="front-spot-halo" />
        <div ref={streakRef} className="ring-velocity-streak" />
      </div>

      {/* Foreground Chapter III HUD (hidden while miniature ring sits inside Ch.II) */}
      <div ref={hudControlsRef} className="ring-hud-controls">
        {/* Top-Left Preview Thumb */}
        <button
          type="button"
          className="ring-thumb-preview"
          onClick={() => onOpenProject(activeProjectIndex)}
          aria-label={`Open ${activeProject.title} details`}
        >
          <div className="ring-thumb-media">
            {PROJECTS.map((proj, idx) => (
              <img
                key={proj.id}
                className={`ring-thumb-img ${idx === activeProjectIndex ? 'is-active' : ''}`}
                src={proj.image}
                alt={proj.title}
              />
            ))}
          </div>
          <div className="ring-thumb-caption">
            <span>HWY·2026·P{activeProject.index}</span>
            <span>VIEW CASE</span>
          </div>
        </button>

        {/* Bottom-Left Title (persistent stacked grid crossfade — zero blink) */}
        <div className="ring-bottom-left">
          {PROJECTS.map((proj, idx) => {
            const isActive = idx === activeProjectIndex;
            return (
              <div
                key={proj.id}
                className={`ring-bottom-left-slide ${isActive ? 'is-active' : ''}`}
                aria-hidden={!isActive}
              >
                <h2
                  className="ring-project-title"
                  onClick={() => isActive && onOpenProject(idx)}
                >
                  {proj.title}
                </h2>
                <div className="ring-project-meta-row">
                  <span>HWY·2026·P{proj.index}</span>
                  <span>·</span>
                  <span>{proj.client}</span>
                  <span>·</span>
                  <span>{proj.year}</span>
                </div>
                <p className="ring-project-sub">
                  {proj.discipline} — Klik laptop untuk membuka preview gambar penuh tanpa frame.
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom-Right Interactive Index Dock */}
        <div className="ring-bottom-dock" role="group" aria-label="Select featured project">
          <button
            type="button"
            className="dock-step-btn"
            aria-label="Previous project"
            onClick={() =>
              focusProject((activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length)
            }
          >
            <IconArrowLeft />
          </button>

          {PROJECTS.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              className={`dock-index-btn ${idx === activeProjectIndex ? 'is-active' : ''}`}
              onClick={() => focusProject(idx)}
            >
              {proj.index}
            </button>
          ))}

          <button
            type="button"
            className="dock-step-btn"
            aria-label="Next project"
            onClick={() => focusProject((activeProjectIndex + 1) % PROJECTS.length)}
          >
            <IconArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}
