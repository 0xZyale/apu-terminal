'use client'

import { watchlist, focusCoins, positions, coaches } from '@/lib/data'
import { formatPrice, formatChange, getChangeColor, formatUSD } from '@/lib/utils'
import { useState } from 'react'
import { Edit3, Search, TrendingUp, TrendingDown, Minus, Plus, X, MessageSquare, ExternalLink, Trash2 } from 'lucide-react'
import Link from 'next/link'
import type { WatchlistItem } from '@/lib/types'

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
  const [search, setSearch] = useState('')
  const [hoveredTicker, setHoveredTicker] = useState<string | null>(null)
  const [editing, setEditing] = useState(false)
  const [userWatchlist, setUserWatchlist] = useState<WatchlistItem[]>(watchlist)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newTicker, setNewTicker] = useState('')
  const [newName, setNewName] = useState('')
  const [newPrice, setNewPrice] = useState('')

  const filtered = search
    ? userWatchlist.filter(w => w.ticker.toLowerCase().includes(search.toLowerCase()) || w.name.toLowerCase().includes(search.toLowerCase()))
    : userWatchlist

  const handleRemove = (ticker: string) => {
    setUserWatchlist(prev => prev.filter(w => w.ticker !== ticker))
  }

  const handleAdd = () => {
    if (!newTicker.trim()) return
    const exists = userWatchlist.find(w => w.ticker.toUpperCase() === newTicker.trim().toUpperCase())
    if (exists) {
      setShowAddForm(false)
      setNewTicker('')
      setNewName('')
      setNewPrice('')
      return
    }
    const newItem: WatchlistItem = {
      ticker: newTicker.trim().toUpperCase(),
      name: newName.trim() || newTicker.trim().toUpperCase(),
      price: parseFloat(newPrice) || 0,
      change24h: 0,
      mentionCount: 0,
      latestNote: 'Added by user',
      marketCapRank: 999,
      marketCap: '--',
      sentiments: [],
    }
    setUserWatchlist(prev => [...prev, newItem])
    setShowAddForm(false)
    setNewTicker('')
    setNewName('')
    setNewPrice('')
  }

  return (
    <div className="w-[300px] min-w-[300px] h-[calc(100vh-48px)] border-l border-[#1e1e2a] flex flex-col bg-[#0a0a0f] overflow-y-auto">
      {/* Recent Takes */}
      <div className="p-3 border-b border-[#1e1e2a]">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">Recent Takes</h3>
          <Link href="/alpha" className="text-[#6366f1] text-xs hover:text-indigo-400 flex items-center gap-1">
            <TrendingUp size={12} /> View all
          </Link>
        </div>
        <div className="space-y-1.5">
          {focusCoins.slice(0, 4).map(coin => {
            const actionColors: Record<string, string> = {
              accumulate: 'text-green-500',
              hold: 'text-yellow-500',
              trim: 'text-orange-500',
              sell: 'text-red-500',
            }
            return (
              <div key={coin.ticker} className="text-xs px-2 py-1.5 rounded hover:bg-[#16161f] cursor-pointer">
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
            )
          })}
        </div>
      </div>

      {/* Watchlist */}
      <div className="p-3 border-b border-[#1e1e2a] flex-1">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
            Watchlist <span className="text-[10px] font-normal">({userWatchlist.length})</span>
          </h3>
          <div className="flex items-center gap-1">
            {editing && (
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="text-[#64748b] hover:text-green-500 mr-1"
                title="Add coin"
              >
                <Plus size={14} />
              </button>
            )}
            <button
              onClick={() => setEditing(!editing)}
              className={`${editing ? 'text-indigo-400' : 'text-[#64748b] hover:text-[#e2e8f0]'}`}
              title={editing ? 'Done editing' : 'Edit watchlist'}
            >
              {editing ? <span className="text-xs font-medium">Done</span> : <Edit3 size={14} />}
            </button>
          </div>
        </div>

        {/* Add coin form */}
        {showAddForm && editing && (
          <div className="mb-2 p-2 rounded bg-[#111118] border border-[#1e1e2a]">
            <input
              type="text"
              placeholder="Ticker (e.g. BTC)"
              value={newTicker}
              onChange={e => setNewTicker(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded px-2 py-1 text-xs text-[#e2e8f0] placeholder-[#4a4a5a] focus:outline-none focus:border-indigo-500 mb-1"
            />
            <input
              type="text"
              placeholder="Full name (optional)"
              value={newName}
              onChange={e => setNewName(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded px-2 py-1 text-xs text-[#e2e8f0] placeholder-[#4a4a5a] focus:outline-none focus:border-indigo-500 mb-1"
            />
            <input
              type="text"
              placeholder="Price (optional)"
              value={newPrice}
              onChange={e => setNewPrice(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded px-2 py-1 text-xs text-[#e2e8f0] placeholder-[#4a4a5a] focus:outline-none focus:border-indigo-500 mb-1"
            />
            <div className="flex gap-1">
              <button
                onClick={handleAdd}
                className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs py-1 rounded transition-colors"
              >
                Add
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-xs text-[#64748b] hover:text-[#e2e8f0] py-1 px-2"
              >
                Cancel
              </button>
            </div>
            <p className="text-[10px] text-[#4a4a5a] mt-1">
              Enter ticker manually. Auto-fetch from CoinGecko/CMC coming soon.
            </p>
          </div>
        )}

        {/* Search */}
        <div className="relative mb-2">
          <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#4a4a5a]" />
          <input
            type="text"
            placeholder="Filter ticker..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#111118] border border-[#1e1e2a] rounded-md pl-7 pr-2 py-1 text-xs text-[#e2e8f0] placeholder-[#4a4a5a] focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="space-y-0.5 relative">
          {filtered.map(item => {
            const hasSentiments = item.sentiments.length > 0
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
                    {editing && (
                      <button
                        onClick={(e) => { e.stopPropagation(); handleRemove(item.ticker) }}
                        className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-400 transition-opacity ml-auto"
                      >
                        <X size={10} />
                      </button>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[#e2e8f0]">${formatPrice(item.price)}</div>
                    <div className={`text-[10px] ${getChangeColor(item.change24h)}`}>
                      {formatChange(item.change24h)}
                    </div>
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
                        <button
                          onClick={() => {
                            setHoveredTicker(null)
                            // Will open coach request UI
                          }}
                          className="flex items-center gap-1 text-xs bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 px-2 py-1 rounded transition-colors w-full justify-center"
                        >
                          <MessageSquare size={10} />
                          Request take from coaches
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Social Mentions */}
      <div className="p-3 border-b border-[#1e1e2a]">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b] mb-2">Social Mentions</h3>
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
      </div>

      {/* Market Views Today */}
      <div className="p-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b] mb-2">Market Views Today</h3>
        <div className="space-y-2 text-xs text-[#64748b]">
          <p>• Kyle expected more time-capitulation in equities, no rush to bid</p>
          <p>• Long-biased made the most money, then long-short, then short-only</p>
          <p>• Buffett going to cash in crises cited as lesson for capital preservation</p>
        </div>
        <p className="text-[10px] text-[#4a4a5a] mt-3">From 30 Nov 2026</p>
      </div>
    </div>
  )
}