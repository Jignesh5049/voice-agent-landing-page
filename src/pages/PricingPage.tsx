import { useState } from 'react'
import { ChevronDown, Sparkles } from 'lucide-react'
import { PricingSection } from '../components/PricingSection'
import { PRICING_FAQS, type PlanOptionId } from '../data/passlineData'
import { AnimatedArrowIcon } from '../components/AnimatedIcons'
import { AnimatedCounter, EditorialReveal, FadeSlide } from '../components/MotionPrimitives'

interface PricingPageProps {
  onOpenDemo: (planId?: PlanOptionId, customModules?: string[]) => void
}

export function PricingPage({ onOpenDemo }: PricingPageProps) {
  const [missedCallsPerDay, setMissedCallsPerDay] = useState(14)
  const [avgOrderValue, setAvgOrderValue] = useState(680)
  const [shiftedOrdersPerMonth, setShiftedOrdersPerMonth] = useState(120)
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0)

  const recoveredPhoneRevenue = Math.round(missedCallsPerDay * 30 * 0.78 * avgOrderValue)
  const aggregatorCommissionSaved = Math.round(shiftedOrdersPerMonth * avgOrderValue * 0.22)
  const totalMonthlyUpside = recoveredPhoneRevenue + aggregatorCommissionSaved
  const roiMultiple = Math.max(1, Math.round(totalMonthlyUpside / 14999))

  return (
    <div className="bg-canvas text-ink">
      {/* Pricing Header */}
      <section className="relative overflow-hidden border-b border-border bg-canvas pt-14 pb-10 sm:pt-20">
        <div className="bg-arch-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
          <div className="max-w-3xl">
            <FadeSlide immediate>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                Transparent INR Pricing
              </p>
            </FadeSlide>
            <EditorialReveal
              as="h1"
              immediate
              delayMs={50}
              segments={[
                { text: 'Zero per-order commission. Built to' },
                { text: 'pay for itself', italic: true, accent: true },
                { text: 'in week one.' },
              ]}
              className="mt-4 font-serif text-4xl font-normal leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl"
            />
          </div>
        </div>
      </section>

      <PricingSection onOpenDemo={onOpenDemo} showCalculatorLink={false} />

      {/* Interactive ROI & Commission Calculator */}
      <section className="relative bg-obsidian py-20 text-obsidian-text sm:py-24">
        <div className="bg-arch-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Sliders */}
            <div className="lg:col-span-6">
              <FadeSlide>
                <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent-glow">
                  <Sparkles className="h-3.5 w-3.5" />
                  Outlet ROI Calculator
                </p>
                <h2 className="mt-3 font-serif text-3xl font-normal leading-[1.08] text-obsidian-text sm:text-5xl">
                  See what dinner-rush calls are{' '}
                  <em className="italic text-accent-glow">worth.</em>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-obsidian-muted">
                  Adjust the sliders for your restaurant’s daily volume. Calculates 78% recovered
                  missed-call capture plus 22% aggregator commission saved on direct orders.
                </p>
              </FadeSlide>

              <div className="mt-8 space-y-6 rounded-2xl border border-obsidian-border bg-obsidian-elevated p-6">
                <div>
                  <div className="flex items-center justify-between font-mono text-xs">
                    <label htmlFor="roi-missed-calls" className="text-obsidian-text">
                      Missed phone calls per day
                    </label>
                    <span className="font-semibold tabular-nums text-accent-glow">
                      {missedCallsPerDay} calls/day
                    </span>
                  </div>
                  <input
                    id="roi-missed-calls"
                    type="range"
                    min={2}
                    max={45}
                    value={missedCallsPerDay}
                    onChange={(e) => setMissedCallsPerDay(Number(e.target.value))}
                    className="atelier-slider mt-3"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between font-mono text-xs">
                    <label htmlFor="roi-aov" className="text-obsidian-text">
                      Average takeaway order value
                    </label>
                    <span className="font-semibold tabular-nums text-accent-glow">
                      ₹{avgOrderValue}
                    </span>
                  </div>
                  <input
                    id="roi-aov"
                    type="range"
                    min={250}
                    max={2000}
                    step={20}
                    value={avgOrderValue}
                    onChange={(e) => setAvgOrderValue(Number(e.target.value))}
                    className="atelier-slider mt-3"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between font-mono text-xs">
                    <label htmlFor="roi-shifted" className="text-obsidian-text">
                      Monthly aggregator orders shifted direct
                    </label>
                    <span className="font-semibold tabular-nums text-accent-glow">
                      {shiftedOrdersPerMonth} orders/mo
                    </span>
                  </div>
                  <input
                    id="roi-shifted"
                    type="range"
                    min={0}
                    max={500}
                    step={10}
                    value={shiftedOrdersPerMonth}
                    onChange={(e) => setShiftedOrdersPerMonth(Number(e.target.value))}
                    className="atelier-slider mt-3"
                  />
                </div>
              </div>
            </div>

            {/* Right Live Telemetry Output */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-obsidian-border-strong bg-obsidian-elevated p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
                <div className="flex items-center justify-between border-b border-obsidian-border pb-4 font-mono text-xs">
                  <span className="text-obsidian-muted">ESTIMATED MONTHLY IMPACT</span>
                  <span className="rounded-full bg-olive/25 px-3 py-1 font-semibold text-olive-bright">
                    ~{roiMultiple}× ROI vs ₹14,999 Plan
                  </span>
                </div>

                <div className="py-6">
                  <div className="font-mono text-xs uppercase tracking-wider text-obsidian-muted">
                    Total Monthly Revenue &amp; Margin Upside
                  </div>
                  <div className="mt-2 font-serif text-5xl font-normal tracking-tight text-obsidian-text sm:text-6xl">
                    <AnimatedCounter value={totalMonthlyUpside} prefix="₹" />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-obsidian-border pt-5 sm:grid-cols-2">
                  <div className="rounded-xl border border-obsidian-border bg-obsidian p-4">
                    <div className="font-mono text-[11px] text-obsidian-muted">
                      Recovered Phone Orders
                    </div>
                    <div className="mt-1.5 font-mono text-xl font-semibold text-accent-glow">
                      <AnimatedCounter value={recoveredPhoneRevenue} prefix="₹" />
                    </div>
                  </div>
                  <div className="rounded-xl border border-obsidian-border bg-obsidian p-4">
                    <div className="font-mono text-[11px] text-obsidian-muted">
                      Commission Saved (22%)
                    </div>
                    <div className="mt-1.5 font-mono text-xl font-semibold text-olive-bright">
                      <AnimatedCounter value={aggregatorCommissionSaved} prefix="₹" />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDemo('voice-qr-billing')}
                  className="group mt-6 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-paper-ticket transition-colors hover:bg-accent-hover"
                >
                  <span>Lock In Voice + QR Setup</span>
                  <AnimatedArrowIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hospitality FAQ Accordion */}
      <section className="bg-surface-muted py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              Operator Questions
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal text-ink sm:text-5xl">
              Frequently asked before launch
            </h2>
          </div>

          <div className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-paper-ticket">
            {PRICING_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface"
                  >
                    <span className="font-serif text-xl font-normal text-ink">{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-ink-secondary transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-accent' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-border/60 bg-surface px-6 py-4 text-sm leading-relaxed text-ink-secondary">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
