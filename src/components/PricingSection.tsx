import { useState } from 'react'
import { Check, SlidersHorizontal } from 'lucide-react'
import {
  CUSTOM_MODULE_OPTIONS,
  PRICING_TIERS,
  type PlanOptionId,
} from '../data/passlineData'
import { type RoutePath } from '../hooks/useRouter'
import { AnimatedArrowIcon, AnimatedPhoneIcon, AnimatedQrIcon } from './AnimatedIcons'
import { EditorialReveal, FadeSlide } from './MotionPrimitives'

interface PricingSectionProps {
  onOpenDemo: (planId?: PlanOptionId, customModules?: string[]) => void
  onNavigate?: (to: RoutePath) => void
  showCalculatorLink?: boolean
}

export function PricingSection({
  onOpenDemo,
  onNavigate,
  showCalculatorLink = true,
}: PricingSectionProps) {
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
    <section id="pricing" className="scroll-mt-20 bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <FadeSlide>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              Plans &amp; Setup
            </p>
          </FadeSlide>
          <EditorialReveal
            as="h2"
            delayMs={50}
            segments={[
              { text: 'Pick the exact setup your' },
              { text: 'restaurant needs.', italic: true },
            ]}
            className="mt-3 font-serif text-4xl font-normal leading-[1.06] tracking-[-0.025em] text-ink sm:text-5xl"
          />
          <FadeSlide delayMs={160}>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Start with a voice agent for takeaway and table bookings, add a walk-in QR menu with
              kitchen routing and billing, or customize your own stack. Transparent INR pricing with
              zero per-order commission.
            </p>
          </FadeSlide>
        </div>

        {/* 3 Architectural Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, idx) => {
            const isFeatured = Boolean(tier.featured)
            const isCustom = tier.id === 'custom'

            return (
              <FadeSlide key={tier.id} delayMs={80 + idx * 80} className="flex">
                <div
                  className={`group flex w-full flex-col justify-between overflow-hidden rounded-2xl border transition-[border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isFeatured
                      ? 'border-obsidian-border-strong bg-obsidian text-obsidian-text shadow-[0_24px_60px_rgba(22,20,18,0.2)] lg:-translate-y-2'
                      : 'border-border bg-paper-ticket text-ink shadow-[0_8px_24px_rgba(22,20,18,0.04)] hover:border-ink-secondary'
                  }`}
                >
                  <div>
                    {/* Header Band */}
                    <div
                      className={`border-b px-6 py-6 ${
                        isFeatured ? 'border-obsidian-border' : 'border-border'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-2 font-mono text-xs ${
                            isFeatured ? 'text-obsidian-muted' : 'text-ink-muted'
                          }`}
                        >
                          {tier.id === 'voice-only' && (
                            <AnimatedPhoneIcon className="h-4 w-4 text-accent" />
                          )}
                          {tier.id === 'voice-qr-billing' && (
                            <AnimatedQrIcon active={isFeatured} className="h-4 w-4 text-accent-glow" />
                          )}
                          {isCustom && (
                            <SlidersHorizontal className="h-4 w-4 text-accent" strokeWidth={1.6} />
                          )}
                          {tier.audience}
                        </span>
                        {isFeatured && (
                          <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-paper-ticket">
                            Most Popular
                          </span>
                        )}
                      </div>

                      <h3
                        className={`mt-3 font-serif text-3xl font-normal ${
                          isFeatured ? 'text-obsidian-text' : 'text-ink'
                        }`}
                      >
                        {tier.name}
                      </h3>

                      <div className="mt-4 flex items-baseline gap-2">
                        <span
                          className={`font-serif text-4xl font-normal tracking-tight tabular-nums ${
                            isFeatured ? 'text-obsidian-text' : 'text-ink'
                          }`}
                        >
                          {tier.price}
                        </span>
                        <span
                          className={`font-mono text-xs ${
                            isFeatured ? 'text-obsidian-muted' : 'text-ink-muted'
                          }`}
                        >
                          {tier.cadence}
                        </span>
                      </div>
                    </div>

                    {/* Body Band */}
                    <div className="px-6 py-6">
                      <p
                        className={`text-sm leading-relaxed ${
                          isFeatured ? 'text-obsidian-muted' : 'text-ink-secondary'
                        }`}
                      >
                        {tier.description}
                      </p>

                      {isCustom && (
                        <div className="mt-5 rounded-xl border border-border bg-surface p-3.5">
                          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                            Toggle modules to include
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
                                  className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                    active
                                      ? 'border-accent bg-accent font-medium text-paper-ticket'
                                      : 'border-border bg-paper-ticket text-ink-secondary hover:border-ink'
                                  }`}
                                >
                                  {active && <Check className="h-3 w-3" strokeWidth={2.25} />}
                                  {mod}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      )}

                      <ul className="mt-5 space-y-2.5">
                        {tier.features.map((feature) => (
                          <li
                            key={feature}
                            className={`flex items-start gap-2.5 text-sm leading-snug ${
                              isFeatured ? 'text-obsidian-text/90' : 'text-ink'
                            }`}
                          >
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isFeatured ? 'text-accent-glow' : 'text-olive'
                              }`}
                              strokeWidth={1.85}
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Footer CTA Band */}
                  <div
                    className={`border-t p-4 ${
                      isFeatured
                        ? 'border-obsidian-border bg-obsidian-elevated'
                        : 'border-border bg-surface'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onOpenDemo(tier.id, isCustom ? selectedModules : undefined)
                      }
                      className={`group/btn flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isFeatured
                          ? 'bg-accent text-paper-ticket hover:bg-accent-hover'
                          : 'border border-border-strong bg-paper-ticket text-ink hover:border-ink hover:bg-ink hover:text-paper-ticket'
                      }`}
                    >
                      <span>{tier.cta}</span>
                      <AnimatedArrowIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </FadeSlide>
            )
          })}
        </div>

        {showCalculatorLink && onNavigate && (
          <FadeSlide delayMs={260}>
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-surface px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                  ROI &amp; Aggregator Savings
                </div>
                <p className="mt-1 text-sm text-ink-secondary">
                  See how many missed dinner-rush calls and aggregator commissions your outlet can
                  recover each month.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/pricing')}
                className="group inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-ink bg-ink px-5 text-xs font-medium text-paper-ticket transition-colors hover:border-accent hover:bg-accent"
              >
                <span>Open ROI Calculator</span>
                <AnimatedArrowIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </FadeSlide>
        )}
      </div>
    </section>
  )
}
