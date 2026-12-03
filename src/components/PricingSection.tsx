import { useState } from 'react'
import { Check } from 'lucide-react'
import {
  CUSTOM_MODULE_OPTIONS,
  PRICING_TIERS,
  type PlanOptionId,
} from '../data/passlineData'

interface PricingSectionProps {
  onOpenDemo: (planId?: PlanOptionId, customModules?: string[]) => void
}

export function PricingSection({ onOpenDemo }: PricingSectionProps) {
  const [selectedId, setSelectedId] = useState<PlanOptionId>('voice-qr-billing')
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Voice Takeaway Orders',
    'Walk-in QR Online Menu',
  ])

  const toggleModule = (mod: string) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((item) => item !== mod) : [...prev, mod],
    )
  }

  return (
    <section id="pricing" className="scroll-mt-16 bg-[#FAF7F2] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#625850]">Choose what you want</p>
          <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1613] sm:text-5xl">
            Pick the exact setup your restaurant needs
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#625850]">
            Start with a voice agent for takeaway and table bookings, add a walk-in QR menu with
            kitchen routing and billing, or customize your own stack. Transparent INR pricing with
            zero per-order commission.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const isSelected = selectedId === tier.id
            return (
              <div
                key={tier.id}
                onClick={() => setSelectedId(tier.id)}
                className={`flex cursor-pointer flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-150 sm:p-7 ${
                  isSelected
                    ? 'border-[#C84B24] border-t-[3px] border-t-[#C84B24] shadow-[0_6px_20px_rgba(200,75,36,0.08)] ring-1 ring-[#C84B24]/25'
                    : 'border-[#1C1613]/10 shadow-[0_1px_2px_rgba(28,22,19,0.04)] hover:border-[#1C1613]/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-mono text-xs text-[#8F847A]">{tier.audience}</div>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#E8F3EC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#2E6F4E]">
                        <Check className="h-3 w-3 text-[#2E6F4E]" strokeWidth={2} />
                        Selected
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-serif text-3xl font-normal text-[#1C1613]">
                    {tier.name}
                  </h3>

                  <div className="mt-5 flex items-baseline gap-2 border-b border-[#1C1613]/10 pb-5">
                    <span className="font-mono text-4xl font-medium tracking-tight tabular-nums text-[#1C1613]">
                      {tier.price}
                    </span>
                    <span className="font-mono text-xs text-[#8F847A]">{tier.cadence}</span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#625850]">{tier.description}</p>

                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-snug text-[#1C1613]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#625850]"
                          strokeWidth={1.5}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {tier.id === 'custom' && isSelected && (
                    <div
                      className="mt-6 rounded-xl border border-[#1C1613]/10 bg-[#FAF7F2] p-3.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="font-mono text-[11px] font-medium text-[#625850]">
                        Pick modules you need:
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {CUSTOM_MODULE_OPTIONS.map((mod) => {
                          const active = selectedModules.includes(mod)
                          return (
                            <button
                              key={mod}
                              type="button"
                              onClick={() => toggleModule(mod)}
                              aria-pressed={active}
                              className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24] ${
                                active
                                  ? 'border-[#C84B24] bg-[#C84B24] text-[#FAF7F2]'
                                  : 'border-[#1C1613]/15 bg-white text-[#625850] hover:border-[#1C1613]/35 hover:text-[#1C1613]'
                              }`}
                            >
                              {active && <Check className="h-3 w-3" strokeWidth={2} />}
                              {mod}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedId(tier.id)
                    onOpenDemo(
                      tier.id,
                      tier.id === 'custom' ? selectedModules : undefined,
                    )
                  }}
                  className={`mt-8 h-11 w-full cursor-pointer rounded-lg px-5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24] ${
                    isSelected
                      ? 'bg-[#C84B24] text-[#FAF7F2] hover:bg-[#A93B19]'
                      : 'border border-[#1C1613]/20 bg-white text-[#1C1613] hover:border-[#1C1613] hover:bg-[#1C1613] hover:text-[#FAF7F2]'
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
