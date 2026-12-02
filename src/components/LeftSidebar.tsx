'use client'

import { coaches, positions, focusLPs } from '@/lib/data'
import { formatPrice, formatChange, formatUSD, getChangeColor, formatTimeAgo, formatTradeDate } from '@/lib/utils'
import { fetchLivePrices } from '@/lib/prices'
import {
  useCoach, useTakes, usePicks, useCoachStats, useTrades,
  addTake, removeTake, addPick, updatePick, removePick, savePicks, saveCoachStats, updateTrade,
  type PickView,
} from '@/lib/store'
import { useSiteSettings, useEditMode, patchSettings, type LeftSection } from '@/lib/site'
import type { FocusCoin, Take, Trade, TradeExtraAction } from '@/lib/types'
import Link from 'next/link'
import { useState, useCallback, type ReactNode } from 'react'
import SectionShell from '@/components/SectionShell'
import GrabButton from '@/components/GrabButton'
import {
  Plus, TrendingUp, TrendingDown, Minus, Wallet, Target, Layers,
  GripVertical, RefreshCw, Pencil, Check, X, Trash2, Activity, MessageSquarePlus,
} from 'lucide-react'

const sentimentBadge = {
  bullish: { icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-500/10' },
  bearish: { icon: TrendingDown, color: 'text-red-500', bg: 'bg-red-500/10' },
  neutral: { icon: Minus, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
}

const actionColors: Record<string, string> = {
  accumulate: 'bg-green-500/20 text-green-500',
  hold: 'bg-yellow-500/20 text-yellow-500',
  trim: 'bg-orange-500/20 text-orange-500',
  sell: 'bg-red-500/20 text-red-500',
}

const tradeActionStyles: Record<Trade['action'], string> = {
  long: 'bg-green-500/20 text-green-500',
  short: 'bg-red-500/20 text-red-500',
  tp: 'bg-emerald-500/20 text-emerald-400',
  close: 'bg-slate-500/20 text-slate-300',
  cut: 'bg-rose-500/20 text-rose-400',
  'stopped-out': 'bg-orange-500/20 text-orange-400',
}

const tradeActionLabels: Record<Trade['action'], string> = {
  long: 'Long',
  short: 'Short',
  tp: 'TP',
  close: 'Close',
  cut: 'Cut',
  'stopped-out': 'Stopped out',
}

const ACTIONS: FocusCoin['action'][] = ['accumulate', 'hold', 'trim', 'sell']
const EXTRA_ACTIONS: TradeExtraAction[] = ['hedge', 'trim', 'swing']

const inputCls = 'w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded px-2 py-1 text-xs text-[#e2e8f0] placeholder-[#4a4a5a] focus:outline-none focus:border-indigo-500'

// Drag-reorder helper. Order is derived from the current item set, so it
// survives view switches and add/remove. onReorder persists the new order.
function useReorder<T>(items: T[], keyOf: (t: T) => string, onReorder?: (items: T[]) => void) {
  const [order, setOrder] = useState<string[]>(() => items.map(keyOf))
  const [dragIdx, setDragIdx] = useState<number | null>(null)
  const keys = items.map(keyOf)

  const kept = order.filter(k => keys.includes(k))
  const added = keys.filter(k => !kept.includes(k))
  const ordered = [...kept, ...added]
    .map(k => items.find(t => keyOf(t) === k))
    .filter((t): t is T => Boolean(t))

  const onDragStart = (idx: number) => setDragIdx(idx)
  const onDragOver = (e: React.DragEvent) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move' }
  const onDrop = (idx: number) => {
    if (dragIdx === null || dragIdx === idx) { setDragIdx(null); return }
    const current = ordered.map(keyOf)
    const next = [...current]
    const [moved] = next.splice(dragIdx, 1)
    next.splice(idx, 0, moved)
    setOrder(next)
    if (onReorder) {
      const reordered = next
        .map(k => items.find(t => keyOf(t) === k))
        .filter((t): t is T => Boolean(t))
      onReorder(reordered)
    }
    setDragIdx(null)
  }

  return { ordered, onDragStart, onDragOver, onDrop }
}

// ─── Section shell: collapse + drag handle in edit mode ─

const Section = SectionShell

export default function LeftSidebar() {
  const coach = useCoach()
  const takes = useTakes()
  const trades = useTrades()
  const coachStats = useCoachStats()
  const settings = useSiteSettings()
  const editMode = useEditMode() && Boolean(coach)

  const [view, setView] = useState<PickView>('week')
  const picks = usePicks(view)

  const [selectedCoach, setSelectedCoach] = useState<string | null>(null)
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({
    coaches: false,
    picks: false,
    recentTakes: false,
    recentTrades: false,
  })
  const [livePrices, setLivePrices] = useState<Record<string, { price: number; change24h: number }>>({})
  const [refreshing, setRefreshing] = useState(false)
  const [dragSection, setDragSection] = useState<LeftSection | null>(null)

  // Pick editing (coaches only)
  const [editingPick, setEditingPick] = useState<string | null>(null)
  const [pickDraft, setPickDraft] = useState<FocusCoin | null>(null)
  const [showAddPick, setShowAddPick] = useState(false)
  const [newPick, setNewPick] = useState<FocusCoin>({
    ticker: '', name: '', action: 'accumulate', reasoning: '', allocation: 10,
  })

  // Take composer (coaches only)
  const [showAddTake, setShowAddTake] = useState(false)
  const [takeDraft, setTakeDraft] = useState<{ ticker: string; text: string; type: Take['type']; direction: 'bullish' | 'bearish' }>({
    ticker: '', text: '', type: 'pitch', direction: 'bullish',
  })
  const [savingTake, setSavingTake] = useState(false)

  // Coach position edit (coaches only)
  const [editingCoach, setEditingCoach] = useState<string | null>(null)
  const [statDraft, setStatDraft] = useState({ portfolioChange24h: 0, totalPortfolioValue: 0 })

  // Trade note editing (coaches only)
  const [noteTrade, setNoteTrade] = useState<string | null>(null)
  const [noteDraft, setNoteDraft] = useState<{ extraAction?: TradeExtraAction; comment: string }>({ comment: '' })

  const toggleSection = (section: string) =>
    setCollapsed(prev => ({ ...prev, [section]: !prev[section] }))

  const coachDrag = useReorder(coaches, c => c.name)
  const coinDrag = useReorder(picks, c => c.ticker, ordered => savePicks(view, ordered))
  const takeDrag = useReorder(takes.slice(0, 6), t => t.id)

  const handleRefreshPicks = useCallback(async () => {
    setRefreshing(true)
    try {
      const live = await fetchLivePrices(picks.map(c => c.ticker))
      const map: Record<string, { price: number; change24h: number }> = {}
      for (const [k, v] of Object.entries(live)) map[k] = { price: v.price, change24h: v.change24h }
      setLivePrices(map)
    } catch { /* ignore */ }
    setRefreshing(false)
  }, [picks])

  const coachPositions = coachDrag.ordered.map(c => {
    const override = coachStats[c.name]
    const stats = override ? { ...c.stats, ...override } : c.stats
    return {
      ...c,
      stats,
      positions: positions.filter(p => p.coach === c.name),
      totalPnl: positions
        .filter(p => p.coach === c.name && p.side !== 'closed')
        .reduce((sum, p) => sum + p.pnl, 0),
    }
  })

  const startEditPick = (coin: FocusCoin) => {
    setEditingPick(coin.ticker)
    setPickDraft({ ...coin })
  }

  const saveEditPick = () => {
    if (!pickDraft) return
    updatePick(view, pickDraft.ticker, {
      name: pickDraft.name,
      action: pickDraft.action,
      reasoning: pickDraft.reasoning,
      allocation: pickDraft.allocation,
    })
    setEditingPick(null)
    setPickDraft(null)
  }

  const submitNewPick = () => {
    const ticker = newPick.ticker.trim().toUpperCase()
    if (!ticker) return
    addPick(view, {
      ticker,
      name: newPick.name.trim() || ticker,
      action: newPick.action,
      reasoning: newPick.reasoning.trim(),
      allocation: Number(newPick.allocation) || 0,
    })
    setNewPick({ ticker: '', name: '', action: 'accumulate', reasoning: '', allocation: 10 })
    setShowAddPick(false)
  }

  const submitTake = async () => {
    if (!coach || !takeDraft.text.trim()) return
    setSavingTake(true)
    const ticker = takeDraft.ticker.trim().toUpperCase()
    let priceAtTake: number | undefined
    if (ticker) {
      try {
        const live = await fetchLivePrices([ticker])
        priceAtTake = live[ticker]?.price
      } catch { /* no snapshot */ }
    }
    addTake({
      coach,
      text: takeDraft.text.trim(),
      ticker: ticker || undefined,
      type: takeDraft.type,
      bullish: takeDraft.direction === 'bullish',
      bearish: takeDraft.direction === 'bearish',
      priceAtTake,
      currentPrice: priceAtTake,
      tags: [],
    })
    setTakeDraft({ ticker: '', text: '', type: 'pitch', direction: 'bullish' })
    setShowAddTake(false)
    setSavingTake(false)
  }

  const startEditCoach = (name: string, stats: { portfolioChange24h: number; totalPortfolioValue: number }) => {
    setEditingCoach(name)
    setStatDraft({ portfolioChange24h: stats.portfolioChange24h, totalPortfolioValue: stats.totalPortfolioValue })
  }

  const saveEditCoach = () => {
    if (!editingCoach) return
    saveCoachStats(editingCoach, {
      portfolioChange24h: Number(statDraft.portfolioChange24h) || 0,
      totalPortfolioValue: Number(statDraft.totalPortfolioValue) || 0,
    })
    setEditingCoach(null)
  }

  const startNote = (trade: Trade) => {
    setNoteTrade(trade.id)
    setNoteDraft({ extraAction: trade.extraAction, comment: trade.comment || '' })
  }

  const saveNote = () => {
    if (!noteTrade) return
    updateTrade(noteTrade, {
      extraAction: noteDraft.extraAction,
      comment: noteDraft.comment.trim() || undefined,
    })
    setNoteTrade(null)
  }

  // Section drag ordering
  const onSectionDrop = (target: LeftSection) => {
    if (!dragSection || dragSection === target) { setDragSection(null); return }
    const next = settings.left.filter(k => k !== dragSection)
    next.splice(next.indexOf(target), 0, dragSection)
    patchSettings({ left: next })
    setDragSection(null)
  }

  const sectionProps = (key: LeftSection) => ({
    editMode,
    dragging: dragSection === key,
    onDragStart: () => setDragSection(key),
    onDragOver: (e: React.DragEvent) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move' },
    onDrop: () => onSectionDrop(key),
  })

  // ─── Sections ────────────────────────────────────────

  const recentTradesSection = (
    <Section
      key="recentTrades"
      title={<><Activity size={11} /> Recent Trades</>}
      collapsed={collapsed.recentTrades}
      onToggle={() => toggleSection('recentTrades')}
      right={
        <Link href="/positions" className="text-[#6366f1] hover:text-indigo-400" title="All trades">
          <TrendingUp size={13} />
        </Link>
      }
      {...sectionProps('recentTrades')}
    >
      <div className="space-y-1">
        {trades.slice(0, 4).map(trade => {
          const isNoting = noteTrade === trade.id
          return (
            <div key={trade.id} className="px-1.5 py-1 rounded bg-[#111118] border border-[#1e1e2a]">
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-[11px] font-semibold text-[#e2e8f0]">${trade.ticker}</span>
                  <span className={`text-[8px] px-1 py-0.5 rounded font-medium ${tradeActionStyles[trade.action]}`}>
                    {tradeActionLabels[trade.action]}
                  </span>
                  <span className="text-[9px] text-[#64748b] truncate">{trade.coach}</span>
                </div>
                <span className="text-[9px] text-[#4a4a5a] shrink-0">{formatTradeDate(trade.timestamp)}</span>
              </div>
              <div className="flex items-center justify-between mt-0.5">
                <span className="text-[9px] text-[#c8d0da]">@ ${formatPrice(trade.price)}</span>
                {trade.extraAction && (
                  <span className="text-[8px] px-1 rounded bg-indigo-500/15 text-indigo-300 font-medium">
                    {trade.extraAction}
                  </span>
                )}
              </div>
              {trade.comment && (
                <p className="text-[9px] text-[#64748b] leading-tight mt-0.5 line-clamp-2">{trade.comment}</p>
              )}

              {coach && !isNoting && (
                <button
                  onClick={() => startNote(trade)}
                  className="mt-0.5 flex items-center gap-0.5 text-[9px] text-[#4a4a5a] hover:text-indigo-400"
                >
                  <MessageSquarePlus size={9} />
                  {trade.extraAction || trade.comment ? 'Edit note' : 'Add action / comment'}
                </button>
              )}

              {coach && isNoting && (
                <div className="mt-1 pt-1 border-t border-[#1e1e2a] space-y-1">
                  <div className="flex items-center gap-1">
                    {EXTRA_ACTIONS.map(a => (
                      <button
                        key={a}
                        onClick={() => setNoteDraft({ ...noteDraft, extraAction: noteDraft.extraAction === a ? undefined : a })}
                        className={`text-[9px] px-1.5 py-0.5 rounded-full border transition-colors ${
                          noteDraft.extraAction === a
                            ? 'bg-indigo-600/25 text-indigo-300 border-indigo-500/40'
                            : 'bg-[#1e1e2a] text-[#64748b] border-transparent'
                        }`}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={noteDraft.comment}
                    onChange={e => setNoteDraft({ ...noteDraft, comment: e.target.value })}
                    rows={2}
                    placeholder="Comment…"
                    className={`${inputCls} resize-none`}
                  />
                  <div className="flex items-center gap-1">
                    <button onClick={saveNote} className="text-green-500 hover:text-green-400 p-0.5" title="Save">
                      <Check size={11} />
                    </button>
                    <button onClick={() => setNoteTrade(null)} className="text-[#64748b] hover:text-[#e2e8f0] p-0.5" title="Cancel">
                      <X size={11} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
      <p className="text-[9px] text-[#3a3a4a] mt-1.5">Last {Math.min(trades.length, 4)} from the picks sheet</p>
    </Section>
  )

  const coachesSection = (
    <Section
      key="coaches"
      title="Coaches"
      collapsed={collapsed.coaches}
      onToggle={() => toggleSection('coaches')}
      right={
        <Link href="/positions" className="text-[#6366f1] hover:text-indigo-400">
          <Plus size={14} />
        </Link>
      }
      {...sectionProps('coaches')}
    >
      <div className="space-y-1">
        {coachPositions.map((coachItem, idx) => {
          const s = coachItem.stats
          const isEditing = editingCoach === coachItem.name
          return (
            <div
              key={coachItem.name}
              draggable={!isEditing && !editMode}
              onDragStart={() => coachDrag.onDragStart(idx)}
              onDragOver={coachDrag.onDragOver}
              onDrop={() => coachDrag.onDrop(idx)}
              className="group"
            >
              <div
                className="flex items-center justify-between px-1 py-1.5 rounded-md hover:bg-[#16161f] transition-colors cursor-pointer"
                onClick={() => setSelectedCoach(selectedCoach === coachItem.name ? null : coachItem.name)}
              >
                <div className="flex items-center gap-1.5">
                  {!editMode && <GripVertical size={10} className="text-[#2a2a3a] group-hover:text-[#4a4a5a] cursor-grab shrink-0" />}
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${coachItem.active ? 'bg-indigo-600' : 'bg-[#2a2a3a]'}`}>
                    {coachItem.avatar}
                  </div>
                  <span className={`text-sm ${coachItem.active ? 'text-[#e2e8f0]' : 'text-[#64748b]'}`}>{coachItem.name}</span>
                  {coachItem.active && <span className="w-1.5 h-1.5 rounded-full bg-green-500 live-dot" />}
                </div>
                <div className="flex items-center gap-1.5">
                  {!settings.hideCoachPortfolio && (
                    <>
                      <span className={`text-xs font-medium ${s.portfolioChange24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {s.portfolioChange24h >= 0 ? '+' : ''}{s.portfolioChange24h.toFixed(1)}%
                      </span>
                      <TrendingUp size={12} className={s.portfolioChange24h >= 0 ? 'text-green-500' : 'text-red-500'} />
                    </>
                  )}
                  {coach && (
                    <button
                      onClick={e => {
                        e.stopPropagation()
                        if (isEditing) setEditingCoach(null)
                        else startEditCoach(coachItem.name, s)
                      }}
                      className="opacity-0 group-hover:opacity-100 text-[#64748b] hover:text-indigo-400 p-0.5 rounded transition-opacity"
                      title="Edit position (coaches)"
                    >
                      <Pencil size={10} />
                    </button>
                  )}
                </div>
              </div>

              {/* Coach position editor */}
              {isEditing && (
                <div className="px-2 pb-2 space-y-1.5" onClick={e => e.stopPropagation()}>
                  <div className="grid grid-cols-2 gap-1.5">
                    <label className="block">
                      <span className="text-[9px] text-[#64748b]">24h %</span>
                      <input
                        type="number" step="0.1"
                        value={statDraft.portfolioChange24h}
                        onChange={e => setStatDraft({ ...statDraft, portfolioChange24h: parseFloat(e.target.value) || 0 })}
                        className={inputCls}
                      />
                    </label>
                    <label className="block">
                      <span className="text-[9px] text-[#64748b]">Portfolio $</span>
                      <input
                        type="number" step="1000"
                        value={statDraft.totalPortfolioValue}
                        onChange={e => setStatDraft({ ...statDraft, totalPortfolioValue: parseFloat(e.target.value) || 0 })}
                        className={inputCls}
                      />
                    </label>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={saveEditCoach} className="flex items-center gap-0.5 text-[10px] bg-green-500/20 text-green-500 hover:bg-green-500/30 px-2 py-0.5 rounded">
                      <Check size={10} /> Save
                    </button>
                    <button onClick={() => setEditingCoach(null)} className="text-[10px] text-[#64748b] hover:text-[#e2e8f0] px-1">Cancel</button>
                  </div>
                </div>
              )}

              {selectedCoach === coachItem.name && (
                <div className="px-2 pb-1.5 space-y-1.5">
                  {!settings.hideCoachPortfolio ? (
                    <>
                      <div className="flex items-center justify-between text-xs text-[#64748b] pt-1 border-t border-[#1e1e2a]">
                        <span className="flex items-center gap-1"><Wallet size={10} /> Portfolio</span>
                        <span className="text-[#e2e8f0]">{formatUSD(s.totalPortfolioValue)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-[#64748b]">
                        <span className="flex items-center gap-1"><Target size={10} /> Top</span>
                        <span className="text-[#e2e8f0]">${s.largestPosition.ticker} ({formatUSD(s.largestPosition.size)})</span>
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-[10px] text-[#64748b] mb-0.5">
                          <span>Equities</span>
                          <div className="flex items-center gap-1.5">
                            <TrendingUp size={10} className="text-green-500" />
                            <span className="text-green-500">{s.equitiesBullish}%</span>
                            <TrendingDown size={10} className="text-red-500" />
                            <span className="text-red-500">{s.equitiesBearish}%</span>
                          </div>
                        </div>
                        <div className="w-full h-1.5 bg-[#1e1e2a] rounded-full overflow-hidden flex">
                          <div className="h-full bg-green-500/60 rounded-l-full" style={{ width: `${s.equitiesBullish}%` }} />
                          <div className="h-full bg-red-500/60" style={{ width: `${100 - s.equitiesBullish - s.equitiesBearish}%` }} />
                          <div className="h-full bg-yellow-500/60 rounded-r-full" style={{ width: `${s.equitiesBearish}%` }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-[10px] text-[#64748b] mb-0.5">
                          <span>Crypto</span>
                          <div className="flex items-center gap-1.5">
                            <TrendingUp size={10} className="text-green-500" />
                            <span className="text-green-500">{s.cryptoBullish}%</span>
                            <TrendingDown size={10} className="text-red-500" />
                            <span className="text-red-500">{s.cryptoBearish}%</span>
                          </div>
                        </div>
                        <div className="w-full h-1.5 bg-[#1e1e2a] rounded-full overflow-hidden flex">
                          <div className="h-full bg-green-500/60 rounded-l-full" style={{ width: `${s.cryptoBullish}%` }} />
                          <div className="h-full bg-red-500/60" style={{ width: `${100 - s.cryptoBullish - s.cryptoBearish}%` }} />
                          <div className="h-full bg-yellow-500/60 rounded-r-full" style={{ width: `${s.cryptoBearish}%` }} />
                        </div>
                      </div>
                    </>
                  ) : (
                    <p className="text-[9px] text-[#3a3a4a] pt-1 border-t border-[#1e1e2a]">
                      Portfolio hidden by site settings.
                    </p>
                  )}
                  {coachItem.sentiments.slice(0, 3).map(sent => {
                    const badge = sentimentBadge[sent.sentiment]
                    return (
                      <div key={sent.ticker} className={`flex items-start gap-1.5 text-[10px] ${badge.bg} rounded px-1.5 py-1`}>
                        <badge.icon size={10} className={`${badge.color} mt-0.5 shrink-0`} />
                        <div>
                          <span className="font-medium text-[#e2e8f0]">${sent.ticker}</span>
                          <span className="text-[#64748b]"> — {sent.reasoning.slice(0, 60)}...</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Section>
  )

  const picksSection = (
    <Section
      key="picks"
      title="Altcoin Picks"
      collapsed={collapsed.picks}
      onToggle={() => toggleSection('picks')}
      right={
        <div className="flex items-center gap-0.5">
          {coach && (
            <button
              onClick={() => setShowAddPick(v => !v)}
              className="text-[#64748b] hover:text-green-500 p-1 rounded hover:bg-[#16161f] transition-colors"
              title="Add pick (coaches)"
            >
              <Plus size={12} />
            </button>
          )}
          <button
            onClick={handleRefreshPicks}
            className="text-[#64748b] hover:text-indigo-400 p-1 rounded hover:bg-[#16161f] transition-colors"
            title="Refresh live prices for the current view"
          >
            <RefreshCw size={12} className={refreshing ? 'animate-spin text-indigo-400' : ''} />
          </button>
        </div>
      }
      {...sectionProps('picks')}
    >
      {/* Week / Long term toggle */}
      <div className="flex items-center gap-1 mb-2">
        {(['week', 'longTerm'] as const).map(v => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`text-[10px] px-2 py-0.5 rounded-full border transition-colors ${
              view === v
                ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/40'
                : 'bg-[#111118] text-[#64748b] border-[#1e1e2a] hover:text-[#e2e8f0]'
            }`}
          >
            {v === 'week' ? 'Week' : 'Long term'}
          </button>
        ))}
        <span className="text-[9px] text-[#3a3a4a] ml-auto">
          {view === 'week' ? 'altcoin picks sheet' : 'core thesis'}
        </span>
      </div>

      {/* Add pick form (coaches) */}
      {coach && showAddPick && (
        <div className="mb-2 p-2 rounded bg-[#111118] border border-[#1e1e2a] space-y-1.5">
          <div className="grid grid-cols-2 gap-1.5">
            <input
              placeholder="Ticker"
              value={newPick.ticker}
              onChange={e => setNewPick({ ...newPick, ticker: e.target.value.toUpperCase() })}
              className={inputCls}
            />
            <input
              placeholder="Name"
              value={newPick.name}
              onChange={e => setNewPick({ ...newPick, name: e.target.value })}
              className={inputCls}
            />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <select
              value={newPick.action}
              onChange={e => setNewPick({ ...newPick, action: e.target.value as FocusCoin['action'] })}
              className={inputCls}
            >
              {ACTIONS.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
            <input
              type="number" placeholder="Alloc %"
              value={newPick.allocation || ''}
              onChange={e => setNewPick({ ...newPick, allocation: parseFloat(e.target.value) || 0 })}
              className={inputCls}
            />
          </div>
          <textarea
            placeholder="Reasoning"
            value={newPick.reasoning}
            onChange={e => setNewPick({ ...newPick, reasoning: e.target.value })}
            rows={2}
            className={`${inputCls} resize-none`}
          />
          <div className="flex items-center gap-1">
            <button onClick={submitNewPick} className="flex items-center gap-0.5 text-[10px] bg-green-500/20 text-green-500 hover:bg-green-500/30 px-2 py-0.5 rounded">
              <Check size={10} /> Add
            </button>
            <button onClick={() => setShowAddPick(false)} className="text-[10px] text-[#64748b] hover:text-[#e2e8f0] px-1">Cancel</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        {/* Left: coins */}
        <div>
          <p className="text-[10px] uppercase tracking-wider text-[#4a4a5a] mb-1 flex items-center gap-1">
            <TrendingUp size={10} className="text-green-500" /> Coins
          </p>
          <div className="space-y-1">
            {coinDrag.ordered.map((coin, idx) => {
              const live = livePrices[coin.ticker]
              if (editingPick === coin.ticker && pickDraft) {
                return (
                  <div key={coin.ticker} className="px-1.5 py-1 rounded bg-[#111118] border border-indigo-500/40 space-y-1">
                    <select
                      value={pickDraft.action}
                      onChange={e => setPickDraft({ ...pickDraft, action: e.target.value as FocusCoin['action'] })}
                      className={inputCls}
                    >
                      {ACTIONS.map(a => <option key={a} value={a}>{a}</option>)}
                    </select>
                    <textarea
                      value={pickDraft.reasoning}
                      onChange={e => setPickDraft({ ...pickDraft, reasoning: e.target.value })}
                      rows={2}
                      className={`${inputCls} resize-none`}
                    />
                    <input
                      type="number"
                      value={pickDraft.allocation || ''}
                      onChange={e => setPickDraft({ ...pickDraft, allocation: parseFloat(e.target.value) || 0 })}
                      className={inputCls}
                    />
                    <div className="flex items-center gap-1">
                      <button onClick={saveEditPick} className="text-green-500 hover:text-green-400 p-0.5" title="Save"><Check size={11} /></button>
                      <button onClick={() => { setEditingPick(null); setPickDraft(null) }} className="text-[#64748b] hover:text-[#e2e8f0] p-0.5" title="Cancel"><X size={11} /></button>
                      <button onClick={() => { removePick(view, coin.ticker); setEditingPick(null); setPickDraft(null) }} className="text-red-500 hover:text-red-400 p-0.5 ml-auto" title="Remove"><Trash2 size={11} /></button>
                    </div>
                  </div>
                )
              }
              return (
                <div
                  key={coin.ticker}
                  draggable={!editMode}
                  onDragStart={() => coinDrag.onDragStart(idx)}
                  onDragOver={coinDrag.onDragOver}
                  onDrop={() => coinDrag.onDrop(idx)}
                  className="group px-1.5 py-1 rounded bg-[#111118] border border-[#1e1e2a] hover:border-[#2a2a3a] cursor-grab active:cursor-grabbing transition-colors"
                  title={coin.reasoning}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-semibold text-[#e2e8f0]">${coin.ticker}</span>
                    <div className="flex items-center gap-0.5">
                      <span className={`text-[8px] px-1 py-0.5 rounded font-medium ${actionColors[coin.action]}`}>
                        {coin.action}
                      </span>
                      {coach && (
                        <button
                          onClick={e => { e.stopPropagation(); startEditPick(coin) }}
                          className="opacity-0 group-hover:opacity-100 text-[#64748b] hover:text-indigo-400 p-0.5 transition-opacity"
                          title="Edit pick (coaches)"
                        >
                          <Pencil size={9} />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-[9px] text-[#64748b] leading-tight line-clamp-2 mt-0.5">{coin.reasoning}</p>
                  {live && (
                    <div className="flex items-center justify-between mt-0.5">
                      <span className="text-[9px] text-[#c8d0da]">${formatPrice(live.price)}</span>
                      <span className={`text-[9px] ${getChangeColor(live.change24h)}`}>{formatChange(live.change24h)}</span>
                    </div>
                  )}
                  <GrabButton
                    className="mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    quote={{
                      kind: 'pick',
                      title: `$${coin.ticker} — ${coin.action}`,
                      body: coin.reasoning,
                      ticker: coin.ticker,
                      meta: `${view === 'week' ? 'Altcoin picks · this week' : 'Altcoin picks · long term'} · ${coin.allocation}% allocation`,
                    }}
                  />
                </div>
              )
            })}
          </div>
        </div>

        {/* Right: LPs */}
        <div>
          <p className="text-[10px] uppercase tracking-wider text-[#4a4a5a] mb-1 flex items-center gap-1">
            <Layers size={10} className="text-indigo-400" /> LPs
          </p>
          <div className="space-y-1">
            {focusLPs.slice(0, 5).map(lp => (
              <div
                key={lp.name}
                className="group px-1.5 py-1 rounded bg-[#111118] border border-[#1e1e2a] hover:border-[#2a2a3a] transition-colors"
                title={lp.thesis}
              >
                <span className="text-[11px] font-semibold text-[#e2e8f0] block truncate">{lp.name}</span>
                <p className="text-[9px] text-[#64748b] leading-tight line-clamp-2 mt-0.5">{lp.thesis}</p>
                <div className="flex items-center justify-between text-[9px] text-[#4a4a5a] mt-0.5">
                  <span className="truncate">{lp.protocol}</span>
                  <span>{lp.tvl}</span>
                </div>
                <GrabButton
                  className="mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  quote={{
                    kind: 'lp',
                    title: `${lp.name} · ${lp.protocol}`,
                    body: lp.thesis,
                    meta: `${lp.chain} · TVL ${lp.tvl}`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="text-[9px] text-[#3a3a4a] mt-2">
        {view === 'week' ? 'Week view scans the altcoin picks sheet' : 'Long-term view is the core thesis book'} · tap ↻ to refresh
      </p>
    </Section>
  )

  const recentTakesSection = (
    <Section
      key="recentTakes"
      title="Recent Takes"
      collapsed={collapsed.recentTakes}
      onToggle={() => toggleSection('recentTakes')}
      right={
        <div className="flex items-center gap-1">
          {coach && (
            <button
              onClick={() => setShowAddTake(v => !v)}
              className="text-[#64748b] hover:text-green-500 p-0.5 rounded hover:bg-[#16161f] transition-colors"
              title="Add take (coaches)"
            >
              <Plus size={13} />
            </button>
          )}
          <Link href="/alpha" className="text-[#6366f1] text-xs hover:text-indigo-400">
            <TrendingUp size={14} />
          </Link>
        </div>
      }
      {...sectionProps('recentTakes')}
    >
      {/* Add take form (coaches) */}
      {coach && showAddTake && (
        <div className="mb-2 p-2 rounded bg-[#111118] border border-[#1e1e2a] space-y-1.5">
          <div className="grid grid-cols-2 gap-1.5">
            <input
              placeholder="Ticker"
              value={takeDraft.ticker}
              onChange={e => setTakeDraft({ ...takeDraft, ticker: e.target.value.toUpperCase() })}
              className={inputCls}
            />
            <select
              value={takeDraft.type}
              onChange={e => setTakeDraft({ ...takeDraft, type: e.target.value as Take['type'] })}
              className={inputCls}
            >
              {(['pitch', 'position', 'research', 'alpha'] as const).map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <textarea
            placeholder="Take — why, entry, target..."
            value={takeDraft.text}
            onChange={e => setTakeDraft({ ...takeDraft, text: e.target.value })}
            rows={2}
            className={`${inputCls} resize-none`}
          />
          <div className="flex items-center gap-1.5">
            {(['bullish', 'bearish'] as const).map(d => (
              <button
                key={d}
                onClick={() => setTakeDraft({ ...takeDraft, direction: d })}
                className={`text-[10px] px-1.5 py-0.5 rounded ${
                  takeDraft.direction === d
                    ? d === 'bullish' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
                    : 'bg-[#1e1e2a] text-[#64748b]'
                }`}
              >
                {d}
              </button>
            ))}
            <button
              onClick={submitTake}
              disabled={savingTake || !takeDraft.text.trim()}
              className="ml-auto flex items-center gap-0.5 text-[10px] bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 disabled:opacity-40 px-2 py-0.5 rounded"
            >
              {savingTake ? 'Saving…' : 'Post take'}
            </button>
          </div>
          <p className="text-[9px] text-[#3a3a4a]">Price at entry is snapshotted when you post.</p>
        </div>
      )}

      <div className="space-y-1">
        {takeDrag.ordered.map((take, idx) => {
          const takeCoach = coaches.find(c => c.name === take.coach)
          return (
            <div
              key={take.id}
              draggable={!editMode}
              onDragStart={() => takeDrag.onDragStart(idx)}
              onDragOver={takeDrag.onDragOver}
              onDrop={() => takeDrag.onDrop(idx)}
              className="text-xs px-1.5 py-1.5 rounded hover:bg-[#16161f] cursor-grab active:cursor-grabbing group"
            >
              <div className="flex items-center gap-1">
                <GripVertical size={10} className="text-[#2a2a3a] group-hover:text-[#4a4a5a] shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 min-w-0">
                      <span className="font-medium text-[#e2e8f0]">${take.ticker || 'N/A'}</span>
                      {take.bullish && <span className="text-[10px] text-green-500">↑</span>}
                      {take.bearish && <span className="text-[10px] text-red-500">↓</span>}
                      <span className="text-[10px] text-[#64748b]">{takeCoach?.name}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {take.pnlSince !== undefined && (
                        <span className={`text-[10px] font-medium ${take.pnlSince >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                          {take.pnlSince >= 0 ? '+' : ''}{take.pnlSince.toFixed(1)}%
                        </span>
                      )}
                      {coach && (
                        <button
                          onClick={e => { e.stopPropagation(); removeTake(take.id) }}
                          className="opacity-0 group-hover:opacity-100 text-[#64748b] hover:text-red-400 p-0.5 transition-opacity"
                          title="Delete take (coaches)"
                        >
                          <Trash2 size={9} />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-[#4a4a5a]">
                    <span className="truncate">{take.text.slice(0, 56)}…</span>
                    <span className="shrink-0 ml-1">{formatTimeAgo(take.timestamp)}</span>
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    {take.priceAtTake ? (
                      <div className="flex items-center gap-2 text-[9px] text-[#4a4a5a]">
                        <span>@ ${formatPrice(take.priceAtTake)}</span>
                        {take.currentPrice && <span>now ${formatPrice(take.currentPrice)}</span>}
                      </div>
                    ) : <span />}
                    <GrabButton
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      quote={{
                        kind: 'take',
                        title: `${take.coach} on $${take.ticker || 'market'}`,
                        body: take.text,
                        ticker: take.ticker,
                        meta: take.priceAtTake ? `Entry $${formatPrice(take.priceAtTake)} · ${formatTimeAgo(take.timestamp)}` : formatTimeAgo(take.timestamp),
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )

  const sectionMap: Record<LeftSection, ReactNode> = {
    recentTrades: recentTradesSection,
    coaches: coachesSection,
    picks: picksSection,
    recentTakes: recentTakesSection,
  }

  return (
    <div className="w-[320px] min-w-[320px] h-[calc(100vh-48px)] border-r border-[#1e1e2a] flex flex-col bg-[#0a0a0f] overflow-y-auto">
      {settings.left.map(key => sectionMap[key])}
    </div>
  )
}
