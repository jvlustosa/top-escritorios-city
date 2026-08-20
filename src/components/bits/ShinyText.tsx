'use client';

interface ShinyTextProps {
  children: React.ReactNode;
  /** Seconds per sweep. Slower reads as expensive; faster reads as a toy. */
  speed?: number;
  className?: string;
  /** Base colour the sweep travels over. */
  baseColor?: string;
  highlightColor?: string;
}

/**
 * A highlight that sweeps across muted text. Pure CSS gradient animation —
 * no JS on the main thread, and it is disabled by the global reduced-motion rule.
 */
export default function ShinyText({
  children,
  speed = 5,
  className = '',
  baseColor = '#6b6b78',
  highlightColor = '#ffffff',
}: ShinyTextProps) {
  return (
    <span
      className={`bg-clip-text text-transparent animate-shimmer ${className}`}
      style={{
        backgroundImage: `linear-gradient(100deg, ${baseColor} 40%, ${highlightColor} 50%, ${baseColor} 60%)`,
        backgroundSize: '200% auto',
        animationDuration: `${speed}s`,
      }}
    >
      {children}
    </span>
  );
}
