'use client'

import { coaches, positions, focusCoins, focusLPs, takes } from '@/lib/data'
import { formatPrice, formatChange, formatUSD, getChangeColor, formatTimeAgo } from '@/lib/utils'
import { fetchLivePrices } from '@/lib/prices'
import Link from 'next/link'
import { useState, useCallback } from 'react'
import { Plus, TrendingUp, TrendingDown, Minus, Wallet, Target, Layers, ChevronDown, ChevronUp, GripVertical, RefreshCw } from 'lucide-react'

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

// Generic drag-reorder helper
function useReorder<T extends { id?: string; name?: string; ticker?: string }>(initial: T[], keyOf: (t: T) => string) {
  const [order, setOrder] = useState<string[]>(initial.map(keyOf))
  const [dragIdx, setDragIdx] = useState<number | null>(null)

  const onDragStart = (idx: number) => setDragIdx(idx)
  const onDragOver = (e: React.DragEvent) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move' }
  const onDrop = (idx: number) => {
    if (dragIdx === null || dragIdx === idx) { setDragIdx(null); return }
    setOrder(prev => {
      const next = [...prev]
      const [moved] = next.splice(dragIdx, 1)
      next.splice(idx, 0, moved)
      return next
    })
    setDragIdx(null)
  }

  const ordered = order
    .map(k => initial.find(t => keyOf(t) === k))
    .filter((t): t is T => Boolean(t))

  return { ordered, onDragStart, onDragOver, onDrop }
}

export default function LeftSidebar() {
  const [selectedCoach, setSelectedCoach] = useState<string | null>(null)
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({
    coaches: false,
    picks: false,
    recentTakes: false,
  })
  const [livePrices, setLivePrices] = useState<Record<string, { price: number; change24h: number }>>({})
  const [refreshing, setRefreshing] = useState(false)

  const toggleSection = (section: string) =>
    setCollapsed(prev => ({ ...prev, [section]: !prev[section] }))

  const coachDrag = useReorder(coaches, c => c.name)
  const coinDrag = useReorder(focusCoins, c => c.ticker)
  const takeDrag = useReorder(takes.slice(0, 5), t => t.id)

  const handleRefreshPicks = useCallback(async () => {
    setRefreshing(true)
    try {
      const live = await fetchLivePrices(focusCoins.map(c => c.ticker))
      const map: Record<string, { price: number; change24h: number }> = {}
      for (const [k, v] of Object.entries(live)) map[k] = { price: v.price, change24h: v.change24h }
      setLivePrices(map)
    } catch { /* ignore */ }
    setRefreshing(false)
  }, [])

  const coachPositions = coachDrag.ordered.map(c => ({
    ...c,
    positions: positions.filter(p => p.coach === c.name),
    totalPnl: positions
      .filter(p => p.coach === c.name && p.side !== 'closed')
      .reduce((sum, p) => sum + p.pnl, 0),
  }))

  return (
    <div className="w-[320px] min-w-[320px] h-[calc(100vh-48px)] border-r border-[#1e1e2a] flex flex-col bg-[#0a0a0f] overflow-y-auto">
      {/* Coaches */}
      <div className="p-3 border-b border-[#1e1e2a]">
        <div className="flex items-center justify-between mb-2">
          <button onClick={() => toggleSection('coaches')} className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#64748b] hover:text-[#e2e8f0]">
            Coaches
            {collapsed.coaches ? <ChevronDown size={12} /> : <ChevronUp size={12} />}
          </button>
          <Link href="/positions" className="text-[#6366f1] hover:text-indigo-400">
            <Plus size={14} />
          </Link>
        </div>
        {!collapsed.coaches && (
          <div className="space-y-1">
            {coachPositions.map((coach, idx) => {
              const s = coach.stats
              return (
                <div
                  key={coach.name}
                  draggable
                  onDragStart={() => coachDrag.onDragStart(idx)}
                  onDragOver={coachDrag.onDragOver}
                  onDrop={() => coachDrag.onDrop(idx)}
                  className="group"
                >
                  <div
                    className="flex items-center justify-between px-1 py-1.5 rounded-md hover:bg-[#16161f] transition-colors cursor-pointer"
                    onClick={() => setSelectedCoach(selectedCoach === coach.name ? null : coach.name)}
                  >
                    <div className="flex items-center gap-1.5">
                      <GripVertical size={10} className="text-[#2a2a3a] group-hover:text-[#4a4a5a] cursor-grab shrink-0" />
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${coach.active ? 'bg-indigo-600' : 'bg-[#2a2a3a]'}`}>
                        {coach.avatar}
                      </div>
                      <span className={`text-sm ${coach.active ? 'text-[#e2e8f0]' : 'text-[#64748b]'}`}>{coach.name}</span>
                      {coach.active && <span className="w-1.5 h-1.5 rounded-full bg-green-500 live-dot" />}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-medium ${s.portfolioChange24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {s.portfolioChange24h >= 0 ? '+' : ''}{s.portfolioChange24h.toFixed(1)}%
                      </span>
                      <TrendingUp size={12} className={s.portfolioChange24h >= 0 ? 'text-green-500' : 'text-red-500'} />
                    </div>
                  </div>

                  {selectedCoach === coach.name && (
                    <div className="px-2 pb-1.5 space-y-1.5">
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
                      {coach.sentiments.slice(0, 3).map(sent => {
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
        )}
      </div>

      {/* Picks of the Month — coins left, LPs right */}
      <div className="p-3 border-b border-[#1e1e2a]">
        <div className="flex items-center justify-between mb-2">
          <button onClick={() => toggleSection('picks')} className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#64748b] hover:text-[#e2e8f0]">
            Picks of the Month
            {collapsed.picks ? <ChevronDown size={12} /> : <ChevronUp size={12} />}
          </button>
          <button
            onClick={handleRefreshPicks}
            className="text-[#64748b] hover:text-indigo-400 p-1 rounded hover:bg-[#16161f] transition-colors"
            title="Refresh from altcoin & DeFi pick sheets"
          >
            <RefreshCw size={12} className={refreshing ? 'animate-spin text-indigo-400' : ''} />
          </button>
        </div>
        {!collapsed.picks && (
          <div className="grid grid-cols-2 gap-2">
            {/* Left: coins to accumulate */}
            <div>
              <p className="text-[10px] uppercase tracking-wider text-[#4a4a5a] mb-1 flex items-center gap-1">
                <TrendingUp size={10} className="text-green-500" /> Coins
              </p>
              <div className="space-y-1">
                {coinDrag.ordered.map((coin, idx) => {
                  const live = livePrices[coin.ticker]
                  return (
                    <div
                      key={coin.ticker}
                      draggable
                      onDragStart={() => coinDrag.onDragStart(idx)}
                      onDragOver={coinDrag.onDragOver}
                      onDrop={() => coinDrag.onDrop(idx)}
                      className="px-1.5 py-1 rounded bg-[#111118] border border-[#1e1e2a] hover:border-[#2a2a3a] cursor-grab active:cursor-grabbing transition-colors"
                      title={coin.reasoning}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-semibold text-[#e2e8f0]">${coin.ticker}</span>
                        <span className={`text-[8px] px-1 py-0.5 rounded font-medium ${actionColors[coin.action]}`}>
                          {coin.action}
                        </span>
                      </div>
                      <p className="text-[9px] text-[#64748b] leading-tight line-clamp-2 mt-0.5">{coin.reasoning}</p>
                      {live && (
                        <div className="flex items-center justify-between mt-0.5">
                          <span className="text-[9px] text-[#c8d0da]">${formatPrice(live.price)}</span>
                          <span className={`text-[9px] ${getChangeColor(live.change24h)}`}>{formatChange(live.change24h)}</span>
                        </div>
                      )}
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
                    className="px-1.5 py-1 rounded bg-[#111118] border border-[#1e1e2a] hover:border-[#2a2a3a] transition-colors"
                    title={lp.thesis}
                  >
                    <span className="text-[11px] font-semibold text-[#e2e8f0] block truncate">{lp.name}</span>
                    <p className="text-[9px] text-[#64748b] leading-tight line-clamp-2 mt-0.5">{lp.thesis}</p>
                    <div className="flex items-center justify-between text-[9px] text-[#4a4a5a] mt-0.5">
                      <span className="truncate">{lp.protocol}</span>
                      <span>{lp.tvl}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        <p className="text-[9px] text-[#3a3a4a] mt-2">Synced from altcoin &amp; DeFi pick sheets · tap ↻ to refresh</p>
      </div>

      {/* Recent Takes (draggable) */}
      <div className="p-3 border-b border-[#1e1e2a] flex-1">
        <div className="flex items-center justify-between mb-2">
          <button onClick={() => toggleSection('recentTakes')} className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#64748b] hover:text-[#e2e8f0]">
            Recent Takes
            {collapsed.recentTakes ? <ChevronDown size={12} /> : <ChevronUp size={12} />}
          </button>
          <Link href="/alpha" className="text-[#6366f1] text-xs hover:text-indigo-400">
            <TrendingUp size={14} />
          </Link>
        </div>
        {!collapsed.recentTakes && (
          <div className="space-y-1">
            {takeDrag.ordered.map((take, idx) => {
              const coach = coaches.find(c => c.name === take.coach)
              return (
                <div
                  key={take.id}
                  draggable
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
                          <span className="text-[10px] text-[#64748b]">{coach?.name}</span>
                        </div>
                        {take.pnlSince !== undefined && (
                          <span className={`text-[10px] font-medium ${take.pnlSince >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {take.pnlSince >= 0 ? '+' : ''}{take.pnlSince.toFixed(1)}%
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-[#4a4a5a]">
                        <span className="truncate">{take.text.slice(0, 56)}…</span>
                        <span className="shrink-0 ml-1">{formatTimeAgo(take.timestamp)}</span>
                      </div>
                      {take.priceAtTake && (
                        <div className="flex items-center gap-2 text-[9px] text-[#4a4a5a] mt-0.5">
                          <span>@ ${formatPrice(take.priceAtTake)}</span>
                          {take.currentPrice && <span>now ${formatPrice(take.currentPrice)}</span>}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}