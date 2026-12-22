import { useEffect, useRef } from 'react';

export interface LampTarget {
  xNorm: number;
  aimXNorm: number;
  intensity: number;
}

interface AtmosphereCanvasProps {
  accentColor: string;
  inGallery: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  lampTargetRef?: React.MutableRefObject<LampTarget>;
}

interface DustParticle {
  x: number;
  y: number;
  z: number;
  radius: number;
  vy: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  baseAlpha: number;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return [233, 194, 122];
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function AtmosphereCanvas({
  accentColor,
  inGallery,
  scrollProgressRef,
  lampTargetRef,
}: AtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const accentRef = useRef<[number, number, number]>(hexToRgb(accentColor));
  const targetAccentRef = useRef<[number, number, number]>(hexToRgb(accentColor));
  const inGalleryRef = useRef(inGallery);
  inGalleryRef.current = inGallery;
  const curLampRef = useRef<LampTarget>({ xNorm: 0, aimXNorm: 0, intensity: 1 });

  useEffect(() => {
    targetAccentRef.current = hexToRgb(accentColor);
  }, [accentColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Delicate, sparse museum air motes rather than heavy snow
    const particleCount = prefersReduced ? 14 : 44;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: DustParticle[] = Array.from({ length: particleCount }, () => {
      const z = 0.25 + Math.random() * 0.75;
      return {
        x: vw * 0.22 + Math.random() * (vw * 0.56),
        y: Math.random() * vh,
        z,
        radius: 0.45 + z * 0.9,
        vy: (0.07 + Math.random() * 0.14) * (0.5 + z * 0.65),
        swayAmp: 0.1 + z * 0.28,
        swayFreq: 0.00035 + Math.random() * 0.0005,
        phase: Math.random() * Math.PI * 2,
        baseAlpha: 0.05 + z * 0.16,
      };
    });

    const pointer = { x: vw * 0.5, y: vh * 0.45, active: false };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    let lastTime = performance.now();

    const render = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        rafId = requestAnimationFrame(render);
        return;
      }

      const dt = Math.min(34, now - lastTime);
      lastTime = now;

      const cur = accentRef.current;
      const tgt = targetAccentRef.current;
      cur[0] += (tgt[0] - cur[0]) * 0.05;
      cur[1] += (tgt[1] - cur[1]) * 0.05;
      cur[2] += (tgt[2] - cur[2]) * 0.05;

      ctx.clearRect(0, 0, vw, vh);

      const sp = scrollProgressRef.current;
      // Subtle warp-pulse glow peaking during Hall transitions (I->II, II->III, III->IV)
      const pulse1 = Math.exp(-Math.pow((sp - 0.11) / 0.08, 2));
      const pulse2 = Math.exp(-Math.pow((sp - 0.46) / 0.08, 2));
      const pulse3 = Math.exp(-Math.pow((sp - 0.85) / 0.08, 2));
      const warpPulse = Math.max(pulse1, pulse2, pulse3);

      const cx = vw * 0.5;
      const lampTarget = lampTargetRef?.current ?? { xNorm: 0, aimXNorm: 0, intensity: 1 };
      const lampDamp = 1 - Math.exp(-4.2 * (dt / 1000));
      const curLamp = curLampRef.current;
      curLamp.xNorm += (lampTarget.xNorm - curLamp.xNorm) * lampDamp;
      curLamp.aimXNorm += (lampTarget.aimXNorm - curLamp.aimXNorm) * lampDamp;
      curLamp.intensity += (lampTarget.intensity - curLamp.intensity) * lampDamp;
      const dim = curLamp.intensity;

      const swayX = prefersReduced ? 0 : Math.sin(now * 0.00032) * 14;
      const pxShift = pointer.active ? ((pointer.x - cx) / vw) * 18 : 0;
      const beamTipX = cx + curLamp.xNorm * vw;
      const beamTipY = -10;
      const beamEndX = cx + curLamp.aimXNorm * vw + swayX - pxShift * 0.35;
      const beamReachY = vh * 0.88;
      const coneWidth = Math.min(520, vw * 0.38) * (1 + warpPulse * 0.24);

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // 1. Feathered photorealistic 3D overhead tungsten spotlight cone (moves & dims per Hall)
      const outerHaze = ctx.createRadialGradient(
        beamTipX,
        18,
        12,
        beamEndX,
        vh * 0.42,
        coneWidth * 1.28
      );
      outerHaze.addColorStop(
        0,
        `rgba(255, 236, 198, ${((0.28 + warpPulse * 0.14) * dim).toFixed(3)})`
      );
      outerHaze.addColorStop(
        0.26,
        `rgba(244, 196, 126, ${((0.14 + warpPulse * 0.06) * dim).toFixed(3)})`
      );
      outerHaze.addColorStop(0.58, `rgba(182, 54, 46, ${(0.045 * dim).toFixed(3)})`);
      outerHaze.addColorStop(1, 'rgba(122, 21, 24, 0)');

      ctx.fillStyle = outerHaze;
      ctx.fillRect(0, 0, vw, vh);

      ctx.save();
      ctx.filter = 'blur(36px)';
      const keyGrad = ctx.createLinearGradient(beamTipX, beamTipY, beamEndX, beamReachY);
      keyGrad.addColorStop(0, `rgba(255, 244, 214, ${(0.34 * dim).toFixed(3)})`);
      keyGrad.addColorStop(0.35, `rgba(246, 204, 134, ${(0.14 * dim).toFixed(3)})`);
      keyGrad.addColorStop(0.8, `rgba(170, 50, 44, ${(0.03 * dim).toFixed(3)})`);
      keyGrad.addColorStop(1, 'rgba(122, 21, 24, 0)');
      ctx.fillStyle = keyGrad;
      ctx.beginPath();
      ctx.moveTo(beamTipX - 28, beamTipY);
      ctx.lineTo(beamTipX + 28, beamTipY);
      ctx.lineTo(beamEndX + coneWidth * 0.72, beamReachY);
      ctx.lineTo(beamEndX - coneWidth * 0.72, beamReachY);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      const sourceGlow = ctx.createRadialGradient(beamTipX, 14, 2, beamTipX, 22, 130);
      sourceGlow.addColorStop(0, `rgba(255, 248, 228, ${(0.68 * dim).toFixed(3)})`);
      sourceGlow.addColorStop(0.35, `rgba(255, 224, 162, ${(0.2 * dim).toFixed(3)})`);
      sourceGlow.addColorStop(1, 'rgba(255, 224, 162, 0)');
      ctx.fillStyle = sourceGlow;
      ctx.beginPath();
      ctx.arc(beamTipX, 16, 130, 0, Math.PI * 2);
      ctx.fill();

      const poolStrength = (inGalleryRef.current ? 0.19 : 0.12) * dim;
      const poolY = vh * 0.78;
      const poolR = coneWidth * 0.94;
      ctx.save();
      ctx.translate(beamEndX, poolY);
      ctx.scale(1, (vh * 0.16) / poolR);
      const poolGrad = ctx.createRadialGradient(0, 0, 8, 0, 0, poolR);
      poolGrad.addColorStop(
        0,
        `rgba(${Math.round(cur[0])}, ${Math.round(cur[1])}, ${Math.round(cur[2])}, ${poolStrength.toFixed(3)})`
      );
      poolGrad.addColorStop(0.45, `rgba(233, 194, 122, ${(0.055 * dim).toFixed(3)})`);
      poolGrad.addColorStop(1, 'rgba(13, 2, 3, 0)');
      ctx.fillStyle = poolGrad;
      ctx.beginPath();
      ctx.arc(0, 0, poolR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Delicate fine dust motes catching light inside the swaying volumetric beam
      const stepScale = dt / 16.667;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReduced) {
          p.y += p.vy * stepScale;
          p.x += Math.sin(now * p.swayFreq + p.phase) * p.swayAmp * stepScale;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 8500 && distSq > 4) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / 92) * 0.22 * p.z * stepScale;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force * 0.4;
            }
          }

          if (p.y > beamReachY) {
            p.y = 8;
            p.x = vw * 0.2 + Math.random() * (vw * 0.6);
          }
        }

        const normY = Math.max(0.05, Math.min(1, p.y / beamReachY));
        const halfBeam = 26 + normY * coneWidth * 0.85;
        const centerAtY = beamTipX + (beamEndX - beamTipX) * normY;
        const inBeam = Math.max(0, 1 - Math.abs(p.x - centerAtY) / halfBeam);
        const coneWeight = inBeam * inBeam;

        if (coneWeight < 0.04) continue;

        const alpha = Math.min(0.48, p.baseAlpha * (0.2 + coneWeight * 1.9));
        ctx.fillStyle = `rgba(255, 232, 186, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="atmosphere-canvas" aria-hidden="true" />;
}
