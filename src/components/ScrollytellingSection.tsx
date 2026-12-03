import { useEffect, useRef, useState } from 'react'
import { CalendarCheck, Check, Printer, UtensilsCrossed } from 'lucide-react'
import { SCROLL_CHAPTERS, type ScrollChapterId } from '../data/passlineData'
import {
  AnimatedKitchenIcon,
  AnimatedPhoneIcon,
  AnimatedQrIcon,
  AnimatedReceiptIcon,
} from './AnimatedIcons'
import {
  AcousticWaveform,
  AnimatedCounter,
  EditorialReveal,
  FadeSlide,
} from './MotionPrimitives'

const CHAPTER_ICONS: Record<ScrollChapterId, typeof AnimatedPhoneIcon> = {
  voice: AnimatedPhoneIcon,
  qr: AnimatedQrIcon,
  kitchen: AnimatedKitchenIcon,
  billing: AnimatedReceiptIcon,
}

const BOOKING_SLOTS = ['7:30 PM', '8:00 PM', '8:30 PM'] as const

export function ScrollytellingSection() {
  const [activeId, setActiveId] = useState<ScrollChapterId>('voice')
  const [stageTick, setStageTick] = useState(0)

  const chapterRefs = useRef<Record<ScrollChapterId, HTMLDivElement | null>>({
    voice: null,
    qr: null,
    kitchen: null,
    billing: null,
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth < 1024) return
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-chapter-id') as ScrollChapterId | null
            if (id) setActiveId(id)
          }
        }
      },
      {
        rootMargin: '-38% 0px -38% 0px',
        threshold: 0.05,
      },
    )

    for (const chapter of SCROLL_CHAPTERS) {
      const el = chapterRefs.current[chapter.id]
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) return

    const id = window.setInterval(() => {
      setStageTick((prev) => prev + 1)
    }, 1900)

    return () => window.clearInterval(id)
  }, [])

  const activeIdx = Math.max(
    0,
    SCROLL_CHAPTERS.findIndex((c) => c.id === activeId),
  )
  const activeChapter = SCROLL_CHAPTERS[activeIdx] ?? SCROLL_CHAPTERS[0]
  const ActiveIcon = CHAPTER_ICONS[activeChapter.id]
  const railScale = (activeIdx + 1) / SCROLL_CHAPTERS.length

  const bookingSlot = BOOKING_SLOTS[stageTick % BOOKING_SLOTS.length]
  const qrHalloumiLive = stageTick % 2 === 1
  const printPhase = stageTick % 3
  const billingPhase = stageTick % 3
  const upiPaid = billingPhase === 2

  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-20 bg-obsidian text-obsidian-text"
    >
      <div className="bg-arch-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Top Intro Band */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-22">
        <div className="max-w-3xl">
          <FadeSlide>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-glow">
              01 — 04 · Service Choreography
            </p>
          </FadeSlide>
          <EditorialReveal
            as="h2"
            delayMs={50}
            segments={[
              { text: 'From first phone ring or QR scan to' },
              { text: 'kitchen pass', italic: true },
              { text: 'and settled bill.' },
            ]}
            className="mt-3 font-serif text-4xl font-normal leading-[1.05] tracking-[-0.025em] text-obsidian-text sm:text-5xl"
          />
        </div>
      </div>

      <hr className="relative z-10 w-full border-0 border-t border-obsidian-border" />

      {/* Sticky Scrollytelling Split */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative Beats */}
          <div className="relative space-y-4 lg:col-span-5 lg:space-y-0">
            <div
              className="pointer-events-none absolute top-0 bottom-0 left-0 hidden w-[2px] bg-obsidian-border lg:block"
              aria-hidden="true"
            >
              <div
                className="h-full w-full origin-top bg-accent-glow transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{ transform: `scaleY(${railScale})` }}
              />
            </div>

            {SCROLL_CHAPTERS.map((chapter, idx) => {
              const Icon = CHAPTER_ICONS[chapter.id]
              const isActive = chapter.id === activeId
              return (
                <div
                  key={chapter.id}
                  ref={(el) => {
                    chapterRefs.current[chapter.id] = el
                  }}
                  data-chapter-id={chapter.id}
                  onClick={() => setActiveId(chapter.id)}
                  className={`cursor-pointer rounded-2xl border p-5 transition-[opacity,border-color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:min-h-[46vh] lg:rounded-none lg:border-0 lg:bg-transparent lg:py-8 lg:pl-8 lg:pr-2 ${
                    isActive
                      ? 'border-accent-glow bg-obsidian-elevated opacity-100'
                      : 'border-obsidian-border bg-obsidian opacity-70 lg:opacity-40 lg:hover:opacity-75'
                  }`}
                >
                  <div className="inline-flex items-center gap-2.5 font-mono text-xs text-obsidian-muted">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border transition-colors ${
                        isActive
                          ? 'border-accent-glow/60 bg-accent/15 text-accent-glow'
                          : 'border-obsidian-border bg-obsidian-elevated text-obsidian-muted'
                      }`}
                    >
                      <Icon active={isActive} className="h-4 w-4" />
                    </span>
                    <span className="uppercase tracking-wider">
                      0{idx + 1} · {chapter.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-serif text-2xl font-normal leading-snug text-obsidian-text sm:text-3xl">
                    {chapter.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-obsidian-muted">
                    {chapter.summary}
                  </p>

                  <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-obsidian-border bg-obsidian-elevated px-3 py-1 font-mono text-[11px] text-obsidian-text/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-glow" />
                    {chapter.badge}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right Sticky Hardware Stage (Zero CLS) */}
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-2xl border border-obsidian-border-strong bg-obsidian-elevated shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
                <div className="flex h-12 items-center justify-between border-b border-obsidian-border px-5">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-obsidian-text">
                    <ActiveIcon active className="h-4 w-4 text-accent-glow" />
                    <span>{activeChapter.eyebrow}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {SCROLL_CHAPTERS.map((chapter) => {
                      const active = chapter.id === activeId
                      return (
                        <button
                          key={chapter.id}
                          type="button"
                          onClick={() => setActiveId(chapter.id)}
                          aria-label={`View ${chapter.eyebrow}`}
                          className={`h-2 cursor-pointer rounded-full transition-[width,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            active ? 'w-7 bg-accent-glow' : 'w-2 bg-obsidian-border-strong hover:bg-obsidian-muted'
                          }`}
                        />
                      )
                    })}
                  </div>
                </div>

                {/* Fixed-Height Cross-Fading Viewport */}
                <div className="relative h-[412px] overflow-hidden bg-obsidian">
                  {/* Stage 1: Voice Intake & Table Booking */}
                  <div
                    className="absolute inset-0 flex flex-col justify-between p-5 will-change-transform sm:p-6"
                    style={{
                      opacity: activeId === 'voice' ? 1 : 0,
                      transform:
                        activeId === 'voice' ? 'translate3d(0, 0, 0)' : 'translate3d(0, 10px, 0)',
                      pointerEvents: activeId === 'voice' ? 'auto' : 'none',
                      transitionProperty: 'opacity, transform',
                      transitionDuration: '520ms',
                      transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    aria-hidden={activeId !== 'voice'}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-obsidian-border pb-3 font-mono text-xs">
                      <span className="inline-flex items-center gap-2 text-obsidian-text">
                        <AnimatedPhoneIcon
                          active={activeId === 'voice'}
                          className="h-4 w-4 text-accent-glow"
                        />
                        +91 98••• ••819 · Returning Guest
                      </span>
                      <span className="rounded-full border border-olive-bright/30 bg-olive/25 px-2.5 py-0.5 text-[11px] font-medium text-olive-bright">
                        Store Open · IST
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div className="rounded-xl border border-obsidian-border bg-obsidian-elevated p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-obsidian-muted">
                            Live booking slot scan
                          </span>
                          <div className="inline-flex gap-1 rounded-full border border-obsidian-border bg-obsidian p-0.5">
                            {BOOKING_SLOTS.map((slot) => (
                              <span
                                key={slot}
                                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] transition-colors duration-300 ${
                                  bookingSlot === slot
                                    ? 'bg-accent font-medium text-paper-ticket'
                                    : 'text-obsidian-muted'
                                }`}
                              >
                                {slot}
                              </span>
                            ))}
                          </div>
                        </div>

                        <p className="mt-2.5 font-serif text-xl leading-snug text-obsidian-text">
                          “Hi! Book a table for 4 tonight at {bookingSlot}, and keep two lamb wraps
                          ready for pickup at 7:00 PM.”
                        </p>

                        <div className="mt-3 rounded-lg border border-obsidian-border bg-obsidian px-3 py-1">
                          <AcousticWaveform mode="ai" active={activeId === 'voice'} height={28} />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-obsidian-border bg-obsidian-elevated p-3.5 font-mono text-xs">
                          <div className="flex items-center gap-1.5 text-[11px] text-obsidian-muted">
                            <CalendarCheck
                              className="h-3.5 w-3.5 text-accent-glow"
                              strokeWidth={1.6}
                            />
                            Table reservation
                          </div>
                          <div className="mt-1.5 font-medium text-obsidian-text">
                            Table 04 · 4 Guests · {bookingSlot}
                          </div>
                        </div>
                        <div className="rounded-xl border border-obsidian-border bg-obsidian-elevated p-3.5 font-mono text-xs">
                          <div className="flex items-center gap-1.5 text-[11px] text-obsidian-muted">
                            <AnimatedPhoneIcon className="h-3.5 w-3.5 text-accent-glow" />
                            Takeaway order
                          </div>
                          <div className="mt-1.5 font-medium text-obsidian-text">
                            2× Lamb Wrap · ₹672 (incl. GST)
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-obsidian-border pt-3 font-mono text-[11px] text-obsidian-muted">
                      SMS confirmation queued to +91 98••• ••819 for {bookingSlot}
                    </div>
                  </div>

                  {/* Stage 2: Walk-In QR Online Menu */}
                  <div
                    className="absolute inset-0 flex flex-col justify-between p-5 will-change-transform sm:p-6"
                    style={{
                      opacity: activeId === 'qr' ? 1 : 0,
                      transform:
                        activeId === 'qr' ? 'translate3d(0, 0, 0)' : 'translate3d(0, 10px, 0)',
                      pointerEvents: activeId === 'qr' ? 'auto' : 'none',
                      transitionProperty: 'opacity, transform',
                      transitionDuration: '520ms',
                      transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    aria-hidden={activeId !== 'qr'}
                  >
                    <div className="flex items-center justify-between border-b border-obsidian-border pb-3 font-mono text-xs">
                      <span className="inline-flex items-center gap-2 text-obsidian-text">
                        <AnimatedQrIcon
                          active={activeId === 'qr'}
                          className="h-4 w-4 text-accent-glow"
                        />
                        Table 04 · Walk-in QR Menu
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-olive-bright/30 bg-olive/25 px-2.5 py-0.5 text-[11px] font-medium text-olive-bright">
                        <UtensilsCrossed className="h-3 w-3" strokeWidth={1.75} />
                        Live Menu
                      </span>
                    </div>

                    <div className="space-y-3 font-mono text-xs">
                      {[
                        {
                          name: 'Charcoal Chicken Plate',
                          note: 'Required · Side, Sauce',
                          price: '₹490',
                          available: true,
                          animated: false,
                        },
                        {
                          name: 'Lamb Souvlaki Wrap',
                          note: 'Required · Sauce, Salad',
                          price: '₹320',
                          available: true,
                          animated: false,
                        },
                        {
                          name: 'Crispy Halloumi Fries',
                          note: qrHalloumiLive
                            ? 'Restored to Table QR · 0.2s'
                            : 'Auto-hidden from Phone & QR',
                          price: '₹260',
                          available: qrHalloumiLive,
                          animated: true,
                        },
                      ].map((dish) => (
                        <div
                          key={dish.name}
                          className={`flex items-center justify-between rounded-xl border bg-obsidian-elevated px-4 py-3.5 transition-colors duration-300 ${
                            dish.animated && dish.available
                              ? 'border-olive-bright/50'
                              : 'border-obsidian-border'
                          }`}
                        >
                          <div>
                            <div
                              className={`font-sans text-sm font-medium transition-colors duration-300 ${
                                dish.available
                                  ? 'text-obsidian-text'
                                  : 'text-obsidian-muted line-through'
                              }`}
                            >
                              {dish.name}
                            </div>
                            <div className="mt-0.5 text-[11px] text-obsidian-muted">{dish.note}</div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="tabular-nums text-obsidian-text">{dish.price}</span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors duration-300 ${
                                dish.available
                                  ? 'border border-olive-bright/30 bg-olive/25 text-olive-bright'
                                  : 'border border-crimson-bright/35 bg-crimson/20 text-crimson-bright'
                              }`}
                            >
                              {dish.available ? 'Live' : 'Sold Out'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-obsidian-border pt-3 font-mono text-[11px] text-obsidian-muted">
                      <span className="inline-flex items-center gap-2">
                        <span className="animate-pulse-live h-1.5 w-1.5 rounded-full bg-olive-bright" />
                        Synced across Phone AI &amp; Walk-in QR tables in 0.2s
                      </span>
                    </div>
                  </div>

                  {/* Stage 3: Kitchen Display & 80mm Hot Pass */}
                  <div
                    className="absolute inset-0 flex flex-col justify-between p-5 will-change-transform sm:p-6"
                    style={{
                      opacity: activeId === 'kitchen' ? 1 : 0,
                      transform:
                        activeId === 'kitchen'
                          ? 'translate3d(0, 0, 0)'
                          : 'translate3d(0, 10px, 0)',
                      pointerEvents: activeId === 'kitchen' ? 'auto' : 'none',
                      transitionProperty: 'opacity, transform',
                      transitionDuration: '520ms',
                      transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    aria-hidden={activeId !== 'kitchen'}
                  >
                    <div className="flex items-center justify-between border-b border-obsidian-border pb-3 font-mono text-xs">
                      <span className="inline-flex items-center gap-2 text-obsidian-text">
                        <AnimatedKitchenIcon
                          active={activeId === 'kitchen'}
                          className="h-4 w-4 text-accent-glow"
                        />
                        Kitchen Display · Hot Pass
                      </span>
                      <span className="rounded-full border border-olive-bright/30 bg-olive/25 px-2.5 py-0.5 text-[11px] font-medium text-olive-bright">
                        WebSocket 48ms
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-obsidian-border bg-obsidian-elevated p-4 font-mono text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-obsidian-text">#4092 · Sam K.</span>
                          <span className="rounded-full border border-obsidian-border px-2 py-0.5 text-[10px] text-obsidian-muted">
                            Phone AI
                          </span>
                        </div>
                        <p className="mt-2.5 font-sans text-sm text-obsidian-text">
                          2× Lamb Wrap (Garlic), 1× Chips
                        </p>
                        <p className="mt-1.5 text-[11px] text-accent-glow">Note: No onion (x1)</p>
                      </div>

                      <div className="rounded-xl border border-accent-glow/50 bg-obsidian-elevated p-4 font-mono text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-obsidian-text">#4091 · Table 04</span>
                          <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[10px] text-accent-glow">
                            Walk-in QR
                          </span>
                        </div>
                        <p className="mt-2.5 font-sans text-sm text-obsidian-text">
                          1× Chicken Plate, 2× Pita, Baklava
                        </p>
                        <p className="mt-1.5 text-[11px] text-olive-bright">
                          Sent straight from table QR
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-obsidian-border bg-obsidian-elevated px-4 py-3.5 font-mono text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-obsidian-text">
                          <Printer className="h-4 w-4 text-accent-glow" strokeWidth={1.6} />
                          Epson TM-T88VII · 80mm Hot Pass
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-300 ${
                            printPhase === 2
                              ? 'bg-olive text-paper-ticket'
                              : printPhase === 1
                                ? 'border border-amber-bright/40 bg-amber/20 text-amber-bright'
                                : 'border border-obsidian-border bg-obsidian text-obsidian-muted'
                          }`}
                        >
                          {printPhase === 2 && <Check className="h-3 w-3" strokeWidth={2.25} />}
                          {printPhase === 0
                            ? 'Queued'
                            : printPhase === 1
                              ? 'Spooling...'
                              : 'Printed in 1.2s'}
                        </span>
                      </div>
                      <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-obsidian">
                        <div
                          className="h-full origin-left bg-accent-glow transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          style={{
                            transform: `scaleX(${printPhase === 0 ? 0.25 : printPhase === 1 ? 0.68 : 1})`,
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Stage 4: Automated Table Bill & UPI Settle */}
                  <div
                    className="absolute inset-0 flex flex-col justify-between p-5 will-change-transform sm:p-6"
                    style={{
                      opacity: activeId === 'billing' ? 1 : 0,
                      transform:
                        activeId === 'billing'
                          ? 'translate3d(0, 0, 0)'
                          : 'translate3d(0, 10px, 0)',
                      pointerEvents: activeId === 'billing' ? 'auto' : 'none',
                      transitionProperty: 'opacity, transform',
                      transitionDuration: '520ms',
                      transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    aria-hidden={activeId !== 'billing'}
                  >
                    <div className="flex items-center justify-between border-b border-obsidian-border pb-3 font-mono text-xs">
                      <span className="inline-flex items-center gap-2 text-obsidian-text">
                        <AnimatedReceiptIcon
                          active={activeId === 'billing'}
                          className="h-4 w-4 text-accent-glow"
                        />
                        Table 04 · Live Bill Ledger
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors duration-300 ${
                          upiPaid
                            ? 'bg-olive text-paper-ticket'
                            : billingPhase === 1
                              ? 'border border-amber-bright/40 bg-amber/20 text-amber-bright'
                              : 'border border-obsidian-border bg-obsidian-elevated text-obsidian-text'
                        }`}
                      >
                        {upiPaid && <Check className="h-3 w-3" strokeWidth={2.25} />}
                        {upiPaid
                          ? 'Paid via UPI · ₹1,323'
                          : billingPhase === 1
                            ? 'Processing UPI...'
                            : 'Bill Open · ₹1,323'}
                      </span>
                    </div>

                    <div className="overflow-hidden rounded-xl bg-paper-ticket p-4 font-mono text-xs tabular-nums text-ink">
                      <div className="space-y-2 border-b border-dashed border-border-strong pb-3">
                        <div className="flex justify-between">
                          <span>1× Charcoal Chicken Plate</span>
                          <span>₹490</span>
                        </div>
                        <div className="flex justify-between">
                          <span>2× Lamb Souvlaki Wrap</span>
                          <span>₹640</span>
                        </div>
                        <div className="flex justify-between">
                          <span>1× Baklava Dessert</span>
                          <span>₹130</span>
                        </div>
                      </div>
                      <div className="mt-3 space-y-1 text-ink-secondary">
                        <div className="flex justify-between">
                          <span>Subtotal</span>
                          <span>₹1,260</span>
                        </div>
                        <div className="flex justify-between">
                          <span>GST (5%)</span>
                          <span>₹63</span>
                        </div>
                        <div className="flex justify-between pt-1.5 text-sm font-semibold text-ink">
                          <span>{upiPaid ? 'Settled Total' : 'Total Payable'}</span>
                          <AnimatedCounter
                            value={1323}
                            prefix="₹"
                            className={upiPaid ? 'text-olive' : 'text-accent'}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-obsidian-border pt-3 font-mono text-[11px] text-obsidian-muted">
                      {upiPaid
                        ? 'Receipt sent to Table 04 · Posted to tonight’s Z-Report'
                        : 'Automatically posted to tonight’s Z-Report & guest loyalty'}
                    </div>
                  </div>
                </div>

                <div className="flex h-11 items-center justify-between border-t border-obsidian-border bg-obsidian-elevated px-5 font-mono text-xs text-obsidian-muted">
                  <span>Passline Core Engine</span>
                  <span className="font-medium text-obsidian-text">
                    {activeChapter.coreCapability}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
