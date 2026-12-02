import { Check } from 'lucide-react'
import { PRICING_TIERS } from '../data/passlineData'
import { useReveal } from '../hooks/useReveal'

interface PricingSectionProps {
  onOpenDemo: (tier?: string) => void
}

export function PricingSection({ onOpenDemo }: PricingSectionProps) {
  const { ref, visible } = useReveal()

  return (
    <section id="pricing" className="scroll-mt-16 bg-[#FAF7F2] py-28 sm:py-32">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-5 transition-all duration-700 sm:px-8 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#8F847A]">
            TRANSPARENT HOSPITALITY PRICING
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[#1C1613] sm:text-5xl">
            Predictable pricing that pays for itself in{' '}
            <em className="italic text-[#C84B24]">one Friday rush</em>.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#625850]">
            No per-order commission cuts. Keep 100% of your margin while capturing every phone
            order you used to miss.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col justify-between rounded-2xl border border-[#E6DFD5] bg-white p-7 sm:p-8 ${
                tier.featured ? 'border-t-[3px] border-t-[#C84B24]' : ''
              }`}
            >
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8F847A]">
                  {tier.audience}
                </div>
                <h3 className="mt-2 font-serif text-3xl text-[#1C1613]">{tier.name}</h3>

                <div className="mt-5 flex items-baseline gap-2 border-b border-[#E6DFD5] pb-5">
                  <span className="font-mono text-4xl font-semibold tracking-tight tabular-nums text-[#1C1613]">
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
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C84B24]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenDemo(tier.name)}
                className={`mt-8 w-full cursor-pointer rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                  tier.featured
                    ? 'bg-[#C84B24] text-[#FAF7F2] hover:bg-[#A93B19]'
                    : 'border border-[#1C1613] bg-transparent text-[#1C1613] hover:bg-[#1C1613] hover:text-[#FAF7F2]'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
