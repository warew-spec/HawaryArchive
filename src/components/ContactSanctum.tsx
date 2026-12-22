import { useEffect, useRef, useState } from 'react';
import { IconCheck, IconCopy } from './Icons';

interface ContactSanctumProps {
  active: boolean;
  visible: boolean;
  onReturnTop: () => void;
}

interface ContactChannel {
  id: 'github' | 'email' | 'instagram';
  index: string;
  code: string;
  name: string;
  role: string;
  handle: string;
  href: string;
  copyValue: string;
  actionLabel: string;
  accent: string;
  accentRgb: [number, number, number];
}

// Akun asli Muhammad Hawary
export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'github',
    index: '01',
    code: 'HWY·2026·C01',
    name: 'GitHub',
    role: 'CODE REPOSITORIES & EXPERIMENTS',
    handle: 'github.com/warew-spec',
    href: 'https://github.com/warew-spec',
    copyValue: 'https://github.com/warew-spec',
    actionLabel: 'Open GitHub',
    accent: '#E9C27A',
    accentRgb: [233, 194, 122],
  },
  {
    id: 'email',
    index: '02',
    code: 'HWY·2026·C02',
    name: 'Email',
    role: 'DIRECT INQUIRIES & COLLABORATIONS',
    handle: 'muhammadhawaryaditya@gmail.com',
    href: 'mailto:muhammadhawaryaditya@gmail.com',
    copyValue: 'muhammadhawaryaditya@gmail.com',
    actionLabel: 'Send Email',
    accent: '#F6D28B',
    accentRgb: [246, 210, 139],
  },
  {
    id: 'instagram',
    index: '03',
    code: 'HWY·2026·C03',
    name: 'Instagram',
    role: 'VISUAL LOGS & CREATIVE DISPATCH',
    handle: '@hawaryaditya',
    href: 'https://instagram.com/hawaryaditya',
    copyValue: 'https://instagram.com/hawaryaditya',
    actionLabel: 'Open Instagram',
    accent: '#E5988B',
    accentRgb: [229, 152, 139],
  },
];

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  rgb: [number, number, number];
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function rotateX(v: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: v.x, y: v.y * c - v.z * s, z: v.y * s + v.z * c };
}

function rotateY(v: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: v.x * c + v.z * s, y: v.y, z: -v.x * s + v.z * c };
}

function rotateZ(v: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: v.x * c - v.y * s, y: v.x * s + v.y * c, z: v.z };
}

function project(v: Vec3, cx: number, cy: number, fov: number): [number, number, number] {
  const scale = fov / (fov + v.z);
  return [cx + v.x * scale, cy + v.y * scale, scale];
}

function cubicPoint(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number
): [number, number] {
  const mt = 1 - t;
  return [
    mt * mt * mt * p0[0] +
      3 * mt * mt * t * p1[0] +
      3 * mt * t * t * p2[0] +
      t * t * t * p3[0],
    mt * mt * mt * p0[1] +
      3 * mt * mt * t * p1[1] +
      3 * mt * t * t * p2[1] +
      t * t * t * p3[1],
  ];
}

const OCTA_VERTS: Vec3[] = [
  { x: 0, y: -1, z: 0 },
  { x: 1, y: 0, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 0, z: -1 },
  { x: 0, y: 1, z: 0 },
];

const OCTA_EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [5, 1], [5, 2], [5, 3], [5, 4],
  [1, 2], [2, 3], [3, 4], [4, 1],
];

function ChannelIcon({ id }: { id: ContactChannel['id'] }) {
  switch (id) {
    case 'github':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9 19c-4.3 1.3-4.3-2.3-6-2.8m12 5.3v-3.5a3.1 3.1 0 0 0-.9-2.4c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.4-3.7 1.4a12.7 12.7 0 0 0-6.7 0C5.8 1.3 4.7 1.7 4.7 1.7a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 3.2 8.9c0 5.2 3.2 6.4 6.2 6.7a3.1 3.1 0 0 0-.9 2.4v3.5"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'email':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.8" y="4.8" width="18.4" height="14.4" rx="2.6" stroke="currentColor" strokeWidth="1.55" />
          <path
            d="M3.5 6.2L11.1 12a1.5 1.5 0 0 0 1.8 0l7.6-5.8"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" stroke="currentColor" strokeWidth="1.55" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.55" />
          <circle cx="17.3" cy="6.8" r="1.15" fill="currentColor" />
        </svg>
      );
  }
}

export function ContactSanctum({ active, visible, onReturnTop }: ContactSanctumProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const plaqueRefs = useRef<(HTMLElement | null)[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerRef = useRef({ x: 0, y: 0 });
  const hoveredIdxRef = useRef<number | null>(null);
  const visibleRef = useRef(visible);
  visibleRef.current = visible;
  const activeRef = useRef(active);
  activeRef.current = active;

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [wibTime, setWibTime] = useState('');

  hoveredIdxRef.current = hoveredIdx;

  // Live WIB (UTC+7) archival clock while Chapter IV is visible
  useEffect(() => {
    if (!visible) return;
    const formatWib = () => {
      try {
        return new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
      } catch {
        return '--:--:--';
      }
    };
    setWibTime(formatWib());
    const id = window.setInterval(() => setWibTime(formatWib()), 1000);
    return () => window.clearInterval(id);
  }, [visible]);

  const spawnRipple = (channelIdx: number, strong = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const rgb = CONTACT_CHANNELS[channelIdx]?.accentRgb ?? [233, 194, 122];
    const plaque = plaqueRefs.current[channelIdx];
    const x = plaque ? plaque.getBoundingClientRect().left + plaque.getBoundingClientRect().width * 0.5 - rect.left : rect.width * 0.5;
    const y = plaque ? plaque.getBoundingClientRect().top + plaque.getBoundingClientRect().height * 0.36 - rect.top : rect.height * 0.32;
    ripplesRef.current.push({
      x,
      y,
      r: strong ? 14 : 18,
      maxR: strong ? 240 : 150,
      alpha: strong ? 0.65 : 0.32,
      rgb,
    });
    if (strong) {
      ripplesRef.current.push({
        x: rect.width * 0.5,
        y: rect.height * 0.29,
        r: 16,
        maxR: Math.min(rect.width * 0.42, 360),
        alpha: 0.42,
        rgb,
      });
    }
  };

  // Global pointer tracking for the Armillary gyroscope
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!activeRef.current) return;
      pointerTargetRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerTargetRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // 60fps 3D Brass Armillary Sphere + Harmonic Signal Conduits + Shockwaves
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastTime = performance.now();
    let t = 0;

    const rings = [
      { rx: 0.42, ry: 0.1, rz: 0.15, speed: 0.22, rFactor: 1.0, alpha: 0.42, width: 1.1, ticks: true },
      { rx: -0.68, ry: 0.48, rz: -0.2, speed: -0.17, rFactor: 0.86, alpha: 0.34, width: 1.0, ticks: false },
      { rx: 1.12, ry: -0.25, rz: 0.5, speed: 0.31, rFactor: 0.72, alpha: 0.28, width: 0.9, ticks: true },
      { rx: 0.15, ry: 1.05, rz: -0.45, speed: -0.26, rFactor: 0.58, alpha: 0.24, width: 0.85, ticks: false },
    ];

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!visibleRef.current || document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }

      if (!prefersReduced) t += dt;

      const damp = 1 - Math.exp(-5.5 * dt);
      pointerRef.current.x += (pointerTargetRef.current.x - pointerRef.current.x) * damp;
      pointerRef.current.y += (pointerTargetRef.current.y - pointerRef.current.y) * damp;

      ctx.clearRect(0, 0, vw, vh);

      const cx = vw * 0.5 + pointerRef.current.x * 16;
      const cy = vh * (vw <= 960 ? 0.2 : 0.29) + pointerRef.current.y * 10;
      const baseR = Math.min(vw * 0.17, vh * 0.2, 162);
      const fov = 640;

      const tiltX = pointerRef.current.y * 0.24;
      const tiltY = pointerRef.current.x * 0.32;
      const activeIdx = hoveredIdxRef.current;

      // Ambient warm halo behind the armillary core
      const activeRgb = activeIdx !== null ? CONTACT_CHANNELS[activeIdx].accentRgb : [233, 194, 122];
      const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, baseR * 1.9);
      halo.addColorStop(0, `rgba(${activeRgb[0]}, ${activeRgb[1]}, ${activeRgb[2]}, 0.24)`);
      halo.addColorStop(0.32, `rgba(${activeRgb[0]}, ${activeRgb[1]}, ${activeRgb[2]}, 0.08)`);
      halo.addColorStop(0.7, 'rgba(130, 32, 34, 0.02)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // 3 harmonic signal conduits radiating from the sphere core to each plaque
      const rootRect = rootRef.current?.getBoundingClientRect();
      for (let c = 0; c < CONTACT_CHANNELS.length; c++) {
        const ch = CONTACT_CHANNELS[c];
        const plaqueEl = plaqueRefs.current[c];
        let endX = vw * (0.24 + c * 0.26);
        let endY = vh * 0.56;
        if (plaqueEl && rootRect) {
          const r = plaqueEl.getBoundingClientRect();
          endX = r.left - rootRect.left + r.width * 0.5;
          endY = r.top - rootRect.top + 10;
        }
        const isFocused = activeIdx === c;
        const p0: [number, number] = [cx, cy + baseR * 0.14];
        const spreadX = (endX - cx) * 0.42;
        const p1: [number, number] = [cx + spreadX, cy + (endY - cy) * 0.34];
        const p2: [number, number] = [endX - spreadX * 0.22, cy + (endY - cy) * 0.72];
        const p3: [number, number] = [endX, endY];

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
        ctx.strokeStyle = `rgba(${ch.accentRgb[0]}, ${ch.accentRgb[1]}, ${ch.accentRgb[2]}, ${
          isFocused ? 0.58 : activeIdx === null ? 0.2 : 0.09
        })`;
        ctx.lineWidth = isFocused ? 1.65 : 0.95;
        ctx.stroke();

        // Traveling signal pulse along filament
        const pulseCount = isFocused ? 2 : 1;
        const speed = isFocused ? 0.72 : 0.26;
        for (let k = 0; k < pulseCount; k++) {
          const u = (t * speed + c * 0.33 + k * 0.5) % 1;
          const [px, py] = cubicPoint(p0, p1, p2, p3, u);
          const fade = Math.sin(u * Math.PI);
          const pr = isFocused ? 3.4 : 2.1;
          const pg = ctx.createRadialGradient(px, py, 0, px, py, pr * 3.6);
          pg.addColorStop(
            0,
            `rgba(255, 244, 214, ${(fade * (isFocused ? 0.95 : 0.45)).toFixed(3)})`
          );
          pg.addColorStop(
            0.4,
            `rgba(${ch.accentRgb[0]}, ${ch.accentRgb[1]}, ${ch.accentRgb[2]}, ${(
              fade * (isFocused ? 0.45 : 0.16)
            ).toFixed(3)})`
          );
          pg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.arc(px, py, pr * 3.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Outer faint astrolabe horizon circle
      ctx.save();
      ctx.strokeStyle = 'rgba(233, 194, 122, 0.12)';
      ctx.lineWidth = 0.85;
      ctx.setLineDash([2, 8]);
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Perspective-projected 3D Brass Armillary Rings + engraved degree ticks
      const segs = 72;
      for (const ring of rings) {
        const radius = baseR * ring.rFactor;
        const speedBoost = activeIdx !== null ? 1.55 : 1.0;
        const angY = ring.ry + t * ring.speed * speedBoost + tiltY;
        const angX = ring.rx + t * ring.speed * 0.42 + tiltX;
        const angZ = ring.rz + t * ring.speed * 0.18;

        ctx.beginPath();
        for (let s = 0; s <= segs; s++) {
          const theta = (s / segs) * Math.PI * 2;
          let v: Vec3 = { x: Math.cos(theta) * radius, y: Math.sin(theta) * radius, z: 0 };
          v = rotateX(v, angX);
          v = rotateY(v, angY);
          v = rotateZ(v, angZ);
          const [px, py] = project(v, cx, cy, fov);
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = `rgba(${activeRgb[0]}, ${activeRgb[1]}, ${activeRgb[2]}, ${(
          ring.alpha * (activeIdx !== null ? 1.25 : 1)
        ).toFixed(3)})`;
        ctx.lineWidth = ring.width;
        ctx.stroke();

        if (ring.ticks) {
          ctx.beginPath();
          for (let tk = 0; tk < 36; tk++) {
            const theta = (tk / 36) * Math.PI * 2;
            const len = tk % 3 === 0 ? 7 : 3.5;
            let v1: Vec3 = { x: Math.cos(theta) * (radius - len * 0.5), y: Math.sin(theta) * (radius - len * 0.5), z: 0 };
            let v2: Vec3 = { x: Math.cos(theta) * (radius + len * 0.5), y: Math.sin(theta) * (radius + len * 0.5), z: 0 };
            v1 = rotateZ(rotateY(rotateX(v1, angX), angY), angZ);
            v2 = rotateZ(rotateY(rotateX(v2, angX), angY), angZ);
            const [x1, y1] = project(v1, cx, cy, fov);
            const [x2, y2] = project(v2, cx, cy, fov);
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
          }
          ctx.strokeStyle = `rgba(255, 232, 186, ${(ring.alpha * 0.72).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Inner rotating brass octahedron crystal wireframe
      const octR = baseR * 0.28;
      const projOcta = OCTA_VERTS.map((vert) => {
        let v: Vec3 = { x: vert.x * octR, y: vert.y * octR, z: vert.z * octR };
        v = rotateX(v, t * 0.45 + tiltX * 1.4);
        v = rotateY(v, t * 0.62 + tiltY * 1.4);
        return project(v, cx, cy, fov);
      });
      ctx.beginPath();
      for (const [a, b] of OCTA_EDGES) {
        ctx.moveTo(projOcta[a][0], projOcta[a][1]);
        ctx.lineTo(projOcta[b][0], projOcta[b][1]);
      }
      ctx.strokeStyle = `rgba(255, 236, 196, ${activeIdx !== null ? 0.66 : 0.36})`;
      ctx.lineWidth = 1.05;
      ctx.stroke();

      // Core warm tungsten starlight
      const corePulse = 1 + Math.sin(t * 2.2) * 0.14;
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 18 * corePulse);
      coreGrad.addColorStop(0, 'rgba(255, 248, 228, 0.95)');
      coreGrad.addColorStop(0.45, `rgba(${activeRgb[0]}, ${activeRgb[1]}, ${activeRgb[2]}, 0.5)`);
      coreGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 18 * corePulse, 0, Math.PI * 2);
      ctx.fill();

      // Golden shockwave ripples on hover / copy
      for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
        const rp = ripplesRef.current[i];
        rp.r += (rp.maxR - rp.r) * (1 - Math.exp(-5.2 * dt));
        rp.alpha *= Math.exp(-2.6 * dt);
        if (rp.alpha < 0.01) {
          ripplesRef.current.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.strokeStyle = `rgba(${rp.rgb[0]}, ${rp.rgb[1]}, ${rp.rgb[2]}, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handlePlaqueMove = (e: React.PointerEvent<HTMLElement>, idx: number) => {
    const el = plaqueRefs.current[idx];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 14;
    const rx = (0.5 - py) * 12;
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  };

  const handlePlaqueLeave = (idx: number) => {
    const el = plaqueRefs.current[idx];
    if (el) {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--mx', '50%');
      el.style.setProperty('--my', '30%');
    }
    setHoveredIdx((prev) => (prev === idx ? null : prev));
  };

  const handleCopy = async (ch: ContactChannel, idx: number) => {
    try {
      await navigator.clipboard.writeText(ch.copyValue);
    } catch {
      // Fallback for restricted clipboard contexts
      const ta = document.createElement('textarea');
      ta.value = ch.copyValue;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore
      }
      document.body.removeChild(ta);
    }
    setCopiedId(ch.id);
    spawnRipple(idx, true);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === ch.id ? null : prev));
    }, 1800);
  };

  return (
    <div ref={rootRef} className="contact-sanctum" aria-label="Chapter IV Contact Sanctum">
      <canvas ref={canvasRef} className="contact-canvas" aria-hidden="true" />

      <div className="contact-content">
        <header className="contact-header">
          <div className="contact-eyebrow">HALL IV · CURATORIAL DISPATCH</div>
          <h2 className="contact-title-main">Initiate a Conversation.</h2>
          <p className="contact-subtitle">
            Terhubung langsung untuk kolaborasi web 3D, eksplorasi produk, atau sekadar menyapa.
          </p>
        </header>

        <div className="contact-triptych">
          {CONTACT_CHANNELS.map((ch, idx) => {
            const isCopied = copiedId === ch.id;
            const isHovered = hoveredIdx === idx;
            return (
              <article
                key={ch.id}
                ref={(el) => {
                  plaqueRefs.current[idx] = el;
                }}
                className={`contact-plaque ${isHovered ? 'is-hovered' : ''}`}
                style={
                  {
                    '--ch-accent': ch.accent,
                  } as React.CSSProperties
                }
                onPointerEnter={() => {
                  setHoveredIdx(idx);
                  spawnRipple(idx, false);
                }}
                onPointerMove={(e) => handlePlaqueMove(e, idx)}
                onPointerLeave={() => handlePlaqueLeave(idx)}
              >
                <span className="plaque-tick plaque-tick--tl" aria-hidden="true" />
                <span className="plaque-tick plaque-tick--tr" aria-hidden="true" />
                <span className="plaque-tick plaque-tick--bl" aria-hidden="true" />
                <span className="plaque-tick plaque-tick--br" aria-hidden="true" />
                <div className="plaque-specular" aria-hidden="true" />

                <div className="plaque-top-row">
                  <span className="plaque-code">{ch.code}</span>
                  <span className="plaque-signal-dot" aria-hidden="true" />
                </div>

                <div className="plaque-medallion">
                  <ChannelIcon id={ch.id} />
                </div>

                <div className="plaque-body">
                  <div className="plaque-role">{ch.role}</div>
                  <h3 className="plaque-name">{ch.name}</h3>
                  <div className="plaque-handle">{ch.handle}</div>
                </div>

                <div className="plaque-actions">
                  <a
                    href={ch.href}
                    target={ch.id === 'email' ? undefined : '_blank'}
                    rel={ch.id === 'email' ? undefined : 'noreferrer'}
                    className="plaque-btn-primary"
                  >
                    <span>{ch.actionLabel}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <button
                    type="button"
                    className={`plaque-btn-copy ${isCopied ? 'is-copied' : ''}`}
                    onClick={() => handleCopy(ch, idx)}
                    aria-label={`Copy ${ch.name} handle`}
                  >
                    {isCopied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                    <span>{isCopied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <footer className="contact-telemetry-bar">
          <div className="telemetry-item">
            <span className="telemetry-dot" aria-hidden="true" />
            <span>AVAILABLE FOR COMMISSIONS</span>
          </div>
          <div className="telemetry-item telemetry-clock">
            <span>INDONESIA · WIB {wibTime || '00:00:00'}</span>
          </div>
          <button type="button" className="telemetry-return-btn" onClick={onReturnTop}>
            <span>Return to Hall I</span>
            <span aria-hidden="true">↑</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
