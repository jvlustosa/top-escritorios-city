'use client';

import { m, useReducedMotion, type Variants } from 'framer-motion';

interface AnimatedListProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}

const container = (stagger: number, delay: number): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

const item: Variants = {
  hidden: { opacity: 0, y: 16, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

/** Staggered reveal for a collection. Children are wrapped, not cloned. */
export default function AnimatedList({
  children,
  className,
  stagger = 0.06,
  delay = 0.1,
}: AnimatedListProps) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <m.div
      className={className}
      variants={container(stagger, delay)}
      initial="hidden"
      animate="visible"
    >
      {Array.isArray(children)
        ? children.map((child, i) => (
            <m.div key={i} variants={item}>
              {child}
            </m.div>
          ))
        : children}
    </m.div>
  );
}
