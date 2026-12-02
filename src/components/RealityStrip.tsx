import { REALITY_CONTRAST, REALITY_LEDGER } from '../data/passlineData'
import { useReveal } from '../hooks/useReveal'

export function RealityStrip() {
  const { ref, visible } = useReveal()

  return (
    <section className="border-y border-[#E6DFD5] bg-[#F2ECE2] py-24 sm:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-5 transition-all duration-700 sm:px-8 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#8F847A]">
            FRIDAY · 7:14 PM DINNER RUSH
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[#1C1613] sm:text-5xl">
            Your counter shouldn’t choose between the{' '}
            <em className="italic text-[#C84B24]">guest in front of them</em> and the phone ringing
            beside them.
          </h2>
        </div>

        {/* Editorial Contrast Split */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#E6DFD5] bg-[#FAF7F2]/75 p-7 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#E6DFD5] pb-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#8F847A]">
                Without Passline
              </span>
              <span className="font-mono text-[11px] text-[#8F847A]">Manual Counter Line</span>
            </div>
            <ul className="mt-5 space-y-4">
              {REALITY_CONTRAST.without.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-[#625850]">
                  <span className="mt-1.5 font-mono text-xs text-[#8F847A]">0{idx + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#E6DFD5] bg-white p-7 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#E6DFD5] pb-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#C84B24]">
                With Passline
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3EC] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#2E6F4E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                Live Kitchen Sync
              </span>
            </div>
            <ul className="mt-5 space-y-4">
              {REALITY_CONTRAST.with.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-[15px] leading-relaxed text-[#1C1613]">
                  <span className="mt-1.5 font-mono text-xs font-semibold text-[#C84B24]">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4-Metric Monospace Ledger */}
        <div className="mt-12 grid grid-cols-2 border-t border-[#D7CEC2] pt-10 lg:grid-cols-4">
          {REALITY_LEDGER.map((entry, idx) => (
            <div
              key={entry.label}
              className={`py-3 ${
                idx > 0 ? 'lg:border-l lg:border-[#D7CEC2] lg:pl-8' : ''
              } ${idx % 2 === 1 ? 'pl-6 border-l border-[#D7CEC2] lg:pl-8' : 'pr-4'}`}
            >
              <div className="font-mono text-3xl font-semibold tracking-tight tabular-nums text-[#1C1613] sm:text-4xl">
                {entry.metric}
              </div>
              <div className="mt-1.5 text-sm leading-snug text-[#625850]">{entry.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
