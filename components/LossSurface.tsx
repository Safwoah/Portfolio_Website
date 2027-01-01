import React, { useCallback, useEffect, useRef } from 'react';

// An interactive picture of training: a ball follows the real gradient of this function downhill.

type Point = [number, number];

const BUMPS = [
  // x, y, height, width
  [-0.55, -0.5, 0.95, 0.34],
  [0.6, -0.62, 0.7, 0.3],
  [0.85, 0.3, 0.22, 0.3],
  [-0.75, 0.55, 0.42, 0.3],
  [-0.05, -0.02, -0.72, 0.42],
  [-0.12, -0.72, -0.25, 0.24],
];
const GRID = 46;
const START: Point = [-0.42, -0.4];
const RAMP = [
  [58, 28, 128],
  [140, 41, 129],
  [214, 62, 104],
  [250, 125, 94],
  [254, 190, 133],
  [255, 228, 181],
];

const height = (x: number, y: number) =>
  BUMPS.reduce((sum, [bx, by, h, w]) => sum + h * Math.exp(-((x - bx) ** 2 + (y - by) ** 2) / (2 * w * w)), 0) +
  0.12 * (x * x + y * y);

function descend(start: Point): Point[] {
  const path: Point[] = [start];
  let [x, y] = start;
  const e = 1e-3;
  for (let i = 0; i < 400; i++) {
    const gx = (height(x + e, y) - height(x - e, y)) / (2 * e);
    const gy = (height(x, y + e) - height(x, y - e)) / (2 * e);
    if (Math.hypot(gx, gy) < 0.01) break;
    x = Math.max(-1, Math.min(1, x - 0.012 * gx));
    y = Math.max(-1, Math.min(1, y - 0.012 * gy));
    path.push([x, y]);
  }
  return path;
}

function color(z: number): string {
  const t = Math.max(0, Math.min(0.999, (z + 0.75) / 1.75)) * (RAMP.length - 1);
  const i = Math.floor(t);
  const mix = RAMP[i].map((c, k) => Math.round(c + (RAMP[i + 1][k] - c) * (t - i)));
  return `rgb(${mix.join(',')})`;
}

const LossSurface: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const start = useRef<Point>(START);
  const play = useRef<(animate: boolean) => void>(() => {});

  // The surface is a square turned 45 degrees and seen from above.
  const project = useCallback((x: number, y: number, width: number): Point => {
    const s = width * 0.248;
    return [width / 2 + (x - y) * s, width * 0.43 + (x + y) * s * 0.66 - height(x, y) * s * 0.74];
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const surface = document.createElement('canvas');
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let frame = 0;

    const drawSurface = () => {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      for (const c of [canvas, surface]) {
        c.width = width * ratio;
        c.height = width * 0.82 * ratio;
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const s = surface.getContext('2d')!;
      s.setTransform(ratio, 0, 0, ratio, 0, 0);
      const at = (i: number) => (i / GRID) * 2 - 1;
      for (let i = 0; i < GRID; i++) {
        for (let j = 0; j < GRID; j++) {
          const corners = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
          s.beginPath();
          corners.forEach(([a, b]) => s.lineTo(...project(at(a), at(b), width)));
          s.closePath();
          s.fillStyle = color(height(at(i + 0.5), at(j + 0.5)));
          s.fill();
          s.strokeStyle = 'rgba(255,255,255,.28)';
          s.lineWidth = 0.7;
          s.stroke();
        }
      }
    };

    const drawPath = (path: Point[], upTo: number) => {
      ctx.clearRect(0, 0, width, width);
      ctx.drawImage(surface, 0, 0, width, width * 0.82);
      ctx.beginPath();
      path.slice(0, upTo + 1).forEach(([x, y]) => ctx.lineTo(...project(x, y, width)));
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';
      ctx.stroke();
      const [bx, by] = project(...path[upTo], width);
      const r = Math.max(8, width * 0.017);
      ctx.beginPath();
      ctx.arc(bx, by - r * 0.7, r, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.strokeStyle = '#2a1458';
      ctx.stroke();
    };

    play.current = (animate) => {
      cancelAnimationFrame(frame);
      const path = descend(start.current);
      const last = path.length - 1;
      if (!animate || still.matches) return drawPath(path, last);
      const began = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, now - began) / 2600);
        drawPath(path, Math.round(t * last));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    let first = true;
    const resize = new ResizeObserver(() => {
      if (canvas.clientWidth === width) return;
      drawSurface();
      play.current(first);
      first = false;
    });
    resize.observe(canvas);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [project]);

  const dropAt = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    let best = Infinity;
    for (let x = -1; x <= 1; x += 0.04) {
      for (let y = -1; y <= 1; y += 0.04) {
        const [px, py] = project(x, y, box.width);
        const d = Math.hypot(px - event.clientX + box.left, py - event.clientY + box.top);
        if (d < best) {
          best = d;
          start.current = [x, y];
        }
      }
    }
    play.current(true);
  };

  const dropRandom = () => {
    start.current = [Math.random() * 1.8 - 0.9, Math.random() * 1.8 - 0.9];
    play.current(true);
  };

  return (
    <figure className="surface">
      <canvas
        ref={canvasRef}
        onClick={dropAt}
        role="img"
        aria-label="A colorful 3D loss surface with a ball rolling down to a low point"
      />
      <figcaption>
        Gradient descent, the way models learn. Click the surface to drop the ball, or{' '}
        <button type="button" onClick={dropRandom}>pick a random start</button>.
      </figcaption>
    </figure>
  );
};

export default LossSurface;
