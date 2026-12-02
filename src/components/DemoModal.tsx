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
        className="w-full max-w-lg rounded-2xl border border-[#1C1613]/15 bg-[#FAF7F2] p-6 shadow-[0_8px_24px_rgba(28,22,19,0.12)] sm:p-8"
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
              The Velnix team will send a calendar link and configure a sandbox menu for{' '}
              <span className="font-mono font-medium text-[#1C1613]">{contact}</span> ({tier}).
            </p>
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
            <div>
              <label className="block font-mono text-xs text-[#625850]">Your name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Papadopoulos"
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
                placeholder="Athena Charcoal Grill"
                className="mt-1.5 h-10 w-full rounded-lg border border-[#1C1613]/15 bg-white px-3 text-sm text-[#1C1613] placeholder:text-[#8F847A] focus:border-[#C84B24] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-mono text-xs text-[#625850]">
                  Work email or phone
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="alex@athenagrill.com"
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#1C1613]/15 bg-white px-3 text-sm text-[#1C1613] placeholder:text-[#8F847A] focus:border-[#C84B24] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-[#625850]">Plan focus</label>
                <select
                  value={tier}
                  onChange={(e) => setTier(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#1C1613]/15 bg-white px-3 text-sm text-[#1C1613] focus:border-[#C84B24] focus:outline-none"
                >
                  <option value="Single Venue">Single Venue ($249/mo)</option>
                  <option value="Multi-Location">Multi-Location ($599/mo)</option>
                  <option value="Enterprise & Custom">Enterprise &amp; Custom</option>
                </select>
              </div>
            </div>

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
