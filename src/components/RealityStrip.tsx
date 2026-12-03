import { useEffect, useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { REALITY_CONTRAST } from '../data/passlineData'
import { AnimatedServiceHub } from './AnimatedVisuals'
import { EditorialReveal, FadeSlide } from './MotionPrimitives'

export function RealityStrip() {
  const [focusedRow, setFocusedRow] = useState<number>(0)
  const [hovered, setHovered] = useState<boolean>(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || hovered) return

    const id = window.setInterval(() => {
      setFocusedRow((prev) => (prev + 1) % REALITY_CONTRAST.without.length)
    }, 3000)

    return () => window.clearInterval(id)
  }, [hovered])

  return (
    <section id="story" className="scroll-mt-20 bg-surface-muted py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Story & Interactive Contrast Ledger */}
          <div className="lg:col-span-7">
            <FadeSlide>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                The 7:14 PM Bottleneck
              </p>
            </FadeSlide>

            <EditorialReveal
              as="h2"
              delayMs={50}
              segments={[
                { text: 'Your counter shouldn’t choose between walk-in guests and a' },
                { text: 'ringing phone.', italic: true },
              ]}
              className="mt-3 font-serif text-4xl font-normal leading-[1.06] tracking-[-0.025em] text-ink sm:text-5xl"
            />

            <FadeSlide delayMs={170}>
              <div
                className="mt-8 overflow-hidden rounded-2xl border border-border bg-paper-ticket shadow-[0_12px_36px_rgba(22,20,18,0.06)]"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
                {/* Without Passline */}
                <div className="border-b border-border bg-surface px-6 py-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-secondary">
                      Without Passline
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
                      <span className="animate-pulse-live h-1.5 w-1.5 rounded-full bg-crimson" />
                      Hover or tap row to compare
                    </span>
                  </div>
                  <ul className="mt-4 space-y-1.5">
                    {REALITY_CONTRAST.without.map((item, idx) => {
                      const active = focusedRow === idx
                      return (
                        <li
                          key={item}
                          onMouseEnter={() => setFocusedRow(idx)}
                          onClick={() => setFocusedRow(idx)}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl px-3 py-2 text-sm transition-[opacity,background-color] duration-300 ${
                            active
                              ? 'bg-crimson-soft/85 text-ink opacity-100'
                              : 'text-ink-secondary opacity-60 hover:opacity-90'
                          }`}
                        >
                          <X
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              active ? 'text-crimson' : 'text-ink-muted'
                            }`}
                            strokeWidth={1.85}
                          />
                          <span>{item}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>

                {/* With Passline */}
                <div className="px-6 py-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                      With Passline OS
                    </span>
                    <span className="rounded-full bg-olive-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-olive">
                      Synchronized service
                    </span>
                  </div>
                  <ul className="mt-4 space-y-1.5">
                    {REALITY_CONTRAST.with.map((item, idx) => {
                      const active = focusedRow === idx
                      return (
                        <li
                          key={item}
                          onMouseEnter={() => setFocusedRow(idx)}
                          onClick={() => setFocusedRow(idx)}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl px-3 py-2 text-sm transition-[opacity,background-color] duration-300 ${
                            active
                              ? 'bg-olive-soft text-ink opacity-100'
                              : 'text-ink-secondary opacity-60 hover:opacity-90'
                          }`}
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              active ? 'text-olive' : 'text-ink-muted'
                            }`}
                            strokeWidth={1.85}
                          />
                          <span>{item}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>
            </FadeSlide>
          </div>

          {/* Right Acoustic Dispatch Hub */}
          <FadeSlide delayMs={210} className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-obsidian-border bg-obsidian shadow-[0_24px_60px_rgba(22,20,18,0.16)]">
              <AnimatedServiceHub />
            </div>
          </FadeSlide>
        </div>
      </div>
    </section>
  )
}
