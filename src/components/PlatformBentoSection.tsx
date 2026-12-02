import { useState } from 'react'
import {
  ArrowRight,
  Check,
  FileSpreadsheet,
  PhoneForwarded,
  Printer,
  RefreshCw,
} from 'lucide-react'
import {
  INITIAL_KDS_ORDERS,
  INITIAL_MENU_ITEMS,
  Z_REPORT_WEEK,
  type KdsOrder,
  type MenuSyncItem,
} from '../data/passlineData'
import { useReveal } from '../hooks/useReveal'

export function PlatformBentoSection() {
  const { ref, visible } = useReveal()

  // 1. Live Orders & Kitchen Flow state
  const [orders, setOrders] = useState<KdsOrder[]>(INITIAL_KDS_ORDERS)
  const [kdsTab, setKdsTab] = useState<'New' | 'Preparing' | 'Ready'>('New')
  const [smsToast, setSmsToast] = useState<string | null>(null)

  const advanceOrder = (id: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== id) return order
        const nextStatus =
          order.status === 'New' ? 'Preparing' : order.status === 'Preparing' ? 'Ready' : 'New'
        setKdsTab(nextStatus)
        setSmsToast(`${order.id} → ${nextStatus} · SMS tracker updated`)
        return { ...order, status: nextStatus }
      }),
    )
  }

  // 2. Instant Menu & Modifier Sync state
  const [menuItems, setMenuItems] = useState<MenuSyncItem[]>(INITIAL_MENU_ITEMS)
  const [syncBadge, setSyncBadge] = useState<string>('Synced to Voice AI in 0.2s')

  const toggleStock = (id: string) => {
    setMenuItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        const nextStock = !item.inStock
        setSyncBadge(
          `${item.name} marked ${nextStock ? 'Live' : '86’d'} · Synced to Voice AI in 0.2s`,
        )
        return { ...item, inStock: nextStock }
      }),
    )
  }

  // 3. Automated Thermal Printing state
  const [reprintState, setReprintState] = useState<'idle' | 'printing' | 'done'>('idle')
  const handleReprint = () => {
    if (reprintState === 'printing') return
    setReprintState('printing')
    window.setTimeout(() => {
      setReprintState('done')
      window.setTimeout(() => setReprintState('idle'), 2400)
    }, 550)
  }

  // 4. Customer CRM SMS Campaign toggle
  const [campaignSent, setCampaignSent] = useState(false)

  // 5. Z-Report interactive day selection
  const [selectedDayIdx, setSelectedDayIdx] = useState(5) // Sat peak default
  const activeDay = Z_REPORT_WEEK[selectedDayIdx]
  const maxSales = Math.max(...Z_REPORT_WEEK.map((d) => d.sales))

  // 6. One-sentence human handoff interactive state
  const [handoffActive, setHandoffActive] = useState(false)

  const filteredOrders = orders.filter((o) => o.status === kdsTab)

  return (
    <section id="platform" className="scroll-mt-16 bg-[#FAF7F2] py-28 sm:py-32">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-5 transition-all duration-700 sm:px-8 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#8F847A]">
            THE COMPLETE RESTAURANT OS
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[#1C1613] sm:text-5xl">
            Every surface your kitchen and counter run on,{' '}
            <em className="italic text-[#C84B24]">under one roof</em>.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#625850]">
            Click any control below—advance a kitchen ticket, 86 an item on the menu, or inspect a
            Saturday Z-Report. Everything stays synchronized in real time.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid: 7/5, 5/7, 7/5 */}
        <div className="mt-14 space-y-6">
          {/* Row 1: 7 / 5 */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Card 1: Live Orders & Kitchen Flow (7 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E6DFD5] bg-white p-6 sm:p-7 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8F847A]">
                      01 · LIVE KDS BOARD
                    </span>
                    <h3 className="mt-1 text-xl font-semibold text-[#1C1613]">
                      Live Orders &amp; Kitchen Flow
                    </h3>
                  </div>
                  <div className="flex items-center gap-1 rounded-full border border-[#E6DFD5] bg-[#FAF7F2] p-1">
                    {(['New', 'Preparing', 'Ready'] as const).map((tab) => {
                      const count = orders.filter((o) => o.status === tab).length
                      const active = kdsTab === tab
                      return (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setKdsTab(tab)}
                          className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                            active
                              ? 'bg-[#1C1613] text-[#FAF7F2]'
                              : 'text-[#625850] hover:text-[#1C1613]'
                          }`}
                        >
                          {tab} ({count})
                        </button>
                      )
                    })}
                  </div>
                </div>
                <p className="mt-2 text-sm text-[#625850]">
                  Confirmed phone orders arrive straight on the pass board over WebSocket—tapping
                  status updates the customer’s live SMS tracker.
                </p>

                <div className="mt-5 space-y-3">
                  {filteredOrders.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-[#E6DFD5] bg-[#FAF7F2] px-4 py-7 text-center font-mono text-xs text-[#8F847A]">
                      No orders in {kdsTab}. Select another column or advance a ticket.
                    </div>
                  ) : (
                    filteredOrders.map((order) => (
                      <div
                        key={order.id}
                        className="flex flex-col justify-between gap-3 rounded-xl border border-[#E6DFD5] bg-[#FAF7F2] p-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                            <span className="font-semibold tabular-nums text-[#1C1613]">
                              {order.id}
                            </span>
                            <span className="text-[#625850]">· {order.customer}</span>
                            <span className="rounded border border-[#E6DFD5] bg-white px-1.5 py-0.5 text-[10px] text-[#625850]">
                              {order.channel}
                            </span>
                            <span className="tabular-nums text-[11px] text-[#8F847A]">
                              {order.time}
                            </span>
                          </div>
                          <div className="mt-1.5 text-sm font-medium text-[#1C1613]">
                            {order.summary}
                          </div>
                          {order.note && (
                            <div className="mt-0.5 font-mono text-[11px] font-medium text-[#C84B24]">
                              Note: {order.note}
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => advanceOrder(order.id)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-full border border-[#1C1613] bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#1C1613] transition-colors hover:bg-[#1C1613] hover:text-[#FAF7F2] sm:self-center"
                        >
                          {order.status === 'New'
                            ? 'Start Prep'
                            : order.status === 'Preparing'
                              ? 'Mark Ready'
                              : 'Reset to New'}
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6DFD5] pt-4">
                <span className="font-mono text-[11px] text-[#8F847A]">
                  WebSocket latency: 48ms
                </span>
                {smsToast ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3EC] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#2E6F4E]">
                    <Check className="h-3 w-3" />
                    {smsToast}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3EC] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#2E6F4E]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                    Board Live
                  </span>
                )}
              </div>
            </div>

            {/* Card 2: Instant Menu & Modifier Sync (5 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E6DFD5] bg-white p-6 sm:p-7 lg:col-span-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8F847A]">
                      02 · LIVE MENU &amp; MODIFIERS
                    </span>
                    <h3 className="mt-1 text-xl font-semibold text-[#1C1613]">
                      Instant 86 &amp; CSV Sync
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#E6DFD5] bg-[#FAF7F2] px-2.5 py-1 font-mono text-[10px] text-[#625850]">
                    <FileSpreadsheet className="h-3 w-3 text-[#C84B24]" />
                    CSV Bulk Import
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#625850]">
                  Toggle any dish out of stock mid-service. The voice cashier stops offering it on
                  the very next call.
                </p>

                <div className="mt-5 divide-y divide-[#E6DFD5] rounded-xl border border-[#E6DFD5] bg-[#FAF7F2]">
                  {menuItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`truncate text-sm font-medium ${
                              item.inStock ? 'text-[#1C1613]' : 'text-[#8F847A] line-through'
                            }`}
                          >
                            {item.name}
                          </span>
                          <span className="font-mono text-xs tabular-nums text-[#625850]">
                            {item.price}
                          </span>
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] text-[#8F847A]">
                          {item.modifiers}
                        </div>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={item.inStock}
                        onClick={() => toggleStock(item.id)}
                        className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                          item.inStock
                            ? 'border-[#2E6F4E]/25 bg-[#E8F3EC] text-[#2E6F4E]'
                            : 'border-[#E6DFD5] bg-white text-[#8F847A]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            item.inStock ? 'bg-[#2E6F4E]' : 'bg-[#8F847A]'
                          }`}
                        />
                        {item.inStock ? 'Live' : '86’d'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-[#E6DFD5] pt-4">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3EC] px-2.5 py-1 font-mono text-[11px] font-medium text-[#2E6F4E]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                  {syncBadge}
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: 5 / 7 */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Card 3: Automated Thermal Printing (5 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E6DFD5] bg-white p-6 sm:p-7 lg:col-span-5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8F847A]">
                  03 · THERMAL PRINT DAEMON
                </span>
                <h3 className="mt-1 text-xl font-semibold text-[#1C1613]">
                  Automated Thermal Printing
                </h3>
                <p className="mt-2 text-sm text-[#625850]">
                  Formats 80mm kitchen dockets with clear modifier indentation, automatic queue
                  retries, and offline printer alerts.
                </p>

                <div className="mt-5 space-y-3">
                  <div className="rounded-xl border border-[#E6DFD5] bg-[#FAF7F2] p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Printer className="h-4 w-4 text-[#1C1613]" />
                        <div>
                          <div className="text-sm font-semibold text-[#1C1613]">
                            Hot Pass · Epson TM-T88VII
                          </div>
                          <div className="font-mono text-[10px] text-[#8F847A]">
                            192.168.1.42 · 80mm ESC/POS
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3EC] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2E6F4E]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                        Online
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-[#E6DFD5] pt-2.5 font-mono text-[11px] text-[#625850]">
                      <span>Last job: #4092 (0 retries)</span>
                      <span className="tabular-nums">1.4s spool</span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#E6DFD5] bg-[#FAF7F2] p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Printer className="h-4 w-4 text-[#1C1613]" />
                        <div>
                          <div className="text-sm font-semibold text-[#1C1613]">
                            Packing Bench · Star TSP143
                          </div>
                          <div className="font-mono text-[10px] text-[#8F847A]">
                            USB Bridge · Customer Copy
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3EC] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2E6F4E]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                        Online
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E6DFD5] pt-4">
                <span className="font-mono text-[11px] text-[#8F847A]">
                  Queue: 0 pending · Failover armed
                </span>
                <button
                  type="button"
                  onClick={handleReprint}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E6DFD5] bg-[#FAF7F2] px-3 py-1.5 font-mono text-[11px] font-medium text-[#1C1613] transition-colors hover:border-[#1C1613]"
                >
                  <RefreshCw
                    className={`h-3 w-3 ${reprintState === 'printing' ? 'animate-spin' : ''}`}
                  />
                  {reprintState === 'printing'
                    ? 'Spooling...'
                    : reprintState === 'done'
                      ? 'Reprinted #4092'
                      : 'Reprint #4092'}
                </button>
              </div>
            </div>

            {/* Card 4: Customer CRM, Loyalty & SMS (7 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E6DFD5] bg-white p-6 sm:p-7 lg:col-span-7">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8F847A]">
                  04 · CALLER CRM, LOYALTY &amp; SMS
                </span>
                <h3 className="mt-1 text-xl font-semibold text-[#1C1613]">
                  Knows your regulars before they say their name
                </h3>
                <p className="mt-2 text-sm text-[#625850]">
                  Caller ID matches returning guests automatically, tracks loyalty tiers, sends
                  real-time order links, and powers opt-in SMS win-back campaigns.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Guest Profile */}
                  <div className="rounded-xl border border-[#E6DFD5] bg-[#FAF7F2] p-4">
                    <div className="flex items-start justify-between gap-2 border-b border-[#E6DFD5] pb-3">
                      <div>
                        <div className="text-sm font-semibold text-[#1C1613]">Sam K.</div>
                        <div className="font-mono text-[11px] tabular-nums text-[#8F847A]">
                          +61 4•• ••• 819
                        </div>
                      </div>
                      <span className="rounded-full border border-[#C84B24]/30 bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#C84B24]">
                        GOLD · 456 PTS
                      </span>
                    </div>
                    <div className="mt-3 space-y-1.5 font-mono text-[11px] tabular-nums">
                      <div className="flex justify-between">
                        <span className="text-[#8F847A]">Lifetime Orders</span>
                        <span className="font-medium text-[#1C1613]">15 orders ($524.20)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8F847A]">Usual Modifier</span>
                        <span className="font-medium text-[#1C1613]">Garlic · No onion</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8F847A]">Reward Status</span>
                        <span className="font-medium text-[#2E6F4E]">$10 credit unlocked</span>
                      </div>
                    </div>
                  </div>

                  {/* Live SMS Thread */}
                  <div className="flex flex-col justify-between rounded-xl border border-[#E6DFD5] bg-[#FAF7F2] p-4">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#E6DFD5] pb-2.5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#8F847A]">
                          Automated SMS Log
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F3EC] px-2 py-0.5 font-mono text-[10px] font-medium text-[#2E6F4E]">
                          SMS Sent
                        </span>
                      </div>
                      <div className="mt-3 rounded-lg border border-[#E6DFD5] bg-white p-3 text-xs leading-relaxed text-[#1C1613]">
                        Athena Grill: Order <span className="font-mono font-semibold">#4092</span>{' '}
                        confirmed ($36.50). Ready ~6:45 PM. Track:{' '}
                        <span className="font-mono text-[#C84B24] underline">
                          passline.link/o/4092
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1.5">
                      <span className="font-mono text-[10px] text-[#8F847A]">
                        148 Gold regulars opted in
                      </span>
                      <button
                        type="button"
                        onClick={() => setCampaignSent((v) => !v)}
                        className="cursor-pointer whitespace-nowrap font-mono text-[11px] font-semibold text-[#C84B24] hover:text-[#A93B19]"
                      >
                        {campaignSent ? '✓ Quiet-Tuesday SMS Queued' : 'Preview SMS Campaign →'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E6DFD5] pt-4 font-mono text-[11px] text-[#8F847A]">
                <span>Caller ID recognition &lt;120ms</span>
                <span>Zero app download required for guests</span>
              </div>
            </div>
          </div>

          {/* Row 3: 7 / 5 */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Card 5: End-of-Day Z-Reports & Analytics (7 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E6DFD5] bg-white p-6 sm:p-7 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8F847A]">
                      05 · ANALYTICS &amp; Z-REPORTS
                    </span>
                    <h3 className="mt-1 text-xl font-semibold text-[#1C1613]">
                      End-of-Day Z-Reports &amp; Voice Share
                    </h3>
                  </div>
                  <div className="rounded-lg border border-[#E6DFD5] bg-[#FAF7F2] px-3 py-1.5 text-right font-mono tabular-nums">
                    <div className="text-[10px] text-[#8F847A]">{activeDay.day} NET SALES</div>
                    <div className="text-sm font-semibold text-[#1C1613]">
                      ${activeDay.sales.toLocaleString()}
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-sm text-[#625850]">
                  Click any day to inspect voice-captured revenue, tax breakdown, and exportable
                  close-of-day Z-Reports.
                </p>

                {/* Minimalist Interactive Bar Chart */}
                <div className="mt-6 rounded-xl border border-[#E6DFD5] bg-[#FAF7F2] p-5">
                  <div className="flex h-36 items-end justify-between gap-2 sm:gap-4">
                    {Z_REPORT_WEEK.map((day, idx) => {
                      const heightPct = Math.round((day.sales / maxSales) * 100)
                      const isSelected = idx === selectedDayIdx
                      return (
                        <button
                          key={day.day}
                          type="button"
                          onClick={() => setSelectedDayIdx(idx)}
                          className="group flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-2 focus:outline-none"
                          aria-label={`${day.day}: $${day.sales} sales, ${day.orders} orders`}
                        >
                          <span className="font-mono text-[10px] tabular-nums text-[#8F847A] opacity-0 transition-opacity group-hover:opacity-100 sm:opacity-100">
                            ${(day.sales / 1000).toFixed(1)}k
                          </span>
                          <div className="flex w-full flex-1 items-end">
                            <div
                              className={`w-full rounded-t-md transition-all duration-300 ${
                                isSelected
                                  ? 'bg-[#C84B24]'
                                  : 'bg-[#1C1613]/80 group-hover:bg-[#1C1613]'
                              }`}
                              style={{ height: `${Math.max(heightPct, 14)}%` }}
                            />
                          </div>
                          <span
                            className={`font-mono text-[11px] ${
                              isSelected ? 'font-semibold text-[#C84B24]' : 'text-[#625850]'
                            }`}
                          >
                            {day.day}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  {/* Selected Day Z-Report Summary Row */}
                  <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#E6DFD5] pt-4 font-mono text-xs tabular-nums">
                    <div>
                      <div className="text-[10px] text-[#8F847A]">ORDERS CAPTURED</div>
                      <div className="mt-0.5 font-semibold text-[#1C1613]">
                        {activeDay.orders} tickets
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#8F847A]">AI VOICE SHARE</div>
                      <div className="mt-0.5 font-semibold text-[#C84B24]">
                        {activeDay.voiceShare}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#8F847A]">TAX (GST)</div>
                      <div className="mt-0.5 font-semibold text-[#1C1613]">{activeDay.gst}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E6DFD5] pt-4 font-mono text-[11px] text-[#8F847A]">
                <span>Z-Report #2026-12-02 Ready</span>
                <span>CSV / PDF Accounting Export</span>
              </div>
            </div>

            {/* Card 6: One-Sentence Human Handoff (5 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E6DFD5] bg-white p-6 sm:p-7 lg:col-span-5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8F847A]">
                  06 · ESCALATION PROTOCOL
                </span>
                <h3 className="mt-1 text-xl font-semibold text-[#1C1613]">
                  One-Sentence Human Handoff
                </h3>
                <p className="mt-2 text-sm text-[#625850]">
                  Large catering quotes, allergy discussions, or VIP callers transfer seamlessly to
                  your counter phone—with context summarized first.
                </p>

                <div className="mt-5 rounded-xl border border-[#E6DFD5] bg-[#FAF7F2] p-4">
                  <div className="flex items-center justify-between border-b border-[#E6DFD5] pb-3">
                    <span className="font-mono text-[11px] font-medium text-[#1C1613]">
                      Incoming: 45-person catering inquiry
                    </span>
                    <span className="rounded-full border border-[#E6DFD5] bg-white px-2 py-0.5 font-mono text-[10px] text-[#625850]">
                      VIP / Custom
                    </span>
                  </div>

                  <p className="mt-3 border-l-2 border-[#C84B24] pl-3 text-sm italic leading-relaxed text-[#1C1613]">
                    “I’m connecting you directly to our counter manager now so we can tailor your
                    45-person platter quote.”
                  </p>

                  <div className="mt-4 flex items-center justify-between rounded-lg border border-[#E6DFD5] bg-white px-3.5 py-2.5 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-2 text-[#1C1613]">
                      <PhoneForwarded className="h-3.5 w-3.5 text-[#C84B24]" />
                      Counter Line · Ext. 101
                    </span>
                    <button
                      type="button"
                      onClick={() => setHandoffActive((v) => !v)}
                      className="cursor-pointer font-semibold text-[#C84B24] hover:text-[#A93B19]"
                    >
                      {handoffActive ? 'Transferred ✓' : 'Simulate Transfer'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-[#E6DFD5] pt-4 font-mono text-[11px] text-[#8F847A]">
                {handoffActive
                  ? 'Whisper brief delivered: “45-person catering, Friday 12:30 PM”'
                  : 'Zero dead-end IVR loops'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
