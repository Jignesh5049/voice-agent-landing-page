import { useEffect, useState } from 'react'
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  MessageSquare,
  Pause,
  Play,
  Printer,
  ShieldAlert,
} from 'lucide-react'
import {
  HERO_SCENARIOS,
  PROOF_METRICS,
  type HeroScenarioId,
  type PlanOptionId,
} from '../data/passlineData'
import { type RoutePath } from '../hooks/useRouter'
import { AnimatedArrowIcon, AnimatedCalendarIcon, AnimatedQrIcon } from './AnimatedIcons'
import { AcousticWaveform, EditorialReveal, FadeSlide } from './MotionPrimitives'

interface HeroSectionProps {
  onNavigate: (to: RoutePath) => void
  onOpenDemo: (planId?: PlanOptionId) => void
}

const SCENARIO_ORDER: HeroScenarioId[] = ['rush', 'booking', 'closed']

export function HeroSection({ onNavigate, onOpenDemo }: HeroSectionProps) {
  const [scenarioId, setScenarioId] = useState<HeroScenarioId>('rush')
  const [autoCycle, setAutoCycle] = useState<boolean>(true)
  const [visibleTurnCount, setVisibleTurnCount] = useState<number>(1)
  const [isSyncing, setIsSyncing] = useState<boolean>(false)
  const [showOutput, setShowOutput] = useState<boolean>(false)

  const scenario = HERO_SCENARIOS[scenarioId]

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || !autoCycle) {
      setVisibleTurnCount(scenario.turns.length)
      setIsSyncing(false)
      setShowOutput(true)
      return
    }

    let cancelled = false
    const timers: number[] = []

    setVisibleTurnCount(1)
    setIsSyncing(false)
    setShowOutput(false)

    let elapsed = 0
    for (let t = 2; t <= scenario.turns.length; t++) {
      elapsed += t === 2 ? 1050 : 1200
      const turnNum = t
      timers.push(
        window.setTimeout(() => {
          if (!cancelled) setVisibleTurnCount(turnNum)
        }, elapsed),
      )
    }

    elapsed += 450
    timers.push(
      window.setTimeout(() => {
        if (!cancelled) setIsSyncing(true)
      }, elapsed),
    )

    elapsed += 750
    timers.push(
      window.setTimeout(() => {
        if (!cancelled) {
          setIsSyncing(false)
          setShowOutput(true)
        }
      }, elapsed),
    )

    if (autoCycle) {
      elapsed += 3600
      timers.push(
        window.setTimeout(() => {
          if (!cancelled) {
            const currentIdx = SCENARIO_ORDER.indexOf(scenarioId)
            const nextId = SCENARIO_ORDER[(currentIdx + 1) % SCENARIO_ORDER.length]
            setScenarioId(nextId)
          }
        }, elapsed),
      )
    }

    return () => {
      cancelled = true
      for (const id of timers) {
        window.clearTimeout(id)
      }
    }
  }, [scenarioId, autoCycle, scenario.turns.length])

  const handleSelectScenario = (id: HeroScenarioId) => {
    setAutoCycle(false)
    setScenarioId(id)
  }

  const currentTurn = scenario.turns[Math.min(visibleTurnCount - 1, scenario.turns.length - 1)]
  const waveMode: 'caller' | 'ai' | 'idle' = showOutput
    ? 'idle'
    : currentTurn?.speaker === 'Passline AI'
      ? 'ai'
      : 'caller'

  const playbackProgress = showOutput
    ? 1
    : isSyncing
      ? 0.9
      : Math.min(0.82, visibleTurnCount / (scenario.turns.length + 0.5))

  return (
    <>
      <section className="relative overflow-hidden bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="bg-arch-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full opacity-45 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(217, 72, 30, 0.14) 0%, rgba(246, 242, 234, 0) 70%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Spread */}
          <div className="lg:col-span-6">
            <FadeSlide immediate delayMs={20}>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary">
                <span className="animate-pulse-live h-1.5 w-1.5 rounded-full bg-accent" />
                <span>Passline OS · Voice, QR &amp; Kitchen Pass</span>
              </div>
            </FadeSlide>

            <EditorialReveal
              as="h1"
              immediate
              delayMs={70}
              staggerMs={36}
              segments={[
                { text: 'Every phone call answered. Every table' },
                { text: 'flowing.', italic: true, accent: true },
              ]}
              className="mt-6 max-w-xl font-serif text-[2.95rem] font-normal leading-[0.98] tracking-[-0.03em] text-ink sm:text-[4rem] xl:text-[4.55rem]"
            />

            <FadeSlide immediate delayMs={230}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-secondary sm:text-[17px]">
                Passline answers dinner-rush calls in under a second to take takeaway orders and
                book tables against your Live Menu, powers walk-in QR menus straight to the kitchen,
                and settles GST billing automatically.
              </p>
            </FadeSlide>

            <FadeSlide immediate delayMs={310}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenDemo()}
                  className="group inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-accent px-6 text-sm font-semibold text-paper-ticket shadow-[0_8px_24px_rgba(217,72,30,0.22)] transition-[background-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent-hover hover:shadow-[0_10px_28px_rgba(217,72,30,0.3)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                >
                  <AnimatedCalendarIcon className="h-4 w-4 text-paper-ticket" />
                  <span>Book a Live Demo</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/floor-experience')}
                  className="group inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-border-strong bg-surface px-6 text-sm font-medium text-ink transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-ink hover:bg-surface-muted active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>Try Floor Simulator</span>
                  <AnimatedArrowIcon className="h-4 w-4 text-ink-secondary" />
                </button>
              </div>
            </FadeSlide>

            {/* Architectural Proof Strip */}
            <FadeSlide immediate delayMs={390}>
              <div className="mt-10 border-t border-border pt-5">
                <div className="flex flex-col gap-3 text-xs text-ink-secondary sm:flex-row sm:flex-wrap sm:items-center sm:gap-0">
                  <div className="flex items-center gap-2 sm:pr-5">
                    <Clock className="h-4 w-4 text-accent" strokeWidth={1.6} />
                    <span className="font-mono font-semibold tabular-nums text-ink">0.6s</span>
                    <span>call pickup</span>
                  </div>
                  <div className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
                  <div className="flex items-center gap-2 sm:px-5">
                    <AnimatedQrIcon active className="h-4 w-4 text-accent" />
                    <span>Walk-in QR &amp; billing</span>
                  </div>
                  <div className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
                  <div className="flex items-center gap-2 sm:pl-5">
                    <Printer className="h-4 w-4 text-accent" strokeWidth={1.6} />
                    <span className="font-mono font-semibold tabular-nums text-ink">80mm</span>
                    <span>thermal auto-print</span>
                  </div>
                </div>
              </div>
            </FadeSlide>
          </div>

          {/* Right Interactive Acoustic Dispatch Console */}
          <FadeSlide immediate delayMs={180} className="lg:col-span-6">
            <div id="live-demo" className="scroll-mt-24">
              {/* Interactive Scenario Switcher */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div
                  className="inline-flex flex-wrap items-center gap-1 rounded-full border border-border bg-surface p-1"
                  role="tablist"
                  aria-label="Live call dispatch scenarios"
                >
                  {SCENARIO_ORDER.map((id, idx) => {
                    const active = scenarioId === id
                    const item = HERO_SCENARIOS[id]
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleSelectScenario(id)}
                        className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          active
                            ? 'bg-obsidian font-medium text-obsidian-text'
                            : 'text-ink-secondary hover:text-ink'
                        }`}
                      >
                        0{idx + 1} · {item.shortLabel}
                      </button>
                    )
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setAutoCycle((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-ink-secondary transition-colors hover:border-ink hover:text-ink"
                  aria-pressed={autoCycle}
                >
                  {autoCycle ? (
                    <Pause className="h-3 w-3 text-accent" strokeWidth={2} />
                  ) : (
                    <Play className="h-3 w-3 text-olive" strokeWidth={2} />
                  )}
                  <span>{autoCycle ? 'Auto' : 'Paused'}</span>
                </button>
              </div>

              {/* Obsidian Hardware Frame */}
              <div className="relative overflow-hidden rounded-2xl border border-obsidian-border bg-obsidian shadow-[0_24px_64px_rgba(22,20,18,0.18)]">
                {/* Top Telemetry Progress Hairline */}
                <div className="h-[3px] w-full bg-obsidian-elevated" aria-hidden="true">
                  <div
                    className="h-full w-full origin-left bg-accent-glow transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ transform: `scaleX(${playbackProgress})` }}
                  />
                </div>

                {/* Band 1: Caller Header + Live Canvas Acoustic Waveform */}
                <div className="border-b border-obsidian-border bg-obsidian-elevated px-5 py-3.5 text-obsidian-text">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="animate-pulse-live h-2 w-2 shrink-0 rounded-full bg-accent-glow" />
                        <span className="text-sm font-medium text-obsidian-text">
                          {scenario.callerTag}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                            scenario.storeStatus === 'open'
                              ? 'border border-olive-bright/30 bg-olive/25 text-olive-bright'
                              : 'border border-amber-bright/35 bg-amber/20 text-amber-bright'
                          }`}
                        >
                          {scenario.storeStatusLabel}
                        </span>
                      </div>
                      <p className="mt-0.5 font-mono text-[11px] tabular-nums text-obsidian-muted">
                        {scenario.callerMeta}
                      </p>
                    </div>

                    <div className="text-right font-mono text-[11px] tabular-nums text-obsidian-muted">
                      <div className="font-medium text-obsidian-text">
                        {!showOutput ? 'Acoustic stream' : `Answered ${scenario.pickupLatency}`}
                      </div>
                      <div>{scenario.callDuration}</div>
                    </div>
                  </div>

                  {/* Genuine 60fps HTML5 Canvas Reactive Waveform */}
                  <div className="mt-2.5 rounded-lg border border-obsidian-border bg-obsidian/90 px-3 py-1">
                    <AcousticWaveform mode={waveMode} active={!showOutput} height={34} />
                  </div>
                </div>

                {/* Band 2: Fixed-Height Streaming Transcript (Zero CLS) */}
                <div className="h-[212px] overflow-hidden bg-surface px-5 py-3.5">
                  <div className="space-y-2.5">
                    {scenario.turns.map((turn, idx) => {
                      const isAi = turn.speaker === 'Passline AI'
                      const visible = idx < visibleTurnCount
                      return (
                        <div
                          key={turn.id}
                          className="border-l-2 pl-3 text-[13px] leading-snug will-change-transform"
                          style={{
                            borderColor: isAi ? 'var(--color-accent)' : 'var(--color-border-strong)',
                            opacity: visible ? 1 : 0,
                            transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 6px, 0)',
                            transitionProperty: 'opacity, transform',
                            transitionDuration: '500ms',
                            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                        >
                          <div className="flex items-center justify-between font-mono text-[11px]">
                            <span className={isAi ? 'font-medium text-accent' : 'text-ink-muted'}>
                              {turn.speaker}
                            </span>
                            <span className="tabular-nums text-ink-muted">{turn.timestamp}</span>
                          </div>
                          <p className="mt-0.5 text-ink">{turn.text}</p>
                          {turn.annotation && (
                            <p className="mt-0.5 font-mono text-[11px] text-ink-secondary">
                              ↳ {turn.annotation}
                            </p>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Band 3: Verification Bridge */}
                <div className="relative flex h-9 items-center justify-center gap-2 overflow-hidden border-y border-border bg-surface-muted px-4 font-mono text-[11px] text-ink-secondary">
                  {isSyncing && (
                    <div
                      className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-accent-soft to-transparent"
                      aria-hidden="true"
                    />
                  )}
                  {scenario.storeStatus === 'open' ? (
                    <CheckCircle2
                      className={`relative z-10 h-3.5 w-3.5 ${
                        isSyncing ? 'text-accent' : 'text-olive'
                      }`}
                      strokeWidth={1.8}
                    />
                  ) : (
                    <ShieldAlert
                      className="relative z-10 h-3.5 w-3.5 text-amber"
                      strokeWidth={1.8}
                    />
                  )}
                  <span className="relative z-10 truncate">{scenario.connectorLabel}</span>
                </div>

                {/* Band 4: Fixed-Height Physical Output Band (Zero CLS) */}
                <div className="h-[234px] bg-obsidian-elevated p-3.5 font-mono text-xs">
                  <div
                    className="h-full transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      opacity: showOutput ? 1 : 0.72,
                      transform: showOutput ? 'translate3d(0, 0, 0)' : 'translate3d(0, 5px, 0)',
                    }}
                  >
                    {scenario.ticket ? (
                      <div className="flex h-full flex-col overflow-hidden rounded-lg bg-paper-ticket text-ink shadow-[0_6px_20px_rgba(0,0,0,0.22)]">
                        <div className="flex flex-1 flex-col justify-between px-4 py-3">
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-border-strong pb-2">
                              <div className="text-[11px] font-semibold tabular-nums">
                                {scenario.ticket.orderNumber} · {scenario.ticket.channel}{' '}
                                <span className="font-normal text-ink-muted">· HOT PASS #1</span>
                              </div>
                              <div className="rounded border border-ink px-2 py-0.5 text-[10px] font-semibold tabular-nums">
                                {scenario.ticket.pickupTime}
                              </div>
                            </div>

                            <div className="space-y-1.5 border-b border-dashed border-border-strong py-2 tabular-nums">
                              {scenario.ticket.items.map((item) => (
                                <div key={item.name}>
                                  <div className="flex justify-between font-medium">
                                    <span>
                                      {item.qty}× {item.name}
                                    </span>
                                    <span>{item.price}</span>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-x-3 pl-4 text-[11px] text-ink-secondary">
                                    {item.modifiers.map((mod) => (
                                      <span key={mod}>{mod}</span>
                                    ))}
                                    {item.note && (
                                      <span className="font-semibold text-accent">{item.note}</span>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-border-strong pb-1.5 text-[11px] tabular-nums">
                              <span className="text-ink-secondary">
                                SUBTOTAL {scenario.ticket.subtotal} · GST {scenario.ticket.gst} ·{' '}
                                {scenario.ticket.loyaltyEarned}
                              </span>
                              <span className="text-xs font-semibold text-ink">
                                TOTAL {scenario.ticket.total}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 pt-2">
                              {scenario.ticket.stamps.map((stamp) => (
                                <span
                                  key={stamp}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-olive-soft px-2.5 py-0.5 text-[10px] font-medium text-olive"
                                >
                                  {stamp.includes('Printed') ? (
                                    <Printer className="h-3 w-3 text-olive" strokeWidth={1.75} />
                                  ) : (
                                    <MessageSquare
                                      className="h-3 w-3 text-olive"
                                      strokeWidth={1.75}
                                    />
                                  )}
                                  {stamp}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="ticket-scallop-bottom w-full bg-obsidian-elevated" />
                      </div>
                    ) : scenario.bookingCard ? (
                      <div className="flex h-full flex-col justify-between rounded-lg border border-obsidian-border-strong bg-obsidian p-4 text-obsidian-text">
                        <div>
                          <div className="flex items-center justify-between border-b border-obsidian-border pb-2.5">
                            <span className="inline-flex items-center gap-2 font-medium text-obsidian-text">
                              <CalendarCheck
                                className="h-4 w-4 text-accent-glow"
                                strokeWidth={1.75}
                              />
                              {scenario.bookingCard.tableLabel}
                            </span>
                            <span className="rounded-full bg-olive/25 px-2.5 py-0.5 text-[10px] font-medium text-olive-bright">
                              {scenario.bookingCard.reservationId} · LOCKED
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-4 py-3.5">
                            <div>
                              <div className="text-[10px] uppercase tracking-wider text-obsidian-muted">
                                Party &amp; Seating
                              </div>
                              <div className="mt-1 font-sans text-sm font-medium text-obsidian-text">
                                {scenario.bookingCard.partySize}
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] uppercase tracking-wider text-obsidian-muted">
                                Reserved Window
                              </div>
                              <div className="mt-1 font-sans text-sm font-medium text-obsidian-text">
                                {scenario.bookingCard.timeSlot}
                              </div>
                            </div>
                          </div>
                          <div className="text-[11px] text-accent-glow">
                            Note: {scenario.bookingCard.guestNote}
                          </div>
                        </div>

                        <div className="rounded-lg border border-olive-bright/30 bg-olive/20 px-3 py-2 text-[11px] text-olive-bright">
                          ✓ {scenario.bookingCard.smsStatus}
                        </div>
                      </div>
                    ) : (
                      scenario.closedGate && (
                        <div className="flex h-full flex-col justify-between rounded-lg border border-obsidian-border-strong bg-obsidian p-4 text-obsidian-text">
                          <div>
                            <div className="flex items-center justify-between border-b border-obsidian-border pb-2.5">
                              <span className="inline-flex items-center gap-2 font-medium text-obsidian-text">
                                <ShieldAlert
                                  className="h-4 w-4 text-amber-bright"
                                  strokeWidth={1.75}
                                />
                                {scenario.closedGate.rule}
                              </span>
                              <span className="text-[11px] tabular-nums text-obsidian-muted">
                                {scenario.closedGate.timestamp}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-4 py-4">
                              <div>
                                <div className="text-[10px] uppercase tracking-wider text-obsidian-muted">
                                  Kitchen hours
                                </div>
                                <div className="mt-1 font-sans text-sm font-medium tabular-nums text-obsidian-text">
                                  {scenario.closedGate.kitchenHours}
                                </div>
                              </div>
                              <div>
                                <div className="text-[10px] uppercase tracking-wider text-obsidian-muted">
                                  Next open window
                                </div>
                                <div className="mt-1 font-sans text-sm font-medium tabular-nums text-obsidian-text">
                                  {scenario.closedGate.reopensAt}
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="rounded-lg border border-amber-bright/30 bg-amber/15 px-3 py-2 text-[11px] font-medium text-amber-bright">
                            {scenario.closedGate.outcome}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </FadeSlide>
        </div>
      </section>

      {/* Architectural Proof Metric Strip */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {PROOF_METRICS.map((metric, idx) => (
            <FadeSlide key={metric.label} delayMs={60 + idx * 50}>
              <div className="px-6 py-7 sm:px-8">
                <div className="font-serif text-4xl font-normal tracking-tight tabular-nums text-ink sm:text-[2.65rem]">
                  {metric.value}
                </div>
                <div className="mt-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
                  {metric.label}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">{metric.detail}</p>
              </div>
            </FadeSlide>
          ))}
        </div>
      </section>
    </>
  )
}
