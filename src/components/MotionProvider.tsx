'use client';

import { LazyMotion, domAnimation } from 'framer-motion';

/**
 * Loads only the DOM animation feature set (~18kB) instead of the full motion
 * bundle. `strict` makes any `motion.*` usage throw at runtime, which keeps the
 * codebase on the lightweight `m.*` components.
 *
 * Consequence: layout animations (`layoutId`, `layout`) are NOT available.
 * Slide-between-options indicators must be built with transforms.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
