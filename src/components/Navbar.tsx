import { useState } from 'react'
import { Menu, X } from 'lucide-react'

interface NavbarProps {
  onOpenDemo: (tier?: string) => void
}

export function Navbar({ onOpenDemo }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinks = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Platform', href: '#platform' },
    { label: 'Live Demo', href: '#live-demo' },
    { label: 'Pricing', href: '#pricing' },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DFD5] bg-[#FAF7F2]/92 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#"
          className="flex items-baseline gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24]"
        >
          <span className="inline-flex items-center gap-2 font-serif text-[1.65rem] leading-none tracking-[-0.02em] text-[#1C1613]">
            Passline
            <span
              className="inline-block h-2 w-2 rounded-full bg-[#C84B24] translate-y-[-2px]"
              aria-hidden="true"
            />
          </span>
          <span className="hidden font-mono text-[11px] tracking-[0.06em] text-[#8F847A] sm:inline">
            by The Velnix
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#625850] transition-colors hover:text-[#1C1613]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href="#contact"
            className="text-sm font-medium text-[#625850] transition-colors hover:text-[#1C1613]"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={() => onOpenDemo()}
            className="cursor-pointer rounded-full bg-[#1C1613] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#312823] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B24]"
          >
            Book a Demo
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E6DFD5] bg-white text-[#1C1613] md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E6DFD5] bg-[#FAF7F2] px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#1C1613]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[#625850]"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenDemo()
              }}
              className="mt-1 w-full cursor-pointer rounded-full bg-[#1C1613] px-5 py-3 text-sm font-medium text-[#FAF7F2]"
            >
              Book a Demo
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
