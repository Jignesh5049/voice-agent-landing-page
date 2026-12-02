import { useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from 'lucide-react'
import { ANATOMY_STEPS } from '../data/passlineData'

export function OrderAnatomySection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const activeStep = ANATOMY_STEPS[activeIndex]

  return (
    <section id="how-it-works" className="scroll-mt-16 bg-[#161210] py-24 text-[#F5EFE6] sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F5EFE6]/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#A99E93]">Anatomy of a 45-second phone order</p>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.06] tracking-[-0.02em] text-[#F5EFE6] sm:text-5xl">
              From first ring to thermal ticket, with zero guesswork
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + ANATOMY_STEPS.length) % ANATOMY_STEPS.length)
              }
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#F5EFE6]/15 text-[#F5EFE6] transition-colors duration-150 hover:border-[#F5EFE6]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A2B]"
              aria-label="Previous step"
            >
              <ArrowLeft className="h-4 w-4 text-[#A99E93]" strokeWidth={1.5} />
            </button>
            <span className="font-mono text-xs tabular-nums text-[#A99E93]">
              {activeStep.stepNumber} / 0{ANATOMY_STEPS.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % ANATOMY_STEPS.length)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#F5EFE6]/15 text-[#F5EFE6] transition-colors duration-150 hover:border-[#F5EFE6]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A2B]"
              aria-label="Next step"
            >
              <ArrowRight className="h-4 w-4 text-[#A99E93]" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Main Walkthrough Split */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 5-Step Selector */}
          <div className="space-y-2 lg:col-span-5" role="tablist" aria-label="Order anatomy steps">
            {ANATOMY_STEPS.map((step, idx) => {
              const selected = idx === activeIndex
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A2B] ${
                    selected
                      ? 'border-[#E05A2B] bg-[#1E1916] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                      : 'border-[#F5EFE6]/10 bg-transparent hover:border-[#F5EFE6]/25 hover:bg-[#1A1513]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs font-medium tabular-nums ${
                          selected ? 'text-[#E05A2B]' : 'text-[#8F847A]'
                        }`}
                      >
                        {step.stepNumber}
                      </span>
                      <span className="text-sm font-medium text-[#F5EFE6]">{step.title}</span>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#8F847A]">
                      {step.timestamp}
                    </span>
                  </div>
                  {selected && (
                    <p className="mt-2 pl-7 text-sm leading-relaxed text-[#B9AEA3]">
                      {step.summary}
                    </p>
                  )}
                </button>
              )
            })}
          </div>

          {/* Right Side-by-Side Live Preview */}
          <div className="lg:col-span-7">
            <div className="grid h-full grid-cols-1 gap-4 rounded-2xl border border-[#F5EFE6]/10 bg-[#1C1714] p-5 sm:grid-cols-2 sm:p-6">
              {/* Caller Hears */}
              <div className="flex flex-col justify-between rounded-xl border border-[#F5EFE6]/10 bg-[#161210] p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#F5EFE6]/10 pb-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#A99E93]">
                      <Phone className="h-4 w-4 text-[#A99E93]" strokeWidth={1.5} />
                      What the caller hears
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#8F847A]">
                      {activeStep.timestamp}
                    </span>
                  </div>

                  <div className="mt-4 inline-block rounded-md border border-[#F5EFE6]/10 bg-[#1E1916] px-2.5 py-1 font-mono text-[11px] text-[#A99E93]">
                    {activeStep.callerBadge}
                  </div>

                  <blockquote className="mt-4 font-serif text-2xl font-normal leading-snug text-[#F5EFE6]">
                    {activeStep.callerQuote}
                  </blockquote>
                </div>

                <p className="mt-6 border-t border-[#F5EFE6]/10 pt-3 text-xs leading-relaxed text-[#A99E93]">
                  {activeStep.callerNote}
                </p>
              </div>

              {/* Inside Passline OS */}
              <div className="flex flex-col justify-between rounded-xl border border-[#F5EFE6]/10 bg-[#161210] p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#F5EFE6]/10 pb-3">
                    <span className="font-mono text-xs text-[#A99E93]">Inside Passline OS</span>
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E8F3EC] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#2E6F4E]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                      {activeStep.systemBadge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-sm font-medium text-[#F5EFE6]">
                    {activeStep.systemTitle}
                  </h3>

                  <div className="mt-4 space-y-2 font-mono text-xs">
                    {activeStep.systemRows.map((row) => (
                      <div
                        key={row.key}
                        className="flex flex-col gap-0.5 border-b border-[#F5EFE6]/8 pb-2 last:border-b-0"
                      >
                        <span className="text-[11px] text-[#8F847A]">{row.key}</span>
                        <span
                          className={`tabular-nums ${
                            row.highlight === 'sage'
                              ? 'text-[#6CC496]'
                              : row.highlight === 'ember'
                                ? 'font-medium text-[#E05A2B]'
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
                  <div className="mt-4 rounded-lg border border-[#F5EFE6]/10 bg-[#1E1916] p-3">
                    <div className="font-mono text-[11px] text-[#8F847A]">
                      Customer live link view
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      {activeStep.trackerPreview.map((stage, i) => (
                        <div key={stage} className="flex flex-1 items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[11px] ${
                              i === 0
                                ? 'bg-[#E8F3EC] font-medium text-[#2E6F4E]'
                                : 'border border-[#F5EFE6]/12 text-[#A99E93]'
                            }`}
                          >
                            {i === 0 && <CheckCircle2 className="h-4 w-4 text-[#2E6F4E]" strokeWidth={1.5} />}
                            {stage}
                          </span>
                          {i < 2 && <span className="h-px flex-1 bg-[#F5EFE6]/12" />}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 border-t border-[#F5EFE6]/10 pt-3 font-mono text-[11px] text-[#8F847A]">
                    Real-time execution · No static PDF fallback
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
