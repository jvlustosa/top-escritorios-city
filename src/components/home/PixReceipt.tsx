/**
 * Illustrative Pix receipt shown under "Como funciona".
 *
 * Deliberately a mock: fictional institution, masked CNPJ, placeholder transaction
 * id. It exists to show WHAT the Asaas integration reads, so it must never look
 * like a real institution's document — hence the "Exemplo ilustrativo" stamp and
 * the invented bank mark.
 */

const FIELDS = [
  { label: 'Para', value: 'Escritório Exemplo Advogados' },
  { label: 'CNPJ', value: '**.***.***/0001-**', mono: true },
  { label: 'Instituição', value: 'Banco Vela S.A.' },
  { label: 'Data', value: '20/08/2026 · 14:32', mono: true },
  { label: 'ID da transação', value: 'E0000000020260820EXEMPLO01', mono: true },
];

export default function PixReceipt() {
  return (
    <div className="relative w-full max-w-[340px] rounded-lg bg-ink-850 shadow-elevated overflow-hidden">
      {/* Accent rail — the one place chroma lands on this card */}
      <div className="h-[3px] bg-gradient-to-r from-transparent via-violet to-transparent" />

      <div className="px-6 pt-5 pb-7">
        {/* Institution mark */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="flex h-7 w-7 items-center justify-center rounded-md bg-violet shadow-[0_0_18px_-4px_rgba(157,140,255,0.65)]"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M12 2.5 21.5 12 12 21.5 2.5 12z"
                  stroke="#0a0a0d"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-white text-[13px] font-semibold tracking-tight">Banco Vela</span>
          </div>
          <span className="text-[9px] uppercase tracking-[0.16em] text-[#6b6b78] font-medium">
            Exemplo ilustrativo
          </span>
        </div>

        <p className="mt-5 text-[10px] uppercase tracking-[0.16em] text-[#6b6b78] font-medium">
          Comprovante de transferência · Pix
        </p>

        <p className="mt-2 font-mono text-[26px] font-semibold tracking-tight text-white tabular-nums leading-none">
          R$ 12.480,00
        </p>

        <div className="mt-5 h-px bg-line" />

        <dl className="mt-4 space-y-2.5">
          {FIELDS.map((f) => (
            <div key={f.label} className="flex items-baseline gap-3">
              <dt className="shrink-0 text-[11px] text-[#6b6b78]">{f.label}</dt>
              <span aria-hidden className="min-w-[20px] flex-1 border-b border-dotted border-line-strong/60" />
              <dd
                className={`shrink-0 text-[11px] text-[#c4c4cc] ${
                  f.mono ? 'font-mono tabular-nums' : ''
                }`}
              >
                {f.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 h-px bg-line" />

        <div className="mt-4 flex items-center gap-2">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#34d399"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span className="text-[11px] text-emerald-400 font-medium">
            Faixa de faturamento lida via Asaas
          </span>
        </div>
      </div>

      {/* Torn paper edge — circles in the page colour bite into the card's bottom.
          Painted rather than masked: a mask here would only reveal the card's own
          background, which is the same colour, and the scallop would vanish. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-2"
        style={{
          backgroundImage: 'radial-gradient(circle 5px at 6px 8px, #000 98%, transparent 100%)',
          backgroundSize: '12px 12px',
          backgroundRepeat: 'repeat-x',
        }}
      />
    </div>
  );
}
