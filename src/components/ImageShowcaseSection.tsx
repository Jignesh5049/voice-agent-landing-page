import { VENUE_PLACEHOLDERS } from '../data/passlineData'
import { type RoutePath } from '../hooks/useRouter'
import { AnimatedArrowIcon } from './AnimatedIcons'
import {
  AnimatedKdsFlowCard,
  AnimatedQrStandeeCard,
  AnimatedThermalPrinterCard,
} from './AnimatedVisuals'
import { EditorialReveal, FadeSlide } from './MotionPrimitives'

interface ImageShowcaseSectionProps {
  onNavigate: (to: RoutePath) => void
}

export function ImageShowcaseSection({ onNavigate }: ImageShowcaseSectionProps) {
  return (
    <section id="gallery" className="scroll-mt-20 bg-surface-muted py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <FadeSlide>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                On the Floor
              </p>
            </FadeSlide>
            <EditorialReveal
              as="h2"
              delayMs={50}
              segments={[
                { text: 'Inside a Passline' },
                { text: 'service.', italic: true },
              ]}
              className="mt-3 font-serif text-4xl font-normal leading-[1.06] tracking-[-0.025em] text-ink sm:text-5xl"
            />
            <FadeSlide delayMs={150}>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                Three synchronized touchpoints across your tables, hot pass, and kitchen display.
              </p>
            </FadeSlide>
          </div>

          <FadeSlide delayMs={180}>
            <button
              type="button"
              onClick={() => onNavigate('/floor-experience')}
              className="group inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-border-strong bg-paper-ticket px-5 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper-ticket"
            >
              <span>Launch Floor Simulator</span>
              <AnimatedArrowIcon className="h-4 w-4" />
            </button>
          </FadeSlide>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VENUE_PLACEHOLDERS.map((slot, idx) => (
            <FadeSlide key={slot.id} delayMs={90 + idx * 80}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-paper-ticket shadow-[0_10px_28px_rgba(22,20,18,0.05)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1">
                <div className="border-b border-border">
                  {slot.iconKey === 'qr' && <AnimatedQrStandeeCard />}
                  {slot.iconKey === 'printer' && <AnimatedThermalPrinterCard />}
                  {slot.iconKey === 'kitchen' && <AnimatedKdsFlowCard />}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-xl font-normal text-ink">{slot.title}</h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-olive-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-olive">
                        <span className="animate-pulse-live h-1.5 w-1.5 rounded-full bg-olive" />
                        LIVE
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {slot.caption}
                    </p>
                  </div>
                </div>
              </div>
            </FadeSlide>
          ))}
        </div>
      </div>
    </section>
  )
}
