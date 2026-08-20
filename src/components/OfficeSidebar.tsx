'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { RankedOffice, formatRevenueRange } from '@/data/mock-offices';
import { PRACTICE_AREAS } from '@/data/practice-areas';
import Tooltip from './Tooltip';
import BlurText from './bits/BlurText';
import SpotlightCard from './bits/SpotlightCard';

const LocationMap = dynamic(() => import('./LocationMap'), { ssr: false });

interface OfficeSidebarProps {
  office: RankedOffice | null;
  onClose: () => void;
  allOffices?: RankedOffice[];
}

const tierLabels: Record<number, string> = {
  1: 'Iniciante',
  2: 'Starter',
  3: 'Pro',
  4: 'Business',
  5: 'Enterprise',
};

/** Section label — one consistent treatment for every block heading. */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[#6b6b78] text-[10px] uppercase tracking-[0.14em] font-medium">{children}</p>
  );
}

export default function OfficeSidebar({ office, onClose, allOffices = [] }: OfficeSidebarProps) {
  const reduced = useReducedMotion();

  // Escape closes the panel — it covers most of the viewport on mobile
  useEffect(() => {
    if (!office) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [office, onClose]);

  const sameCityVerified = office
    ? allOffices.filter((o) => o.id !== office.id && o.city === office.city && o.verified).length
    : 0;

  const estimatedPosition = office
    ? allOffices.filter((o) => o.verified && o.tier > office.tier).length + 1
    : 0;

  return (
    <AnimatePresence>
      {office && (
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
        <m.div
          className="fixed inset-0 z-50 bg-black/70 md:bg-black/40 backdrop-blur-[2px]"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
          <m.aside
            className="absolute right-0 top-0 h-full w-full max-w-[520px] bg-ink-900 border-l border-line overflow-y-auto shadow-floating grain"
            onClick={(e) => e.stopPropagation()}
            initial={reduced ? { opacity: 0 } : { x: '100%' }}
            animate={reduced ? { opacity: 1 } : { x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 36, mass: 0.9 }}
          >
            {/* Ambient wash behind the header so the panel does not read as a flat slab */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-64"
              style={{
                background:
                  'radial-gradient(120% 100% at 50% 0%, rgba(168,198,255,0.07) 0%, transparent 70%)',
              }}
            />

            <div className="relative p-6 sm:p-8 pb-10">
              <button
                onClick={onClose}
                className="absolute top-5 right-5 sm:top-7 sm:right-7 w-10 h-10 flex items-center justify-center rounded-full glass text-[#8b8b96] hover:text-white hover:bg-white/[0.08] transition-all duration-200 hover:scale-105 active:scale-95"
                aria-label="Fechar"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              {/* ── Header ── */}
              <div className="pr-10">
                {office.logo_url && (
                  <div className="mb-5 w-full h-20 relative rounded-lg border border-line bg-ink-850 flex items-center justify-center overflow-hidden">
                    <div
                      aria-hidden
                      className="absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(80% 120% at 50% 0%, rgba(255,255,255,0.05), transparent 70%)',
                      }}
                    />
                    <Image
                      src={office.logo_url}
                      alt={`Logo ${office.name}`}
                      width={180}
                      height={60}
                      className="relative object-contain max-h-14"
                    />
                  </div>
                )}

                <div className="flex items-start gap-3">
                  {office.rank != null && (
                    <span
                      className={`text-[46px] font-bold leading-none tabular-nums select-none -mt-1 ${
                        office.rank <= 3 ? 'text-chrome' : 'text-[#3a3a46]'
                      }`}
                    >
                      {office.rank}
                    </span>
                  )}
                  <div className="min-w-0 pt-0.5">
                    <BlurText
                      as="h2"
                      text={office.name}
                      className="text-white text-lg font-semibold leading-snug tracking-tight"
                    />
                    <div className="flex items-center gap-1 mt-1">
                      <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="text-[#5a5a66] flex-shrink-0">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                      </svg>
                      <span className="text-[#8b8b96] text-xs">
                        {office.city}, {office.state}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Badges ── */}
              <div className="flex gap-1.5 mt-6 flex-wrap">
                {office.verified && (
                  <Tooltip
                    content={<>Faturamento confirmado via integração com <span className="text-white font-semibold">Asaas</span>. Dados financeiros verificados automaticamente.</>}
                  >
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-semibold rounded-full cursor-help shadow-glow-emerald">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      Verificado pelo Asaas
                    </span>
                  </Tooltip>
                )}
                <span className="px-2.5 py-1 bg-white/[0.04] border border-white/[0.06] text-[#9a9aa6] text-[10px] rounded-full">
                  {tierLabels[office.tier]}
                </span>
                {office.chat_juridico_client && (
                  <span className="px-2.5 py-1 bg-white/[0.04] border border-white/[0.06] text-[#9a9aa6] text-[10px] rounded-full">
                    Chat Juridico
                  </span>
                )}
                {office.is_plus && (
                  <span className="px-2.5 py-1 bg-amber-500/10 border border-amber-500/25 text-amber-400 text-[10px] font-medium rounded-full">
                    Plus
                  </span>
                )}
              </div>

              {/* ── Competitor proximity ── */}
              {sameCityVerified > 0 && (
                <div className="mt-5 flex items-center gap-2.5 px-3.5 py-2.5 bg-white/[0.02] border border-line rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#5a5a66] flex-shrink-0">
                    <path d="M3 21h18" /><path d="M5 21V7l8-4v18" /><path d="M19 21V11l-6-4" />
                    <path d="M9 9h1" /><path d="M9 13h1" /><path d="M9 17h1" />
                  </svg>
                  <p className="text-[#8b8b96] text-[11px] leading-snug">
                    <span className="text-white font-medium">{sameCityVerified}</span>{' '}
                    {sameCityVerified === 1 ? 'escritório' : 'escritórios'} da sua cidade{' '}
                    {sameCityVerified === 1 ? 'já é verificado' : 'já são verificados'}
                  </p>
                </div>
              )}

              {/* ── Revenue ── */}
              {office.verified && office.revenue_range != null && (
                <SpotlightCard
                  spotlightColor="52, 211, 153"
                  radius={280}
                  className="mt-7 rounded-lg border border-emerald-500/20 bg-gradient-to-br from-emerald-500/[0.06] to-transparent"
                >
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <SectionLabel>Faturamento mensal</SectionLabel>
                      <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/10 rounded border border-emerald-500/20">
                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                          <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                        <span className="text-emerald-400/90 text-[9px] font-medium">verificado</span>
                      </div>
                    </div>
                    <p className="text-2xl font-bold tabular-nums tracking-tight text-chrome">
                      {formatRevenueRange(office.revenue_range)}
                    </p>
                    <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-emerald-500/10">
                      <span className="text-[#5a5a66] text-[9px]">dados financeiros via</span>
                      <Image src="/brands/asaas-logo.svg" alt="Asaas" width={40} height={12} className="opacity-60" />
                    </div>
                  </div>
                </SpotlightCard>
              )}

              {/* ── Tier bar ── */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex-shrink-0">
                  <SectionLabel>Porte</SectionLabel>
                </div>
                <div className="flex gap-[3px] flex-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="h-[4px] flex-1 rounded-full bg-white/[0.06] overflow-hidden">
                      <m.div
                        className="h-full w-full rounded-full bg-gradient-to-r from-[#c9d2dd] to-white"
                        initial={reduced ? false : { scaleX: 0 }}
                        animate={{ scaleX: i < office.tier ? 1 : 0 }}
                        style={{ originX: 0 }}
                        transition={{ duration: 0.45, delay: 0.15 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  ))}
                </div>
                <p className="text-[#6b6b78] text-[10px] tabular-nums flex-shrink-0">
                  {office.tier}/5
                </p>
              </div>

              {/* ── Practice areas ── */}
              {office.practice_areas && office.practice_areas.length > 0 && (
                <div className="mt-7">
                  <div className="mb-3">
                    <SectionLabel>Áreas de atuação</SectionLabel>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {office.practice_areas.map((areaId) => {
                      const area = PRACTICE_AREAS.find((a) => a.id === areaId);
                      if (!area) return null;
                      return (
                        <span
                          key={areaId}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/[0.03] border border-line rounded-md text-[11px] text-[#9a9aa6] hover:border-line-strong hover:text-white transition-colors duration-200"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#6b6b78] flex-shrink-0">
                            <path d={area.icon} />
                          </svg>
                          {area.label}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ── Description (Plus) ── */}
              {office.is_plus && office.description && (
                <p className="mt-7 text-[#9a9aa6] text-[13px] leading-relaxed">{office.description}</p>
              )}

              {/* ── ChatJurídico (Plus) ── */}
              {office.is_plus && office.chat_juridico_client && (
                <a
                  href="https://chatjuridico.com.br?utm_source=top_escritorio&utm_medium=sidebar&utm_campaign=office_profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center gap-3.5 px-4 py-3.5 bg-gradient-to-r from-emerald-500/[0.06] to-transparent border border-emerald-500/20 rounded-xl hover:border-emerald-500/40 hover:from-emerald-500/[0.1] transition-all duration-300 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                    <svg width="20" height="20" viewBox="0 0 1262 1262" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M631.501 204.475C879.355 204.475 1081 385.954 1081 609.025C1081 832.097 879.355 1013.58 631.501 1013.58C567.642 1013.58 505.971 1001.75 448.061 978.395C346.114 1037.22 205.15 1057.52 199.082 1058.38C198.378 1058.48 197.674 1058.53 196.984 1058.53C191.366 1058.53 186.136 1055.36 183.574 1050.22C180.697 1044.47 181.837 1037.5 186.392 1032.95C220.853 998.501 244.587 925.788 253.442 827.842C206.679 762.545 182.001 687.014 182.001 609.025C182.001 385.954 383.647 204.475 631.501 204.475ZM658.716 331.244C652.366 320.411 638.436 316.776 627.603 323.126C625.735 324.221 624.081 325.541 622.655 327.031C619.676 328.834 617.067 331.351 615.108 334.516L402.739 677.729C400.672 681.069 399.575 684.735 399.369 688.399C397.935 695.873 400.649 704.124 408.721 709.012L621.752 838.009C628.339 841.997 636.663 841.997 643.25 838.009L856.28 709.012C865.011 703.725 867.475 694.502 865.199 686.586C864.765 683.878 863.832 681.204 862.362 678.695L658.716 331.244ZM805.729 672H459.76L637.432 384.86L805.729 672Z" fill="#34d399"/>
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-emerald-400 text-xs font-semibold tracking-wide group-hover:text-emerald-300 transition-colors">
                      ChatJuridico.com.br
                    </p>
                    <p className="text-[#6b6b78] text-[10px] mt-0.5">Potencializado por IA jurídica</p>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#3a3a46] group-hover:text-emerald-500/60 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300 flex-shrink-0">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              )}

              {/* ── Unverified CTA ── */}
              {!office.verified && (
                <SpotlightCard
                  radius={300}
                  className="mt-7 rounded-lg border border-line bg-white/[0.02]"
                >
                  <div className="p-5">
                    <p className="text-white text-sm font-medium">Escritório não verificado</p>
                    <p className="text-[#8b8b96] text-xs mt-2 leading-relaxed">
                      Conecte sua conta Asaas para verificar e subir no ranking.
                    </p>
                    <a
                      href={`/office/${office.slug}`}
                      className="mt-4 block w-full text-center px-4 py-2.5 bg-white text-black text-xs font-semibold rounded-md hover:bg-[#e6e6e9] transition-all duration-200 hover:-translate-y-px active:translate-y-0"
                    >
                      Verificar escritório
                    </a>
                    <div className="flex items-center gap-1.5 mt-3">
                      <span className="text-[#5a5a66] text-[9px]">via</span>
                      <Image src="/brands/asaas-logo.svg" alt="Asaas" width={36} height={11} className="opacity-40" />
                    </div>
                  </div>
                </SpotlightCard>
              )}

              {/* ── Ranking teaser ── */}
              {!office.verified && allOffices.length > 0 && (
                <div className="mt-4 px-4 py-3 bg-white/[0.02] border border-line rounded-lg">
                  <p className="text-[#c4c4cc] text-xs font-medium">
                    Se verificado, estaria na posição{' '}
                    <span className="text-chrome font-bold">#{estimatedPosition}</span>
                  </p>
                  <p className="text-[#6b6b78] text-[10px] mt-1.5 leading-relaxed">
                    Verifique seu faturamento via Asaas para aparecer no ranking
                  </p>
                </div>
              )}

              {/* ── Social / website ── */}
              {(office.instagram_url || office.linkedin_url || office.website_url) && (
                <div className="mt-8 flex items-center gap-3">
                  {office.website_url && office.website_url.includes('wa.me') && (
                    <a
                      href={office.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#25D366]/10 border border-[#25D366]/25 text-[#25D366] hover:bg-[#25D366]/20 hover:scale-105 transition-all duration-200"
                      title="WhatsApp"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </a>
                  )}
                  {office.website_url && !office.website_url.includes('wa.me') && (
                    <a
                      href={office.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/[0.03] border border-line text-[#8b8b96] hover:text-white hover:border-line-strong hover:scale-105 transition-all duration-200"
                      title="Website"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" y1="12" x2="22" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    </a>
                  )}
                  {office.instagram_url && (
                    <a
                      href={office.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/[0.03] border border-line text-[#8b8b96] hover:text-white hover:border-line-strong hover:scale-105 transition-all duration-200"
                      title="Instagram"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" />
                        <circle cx="12" cy="12" r="5" />
                        <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
                      </svg>
                    </a>
                  )}
                  {office.linkedin_url && (
                    <a
                      href={office.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/[0.03] border border-line text-[#8b8b96] hover:text-white hover:border-line-strong hover:scale-105 transition-all duration-200"
                      title="LinkedIn"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="2" />
                        <line x1="8" y1="11" x2="8" y2="16" />
                        <line x1="8" y1="8" x2="8" y2="8.01" strokeWidth="2" />
                        <path d="M12 16v-5c0-1 1-2 2-2s2 1 2 2v5" />
                      </svg>
                    </a>
                  )}
                </div>
              )}

              {/* ── Location ── */}
              {office.latitude != null && office.longitude != null && (
                <div className="mt-7">
                  <div className="mb-3">
                    <SectionLabel>Localização</SectionLabel>
                  </div>
                  <LocationMap
                    latitude={office.latitude}
                    longitude={office.longitude}
                    name={office.name}
                  />
                </div>
              )}
            </div>
          </m.aside>
        </m.div>
      )}
    </AnimatePresence>
  );
}
