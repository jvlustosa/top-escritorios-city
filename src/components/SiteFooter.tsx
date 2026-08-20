import Aurora from '@/components/bits/Aurora';

/**
 * Shared across the home and every office profile. The disclaimer is required:
 * the platform ranks firms, it does not practise law.
 */
export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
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
  );
}
