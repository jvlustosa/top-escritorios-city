'use client';

import { RankedOffice } from '@/data/mock-offices';
import CountUp from '@/components/bits/CountUp';
import Reveal from '@/components/bits/Reveal';

/** Every figure here is derived from the office list, never hardcoded. */
export default function StatsStrip({ offices }: { offices: RankedOffice[] }) {
  const verified = offices.filter((o) => o.verified).length;
  const cities = new Set(offices.map((o) => o.city)).size;
  const states = new Set(offices.map((o) => o.state)).size;

  const stats = [
    { label: 'Escritórios na cidade', value: offices.length },
    { label: 'Faturamento verificado', value: verified },
    { label: 'Cidades', value: cities },
    { label: 'Estados', value: states },
  ];

  return (
    <section className="border-t border-line bg-ink-900">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-line/70 [&>*:nth-child(-n+2)]:border-b [&>*:nth-child(-n+2)]:border-line/70 md:[&>*]:border-b-0 [&>*:nth-child(odd)]:border-l-0 md:[&>*:nth-child(odd)]:border-l">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="px-5 py-6 sm:px-6">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#6b6b78] font-medium">
                  {s.label}
                </p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-chrome tabular-nums">
                  <CountUp to={s.value} duration={1200} delay={150} />
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
