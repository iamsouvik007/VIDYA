import React, { useEffect, useRef } from 'react';

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  pulsePhase: number;
  pulseSpeed: number;
  color: string;
  isBright: boolean;
}

interface TravellingSignal {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  color: string;
}

// Midnight Spectrum palette — Blue dominates; Cyan & Indigo add depth; Violet is rare
const NODE_PALETTE: Array<{ hex: string; weight: number }> = [
  { hex: '#3B82F6', weight: 0.52 },
  { hex: '#60A5FA', weight: 0.24 },
  { hex: '#22D3EE', weight: 0.11 },
  { hex: '#6366F1', weight: 0.08 },
  { hex: '#8B5CF6', weight: 0.05 },
];

function hexToRgb(hex: string): string {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `${r},${g},${b}`;
}

function pickColor(seed: number): string {
  let acc = 0;
  for (const item of NODE_PALETTE) {
    acc += item.weight;
    if (seed <= acc) return item.hex;
  }
  return '#3B82F6';
}

// Deterministic pseudo-random helper so initial/static composition always feels balanced
function createRng(seed = 42071) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function getTierConfig(viewportWidth: number): {
  count: number;
  maxDist: number;
  maxLinksPerNode: number;
  speedScale: number;
  maxSignals: number;
  lineMaxAlpha: number;
} {
  if (viewportWidth < 640) {
    return {
      count: 14,
      maxDist: 130,
      maxLinksPerNode: 3,
      speedScale: 0.11,
      maxSignals: 1,
      lineMaxAlpha: 0.18,
    };
  }
  if (viewportWidth < 1024) {
    return {
      count: 22,
      maxDist: 155,
      maxLinksPerNode: 3,
      speedScale: 0.13,
      maxSignals: 1,
      lineMaxAlpha: 0.21,
    };
  }
  return {
    count: 32,
    maxDist: 185,
    maxLinksPerNode: 4,
    speedScale: 0.15,
    maxSignals: 2,
    lineMaxAlpha: 0.24,
  };
}

export default function HeroNeuralNetwork() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: NetworkNode[] = [];
    let signals: TravellingSignal[] = [];
    let config = getTierConfig(window.innerWidth);
    let rafId: number | null = null;
    let isVisible = true;
    let lastFrameTime = 0;
    let signalCooldown = 1400; // ms between launching gentle travelling light packets

    const initNodes = () => {
      const rng = createRng(9317);
      nodes = [];
      signals = [];

      // Distribute across a jittered grid bias slightly favoring outer negative space
      const cols = Math.max(3, Math.ceil(Math.sqrt((config.count * width) / Math.max(height, 1))));
      const rows = Math.max(3, Math.ceil(config.count / cols));

      for (let i = 0; i < config.count; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const cellW = width / cols;
        const cellH = height / rows;

        const baseX = col * cellW + rng() * cellW;
        const baseY = row * cellH + rng() * cellH;
        const angle = rng() * Math.PI * 2;
        const speed = (0.45 + rng() * 0.65) * config.speedScale;
        const color = pickColor(rng());
        const brightRoll = rng();
        const isBright = brightRoll > 0.72;

        nodes.push({
          x: Math.max(12, Math.min(width - 12, baseX)),
          y: Math.max(12, Math.min(height - 12, baseY)),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: isBright ? 2.25 + rng() * 0.95 : 1.15 + rng() * 0.9,
          baseAlpha: isBright ? 0.50 + rng() * 0.20 : 0.22 + rng() * 0.16,
          pulsePhase: rng() * Math.PI * 2,
          pulseSpeed: 0.45 + rng() * 0.55,
          color,
          isBright,
        });
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      config = getTierConfig(window.innerWidth);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      initNodes();
      renderFrame(0, 0);
    };

    const renderFrame = (timeMs: number, dtMs: number) => {
      ctx.clearRect(0, 0, width, height);

      // Update node positions slowly when animating
      if (!reducedMotion && dtMs > 0) {
        const dtFactor = Math.min(dtMs / 16.67, 2.2);
        for (const n of nodes) {
          n.x += n.vx * dtFactor;
          n.y += n.vy * dtFactor;

          if (n.x < 10) {
            n.x = 10;
            n.vx = Math.abs(n.vx);
          } else if (n.x > width - 10) {
            n.x = width - 10;
            n.vx = -Math.abs(n.vx);
          }
          if (n.y < 10) {
            n.y = 10;
            n.vy = Math.abs(n.vy);
          } else if (n.y > height - 10) {
            n.y = height - 10;
            n.vy = -Math.abs(n.vy);
          }
        }
      }

      // Compute sparse organic connections (nearest neighbors within maxDist)
      const linkCounts = new Uint8Array(nodes.length);
      const activePairs: Array<{ i: number; j: number; dist: number; alpha: number }> = [];
      const maxDistSq = config.maxDist * config.maxDist;

      for (let i = 0; i < nodes.length; i++) {
        if (linkCounts[i] >= config.maxLinksPerNode) continue;
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          if (linkCounts[j] >= config.maxLinksPerNode) continue;
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > maxDistSq) continue;

          const dist = Math.sqrt(distSq);
          const falloff = 1 - dist / config.maxDist;
          const alpha = 0.08 + falloff * falloff * (config.lineMaxAlpha - 0.08);

          linkCounts[i]++;
          linkCounts[j]++;
          activePairs.push({ i, j, dist, alpha });

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(96,165,250,${alpha.toFixed(3)})`;
          ctx.lineWidth = falloff > 0.55 ? 1.05 : 0.78;
          ctx.stroke();

          if (linkCounts[i] >= config.maxLinksPerNode) break;
        }
      }

      // Occasional gentle travelling light signal along active edges (disabled in reduced motion)
      if (!reducedMotion && dtMs > 0) {
        signalCooldown -= dtMs;
        if (signalCooldown <= 0 && signals.length < config.maxSignals && activePairs.length > 0) {
          const choice = activePairs[Math.floor(Math.random() * activePairs.length)];
          const reverse = Math.random() > 0.5;
          const sourceColor = nodes[choice.i].color;
          signals.push({
            fromIdx: reverse ? choice.j : choice.i,
            toIdx: reverse ? choice.i : choice.j,
            progress: 0,
            speed: 0.00034 + Math.random() * 0.00018,
            color: sourceColor === '#8B5CF6' ? '#A78BFA' : sourceColor === '#22D3EE' ? '#67E8F9' : '#93C5FD',
          });
          signalCooldown = 1900 + Math.random() * 2400;
        }

        const alive: TravellingSignal[] = [];
        for (const sig of signals) {
          sig.progress += sig.speed * dtMs;
          if (sig.progress >= 1) continue;

          const a = nodes[sig.fromIdx];
          const b = nodes[sig.toIdx];
          if (!a || !b) continue;

          const dx = b.x - a.x;
          const dy = b.y - a.y;
          if (dx * dx + dy * dy > maxDistSq * 1.15) continue;

          const px = a.x + dx * sig.progress;
          const py = a.y + dy * sig.progress;
          const tailProgress = Math.max(0, sig.progress - 0.22);
          const tx = a.x + dx * tailProgress;
          const ty = a.y + dy * tailProgress;
          const fade = Math.sin(sig.progress * Math.PI);
          const rgb = hexToRgb(sig.color);

          const grad = ctx.createLinearGradient(tx, ty, px, py);
          grad.addColorStop(0, `rgba(${rgb},0)`);
          grad.addColorStop(1, `rgba(${rgb},${(0.62 * fade).toFixed(3)})`);

          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(px, py, 1.85, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(248,250,252,${(0.72 * fade).toFixed(3)})`;
          ctx.fill();

          alive.push(sig);
        }
        signals = alive;
      }

      // Draw glowing particles with independent slow phase pulses
      const tSec = timeMs * 0.001;
      for (const n of nodes) {
        const pulse = reducedMotion
          ? 0
          : Math.sin(tSec * n.pulseSpeed + n.pulsePhase);
        const alpha = Math.max(
          0.08,
          Math.min(0.68, n.baseAlpha + (n.isBright ? pulse * 0.16 : pulse * 0.05))
        );
        const rgb = hexToRgb(n.color);

        // Localized restrained radial halo on bright nodes
        if (n.isBright) {
          const haloRadius = n.radius * 5.4;
          const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, haloRadius);
          halo.addColorStop(0, `rgba(${rgb},${(alpha * 0.44).toFixed(3)})`);
          halo.addColorStop(0.52, `rgba(${rgb},${(alpha * 0.14).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${rgb},0)`);
          ctx.beginPath();
          ctx.arc(n.x, n.y, haloRadius, 0, Math.PI * 2);
          ctx.fillStyle = halo;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb},${alpha.toFixed(3)})`;
        ctx.fill();

        // Crisp pale core dot strictly for bright nodes
        if (n.isBright) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * 0.42, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(248,250,252,${(alpha * 0.72).toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    const tick = (now: number) => {
      if (!isVisible || reducedMotion || document.hidden) {
        rafId = null;
        return;
      }
      // Subtle frame throttle (~30–40 fps cap feels calm and keeps CPU/GPU cool)
      if (lastFrameTime === 0) lastFrameTime = now;
      const dt = now - lastFrameTime;
      if (dt >= 24) {
        renderFrame(now, dt);
        lastFrameTime = now;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== null || reducedMotion || !isVisible || document.hidden) return;
      lastFrameTime = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    resize();
    startLoop();

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    visibilityObserver.observe(container);

    const handlePageVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', handlePageVisibility);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stopLoop();
        signals = [];
        renderFrame(0, 0);
      } else {
        startLoop();
      }
    };
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', handlePageVisibility);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-y-0 left-0 z-[2] w-full lg:w-[60%] xl:w-[58%] overflow-hidden"
      style={{
        /* Smooth directional mask: prominent around left outer negative space, softened near center text,
           completely vanished before the right-hand open book and lower hero horizon */
        maskImage:
          'radial-gradient(ellipse 94% 84% at 32% 48%, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.82) 54%, rgba(0,0,0,0.34) 80%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 94% 84% at 32% 48%, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.82) 54%, rgba(0,0,0,0.34) 80%, transparent 100%)',
      }}
    >
      {/* Subtle localized atmospheric blue/indigo backing strictly under the constellation */}
      <div
        className="absolute inset-0 opacity-75"
        style={{
          background:
            'radial-gradient(ellipse 58% 50% at 22% 44%, rgba(59,130,246,0.11) 0%, rgba(99,102,241,0.05) 50%, transparent 78%)',
        }}
      />
      <canvas ref={canvasRef} className="block w-full h-full" />
      {/* Gentle central text-readability vignette keeping the wordmark & copy dominant */}
      <div
        className="absolute inset-0 hidden sm:block"
        style={{
          background:
            'radial-gradient(ellipse 40% 30% at 40% 42%, rgba(8,11,20,0.24) 0%, rgba(8,11,20,0.09) 58%, transparent 100%)',
        }}
      />
      {/* Bottom dissolve so network disappears cleanly above the curved horizon arc */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background: 'linear-gradient(to top, #080B14 0%, rgba(8,11,20,0.4) 55%, transparent 100%)',
        }}
      />
    </div>
  );
}
