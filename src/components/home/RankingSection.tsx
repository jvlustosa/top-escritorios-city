'use client';

import { useState } from 'react';
import { RankedOffice, formatRevenueRange } from '@/data/mock-offices';
import MobileCardGrid from '@/components/MobileCardGrid';
import Reveal from '@/components/bits/Reveal';
import SpotlightCard from '@/components/bits/SpotlightCard';
import SectionHeading from './SectionHeading';

interface RankingSectionProps {
  offices: RankedOffice[];
  onSelectOffice: (office: RankedOffice) => void;
  isMobile: boolean;
}

const PREVIEW_COUNT = 10;

const tierLabels: Record<number, string> = {
  1: 'Iniciante',
  2: 'Starter',
  3: 'Pro',
  4: 'Business',
  5: 'Enterprise',
};

/** Ranked rows for desktop; the card grid already solves this shape on mobile. */
function RankRow({ office, onSelect }: { office: RankedOffice; onSelect: () => void }) {
  const isTopThree = office.rank != null && office.rank <= 3;

  return (
    <SpotlightCard
      radius={340}
      spotlightColor={office.is_plus ? '245, 197, 24' : '168, 198, 255'}
      className={`rounded-lg border transition-colors duration-300 ${
        office.is_plus ? 'border-amber-500/25' : 'border-line hover:border-line-strong'
      } bg-white/[0.02]`}
    >
      <button
        onClick={onSelect}
        className="w-full flex items-center gap-5 px-5 py-4 text-left group"
      >
        <span
          className={`w-10 shrink-0 text-right text-2xl font-bold tabular-nums leading-none select-none ${
            office.rank == null ? 'text-[#26262f]' : isTopThree ? 'text-chrome' : 'text-[#4a4a58]'
          }`}
        >
          {office.rank ?? '—'}
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 flex-wrap">
            <span className="text-white text-sm font-semibold tracking-tight truncate">
              {office.name}
            </span>
            {office.verified && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-semibold">
                <span className="h-1 w-1 rounded-full bg-emerald-400" />
                Verificado
              </span>
            )}
            {office.is_plus && (
              <span className="px-1.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-[9px] font-medium">
                Plus
              </span>
            )}
          </span>
          <span className="block text-[#6b6b78] text-xs mt-1">
            {office.city}, {office.state}
            <span className="mx-1.5 text-[#2e2e3a]">·</span>
            {tierLabels[office.tier]}
          </span>
        </span>

        <span className="hidden sm:block shrink-0 text-right">
          {office.verified && office.revenue_range ? (
            <span className="text-[#c4c4cc] text-sm font-medium tabular-nums">
              {formatRevenueRange(office.revenue_range)}
            </span>
          ) : (
            <span className="text-[#3a3a46] text-xs">sem faturamento verificado</span>
          )}
        </span>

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
          className="shrink-0 text-[#3a3a46] group-hover:text-white group-hover:translate-x-0.5 transition-all duration-300"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </SpotlightCard>
  );
}

export default function RankingSection({ offices, onSelectOffice, isMobile }: RankingSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const ranked = offices.filter((o) => o.rank != null);
  const shown = expanded ? ranked : ranked.slice(0, PREVIEW_COUNT);
  const remaining = ranked.length - PREVIEW_COUNT;

  return (
    <section id="ranking" className="border-t border-line bg-ink-900 scroll-mt-16">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Classificação"
            title="Ranking verificado"
            description="A ordem não é declarada pelo escritório. Ela vem do faturamento confirmado na integração com o Asaas, e só escritórios verificados entram na lista."
          />
        </Reveal>

        {isMobile ? (
          <MobileCardGrid offices={shown} onSelectOffice={onSelectOffice} />
        ) : (
          <div className="flex flex-col gap-2">
            {shown.map((office, i) => (
              <Reveal key={office.id} delay={Math.min(i * 0.04, 0.3)}>
                <RankRow office={office} onSelect={() => onSelectOffice(office)} />
              </Reveal>
            ))}
          </div>
        )}

        {remaining > 0 && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setExpanded((v) => !v)}
              className="px-5 py-2.5 rounded-md border border-line text-[#c4c4cc] text-sm font-medium hover:border-line-strong hover:text-white transition-colors duration-200"
            >
              {expanded ? 'Mostrar menos' : `Ver os outros ${remaining} escritórios`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
