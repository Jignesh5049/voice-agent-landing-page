import { type PlanOptionId } from '../data/passlineData'
import { type RoutePath } from '../hooks/useRouter'
import { AnimatedArrowIcon, AnimatedCalendarIcon, PasslineLogoMark } from './AnimatedIcons'
import { EditorialReveal, FadeSlide } from './MotionPrimitives'

interface FooterCtaSectionProps {
  onNavigate: (to: RoutePath) => void
  onOpenDemo: (planId?: PlanOptionId) => void
  compact?: boolean
}

export function FooterCtaSection({
  onNavigate,
  onOpenDemo,
  compact = false,
}: FooterCtaSectionProps) {
  const handleRoute = (e: React.MouseEvent<HTMLAnchorElement>, to: RoutePath) => {
    e.preventDefault()
    onNavigate(to)
  }

  return (
    <footer className="relative overflow-hidden bg-obsidian text-obsidian-text">
      <div className="bg-arch-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />

      {!compact && (
        <>
          <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28">
            <div className="max-w-3xl">
              <FadeSlide>
                <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent-glow">
                  <span className="animate-pulse-live h-1.5 w-1.5 rounded-full bg-accent-glow" />
                  Tonight’s dinner rush
                </p>
              </FadeSlide>

              <EditorialReveal
                as="h2"
                delayMs={60}
                segments={[
                  { text: 'Stop letting your busiest hour' },
                  { text: 'cost you', italic: true },
                  { text: 'your best regulars.' },
                ]}
                className="mt-4 font-serif text-4xl font-normal leading-[1.04] tracking-[-0.025em] text-obsidian-text sm:text-6xl"
              />

              <FadeSlide delayMs={180}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-obsidian-muted sm:text-lg">
                  Launch Passline on your existing restaurant phone number in 48 hours—connected
                  directly to your Live Menu, 80mm thermal pass, walk-in QR tables, and GST billing.
                </p>
              </FadeSlide>

              <FadeSlide delayMs={250}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenDemo()}
                    className="group inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-accent px-7 text-sm font-semibold text-paper-ticket transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent-hover active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-glow"
                  >
                    <AnimatedCalendarIcon className="h-4 w-4 text-paper-ticket" />
                    <span>Schedule a Live Pitch Demo</span>
                  </button>

                  <a
                    href="/pricing"
                    onClick={(e) => handleRoute(e, '/pricing')}
                    className="group inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-obsidian-border-strong bg-obsidian-elevated px-6 text-sm font-medium text-obsidian-text transition-[background-color,border-color,transform] duration-200 hover:border-obsidian-text/40 hover:bg-obsidian-panel active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-glow"
                  >
                    <span>Calculate Your ROI</span>
                    <AnimatedArrowIcon className="h-4 w-4 text-accent-glow" />
                  </a>
                </div>
              </FadeSlide>
            </div>
          </div>

          <hr className="relative z-10 w-full border-0 border-t border-obsidian-border" />
        </>
      )}

      {/* Multi-Column Architectural Footer */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <a
              href="/"
              onClick={(e) => handleRoute(e, '/')}
              className="group inline-flex items-center gap-3"
            >
              <PasslineLogoMark className="h-7 w-7" />
              <span className="font-serif text-2xl font-medium tracking-[-0.02em] text-obsidian-text">
                Passline
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-obsidian-muted">
              Acoustic voice ordering, tabletop QR menus, and zero-reentry kitchen automation—built
              for bustling hospitality floors across India by The Velnix.
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-obsidian-muted">
              Navigate
            </div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Overview', to: '/' as RoutePath },
                { label: 'Platform', to: '/platform' as RoutePath },
                { label: 'Floor View', to: '/floor-experience' as RoutePath },
                { label: 'Pricing & ROI', to: '/pricing' as RoutePath },
                { label: 'Contact', to: '/contact' as RoutePath },
              ].map((item) => (
                <li key={item.to}>
                  <a
                    href={item.to}
                    onClick={(e) => handleRoute(e, item.to)}
                    className="text-obsidian-text/80 transition-colors hover:text-accent-glow"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-obsidian-muted">
              Core Modules
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-obsidian-text/75">
              <li>0.6s AI Takeaway Voice Line</li>
              <li>Automated Dine-In Reservations</li>
              <li>Walk-In Tabletop QR Menu</li>
              <li>80mm Thermal &amp; WebSocket KDS</li>
              <li>5% GST Bills &amp; Z-Reports</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-obsidian-muted">
              Studio Desk
            </div>
            <div className="mt-4 space-y-2.5 text-sm">
              <a
                href="mailto:hello@thevelnix.com"
                className="inline-block break-all font-mono text-xs text-obsidian-text underline decoration-accent-glow/60 underline-offset-4 transition-colors hover:text-accent-glow sm:break-normal"
              >
                hello@thevelnix.com
              </a>
              <p className="font-mono text-xs text-obsidian-muted">Bengaluru · Pan-India</p>
              <p className="font-mono text-xs text-obsidian-muted">48-hr outlet launch</p>
            </div>
          </div>
        </div>
      </div>

      <hr className="relative z-10 w-full border-0 border-t border-obsidian-border" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-6 py-6 font-mono text-xs text-obsidian-muted sm:flex-row sm:items-center sm:px-8">
        <span>© {new Date().getFullYear()} Passline by The Velnix. All rights reserved.</span>
        <span>Crafted for high-volume kitchens &amp; dining rooms.</span>
      </div>
    </footer>
  )
}
