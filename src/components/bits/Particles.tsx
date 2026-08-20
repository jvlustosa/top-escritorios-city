'use client';

import { useEffect, useRef } from 'react';

interface ParticlesProps {
  /** Particle count at 1x density; scaled down on small viewports. */
  count?: number;
  color?: string;
  className?: string;
  /** px per second. */
  speed?: number;
}

/**
 * Slow drifting dust rendered to a canvas. Sits behind chrome, never behind the
 * 3D scene (WebGL already owns that surface). Stops entirely when the tab is
 * hidden or the user asked for reduced motion.
 */
export default function Particles({
  count = 48,
  color = 'rgba(255,255,255,0.5)',
  className = '',
  speed = 8,
}: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let raf: number | null = null;
    let last = performance.now();

    const n = window.innerWidth < 768 ? Math.round(count / 2) : count;
    const dots = Array.from({ length: n }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -(Math.random() * 0.6 + 0.2),
      a: Math.random() * 0.6 + 0.15,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);

      for (const d of dots) {
        d.x += (d.vx * speed * dt) / width;
        d.y += (d.vy * speed * dt) / height;
        if (d.y < -0.02) d.y = 1.02;
        if (d.x < -0.02) d.x = 1.02;
        if (d.x > 1.02) d.x = -0.02;

        ctx.globalAlpha = d.a;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(d.x * width, d.y * height, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf === null) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      if (raf !== null) {
        cancelAnimationFrame(raf);
        raf = null;
      }
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    resize();
    start();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [count, color, speed]);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none ${className}`} />;
}
