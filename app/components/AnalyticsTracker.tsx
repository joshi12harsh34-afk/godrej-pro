'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

export function AnalyticsTracker() {
  // Track page views and hash-based section changes
  useEffect(() => {
    if (typeof window === 'undefined') return

    const sendPageView = (eventName: string) => {
      // Use requestIdleCallback to avoid blocking main thread
      if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
          trackEvent({
            event_name: eventName,
            event_type: 'page',
          })
        })
      } else {
        // Fallback for browsers without requestIdleCallback
        setTimeout(() => {
          trackEvent({
            event_name: eventName,
            event_type: 'page',
          })
        }, 100)
      }
    }

    // Track hash changes as section views
    const onHashChange = () => {
      sendPageView('section_view')
    }

    window.addEventListener('hashchange', onHashChange)

    // Delay initial page view to not block rendering - use longer delay for better performance
    const timeoutId = setTimeout(() => {
      sendPageView('page_view')
    }, 2000)

    return () => {
      clearTimeout(timeoutId)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  // Global click tracking
  useEffect(() => {
    if (typeof document === 'undefined') return

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      if (!target) return

      const clickable = target.closest(
        'button, a, [role="button"], [data-track-click]',
      ) as HTMLElement | null

      const el = clickable || target
      const tag = el.tagName.toLowerCase()
      const label =
        el.getAttribute('data-track-label') ||
        el.getAttribute('aria-label') ||
        el.textContent ||
        tag

      // Debounce click tracking to avoid overwhelming the server
      if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
          trackEvent({
            event_name: 'click',
            event_type: 'click',
            element: tag,
            element_label: label.trim().slice(0, 120),
          })
        })
      } else {
        setTimeout(() => {
          trackEvent({
            event_name: 'click',
            event_type: 'click',
            element: tag,
            element_label: label.trim().slice(0, 120),
          })
        }, 0)
      }
    }

    // Use passive listener for better performance
    document.addEventListener('click', handleClick, { capture: true, passive: true })
    return () => {
      document.removeEventListener('click', handleClick, { capture: true } as EventListenerOptions)
    }
  }, [])

  return null
}


