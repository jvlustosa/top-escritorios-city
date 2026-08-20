'use client';

import Reveal from '@/components/bits/Reveal';
import SpotlightCard from '@/components/bits/SpotlightCard';
import PixReceipt from './PixReceipt';
import SectionHeading from './SectionHeading';

const STEPS = [
  {
    n: '01',
    title: 'Registre o escritório',
    desc: 'Nome, cidade e áreas de atuação. O prédio aparece na cidade 3D em seguida.',
  },
  {
    n: '02',
    title: 'Conecte a conta Asaas',
    desc: 'A integração lê apenas a faixa de faturamento. Nada é declarado manualmente.',
  },
  {
    n: '03',
    title: 'Entre no ranking',
    desc: 'Com o faturamento confirmado, o escritório é classificado e ganha a fachada iluminada.',
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="border-t border-line scroll-mt-16">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Verificação"
            title="Como funciona"
            description="Três passos, e nenhum deles depende de o escritório informar o próprio faturamento."
          />
        </Reveal>

        <div className="grid gap-3 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.08}>
              <SpotlightCard
                radius={280}
                className="h-full rounded-lg border border-line bg-white/[0.02] hover:border-line-strong transition-colors duration-300"
              >
                <div className="p-6">
                  <span className="text-chrome text-3xl font-bold tabular-nums leading-none">
                    {step.n}
                  </span>
                  <h3 className="mt-5 text-white text-base font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[#8b8b96] text-[13px] leading-relaxed">{step.desc}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* What the integration actually reads — the receipt makes step 02 concrete */}
        <Reveal delay={0.24}>
          <div className="mt-12 grid gap-8 md:grid-cols-2 md:items-center">
            <div className="order-2 md:order-1">
              <h3 className="text-white text-lg font-semibold tracking-tight">
                O faturamento chega pronto
              </h3>
              <p className="mt-3 text-[#8b8b96] text-[13px] leading-relaxed">
                Cada recebimento liquidado na conta do escritório entra no cálculo da faixa. O
                ranking nunca pede um número: ele soma o que já foi pago.
              </p>
              <p className="mt-4 text-[#6b6b78] text-[12px] leading-relaxed">
                A integração lê apenas o valor e a data da liquidação. Nome do pagador, documento e
                descrição da cobrança não saem do Asaas.
              </p>
            </div>
            <div className="order-1 md:order-2 flex justify-center md:justify-end">
              <PixReceipt />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
