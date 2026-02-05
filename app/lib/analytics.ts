'use client'

type BaseEvent = {
  event_name: string
  event_type: string
  path?: string
  event_source_url?: string
  search_params?: Record<string, string>
  email?: string
  phone?: string
  name?: string
  element?: string
  element_label?: string
  payload?: Record<string, any>
}

let cachedSessionId: string | null = null

function getSessionId() {
  if (typeof window === 'undefined') return null
  if (cachedSessionId) return cachedSessionId
  try {
    const existing = window.localStorage.getItem('session_id')
    if (existing) {
      cachedSessionId = existing
      return cachedSessionId
    }
    const id =
      (window.crypto?.randomUUID && window.crypto.randomUUID()) ||
      `${Date.now()}-${Math.random().toString(16).slice(2)}`
    window.localStorage.setItem('session_id', id)
    cachedSessionId = id
    return id
  } catch {
    return null
  }
}

function getFbIds(): { fbp: string | null; fbc: string | null } {
  if (typeof document === 'undefined') return { fbp: null, fbc: null }
  const cookie = document.cookie || ''
  const match = (name: string) =>
    cookie
      .split(';')
      .map((c) => c.trim())
      .find((c) => c.startsWith(name + '='))
      ?.split('=')[1] || null
  return {
    fbp: match('_fbp'),
    fbc: match('_fbc'),
  }
}

export function trackEvent(event: BaseEvent) {
  if (typeof window === 'undefined') return

  const url = new URL(window.location.href)
  const session_id = getSessionId()
  const { fbp, fbc } = getFbIds()

  const body = {
    ...event,
    session_id,
    path: event.path ?? url.pathname + url.hash,
    event_source_url: event.event_source_url ?? url.toString(),
    search_params:
      event.search_params ?? Object.fromEntries(url.searchParams.entries()),
    fbp,
    fbc,
  }

  try {
    // Fire-and-forget; we don't await the result
    fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {
      // ignore client-side tracking errors
    })
  } catch {
    // ignore
  }
}


