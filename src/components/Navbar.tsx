import { useState } from 'react'
import { type PlanOptionId } from '../data/passlineData'
import { type RoutePath } from '../hooks/useRouter'
import { useScrollProgress } from '../hooks/useSmoothScroll'
import { AnimatedCalendarIcon, AnimatedMenuIcon, PasslineLogoMark } from './AnimatedIcons'

interface NavbarProps {
  currentPath: RoutePath
  onNavigate: (to: RoutePath) => void
  onOpenDemo: (planId?: PlanOptionId) => void
}

const NAV_ROUTES: Array<{ label: string; to: RoutePath }> = [
  { label: 'Overview', to: '/' },
  { label: 'Platform', to: '/platform' },
  { label: 'Floor View', to: '/floor-experience' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar({ currentPath, onNavigate, onOpenDemo }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { progress, isScrolled } = useScrollProgress()

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, to: RoutePath) => {
    e.preventDefault()
    setMobileOpen(false)
    onNavigate(to)
  }

  return (
    <header
      className={`sticky top-0 z-40 border-b border-border/85 bg-canvas/88 backdrop-blur-xl transition-shadow duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled ? 'shadow-[0_6px_28px_rgba(22,20,18,0.06)]' : ''
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 sm:px-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="group flex items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <PasslineLogoMark className="h-7 w-7 shrink-0" />
          <div className="flex items-baseline gap-2.5 whitespace-nowrap">
            <span className="font-serif text-[23px] font-medium leading-none tracking-[-0.025em] text-ink">
              Passline
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted xl:inline">
              by The Velnix
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-0.5 md:flex lg:gap-1" aria-label="Primary">
          {NAV_ROUTES.map((item) => {
            const isActive = currentPath === item.to
            return (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => handleLinkClick(e, item.to)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:px-3.5 ${
                  isActive
                    ? 'bg-surface-muted text-ink'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {isActive && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  )}
                  {item.label}
                </span>
              </a>
            )
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-4 md:flex">
          <span className="hidden items-center gap-1.5 whitespace-nowrap font-mono text-[11px] text-ink-muted xl:inline-flex">
            <span className="animate-pulse-live h-1.5 w-1.5 rounded-full bg-olive" />
            Live · +91 India
          </span>
          <button
            type="button"
            onClick={() => onOpenDemo()}
            className="group inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 text-sm font-medium text-paper-ticket transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas lg:px-5"
          >
            <AnimatedCalendarIcon className="h-4 w-4 text-accent-glow group-hover:text-paper-ticket transition-colors" />
            <span>Book a Demo</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors duration-150 hover:border-ink md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <AnimatedMenuIcon open={mobileOpen} className="h-4 w-4" />
        </button>
      </div>

      {/* Scroll Progress Hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="h-full w-full origin-left bg-accent will-change-transform"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Overlay Mobile Drawer (Zero CLS) */}
      <div
        className={`absolute inset-x-0 top-[72px] z-40 border-b border-border bg-canvas/98 px-6 py-5 shadow-[0_14px_36px_rgba(22,20,18,0.12)] backdrop-blur-xl transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          mobileOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex flex-col gap-1.5">
          {NAV_ROUTES.map((item) => {
            const isActive = currentPath === item.to
            return (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => handleLinkClick(e, item.to)}
                tabIndex={mobileOpen ? 0 : -1}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-surface-muted text-ink'
                    : 'text-ink-secondary hover:bg-surface hover:text-ink'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
              </a>
            )
          })}
          <button
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => {
              setMobileOpen(false)
              onOpenDemo()
            }}
            className="group mt-3 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-paper-ticket transition-colors hover:bg-accent-hover"
          >
            <AnimatedCalendarIcon className="h-4 w-4 text-paper-ticket" />
            <span>Book a Live Demo</span>
          </button>
        </div>
      </div>
    </header>
  )
}
