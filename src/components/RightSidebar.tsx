'use client'

import { watchlist } from '@/lib/data'
import { formatPrice, formatChange, getChangeColor } from '@/lib/utils'
import { useState } from 'react'
import { Edit3, Search, TrendingUp, TrendingDown, Minus } from 'lucide-react'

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
  const [showTop100, setShowTop100] = useState(true)

  const filtered = search
    ? watchlist.filter(w => w.ticker.toLowerCase().includes(search.toLowerCase()) || w.name.toLowerCase().includes(search.toLowerCase()))
    : watchlist

  const displayed = showTop100 ? filtered : filtered.slice(0, 13)

  return (
    <div className="w-[300px] min-w-[300px] h-[calc(100vh-48px)] border-l border-[#1e1e2a] flex flex-col bg-[#0a0a0f] overflow-y-auto">
      {/* Search */}
      <div className="p-3 border-b border-[#1e1e2a]">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4a4a5a]" />
          <input
            type="text"
            placeholder="Search ticker..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#111118] border border-[#1e1e2a] rounded-md pl-8 pr-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#4a4a5a] focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Watchlist */}
      <div className="p-3 border-b border-[#1e1e2a] flex-1">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
            Watchlist <span className="text-[10px] font-normal">({showTop100 ? 'Top 100' : 'Watchlist'})</span>
          </h3>
          <button
            onClick={() => setShowTop100(!showTop100)}
            className="text-[#64748b] hover:text-[#e2e8f0]"
            title="Toggle top 100 view"
          >
            <Edit3 size={14} />
          </button>
        </div>
        <div className="space-y-0.5 relative">
          {displayed.map(item => {
            const hasSentiments = item.sentiments.length > 0
            return (
              <div
                key={item.ticker}
                className="relative"
                onMouseEnter={() => setHoveredTicker(item.ticker)}
                onMouseLeave={() => setHoveredTicker(null)}
              >
                <div className="flex items-center justify-between px-2 py-1.5 rounded hover:bg-[#16161f] cursor-pointer text-sm group">
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <span className="text-[10px] text-[#4a4a5a] w-4 shrink-0">#{item.marketCapRank}</span>
                    <div className="min-w-0">
                      <span className="font-medium text-[#e2e8f0]">${item.ticker}</span>
                      <span className="text-[10px] text-[#64748b] ml-1">{item.mentionCount}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[#e2e8f0] text-xs">${formatPrice(item.price)}</div>
                    <div className={`text-[10px] ${getChangeColor(item.change24h)}`}>
                      {formatChange(item.change24h)}
                    </div>
                  </div>
                </div>

                {/* Hover Sentiment Popover */}
                {hoveredTicker === item.ticker && hasSentiments && (
                  <div className="absolute left-0 right-0 z-50 bg-[#1a1a28] border border-[#2a2a3a] rounded-lg p-3 shadow-xl mt-0.5"
                    style={{ top: '100%' }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">${item.ticker}</span>
                      <span className="text-[10px] text-[#64748b]">{item.name}</span>
                    </div>
                    <div className="text-[10px] text-[#4a4a5a] mb-2">{item.latestNote}</div>
                    {item.sentiments.length > 0 && (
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
                    )}
                    {item.sentiments.length === 0 && (
                      <p className="text-xs text-[#64748b]">No coach sentiment yet</p>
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

      {/* Market Views */}
      <div className="p-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b] mb-2">Market Views Today</h3>
        <div className="space-y-2 text-xs text-[#64748b]">
          <p>• Kyle expected more time-capitulation in equities, no rush to bid</p>
          <p>• Long-biased made the most money, then long-short, then short-only</p>
          <p>• Buffett going to cash in crises cited as lesson for capital preservation</p>
        </div>
        <p className="text-[10px] text-[#4a4a5a] mt-3">From 30 Nov 2026</p>
      </div>

      <div className="mt-auto p-3 border-t border-[#1e1e2a]">
        <a
          href="/report"
          className="block text-center text-xs text-[#6366f1] hover:text-indigo-400 py-2"
        >
          Found an issue? Report it →
        </a>
      </div>
    </div>
  )
}