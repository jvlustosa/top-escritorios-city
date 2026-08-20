'use client';

import { useState, useEffect, useRef, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { mockOffices, rankOffices, RankedOffice } from '@/data/mock-offices';
import OfficeSidebar from '@/components/OfficeSidebar';
import SocialProofCounter from '@/components/SocialProofCounter';
import SiteFooter from '@/components/SiteFooter';
import StickyNav from '@/components/home/StickyNav';
import StatsStrip from '@/components/home/StatsStrip';
import RankingSection from '@/components/home/RankingSection';
import HowItWorks from '@/components/home/HowItWorks';
import RegisterCta from '@/components/home/RegisterCta';
import Aurora from '@/components/bits/Aurora';
import Particles from '@/components/bits/Particles';
import ShinyText from '@/components/bits/ShinyText';
import BlurText from '@/components/bits/BlurText';
import Magnetic from '@/components/bits/Magnetic';
import SpotlightCard from '@/components/bits/SpotlightCard';

function MonitorIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

function DesktopMapNotice() {
  return (
    <div className="px-4 pt-2 pb-1 shrink-0">
      <div className="relative flex items-start gap-3 rounded-lg glass px-3 py-3 overflow-hidden">
        <Aurora intensity={0.6} />
        <MonitorIcon className="relative w-9 h-9 text-[#6b6b78] shrink-0 mt-0.5" />
        <div className="relative">
          <p className="text-white text-xs font-medium tracking-wide">Mapa em 3D — só no computador</p>
          <p className="text-[#6b6b78] text-[11px] leading-snug mt-1">
            Abra esta página no desktop para explorar a cidade interativa. Abaixo você navega a lista no celular.
          </p>
        </div>
      </div>
    </div>
  );
}

/** Skyline heights for the loading silhouette — fixed so it renders identically on every load. */
const SKYLINE = [3, 5, 4, 7, 3, 6, 4, 5, 8, 3, 4, 6, 5, 3, 7, 4];

function CityLoadingScreen({ isReady }: { isReady: boolean }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Fake progress: fast to ~85%, then slow drip
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 85) { clearInterval(intervalRef.current!); return 85; }
        return prev + 3;
      });
    }, 50);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  // When actually ready: rapidly fill to 100% then fade out
  useEffect(() => {
    if (!isReady) return;
    if (intervalRef.current) clearInterval(intervalRef.current);

    const rush = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) { clearInterval(rush); return 100; }
        return Math.min(prev + 8, 100);
      });
    }, 20);

    const fadeTimer = setTimeout(() => setVisible(false), 500);
    return () => { clearInterval(rush); clearTimeout(fadeTimer); };
  }, [isReady]);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-hidden grain"
          style={{ pointerEvents: isReady ? 'none' : 'auto' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(12px)', scale: 1.04 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Aurora />
          <Particles className="absolute inset-0 h-full w-full" count={60} />

          {/* Skyline silhouette — bars light up as progress advances */}
          <div className="relative flex items-end gap-[3px] mb-9">
            {SKYLINE.map((h, i) => {
              const lit = (i / SKYLINE.length) * 100 < progress;
              return (
                <div
                  key={i}
                  className="rounded-t-sm transition-all duration-700 ease-out-expo"
                  style={{
                    width: `${6 + (i % 3) * 2}px`,
                    height: `${h * 8}px`,
                    background: lit
                      ? 'linear-gradient(to top, #2a2a34 0%, #6f7a88 70%, #c9d2dd 100%)'
                      : '#0e0e12',
                    boxShadow: lit ? '0 0 18px -6px rgba(168,198,255,0.55)' : 'none',
                    transform: lit ? 'scaleY(1)' : 'scaleY(0.28)',
                    transformOrigin: 'bottom',
                    transitionDelay: `${i * 45}ms`,
                  }}
                />
              );
            })}
          </div>

          {/* Progress rail */}
          <div className="relative w-56 h-[2px] bg-white/[0.07] rounded-full overflow-hidden mb-4">
            <m.div
              className="h-full rounded-full bg-gradient-to-r from-[#7d8794] via-white to-[#7d8794]"
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            />
          </div>

          <p className="relative text-[11px] tracking-[0.22em] uppercase">
            <ShinyText speed={3}>Construindo a cidade</ShinyText>
          </p>
          <p className="relative text-[#3a3a46] text-[10px] tabular-nums mt-2">
            {Math.min(Math.round(progress), 100)}%
          </p>
        </m.div>
      )}
    </AnimatePresence>
  );
}

const CityScene = dynamic(() => import('@/components/CityScene'), {
  ssr: false,
});

// Isolated component so useSearchParams is inside its own Suspense boundary
function WelcomeToast() {
  const searchParams = useSearchParams();
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const newSlug = searchParams.get('new');
    if (newSlug) {
      setShowToast(true);
      const url = new URL(window.location.href);
      url.searchParams.delete('new');
      window.history.replaceState({}, '', url.pathname + (url.search || ''));
      const timer = setTimeout(() => setShowToast(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  return (
    <AnimatePresence>
      {showToast && (
        <div className="absolute top-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
          <m.div
            className="mt-4 mx-4 max-w-lg w-full pointer-events-auto rounded-lg overflow-hidden shadow-floating"
            initial={{ opacity: 0, y: -24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />
            <div className="glass-strong px-5 py-3.5 flex items-center gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/12 border border-emerald-500/25">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <span className="flex-1 text-white text-sm">
                Seu escritório foi adicionado! Verifique para subir no ranking.
              </span>
              <button
                onClick={() => setShowToast(false)}
                className="text-[#6b6b78] hover:text-white transition-colors text-[10px] uppercase tracking-widest flex-shrink-0"
              >
                Fechar
              </button>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}

const TIME_MODES = ['auto', 'day', 'night'] as const;
type TimeMode = (typeof TIME_MODES)[number];

const TIME_MODE_LABEL: Record<TimeMode, string> = {
  auto: 'Automático',
  day: 'Dia',
  night: 'Noite',
};

function TimeModeIcon({ mode }: { mode: TimeMode }) {
  if (mode === 'auto') {
    return (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    );
  }
  if (mode === 'day') {
    return (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </svg>
    );
  }
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

const G10_FEATURES = [
  { title: 'IA Jurídica', desc: 'Pesquisa e análise automatizada' },
  { title: 'Dashboard', desc: 'Métricas e KPIs em tempo real' },
  { title: 'Automação', desc: 'Petições e documentos inteligentes' },
  { title: 'Mentoria', desc: 'Acesso a advogados de elite' },
];

export default function HomeClient() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [offices] = useState<RankedOffice[]>(() => rankOffices(mockOffices));
  const [selectedOffice, setSelectedOffice] = useState<RankedOffice | null>(null);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [timeMode, setTimeMode] = useState<TimeMode>('auto');
  const [hasInteracted, setHasInteracted] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [showHelicopterModal, setShowHelicopterModal] = useState(false);
  const [heroPassed, setHeroPassed] = useState(false);
  const handleSceneReady = useCallback(() => setSceneReady(true), []);

  // Redirect first-time visitors to onboarding page
  useEffect(() => {
    try {
      const done = localStorage.getItem('tour_completed');
      if (!done) {
        router.replace('/onboarding');
      }
    } catch {
      // localStorage unavailable
    }
  }, [router]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // The sticky nav only takes over once the hero is mostly behind us
  useEffect(() => {
    const onScroll = () => setHeroPassed(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes the partner modal
  useEffect(() => {
    if (!showHelicopterModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowHelicopterModal(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showHelicopterModal]);

  function handleSelectOffice(office: RankedOffice) {
    setSelectedOffice(office);
    setHasInteracted(true);
  }

  return (
    <main id="topo" className="relative bg-black">
      <Suspense fallback={null}>
        <WelcomeToast />
      </Suspense>

      <StickyNav visible={heroPassed} />

      {/* ══════════════ Hero: the 3D city owns the first screen ══════════════ */}
      <section className="relative h-[100svh] overflow-hidden">

      {/* ── Floating header ── */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4 pointer-events-none">
        <div className="flex items-start justify-between gap-3">
          <m.div
            className="pointer-events-auto flex items-center gap-3"
            initial={reduced ? false : { opacity: 0, y: -10, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-base font-semibold tracking-tight">
              <span className="text-chrome">top</span>
              <span className="text-[#8b8b96]">.escritorio</span>
              <span className="text-[#c4c4cc]">.ai</span>
            </h1>
            <a
              href="https://chatjuridico.com.br?utm_source=top_escritorio&utm_medium=header&utm_campaign=brand_badge"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2 py-0.5 glass rounded-full hover:bg-white/[0.08] transition-all duration-200 group"
            >
              <img src="/brands/chat-juridico-icon-white.svg" alt="" className="h-3 w-3 opacity-70 group-hover:opacity-100 transition-opacity" />
              <span className="text-[9px] text-[#9a9aa6] group-hover:text-white transition-colors tracking-wide uppercase">
                por <span className="text-white/90 font-medium">ChatJuridico</span>
              </span>
            </a>
          </m.div>

          <m.div
            className="flex items-center gap-2 pointer-events-auto"
            initial={reduced ? false : { opacity: 0, y: -10, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Segmented control — equal columns so the pill can slide by whole
                multiples of its own width (no layout animation needed) */}
            <div className="relative grid grid-cols-3 glass rounded-md p-0.5">
              <m.span
                aria-hidden
                className="absolute top-0.5 bottom-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-[5px] bg-white/[0.14] border border-white/[0.08]"
                animate={{ x: `${TIME_MODES.indexOf(timeMode) * 100}%` }}
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
              {TIME_MODES.map((mode) => (
                <button
                  key={mode}
                  onClick={() => setTimeMode(mode)}
                  className={`relative flex items-center justify-center px-2 py-1.5 rounded-[5px] transition-colors duration-200 ${
                    timeMode === mode ? 'text-white' : 'text-[#7a7a86] hover:text-[#c4c4cc]'
                  }`}
                  title={TIME_MODE_LABEL[mode]}
                  aria-label={TIME_MODE_LABEL[mode]}
                  aria-pressed={timeMode === mode}
                >
                  <TimeModeIcon mode={mode} />
                </button>
              ))}
            </div>

            <Magnetic strength={4}>
              <a
                href="/register"
                className="relative inline-flex items-center px-3.5 py-1.5 bg-white text-black text-[11px] font-semibold rounded-md overflow-hidden group"
              >
                {/* Sheen sweep on hover */}
                <span
                  aria-hidden
                  className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-black/10 to-transparent motion-reduce:hidden"
                />
                <span className="relative">Registrar</span>
              </a>
            </Magnetic>
          </m.div>
        </div>
      </div>

      {isMobile === null ? (
        // Initial render — matches server output, avoids hydration mismatch
        <CityLoadingScreen isReady={false} />
      ) : isMobile ? (
        // No WebGL on phones: a typographic hero carries the first screen instead
        <div className="relative h-full grain flex flex-col justify-center px-6 pt-20 pb-8">
          <Aurora />
          <Particles className="absolute inset-0 h-full w-full" count={30} />
          <div className="relative">
            <BlurText
              as="h2"
              text="Os escritórios mais digitais do Brasil"
              className="text-white text-3xl font-semibold tracking-tight leading-[1.15]"
            />
            <p className="mt-4 text-[#9a9aa6] text-sm leading-relaxed">
              Um ranking construído a partir de faturamento verificado na integração com o Asaas,
              não de posição declarada.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#ranking"
                className="px-5 py-2.5 bg-white text-black text-sm font-semibold rounded-md"
              >
                Ver o ranking
              </a>
              <a
                href="/register"
                className="px-5 py-2.5 rounded-md border border-line text-[#c4c4cc] text-sm font-medium"
              >
                Registrar
              </a>
            </div>
          </div>
          <div className="relative mt-9">
            <DesktopMapNotice />
          </div>
        </div>
      ) : (
        <>
          <CityLoadingScreen isReady={sceneReady} />
          <CityScene
            offices={offices}
            onSelectOffice={handleSelectOffice}
            onHelicopterClick={() => setShowHelicopterModal(true)}
            timeOverride={timeMode}
            onReady={handleSceneReady}
          />
        </>
      )}

      {/* ── Hint — fades after first click ── */}
      <AnimatePresence>
        {isMobile === false && !hasInteracted && !selectedOffice && (
          <m.div
            className="absolute bottom-14 left-0 right-0 z-10 flex justify-center pointer-events-none"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.4, delay: 0.6 }}
          >
            <div className="glass rounded-full px-4 py-2 text-xs">
              <ShinyText speed={4}>Clique em um prédio para ver detalhes</ShinyText>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* ── Ghost building CTA — scoped to the hero so it does not trail the page ── */}
      <m.div
        className="absolute bottom-[70px] right-5 z-20 hidden md:block"
        initial={reduced ? false : { opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <SpotlightCard radius={220} className="rounded-lg glass hover:border-white/20 transition-colors duration-300">
          <a href="/register" className="flex items-center gap-3 px-4 py-3 group">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="28"
              viewBox="0 0 24 28"
              fill="none"
              className="opacity-40 group-hover:opacity-80 transition-opacity duration-300 motion-safe:animate-float"
            >
              <rect x="4" y="6" width="16" height="22" rx="1" fill="white" fillOpacity="0.15" stroke="white" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 2" />
              <rect x="7" y="10" width="3" height="3" rx="0.5" fill="white" fillOpacity="0.12" />
              <rect x="14" y="10" width="3" height="3" rx="0.5" fill="white" fillOpacity="0.12" />
              <rect x="7" y="16" width="3" height="3" rx="0.5" fill="white" fillOpacity="0.12" />
              <rect x="14" y="16" width="3" height="3" rx="0.5" fill="white" fillOpacity="0.12" />
              <rect x="10" y="22" width="4" height="6" rx="0.5" fill="white" fillOpacity="0.12" />
            </svg>
            <span className="text-[#7a7a86] text-xs group-hover:text-[#c4c4cc] transition-colors leading-snug">
              Seu escritório<br />poderia estar aqui
            </span>
          </a>
        </SpotlightCard>
      </m.div>

      <SocialProofCounter
        total={offices.length}
        verified={offices.filter((f) => f.verified).length}
      />

      {/* ── Scroll cue ── */}
      <a
        href="#ranking"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-1.5 text-[#5a5a66] hover:text-white transition-colors duration-200"
        aria-label="Ir para o ranking"
      >
        <span className="text-[9px] uppercase tracking-[0.2em]">Ranking</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="motion-safe:animate-float">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </a>
      </section>

      {/* ══════════════════════ Site below the fold ══════════════════════ */}
      <StatsStrip offices={offices} />

      <RankingSection
        offices={offices}
        onSelectOffice={handleSelectOffice}
        isMobile={isMobile === true}
      />

      <HowItWorks />

      <RegisterCta />

      <SiteFooter />

      <OfficeSidebar
        office={selectedOffice}
        onClose={() => setSelectedOffice(null)}
        allOffices={offices}
      />

      {/* ─── Adv10x / G10 partner modal ─── */}
      <AnimatePresence>
        {showHelicopterModal && (
          // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
          <m.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
            onClick={() => setShowHelicopterModal(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
            <m.div
              className="relative w-full max-w-lg bg-ink-900 border border-[#1e2a3a] rounded-2xl overflow-hidden shadow-floating grain"
              onClick={(e) => e.stopPropagation()}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97, filter: 'blur(8px)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {/* Accent rail */}
              <div className="h-[3px] bg-gradient-to-r from-transparent via-[#7BA7C9] to-transparent bg-[length:200%_auto] animate-gradient-pan" />

              <Aurora intensity={0.5} />

              <div className="relative p-8">
                <button
                  onClick={() => setShowHelicopterModal(false)}
                  className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full glass text-[#6b6b78] hover:text-white hover:bg-white/[0.1] transition-all duration-200 hover:rotate-90"
                  aria-label="Fechar"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                </button>

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-[#7BA7C9]/10 border border-[#7BA7C9]/25 flex items-center justify-center shadow-[0_0_28px_-8px_rgba(123,167,201,0.6)]">
                    <span className="text-[#7BA7C9] font-bold text-lg tracking-tight">G10</span>
                  </div>
                  <div>
                    <BlurText
                      as="h2"
                      text="Advogado 10x"
                      className="text-white text-xl font-bold tracking-tight"
                    />
                    <p className="text-[#7BA7C9] text-sm font-medium">by G10 Advogados</p>
                  </div>
                </div>

                <p className="text-[#9a9aa6] text-sm leading-relaxed mb-6">
                  O programa <span className="text-white font-medium">Advogado 10x</span> transforma a prática jurídica com tecnologia de ponta,
                  inteligência artificial e automação. Multiplique sua produtividade por 10 e entregue resultados
                  extraordinários para seus clientes.
                </p>

                <div className="grid grid-cols-2 gap-3 mb-8">
                  {G10_FEATURES.map((f, i) => (
                    <m.div
                      key={f.title}
                      initial={reduced ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.12 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <SpotlightCard
                        spotlightColor="123, 167, 201"
                        radius={180}
                        className="h-full rounded-lg bg-white/[0.03] border border-white/[0.07] hover:border-[#7BA7C9]/25 transition-colors duration-300"
                      >
                        <div className="p-3">
                          <div className="text-white text-xs font-semibold mb-0.5">{f.title}</div>
                          <div className="text-[#6b6b78] text-[11px] leading-snug">{f.desc}</div>
                        </div>
                      </SpotlightCard>
                    </m.div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href="https://g10advogados.com.br"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 bg-[#7BA7C9] hover:bg-[#8fb8d6] text-black text-sm font-semibold text-center rounded-lg transition-all duration-200 hover:-translate-y-px hover:shadow-[0_8px_24px_-8px_rgba(123,167,201,0.7)]"
                  >
                    Conhecer o G10
                  </a>
                  <a
                    href="https://instagram.com/g10advogado10x"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 bg-white/[0.05] hover:bg-white/[0.1] text-white text-sm font-medium text-center rounded-lg border border-white/[0.08] hover:border-white/[0.16] transition-all duration-200"
                  >
                    Seguir @advogado10x
                  </a>
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </main>
  );
}
