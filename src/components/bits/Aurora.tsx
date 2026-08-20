'use client';

interface AuroraProps {
  className?: string;
  /** 0–1. Keep low: this sits under content that must stay readable. */
  intensity?: number;
}

/**
 * Two slow-drifting colour fields. The only place chroma enters the interface —
 * it lives strictly in the background layer, never on text or controls.
 * The two hues are kept apart with a tight falloff: when they overlap they mix
 * into a grey-violet haze that reads as a smudge instead of a glow.
 */
export default function Aurora({ className = '', intensity = 1 }: AuroraProps) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute -top-1/3 -left-1/4 h-[75%] w-[70%] rounded-full blur-3xl animate-aurora-drift"
        style={{
          background: 'radial-gradient(circle, rgba(168,198,255,0.18) 0%, transparent 55%)',
          opacity: intensity,
        }}
      />
      <div
        className="absolute -top-1/4 right-[-25%] h-[65%] w-[60%] rounded-full blur-3xl animate-aurora-drift"
        style={{
          background: 'radial-gradient(circle, rgba(157,140,255,0.10) 0%, transparent 55%)',
          animationDelay: '-7s',
          opacity: intensity,
        }}
      />
    </div>
  );
}
