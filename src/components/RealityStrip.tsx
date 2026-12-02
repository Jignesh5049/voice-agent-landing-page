import { REALITY_CONTRAST, REALITY_LEDGER } from '../data/passlineData'

export function RealityStrip() {
  return (
    <section className="border-y border-[#1C1613]/10 bg-[#F2ECE2] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[#625850]">Friday · 7:14 PM dinner rush</p>
          <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1613] sm:text-5xl">
            Your counter shouldn’t choose between the guest in front of them and the phone ringing
            beside them
          </h2>
        </div>

        {/* Editorial Contrast Split */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#1C1613]/10 bg-[#FAF7F2] p-6 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#1C1613]/10 pb-4">
              <span className="font-mono text-xs font-medium text-[#625850]">Without Passline</span>
              <span className="font-mono text-xs text-[#8F847A]">Manual counter line</span>
            </div>
            <ul className="mt-4 space-y-3">
              {REALITY_CONTRAST.without.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[#625850]">
                  <span className="mt-0.5 font-mono text-xs tabular-nums text-[#8F847A]">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#1C1613]/10 bg-white p-6 shadow-[0_1px_2px_rgba(28,22,19,0.04)] lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#1C1613]/10 pb-4">
              <span className="font-mono text-xs font-medium text-[#1C1613]">With Passline</span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E8F3EC] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#2E6F4E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                Live Kitchen Sync
              </span>
            </div>
            <ul className="mt-4 space-y-3">
              {REALITY_CONTRAST.with.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[#1C1613]">
                  <span className="mt-0.5 font-mono text-xs font-medium tabular-nums text-[#625850]">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4-Metric Monospace Ledger */}
        <div className="mt-12 grid grid-cols-2 border-t border-[#1C1613]/10 pt-8 lg:grid-cols-4">
          {REALITY_LEDGER.map((entry, idx) => (
            <div
              key={entry.label}
              className={`py-3 ${
                idx > 0 ? 'lg:border-l lg:border-[#1C1613]/10 lg:pl-8' : ''
              } ${idx % 2 === 1 ? 'border-l border-[#1C1613]/10 pl-6 lg:pl-8' : 'pr-4'}`}
            >
              <div className="font-mono text-3xl font-medium tracking-tight tabular-nums text-[#1C1613] sm:text-4xl">
                {entry.metric}
              </div>
              <div className="mt-2 text-sm leading-snug text-[#625850]">{entry.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
