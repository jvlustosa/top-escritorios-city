'use client';

import { m } from 'framer-motion';
import CountUp from './bits/CountUp';

interface SocialProofCounterProps {
  total: number;
  verified: number;
}

export default function SocialProofCounter({ total, verified }: SocialProofCounterProps) {
  return (
    <m.div
      className="absolute bottom-4 left-5 z-10 pointer-events-none"
      initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="glass rounded-full px-3.5 py-1.5 shadow-elevated">
        <p className="text-[13px] text-[#8b8b96] flex items-center gap-1.5">
          <CountUp to={total} duration={1500} delay={400} className="text-white font-medium" />
          <span>escritórios</span>

          <span className="mx-0.5 h-3 w-px bg-white/10" />

          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping motion-reduce:hidden" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <CountUp to={verified} duration={1200} delay={500} className="text-emerald-400 font-medium" />
          <span>verificados</span>
        </p>
      </div>
    </m.div>
  );
}
