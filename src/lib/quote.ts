'use client'

// "Grab to chat": any card on Home / Alpha / sidebars can be quoted into
// Social. The grabbed item is parked here (persisted, so a page change keeps
// it), and Social reads it into the composer.

import { useSyncExternalStore } from 'react'

const KEY = 'apu-quote-v1'

export interface Quote {
  kind: 'pick' | 'take' | 'news' | 'position' | 'watchlist' | 'lp'
  title: string        // e.g. "$HYPE — accumulate"
  body: string         // reasoning / text / thesis
  ticker?: string
  meta?: string        // author, source, or price line
  url?: string
}

type Listener = () => void
const listeners = new Set<Listener>()
const emit = () => { for (const l of listeners) l() }
const subscribe = (l: Listener) => {
  listeners.add(l)
  return () => { listeners.delete(l) }
}

let cache: Quote | null | undefined

function load(): Quote | null {
  if (cache !== undefined) return cache
  if (typeof window === 'undefined') return null
  try {
    const raw = sessionStorage.getItem(KEY)
    cache = raw ? (JSON.parse(raw) as Quote) : null
  } catch {
    cache = null
  }
  return cache
}

export function getQuote(): Quote | null {
  return load()
}

export function useQuote(): Quote | null {
  return useSyncExternalStore(subscribe, load, () => null)
}

export function setQuote(q: Quote) {
  cache = q
  try { sessionStorage.setItem(KEY, JSON.stringify(q)) } catch { /* ignore */ }
  emit()
}

export function clearQuote() {
  cache = null
  try { sessionStorage.removeItem(KEY) } catch { /* ignore */ }
  emit()
}
