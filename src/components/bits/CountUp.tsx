'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface CountUpProps {
  to: number;
  /** Milliseconds for the full run. */
  duration?: number;
  delay?: number;
  className?: string;
}

/**
 * Eased integer count-up driven by rAF. Kept dependency-free (no spring) because
 * ranking figures must land on an exact value, never overshoot it.
 */
export default function CountUp({ to, duration = 1400, delay = 0, className }: CountUpProps) {
  const reduced = useReducedMotion();
  const [value, setValue] = useState(reduced ? to : 0);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (reduced || to === 0) {
      setValue(to);
      return;
    }

    let start: number | null = null;

    const timeout = setTimeout(() => {
      const tick = (now: number) => {
        if (start === null) start = now;
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(eased * to));
        if (progress < 1) frameRef.current = requestAnimationFrame(tick);
      };
      frameRef.current = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [to, duration, delay, reduced]);

  return <span className={`tabular-nums ${className ?? ''}`}>{value}</span>;
}
