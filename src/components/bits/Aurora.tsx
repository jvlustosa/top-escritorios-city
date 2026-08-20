'use client';

interface AuroraProps {
  className?: string;
  /** 0–1. Keep low: this sits under content that must stay readable. */
  intensity?: number;
}

/**
 * Two slow-drifting colour fields. The only place chroma enters the interface —
 * it lives strictly in the background layer, never on text or controls.
 */
export default function Aurora({ className = '', intensity = 1 }: AuroraProps) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute -top-1/3 -left-1/4 h-[80%] w-[80%] rounded-full blur-3xl animate-aurora-drift"
        style={{
          background: 'radial-gradient(circle, rgba(168,198,255,0.16) 0%, transparent 65%)',
          opacity: intensity,
        }}
      />
      <div
        className="absolute -top-1/4 right-[-15%] h-[70%] w-[70%] rounded-full blur-3xl animate-aurora-drift"
        style={{
          background: 'radial-gradient(circle, rgba(157,140,255,0.14) 0%, transparent 65%)',
          animationDelay: '-7s',
          opacity: intensity,
        }}
      />
    </div>
  );
}
