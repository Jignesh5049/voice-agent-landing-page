import { useEffect, useState } from 'react'
import { Check, MessageSquare, Plus, QrCode, RotateCcw } from 'lucide-react'
import {
  INITIAL_KDS_ORDERS,
  INITIAL_MENU_ITEMS,
  INITIAL_TABLE_BILL_ITEMS,
  Z_REPORT_WEEK,
} from '../data/passlineData'
import {
  AnimatedChartIcon,
  AnimatedKitchenIcon,
  AnimatedQrIcon,
  AnimatedReceiptIcon,
} from './AnimatedIcons'
import { AnimatedCounter, EditorialReveal, FadeSlide } from './MotionPrimitives'

export function WorkspaceSection() {
  // Station 1: KDS
  const [kdsStep, setKdsStep] = useState(0)
  const [kdsInteracted, setKdsInteracted] = useState(false)

  // Station 2: Menu Stock
  const [stockMap, setStockMap] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {}
    for (const item of INITIAL_MENU_ITEMS) {
      map[item.id] = item.inStock
    }
    return map
  })
  const [lastSyncedDish, setLastSyncedDish] = useState<string>('Halloumi Fries → Sold Out')
  const [menuInteracted, setMenuInteracted] = useState(false)

  // Station 3: Table 04 QR & UPI Bill
  const [pitaAdded, setPitaAdded] = useState(false)
  const [billPaid, setBillPaid] = useState(false)
  const [billInteracted, setBillInteracted] = useState(false)

  // Station 4: Weekly Z-Report
  const [reportDayIdx, setReportDayIdx] = useState(5)
  const [reportInteracted, setReportInteracted] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) return

    const kdsTimer = window.setInterval(() => {
      if (!kdsInteracted) setKdsStep((s) => (s + 1) % 3)
    }, 2400)

    const menuTimer = window.setInterval(() => {
      if (!menuInteracted) {
        setStockMap((prev) => {
          const nextVal = !prev['m3']
          setLastSyncedDish(`Halloumi Fries → ${nextVal ? 'Live' : 'Sold Out'}`)
          return { ...prev, m3: nextVal }
        })
      }
    }, 2800)

    const billTimer = window.setInterval(() => {
      if (!billInteracted) {
        setPitaAdded((prevPita) => {
          if (!prevPita) {
            setBillPaid(false)
            return true
          }
          setBillPaid((prevPaid) => {
            if (!prevPaid) return true
            return false
          })
          return billPaid ? false : true
        })
      }
    }, 2600)

    const reportTimer = window.setInterval(() => {
      if (!reportInteracted) setReportDayIdx((d) => (d + 1) % Z_REPORT_WEEK.length)
    }, 2000)

    return () => {
      window.clearInterval(kdsTimer)
      window.clearInterval(menuTimer)
      window.clearInterval(billTimer)
      window.clearInterval(reportTimer)
    }
  }, [kdsInteracted, menuInteracted, billInteracted, reportInteracted, billPaid])

  const kdsStageLabel = kdsStep === 0 ? 'New' : kdsStep === 1 ? 'Preparing' : 'Ready'
  const leadOrder = INITIAL_KDS_ORDERS[0]
  const secondaryOrder = INITIAL_KDS_ORDERS[1]

  const billItems = pitaAdded
    ? [
        ...INITIAL_TABLE_BILL_ITEMS,
        { id: 'extra-pita', name: 'Garlic Butter Pita', qty: 1, unitPrice: 90 },
      ]
    : INITIAL_TABLE_BILL_ITEMS
  const billSubtotal = billItems.reduce((sum, item) => sum + item.qty * item.unitPrice, 0)
  const billGst = Math.round(billSubtotal * 0.05)
  const billTotal = billSubtotal + billGst

  const activeDay = Z_REPORT_WEEK[reportDayIdx]
  const maxSales = Math.max(...Z_REPORT_WEEK.map((d) => d.sales))

  const handleAdvanceKds = () => {
    setKdsInteracted(true)
    setKdsStep((s) => (s + 1) % 3)
  }

  const handleToggleStock = (id: string, name: string) => {
    setMenuInteracted(true)
    setStockMap((prev) => {
      const next = !prev[id]
      setLastSyncedDish(`${name.split(' ').slice(0, 2).join(' ')} → ${next ? 'Live' : 'Sold Out'}`)
      return { ...prev, [id]: next }
    })
  }

  const handleTogglePita = () => {
    setBillInteracted(true)
    setBillPaid(false)
    setPitaAdded((p) => !p)
  }

  const handleTogglePay = () => {
    setBillInteracted(true)
    setBillPaid((p) => !p)
  }

  const handleSelectDay = (idx: number) => {
    setReportInteracted(true)
    setReportDayIdx(idx)
  }

  return (
    <section id="workspace" className="scroll-mt-20 bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <FadeSlide>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                Interactive Operator Console
              </p>
            </FadeSlide>
            <EditorialReveal
              as="h2"
              delayMs={50}
              segments={[
                { text: 'Test every station' },
                { text: 'yourself.', italic: true },
              ]}
              className="mt-3 font-serif text-4xl font-normal leading-[1.06] tracking-[-0.025em] text-ink sm:text-5xl"
            />
            <FadeSlide delayMs={150}>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                Four synchronized stations running live—click tickets, flip dish availability, add
                to Table 04’s bill, or inspect any day’s Z-Report below.
              </p>
            </FadeSlide>
          </div>

          <FadeSlide delayMs={180}>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-[11px] text-ink-secondary">
              <span className="animate-pulse-live h-1.5 w-1.5 rounded-full bg-accent" />
              All 4 panels interactive
            </div>
          </FadeSlide>
        </div>

        {/* 2x2 Interactive Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Interactive Kitchen Display (Obsidian) */}
          <FadeSlide delayMs={80}>
            <div className="flex h-[400px] flex-col justify-between overflow-hidden rounded-2xl border border-obsidian-border bg-obsidian text-obsidian-text shadow-[0_18px_48px_rgba(22,20,18,0.12)]">
              <div className="flex items-center justify-between border-b border-obsidian-border bg-obsidian-elevated px-5 py-3.5 font-mono text-xs">
                <span className="inline-flex items-center gap-2 text-obsidian-text">
                  <AnimatedKitchenIcon active className="h-4 w-4 text-accent-glow" />
                  01 · Kitchen Display Station
                </span>
                <button
                  type="button"
                  onClick={handleAdvanceKds}
                  className="cursor-pointer rounded-full border border-obsidian-border-strong bg-obsidian px-3 py-1 text-[11px] font-medium text-accent-glow transition-colors hover:border-accent-glow hover:bg-accent hover:text-paper-ticket"
                >
                  Advance Stage →
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 font-mono text-xs">
                <div
                  onClick={handleAdvanceKds}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      handleAdvanceKds()
                    }
                  }}
                  className={`cursor-pointer rounded-xl border p-4 transition-colors duration-300 ${
                    kdsStep === 2
                      ? 'border-olive-bright/60 bg-olive/15'
                      : 'border-obsidian-border bg-obsidian-elevated hover:border-obsidian-border-strong'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold tabular-nums text-obsidian-text">
                      {leadOrder.id} · {leadOrder.customer}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors duration-300 ${
                        kdsStep === 2
                          ? 'bg-olive text-paper-ticket'
                          : kdsStep === 1
                            ? 'border border-amber-bright/40 bg-amber/20 text-amber-bright'
                            : 'border border-obsidian-border-strong bg-obsidian text-obsidian-text'
                      }`}
                    >
                      {kdsStageLabel}
                    </span>
                  </div>

                  <div className="mt-2 font-sans text-sm font-medium text-obsidian-text">
                    {leadOrder.summary}
                  </div>
                  {leadOrder.note && (
                    <div className="mt-1 text-[11px] text-accent-glow">Note: {leadOrder.note}</div>
                  )}

                  <div className="mt-4 grid grid-cols-3 gap-1.5">
                    {(['New', 'Preparing', 'Ready'] as const).map((step, idx) => {
                      const reached = idx <= kdsStep
                      return (
                        <div key={step} className="space-y-1">
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-obsidian">
                            <div
                              className={`h-full w-full origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                idx === 2 && reached
                                  ? 'bg-olive-bright'
                                  : reached
                                    ? idx === 1
                                      ? 'bg-amber-bright'
                                      : 'bg-obsidian-text'
                                    : 'bg-transparent'
                              }`}
                              style={{ transform: `scaleX(${reached ? 1 : 0})` }}
                            />
                          </div>
                          <div
                            className={`text-[10px] ${
                              idx === kdsStep ? 'text-obsidian-text' : 'text-obsidian-muted'
                            }`}
                          >
                            {step}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-obsidian-border bg-obsidian-elevated/60 px-4 py-2.5 text-[11px] text-obsidian-muted">
                  <span>
                    {secondaryOrder.id} · {secondaryOrder.customer} ({secondaryOrder.channel})
                  </span>
                  <span className="text-amber-bright">Preparing</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-obsidian-border bg-obsidian-elevated px-5 py-3 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-obsidian-text">
                  {kdsStep === 2 ? (
                    <>
                      <MessageSquare className="h-3.5 w-3.5 text-olive-bright" strokeWidth={1.75} />
                      <span className="text-olive-bright">SMS tracker sent · Ready for pickup</span>
                    </>
                  ) : (
                    <span className="text-obsidian-muted">
                      {kdsStep === 1 ? 'Hot pass prep active · Auto-synced' : 'Click ticket to advance'}
                    </span>
                  )}
                </span>
                <span className="text-obsidian-muted">48ms WS</span>
              </div>
            </div>
          </FadeSlide>

          {/* Card 2: Interactive Live Menu Stock Sync (Light Paper Surface) */}
          <FadeSlide delayMs={140}>
            <div className="flex h-[400px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-paper-ticket text-ink shadow-[0_10px_30px_rgba(22,20,18,0.05)]">
              <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-3.5 font-mono text-xs">
                <span className="inline-flex items-center gap-2 font-medium text-ink">
                  <AnimatedQrIcon active className="h-4 w-4 text-accent" />
                  02 · Live Menu Stock Sync
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-olive">
                  <span className="animate-pulse-live h-1.5 w-1.5 rounded-full bg-olive" />
                  0.2s SYNC
                </span>
              </div>

              <div className="flex-1 divide-y divide-border overflow-hidden px-5 py-1.5">
                {INITIAL_MENU_ITEMS.map((item) => {
                  const inStock = stockMap[item.id] ?? item.inStock
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`truncate text-sm font-medium transition-colors duration-200 ${
                              inStock ? 'text-ink' : 'text-ink-muted line-through'
                            }`}
                          >
                            {item.name}
                          </span>
                          <span className="font-mono text-xs tabular-nums text-ink-secondary">
                            {item.price}
                          </span>
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-ink-muted">
                          {item.modifiers}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleToggleStock(item.id, item.name)}
                        aria-pressed={inStock}
                        className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          inStock
                            ? 'border-olive/25 bg-olive-soft text-olive hover:border-olive'
                            : 'border-crimson/25 bg-crimson-soft text-crimson hover:border-crimson'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            inStock ? 'bg-olive' : 'bg-crimson'
                          }`}
                        />
                        {inStock ? 'Live' : 'Sold Out'}
                      </button>
                    </div>
                  )
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface px-5 py-3 font-mono text-[11px]">
                <span className="font-medium text-accent">{lastSyncedDish}</span>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full border border-border bg-paper-ticket px-2.5 py-0.5 text-[10px] text-ink">
                    Phone AI
                  </span>
                  <span className="rounded-full border border-border bg-paper-ticket px-2.5 py-0.5 text-[10px] text-ink">
                    Table QR
                  </span>
                </div>
              </div>
            </div>
          </FadeSlide>

          {/* Card 3: Interactive Table 04 QR & UPI Bill (Light Paper Surface) */}
          <FadeSlide delayMs={200}>
            <div className="flex h-[400px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-paper-ticket text-ink shadow-[0_10px_30px_rgba(22,20,18,0.05)]">
              <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-3.5 font-mono text-xs">
                <span className="inline-flex items-center gap-2 font-medium text-ink">
                  <AnimatedReceiptIcon active className="h-4 w-4 text-accent" />
                  03 · Table 04 QR &amp; UPI Bill
                </span>
                <button
                  type="button"
                  onClick={handleTogglePay}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors duration-200 ${
                    billPaid
                      ? 'bg-olive text-paper-ticket'
                      : 'bg-accent text-paper-ticket hover:bg-accent-hover'
                  }`}
                >
                  {billPaid ? (
                    <>
                      <RotateCcw className="h-3 w-3" strokeWidth={2} />
                      Paid · Reset
                    </>
                  ) : (
                    <>
                      <Check className="h-3 w-3" strokeWidth={2.25} />
                      Settle via UPI
                    </>
                  )}
                </button>
              </div>

              <div className="grid flex-1 grid-cols-1 gap-4 p-5 sm:grid-cols-12">
                {/* Left QR Scan Mini Card */}
                <div className="flex flex-col items-center justify-between rounded-xl border border-obsidian-border bg-obsidian p-3.5 text-center font-mono text-obsidian-text sm:col-span-5">
                  <div className="relative mt-1 flex h-24 w-24 items-center justify-center rounded-xl border border-obsidian-border-strong bg-obsidian-elevated p-2">
                    <QrCode className="h-16 w-16 text-obsidian-text" strokeWidth={1.35} />
                    <div
                      className="animate-scan-beam pointer-events-none absolute top-2 right-1.5 left-1.5 h-[2px] rounded-full bg-accent-glow shadow-[0_0_8px_#FF6B3D]"
                      aria-hidden="true"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleTogglePita}
                    className={`mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-1 rounded-full border px-2.5 py-1.5 text-[10px] font-medium transition-colors ${
                      pitaAdded
                        ? 'border-olive-bright/40 bg-olive/25 text-olive-bright'
                        : 'border-accent-glow/50 bg-accent/20 text-accent-glow hover:bg-accent hover:text-paper-ticket'
                    }`}
                  >
                    {pitaAdded ? (
                      '− Remove Garlic Pita'
                    ) : (
                      <>
                        <Plus className="h-3 w-3" /> Add Garlic Pita (₹90)
                      </>
                    )}
                  </button>
                </div>

                {/* Right Live Itemized Ledger */}
                <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-3.5 font-mono text-xs tabular-nums sm:col-span-7">
                  <div className="space-y-1.5 border-b border-dashed border-border-strong pb-2.5">
                    {billItems.map((item) => (
                      <div
                        key={item.id}
                        className={`flex items-center justify-between ${
                          item.id === 'extra-pita' ? 'font-semibold text-accent' : 'text-ink'
                        }`}
                      >
                        <span className="truncate">
                          {item.qty}× {item.name}
                        </span>
                        <span className="shrink-0">
                          ₹{(item.qty * item.unitPrice).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1 pt-2.5">
                    <div className="flex justify-between text-[11px] text-ink-secondary">
                      <span>Subtotal</span>
                      <AnimatedCounter value={billSubtotal} prefix="₹" />
                    </div>
                    <div className="flex justify-between text-[11px] text-ink-secondary">
                      <span>GST (5%)</span>
                      <AnimatedCounter value={billGst} prefix="₹" />
                    </div>
                    <div className="flex justify-between border-t border-border pt-1.5 text-sm font-semibold text-ink">
                      <span>{billPaid ? 'Settled' : 'Total'}</span>
                      <span className={billPaid ? 'text-olive' : 'text-ink'}>
                        <AnimatedCounter value={billTotal} prefix="₹" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border bg-surface px-5 py-3 font-mono text-[11px] text-ink-secondary">
                <span>
                  {billPaid
                    ? 'UPI receipt dispatched · Table 04 cleared'
                    : pitaAdded
                      ? 'QR add-on synced to kitchen & bill'
                      : 'Table 04 bill active · Auto GST'}
                </span>
                <span className="text-ink-muted">Click to test</span>
              </div>
            </div>
          </FadeSlide>

          {/* Card 4: Interactive Weekly Z-Report Ledger (Obsidian) */}
          <FadeSlide delayMs={260}>
            <div className="flex h-[400px] flex-col justify-between overflow-hidden rounded-2xl border border-obsidian-border bg-obsidian text-obsidian-text shadow-[0_18px_48px_rgba(22,20,18,0.12)]">
              <div className="flex items-center justify-between border-b border-obsidian-border bg-obsidian-elevated px-5 py-3.5 font-mono text-xs">
                <span className="inline-flex items-center gap-2 text-obsidian-text">
                  <AnimatedChartIcon active className="h-4 w-4 text-accent-glow" />
                  04 · Weekly Z-Report Ledger
                </span>
                <span className="font-medium tabular-nums text-accent-glow">
                  {activeDay.day}: <AnimatedCounter value={activeDay.sales} prefix="₹" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 font-mono">
                <div className="relative flex h-44 items-end justify-between gap-2 border-b border-obsidian-border pb-2 sm:gap-3">
                  <div
                    className="pointer-events-none absolute inset-x-0 top-6 border-t border-dashed border-obsidian-border"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-obsidian-border"
                    aria-hidden="true"
                  />

                  {Z_REPORT_WEEK.map((day, idx) => {
                    const heightPct = Math.round((day.sales / maxSales) * 100)
                    const isSelected = idx === reportDayIdx
                    return (
                      <button
                        key={day.day}
                        type="button"
                        onClick={() => handleSelectDay(idx)}
                        onMouseEnter={() => handleSelectDay(idx)}
                        className="relative z-10 flex h-full min-w-0 flex-1 cursor-pointer flex-col items-center justify-end gap-2 focus:outline-none"
                      >
                        <span
                          className={`hidden text-[10px] tabular-nums transition-colors duration-200 sm:block ${
                            isSelected ? 'font-semibold text-accent-glow' : 'text-obsidian-muted'
                          }`}
                        >
                          ₹{Math.round(day.sales / 1000)}k
                        </span>
                        <div className="flex w-full flex-1 items-end">
                          <div
                            className={`w-full rounded-t-md transition-[height,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isSelected
                                ? 'bg-accent-glow shadow-[0_0_20px_rgba(255,107,61,0.38)]'
                                : 'bg-obsidian-border-strong hover:bg-obsidian-muted'
                            }`}
                            style={{ height: `${Math.max(heightPct, 14)}%` }}
                          />
                        </div>
                        <span
                          className={`text-[11px] transition-colors duration-200 ${
                            isSelected ? 'font-semibold text-accent-glow' : 'text-obsidian-muted'
                          }`}
                        >
                          {day.day}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-4 text-xs tabular-nums">
                  <div>
                    <div className="text-[11px] text-obsidian-muted">Orders captured</div>
                    <div className="mt-0.5 font-medium text-obsidian-text">
                      <AnimatedCounter value={activeDay.orders} suffix=" tickets" />
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-obsidian-muted">AI voice share</div>
                    <div className="mt-0.5 font-semibold text-olive-bright">
                      {activeDay.voiceShare}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-obsidian-muted">Tax (GST)</div>
                    <div className="mt-0.5 font-medium text-obsidian-text">{activeDay.gst}</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-obsidian-border bg-obsidian-elevated px-5 py-3 font-mono text-[11px] text-obsidian-muted">
                <span>Click any day column to inspect</span>
                <span className="text-olive-bright">CSV / PDF ready</span>
              </div>
            </div>
          </FadeSlide>
        </div>
      </div>
    </section>
  )
}
