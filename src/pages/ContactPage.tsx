import { useState, type FormEvent } from 'react'
import { Check, Mail, MapPin, PhoneCall, SlidersHorizontal } from 'lucide-react'
import {
  CUSTOM_MODULE_OPTIONS,
  ONBOARDING_TIMELINE,
  PRICING_TIERS,
  type PlanOptionId,
} from '../data/passlineData'
import { AnimatedPhoneIcon, AnimatedQrIcon } from '../components/AnimatedIcons'
import { EditorialReveal, FadeSlide } from '../components/MotionPrimitives'

export function ContactPage() {
  const [name, setName] = useState('')
  const [venue, setVenue] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [plan, setPlan] = useState<PlanOptionId>('voice-qr-billing')
  const [customModules, setCustomModules] = useState<string[]>([
    'Voice Takeaway Orders',
    'Walk-in QR Online Menu',
  ])
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const selectedTier = PRICING_TIERS.find((t) => t.id === plan) ?? PRICING_TIERS[1]

  const toggleModule = (mod: string) => {
    setCustomModules((prev) =>
      prev.includes(mod) ? prev.filter((m) => m !== mod) : [...prev, mod],
    )
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="relative bg-canvas py-14 text-ink sm:py-20">
      <div className="bg-arch-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Studio Info & 48h Timeline */}
          <div className="lg:col-span-5">
            <FadeSlide immediate>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                Launch With The Velnix
              </p>
            </FadeSlide>

            <EditorialReveal
              as="h1"
              immediate
              delayMs={50}
              segments={[
                { text: 'Hear Passline answer' },
                { text: 'your own menu.', italic: true, accent: true },
              ]}
              className="mt-4 font-serif text-4xl font-normal leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl"
            />

            <FadeSlide immediate delayMs={150}>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                Share your restaurant details and we’ll spin up a private +91 sandbox voice line
                trained on your dishes, modifiers, and trading hours.
              </p>
            </FadeSlide>

            {/* 48-Hour Launch Timeline */}
            <FadeSlide immediate delayMs={210}>
              <div className="mt-8 space-y-4 rounded-2xl border border-border bg-paper-ticket p-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  48-Hour Onboarding Path
                </div>
                {ONBOARDING_TIMELINE.map((step) => (
                  <div
                    key={step.window}
                    className="border-l-2 border-accent pl-4"
                  >
                    <div className="font-mono text-[11px] font-semibold text-accent">
                      {step.window}
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-ink">{step.title}</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </FadeSlide>

            {/* Direct Studio Desk */}
            <FadeSlide immediate delayMs={260}>
              <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-obsidian-border bg-obsidian p-6 text-obsidian-text">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-glow">
                  Direct Studio Desk
                </div>
                <a
                  href="mailto:hello@thevelnix.com"
                  className="inline-flex items-center gap-2.5 font-mono text-sm text-obsidian-text hover:text-accent-glow"
                >
                  <Mail className="h-4 w-4 text-accent-glow" />
                  hello@thevelnix.com
                </a>
                <div className="inline-flex items-center gap-2.5 font-mono text-xs text-obsidian-muted">
                  <MapPin className="h-4 w-4 text-accent-glow" />
                  Bengaluru · Serving outlets Pan-India
                </div>
              </div>
            </FadeSlide>
          </div>

          {/* Right Embedded Form / Confirmation */}
          <FadeSlide immediate delayMs={140} className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-border bg-paper-ticket shadow-[0_20px_54px_rgba(22,20,18,0.08)]">
              <div className="border-b border-border bg-surface px-6 py-5 sm:px-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  Request Sandbox &amp; Live Demo
                </div>
                <h2 className="mt-1 font-serif text-2xl font-normal text-ink sm:text-3xl">
                  Configure your test line
                </h2>
              </div>

              <div className="p-6 sm:p-8">
                {submitted ? (
                  <div className="py-3">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-olive-soft px-3 py-1 font-mono text-xs font-medium text-olive">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                      Request dispatched to The Velnix
                    </div>
                    <h3 className="mt-4 font-serif text-3xl font-normal text-ink">
                      Sandbox line queued for {venue || 'your outlet'}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      We will reach out to <span className="font-medium text-ink">{name}</span> at{' '}
                      <span className="font-mono font-medium text-ink">+91 {phone}</span>
                      {email ? ` (${email})` : ''} with your live test number for{' '}
                      <span className="font-medium text-ink">{selectedTier.name}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-ink px-6 text-sm font-medium text-paper-ticket transition-colors hover:bg-accent"
                    >
                      Submit another outlet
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
                          className="mt-1.5 h-10 w-full rounded-xl border border-border bg-surface px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                          Restaurant / Group
                        </label>
                        <input
                          type="text"
                          required
                          value={venue}
                          onChange={(e) => setVenue(e.target.value)}
                          placeholder="Spice Route Kitchen"
                          className="mt-1.5 h-10 w-full rounded-xl border border-border bg-surface px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                          Phone number (India)
                        </label>
                        <div className="mt-1.5 flex h-10 overflow-hidden rounded-xl border border-border bg-surface focus-within:border-accent">
                          <span className="inline-flex items-center gap-1.5 border-r border-border bg-surface-muted px-3 font-mono text-xs font-medium text-ink">
                            <PhoneCall className="h-3.5 w-3.5 text-accent" />
                            +91
                          </span>
                          <input
                            type="tel"
                            inputMode="numeric"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="98765 43210"
                            className="h-full w-full bg-surface px-3 font-mono text-sm tabular-nums text-ink placeholder:text-ink-muted focus:outline-none"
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
                          className="mt-1.5 h-10 w-full rounded-xl border border-border bg-surface px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                        Select setup
                      </label>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {PRICING_TIERS.map((tier) => {
                          const selected = plan === tier.id
                          return (
                            <button
                              key={tier.id}
                              type="button"
                              onClick={() => setPlan(tier.id)}
                              className={`cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                                selected
                                  ? 'border-accent bg-accent-soft/65 ring-1 ring-accent'
                                  : 'border-border bg-surface hover:border-ink-secondary'
                              }`}
                            >
                              <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                                {tier.id === 'voice-only' && (
                                  <AnimatedPhoneIcon active={selected} className="h-3.5 w-3.5 text-accent" />
                                )}
                                {tier.id === 'voice-qr-billing' && (
                                  <AnimatedQrIcon active={selected} className="h-3.5 w-3.5 text-accent" />
                                )}
                                {tier.id === 'custom' && (
                                  <SlidersHorizontal className="h-3.5 w-3.5 text-accent" />
                                )}
                                <span className="truncate">{tier.name}</span>
                              </div>
                              <div className="mt-1 font-mono text-[11px] text-ink-secondary">
                                {tier.price}
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {plan === 'custom' && (
                      <div className="rounded-xl border border-border bg-surface p-4">
                        <div className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                          Modules
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {CUSTOM_MODULE_OPTIONS.map((mod) => {
                            const active = customModules.includes(mod)
                            return (
                              <button
                                key={mod}
                                type="button"
                                onClick={() => toggleModule(mod)}
                                className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                  active
                                    ? 'border-accent bg-accent text-paper-ticket'
                                    : 'border-border bg-paper-ticket text-ink-secondary'
                                }`}
                              >
                                {active && <Check className="h-3 w-3" />}
                                {mod}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                        Outlet details / POS / Language notes
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g., 2 outlets in Bengaluru, Hinglish + English, Epson TM-T88VII thermal printer..."
                        className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="h-12 w-full cursor-pointer rounded-full bg-accent px-6 text-sm font-semibold text-paper-ticket transition-colors hover:bg-accent-hover"
                    >
                      Book Live Pitch &amp; Test Line
                    </button>
                  </form>
                )}
              </div>
            </div>
          </FadeSlide>
        </div>
      </div>
    </div>
  )
}
