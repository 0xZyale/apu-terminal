'use client'

import { watchlist, focusCoins } from '@/lib/data'
import { formatPrice, formatChange, getChangeColor } from '@/lib/utils'
import { searchPrice, fetchLivePrices } from '@/lib/prices'
import { useState, useEffect, useCallback, type ReactNode } from 'react'
import { Search, TrendingUp, TrendingDown, Minus, Plus, X, MessageSquare, Loader2, GripVertical, RefreshCw, Pencil } from 'lucide-react'
import Link from 'next/link'
import type { WatchlistItem } from '@/lib/types'
import SectionShell from '@/components/SectionShell'
import GrabButton from '@/components/GrabButton'
import { useCoach } from '@/lib/store'
import { useSiteSettings, useEditMode, patchSettings, type RightSection } from '@/lib/site'

const sentimentIcons = {
  bullish: <TrendingUp size={10} className="text-green-500" />,
  bearish: <TrendingDown size={10} className="text-red-500" />,
  neutral: <Minus size={10} className="text-yellow-500" />,
}

const sentimentColors = {
  bullish: 'bg-green-500 text-white',
  bearish: 'bg-red-500 text-white',
  neutral: 'bg-yellow-600 text-white',
}

export default function RightSidebar() {
  const coach = useCoach()
  const settings = useSiteSettings()
  const editMode = useEditMode() && Boolean(coach)

  const [search, setSearch] = useState('')
  const [hoveredTicker, setHoveredTicker] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [userWatchlist, setUserWatchlist] = useState<WatchlistItem[]>(watchlist)
  const [addQuery, setAddQuery] = useState('')
  const [searchResults, setSearchResults] = useState<{ ticker: string; name: string; price: number; change24h: number; source: string; contractAddress?: string }[]>([])
  const [searching, setSearching] = useState(false)
  const [showRecent, setShowRecent] = useState(true)
  const [showWatchlist, setShowWatchlist] = useState(true)
  const [showMentions, setShowMentions] = useState(true)
  const [showViews, setShowViews] = useState(true)
  const [editing, setEditing] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [dragSection, setDragSection] = useState<RightSection | null>(null)

  // Debounced search when adding
  useEffect(() => {
    if (!addQuery.trim() || addQuery.length < 1) {
      setSearchResults([])
      return
    }
    const timer = setTimeout(async () => {
      setSearching(true)
      try {
        const results = await searchPrice(addQuery.trim())
        setSearchResults(results)
      } catch {
        setSearchResults([])
      }
      setSearching(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [addQuery])

  const filtered = search
    ? userWatchlist.filter(w => w.ticker.toLowerCase().includes(search.toLowerCase()) || w.name.toLowerCase().includes(search.toLowerCase()))
    : userWatchlist

  const handleRemove = useCallback((ticker: string) => {
    setUserWatchlist(prev => prev.filter(w => w.ticker !== ticker))
  }, [])

  const handleRefreshPrices = useCallback(async () => {
    setRefreshing(true)
    try {
      const tickers = userWatchlist.map(w => w.ticker)
      const live = await fetchLivePrices(tickers)
      setUserWatchlist(prev => prev.map(w => {
        const l = live[w.ticker.toUpperCase()]
        return l && l.price > 0
          ? { ...w, price: l.price, change24h: l.change24h, marketCap: l.marketCap || w.marketCap }
          : w
      }))
    } catch {
      /* ignore */
    }
    setRefreshing(false)
  }, [userWatchlist])

  const handleAddFromSearch = useCallback((result: { ticker: string; name: string; price: number; change24h: number }) => {
    const exists = userWatchlist.find(w => w.ticker.toUpperCase() === result.ticker.toUpperCase())
    if (exists) return
    const newItem: WatchlistItem = {
      ticker: result.ticker.toUpperCase(),
      name: result.name,
      price: result.price,
      change24h: result.change24h || 0,
      mentionCount: 0,
      latestNote: 'Added by user',
      marketCapRank: 999,
      marketCap: '--',
      sentiments: [],
    }
    setUserWatchlist(prev => [...prev, newItem])
    setShowAddForm(false)
    setAddQuery('')
    setSearchResults([])
  }, [userWatchlist])

  const handleManualAdd = useCallback(() => {
    if (!addQuery.trim()) return
    const ticker = addQuery.trim().toUpperCase()
    const exists = userWatchlist.find(w => w.ticker.toUpperCase() === ticker)
    if (exists) {
      setShowAddForm(false)
      setAddQuery('')
      setSearchResults([])
      return
    }
    const newItem: WatchlistItem = {
      ticker,
      name: ticker,
      price: 0,
      change24h: 0,
      mentionCount: 0,
      latestNote: 'Added by user',
      marketCapRank: 999,
      marketCap: '--',
      sentiments: [],
    }
    setUserWatchlist(prev => [...prev, newItem])
    setShowAddForm(false)
    setAddQuery('')
    setSearchResults([])
  }, [addQuery, userWatchlist])

  const onSectionDrop = (target: RightSection) => {
    if (!dragSection || dragSection === target) { setDragSection(null); return }
    const next = settings.right.filter(k => k !== dragSection)
    next.splice(next.indexOf(target), 0, dragSection)
    patchSettings({ right: next })
    setDragSection(null)
  }

  const sectionProps = (key: RightSection) => ({
    editMode,
    dragging: dragSection === key,
    onDragStart: () => setDragSection(key),
    onDragOver: (e: React.DragEvent) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move' },
    onDrop: () => onSectionDrop(key),
  })

  const recentTakesSection = (
    <SectionShell
      key="recentTakes"
      title="Recent Takes"
      collapsed={!showRecent}
      onToggle={() => setShowRecent(v => !v)}
      right={
        <Link href="/alpha" className="text-[#6366f1] text-xs hover:text-indigo-400 flex items-center gap-1">
          <TrendingUp size={12} /> View all
        </Link>
      }
      {...sectionProps('recentTakes')}
    >
      <div className="space-y-1.5">
        {focusCoins.slice(0, 4).map(coin => {
          const actionColors: Record<string, string> = {
            accumulate: 'text-green-500',
            hold: 'text-yellow-500',
            trim: 'text-orange-500',
            sell: 'text-red-500',
          }
          return (
            <div key={coin.ticker} className="flex items-center gap-1 text-xs px-2 py-1.5 rounded hover:bg-[#16161f] cursor-pointer group">
              <GripVertical size={10} className="text-[#2a2a3a] opacity-0 group-hover:opacity-100 shrink-0 transition-opacity" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="font-medium text-[#e2e8f0]">${coin.ticker}</span>
                    <span className={`text-[10px] font-medium ${actionColors[coin.action]}`}>
                      {coin.action}
                    </span>
                  </div>
                  <span className="text-[#64748b]">{coin.allocation}%</span>
                </div>
                <p className="text-[10px] text-[#4a4a5a] mt-0.5 truncate">{coin.reasoning}</p>
              </div>
            </div>
          )
        })}
      </div>
    </SectionShell>
  )

  const watchlistSection = (
    <SectionShell
      key="watchlist"
      title={<>Watchlist <span className="text-[10px] font-normal">({userWatchlist.length})</span></>}
      collapsed={!showWatchlist}
      onToggle={() => setShowWatchlist(v => !v)}
      right={
        <div className="flex items-center gap-0.5">
          <button
            onClick={handleRefreshPrices}
            className="text-[#64748b] hover:text-indigo-400 p-1 rounded hover:bg-[#16161f] transition-colors"
            title="Refresh live prices (Binance / CoinGecko)"
          >
            <RefreshCw size={12} className={refreshing ? 'animate-spin text-indigo-400' : ''} />
          </button>
          <button
            onClick={() => setEditing(!editing)}
            className={`p-1 rounded transition-colors ${editing ? 'text-indigo-400 bg-indigo-600/20' : 'text-[#64748b] hover:text-[#e2e8f0] hover:bg-[#16161f]'}`}
            title={editing ? 'Done editing' : 'Edit watchlist'}
          >
            <Pencil size={12} />
          </button>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="text-[#64748b] hover:text-green-500 p-1 rounded hover:bg-[#16161f] transition-colors"
            title="Add coin"
          >
            <Plus size={14} />
          </button>
        </div>
      }
      className="flex-1"
      {...sectionProps('watchlist')}
    >
      {/* Add coin form - always accessible */}
      {showAddForm && (
        <div className="mb-2 p-2 rounded bg-[#111118] border border-[#1e1e2a]">
          <div className="flex items-center gap-1 mb-1">
            <div className="relative flex-1">
              <Search size={10} className="absolute left-2 top-1/2 -translate-y-1/2 text-[#4a4a5a]" />
              <input
                type="text"
                placeholder="Search name, ticker, or contract..."
                value={addQuery}
                onChange={e => setAddQuery(e.target.value)}
                className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded pl-6 pr-2 py-1 text-xs text-[#e2e8f0] placeholder-[#4a4a5a] focus:outline-none focus:border-indigo-500"
                autoFocus
              />
              {searching && <Loader2 size={10} className="absolute right-2 top-1/2 -translate-y-1/2 text-indigo-400 animate-spin" />}
            </div>
            <button onClick={() => { setShowAddForm(false); setAddQuery(''); setSearchResults([]) }} className="text-[#64748b] hover:text-[#e2e8f0]">
              <X size={12} />
            </button>
          </div>

          {/* Search results */}
          {searchResults.length > 0 && (
            <div className="space-y-0.5 mb-1 max-h-[200px] overflow-y-auto">
              {searchResults.map((r, i) => (
                <button
                  key={`${r.ticker}-${i}`}
                  onClick={() => handleAddFromSearch(r)}
                  className="w-full flex items-center justify-between px-2 py-1 rounded hover:bg-[#16161f] transition-colors text-xs"
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Plus size={10} className="text-green-500 shrink-0" />
                    <span className="font-medium text-[#e2e8f0]">${r.ticker}</span>
                    <span className="text-[#64748b] truncate">{r.name}</span>
                    {r.contractAddress && (
                      <span className="text-[10px] text-[#4a4a5a] font-mono truncate max-w-[80px]">
                        {r.contractAddress.slice(0, 8)}...
                      </span>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[#e2e8f0]">${formatPrice(r.price)}</div>
                    <div className={`text-[10px] ${r.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {formatChange(r.change24h)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {searchResults.length === 0 && addQuery.trim() && !searching && (
            <div className="text-center py-2">
              <p className="text-[10px] text-[#64748b]">No results from CoinGecko or DexScreener</p>
              <button
                onClick={handleManualAdd}
                className="text-xs text-indigo-400 hover:text-indigo-300 mt-1"
              >
                Add &ldquo;{addQuery.trim().toUpperCase()}&rdquo; manually
              </button>
            </div>
          )}

          <p className="text-[10px] text-[#4a4a5a] mt-1">
            Live prices from Binance, CoinGecko &amp; DexScreener. Enter name, ticker, or contract address.
          </p>
        </div>
      )}

      {/* Search */}
      <div className="relative mb-2">
        <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#4a4a5a]" />
        <input
          type="text"
          placeholder="Filter watchlist..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-[#111118] border border-[#1e1e2a] rounded-md pl-7 pr-2 py-1 text-xs text-[#e2e8f0] placeholder-[#4a4a5a] focus:outline-none focus:border-indigo-500"
        />
      </div>

      <div className="space-y-0.5 relative">
        {filtered.map(item => {
          return (
            <div
              key={item.ticker}
              className="relative group"
              onMouseEnter={() => setHoveredTicker(item.ticker)}
              onMouseLeave={() => setHoveredTicker(null)}
            >
              <div className="flex items-center justify-between px-2 py-1.5 rounded hover:bg-[#16161f] cursor-pointer text-xs">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <span className="text-[10px] text-[#4a4a5a] w-4 shrink-0">#{item.marketCapRank}</span>
                  <div className="min-w-0">
                    <span className="font-medium text-[#e2e8f0]">${item.ticker}</span>
                    {item.mentionCount > 0 && (
                      <span className="text-[10px] text-[#64748b] ml-1">{item.mentionCount}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <div className="text-right">
                    <div className="text-[#e2e8f0]">${formatPrice(item.price)}</div>
                    <div className={`text-[10px] ${getChangeColor(item.change24h)}`}>
                      {formatChange(item.change24h)}
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleRemove(item.ticker) }}
                    className={`${editing ? 'opacity-100' : 'opacity-0 pointer-events-none'} text-red-500 hover:text-red-400 transition-opacity ml-1 p-0.5 rounded hover:bg-red-500/10`}
                    title="Remove from watchlist"
                  >
                    <X size={10} />
                  </button>
                </div>
              </div>

              {/* Hover Sentiment Popover */}
              {hoveredTicker === item.ticker && (
                <div className="absolute left-0 right-0 z-50 bg-[#1a1a28] border border-[#2a2a3a] rounded-lg p-3 shadow-xl mt-0.5"
                  style={{ top: '100%' }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">${item.ticker}</span>
                    <span className="text-[10px] text-[#64748b]">{item.name}</span>
                  </div>
                  {item.price > 0 && (
                    <div className="flex items-center gap-3 mb-2 text-xs">
                      <span>${formatPrice(item.price)}</span>
                      <span className={getChangeColor(item.change24h)}>{formatChange(item.change24h)}</span>
                      {item.marketCap !== '--' && <span className="text-[#64748b]">{item.marketCap}</span>}
                    </div>
                  )}
                  <div className="text-[10px] text-[#4a4a5a] mb-2">{item.latestNote}</div>
                  {item.sentiments.length > 0 ? (
                    <div className="space-y-1.5">
                      <p className="text-[10px] text-[#64748b] font-semibold uppercase tracking-wider">Coach Sentiment</p>
                      {item.sentiments.map((s, i) => (
                        <div key={i} className={`text-xs p-2 rounded ${s.sentiment === 'bullish' ? 'bg-green-500/10' : s.sentiment === 'bearish' ? 'bg-red-500/10' : 'bg-yellow-500/10'}`}>
                          <div className="flex items-center justify-between mb-0.5">
                            <div className="flex items-center gap-1">
                              <span className="font-medium text-[#e2e8f0]">{s.coach}</span>
                              <span className={`inline-flex items-center gap-0.5 px-1 rounded text-[10px] ${sentimentColors[s.sentiment]}`}>
                                {sentimentIcons[s.sentiment]} {s.sentiment}
                              </span>
                            </div>
                          </div>
                          <p className="text-[#64748b] leading-relaxed">{s.reasoning}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <p className="text-xs text-[#64748b]">No coach sentiment yet</p>
                      <button className="flex items-center gap-1 text-xs bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 px-2 py-1 rounded transition-colors w-full justify-center">
                        <MessageSquare size={10} />
                        Request take from coaches
                      </button>
                    </div>
                  )}
                  <div className="mt-2 pt-2 border-t border-[#1e1e2a] flex items-center justify-between">
                    <span className="text-[10px] text-[#4a4a5a]">{item.name}</span>
                    <GrabButton
                      quote={{
                        kind: 'watchlist',
                        title: `$${item.ticker} · ${item.name}`,
                        body: item.latestNote,
                        ticker: item.ticker,
                        meta: item.price > 0 ? `$${formatPrice(item.price)} · ${formatChange(item.change24h)}` : undefined,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </SectionShell>
  )

  const socialMentionsSection = (
    <SectionShell
      key="socialMentions"
      title="Social Mentions"
      collapsed={!showMentions}
      onToggle={() => setShowMentions(v => !v)}
      {...sectionProps('socialMentions')}
    >
      <div className="space-y-1">
        {[
          { ticker: 'VVV', count: 231 },
          { ticker: 'NVDA', count: 498 },
          { ticker: 'BTC', count: 174 },
          { ticker: 'HYPE', count: 107 },
          { ticker: 'ZEC', count: 96 },
          { ticker: 'GOOGL', count: 90 },
          { ticker: 'NBIS', count: 45 },
          { ticker: 'ANT', count: 42 },
          { ticker: 'BOT', count: 34 },
          { ticker: 'TSLA', count: 27 },
        ].map(m => (
          <div key={m.ticker} className="flex items-center justify-between px-2 py-1 text-xs text-[#64748b] hover:bg-[#16161f] rounded">
            <span>${m.ticker}</span>
            <span>{m.count} mentions</span>
          </div>
        ))}
      </div>
    </SectionShell>
  )

  const marketViewsSection = (
    <SectionShell
      key="marketViews"
      title="Market Views Today"
      collapsed={!showViews}
      onToggle={() => setShowViews(v => !v)}
      {...sectionProps('marketViews')}
    >
      <div className="space-y-2 text-xs text-[#64748b]">
        <p>• Kyle expected more time-capitulation in equities, no rush to bid</p>
        <p>• Long-biased made the most money, then long-short, then short-only</p>
        <p>• Buffett going to cash in crises cited as lesson for capital preservation</p>
      </div>
      <p className="text-[10px] text-[#4a4a5a] mt-3">From 30 Nov 2026</p>
    </SectionShell>
  )

  const sectionMap: Record<RightSection, ReactNode> = {
    recentTakes: recentTakesSection,
    watchlist: watchlistSection,
    socialMentions: socialMentionsSection,
    marketViews: marketViewsSection,
  }

  return (
    <div className="w-[300px] min-w-[300px] h-[calc(100vh-48px)] border-l border-[#1e1e2a] flex flex-col bg-[#0a0a0f] overflow-y-auto">
      {settings.right.map(key => sectionMap[key])}
    </div>
  )
}
