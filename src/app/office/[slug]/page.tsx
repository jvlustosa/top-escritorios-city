import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { OFFICES_SELECT_MEMBER, OFFICES_SELECT_PUBLIC } from '@/lib/offices-columns';
import { createClient } from '@/utils/supabase/server';
import { PRACTICE_AREAS } from '@/data/practice-areas';
import LocationMapWrapper from './LocationMapWrapper';
import Aurora from '@/components/bits/Aurora';
import Particles from '@/components/bits/Particles';
import BlurText from '@/components/bits/BlurText';
import CountUp from '@/components/bits/CountUp';
import Reveal from '@/components/bits/Reveal';
import SpotlightCard from '@/components/bits/SpotlightCard';

const tierLabels: Record<number, string> = {
  1: 'Iniciante',
  2: 'Starter',
  3: 'Pro',
  4: 'Business',
  5: 'Enterprise',
};

const tierDescriptions: Record<number, string> = {
  1: 'Escritório em fase inicial de estruturação digital.',
  2: 'Operação digital estabelecida, com processos em consolidação.',
  3: 'Estrutura consolidada e presença digital madura.',
  4: 'Operação de grande porte com times especializados.',
  5: 'Referência nacional em estrutura e presença digital.',
};

/** Section heading with a fading hairline rule to its right. */
function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8">
      <p className="text-[10px] uppercase tracking-[0.18em] text-[#6b6b78] font-medium">{eyebrow}</p>
      <div className="mt-2.5 flex items-center gap-5">
        <h2 className="text-white text-2xl font-semibold tracking-tight whitespace-nowrap">{title}</h2>
        <span className="h-px flex-1 bg-gradient-to-r from-white/12 to-transparent" />
      </div>
    </div>
  );
}

/** A single figure in the credibility strip. */
function Stat({
  label,
  value,
  count,
  suffix,
}: {
  label: string;
  value?: string;
  count?: number;
  suffix?: string;
}) {
  return (
    <div className="px-5 py-5 sm:px-6">
      <p className="text-[10px] uppercase tracking-[0.16em] text-[#6b6b78] font-medium">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-chrome tabular-nums">
        {count != null ? <CountUp to={count} duration={1200} delay={200} /> : value}
        {suffix ? <span className="text-[#6b6b78] text-base font-normal ml-1">{suffix}</span> : null}
      </p>
    </div>
  );
}

/** Tower used in the tier comparison. */
function TierBuilding({ tier, verified, label }: { tier: number; verified: boolean; label: string }) {
  const height = tier * 28 + 20;
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="w-16 rounded-t-sm border-x border-t"
        style={{
          height: `${height}px`,
          background: verified
            ? 'linear-gradient(to top, #3a3a46 0%, #8f9aa8 60%, #ffffff 100%)'
            : 'linear-gradient(to top, #14141a 0%, #26262f 100%)',
          borderColor: verified ? 'rgba(255,255,255,0.35)' : '#26262f',
          boxShadow: verified ? '0 0 30px -6px rgba(168,198,255,0.5)' : 'none',
        }}
      >
        <div className="h-full flex flex-col justify-evenly items-center py-2">
          {Array.from({ length: Math.min(tier, 4) }).map((_, i) => (
            <div
              key={i}
              className="w-6 h-1.5 rounded-[1px]"
              style={{ backgroundColor: verified ? 'rgba(0,0,0,0.45)' : '#101014' }}
            />
          ))}
        </div>
      </div>
      <p
        className="text-[10px] text-center leading-tight max-w-[110px]"
        style={{ color: verified ? '#c4c4cc' : '#6b6b78' }}
      >
        {label}
      </p>
    </div>
  );
}

export default async function OfficePage({ params }: { params: { slug: string } }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data: office, error } = user
    ? await supabase
        .from('offices')
        .select(OFFICES_SELECT_MEMBER)
        .eq('slug', params.slug)
        .single()
    : await supabase
        .from('offices')
        .select(OFFICES_SELECT_PUBLIC)
        .eq('slug', params.slug)
        .single();

  if (error || !office) {
    notFound();
  }

  const nextTier = Math.min((office.tier ?? 1) + 1, 5);
  const areas = (office.practice_areas ?? [])
    .map((id: string) => PRACTICE_AREAS.find((a) => a.id === id))
    .filter(Boolean) as typeof PRACTICE_AREAS;

  const foundedYear = office.created_at ? new Date(office.created_at).getFullYear() : null;
  const isWhatsApp = Boolean(office.website_url?.includes('wa.me'));

  return (
    <div className="min-h-screen bg-black text-[#e6e6e9]">
      {/* ───────────────────────── Nav ───────────────────────── */}
      <header className="sticky top-0 z-40 glass-strong">
        <div className="mx-auto max-w-5xl px-6 h-14 flex items-center justify-between">
          <a href="/" className="text-[15px] font-semibold tracking-tight">
            <span className="text-chrome">top</span>
            <span className="text-[#6b6b78]">.escritorio</span>
            <span className="text-[#9a9aa6]">.ai</span>
          </a>
          <nav className="flex items-center gap-5">
            <a href="/" className="hidden sm:block text-[#8b8b96] hover:text-white text-[13px] transition-colors">
              Ranking
            </a>
            {office.website_url && (
              <a
                href={office.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 bg-white text-black text-[12px] font-semibold rounded-md hover:bg-[#e6e6e9] transition-all duration-200 hover:-translate-y-px"
              >
                {isWhatsApp ? 'Falar agora' : 'Visitar site'}
              </a>
            )}
          </nav>
        </div>
      </header>

      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="relative overflow-hidden grain border-b border-line">
        <Aurora />
        <Particles className="absolute inset-0 h-full w-full" count={40} />

        <div className="relative mx-auto max-w-5xl px-6 pt-16 pb-14 sm:pt-24 sm:pb-20">
          <div className="flex flex-col sm:flex-row sm:items-center gap-7">
            {/* Identity mark */}
            <div className="shrink-0">
              {office.logo_url ? (
                <div className="relative h-24 w-24 rounded-xl border border-line bg-ink-850 flex items-center justify-center overflow-hidden shadow-elevated">
                  <Image
                    src={office.logo_url}
                    alt={`Logo ${office.name}`}
                    width={140}
                    height={140}
                    className="object-contain max-h-16 max-w-[80%]"
                  />
                </div>
              ) : (
                <div className="h-24 w-24 rounded-xl border border-line bg-ink-850 flex items-center justify-center shadow-elevated">
                  <span className="text-4xl font-semibold text-chrome">{office.name[0]}</span>
                </div>
              )}
            </div>

            <div className="min-w-0">
              {office.verified && (
                <div className="mb-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-semibold shadow-glow-emerald">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  Faturamento verificado via Asaas
                </div>
              )}

              <BlurText
                as="h1"
                text={office.name}
                className="text-white text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.05]"
              />

              <p className="mt-4 text-[#9a9aa6] text-base leading-relaxed max-w-xl">
                {tierDescriptions[office.tier] ?? tierDescriptions[1]}{' '}
                Atuação em {office.city}, {office.state}.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {office.website_url && (
                  <a
                    href={office.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black text-sm font-semibold rounded-md overflow-hidden transition-all duration-200 hover:-translate-y-px hover:shadow-[0_10px_28px_-10px_rgba(255,255,255,0.5)]"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-black/10 to-transparent motion-reduce:hidden"
                    />
                    <span className="relative">
                      {isWhatsApp ? 'Falar com o escritório' : 'Visitar o site'}
                    </span>
                  </a>
                )}
                <a
                  href="/"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-line text-[#c4c4cc] text-sm font-medium hover:border-line-strong hover:text-white transition-colors duration-200"
                >
                  Ver no ranking 3D
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────── Credibility strip ──────────────────── */}
      <section className="border-b border-line bg-ink-900">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-line/70 [&>*:nth-child(-n+2)]:border-b [&>*:nth-child(-n+2)]:border-line/70 md:[&>*]:border-b-0 [&>*:nth-child(odd)]:border-l-0 md:[&>*:nth-child(odd)]:border-l">
            <Stat label="Porte" value={tierLabels[office.tier]} />
            <Stat label="Nível" count={office.tier} suffix="/5" />
            <Stat label="Áreas de atuação" count={areas.length} />
            <Stat label="Na plataforma desde" value={foundedYear ? String(foundedYear) : '—'} />
          </div>
        </div>
      </section>

      {/* ───────────────────────── Sobre ───────────────────────── */}
      {office.description && (
        <section className="border-b border-line">
          <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
            <Reveal>
              <SectionHeading eyebrow="O escritório" title="Sobre" />
              <p className="text-[#b4b4bd] text-lg leading-[1.75] max-w-2xl">{office.description}</p>
            </Reveal>
          </div>
        </section>
      )}

      {/* ─────────────────── Áreas de atuação ─────────────────── */}
      {areas.length > 0 && (
        <section className="border-b border-line bg-ink-900">
          <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
            <Reveal>
              <SectionHeading eyebrow="Especialidades" title="Áreas de atuação" />
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {areas.map((area, i) => (
                <Reveal key={area.id} delay={Math.min(i * 0.05, 0.3)}>
                  <SpotlightCard
                    radius={260}
                    className="h-full rounded-lg border border-line bg-white/[0.02] hover:border-line-strong transition-colors duration-300"
                  >
                    <div className="p-5 flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white/[0.04] border border-white/[0.06]">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-[#9a9aa6]"
                        >
                          <path d={area.icon} />
                        </svg>
                      </span>
                      <div>
                        <h3 className="text-white text-sm font-semibold tracking-tight">{area.label}</h3>
                        <p className="text-[#6b6b78] text-[12px] mt-1 leading-snug">
                          Atendimento especializado nesta área.
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────── Presença na cidade ─────────────────── */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <Reveal>
            <SectionHeading eyebrow="Ranking" title="Presença na cidade" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-[#b4b4bd] text-base leading-relaxed max-w-lg">
                  Cada escritório ocupa um prédio na cidade 3D. A altura acompanha o porte, e apenas
                  escritórios com faturamento verificado recebem a fachada iluminada.
                </p>
                <p className="mt-4 text-[#6b6b78] text-sm">
                  {office.tier === 5
                    ? 'Presença máxima: arranha-céu na cidade.'
                    : office.tier >= 3
                    ? 'Prédio de destaque na cidade.'
                    : 'Escritório em crescimento.'}
                </p>
              </div>

              <div className="flex items-end gap-2 h-36">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-11 rounded-t-sm transition-all duration-500"
                    style={{
                      height: `${(i + 1) * 26}px`,
                      background:
                        i < office.tier
                          ? office.verified
                            ? 'linear-gradient(to top, #3a3a46 0%, #8f9aa8 60%, #ffffff 100%)'
                            : 'linear-gradient(to top, #1c1c23 0%, #4a4a58 100%)'
                          : '#0e0e12',
                      boxShadow:
                        i < office.tier && office.verified
                          ? '0 0 24px -8px rgba(168,198,255,0.55)'
                          : 'none',
                    }}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────── Verificação / upgrade ─────────────────── */}
      <section className="border-b border-line bg-ink-900">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <Reveal>
            {office.verified ? (
              <SpotlightCard
                spotlightColor="52, 211, 153"
                radius={420}
                className="rounded-xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/[0.05] to-transparent"
              >
                <div className="p-8 sm:p-10">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-emerald-400/80 font-medium">
                    Confiança
                  </p>
                  <h2 className="mt-2.5 text-white text-2xl font-semibold tracking-tight">
                    Faturamento verificado
                  </h2>
                  <p className="mt-4 text-[#9a9aa6] text-base leading-relaxed max-w-xl">
                    A posição deste escritório no ranking não é declarada: ela vem da integração
                    direta com a conta Asaas, conferida automaticamente pela plataforma.
                  </p>
                  <div className="mt-7 flex items-center gap-2.5">
                    <span className="text-[#5a5a66] text-[11px]">dados financeiros via</span>
                    <Image src="/brands/asaas-logo.svg" alt="Asaas" width={52} height={16} className="opacity-70" />
                  </div>
                </div>
              </SpotlightCard>
            ) : (
              <SpotlightCard
                radius={420}
                className="rounded-xl border border-line bg-white/[0.02]"
              >
                <div className="p-8 sm:p-10">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#6b6b78] font-medium">
                    Este escritório
                  </p>
                  <h2 className="mt-2.5 text-white text-2xl font-semibold tracking-tight">
                    Ainda não verificado
                  </h2>
                  <p className="mt-4 text-[#9a9aa6] text-base leading-relaxed max-w-xl">
                    Conecte a conta Asaas para confirmar o faturamento, entrar no ranking e liberar a
                    fachada iluminada na cidade 3D.
                  </p>

                  <div className="mt-10 flex items-end justify-center gap-10 sm:gap-16">
                    <TierBuilding tier={office.tier} verified={false} label="Prédio atual" />
                    <div className="mb-10">
                      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4a4a58" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </div>
                    <TierBuilding tier={nextTier} verified label="Com verificação Asaas" />
                  </div>

                  <a
                    href="/register"
                    className="group relative mt-10 inline-flex items-center px-6 py-3 bg-white text-black text-sm font-semibold rounded-md overflow-hidden transition-all duration-200 hover:-translate-y-px hover:shadow-[0_10px_28px_-10px_rgba(255,255,255,0.5)]"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-black/10 to-transparent motion-reduce:hidden"
                    />
                    <span className="relative">Verificar agora</span>
                  </a>
                </div>
              </SpotlightCard>
            )}
          </Reveal>
        </div>
      </section>

      {/* ─────────────────── Localização ─────────────────── */}
      {office.latitude != null && office.longitude != null && (
        <section className="border-b border-line">
          <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
            <Reveal>
              <SectionHeading eyebrow="Onde estamos" title="Localização" />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grid gap-6 lg:grid-cols-[280px_1fr] lg:items-start">
                <div className="rounded-lg border border-line bg-white/[0.02] p-5">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#6b6b78] font-medium">
                    Cidade
                  </p>
                  <p className="mt-2 text-white text-lg font-semibold tracking-tight">
                    {office.city}
                  </p>
                  <p className="text-[#6b6b78] text-sm mt-0.5">{office.state}</p>
                </div>
                <div className="rounded-lg border border-line overflow-hidden">
                  <LocationMapWrapper
                    latitude={office.latitude}
                    longitude={office.longitude}
                    name={office.name}
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ─────────────────── Canais de atendimento ─────────────────── */}
      {(office.website_url || office.instagram_url || office.linkedin_url) && (
        <section className="border-b border-line bg-ink-900">
          <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
            <Reveal>
              <SectionHeading eyebrow="Contato" title="Canais de atendimento" />
            </Reveal>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {office.website_url && (
                <Reveal>
                  <SpotlightCard
                    radius={260}
                    spotlightColor={isWhatsApp ? '37, 211, 102' : '168, 198, 255'}
                    className="h-full rounded-lg border border-line bg-white/[0.02] hover:border-line-strong transition-colors duration-300"
                  >
                    <a
                      href={office.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-5 group"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white/[0.04] border border-white/[0.06] text-[#9a9aa6] group-hover:text-white transition-colors">
                        {isWhatsApp ? (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                          </svg>
                        ) : (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="2" y1="12" x2="22" y2="12" />
                            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                          </svg>
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-semibold tracking-tight">
                          {isWhatsApp ? 'WhatsApp' : 'Site institucional'}
                        </p>
                        <p className="text-[#6b6b78] text-[12px] mt-0.5">
                          {isWhatsApp ? 'Atendimento direto' : 'Conheça o escritório'}
                        </p>
                      </div>
                    </a>
                  </SpotlightCard>
                </Reveal>
              )}

              {office.instagram_url && (
                <Reveal delay={0.06}>
                  <SpotlightCard
                    radius={260}
                    className="h-full rounded-lg border border-line bg-white/[0.02] hover:border-line-strong transition-colors duration-300"
                  >
                    <a
                      href={office.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-5 group"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white/[0.04] border border-white/[0.06] text-[#9a9aa6] group-hover:text-white transition-colors">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="2" width="20" height="20" rx="5" />
                          <circle cx="12" cy="12" r="5" />
                          <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-semibold tracking-tight">Instagram</p>
                        <p className="text-[#6b6b78] text-[12px] mt-0.5">Bastidores e conteúdo</p>
                      </div>
                    </a>
                  </SpotlightCard>
                </Reveal>
              )}

              {office.linkedin_url && (
                <Reveal delay={0.12}>
                  <SpotlightCard
                    radius={260}
                    className="h-full rounded-lg border border-line bg-white/[0.02] hover:border-line-strong transition-colors duration-300"
                  >
                    <a
                      href={office.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-5 group"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white/[0.04] border border-white/[0.06] text-[#9a9aa6] group-hover:text-white transition-colors">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="2" width="20" height="20" rx="2" />
                          <line x1="8" y1="11" x2="8" y2="16" />
                          <line x1="8" y1="8" x2="8" y2="8.01" strokeWidth="2" />
                          <path d="M12 16v-5c0-1 1-2 2-2s2 1 2 2v5" />
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-semibold tracking-tight">LinkedIn</p>
                        <p className="text-[#6b6b78] text-[12px] mt-0.5">Perfil profissional</p>
                      </div>
                    </a>
                  </SpotlightCard>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ───────────────────────── Footer ───────────────────────── */}
      <footer className="relative overflow-hidden">
        <Aurora intensity={0.4} />
        <div className="relative mx-auto max-w-5xl px-6 py-14">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8">
            <div>
              <a href="/" className="text-[15px] font-semibold tracking-tight">
                <span className="text-chrome">top</span>
                <span className="text-[#6b6b78]">.escritorio</span>
                <span className="text-[#9a9aa6]">.ai</span>
              </a>
              <p className="mt-3 text-[#5a5a66] text-[12px] leading-relaxed max-w-sm">
                Ranking dos escritórios mais digitais do Brasil. Esta é uma plataforma de tecnologia
                e não presta serviços ou orientação jurídica.
              </p>
            </div>
            <nav className="flex flex-col gap-2.5 text-[13px]">
              <a href="/" className="text-[#8b8b96] hover:text-white transition-colors">Ranking</a>
              <a href="/register" className="text-[#8b8b96] hover:text-white transition-colors">Registrar escritório</a>
              <a href="/termos" className="text-[#8b8b96] hover:text-white transition-colors">Termos</a>
              <a href="/privacidade" className="text-[#8b8b96] hover:text-white transition-colors">Privacidade</a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
