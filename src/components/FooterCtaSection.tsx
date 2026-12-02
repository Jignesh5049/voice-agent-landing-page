import { PhoneCall } from 'lucide-react'

interface FooterCtaSectionProps {
  onOpenDemo: (tier?: string) => void
  onTestVoiceCashier: () => void
}

export function FooterCtaSection({ onOpenDemo, onTestVoiceCashier }: FooterCtaSectionProps) {
  return (
    <footer id="contact" className="scroll-mt-16 bg-[#161210] pt-28 pb-14 text-[#F5EFE6]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E05A2B]">
            READY FOR TONIGHT’S SERVICE
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-[1.06] tracking-[-0.025em] text-[#F5EFE6] sm:text-6xl">
            Stop letting your busiest hour cost you your{' '}
            <em className="italic text-[#E05A2B]">best customers</em>.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A99E93]">
            Launch Passline on your existing restaurant phone number in days—connected directly to
            your live menu, thermal printer, and customer SMS tracker.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenDemo()}
              className="cursor-pointer rounded-full bg-[#E05A2B] px-7 py-3.5 text-sm font-semibold text-[#161210] transition-colors hover:bg-[#C84B24] hover:text-[#FAF7F2]"
            >
              Schedule a Live Pitch Demo
            </button>
            <button
              type="button"
              onClick={onTestVoiceCashier}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F5EFE6]/35 px-7 py-3.5 text-sm font-semibold text-[#F5EFE6] transition-colors hover:border-[#F5EFE6] hover:bg-[#F5EFE6]/10"
            >
              <PhoneCall className="h-4 w-4" />
              Test the AI Voice Cashier
            </button>
          </div>
        </div>

        {/* Editorial Footer */}
        <div className="mt-20 border-t border-[#2B2420] pt-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2 font-serif text-2xl text-[#F5EFE6]">
                Passline
                <span className="inline-block h-2 w-2 rounded-full bg-[#E05A2B]" aria-hidden="true" />
              </div>
              <p className="mt-1.5 text-sm font-medium text-[#F5EFE6]">
                Passline — Crafted by The Velnix.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-[#A99E93]">
              <a href="#how-it-works" className="transition-colors hover:text-[#F5EFE6]">
                How It Works
              </a>
              <a href="#platform" className="transition-colors hover:text-[#F5EFE6]">
                Platform
              </a>
              <a href="#live-demo" className="transition-colors hover:text-[#F5EFE6]">
                Live Demo
              </a>
              <a href="#pricing" className="transition-colors hover:text-[#F5EFE6]">
                Pricing
              </a>
              <a
                href="mailto:hello@thevelnix.com"
                className="font-mono text-xs text-[#F5EFE6] underline decoration-[#2B2420] underline-offset-4 hover:decoration-[#E05A2B]"
              >
                hello@thevelnix.com
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#2B2420]/70 pt-6 font-mono text-[11px] text-[#8F847A] sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} The Velnix. All rights reserved.</span>
            <span>AI Voice Ordering · Live Kitchen Display · Thermal Printing · SMS Tracking</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
