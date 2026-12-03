interface IconProps {
  active?: boolean
  className?: string
}

export function PasslineLogoMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect width="28" height="28" rx="7" className="fill-obsidian" />
      <rect
        x="7.5"
        y="9.5"
        width="2.6"
        height="9"
        rx="1.3"
        className="fill-obsidian-text transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-110 origin-center"
      />
      <rect
        x="12.7"
        y="6"
        width="2.6"
        height="16"
        rx="1.3"
        className="fill-accent-glow transition-transform duration-300 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-90 origin-center"
      />
      <rect
        x="17.9"
        y="10.5"
        width="2.6"
        height="7"
        rx="1.3"
        className="fill-obsidian-text transition-transform duration-300 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-125 origin-center"
      />
    </svg>
  )
}

export function AnimatedPhoneIcon({ active = false, className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${className} overflow-visible`}
      aria-hidden="true"
    >
      <path
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
        className={`origin-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active ? '-rotate-6' : 'group-hover:-rotate-12'
        }`}
      />
      <path
        d="M14.5 5.5a4 4 0 0 1 4 4"
        className={`transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active
            ? 'opacity-100 scale-100'
            : 'opacity-45 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
        }`}
      />
      <path
        d="M14.5 2a7.5 7.5 0 0 1 7.5 7.5"
        className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active
            ? 'opacity-90'
            : 'opacity-25 group-hover:opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
        }`}
      />
    </svg>
  )
}

export function AnimatedQrIcon({ active = false, className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3z" />
      <path d="M17 17h4v4h-4z" />
      <path d="M14 21h1" />
      <path d="M21 14v1" />
      <line
        x1="2"
        y1="12"
        x2="22"
        y2="12"
        className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active ? 'opacity-90' : 'opacity-0 group-hover:translate-y-1 group-hover:opacity-90'
        }`}
        stroke={active ? 'var(--color-accent-glow)' : 'currentColor'}
      />
    </svg>
  )
}

export function AnimatedKitchenIcon({ active = false, className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${className} overflow-visible`}
      aria-hidden="true"
    >
      <path
        d="M8.5 5.5c0-1 .8-1.5.8-2.5"
        className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active
            ? '-translate-y-1 opacity-100'
            : 'opacity-45 group-hover:-translate-y-1 group-hover:opacity-100'
        }`}
      />
      <path
        d="M12 5c0-1 .8-1.5.8-2.5"
        className={`transition-[opacity,transform] duration-500 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active
            ? '-translate-y-1 opacity-100'
            : 'opacity-45 group-hover:-translate-y-1 group-hover:opacity-100'
        }`}
      />
      <path
        d="M15.5 5.5c0-1 .8-1.5.8-2.5"
        className={`transition-[opacity,transform] duration-500 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active
            ? '-translate-y-1 opacity-100'
            : 'opacity-45 group-hover:-translate-y-1 group-hover:opacity-100'
        }`}
      />
      <path
        d="M4 17a8 8 0 0 1 16 0"
        className={`transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active ? '-translate-y-0.5' : 'group-hover:-translate-y-0.5'
        }`}
      />
      <path d="M2 17h20" />
      <path d="M6 20h12" />
    </svg>
  )
}

export function AnimatedReceiptIcon({ active = false, className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
      <path
        d="M8 8h8"
        className={`origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active ? 'scale-x-100' : 'scale-x-75 group-hover:scale-x-100'
        }`}
      />
      <path
        d="M8 12h8"
        className={`origin-left transition-transform duration-300 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active ? 'scale-x-100' : 'scale-x-90 group-hover:scale-x-100'
        }`}
      />
      <path
        d="M8 16h5"
        className={`origin-left transition-transform duration-300 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active ? 'scale-x-100' : 'scale-x-75 group-hover:scale-x-100'
        }`}
      />
    </svg>
  )
}

export function AnimatedChartIcon({ active = false, className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 3v18h18" />
      <path
        d="M8 17v-5"
        className={`origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active ? 'scale-y-110' : 'group-hover:scale-y-125'
        }`}
      />
      <path
        d="M13 17V9"
        className={`origin-bottom transition-transform duration-300 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active ? 'scale-y-105' : 'group-hover:scale-y-110'
        }`}
      />
      <path
        d="M18 17V6"
        className={`origin-bottom transition-transform duration-300 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active ? 'scale-y-105' : 'group-hover:scale-y-110'
        }`}
      />
    </svg>
  )
}

export function AnimatedCalendarIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4" />
      <path d="M8 2v4" />
      <path d="M3 10h18" />
      <path
        d="m9 16 2 2 4-4"
        className="origin-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
      />
    </svg>
  )
}

export function AnimatedArrowIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${className} transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1`}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

export function AnimatedMenuIcon({
  open,
  className = 'h-4 w-4',
}: {
  open: boolean
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <line
        x1="4"
        y1="8"
        x2="20"
        y2="8"
        className="origin-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: open ? 'translateY(4px) rotate(45deg)' : 'translateY(0) rotate(0deg)',
        }}
      />
      <line
        x1="4"
        y1="16"
        x2="20"
        y2="16"
        className="origin-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: open ? 'translateY(-4px) rotate(-45deg)' : 'translateY(0) rotate(0deg)',
        }}
      />
    </svg>
  )
}
