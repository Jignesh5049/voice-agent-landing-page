import { useEffect, useState, type FormEvent } from 'react'
import { Check, X } from 'lucide-react'
import {
  CUSTOM_MODULE_OPTIONS,
  PRICING_TIERS,
  type PlanOptionId,
} from '../data/passlineData'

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
    }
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161210]/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#1C1613]/15 bg-[#FAF7F2] p-6 shadow-[0_8px_24px_rgba(28,22,19,0.12)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#1C1613]/10 pb-4">
          <div>
            <p className="font-mono text-xs text-[#625850]">Passline · by The Velnix</p>
            <h3 id="demo-modal-title" className="mt-1 font-serif text-3xl font-normal text-[#1C1613]">
              Book a 15-minute live demo
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#1C1613]/15 bg-white text-[#625850] transition-colors duration-150 hover:border-[#1C1613]/40 hover:text-[#1C1613] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {submitted ? (
          <div className="py-6">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-[#E8F3EC] px-2.5 py-1 font-mono text-xs font-medium text-[#2E6F4E]">
              <Check className="h-4 w-4 text-[#2E6F4E]" strokeWidth={1.5} />
              Demo request logged
            </div>
            <h4 className="mt-4 font-serif text-2xl font-normal text-[#1C1613]">
              We will reach out with a live test line for {venue || 'your venue'}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#625850]">
              The Velnix team will contact you on{' '}
              <span className="font-mono font-medium text-[#1C1613]">+91 {phone}</span>
              {email ? (
                <>
                  {' '}
                  and <span className="font-mono font-medium text-[#1C1613]">{email}</span>
                </>
              ) : null}{' '}
              with a sandbox setup for{' '}
              <span className="font-medium text-[#1C1613]">{selectedTier.name}</span>.
            </p>

            {plan === 'custom' && (customModules.length > 0 || customNote.trim()) && (
              <div className="mt-4 rounded-xl border border-[#1C1613]/10 bg-white p-3.5 text-xs text-[#625850]">
                {customModules.length > 0 && (
                  <div>
                    <span className="font-mono font-medium text-[#1C1613]">Selected modules:</span>{' '}
                    {customModules.join(', ')}
                  </div>
                )}
                {customNote.trim() && (
                  <div className={customModules.length > 0 ? 'mt-1.5' : ''}>
                    <span className="font-mono font-medium text-[#1C1613]">Notes:</span>{' '}
                    {customNote.trim()}
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 h-11 w-full cursor-pointer rounded-lg bg-[#1C1613] px-5 text-sm font-medium text-[#FAF7F2] transition-colors duration-150 hover:bg-[#312823]"
            >
              Return to Passline
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-mono text-xs text-[#625850]">Your name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rohan Sharma"
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#1C1613]/15 bg-white px-3 text-sm text-[#1C1613] placeholder:text-[#8F847A] focus:border-[#C84B24] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-[#625850]">
                  Restaurant or group name
                </label>
                <input
                  type="text"
                  required
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="Spice Route Kitchen"
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#1C1613]/15 bg-white px-3 text-sm text-[#1C1613] placeholder:text-[#8F847A] focus:border-[#C84B24] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-mono text-xs text-[#625850]">
                  Phone number (India)
                </label>
                <div className="mt-1.5 flex h-10 overflow-hidden rounded-lg border border-[#1C1613]/15 bg-white focus-within:border-[#C84B24]">
                  <span className="inline-flex items-center border-r border-[#1C1613]/15 bg-[#F2ECE2] px-3 font-mono text-xs font-medium text-[#1C1613]">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98765 43210"
                    className="h-full w-full bg-white px-3 font-mono text-sm tabular-nums text-[#1C1613] placeholder:text-[#8F847A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-[#625850]">
                  Work email <span className="text-[#8F847A]">(optional)</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rohan@spiceroute.in"
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#1C1613]/15 bg-white px-3 text-sm text-[#1C1613] placeholder:text-[#8F847A] focus:border-[#C84B24] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-[#625850]">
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
                      className={`w-full cursor-pointer rounded-xl border p-3 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24] ${
                        selected
                          ? 'border-[#C84B24] bg-white ring-1 ring-[#C84B24]/25'
                          : 'border-[#1C1613]/15 bg-white/60 hover:border-[#1C1613]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-[#1C1613]">{tier.name}</span>
                        <span className="font-mono text-xs font-medium tabular-nums text-[#1C1613]">
                          {tier.price === 'Custom' ? 'Custom' : `${tier.price}/mo`}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#625850]">{tier.shortSummary}</p>
                    </button>
                  )
                })}
              </div>
            </div>

            {plan === 'custom' && (
              <div className="space-y-3 rounded-xl border border-[#1C1613]/10 bg-white p-3.5">
                <div>
                  <div className="font-mono text-[11px] font-medium text-[#625850]">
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
                          className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24] ${
                            active
                              ? 'border-[#C84B24] bg-[#C84B24] text-[#FAF7F2]'
                              : 'border-[#1C1613]/15 bg-[#FAF7F2] text-[#625850] hover:border-[#1C1613]/35 hover:text-[#1C1613]'
                          }`}
                        >
                          {active && <Check className="h-3 w-3" strokeWidth={2} />}
                          {mod}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-medium text-[#625850]">
                    Tell us what you need
                  </label>
                  <textarea
                    rows={2}
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="e.g., Hindi + English voice agent, 15 QR tables, custom POS billing sync..."
                    className="mt-1.5 w-full rounded-lg border border-[#1C1613]/15 bg-[#FAF7F2] px-3 py-2 text-xs text-[#1C1613] placeholder:text-[#8F847A] focus:border-[#C84B24] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="mt-2 h-11 w-full cursor-pointer rounded-lg bg-[#C84B24] px-6 text-sm font-medium text-[#FAF7F2] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#A93B19] active:scale-[0.98]"
            >
              Request Live Pitch Demo
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
