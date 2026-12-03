import { useEffect, useState } from 'react'
import Lenis from 'lenis'

let lenisInstance: Lenis | null = null

export function useSmoothScroll() {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.1,
    })

    lenisInstance = lenis
    let rafId = 0

    const raf = (time: number) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }

    rafId = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(rafId)
      lenis.destroy()
      if (lenisInstance === lenis) {
        lenisInstance = null
      }
    }
  }, [])
}

export function scrollToTopInstant() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { immediate: true })
  }
  window.scrollTo({ top: 0, behavior: 'auto' })
}

export function scrollToElement(target: string | HTMLElement | number, offset = -72) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (lenisInstance && !prefersReduced) {
    lenisInstance.scrollTo(target, {
      offset,
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    })
    return
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: prefersReduced ? 'auto' : 'smooth' })
    return
  }

  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (el instanceof HTMLElement) {
    const top = el.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' })
  }
}

export function setScrollLocked(locked: boolean) {
  if (!lenisInstance) return
  if (locked) {
    lenisInstance.stop()
  } else {
    lenisInstance.start()
  }
}

export function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    let rafId = 0

    const update = () => {
      const scrollY = window.scrollY
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      setProgress(Math.min(1, Math.max(0, scrollY / maxScroll)))
      setIsScrolled(scrollY > 12)
      rafId = 0
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return { progress, isScrolled }
}
