import { PhoneCall } from 'lucide-react'
import { type PlanOptionId } from '../data/passlineData'

interface FooterCtaSectionProps {
  onOpenDemo: (planId?: PlanOptionId) => void
  onTestVoiceCashier: () => void
}

export function FooterCtaSection({ onOpenDemo, onTestVoiceCashier }: FooterCtaSectionProps) {
  return (
    <footer id="contact" className="scroll-mt-16 bg-[#161210] pt-24 pb-12 text-[#F5EFE6]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[#A99E93]">Ready for tonight’s service</p>
          <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.06] tracking-[-0.025em] text-[#F5EFE6] sm:text-6xl">
            Stop letting your busiest hour cost you your best customers
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A99E93]">
            Launch Passline on your existing restaurant phone number in days—connected directly to
            your Live Menu, thermal printer, walk-in QR ordering, and customer SMS tracker.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenDemo()}
              className="inline-flex h-12 cursor-pointer items-center rounded-lg bg-[#F5EFE6] px-6 text-sm font-medium text-[#161210] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A2B]"
            >
              Schedule a Live Pitch Demo
            </button>
            <button
              type="button"
              onClick={onTestVoiceCashier}
              className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-lg border border-[#F5EFE6]/20 bg-transparent px-6 text-sm font-medium text-[#F5EFE6] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#F5EFE6]/45 hover:bg-[#F5EFE6]/5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A2B]"
            >
              <PhoneCall className="h-4 w-4 text-[#A99E93]" strokeWidth={1.5} />
              Test the AI Voice Cashier
            </button>
          </div>
        </div>

        {/* Editorial Footer */}
        <div className="mt-20 border-t border-[#F5EFE6]/10 pt-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="flex items-baseline gap-2 font-serif text-2xl font-normal text-[#F5EFE6]">
                <span>Passline</span>
                <span className="inline-block h-2 w-2 rounded-full bg-[#C84B24]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-sm text-[#A99E93]">Passline — Crafted by The Velnix</p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-[#A99E93]">
              <a
                href="#how-it-works"
                className="transition-colors duration-150 hover:text-[#F5EFE6]"
              >
                How It Works
              </a>
              <a href="#platform" className="transition-colors duration-150 hover:text-[#F5EFE6]">
                Platform
              </a>
              <a href="#live-demo" className="transition-colors duration-150 hover:text-[#F5EFE6]">
                Live Demo
              </a>
              <a href="#pricing" className="transition-colors duration-150 hover:text-[#F5EFE6]">
                Pricing
              </a>
              <a
                href="mailto:hello@thevelnix.com"
                className="font-mono text-xs text-[#F5EFE6] underline decoration-[#F5EFE6]/25 underline-offset-4 transition-colors duration-150 hover:decoration-[#F5EFE6]"
              >
                hello@thevelnix.com
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#F5EFE6]/8 pt-6 font-mono text-xs text-[#8F847A] sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} The Velnix. All rights reserved.</span>
            <span>AI Voice Ordering · Live Kitchen Display · Thermal Printing · SMS Tracking</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
