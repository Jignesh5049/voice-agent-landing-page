import { useState } from 'react'
import { Check, Minus, Plus, Printer, QrCode, Sparkles, UtensilsCrossed } from 'lucide-react'
import {
  INTERACTIVE_QR_DISHES,
  type PlanOptionId,
  type QrSimulatorDish,
} from '../data/passlineData'
import { AnimatedKitchenIcon } from '../components/AnimatedIcons'
import { AnimatedCounter, EditorialReveal, FadeSlide } from '../components/MotionPrimitives'

interface FloorExperiencePageProps {
  onOpenDemo: (planId?: PlanOptionId) => void
}

interface SimTicket {
  id: string
  table: string
  items: Array<{ name: string; qty: number; price: number }>
  note: string
  subtotal: number
  gst: number
  total: number
  status: 'New' | 'Preparing' | 'Ready'
  timestamp: string
}

const CATEGORIES: Array<'All' | QrSimulatorDish['category']> = [
  'All',
  'Wraps',
  'Mains',
  'Sides',
  'Desserts',
]

export function FloorExperiencePage({ onOpenDemo }: FloorExperiencePageProps) {
  const [category, setCategory] = useState<'All' | QrSimulatorDish['category']>('All')
  const [cart, setCart] = useState<Record<string, number>>({
    'qr-wrap': 1,
    'qr-halloumi': 1,
  })
  const [note, setNote] = useState<string>('No onion on wrap')
  const [tickets, setTickets] = useState<SimTicket[]>([
    {
      id: '#4092',
      table: 'Table 04 · Walk-in QR',
      items: [
        { name: 'Charcoal Chicken Plate', qty: 1, price: 490 },
        { name: 'Garlic Butter Pita (2 pcs)', qty: 1, price: 90 },
      ],
      note: 'Extra lemon',
      subtotal: 580,
      gst: 29,
      total: 609,
      status: 'Preparing',
      timestamp: '19:14',
    },
  ])
  const [nextOrderNum, setNextOrderNum] = useState<number>(4093)

  const filteredDishes =
    category === 'All'
      ? INTERACTIVE_QR_DISHES
      : INTERACTIVE_QR_DISHES.filter((d) => d.category === category)

  const updateCart = (dishId: string, delta: number) => {
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[dishId] ?? 0) + delta)
      if (nextQty === 0) {
        const copy = { ...prev }
        delete copy[dishId]
        return copy
      }
      return { ...prev, [dishId]: nextQty }
    })
  }

  const cartItems = INTERACTIVE_QR_DISHES.filter((d) => (cart[d.id] ?? 0) > 0).map((d) => ({
    ...d,
    qty: cart[d.id] ?? 0,
  }))

  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)
  const cartGst = Math.round(cartSubtotal * 0.05)
  const cartTotal = cartSubtotal + cartGst

  const handleSendToKitchen = () => {
    if (cartItems.length === 0) return

    const now = new Date()
    const hh = String(now.getHours()).padStart(2, '0')
    const mm = String(now.getMinutes()).padStart(2, '0')

    const newTicket: SimTicket = {
      id: `#${nextOrderNum}`,
      table: 'Table 04 · Walk-in QR',
      items: cartItems.map((i) => ({ name: i.name, qty: i.qty, price: i.price * i.qty })),
      note: note.trim(),
      subtotal: cartSubtotal,
      gst: cartGst,
      total: cartTotal,
      status: 'New',
      timestamp: `${hh}:${mm}`,
    }

    setTickets((prev) => [newTicket, ...prev.slice(0, 2)])
    setNextOrderNum((n) => n + 1)
    setCart({})
    setNote('')
  }

  const advanceTicketStatus = (ticketId: string) => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== ticketId) return t
        const nextStatus =
          t.status === 'New' ? 'Preparing' : t.status === 'Preparing' ? 'Ready' : 'New'
        return { ...t, status: nextStatus }
      }),
    )
  }

  const latestTicket = tickets[0]

  return (
    <div className="bg-canvas text-ink">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border bg-canvas py-14 sm:py-20">
        <div className="bg-arch-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
          <div className="max-w-3xl">
            <FadeSlide immediate>
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                <QrCode className="h-3.5 w-3.5" />
                Interactive Dine-In Simulator
              </p>
            </FadeSlide>
            <EditorialReveal
              as="h1"
              immediate
              delayMs={50}
              segments={[
                { text: 'One Live Menu. From' },
                { text: 'tabletop QR', italic: true, accent: true },
                { text: 'to 80mm thermal pass.' },
              ]}
              className="mt-5 font-serif text-4xl font-normal leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl"
            />
            <FadeSlide immediate delayMs={160}>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                Add dishes on the Table 04 guest phone below and fire the order. Watch it appear
                instantly on your Kitchen Display and spool onto the 80mm hot-pass docket.
              </p>
            </FadeSlide>
          </div>
        </div>
      </section>

      {/* Interactive Table-to-Kitchen Simulator */}
      <section className="bg-surface-muted py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left: Guest Phone Mockup (Table 04 QR) */}
            <FadeSlide immediate delayMs={80} className="lg:col-span-5">
              <div className="overflow-hidden rounded-[28px] border-[6px] border-obsidian bg-paper-ticket shadow-[0_24px_60px_rgba(22,20,18,0.16)]">
                {/* Phone Top Bar */}
                <div className="flex items-center justify-between border-b border-border bg-obsidian px-5 py-3.5 text-obsidian-text">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-accent-glow">
                      Table 04 · Walk-in QR Menu
                    </div>
                    <div className="font-serif text-lg font-normal">The Courtyard Kitchen</div>
                  </div>
                  <span className="rounded-full bg-olive/25 px-2.5 py-0.5 font-mono text-[10px] text-olive-bright">
                    Live Menu
                  </span>
                </div>

                {/* Category Filter Pills */}
                <div className="flex flex-wrap gap-1.5 border-b border-border bg-surface px-4 py-3">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                        category === cat
                          ? 'bg-ink font-medium text-paper-ticket'
                          : 'bg-paper-ticket text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Dish List */}
                <div className="max-h-[340px] divide-y divide-border overflow-y-auto px-4 py-2">
                  {filteredDishes.map((dish) => {
                    const qty = cart[dish.id] ?? 0
                    return (
                      <div key={dish.id} className="flex items-center justify-between gap-3 py-3.5">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-ink">{dish.name}</span>
                            <span className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] text-ink-secondary">
                              {dish.tag}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-ink-secondary line-clamp-1">
                            {dish.description}
                          </p>
                          <div className="mt-1 font-mono text-xs font-medium text-ink">
                            ₹{dish.price} ·{' '}
                            <span className="text-ink-muted">{dish.prepMins} min prep</span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          {qty > 0 ? (
                            <div className="inline-flex items-center gap-2 rounded-full border border-accent bg-accent-soft/50 px-2 py-1 font-mono text-xs font-semibold text-ink">
                              <button
                                type="button"
                                onClick={() => updateCart(dish.id, -1)}
                                aria-label={`Remove one ${dish.name}`}
                                className="cursor-pointer rounded-full p-0.5 hover:bg-accent hover:text-paper-ticket"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-4 text-center tabular-nums">{qty}</span>
                              <button
                                type="button"
                                onClick={() => updateCart(dish.id, 1)}
                                aria-label={`Add one ${dish.name}`}
                                className="cursor-pointer rounded-full p-0.5 hover:bg-accent hover:text-paper-ticket"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => updateCart(dish.id, 1)}
                              className="cursor-pointer rounded-full border border-border-strong bg-surface px-3 py-1 font-mono text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper-ticket"
                            >
                              + Add
                            </button>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Kitchen Note + Fire Order */}
                <div className="border-t border-border bg-surface p-4">
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Kitchen note (e.g., Less spicy, no onion)..."
                    className="w-full rounded-xl border border-border bg-paper-ticket px-3 py-2 font-mono text-xs text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />

                  <button
                    type="button"
                    disabled={cartItems.length === 0}
                    onClick={handleSendToKitchen}
                    className="mt-3 flex h-11 w-full cursor-pointer items-center justify-between rounded-full bg-accent px-5 text-sm font-semibold text-paper-ticket transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <span className="inline-flex items-center gap-2">
                      <UtensilsCrossed className="h-4 w-4" />
                      Send Order to Kitchen
                    </span>
                    <span className="font-mono text-xs tabular-nums">
                      {cartItems.length > 0 ? `₹${cartTotal} (incl. GST)` : 'Cart empty'}
                    </span>
                  </button>
                </div>
              </div>
            </FadeSlide>

            {/* Right: Live KDS + 80mm Hot-Pass Ticket */}
            <FadeSlide immediate delayMs={160} className="space-y-6 lg:col-span-7">
              {/* KDS Monitor */}
              <div className="overflow-hidden rounded-2xl border border-obsidian-border bg-obsidian text-obsidian-text shadow-[0_24px_60px_rgba(22,20,18,0.16)]">
                <div className="flex items-center justify-between border-b border-obsidian-border bg-obsidian-elevated px-5 py-3.5 font-mono text-xs">
                  <span className="inline-flex items-center gap-2">
                    <AnimatedKitchenIcon active className="h-4 w-4 text-accent-glow" />
                    LIVE KITCHEN DISPLAY · HOT PASS
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-olive-bright">
                    <span className="animate-pulse-live h-1.5 w-1.5 rounded-full bg-olive-bright" />
                    {tickets.length} ACTIVE TICKETS
                  </span>
                </div>

                <div className="space-y-3 p-5">
                  {tickets.map((ticket, idx) => (
                    <div
                      key={ticket.id}
                      className={`rounded-xl border p-4 font-mono text-xs transition-colors ${
                        idx === 0 && ticket.status === 'New'
                          ? 'border-accent-glow/65 bg-accent/10'
                          : ticket.status === 'Ready'
                            ? 'border-olive-bright/60 bg-olive/15'
                            : 'border-obsidian-border bg-obsidian-elevated'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-obsidian-text">{ticket.id}</span>
                          <span className="text-obsidian-muted">· {ticket.table}</span>
                          <span className="text-obsidian-muted">· {ticket.timestamp}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => advanceTicketStatus(ticket.id)}
                          className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                            ticket.status === 'Ready'
                              ? 'bg-olive text-paper-ticket'
                              : ticket.status === 'Preparing'
                                ? 'border border-amber-bright/45 bg-amber/20 text-amber-bright'
                                : 'bg-accent text-paper-ticket hover:bg-accent-hover'
                          }`}
                        >
                          {ticket.status} · Tap to advance →
                        </button>
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-sans text-sm text-obsidian-text">
                        {ticket.items.map((item) => (
                          <span key={item.name}>
                            {item.qty}× {item.name}
                          </span>
                        ))}
                      </div>

                      {ticket.note && (
                        <div className="mt-1.5 text-[11px] text-accent-glow">
                          ** NOTE: {ticket.note.toUpperCase()} **
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Latest 80mm Scalloped Thermal Ticket Preview */}
              {latestTicket && (
                <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-border bg-paper-ticket p-6 sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                      <Printer className="h-3.5 w-3.5" />
                      80mm Auto-Printed Docket
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-normal text-ink">
                      Zero cashier re-entry
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      The moment a guest taps Send Order—or finishes a phone call—Passline spools
                      an itemized thermal ticket with bold kitchen notes and 5% GST.
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenDemo('voice-qr-billing')}
                      className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-medium text-paper-ticket transition-colors hover:bg-accent"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-accent-glow" />
                      Get QR + Thermal Setup
                    </button>
                  </div>

                  <div className="sm:col-span-7">
                    <div className="overflow-hidden rounded-xl border border-border-strong bg-paper-ticket shadow-[0_12px_30px_rgba(22,20,18,0.08)]">
                      <div className="ticket-scallop-top w-full bg-surface-muted" />
                      <div className="px-5 py-4 font-mono text-xs text-ink">
                        <div className="flex items-center justify-between border-b border-dashed border-border-strong pb-2 font-semibold">
                          <span>{latestTicket.id} · WALK-IN QR</span>
                          <span className="rounded bg-accent-soft px-2 py-0.5 text-[10px] text-accent">
                            HOT PASS
                          </span>
                        </div>
                        <div className="space-y-1.5 border-b border-dashed border-border-strong py-2.5 tabular-nums">
                          {latestTicket.items.map((item) => (
                            <div key={item.name} className="flex justify-between">
                              <span>
                                {item.qty}× {item.name}
                              </span>
                              <span>₹{item.price}</span>
                            </div>
                          ))}
                          {latestTicket.note && (
                            <div className="pt-1 font-semibold text-accent">
                              ** {latestTicket.note.toUpperCase()} **
                            </div>
                          )}
                        </div>
                        <div className="mt-2.5 flex items-center justify-between text-xs font-semibold tabular-nums">
                          <span className="text-ink-secondary">
                            SUBTOTAL ₹{latestTicket.subtotal} · GST ₹{latestTicket.gst}
                          </span>
                          <span className="inline-flex items-center gap-1 text-olive">
                            <Check className="h-3.5 w-3.5" />
                            <AnimatedCounter value={latestTicket.total} prefix="₹" />
                          </span>
                        </div>
                      </div>
                      <div className="ticket-scallop-bottom w-full bg-surface-muted" />
                    </div>
                  </div>
                </div>
              )}
            </FadeSlide>
          </div>
        </div>
      </section>
    </div>
  )
}
