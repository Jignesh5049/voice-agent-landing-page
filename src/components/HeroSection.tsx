import { useEffect, useState } from 'react'
import { Check, PhoneCall, Printer, RotateCcw, ShieldAlert } from 'lucide-react'
import { HERO_SCENARIOS, type HeroScenarioId } from '../data/passlineData'

interface HeroSectionProps {
  onOpenDemo: (tier?: string) => void
  replaySignal: number
}

const WAVE_BARS = [
  0.35, 0.72, 0.52, 0.94, 0.64, 0.42, 0.85, 0.98, 0.58, 0.44, 0.78, 0.9, 0.5, 0.68, 0.4, 0.62,
]

export function HeroSection({ onOpenDemo, replaySignal }: HeroSectionProps) {
  const [scenarioId, setScenarioId] = useState<HeroScenarioId>('rush')
  const [visibleTurnCount, setVisibleTurnCount] = useState<number>(4)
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
    }, 520)
    return () => window.clearTimeout(ticketTimer)
  }, [isPlaying, visibleTurnCount, scenario.turns.length])

  const handleScenarioSwitch = (nextId: HeroScenarioId) => {
    setScenarioId(nextId)
    setVisibleTurnCount(1)
    setShowTicket(false)
    setIsPlaying(true)
  }

  return (
    <section className="relative overflow-hidden bg-[#FAF7F2] pt-14 pb-24 sm:pt-20 sm:pb-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Column (55% / 7 cols) */}
        <div className="lg:col-span-7 lg:pt-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E6DFD5] bg-white px-3.5 py-1.5">
            <span
              className="animate-sage-dot inline-block h-2 w-2 rounded-full bg-[#2E6F4E]"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#625850]">
              AI VOICE ORDERING &amp; RESTAURANT OS · BY THE VELNIX
            </span>
          </div>

          <h1 className="mt-7 font-serif text-[3rem] leading-[1.03] tracking-[-0.025em] text-[#1C1613] sm:text-[4.15rem] xl:text-[4.6rem]">
            Every phone call answered. Every ticket{' '}
            <em className="italic text-[#C84B24]">printed</em>.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#625850] sm:text-[1.125rem]">
            Passline answers busy dinner-rush calls in under a second with natural human voice,
            takes accurate orders against your live menu, prints straight to the kitchen, and texts
            customers a live tracking link.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => triggerReplay('rush')}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#C84B24] px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#A93B19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]"
            >
              <PhoneCall className="h-4 w-4" />
              Hear a Live Call
            </button>
            <button
              type="button"
              onClick={() => onOpenDemo()}
              className="inline-flex cursor-pointer items-center rounded-full border border-[#1C1613] bg-transparent px-7 py-3.5 text-sm font-semibold text-[#1C1613] transition-colors hover:bg-[#1C1613] hover:text-[#FAF7F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1613]"
            >
              Book a 15-Min Demo
            </button>
          </div>

          {/* Quiet Horizontal Proof Strip */}
          <div className="mt-12 border-t border-[#E6DFD5] pt-6">
            <div className="flex flex-col gap-3 text-sm text-[#625850] sm:flex-row sm:flex-wrap sm:items-center sm:gap-0">
              <div className="flex items-center gap-2 sm:pr-6">
                <span className="font-mono text-xs font-semibold tabular-nums text-[#1C1613]">
                  0.6s
                </span>
                <span>pickup time</span>
              </div>
              <div className="hidden h-4 w-px bg-[#E6DFD5] sm:block" aria-hidden="true" />
              <div className="flex items-center gap-2 sm:px-6">
                <span className="font-mono text-xs font-semibold text-[#1C1613]">0</span>
                <span>hallucinated menu items</span>
              </div>
              <div className="hidden h-4 w-px bg-[#E6DFD5] sm:block" aria-hidden="true" />
              <div className="flex items-center gap-2 sm:pl-6">
                <span className="font-mono text-xs font-semibold text-[#1C1613]">80mm</span>
                <span>auto-prints to thermal kitchen printers</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Call-to-Kitchen Simulation (45% / 5 cols) */}
        <div id="live-demo" className="scroll-mt-24 lg:col-span-5">
          {/* Scenario Switcher & Replay */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div
              className="inline-flex rounded-full border border-[#E6DFD5] bg-white p-1"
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
                    className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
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
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E6DFD5] bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-[#625850] transition-colors hover:border-[#1C1613] hover:text-[#1C1613]"
            >
              <RotateCcw className="h-3 w-3" />
              Replay Order
            </button>
          </div>

          {/* Top Card: Live Phone Call */}
          <div className="rounded-xl border border-[#E6DFD5] bg-white p-5">
            <div className="flex items-start justify-between gap-3 border-b border-[#E6DFD5] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-[#1C1613]">{scenario.callerTag}</span>
                  {scenario.storeStatus === 'open' ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3EC] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#2E6F4E]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                      {scenario.storeStatusLabel}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2ECE2] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#625850]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8F847A]" />
                      {scenario.storeStatusLabel}
                    </span>
                  )}
                </div>
                <p className="mt-1 font-mono text-[11px] tabular-nums text-[#8F847A]">
                  {scenario.callerMeta}
                </p>
              </div>

              <div className="text-right font-mono text-[11px] tabular-nums text-[#8F847A]">
                <div className="text-[#1C1613] font-medium">Answered {scenario.pickupLatency}</div>
                <div>{scenario.callDuration}</div>
              </div>
            </div>

            {/* Subtle Waveform Strip */}
            <div className="my-3.5 flex items-center justify-between gap-3 rounded-lg bg-[#FAF7F2] px-3.5 py-2.5 border border-[#E6DFD5]/70">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isPlaying ? 'bg-[#C84B24] animate-sage-dot' : 'bg-[#2E6F4E]'
                  }`}
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#625850]">
                  {isPlaying ? 'Voice Cashier Active' : 'Call Verified'}
                </span>
              </div>
              <div className="flex h-5 items-center gap-[3px]" aria-hidden="true">
                {WAVE_BARS.map((height, idx) => (
                  <span
                    key={idx}
                    className={`w-[2px] rounded-full bg-[#C84B24] ${
                      isPlaying ? 'animate-wave' : 'opacity-45'
                    }`}
                    style={{
                      height: `${Math.round(height * 18)}px`,
                      animationDelay: `${idx * 65}ms`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Stepped Transcript */}
            <div className="space-y-3">
              {scenario.turns.slice(0, visibleTurnCount).map((turn) => {
                const isAi = turn.speaker === 'Passline AI'
                return (
                  <div
                    key={turn.id}
                    className="animate-ticket border-l-2 pl-3 text-[13px] leading-relaxed"
                    style={{
                      borderColor: isAi ? '#C84B24' : '#E6DFD5',
                    }}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.06em]">
                      <span className={isAi ? 'font-semibold text-[#C84B24]' : 'text-[#8F847A]'}>
                        {turn.speaker}
                      </span>
                      <span className="tabular-nums text-[#8F847A]">{turn.timestamp}</span>
                    </div>
                    <p className="mt-0.5 text-[#1C1613]">{turn.text}</p>
                    {turn.annotation && (
                      <p className="mt-1 font-mono text-[10px] text-[#625850]">
                        ↳ {turn.annotation}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Vertical Hairline Flow Connector */}
          <div className="relative flex flex-col items-center py-2.5">
            <div className="h-3.5 w-px bg-[#D7CEC2]" aria-hidden="true" />
            <div className="rounded-full border border-[#E6DFD5] bg-[#FAF7F2] px-3 py-1 font-mono text-[11px] text-[#625850]">
              {scenario.connectorLabel}
            </div>
            <div className="h-3.5 w-px bg-[#D7CEC2]" aria-hidden="true" />
          </div>

          {/* Bottom Card: Thermal Kitchen Ticket OR Store Closed Operational Gate */}
          {scenario.ticket ? (
            <div
              className={`transition-opacity duration-300 ${
                showTicket ? 'opacity-100 animate-ticket' : 'opacity-45'
              }`}
            >
              <div className="relative border border-b-0 border-[#E6DFD5] bg-[#FDFBF7] px-5 pt-5 pb-4 font-mono text-xs text-[#1C1613]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#D7CEC2] pb-3">
                  <div>
                    <div className="text-[13px] font-semibold tracking-tight tabular-nums">
                      {scenario.ticket.orderNumber} · {scenario.ticket.channel}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#625850]">
                      ATHENA GRILL FITZROY · HOT PASS #1
                    </div>
                  </div>
                  <div className="rounded border border-[#1C1613] px-2 py-0.5 text-[11px] font-semibold tabular-nums">
                    {scenario.ticket.pickupTime}
                  </div>
                </div>

                {/* Line Items */}
                <div className="space-y-2.5 border-b border-dashed border-[#D7CEC2] py-3.5 tabular-nums">
                  {scenario.ticket.items.map((item) => (
                    <div key={item.name}>
                      <div className="flex justify-between font-medium">
                        <span>
                          {item.qty}x {item.name}
                        </span>
                        <span>{item.price}</span>
                      </div>
                      {item.modifiers.map((mod) => (
                        <div key={mod} className="pl-4 text-[11px] text-[#625850]">
                          {mod}
                        </div>
                      ))}
                      {item.note && (
                        <div className="pl-4 text-[11px] font-semibold text-[#C84B24]">
                          {item.note}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-1 border-b border-dashed border-[#D7CEC2] py-3 text-[11px] tabular-nums">
                  <div className="flex justify-between text-[#625850]">
                    <span>SUBTOTAL</span>
                    <span>{scenario.ticket.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#625850]">
                    <span>GST (10%)</span>
                    <span>{scenario.ticket.gst}</span>
                  </div>
                  <div className="flex justify-between pt-1 text-[13px] font-semibold text-[#1C1613]">
                    <span>TOTAL (PAY AT COUNTER)</span>
                    <span>{scenario.ticket.total}</span>
                  </div>
                  <div className="pt-1 text-[10px] text-[#8F847A]">
                    LOYALTY: {scenario.ticket.loyaltyEarned}
                  </div>
                </div>

                {/* Status Stamps */}
                <div className="flex flex-wrap items-center gap-2 pt-3.5">
                  {scenario.ticket.stamps.map((stamp) => (
                    <span
                      key={stamp}
                      className="inline-flex items-center gap-1 rounded-full bg-[#E8F3EC] px-2.5 py-1 text-[10px] font-semibold tracking-[0.04em] text-[#2E6F4E]"
                    >
                      {stamp.includes('PRINTED') ? (
                        <Printer className="h-3 w-3" />
                      ) : (
                        <Check className="h-3 w-3" />
                      )}
                      {stamp}
                    </span>
                  ))}
                </div>
              </div>

              {/* Crisp Serrated Thermal Paper Edge */}
              <svg
                viewBox="0 0 400 12"
                preserveAspectRatio="none"
                className="block h-3 w-full"
                aria-hidden="true"
              >
                <polygon
                  fill="#FDFBF7"
                  stroke="#E6DFD5"
                  strokeWidth="1"
                  points="0,0 10,10 20,0 30,10 40,0 50,10 60,0 70,10 80,0 90,10 100,0 110,10 120,0 130,10 140,0 150,10 160,0 170,10 180,0 190,10 200,0 210,10 220,0 230,10 240,0 250,10 260,0 270,10 280,0 290,10 300,0 310,10 320,0 330,10 340,0 350,10 360,0 370,10 380,0 390,10 400,0 400,0 0,0"
                />
              </svg>
            </div>
          ) : (
            scenario.closedGate && (
              <div
                className={`rounded-xl border border-[#E6DFD5] bg-[#FDFBF7] p-5 font-mono text-xs text-[#1C1613] transition-opacity duration-300 ${
                  showTicket ? 'opacity-100 animate-ticket' : 'opacity-45'
                }`}
              >
                <div className="flex items-center justify-between border-b border-dashed border-[#D7CEC2] pb-3">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#1C1613]">
                    <ShieldAlert className="h-4 w-4 text-[#C84B24]" />
                    {scenario.closedGate.rule}
                  </span>
                  <span className="text-[11px] tabular-nums text-[#8F847A]">
                    {scenario.closedGate.timestamp}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 py-3.5 text-[11px]">
                  <div>
                    <div className="text-[#8F847A]">KITCHEN HOURS</div>
                    <div className="mt-0.5 font-medium tabular-nums">
                      {scenario.closedGate.kitchenHours}
                    </div>
                  </div>
                  <div>
                    <div className="text-[#8F847A]">NEXT OPEN WINDOW</div>
                    <div className="mt-0.5 font-medium tabular-nums">
                      {scenario.closedGate.reopensAt}
                    </div>
                  </div>
                </div>
                <div className="rounded-lg border border-[#E6DFD5] bg-[#F2ECE2] px-3 py-2 text-[10px] font-semibold tracking-[0.04em] text-[#625850]">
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
