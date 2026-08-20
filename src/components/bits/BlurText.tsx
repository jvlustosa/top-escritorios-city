'use client';

import { m, useReducedMotion, type Variants } from 'framer-motion';

interface BlurTextProps {
  text: string;
  /** Reveal one word at a time (default) or one character at a time. */
  by?: 'word' | 'char';
  /** Seconds between each unit. */
  stagger?: number;
  delay?: number;
  className?: string;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3';
}

const container = (stagger: number, delay: number): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

const unit: Variants = {
  hidden: { opacity: 0, y: 12, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Text that resolves out of a blur, unit by unit. Used for headings and any
 * copy that should feel like it is "developing" rather than popping in.
 */
export default function BlurText({
  text,
  by = 'word',
  stagger = 0.045,
  delay = 0,
  className,
  as = 'span',
}: BlurTextProps) {
  const reduced = useReducedMotion();
  const MotionTag = m[as];

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{text}</Tag>;
  }

  const units = by === 'word' ? text.split(' ') : Array.from(text);

  return (
    <MotionTag
      className={className}
      variants={container(stagger, delay)}
      initial="hidden"
      animate="visible"
      aria-label={text}
    >
      {units.map((u, i) => (
        <m.span
          key={`${u}-${i}`}
          variants={unit}
          aria-hidden
          className="inline-block whitespace-pre"
          style={{ willChange: 'transform, filter, opacity' }}
        >
          {u}
          {by === 'word' && i < units.length - 1 ? ' ' : ''}
        </m.span>
      ))}
    </MotionTag>
  );
}
