'use client';

import { AnimatePresence, m } from 'framer-motion';

/**
 * Appears only after the hero scrolls away. The hero has its own floating
 * header, so showing both at once would duplicate the wordmark.
 */
export default function StickyNav({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <m.header
          className="fixed top-0 inset-x-0 z-40 glass-strong"
          initial={{ y: -64 }}
          animate={{ y: 0 }}
          exit={{ y: -64 }}
          transition={{ type: 'spring', stiffness: 320, damping: 34 }}
        >
          <div className="mx-auto max-w-5xl px-6 h-14 flex items-center justify-between">
            <a href="#topo" className="text-[15px] font-semibold tracking-tight">
              <span className="text-chrome">top</span>
              <span className="text-[#6b6b78]">.escritorio</span>
              <span className="text-[#9a9aa6]">.ai</span>
            </a>
            <nav className="flex items-center gap-5">
              <a href="#ranking" className="hidden sm:block text-[#8b8b96] hover:text-white text-[13px] transition-colors">
                Ranking
              </a>
              <a href="#como-funciona" className="hidden sm:block text-[#8b8b96] hover:text-white text-[13px] transition-colors">
                Como funciona
              </a>
              <a
                href="/register"
                className="px-3.5 py-1.5 bg-white text-black text-[12px] font-semibold rounded-md hover:bg-[#e6e6e9] transition-all duration-200 hover:-translate-y-px"
              >
                Registrar
              </a>
            </nav>
          </div>
        </m.header>
      )}
    </AnimatePresence>
  );
}
