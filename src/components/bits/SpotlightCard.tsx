'use client';

import { useCallback, useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  /** rgb triplet, e.g. "168, 198, 255". */
  spotlightColor?: string;
  /** Radius of the light pool in px. */
  radius?: number;
}

/**
 * Card whose border and surface pick up a light pool that follows the cursor.
 * The effect is driven by CSS custom properties written on pointermove, so React
 * never re-renders while the pointer travels.
 */
export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = '255, 255, 255',
  radius = 320,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const handleMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      className={`relative overflow-hidden isolate ${className}`}
      style={
        {
          '--spot': spotlightColor,
          '--radius': `${radius}px`,
        } as React.CSSProperties
      }
    >
      {/* Border highlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-300"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(var(--radius) circle at var(--mx, 50%) var(--my, 50%), rgba(var(--spot), 0.10), transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}
