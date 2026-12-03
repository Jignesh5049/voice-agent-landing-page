import { useEffect, useState, type FormEvent } from 'react'
import { Check, PhoneCall, SlidersHorizontal, X } from 'lucide-react'
import {
  CUSTOM_MODULE_OPTIONS,
  PRICING_TIERS,
  type PlanOptionId,
} from '../data/passlineData'
import { setScrollLocked } from '../hooks/useSmoothScroll'
import { AnimatedPhoneIcon, AnimatedQrIcon } from './AnimatedIcons'

interface DemoModalProps {
  open: boolean
  initialPlan?: PlanOptionId
  initialCustomModules?: string[]
  onClose: () => void
}

export function DemoModal({
  open,
  initialPlan = 'voice-qr-billing',
  initialCustomModules = [],
  onClose,
}: DemoModalProps) {
  const [name, setName] = useState('')
  const [venue, setVenue] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [plan, setPlan] = useState<PlanOptionId>(initialPlan)
  const [customModules, setCustomModules] = useState<string[]>(initialCustomModules)
  const [customNote, setCustomNote] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (open) {
      setPlan(initialPlan)
      if (initialCustomModules.length > 0) {
        setCustomModules(initialCustomModules)
      }
      setScrollLocked(true)
    } else {
      setScrollLocked(false)
    }
    return () => setScrollLocked(false)
  }, [open, initialPlan, initialCustomModules])

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  const selectedTier = PRICING_TIERS.find((t) => t.id === plan) ?? PRICING_TIERS[1]

  const toggleCustomModule = (mod: string) => {
    setCustomModules((prev) =>
      prev.includes(mod) ? prev.filter((item) => item !== mod) : [...prev, mod],
    )
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const resetAndClose = () => {
    setSubmitted(false)
    setName('')
    setVenue('')
    setPhone('')
    setEmail('')
    setCustomNote('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={resetAndClose}
    >
      <div
        data-lenis-prevent
        className="animate-modal-enter max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-canvas shadow-[0_24px_64px_rgba(18,17,16,0.32)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border bg-surface px-6 py-5 sm:px-7">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Passline · by The Velnix
            </p>
            <h3 id="demo-modal-title" className="mt-1 font-serif text-3xl font-normal text-ink">
              Book a 15-minute live demo
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-paper-ticket text-ink-secondary transition-colors duration-200 hover:border-ink hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          {submitted ? (
            <div className="py-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-olive-soft px-3 py-1 font-mono text-xs font-medium text-olive">
                <Check className="h-3.5 w-3.5 text-olive" strokeWidth={2} />
                Demo request logged
              </div>

              <h4 className="mt-4 font-serif text-2xl font-normal text-ink">
                We will reach out with a live test line for {venue || 'your venue'}
              </h4>

              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                The Velnix team will contact <span className="font-medium text-ink">{name}</span> on{' '}
                <span className="font-mono font-medium text-ink">+91 {phone}</span>
                {email ? (
                  <>
                    {' '}
                    and <span className="font-mono font-medium text-ink">{email}</span>
                  </>
                ) : null}{' '}
                with a sandbox phone line configured for{' '}
                <span className="font-medium text-ink">{selectedTier.name}</span>.
              </p>

              <div className="mt-5 overflow-hidden rounded-xl border border-border bg-paper-ticket">
                <div className="border-b border-dashed border-border px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Sandbox Dispatch Summary
                </div>
                <div className="space-y-1.5 px-4 py-3 font-mono text-xs text-ink">
                  <div className="flex justify-between">
                    <span className="text-ink-muted">Outlet</span>
                    <span className="font-medium">{venue}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">Setup</span>
                    <span className="font-medium">{selectedTier.name}</span>
                  </div>
                  {plan === 'custom' && customModules.length > 0 && (
                    <div className="pt-1 text-[11px] text-ink-secondary">
                      Modules: {customModules.join(', ')}
                    </div>
                  )}
                  {customNote.trim() && (
                    <div className="pt-1 text-[11px] text-ink-secondary">
                      Note: {customNote.trim()}
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 h-11 w-full cursor-pointer rounded-full bg-ink px-5 text-sm font-medium text-paper-ticket transition-colors duration-200 hover:bg-accent"
              >
                Return to Passline
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                    Your name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rohan Sharma"
                    className="mt-1.5 h-10 w-full rounded-xl border border-border bg-paper-ticket px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                    Restaurant or group
                  </label>
                  <input
                    type="text"
                    required
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="Spice Route Kitchen"
                    className="mt-1.5 h-10 w-full rounded-xl border border-border bg-paper-ticket px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                    Phone number (India)
                  </label>
                  <div className="mt-1.5 flex h-10 overflow-hidden rounded-xl border border-border bg-paper-ticket focus-within:border-accent">
                    <span className="inline-flex items-center gap-1.5 border-r border-border bg-surface-muted px-3 font-mono text-xs font-medium text-ink">
                      <PhoneCall className="h-3.5 w-3.5 text-accent" strokeWidth={1.6} />
                      +91
                    </span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98765 43210"
                      className="h-full w-full bg-paper-ticket px-3 font-mono text-sm tabular-nums text-ink placeholder:text-ink-muted focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                    Work email <span className="text-ink-muted normal-case">(optional)</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rohan@spiceroute.in"
                    className="mt-1.5 h-10 w-full rounded-xl border border-border bg-paper-ticket px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                  What do you want to set up?
                </label>
                <div className="mt-2 space-y-2" role="radiogroup" aria-label="Setup selection">
                  {PRICING_TIERS.map((tier) => {
                    const selected = plan === tier.id
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setPlan(tier.id)}
                        className={`group w-full cursor-pointer rounded-xl border p-3.5 text-left transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          selected
                            ? 'border-accent bg-accent-soft/65 ring-1 ring-accent'
                            : 'border-border bg-paper-ticket hover:border-ink-secondary'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                            {tier.id === 'voice-only' && (
                              <AnimatedPhoneIcon active={selected} className="h-4 w-4 text-accent" />
                            )}
                            {tier.id === 'voice-qr-billing' && (
                              <AnimatedQrIcon active={selected} className="h-4 w-4 text-accent" />
                            )}
                            {tier.id === 'custom' && (
                              <SlidersHorizontal className="h-4 w-4 text-accent" strokeWidth={1.6} />
                            )}
                            {tier.name}
                          </span>
                          <span className="font-mono text-xs font-medium tabular-nums text-ink">
                            {tier.price === 'Custom' ? 'Custom' : `${tier.price}/mo`}
                          </span>
                        </div>
                        <p className="mt-0.5 pl-6 text-xs text-ink-secondary">{tier.shortSummary}</p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {plan === 'custom' && (
                <div className="space-y-3 rounded-xl border border-border bg-surface p-4">
                  <div>
                    <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-secondary">
                      Select the modules you need
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {CUSTOM_MODULE_OPTIONS.map((mod) => {
                        const active = customModules.includes(mod)
                        return (
                          <button
                            key={mod}
                            type="button"
                            onClick={() => toggleCustomModule(mod)}
                            aria-pressed={active}
                            className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1 font-mono text-[11px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                              active
                                ? 'border-accent bg-accent font-medium text-paper-ticket'
                                : 'border-border bg-paper-ticket text-ink-secondary hover:border-ink'
                            }`}
                          >
                            {active && <Check className="h-3 w-3" strokeWidth={2.25} />}
                            {mod}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] font-medium uppercase tracking-wider text-ink-secondary">
                      Tell us what you need
                    </label>
                    <textarea
                      rows={2}
                      value={customNote}
                      onChange={(e) => setCustomNote(e.target.value)}
                      placeholder="e.g., Hindi + English voice agent, 15 QR tables, custom POS billing sync..."
                      className="mt-1.5 w-full rounded-xl border border-border bg-paper-ticket px-3 py-2 text-xs text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="mt-2 h-11 w-full cursor-pointer rounded-full bg-accent px-6 text-sm font-semibold text-paper-ticket transition-[background-color,transform] duration-200 hover:bg-accent-hover active:scale-[0.98]"
              >
                Request Live Pitch Demo
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
