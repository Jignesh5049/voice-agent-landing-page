import { useEffect, useRef, useState, type ReactNode } from 'react'

export interface RevealSegment {
  text: string
  italic?: boolean
  accent?: boolean
}

interface EditorialRevealProps {
  text?: string
  segments?: RevealSegment[]
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  className?: string
  immediate?: boolean
  delayMs?: number
  staggerMs?: number
}

export function EditorialReveal({
  text,
  segments,
  as: Tag = 'h2',
  className = '',
  immediate = false,
  delayMs = 0,
  staggerMs = 20,
}: EditorialRevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setVisible(true)
      return
    }

    if (immediate) {
      const raf = window.requestAnimationFrame(() => setVisible(true))
      return () => window.cancelAnimationFrame(raf)
    }

    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -2% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [immediate])

  const resolvedSegments: RevealSegment[] =
    segments && segments.length > 0 ? segments : text ? [{ text }] : []

  const tokens: Array<{ word: string; italic?: boolean; accent?: boolean }> = []
  for (const seg of resolvedSegments) {
    const parts = seg.text.trim().split(/\s+/).filter(Boolean)
    for (const word of parts) {
      tokens.push({ word, italic: seg.italic, accent: seg.accent })
    }
  }

  const fullLabel = resolvedSegments.map((s) => s.text).join(' ').replace(/\s+/g, ' ').trim()

  return (
    <Tag ref={ref as never} className={className} aria-label={fullLabel}>
      {tokens.map((tok, idx) => (
        <span
          key={`${tok.word}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
        >
          <span
            className={`inline-block will-change-transform ${tok.italic ? 'italic' : ''} ${
              tok.accent ? 'text-accent' : ''
            }`}
            style={{
              transform: visible ? 'translate3d(0, 0%, 0)' : 'translate3d(0, 110%, 0)',
              opacity: visible ? 1 : 0,
              transitionProperty: 'transform, opacity',
              transitionDuration: '520ms',
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              transitionDelay: `${delayMs + idx * staggerMs}ms`,
            }}
          >
            {tok.word}
            {idx < tokens.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  )
}

interface FadeSlideProps {
  children: ReactNode
  className?: string
  immediate?: boolean
  delayMs?: number
}

export function FadeSlide({
  children,
  className = '',
  immediate = false,
  delayMs = 0,
}: FadeSlideProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setVisible(true)
      return
    }

    if (immediate) {
      const raf = window.requestAnimationFrame(() => setVisible(true))
      return () => window.cancelAnimationFrame(raf)
    }

    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -2% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [immediate])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: visible ? 'translate3d(0, 0px, 0)' : 'translate3d(0, 12px, 0)',
        opacity: visible ? 1 : 0,
        transitionProperty: 'transform, opacity',
        transitionDuration: '480ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${delayMs}ms`,
      }}
    >
      {children}
    </div>
  )
}

interface AnimatedCounterProps {
  value: number
  prefix?: string
  suffix?: string
  durationMs?: number
  formatLocale?: string
  className?: string
}

export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  durationMs = 520,
  formatLocale = 'en-IN',
  className = '',
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(value)
  const previousRef = useRef(value)

  useEffect(() => {
    const startVal = previousRef.current
    const endVal = value
    if (startVal === endVal) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      previousRef.current = endVal
      setDisplayValue(endVal)
      return
    }

    let rafId = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / durationMs)
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      const current = Math.round(startVal + (endVal - startVal) * eased)
      setDisplayValue(current)

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        previousRef.current = endVal
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      window.cancelAnimationFrame(rafId)
      previousRef.current = endVal
    }
  }, [value, durationMs])

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {displayValue.toLocaleString(formatLocale)}
      {suffix}
    </span>
  )
}

interface AcousticWaveformProps {
  mode?: 'caller' | 'ai' | 'idle'
  active?: boolean
  height?: number
  className?: string
}

export function AcousticWaveform({
  mode = 'ai',
  active = true,
  height = 44,
  className = '',
}: AcousticWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const modeRef = useRef(mode)
  const activeRef = useRef(active)

  modeRef.current = mode
  activeRef.current = active

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = canvas.clientWidth || 320
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = canvas.clientWidth || 320
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
    }

    resize()

    let ro: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize)
      ro.observe(canvas)
    }

    let phase = 0
    let ampCurrent = 0.25
    let rafId = 0

    const drawFrame = (isStatic: boolean) => {
      const currentMode = modeRef.current
      const isActive = activeRef.current

      const targetAmp = !isActive
        ? 0.14
        : currentMode === 'ai'
          ? 0.92
          : currentMode === 'caller'
            ? 0.68
            : 0.22

      ampCurrent = isStatic ? targetAmp : ampCurrent + (targetAmp - ampCurrent) * 0.08

      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, width, height)

      const midY = height / 2

      // Subtle calibration center baseline
      ctx.beginPath()
      ctx.moveTo(0, midY)
      ctx.lineTo(width, midY)
      ctx.strokeStyle = 'rgba(243, 239, 230, 0.08)'
      ctx.lineWidth = 1
      ctx.stroke()

      const layers =
        currentMode === 'ai'
          ? [
              { freq: 0.024, speed: 1.0, amp: 1.0, color: 'rgba(255, 107, 61, 0.95)', width: 1.8 },
              { freq: 0.041, speed: 1.45, amp: 0.58, color: 'rgba(217, 72, 30, 0.55)', width: 1.2 },
              { freq: 0.015, speed: 0.65, amp: 0.36, color: 'rgba(243, 239, 230, 0.25)', width: 1.0 },
            ]
          : currentMode === 'caller'
            ? [
                { freq: 0.028, speed: 0.9, amp: 0.9, color: 'rgba(243, 239, 230, 0.88)', width: 1.65 },
                { freq: 0.047, speed: 1.3, amp: 0.48, color: 'rgba(157, 149, 137, 0.55)', width: 1.1 },
                { freq: 0.017, speed: 0.6, amp: 0.32, color: 'rgba(255, 107, 61, 0.28)', width: 1.0 },
              ]
            : [
                { freq: 0.02, speed: 0.45, amp: 0.45, color: 'rgba(82, 183, 136, 0.72)', width: 1.5 },
                { freq: 0.033, speed: 0.65, amp: 0.25, color: 'rgba(243, 239, 230, 0.2)', width: 1.0 },
              ]

      for (const layer of layers) {
        ctx.beginPath()
        const step = 3
        for (let x = 0; x <= width; x += step) {
          const normX = x / width
          // Smooth Hann envelope so edges taper cleanly into baseline
          const envelope = Math.sin(normX * Math.PI)
          const harmonic =
            Math.sin(x * layer.freq + phase * layer.speed) * 0.65 +
            Math.sin(x * (layer.freq * 1.9) - phase * (layer.speed * 0.8)) * 0.35
          const y = midY + harmonic * envelope * (height * 0.38) * ampCurrent * layer.amp
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = layer.color
        ctx.lineWidth = layer.width
        ctx.lineCap = 'round'
        ctx.stroke()
      }

      ctx.restore()
    }

    if (prefersReduced) {
      drawFrame(true)
      return () => ro?.disconnect()
    }

    const loop = () => {
      phase += activeRef.current ? 0.065 : 0.022
      drawFrame(false)
      rafId = window.requestAnimationFrame(loop)
    }

    rafId = window.requestAnimationFrame(loop)
    return () => {
      window.cancelAnimationFrame(rafId)
      ro?.disconnect()
    }
  }, [height])

  return (
    <canvas
      ref={canvasRef}
      style={{ height: `${height}px` }}
      className={`block w-full ${className}`}
      aria-hidden="true"
    />
  )
}
