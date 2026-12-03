import { useEffect, useState } from 'react'
import { Check, PhoneCall, Printer, QrCode, UtensilsCrossed } from 'lucide-react'

function useIntervalTick(intervalMs: number): number {
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) return

    const id = window.setInterval(() => {
      setTick((t) => t + 1)
    }, intervalMs)

    return () => window.clearInterval(id)
  }, [intervalMs])

  return tick
}

/**
 * AnimatedServiceHub (4:5)
 * Warm obsidian acoustic dispatch hub showing concurrent Phone AI & QR signals
 * converging cleanly onto the unified kitchen pass.
 */
export function AnimatedServiceHub() {
  const tick = useIntervalTick(2200)
  const activeLane = tick % 3

  const lanes = [
    { label: 'Phone AI · +91 98•••819', badge: '#4092 · Wrap', delay: '0ms' },
    { label: 'Table 04 · Walk-in QR', badge: '#4091 · Chicken', delay: '450ms' },
    { label: 'Table 11 · Walk-in QR', badge: '#4093 · Grill', delay: '900ms' },
  ]

  return (
    <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden bg-obsidian p-6 font-mono text-obsidian-text select-none">
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 32%, rgba(217, 72, 30, 0.25), transparent 62%)',
        }}
        aria-hidden="true"
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-obsidian-border pb-3 text-[11px]">
        <span className="inline-flex items-center gap-2 text-obsidian-text">
          <span className="animate-pulse-live h-2 w-2 rounded-full bg-accent-glow" />
          PASSLINE DISPATCH HUB
        </span>
        <span className="rounded-full border border-olive-bright/30 bg-olive/25 px-2.5 py-0.5 text-[10px] font-medium text-olive-bright">
          LIVE SYNC
        </span>
      </div>

      {/* Central Radar Core */}
      <div className="relative z-10 my-auto flex flex-col items-center py-4">
        <div className="relative flex h-28 w-28 items-center justify-center">
          <span
            className="animate-radar-ripple absolute inset-2 rounded-full border border-accent-glow/55"
            aria-hidden="true"
          />
          <span
            className="animate-radar-ripple absolute inset-2 rounded-full border border-accent-glow/35"
            style={{ animationDelay: '1.2s' }}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-16 w-16 flex-col items-center justify-center rounded-2xl border border-accent-glow/65 bg-obsidian-elevated shadow-[0_0_28px_rgba(217,72,30,0.28)]">
            <PhoneCall className="h-6 w-6 text-accent-glow" strokeWidth={1.6} />
          </div>
        </div>

        {/* Incoming Signal Lanes */}
        <div className="mt-5 w-full space-y-2.5">
          {lanes.map((lane, idx) => {
            const focused = idx === activeLane
            return (
              <div
                key={lane.label}
                className={`relative overflow-hidden rounded-xl border px-3.5 py-2.5 text-[11px] transition-colors duration-500 ${
                  focused
                    ? 'border-accent-glow/55 bg-obsidian-elevated text-obsidian-text'
                    : 'border-obsidian-border bg-obsidian-elevated/55 text-obsidian-muted'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate">{lane.label}</span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] ${
                      focused
                        ? 'bg-accent font-medium text-paper-ticket'
                        : 'bg-obsidian text-obsidian-muted'
                    }`}
                  >
                    {lane.badge}
                  </span>
                </div>

                <div className="relative mt-2 h-[2px] w-full overflow-hidden rounded-full bg-obsidian-border">
                  <span
                    className="animate-signal-flow absolute top-0 left-0 h-full w-12 rounded-full bg-accent-glow"
                    style={{ animationDelay: lane.delay }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom Metric Strip */}
      <div className="relative z-10 grid grid-cols-3 gap-2 border-t border-obsidian-border pt-3 text-center">
        <div>
          <div className="text-sm font-semibold tabular-nums text-accent-glow">0.6s</div>
          <div className="text-[10px] text-obsidian-muted">pickup</div>
        </div>
        <div className="border-x border-obsidian-border">
          <div className="text-sm font-semibold tabular-nums text-obsidian-text">0</div>
          <div className="text-[10px] text-obsidian-muted">missed calls</div>
        </div>
        <div>
          <div className="text-sm font-semibold tabular-nums text-olive-bright">48ms</div>
          <div className="text-[10px] text-obsidian-muted">KDS sync</div>
        </div>
      </div>
    </div>
  )
}

/**
 * AnimatedQrStandeeCard (16:10)
 * Tabletop QR standee mockup with vermilion scan beam & live dish toast.
 */
export function AnimatedQrStandeeCard() {
  const tick = useIntervalTick(2400)
  const dishes = [
    { name: 'Charcoal Chicken Plate', price: '₹490', table: 'Table 04' },
    { name: 'Lamb Souvlaki Wrap', price: '₹320', table: 'Table 07' },
    { name: 'Garlic Butter Pita', price: '₹90', table: 'Table 04' },
  ]
  const current = dishes[tick % dishes.length]

  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-between gap-4 overflow-hidden bg-obsidian p-5 font-mono text-obsidian-text select-none">
      <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-xl border border-obsidian-border-strong bg-obsidian-elevated p-3">
        <QrCode className="h-20 w-20 text-obsidian-text" strokeWidth={1.35} />
        <div
          className="animate-scan-beam pointer-events-none absolute top-3 right-2 left-2 h-[2px] rounded-full bg-accent-glow shadow-[0_0_12px_#FF6B3D]"
          aria-hidden="true"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2.5">
        <div className="flex items-center justify-between text-[10px] text-obsidian-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="animate-pulse-live h-1.5 w-1.5 rounded-full bg-accent-glow" />
            {current.table} · QR SCAN
          </span>
          <span className="text-olive-bright">0.2s</span>
        </div>

        <div className="rounded-xl border border-obsidian-border bg-obsidian-elevated p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-sans text-xs font-medium text-obsidian-text">
              {current.name}
            </span>
            <span className="shrink-0 text-xs tabular-nums text-accent-glow">{current.price}</span>
          </div>
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-olive/25 px-2.5 py-0.5 text-[10px] text-olive-bright">
            <UtensilsCrossed className="h-3 w-3" strokeWidth={1.75} />
            Sent straight to kitchen
          </div>
        </div>

        <div className="relative h-1 w-full overflow-hidden rounded-full bg-obsidian-border">
          <span className="animate-signal-flow absolute top-0 left-0 h-full w-14 rounded-full bg-accent-glow" />
        </div>
      </div>
    </div>
  )
}

/**
 * AnimatedThermalPrinterCard (16:10)
 * Continuous 80mm thermal ticket extruding from an obsidian counter printer slot.
 */
export function AnimatedThermalPrinterCard() {
  const tick = useIntervalTick(3600)
  const orderNum = 4092 + (tick % 4)

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-start overflow-hidden bg-surface-muted p-5 font-mono select-none">
      <div className="relative z-20 flex w-full max-w-[274px] items-center justify-between rounded-xl border border-obsidian-border bg-obsidian px-3.5 py-2 text-[10px] text-obsidian-text shadow-md">
        <span className="inline-flex items-center gap-2">
          <Printer className="h-3.5 w-3.5 text-accent-glow" strokeWidth={1.6} />
          EPSON TM-T88VII · 80MM
        </span>
        <span className="inline-flex items-center gap-1.5 text-olive-bright">
          <span className="animate-pulse-live h-1.5 w-1.5 rounded-full bg-olive-bright" />
          PRINTING
        </span>
      </div>

      <div className="relative z-10 -mt-1 w-full max-w-[242px] overflow-hidden">
        <div className="animate-ticket-extrude overflow-hidden rounded-b-lg border border-t-0 border-border-strong bg-paper-ticket shadow-[0_8px_22px_rgba(22,20,18,0.1)]">
          <div className="px-3.5 py-3 text-[11px] text-ink">
            <div className="flex items-center justify-between border-b border-dashed border-border-strong pb-1.5 font-semibold tabular-nums">
              <span>ORDER #{orderNum}</span>
              <span className="rounded bg-accent-soft px-1.5 py-0.5 text-[9px] text-accent">
                HOT PASS
              </span>
            </div>
            <div className="mt-2 space-y-1 text-[10px] text-ink-secondary tabular-nums">
              <div className="flex justify-between">
                <span>2× Lamb Wrap (Garlic)</span>
                <span>₹640</span>
              </div>
              <div className="flex justify-between">
                <span>1× Large Chips</span>
                <span>₹180</span>
              </div>
              <div className="font-semibold text-accent">** NO ONION (x1) **</div>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-dashed border-border-strong pt-1.5 text-[10px] font-semibold text-ink tabular-nums">
              <span>AUTO-CUT</span>
              <span className="inline-flex items-center gap-1 text-olive">
                <Check className="h-3 w-3" strokeWidth={2.25} />
                1.2s
              </span>
            </div>
          </div>
          <div className="ticket-scallop-bottom w-full bg-surface-muted" />
        </div>
      </div>
    </div>
  )
}

/**
 * AnimatedKdsFlowCard (16:10)
 * 3-lane Kitchen Display monitor advancing tickets New -> Prep -> Ready.
 */
export function AnimatedKdsFlowCard() {
  const tick = useIntervalTick(1800)
  const stage = tick % 3

  const columns = [
    { label: 'NEW', count: stage === 0 ? 2 : 1 },
    { label: 'PREP', count: stage === 1 ? 2 : 1 },
    { label: 'READY', count: stage === 2 ? 2 : 1 },
  ]

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-obsidian p-4 font-mono text-obsidian-text select-none">
      <div className="flex items-center justify-between border-b border-obsidian-border pb-2.5 text-[10px]">
        <span className="text-obsidian-text">KDS · LIVE PASS</span>
        <span className="inline-flex items-center gap-1.5 text-olive-bright">
          <span className="animate-pulse-live h-1.5 w-1.5 rounded-full bg-olive-bright" />
          48ms WS
        </span>
      </div>

      <div className="grid flex-1 grid-cols-3 gap-2 pt-3">
        {columns.map((col, idx) => {
          const isTarget = idx === stage
          const isReady = idx === 2 && isTarget
          return (
            <div
              key={col.label}
              className={`flex flex-col justify-between rounded-xl border p-2.5 transition-colors duration-300 ${
                isReady
                  ? 'border-olive-bright/60 bg-olive/20'
                  : isTarget
                    ? 'border-obsidian-border-strong bg-obsidian-elevated'
                    : 'border-obsidian-border bg-obsidian-elevated/50'
              }`}
            >
              <div className="flex items-center justify-between text-[9px]">
                <span className={isReady ? 'font-semibold text-olive-bright' : 'text-obsidian-muted'}>
                  {col.label}
                </span>
                <span className="tabular-nums text-obsidian-text">{col.count}</span>
              </div>

              <div className="mt-2 space-y-1.5">
                <div
                  className={`rounded-md border px-2 py-1 text-[9px] transition-all duration-500 ${
                    isTarget
                      ? isReady
                        ? 'border-olive-bright/60 bg-olive font-semibold text-paper-ticket'
                        : 'border-amber-bright/45 bg-amber/20 text-amber-bright'
                      : 'border-obsidian-border bg-obsidian text-obsidian-muted'
                  }`}
                >
                  {isTarget ? '#4092 · Sam' : `#408${idx + 7}`}
                </div>
                <div className="h-3 rounded bg-obsidian/80" />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
