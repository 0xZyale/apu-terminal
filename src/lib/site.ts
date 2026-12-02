'use client'

// Site-wide settings that coaches can edit from "site edit mode":
// - section order for the left and right rails
// - hide the coach portfolio figures across the site
// Settings live in localStorage (instant) and are also pushed to
// /api/site-settings so they can be read back on another browser.

import { useSyncExternalStore } from 'react'

const KEY = 'apu-site-settings-v1'

export type LeftSection = 'recentTrades' | 'coaches' | 'picks' | 'recentTakes'
export type RightSection = 'recentTakes' | 'watchlist' | 'socialMentions' | 'marketViews'

export interface SiteSettings {
  left: LeftSection[]
  right: RightSection[]
  hideCoachPortfolio: boolean
  updatedAt: number
  updatedBy?: string
}

export const DEFAULT_SETTINGS: SiteSettings = {
  left: ['recentTrades', 'coaches', 'picks', 'recentTakes'],
  right: ['recentTakes', 'watchlist', 'socialMentions', 'marketViews'],
  hideCoachPortfolio: true,
  updatedAt: 0,
}

const LEFT_KEYS: LeftSection[] = ['recentTrades', 'coaches', 'picks', 'recentTakes']
const RIGHT_KEYS: RightSection[] = ['recentTakes', 'watchlist', 'socialMentions', 'marketViews']

type Listener = () => void
const listeners = new Set<Listener>()
const emit = () => { for (const l of listeners) l() }

const subscribe = (l: Listener) => {
  listeners.add(l)
  return () => { listeners.delete(l) }
}

let cache: SiteSettings | null = null

/** Normalise order: keep known keys, drop unknown, append missing. */
function normalise(s: Partial<SiteSettings> | null | undefined): SiteSettings {
  const base = { ...DEFAULT_SETTINGS, ...(s || {}) }
  const dedupe = <T extends string>(keys: T[], allowed: T[]): T[] => {
    const seen = new Set<T>()
    const out: T[] = []
    for (const k of keys) {
      if (allowed.includes(k) && !seen.has(k)) { seen.add(k); out.push(k) }
    }
    for (const k of allowed) if (!seen.has(k)) out.push(k)
    return out
  }
  return {
    left: dedupe((base.left || []) as LeftSection[], LEFT_KEYS),
    right: dedupe((base.right || []) as RightSection[], RIGHT_KEYS),
    hideCoachPortfolio: base.hideCoachPortfolio !== false,
    updatedAt: base.updatedAt || 0,
    updatedBy: base.updatedBy,
  }
}

function load(): SiteSettings {
  if (cache) return cache
  if (typeof window === 'undefined') { cache = DEFAULT_SETTINGS; return cache }
  try {
    const raw = localStorage.getItem(KEY)
    cache = raw ? normalise(JSON.parse(raw)) : DEFAULT_SETTINGS
  } catch {
    cache = DEFAULT_SETTINGS
  }
  return cache
}

export function getSettings(): SiteSettings {
  return load()
}

export function useSiteSettings(): SiteSettings {
  return useSyncExternalStore(subscribe, load, () => DEFAULT_SETTINGS)
}

/** Local update (does not touch the server until Save). */
export function patchSettings(patch: Partial<SiteSettings>) {
  cache = normalise({ ...load(), ...patch })
  try { localStorage.setItem(KEY, JSON.stringify(cache)) } catch { /* ignore */ }
  emit()
}

export function resetSettings() {
  cache = { ...DEFAULT_SETTINGS }
  try { localStorage.setItem(KEY, JSON.stringify(cache)) } catch { /* ignore */ }
  emit()
}

export type SaveResult = { ok: boolean; persisted: boolean; message: string }

/** Push the current settings to the server so other browsers pick them up. */
export async function saveSiteSettings(author: string): Promise<SaveResult> {
  const settings: SiteSettings = { ...load(), updatedAt: Date.now(), updatedBy: author }
  cache = settings
  try { localStorage.setItem(KEY, JSON.stringify(settings)) } catch { /* ignore */ }
  emit()
  try {
    const res = await fetch('/api/site-settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    })
    const body = await res.json().catch(() => ({}))
    if (!res.ok) {
      return { ok: true, persisted: false, message: 'Saved for this browser — server storage refused the write.' }
    }
    if (body?.persisted === false) {
      return { ok: true, persisted: false, message: 'Saved for this browser. Site-wide sync needs the database.' }
    }
    return { ok: true, persisted: true, message: 'Saved — this layout is live for every coach.' }
  } catch {
    return { ok: true, persisted: false, message: 'Saved for this browser — could not reach the server.' }
  }
}

/** On mount: pull server settings if they are newer than what we have. */
export async function syncFromServer() {
  try {
    const res = await fetch('/api/site-settings')
    if (!res.ok) return
    const body = await res.json()
    const remote = body?.settings
    if (!remote) return
    const local = load()
    if ((remote.updatedAt || 0) > (local.updatedAt || 0)) {
      cache = normalise(remote)
      try { localStorage.setItem(KEY, JSON.stringify(cache)) } catch { /* ignore */ }
      emit()
    }
  } catch {
    /* offline is fine */
  }
}

// ─── Edit mode ─────────────────────────────────────────

let editing = false

export function getEditMode(): boolean {
  return editing
}

export function setEditMode(on: boolean) {
  editing = on
  emit()
}

export function useEditMode(): boolean {
  return useSyncExternalStore(subscribe, getEditMode, () => false)
}
