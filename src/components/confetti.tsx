import { useEffect, useRef } from 'react';

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  tiltPhase: number;
  alpha: number;
}

const CONFETTI_COLORS = [
  '#FFC629', // Bumble yellow
  '#F0B618', // Deep honey
  '#FFE28A', // Soft gold
  '#E53955', // Warm rose
  '#FF7A59', // Coral
  '#1A1A1A', // Charcoal accent
];

function createConfettiPieces(width: number, height: number): ConfettiPiece[] {
  const pieces: ConfettiPiece[] = [];
  const count = 95;
  const origins = [
    { x: width * 0.25, y: height * 0.55, baseAngle: -Math.PI * 0.35 },
    { x: width * 0.5, y: height * 0.45, baseAngle: -Math.PI * 0.5 },
    { x: width * 0.75, y: height * 0.55, baseAngle: -Math.PI * 0.65 },
  ];

  for (let i = 0; i < count; i++) {
    const origin = origins[i % origins.length];
    const spread = (Math.random() - 0.5) * 1.1;
    const angle = origin.baseAngle + spread;
    const speed = 6 + Math.random() * 10;

    pieces.push({
      x: origin.x + (Math.random() - 0.5) * 40,
      y: origin.y + (Math.random() - 0.5) * 30,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      width: 6 + Math.random() * 5,
      height: 10 + Math.random() * 6,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.22,
      tiltPhase: Math.random() * Math.PI * 2,
      alpha: 1,
    });
  }

  return pieces;
}

interface ConfettiBurstProps {
  active: boolean;
}

export function ConfettiBurst({ active }: ConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pieces = createConfettiPieces(width, height);
    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, width, height);

      let aliveCount = 0;
      for (const p of pieces) {
        p.vx *= 0.985;
        p.vy = p.vy * 0.99 + 0.28; // gentle gravity
        p.x += p.vx + Math.sin(p.tiltPhase + elapsed * 0.005) * 0.6;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        if (elapsed > 2400) {
          p.alpha = Math.max(0, p.alpha - 0.025);
        }

        if (p.y < height + 30 && p.alpha > 0.01) {
          aliveCount++;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.scale(1, Math.cos(p.tiltPhase + elapsed * 0.008));
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
          ctx.restore();
        }
      }

      if (aliveCount > 0 && elapsed < 4200) {
        frameId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="confetti-canvas"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
