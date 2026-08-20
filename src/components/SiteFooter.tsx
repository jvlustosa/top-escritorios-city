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

            <a
              href="https://chatjuridico.com.br?utm_source=top_escritorio&utm_medium=footer&utm_campaign=integracao"
              target="_blank"
              rel="noopener"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 hover:border-line-strong transition-colors duration-200 group"
            >
              <img
                src="/brands/chat-juridico-icon-white.svg"
                alt=""
                className="h-3.5 w-3.5 opacity-70 group-hover:opacity-100 transition-opacity"
              />
              <span className="text-[11px] text-[#8b8b96] group-hover:text-white transition-colors">
                Integrado ao <span className="text-[#c4c4cc] font-medium">Chat Jurídico</span> e ao
                WhatsApp
              </span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
                className="text-[#5a5a66] group-hover:text-[#25D366] transition-colors"
              >
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.17 8.17 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24a8.19 8.19 0 0 1 8.23 8.25c0 4.54-3.69 8.23-8.24 8.23Z" />
              </svg>
            </a>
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
