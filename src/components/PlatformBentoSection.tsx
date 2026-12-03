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

export function PlatformBentoSection() {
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
          `${item.name} marked ${nextStock ? 'Live' : 'Sold Out'} · Synced to Voice AI in 0.2s`,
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
    <section id="platform" className="scroll-mt-16 bg-[#FAF7F2] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#625850]">The complete restaurant OS</p>
          <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1613] sm:text-5xl">
            Every surface your kitchen and counter run on, under one roof
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#625850]">
            Test any control below—advance a kitchen ticket, mark an item sold out on the Live Menu,
            or inspect a Saturday Z-Report. Everything stays synchronized in real time.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid: 7/5, 5/7, 7/5 */}
        <div className="mt-12 space-y-6">
          {/* Row 1: 7 / 5 */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Card 1: Live Orders & Kitchen Flow (7 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#1C1613]/10 bg-white p-6 shadow-[0_1px_2px_rgba(28,22,19,0.04)] lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs text-[#8F847A]">Live KDS board</span>
                    <h3 className="mt-1 text-xl font-medium text-[#1C1613]">
                      Live Orders &amp; Kitchen Flow
                    </h3>
                  </div>
                  <div className="flex items-center gap-1 rounded-lg border border-[#1C1613]/10 bg-[#FAF7F2] p-1">
                    {(['New', 'Preparing', 'Ready'] as const).map((tab) => {
                      const count = orders.filter((o) => o.status === tab).length
                      const active = kdsTab === tab
                      return (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setKdsTab(tab)}
                          className={`cursor-pointer rounded-md px-3 py-1 font-mono text-xs transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24] ${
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
                  Confirmed phone orders arrive on the pass board over WebSocket; tapping status
                  updates the customer’s live SMS tracker.
                </p>

                <div className="mt-5 space-y-3">
                  {filteredOrders.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-[#1C1613]/15 bg-[#FAF7F2] px-4 py-8 text-center font-mono text-xs text-[#8F847A]">
                      No orders in {kdsTab}. Select another column or advance a ticket.
                    </div>
                  ) : (
                    filteredOrders.map((order) => (
                      <div
                        key={order.id}
                        className="flex flex-col justify-between gap-3 rounded-xl border border-[#1C1613]/10 bg-[#FAF7F2] p-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                            <span className="font-medium tabular-nums text-[#1C1613]">
                              {order.id}
                            </span>
                            <span className="text-[#625850]">· {order.customer}</span>
                            <span className="rounded-md border border-[#1C1613]/10 bg-white px-2 py-0.5 text-[11px] text-[#625850]">
                              {order.channel}
                            </span>
                            <span className="tabular-nums text-[11px] text-[#8F847A]">
                              {order.time}
                            </span>
                          </div>
                          <div className="mt-2 text-sm font-medium text-[#1C1613]">
                            {order.summary}
                          </div>
                          {order.note && (
                            <div className="mt-1 font-mono text-xs font-medium text-[#C84B24]">
                              Note: {order.note}
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => advanceOrder(order.id)}
                          className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-2 self-start rounded-lg border border-[#1C1613]/20 bg-white px-3 font-mono text-xs font-medium text-[#1C1613] transition-colors duration-150 hover:border-[#1C1613] hover:bg-[#1C1613] hover:text-[#FAF7F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24] sm:self-center"
                        >
                          {order.status === 'New'
                            ? 'Start Prep'
                            : order.status === 'Preparing'
                              ? 'Mark Ready'
                              : 'Reset to New'}
                          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#1C1613]/8 pt-4">
                <span className="font-mono text-xs tabular-nums text-[#8F847A]">
                  WebSocket latency: 48ms
                </span>
                {smsToast ? (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E8F3EC] px-2.5 py-1 font-mono text-xs font-medium text-[#2E6F4E]">
                    <Check className="h-4 w-4 text-[#2E6F4E]" strokeWidth={1.5} />
                    {smsToast}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E8F3EC] px-2.5 py-1 font-mono text-xs font-medium text-[#2E6F4E]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                    Board Live
                  </span>
                )}
              </div>
            </div>

            {/* Card 2: Instant Menu & Modifier Sync (5 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#1C1613]/10 bg-white p-6 shadow-[0_1px_2px_rgba(28,22,19,0.04)] lg:col-span-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs text-[#8F847A]">
                      Live Menu &amp; modifiers
                    </span>
                    <h3 className="mt-1 text-xl font-medium text-[#1C1613]">
                      Live Menu
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-md border border-[#1C1613]/10 bg-[#FAF7F2] px-2.5 py-1 font-mono text-[11px] text-[#625850]">
                    <FileSpreadsheet className="h-4 w-4 text-[#625850]" strokeWidth={1.5} />
                    CSV bulk import
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#625850]">
                  Toggle any dish out of stock mid-service. The voice cashier stops offering it on
                  the very next call.
                </p>

                <div className="mt-5 divide-y divide-[#1C1613]/8 rounded-xl border border-[#1C1613]/10 bg-[#FAF7F2]">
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
                        <div className="mt-0.5 font-mono text-[11px] text-[#8F847A]">
                          {item.modifiers}
                        </div>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={item.inStock}
                        onClick={() => toggleStock(item.id)}
                        className={`inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 font-mono text-[11px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24] ${
                          item.inStock
                            ? 'border-[#2E6F4E]/25 bg-[#E8F3EC] text-[#2E6F4E]'
                            : 'border-[#1C1613]/15 bg-white text-[#8F847A]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            item.inStock ? 'bg-[#2E6F4E]' : 'bg-[#8F847A]'
                          }`}
                        />
                        {item.inStock ? 'Live' : 'Sold Out'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-[#1C1613]/8 pt-4">
                <div className="inline-flex items-center gap-1.5 rounded-md bg-[#E8F3EC] px-2.5 py-1 font-mono text-xs font-medium text-[#2E6F4E]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                  {syncBadge}
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: 5 / 7 */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Card 3: Automated Thermal Printing (5 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#1C1613]/10 bg-white p-6 shadow-[0_1px_2px_rgba(28,22,19,0.04)] lg:col-span-5">
              <div>
                <span className="font-mono text-xs text-[#8F847A]">Thermal print daemon</span>
                <h3 className="mt-1 text-xl font-medium text-[#1C1613]">
                  Automated Thermal Printing
                </h3>
                <p className="mt-2 text-sm text-[#625850]">
                  Formats 80mm kitchen dockets with clear modifier indentation, automatic queue
                  retries, and offline printer alerts.
                </p>

                <div className="mt-5 space-y-3">
                  <div className="rounded-xl border border-[#1C1613]/10 bg-[#FAF7F2] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <Printer className="h-4 w-4 text-[#625850]" strokeWidth={1.5} />
                        <div>
                          <div className="text-sm font-medium text-[#1C1613]">
                            Hot Pass · Epson TM-T88VII
                          </div>
                          <div className="font-mono text-[11px] tabular-nums text-[#8F847A]">
                            192.168.1.42 · 80mm ESC/POS
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E8F3EC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#2E6F4E]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                        Online
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-[#1C1613]/8 pt-3 font-mono text-xs text-[#625850]">
                      <span>Last job: #4092 (0 retries)</span>
                      <span className="tabular-nums">1.4s spool</span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#1C1613]/10 bg-[#FAF7F2] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <Printer className="h-4 w-4 text-[#625850]" strokeWidth={1.5} />
                        <div>
                          <div className="text-sm font-medium text-[#1C1613]">
                            Packing Bench · Star TSP143
                          </div>
                          <div className="font-mono text-[11px] text-[#8F847A]">
                            USB bridge · Customer copy
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E8F3EC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#2E6F4E]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2E6F4E]" />
                        Online
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#1C1613]/8 pt-4">
                <span className="font-mono text-xs text-[#8F847A]">
                  Queue: 0 pending · Failover armed
                </span>
                <button
                  type="button"
                  onClick={handleReprint}
                  className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-[#1C1613]/15 bg-[#FAF7F2] px-3 font-mono text-xs font-medium text-[#1C1613] transition-colors duration-150 hover:border-[#1C1613]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24]"
                >
                  <RefreshCw
                    className={`h-4 w-4 text-[#625850] ${reprintState === 'printing' ? 'animate-spin' : ''}`}
                    strokeWidth={1.5}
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
            <div className="flex flex-col justify-between rounded-2xl border border-[#1C1613]/10 bg-white p-6 shadow-[0_1px_2px_rgba(28,22,19,0.04)] lg:col-span-7">
              <div>
                <span className="font-mono text-xs text-[#8F847A]">
                  Caller CRM, loyalty &amp; SMS
                </span>
                <h3 className="mt-1 text-xl font-medium text-[#1C1613]">
                  Knows your regulars before they say their name
                </h3>
                <p className="mt-2 text-sm text-[#625850]">
                  Caller ID matches returning guests automatically, tracks loyalty tiers, sends
                  real-time order links, and powers opt-in SMS win-back campaigns.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Guest Profile */}
                  <div className="rounded-xl border border-[#1C1613]/10 bg-[#FAF7F2] p-4">
                    <div className="flex items-start justify-between gap-2 border-b border-[#1C1613]/8 pb-3">
                      <div>
                        <div className="text-sm font-medium text-[#1C1613]">Sam K.</div>
                        <div className="font-mono text-xs tabular-nums text-[#8F847A]">
                          +91 98••• ••819
                        </div>
                      </div>
                      <span className="rounded-md border border-[#1C1613]/15 bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#1C1613]">
                        Gold · 456 pts
                      </span>
                    </div>
                    <div className="mt-3 space-y-2 font-mono text-xs tabular-nums">
                      <div className="flex justify-between gap-2">
                        <span className="text-[#8F847A]">Lifetime orders</span>
                        <span className="font-medium text-[#1C1613]">15 (₹11,700)</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#8F847A]">Usual modifier</span>
                        <span className="font-medium text-[#1C1613]">Garlic · No onion</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#8F847A]">Reward status</span>
                        <span className="font-medium text-[#2E6F4E]">₹250 credit unlocked</span>
                      </div>
                    </div>
                  </div>

                  {/* Live SMS Thread */}
                  <div className="flex flex-col justify-between rounded-xl border border-[#1C1613]/10 bg-[#FAF7F2] p-4">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#1C1613]/8 pb-3">
                        <span className="font-mono text-[11px] text-[#8F847A]">
                          Automated SMS log
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#E8F3EC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#2E6F4E]">
                          SMS Sent
                        </span>
                      </div>
                      <div className="mt-3 rounded-lg border border-[#1C1613]/10 bg-white p-3 text-xs leading-relaxed text-[#1C1613]">
                        Athena Grill: Order <span className="font-mono font-medium">#4092</span>{' '}
                        confirmed (₹861). Ready ~6:45 PM. Track:{' '}
                        <span className="font-mono text-[#1C1613] underline decoration-[#1C1613]/30">
                          passline.link/o/4092
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="font-mono text-[11px] text-[#8F847A]">
                        148 Gold regulars opted in
                      </span>
                      <button
                        type="button"
                        onClick={() => setCampaignSent((v) => !v)}
                        className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap font-mono text-xs font-medium text-[#C84B24] transition-colors duration-150 hover:text-[#A93B19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24] rounded"
                      >
                        {campaignSent ? (
                          <>
                            <Check className="h-4 w-4 text-[#2E6F4E]" strokeWidth={1.5} />
                            <span className="text-[#2E6F4E]">Quiet-Tuesday SMS queued</span>
                          </>
                        ) : (
                          'Preview SMS Campaign →'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#1C1613]/8 pt-4 font-mono text-xs text-[#8F847A]">
                <span>Caller ID recognition &lt;120ms</span>
                <span>Zero app download required for guests</span>
              </div>
            </div>
          </div>

          {/* Row 3: 7 / 5 */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Card 5: End-of-Day Z-Reports & Analytics (7 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#1C1613]/10 bg-white p-6 shadow-[0_1px_2px_rgba(28,22,19,0.04)] lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs text-[#8F847A]">
                      Analytics &amp; Z-Reports
                    </span>
                    <h3 className="mt-1 text-xl font-medium text-[#1C1613]">
                      End-of-Day Z-Reports &amp; Voice Share
                    </h3>
                  </div>
                  <div className="rounded-lg border border-[#1C1613]/10 bg-[#FAF7F2] px-3 py-2 text-right font-mono tabular-nums">
                    <div className="text-[11px] text-[#8F847A]">{activeDay.day} net sales</div>
                    <div className="text-sm font-medium text-[#1C1613]">
                      ₹{activeDay.sales.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-sm text-[#625850]">
                  Click any day to inspect voice-captured revenue, tax breakdown, and exportable
                  close-of-day Z-Reports.
                </p>

                {/* Minimalist Interactive Bar Chart */}
                <div className="mt-6 rounded-xl border border-[#1C1613]/10 bg-[#FAF7F2] p-4 sm:p-5">
                  <div className="relative flex h-40 items-end justify-between gap-1 border-b border-[#1C1613]/10 pb-2 sm:gap-4">
                    {/* Muted horizontal reference lines */}
                    <div
                      className="pointer-events-none absolute inset-x-0 top-6 border-t border-dashed border-[#1C1613]/8"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-[#1C1613]/8"
                      aria-hidden="true"
                    />

                    {Z_REPORT_WEEK.map((day, idx) => {
                      const heightPct = Math.round((day.sales / maxSales) * 100)
                      const isSelected = idx === selectedDayIdx
                      return (
                        <button
                          key={day.day}
                          type="button"
                          onClick={() => setSelectedDayIdx(idx)}
                          className="group relative z-10 flex h-full min-w-0 flex-1 cursor-pointer flex-col items-center justify-end gap-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24]"
                          aria-label={`${day.day}: ₹${day.sales.toLocaleString('en-IN')} sales, ${day.orders} orders`}
                        >
                          <span
                            className={`hidden font-mono text-[11px] tabular-nums transition-opacity duration-150 sm:block ${
                              isSelected
                                ? 'font-medium text-[#C84B24] opacity-100'
                                : 'text-[#8F847A] opacity-0 group-hover:opacity-100 sm:opacity-100'
                            }`}
                          >
                            ₹{day.sales.toLocaleString('en-IN')}
                          </span>
                          <div className="flex w-full flex-1 items-end">
                            <div
                              className={`w-full rounded-t-md transition-colors duration-150 ${
                                isSelected
                                  ? 'bg-[#C84B24]'
                                  : 'bg-[#1C1613]/20 group-hover:bg-[#1C1613]/45'
                              }`}
                              style={{ height: `${Math.max(heightPct, 14)}%` }}
                            />
                          </div>
                          <span
                            className={`font-mono text-xs ${
                              isSelected ? 'font-medium text-[#C84B24]' : 'text-[#625850]'
                            }`}
                          >
                            {day.day}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  {/* Selected Day Z-Report Summary Row */}
                  <div className="mt-4 grid grid-cols-3 gap-3 font-mono text-xs tabular-nums">
                    <div>
                      <div className="text-[11px] text-[#8F847A]">Orders captured</div>
                      <div className="mt-0.5 font-medium text-[#1C1613]">
                        {activeDay.orders} tickets
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#8F847A]">AI voice share</div>
                      <div className="mt-0.5 font-medium text-[#C84B24]">
                        {activeDay.voiceShare}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#8F847A]">Tax (GST)</div>
                      <div className="mt-0.5 font-medium text-[#1C1613]">{activeDay.gst}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#1C1613]/8 pt-4 font-mono text-xs text-[#8F847A]">
                <span>Z-Report #2026-12-02 Ready</span>
                <span>CSV / PDF accounting export</span>
              </div>
            </div>

            {/* Card 6: One-Sentence Human Handoff (5 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#1C1613]/10 bg-white p-6 shadow-[0_1px_2px_rgba(28,22,19,0.04)] lg:col-span-5">
              <div>
                <span className="font-mono text-xs text-[#8F847A]">Escalation protocol</span>
                <h3 className="mt-1 text-xl font-medium text-[#1C1613]">
                  One-Sentence Human Handoff
                </h3>
                <p className="mt-2 text-sm text-[#625850]">
                  Large catering quotes, allergy discussions, or VIP callers transfer directly to
                  your counter phone with context summarized first.
                </p>

                <div className="mt-5 rounded-xl border border-[#1C1613]/10 bg-[#FAF7F2] p-4">
                  <div className="flex items-center justify-between border-b border-[#1C1613]/8 pb-3">
                    <span className="font-mono text-xs font-medium text-[#1C1613]">
                      Incoming: 45-person catering inquiry
                    </span>
                    <span className="rounded-md border border-[#1C1613]/10 bg-white px-2 py-0.5 font-mono text-[11px] text-[#625850]">
                      VIP / Custom
                    </span>
                  </div>

                  <p className="mt-3 border-l-2 border-[#C84B24] pl-3 text-sm leading-relaxed text-[#1C1613]">
                    “I’m connecting you directly to our counter manager now so we can tailor your
                    45-person platter quote.”
                  </p>

                  <div className="mt-4 flex items-center justify-between rounded-lg border border-[#1C1613]/10 bg-white px-3 py-2 font-mono text-xs">
                    <span className="inline-flex items-center gap-2 text-[#1C1613]">
                      <PhoneForwarded className="h-4 w-4 text-[#625850]" strokeWidth={1.5} />
                      Counter Line · Ext. 101
                    </span>
                    <button
                      type="button"
                      onClick={() => setHandoffActive((v) => !v)}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#C84B24] transition-colors duration-150 hover:text-[#A93B19] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24] rounded"
                    >
                      {handoffActive ? (
                        <>
                          <Check className="h-4 w-4 text-[#2E6F4E]" strokeWidth={1.5} />
                          <span className="text-[#2E6F4E]">Transferred</span>
                        </>
                      ) : (
                        'Simulate Transfer'
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-[#1C1613]/8 pt-4 font-mono text-xs text-[#8F847A]">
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
