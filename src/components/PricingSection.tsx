import { Check } from 'lucide-react'
import { PRICING_TIERS } from '../data/passlineData'

interface PricingSectionProps {
  onOpenDemo: (tier?: string) => void
}

export function PricingSection({ onOpenDemo }: PricingSectionProps) {
  return (
    <section id="pricing" className="scroll-mt-16 bg-[#FAF7F2] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#625850]">Transparent hospitality pricing</p>
          <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1613] sm:text-5xl">
            Predictable pricing that pays for itself in one Friday rush
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#625850]">
            No per-order commission cuts. Keep 100% of your margin while capturing every phone
            order you used to miss.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col justify-between rounded-2xl border border-[#1C1613]/10 bg-white p-6 shadow-[0_1px_2px_rgba(28,22,19,0.04)] sm:p-7 ${
                tier.featured ? 'border-t-[3px] border-t-[#C84B24]' : ''
              }`}
            >
              <div>
                <div className="font-mono text-xs text-[#8F847A]">{tier.audience}</div>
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
              </div>

              <button
                type="button"
                onClick={() => onOpenDemo(tier.name)}
                className={`mt-8 h-11 w-full cursor-pointer rounded-lg px-5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24] ${
                  tier.featured
                    ? 'bg-[#C84B24] text-[#FAF7F2] hover:bg-[#A93B19]'
                    : 'border border-[#1C1613]/20 bg-white text-[#1C1613] hover:border-[#1C1613] hover:bg-[#1C1613] hover:text-[#FAF7F2]'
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
