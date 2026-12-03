import { useEffect, useState } from 'react'
import { Check, PhoneCall, Printer, RotateCcw, ShieldAlert } from 'lucide-react'
import { HERO_SCENARIOS, type HeroScenarioId, type PlanOptionId } from '../data/passlineData'

interface HeroSectionProps {
  onOpenDemo: (planId?: PlanOptionId) => void
  replaySignal: number
}

const WAVE_BARS = [0.35, 0.72, 0.52, 0.94, 0.64, 0.42, 0.85, 0.98, 0.58, 0.44, 0.78, 0.62]

export function HeroSection({ onOpenDemo, replaySignal }: HeroSectionProps) {
  const [scenarioId, setScenarioId] = useState<HeroScenarioId>('rush')
  const [visibleTurnCount, setVisibleTurnCount] = useState<number>(
    HERO_SCENARIOS.rush.turns.length,
  )
  const [showTicket, setShowTicket] = useState<boolean>(true)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)

  const scenario = HERO_SCENARIOS[scenarioId]

  const triggerReplay = (targetScenario: HeroScenarioId = scenarioId) => {
    setScenarioId(targetScenario)
    setVisibleTurnCount(1)
    setShowTicket(false)
    setIsPlaying(true)
  }

  useEffect(() => {
    if (replaySignal > 0) {
      triggerReplay('rush')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replaySignal])

  useEffect(() => {
    if (!isPlaying) return

    const totalTurns = scenario.turns.length
    if (visibleTurnCount < totalTurns) {
      const timer = window.setTimeout(() => {
        setVisibleTurnCount((c) => c + 1)
      }, 650)
      return () => window.clearTimeout(timer)
    }

    const ticketTimer = window.setTimeout(() => {
      setShowTicket(true)
      setIsPlaying(false)
    }, 480)
    return () => window.clearTimeout(ticketTimer)
  }, [isPlaying, visibleTurnCount, scenario.turns.length])

  const handleScenarioSwitch = (nextId: HeroScenarioId) => {
    setScenarioId(nextId)
    setVisibleTurnCount(1)
    setShowTicket(false)
    setIsPlaying(true)
  }

  return (
    <section className="relative overflow-hidden bg-[#FAF7F2] pt-8 pb-12 sm:pt-10 sm:pb-16 lg:py-12">
      <div className="animate-hero-enter mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column (6 cols) */}
        <div className="lg:col-span-6">
          <p className="font-mono text-xs text-[#625850]">
            AI voice ordering and restaurant OS · by The Velnix
          </p>

          <h1 className="mt-4 max-w-lg font-serif text-[2.5rem] font-normal leading-[1.04] tracking-[-0.025em] text-[#1C1613] sm:text-[3.25rem] xl:text-[3.75rem]">
            Every phone call answered. Every ticket printed
          </h1>

          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#625850] sm:text-base">
            Passline answers dinner-rush calls in under a second to take takeaway orders and book
            tables against your Live Menu, powers walk-in QR menus straight to the kitchen, and
            manages billing automatically.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => triggerReplay('rush')}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-[#C84B24] px-5 text-sm font-medium text-[#FAF7F2] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#A93B19] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]"
            >
              <PhoneCall className="h-4 w-4" strokeWidth={1.5} />
              Hear a Live Call
            </button>
            <button
              type="button"
              onClick={() => onOpenDemo()}
              className="inline-flex h-11 cursor-pointer items-center rounded-lg border border-[#1C1613]/20 bg-white px-5 text-sm font-medium text-[#1C1613] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#1C1613]/50 hover:bg-[#F2ECE2] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24]"
            >
              Book a 15-Min Demo
            </button>
          </div>

          {/* Quiet Horizontal Proof Strip */}
          <div className="mt-8 border-t border-[#1C1613]/10 pt-5">
            <div className="flex flex-col gap-2 text-xs text-[#625850] sm:flex-row sm:flex-wrap sm:items-center sm:gap-0">
              <div className="flex items-center gap-2 sm:pr-5">
                <span className="font-mono font-medium tabular-nums text-[#1C1613]">0.6s</span>
                <span>pickup</span>
              </div>
              <div className="hidden h-4 w-px bg-[#1C1613]/10 sm:block" aria-hidden="true" />
              <div className="flex items-center gap-2 sm:px-5">
                <span className="font-mono font-medium tabular-nums text-[#1C1613]">0</span>
                <span>hallucinated items</span>
              </div>
              <div className="hidden h-4 w-px bg-[#1C1613]/10 sm:block" aria-hidden="true" />
              <div className="flex items-center gap-2 sm:pl-5">
                <span className="font-mono font-medium tabular-nums text-[#1C1613]">80mm</span>
                <span>thermal auto-print</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Call-to-Kitchen Simulation (6 cols) */}
        <div id="live-demo" className="scroll-mt-24 lg:col-span-6">
          {/* Scenario Switcher & Replay */}
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div
              className="inline-flex rounded-lg border border-[#1C1613]/10 bg-white p-1"
              role="tablist"
              aria-label="Live call scenario"
            >
              {(['rush', 'closed'] as HeroScenarioId[]).map((id) => {
                const active = scenarioId === id
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleScenarioSwitch(id)}
                    className={`cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24] ${
                      active
                        ? 'bg-[#1C1613] text-[#FAF7F2]'
                        : 'text-[#625850] hover:text-[#1C1613]'
                    }`}
                  >
                    {HERO_SCENARIOS[id].label}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => triggerReplay(scenarioId)}
              className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-[#1C1613]/10 bg-white px-3 font-mono text-xs font-medium text-[#625850] transition-colors duration-150 hover:border-[#1C1613]/30 hover:text-[#1C1613] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24]"
            >
              <RotateCcw className="h-4 w-4 text-[#8F847A]" strokeWidth={1.5} />
              Replay Order
            </button>
          </div>

          {/* Top Card: Live Phone Call */}
          <div className="rounded-xl border border-[#1C1613]/10 bg-white p-4 shadow-[0_1px_2px_rgba(28,22,19,0.05)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1C1613]/8 pb-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-[#1C1613]">{scenario.callerTag}</span>
                  {scenario.storeStatus === 'open' ? (
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E8F3EC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#2E6F4E]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                      {scenario.storeStatusLabel}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F2ECE2] px-2 py-0.5 font-mono text-[11px] font-medium text-[#625850]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8F847A]" />
                      {scenario.storeStatusLabel}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[#8F847A]">
                  {scenario.callerMeta}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-4 items-center gap-1" aria-hidden="true">
                  {WAVE_BARS.map((height, idx) => (
                    <span
                      key={idx}
                      className={`w-[2px] rounded-full bg-[#C84B24] ${
                        isPlaying ? 'animate-wave' : 'opacity-40'
                      }`}
                      style={{
                        height: `${Math.round(height * 14)}px`,
                        animationDelay: `${idx * 65}ms`,
                      }}
                    />
                  ))}
                </div>
                <div className="text-right font-mono text-[11px] tabular-nums text-[#8F847A]">
                  <div className="font-medium text-[#1C1613]">
                    {isPlaying ? 'Live call' : `Answered ${scenario.pickupLatency}`}
                  </div>
                  <div>{scenario.callDuration}</div>
                </div>
              </div>
            </div>

            {/* Stepped Transcript */}
            <div className="mt-3 space-y-2">
              {scenario.turns.slice(0, visibleTurnCount).map((turn) => {
                const isAi = turn.speaker === 'Passline AI'
                return (
                  <div
                    key={turn.id}
                    className="animate-ticket border-l-2 pl-3 text-[13px] leading-snug"
                    style={{
                      borderColor: isAi ? '#C84B24' : '#E6DFD5',
                    }}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className={isAi ? 'font-medium text-[#C84B24]' : 'text-[#8F847A]'}>
                        {turn.speaker}
                      </span>
                      <span className="tabular-nums text-[#8F847A]">{turn.timestamp}</span>
                    </div>
                    <p className="mt-0.5 text-[#1C1613]">{turn.text}</p>
                    {turn.annotation && (
                      <p className="mt-0.5 font-mono text-[11px] text-[#625850]">
                        ↳ {turn.annotation}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Vertical Hairline Flow Connector */}
          <div className="relative flex flex-col items-center py-1">
            <div className="h-2 w-px bg-[#1C1613]/15" aria-hidden="true" />
            <div className="rounded-md border border-[#1C1613]/10 bg-white px-3 py-1 font-mono text-[11px] text-[#625850]">
              {scenario.connectorLabel}
            </div>
            <div className="h-2 w-px bg-[#1C1613]/15" aria-hidden="true" />
          </div>

          {/* Bottom Card: Authentic 80mm Thermal Kitchen Ticket OR Store Closed Gate */}
          {scenario.ticket ? (
            <div
              className={`transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                showTicket ? 'opacity-100 animate-ticket' : 'opacity-45'
              }`}
            >
              <div className="relative border border-b-0 border-[#1C1613]/10 bg-[#FDFBF7] px-4 pt-3 pb-3 font-mono text-xs text-[#1C1613] shadow-[0_1px_2px_rgba(28,22,19,0.05)]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#1C1613]/20 pb-2">
                  <div className="text-[11px] font-medium tabular-nums">
                    {scenario.ticket.orderNumber} · {scenario.ticket.channel}{' '}
                    <span className="text-[#8F847A]">· ATHENA GRILL HOT PASS #1</span>
                  </div>
                  <div className="rounded border border-[#1C1613] px-2 py-0.5 text-[11px] font-medium tabular-nums">
                    {scenario.ticket.pickupTime}
                  </div>
                </div>

                {/* Line Items */}
                <div className="space-y-2 border-b border-dashed border-[#1C1613]/20 py-2 tabular-nums">
                  {scenario.ticket.items.map((item) => (
                    <div key={item.name}>
                      <div className="flex justify-between font-medium">
                        <span>
                          {item.qty}x {item.name}
                        </span>
                        <span>{item.price}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 pl-4 text-[11px] text-[#625850]">
                        {item.modifiers.map((mod) => (
                          <span key={mod}>{mod}</span>
                        ))}
                        {item.note && (
                          <span className="font-medium text-[#C84B24]">{item.note}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Compact Totals */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#1C1613]/20 py-2 text-[11px] tabular-nums">
                  <span className="text-[#625850]">
                    SUBTOTAL {scenario.ticket.subtotal} · GST {scenario.ticket.gst} ·{' '}
                    {scenario.ticket.loyaltyEarned}
                  </span>
                  <span className="text-xs font-medium text-[#1C1613]">
                    TOTAL {scenario.ticket.total}
                  </span>
                </div>

                {/* Status Stamps */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {scenario.ticket.stamps.map((stamp) => (
                    <span
                      key={stamp}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#E8F3EC] px-2 py-0.5 text-[11px] font-medium text-[#2E6F4E]"
                    >
                      {stamp.includes('Printed') ? (
                        <Printer className="h-4 w-4 text-[#2E6F4E]" strokeWidth={1.5} />
                      ) : (
                        <Check className="h-4 w-4 text-[#2E6F4E]" strokeWidth={1.5} />
                      )}
                      {stamp}
                    </span>
                  ))}
                </div>
              </div>

              {/* Crisp Serrated Thermal Paper Edge */}
              <svg
                viewBox="0 0 400 10"
                preserveAspectRatio="none"
                className="block h-2.5 w-full"
                aria-hidden="true"
              >
                <polygon
                  fill="#FDFBF7"
                  stroke="#E6DFD5"
                  strokeWidth="1"
                  points="0,0 10,8 20,0 30,8 40,0 50,8 60,0 70,8 80,0 90,8 100,0 110,8 120,0 130,8 140,0 150,8 160,0 170,8 180,0 190,8 200,0 210,8 220,0 230,8 240,0 250,8 260,0 270,8 280,0 290,8 300,0 310,8 320,0 330,8 340,0 350,8 360,0 370,8 380,0 390,8 400,0 400,0 0,0"
                />
              </svg>
            </div>
          ) : (
            scenario.closedGate && (
              <div
                className={`rounded-xl border border-[#1C1613]/10 bg-[#FDFBF7] p-4 font-mono text-xs text-[#1C1613] shadow-[0_1px_2px_rgba(28,22,19,0.05)] transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  showTicket ? 'opacity-100 animate-ticket' : 'opacity-45'
                }`}
              >
                <div className="flex items-center justify-between border-b border-dashed border-[#1C1613]/20 pb-2">
                  <span className="inline-flex items-center gap-2 font-medium text-[#1C1613]">
                    <ShieldAlert className="h-4 w-4 text-[#625850]" strokeWidth={1.5} />
                    {scenario.closedGate.rule}
                  </span>
                  <span className="text-[11px] tabular-nums text-[#8F847A]">
                    {scenario.closedGate.timestamp}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 py-3 text-xs">
                  <div>
                    <div className="text-[11px] text-[#8F847A]">Kitchen hours</div>
                    <div className="mt-0.5 font-medium tabular-nums">
                      {scenario.closedGate.kitchenHours}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#8F847A]">Next open window</div>
                    <div className="mt-0.5 font-medium tabular-nums">
                      {scenario.closedGate.reopensAt}
                    </div>
                  </div>
                </div>
                <div className="rounded-md border border-[#1C1613]/10 bg-[#F2ECE2] px-3 py-2 text-[11px] font-medium text-[#625850]">
                  {scenario.closedGate.outcome}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}
