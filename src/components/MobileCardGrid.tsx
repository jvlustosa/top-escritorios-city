'use client';

import { m, useReducedMotion } from 'framer-motion';
import { RankedOffice } from '@/data/mock-offices';
import SpotlightCard from './bits/SpotlightCard';

interface MobileCardGridProps {
  offices: RankedOffice[];
  onSelectOffice: (office: RankedOffice) => void;
}

const tierLabels: Record<number, string> = {
  1: 'Iniciante',
  2: 'Starter',
  3: 'Pro',
  4: 'Business',
  5: 'Enterprise',
};

/** Top three ranks get a metallic numeral; the rest stay quiet. */
function rankClass(rank: number | null): string {
  if (rank === null) return 'text-[#26262f]';
  if (rank <= 3) return 'text-chrome';
  return 'text-[#4a4a58]';
}

export default function MobileCardGrid({ offices, onSelectOffice }: MobileCardGridProps) {
  const reduced = useReducedMotion();

  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
      {offices.map((office, i) => (
        <m.div
          key={office.id}
          initial={reduced ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.5,
            delay: Math.min(i * 0.045, 0.5),
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <SpotlightCard
            radius={260}
            spotlightColor={office.is_plus ? '245, 197, 24' : '168, 198, 255'}
            className={`rounded-lg border transition-colors duration-300 ${
              office.is_plus
                ? 'border-amber-500/25 bg-gradient-to-b from-amber-500/[0.04] to-transparent'
                : 'border-line bg-ink-850'
            }`}
          >
            <button
              onClick={() => onSelectOffice(office)}
              className="w-full text-left p-4 active:bg-white/[0.03] transition-colors group"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className={`text-2xl font-bold tabular-nums w-8 text-right select-none leading-none ${rankClass(
                      office.rank
                    )}`}
                  >
                    {office.rank ?? '—'}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-white truncate tracking-tight">
                      {office.name}
                    </h3>
                    <p className="text-[#6b6b78] text-xs mt-0.5">
                      {office.city}, {office.state}
                    </p>
                  </div>
                </div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[#333] group-active:text-white flex-shrink-0 mt-1 ml-2 transition-all duration-300 group-active:translate-x-0.5"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </div>

              <div className="flex gap-1.5 mt-2.5 ml-11 flex-wrap">
                {office.verified ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] rounded-full">
                    <span className="h-1 w-1 rounded-full bg-emerald-400" />
                    Verificado
                  </span>
                ) : (
                  <span className="px-2 py-0.5 bg-white/[0.04] border border-white/[0.05] text-[#5a5a66] text-[10px] rounded-full">
                    Não verificado
                  </span>
                )}
                <span className="px-2 py-0.5 bg-white/[0.04] border border-white/[0.05] text-[#8b8b96] text-[10px] rounded-full">
                  {tierLabels[office.tier]}
                </span>
                {office.chat_juridico_client && (
                  <span className="px-2 py-0.5 bg-white/[0.04] border border-white/[0.05] text-[#8b8b96] text-[10px] rounded-full">
                    Chat Juridico
                  </span>
                )}
                {office.is_plus && (
                  <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/25 text-amber-400 text-[10px] font-medium rounded-full">
                    Plus
                  </span>
                )}
              </div>
            </button>
          </SpotlightCard>
        </m.div>
      ))}
    </div>
  );
}
