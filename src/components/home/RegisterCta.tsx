'use client';

import Aurora from '@/components/bits/Aurora';
import Reveal from '@/components/bits/Reveal';
import Magnetic from '@/components/bits/Magnetic';

export default function RegisterCta() {
  return (
    <section className="relative border-t border-line overflow-hidden grain">
      <Aurora />
      <div className="relative mx-auto max-w-5xl px-6 py-20 sm:py-28 text-center">
        <Reveal>
          <h2 className="text-white text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
            Seu escritório ainda não tem prédio
          </h2>
          <p className="mt-5 text-[#9a9aa6] text-base leading-relaxed max-w-xl mx-auto">
            Registrar leva menos de um minuto e o escritório aparece na cidade imediatamente.
            A verificação do faturamento vem depois, quando você quiser.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Magnetic strength={5}>
              <a
                href="/register"
                className="group relative inline-flex items-center px-6 py-3 bg-white text-black text-sm font-semibold rounded-md overflow-hidden transition-all duration-200 hover:-translate-y-px hover:shadow-[0_12px_32px_-10px_rgba(255,255,255,0.5)]"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-black/10 to-transparent motion-reduce:hidden"
                />
                <span className="relative">Registrar escritório</span>
              </a>
            </Magnetic>
            <a
              href="#ranking"
              className="inline-flex items-center px-6 py-3 rounded-md border border-line text-[#c4c4cc] text-sm font-medium hover:border-line-strong hover:text-white transition-colors duration-200"
            >
              Ver o ranking
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
