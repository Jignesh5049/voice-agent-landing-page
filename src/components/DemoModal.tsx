import { useEffect, useState, type FormEvent } from 'react'
import { Check, X } from 'lucide-react'

interface DemoModalProps {
  open: boolean
  initialTier?: string
  onClose: () => void
}

export function DemoModal({ open, initialTier, onClose }: DemoModalProps) {
  const [name, setName] = useState('')
  const [venue, setVenue] = useState('')
  const [contact, setContact] = useState('')
  const [tier, setTier] = useState(initialTier || 'Single Venue')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (initialTier) setTier(initialTier)
  }, [initialTier])

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const resetAndClose = () => {
    setSubmitted(false)
    setName('')
    setVenue('')
    setContact('')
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
        className="w-full max-w-lg rounded-2xl border border-[#E6DFD5] bg-[#FAF7F2] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E6DFD5] pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#C84B24]">
              PASSLINE · BY THE VELNIX
            </p>
            <h3 id="demo-modal-title" className="mt-1 font-serif text-3xl text-[#1C1613]">
              Book a 15-minute live demo
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E6DFD5] bg-white text-[#1C1613] hover:border-[#1C1613]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3EC] px-3 py-1 font-mono text-xs font-semibold text-[#2E6F4E]">
              <Check className="h-3.5 w-3.5" />
              DEMO REQUEST LOGGED
            </div>
            <h4 className="mt-4 font-serif text-2xl text-[#1C1613]">
              We’ll reach out with a live test line for {venue || 'your venue'}.
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#625850]">
              The Velnix team will send a calendar link and configure a sandbox menu for{' '}
              <span className="font-mono font-medium text-[#1C1613]">{contact}</span> ({tier}).
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 w-full cursor-pointer rounded-full bg-[#1C1613] px-5 py-3 text-sm font-semibold text-[#FAF7F2]"
            >
              Return to Passline
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#625850]">
                Your Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Papadopoulos"
                className="mt-1.5 w-full rounded-lg border border-[#E6DFD5] bg-white px-3.5 py-2.5 text-sm text-[#1C1613] placeholder:text-[#8F847A] focus:border-[#C84B24] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#625850]">
                Restaurant or Group Name
              </label>
              <input
                type="text"
                required
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="Athena Charcoal Grill"
                className="mt-1.5 w-full rounded-lg border border-[#E6DFD5] bg-white px-3.5 py-2.5 text-sm text-[#1C1613] placeholder:text-[#8F847A] focus:border-[#C84B24] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#625850]">
                  Work Email or Phone
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="alex@athenagrill.com"
                  className="mt-1.5 w-full rounded-lg border border-[#E6DFD5] bg-white px-3.5 py-2.5 text-sm text-[#1C1613] placeholder:text-[#8F847A] focus:border-[#C84B24] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#625850]">
                  Plan Focus
                </label>
                <select
                  value={tier}
                  onChange={(e) => setTier(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#E6DFD5] bg-white px-3.5 py-2.5 text-sm text-[#1C1613] focus:border-[#C84B24] focus:outline-none"
                >
                  <option value="Single Venue">Single Venue ($249/mo)</option>
                  <option value="Multi-Location">Multi-Location ($599/mo)</option>
                  <option value="Enterprise & Custom">Enterprise &amp; Custom</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 w-full cursor-pointer rounded-full bg-[#C84B24] px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#A93B19]"
            >
              Request Live Pitch Demo
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
