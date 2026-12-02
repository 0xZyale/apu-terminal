'use client'

// Tiny persisted client store for the APU Terminal.
// - Coach session: which coach is "signed in" (mock auth until real auth ships)
// - Takes: coach takes added from the sidebar, shared with the Alpha feed
// - Altcoin picks: week / long-term lists editable by coaches
// - Coach stats overrides: inline edits to a coach's position summary
//
// Snapshots are cached so useSyncExternalStore gets stable references.

import { useSyncExternalStore } from 'react'
import { takes as seedTakes, altcoinPicks, seedTrades, seedResources } from './data'
import type { Take, FocusCoin, Trade, Resource } from './types'

const COACH_KEY = 'apu-coach-session'
const TAKES_KEY = 'apu-takes-v1'
const PICKS_KEY = 'apu-altcoin-picks-v1'
const STATS_KEY = 'apu-coach-stats-v1'

type Listener = () => void
const listeners = new Set<Listener>()

function emit() {
  for (const l of listeners) l()
}

function subscribe(listener: Listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage may be full or blocked */
  }
}

// ─── Coach session ─────────────────────────────────────

export function getCoach(): string | null {
  if (typeof window === 'undefined') return null
  try {
    return localStorage.getItem(COACH_KEY)
  } catch {
    return null
  }
}

export function signInCoach(name: string | null) {
  if (typeof window === 'undefined') return
  try {
    if (name) localStorage.setItem(COACH_KEY, name)
    else localStorage.removeItem(COACH_KEY)
  } catch {
    /* ignore */
  }
  emit()
}

export function useCoach(): string | null {
  return useSyncExternalStore(subscribe, getCoach, () => null)
}

// ─── Takes ─────────────────────────────────────────────

let takesCache: Take[] | null = null

function loadTakes(): Take[] {
  if (takesCache) return takesCache
  takesCache = read<Take[]>(TAKES_KEY, seedTakes)
  return takesCache
}

export function getTakes(): Take[] {
  return loadTakes()
}

export function useTakes(): Take[] {
  return useSyncExternalStore(subscribe, loadTakes, () => seedTakes)
}

export interface NewTake {
  coach: string
  text: string
  ticker?: string
  type: Take['type']
  bullish?: boolean
  bearish?: boolean
  tags?: string[]
  priceAtTake?: number
  currentPrice?: number
}

export function addTake(input: NewTake) {
  const priceAtTake = input.priceAtTake
  const currentPrice = input.currentPrice ?? input.priceAtTake
  const pnlSince =
    priceAtTake && currentPrice && priceAtTake > 0
      ? ((currentPrice - priceAtTake) / priceAtTake) * 100
      : undefined
  const take: Take = {
    id: `t-${Date.now()}`,
    timestamp: Date.now(),
    votes: 0,
    replies: 0,
    ...input,
    tags: input.tags ?? [],
    pnlSince,
  }
  takesCache = [take, ...loadTakes()]
  write(TAKES_KEY, takesCache)
  emit()
}

export function removeTake(id: string) {
  takesCache = loadTakes().filter(t => t.id !== id)
  write(TAKES_KEY, takesCache)
  emit()
}

// ─── Altcoin picks ─────────────────────────────────────

export type PickView = 'week' | 'longTerm'

let picksCache: { week: FocusCoin[]; longTerm: FocusCoin[] } | null = null

function loadPicks() {
  if (picksCache) return picksCache
  picksCache = read(PICKS_KEY, altcoinPicks)
  return picksCache
}

export function getPicks(view: PickView): FocusCoin[] {
  return loadPicks()[view]
}

export function usePicks(view: PickView): FocusCoin[] {
  return useSyncExternalStore(
    subscribe,
    () => loadPicks()[view],
    () => altcoinPicks[view],
  )
}

export function savePicks(view: PickView, coins: FocusCoin[]) {
  const all = { ...loadPicks(), [view]: coins }
  picksCache = all
  write(PICKS_KEY, all)
  emit()
}

export function addPick(view: PickView, coin: FocusCoin) {
  savePicks(view, [...getPicks(view), coin])
}

export function updatePick(view: PickView, ticker: string, patch: Partial<FocusCoin>) {
  savePicks(
    view,
    getPicks(view).map(c => (c.ticker === ticker ? { ...c, ...patch } : c)),
  )
}

export function removePick(view: PickView, ticker: string) {
  savePicks(
    view,
    getPicks(view).filter(c => c.ticker !== ticker),
  )
}

// ─── Coach stats overrides ─────────────────────────────
export interface CoachStatsPatch {
  portfolioChange24h?: number
  totalPortfolioValue?: number
}

let statsCache: Record<string, CoachStatsPatch> | null = null

function loadStats(): Record<string, CoachStatsPatch> {
  if (statsCache) return statsCache
  statsCache = read<Record<string, CoachStatsPatch>>(STATS_KEY, {})
  return statsCache
}

export function useCoachStats(): Record<string, CoachStatsPatch> {
  return useSyncExternalStore(subscribe, loadStats, () => ({}))
}

export function saveCoachStats(name: string, patch: CoachStatsPatch) {
  statsCache = { ...loadStats(), [name]: { ...loadStats()[name], ...patch } }
  write(STATS_KEY, statsCache)
  emit()
}

// ─── Recent trades ─────────────────────────────────────

const TRADES_KEY = 'apu-trades-v1'

let tradesCache: Trade[] | null = null

function loadTrades(): Trade[] {
  if (tradesCache) return tradesCache
  tradesCache = read<Trade[]>(TRADES_KEY, seedTrades)
  return tradesCache
}

export function useTrades(): Trade[] {
  return useSyncExternalStore(subscribe, loadTrades, () => seedTrades)
}

export interface NewTrade {
  ticker: string
  coach: string
  action: Trade['action']
  price: number
  timestamp?: number
}

export function addTrade(input: NewTrade) {
  const trade: Trade = {
    id: `tr-${Date.now()}`,
    timestamp: input.timestamp ?? Date.now(),
    source: 'terminal',
    ...input,
  }
  tradesCache = [trade, ...loadTrades()]
  write(TRADES_KEY, tradesCache)
  emit()
}

export function updateTrade(id: string, patch: Partial<Trade>) {
  tradesCache = loadTrades().map(t => (t.id === id ? { ...t, ...patch } : t))
  write(TRADES_KEY, tradesCache)
  emit()
}

export function removeTrade(id: string) {
  tradesCache = loadTrades().filter(t => t.id !== id)
  write(TRADES_KEY, tradesCache)
  emit()
}

// ─── Research resources ────────────────────────────────

const RESOURCES_KEY = 'apu-resources-v1'

let resourcesCache: Resource[] | null = null

function loadResources(): Resource[] {
  if (resourcesCache) return resourcesCache
  resourcesCache = read<Resource[]>(RESOURCES_KEY, seedResources)
  return resourcesCache
}

/** Pinned first, then newest first. */
function sortResources(list: Resource[]): Resource[] {
  return [...list].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1
    return b.createdAt - a.createdAt
  })
}

export function getResources(): Resource[] {
  return sortResources(loadResources())
}

let sortedCache: Resource[] | null = null

export function useResources(): Resource[] {
  return useSyncExternalStore(
    subscribe,
    () => {
      // Cache the sorted result so useSyncExternalStore gets a stable reference.
      const sorted = sortResources(loadResources())
      const prev = sortedCache
      if (prev && prev.length === sorted.length && prev.every((r, i) => r === sorted[i])) return prev
      sortedCache = sorted
      return sorted
    },
    () => sortResources(seedResources),
  )
}

export interface NewResource {
  title: string
  description?: string
  url?: string
  fileName?: string
  dataUrl?: string
  author: string
}

export function addResource(input: NewResource) {
  const resource: Resource = {
    id: `res-${Date.now()}`,
    createdAt: Date.now(),
    pinned: false,
    ...input,
  }
  resourcesCache = [resource, ...loadResources()]
  sortedCache = null
  write(RESOURCES_KEY, resourcesCache)
  emit()
}

export function toggleResourcePin(id: string) {
  resourcesCache = loadResources().map(r => (r.id === id ? { ...r, pinned: !r.pinned } : r))
  sortedCache = null
  write(RESOURCES_KEY, resourcesCache)
  emit()
}

export function removeResource(id: string) {
  resourcesCache = loadResources().filter(r => r.id !== id)
  sortedCache = null
  write(RESOURCES_KEY, resourcesCache)
  emit()
}
