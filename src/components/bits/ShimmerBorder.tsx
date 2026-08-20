'use client';

interface ShimmerBorderProps {
  children: React.ReactNode;
  className?: string;
  /** Border thickness in px. */
  thickness?: number;
  /** Two-stop conic sweep colour. */
  color?: string;
  radius?: string;
  duration?: number;
}

/**
 * A conic-gradient hairline that rotates around the element. Marks a surface as
 * elevated above its siblings — use it on at most one element per view.
 */
export default function ShimmerBorder({
  children,
  className = '',
  thickness = 1,
  color = 'rgba(255,255,255,0.7)',
  radius = '14px',
  duration = 6,
}: ShimmerBorderProps) {
  return (
    <div
      className={`relative isolate ${className}`}
      style={{ borderRadius: radius, padding: thickness }}
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 animate-[spin_var(--dur)_linear_infinite] motion-reduce:animate-none"
        style={
          {
            borderRadius: radius,
            '--dur': `${duration}s`,
            background: `conic-gradient(from 0deg, transparent 0%, ${color} 12%, transparent 28%, transparent 50%, ${color} 62%, transparent 78%)`,
          } as React.CSSProperties
        }
      />
      <span
        aria-hidden
        className="absolute inset-0 -z-10 opacity-40"
        style={{ borderRadius: radius, background: 'rgba(255,255,255,0.08)' }}
      />
      <div className="relative h-full w-full" style={{ borderRadius: `calc(${radius} - ${thickness}px)` }}>
        {children}
      </div>
    </div>
  );
}
