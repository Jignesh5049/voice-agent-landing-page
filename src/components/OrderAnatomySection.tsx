import { useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from 'lucide-react'
import { ANATOMY_STEPS } from '../data/passlineData'
import { useReveal } from '../hooks/useReveal'

export function OrderAnatomySection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const { ref, visible } = useReveal()

  const activeStep = ANATOMY_STEPS[activeIndex]

  return (
    <section id="how-it-works" className="scroll-mt-16 bg-[#161210] py-28 text-[#F5EFE6] sm:py-32">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-5 transition-all duration-700 sm:px-8 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <div className="flex flex-col justify-between gap-6 border-b border-[#2B2420] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E05A2B]">
              ANATOMY OF A 45-SECOND PHONE ORDER
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.06] tracking-[-0.02em] text-[#F5EFE6] sm:text-5xl">
              From first ring to thermal ticket, with{' '}
              <em className="italic text-[#E05A2B]">zero guesswork</em>.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + ANATOMY_STEPS.length) % ANATOMY_STEPS.length)
              }
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#2B2420] text-[#F5EFE6] transition-colors hover:border-[#E05A2B] hover:text-[#E05A2B]"
              aria-label="Previous step"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs tabular-nums text-[#A99E93]">
              {activeStep.stepNumber} / 0{ANATOMY_STEPS.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % ANATOMY_STEPS.length)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#2B2420] text-[#F5EFE6] transition-colors hover:border-[#E05A2B] hover:text-[#E05A2B]"
              aria-label="Next step"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Walkthrough Split */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 5-Step Selector */}
          <div className="space-y-2.5 lg:col-span-5" role="tablist" aria-label="Order anatomy steps">
            {ANATOMY_STEPS.map((step, idx) => {
              const selected = idx === activeIndex
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                    selected
                      ? 'border-[#E05A2B] bg-[#1E1916]'
                      : 'border-[#2B2420] bg-transparent hover:border-[#3E352F] hover:bg-[#1A1513]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          selected ? 'text-[#E05A2B]' : 'text-[#8F847A]'
                        }`}
                      >
                        {step.stepNumber}
                      </span>
                      <span className="text-[15px] font-semibold text-[#F5EFE6]">
                        {step.title}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] tabular-nums text-[#8F847A]">
                      {step.timestamp}
                    </span>
                  </div>
                  {selected && (
                    <p className="mt-2.5 pl-7 text-sm leading-relaxed text-[#B9AEA3]">
                      {step.summary}
                    </p>
                  )}
                </button>
              )
            })}
          </div>

          {/* Right Side-by-Side Live Preview */}
          <div className="lg:col-span-7">
            <div className="grid h-full grid-cols-1 gap-5 rounded-2xl border border-[#2B2420] bg-[#1C1714] p-6 sm:grid-cols-2 sm:p-7">
              {/* Caller Hears */}
              <div className="flex flex-col justify-between rounded-xl border border-[#2B2420] bg-[#161210] p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#2B2420] pb-3.5">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A99E93]">
                      <Phone className="h-3.5 w-3.5 text-[#E05A2B]" />
                      What the Caller Hears
                    </span>
                    <span className="font-mono text-[10px] tabular-nums text-[#8F847A]">
                      {activeStep.timestamp}
                    </span>
                  </div>

                  <div className="mt-4 inline-block rounded-full border border-[#2B2420] bg-[#1E1916] px-2.5 py-1 font-mono text-[10px] text-[#E05A2B]">
                    {activeStep.callerBadge}
                  </div>

                  <blockquote className="mt-4 font-serif text-[1.4rem] leading-snug text-[#F5EFE6]">
                    {activeStep.callerQuote}
                  </blockquote>
                </div>

                <p className="mt-6 border-t border-[#2B2420] pt-3.5 text-xs leading-relaxed text-[#A99E93]">
                  {activeStep.callerNote}
                </p>
              </div>

              {/* Inside Passline OS */}
              <div className="flex flex-col justify-between rounded-xl border border-[#2B2420] bg-[#161210] p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#2B2420] pb-3.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A99E93]">
                      Inside Passline OS
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3EC] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2E6F4E]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                      {activeStep.systemBadge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-sm font-semibold text-[#F5EFE6]">
                    {activeStep.systemTitle}
                  </h3>

                  <div className="mt-4 space-y-2.5 font-mono text-[11px]">
                    {activeStep.systemRows.map((row) => (
                      <div
                        key={row.key}
                        className="flex flex-col gap-0.5 border-b border-[#2B2420]/70 pb-2 last:border-b-0"
                      >
                        <span className="text-[10px] text-[#8F847A]">{row.key}</span>
                        <span
                          className={`tabular-nums ${
                            row.highlight === 'sage'
                              ? 'text-[#6CC496]'
                              : row.highlight === 'ember'
                                ? 'font-semibold text-[#E05A2B]'
                                : 'text-[#F5EFE6]'
                          }`}
                        >
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {activeStep.trackerPreview ? (
                  <div className="mt-4 rounded-lg border border-[#2B2420] bg-[#1E1916] p-3">
                    <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#8F847A]">
                      Customer Live Link View
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      {activeStep.trackerPreview.map((stage, i) => (
                        <div key={stage} className="flex flex-1 items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                              i === 0
                                ? 'bg-[#E8F3EC] font-semibold text-[#2E6F4E]'
                                : 'border border-[#2B2420] text-[#A99E93]'
                            }`}
                          >
                            {i === 0 && <CheckCircle2 className="h-3 w-3" />}
                            {stage}
                          </span>
                          {i < 2 && <span className="h-px flex-1 bg-[#2B2420]" />}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 border-t border-[#2B2420] pt-3 font-mono text-[10px] text-[#8F847A]">
                    REAL-TIME EXECUTION · NO STATIC PDF FALLBACK
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
