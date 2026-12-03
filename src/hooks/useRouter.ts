import { useCallback, useEffect, useState } from 'react'
import { scrollToElement, scrollToTopInstant } from './useSmoothScroll'

export type RoutePath = '/' | '/platform' | '/floor-experience' | '/pricing' | '/contact'

const VALID_ROUTES = new Set<RoutePath>([
  '/',
  '/platform',
  '/floor-experience',
  '/pricing',
  '/contact',
])

function normalizePathname(raw: string): RoutePath {
  const cleaned = raw.length > 1 && raw.endsWith('/') ? raw.slice(0, -1) : raw
  if (VALID_ROUTES.has(cleaned as RoutePath)) {
    return cleaned as RoutePath
  }
  return '/'
}

export function useRouter() {
  const [path, setPath] = useState<RoutePath>(() => {
    if (typeof window === 'undefined') return '/'
    return normalizePathname(window.location.pathname)
  })

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePathname(window.location.pathname)
      setPath(nextPath)
      if (window.location.hash) {
        window.requestAnimationFrame(() => {
          scrollToElement(window.location.hash, -72)
        })
      } else {
        scrollToTopInstant()
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = useCallback((to: RoutePath, hash?: string) => {
    const targetUrl = hash ? `${to}${hash}` : to
    if (typeof window !== 'undefined') {
      const currentFull = `${window.location.pathname}${window.location.hash}`
      if (currentFull !== targetUrl) {
        window.history.pushState({}, '', targetUrl)
      }
    }

    setPath(to)

    if (hash) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          scrollToElement(hash, -72)
        }, 60)
      })
    } else {
      scrollToTopInstant()
    }
  }, [])

  return { path, navigate }
}
