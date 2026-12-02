'use client'

import LeftSidebar from '@/components/LeftSidebar'
import RightSidebar from '@/components/RightSidebar'
import { coaches, alphaItems } from '@/lib/data'
import { formatTimeAgo } from '@/lib/utils'
import { TrendingUp, TrendingDown, Minus, MessageSquare, Search, Tag, X, Flame } from 'lucide-react'
import { useState, useMemo } from 'react'
import GrabButton from '@/components/GrabButton'
import TickerText from '@/components/TickerText'
import type { AlphaItem } from '@/lib/types'

const dirStyles: Record<AlphaItem['direction'], { label: string; cls: string; icon: typeof TrendingUp }> = {
  bullish: { label: 'Bullish', cls: 'bg-green-500/20 text-green-400', icon: TrendingUp },
  bearish: { label: 'Bearish', cls: 'bg-red-500/20 text-red-400', icon: TrendingDown },
  neutral: { label: 'Neutral', cls: 'bg-yellow-500/20 text-yellow-400', icon: Minus },
}

export default function AlphaPage() {
  const [search, setSearch] = useState('')
  const [source, setSource] = useState<'apu' | 'all'>('apu')
  const [direction, setDirection] = useState<'all' | AlphaItem['direction']>('all')
  const [theme, setTheme] = useState<string | null>(null)

  const sourceItems = useMemo(
    () => (source === 'apu' ? alphaItems.filter(a => a.source === 'apu') : alphaItems),
    [source]
  )

  // Trending: most-mentioned tickers split by direction, from the current source.
  const trending = useMemo(() => {
    const bull: Record<string, number> = {}
    const bear: Record<string, number> = {}
    for (const a of sourceItems) {
      if (!a.ticker) continue
      if (a.direction === 'bullish') bull[a.ticker] = (bull[a.ticker] || 0) + 1
      if (a.direction === 'bearish') bear[a.ticker] = (bear[a.ticker] || 0) + 1
    }
    const top = (o: Record<string, number>) =>
      Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 5)
    return { bull: top(bull), bear: top(bear) }
  }, [sourceItems])

  const themes = useMemo(() => {
    const set = new Set(sourceItems.map(a => a.theme))
    return Array.from(set)
  }, [sourceItems])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return sourceItems
      .filter(a => {
        if (direction !== 'all' && a.direction !== direction) return false
        if (theme && a.theme !== theme) return false
        if (q) {
          const hay = `${a.text} ${a.ticker || ''} ${a.coach} ${a.theme} ${a.channel}`.toLowerCase()
          if (!hay.includes(q)) return false
        }
        return true
      })
      .sort((a, b) => b.timestamp - a.timestamp)
  }, [sourceItems, direction, theme, search])

  return (
    <div className="flex h-[calc(100vh-48px)]">
      <LeftSidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 border-b border-[#1e1e2a] space-y-3">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold">Alpha</h1>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b]" />
              <input
                type="text"
                placeholder="Search a token or theme…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-52 bg-[#111118] border border-[#1e1e2a] rounded-md pl-8 pr-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Source filter — APU only by default */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-wider text-[#4a4a5a]">Source</span>
            <div className="flex items-center rounded-md border border-[#1e1e2a] overflow-hidden">
              <button
                onClick={() => setSource('apu')}
                className={`px-3 py-1 text-xs transition-colors ${
                  source === 'apu' ? 'bg-indigo-600/25 text-indigo-300' : 'bg-[#111118] text-[#64748b] hover:text-[#e2e8f0]'
                }`}
              >
                APU only
              </button>
              <button
                onClick={() => setSource('all')}
                className={`px-3 py-1 text-xs border-l border-[#1e1e2a] transition-colors ${
                  source === 'all' ? 'bg-indigo-600/25 text-indigo-300' : 'bg-[#111118] text-[#64748b] hover:text-[#e2e8f0]'
                }`}
              >
                All sources
              </button>
            </div>
            <span className="text-[10px] text-[#3a3a4a]">
              {source === 'apu' ? 'coach takes from Slack Market Research & Skool' : 'includes outside news'}
            </span>
          </div>

          {/* Trending */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-green-500/5 border border-green-500/15 p-2">
              <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-green-500 font-semibold mb-1">
                <Flame size={10} /> Trending bullish
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {trending.bull.length === 0 && <span className="text-[10px] text-[#4a4a5a]">—</span>}
                {trending.bull.map(([t, n]) => (
                  <button
                    key={t}
                    onClick={() => setSearch(t)}
                    className="text-[11px] bg-green-500/10 text-green-300 hover:bg-green-500/20 px-1.5 py-0.5 rounded font-medium"
                    title={`${n} bullish call${n > 1 ? 's' : ''}`}
                  >
                    ${t} <span className="text-green-500/70">{n}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-lg bg-red-500/5 border border-red-500/15 p-2">
              <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-red-400 font-semibold mb-1">
                <Flame size={10} /> Trending bearish
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {trending.bear.length === 0 && <span className="text-[10px] text-[#4a4a5a]">—</span>}
                {trending.bear.map(([t, n]) => (
                  <button
                    key={t}
                    onClick={() => setSearch(t)}
                    className="text-[11px] bg-red-500/10 text-red-300 hover:bg-red-500/20 px-1.5 py-0.5 rounded font-medium"
                    title={`${n} bearish call${n > 1 ? 's' : ''}`}
                  >
                    ${t} <span className="text-red-500/70">{n}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Direction + themes */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {(['all', 'bullish', 'bearish'] as const).map(d => (
              <button
                key={d}
                onClick={() => setDirection(d)}
                className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
                  direction === d
                    ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/30'
                    : 'bg-[#111118] text-[#64748b] border border-[#1e1e2a] hover:border-[#2a2a3a]'
                }`}
              >
                {d === 'all' ? 'All' : d === 'bullish' ? 'Bullish' : 'Bearish'}
              </button>
            ))}
            <span className="w-px h-4 bg-[#1e1e2a] mx-1" />
            <span className="text-[10px] uppercase tracking-wider text-[#4a4a5a] flex items-center gap-1">
              <Tag size={10} /> Themes
            </span>
            {themes.map(t => (
              <button
                key={t}
                onClick={() => setTheme(theme === t ? null : t)}
                className={`text-[10px] px-2 py-0.5 rounded-full transition-colors ${
                  theme === t
                    ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40'
                    : 'bg-[#1e1e2a] text-[#64748b] hover:text-[#e2e8f0]'
                }`}
              >
                {t}
              </button>
            ))}
            {(theme || direction !== 'all' || search) && (
              <button
                onClick={() => { setTheme(null); setDirection('all'); setSearch('') }}
                className="text-[10px] text-[#64748b] hover:text-red-400 flex items-center gap-0.5 ml-1"
              >
                <X size={10} /> Clear
              </button>
            )}
          </div>
        </div>

        {/* Feed */}
        <div className="p-4 space-y-3">
          {filtered.length === 0 && (
            <div className="text-center py-12 text-sm text-[#64748b]">No takes match this filter.</div>
          )}
          {filtered.map(take => {
            const c = coaches.find(x => x.name === take.coach)
            const dir = dirStyles[take.direction]
            const DirIcon = dir.icon
            return (
              <div key={take.id} className="p-4 rounded-lg bg-[#111118] border border-[#1e1e2a] hover:border-[#2a2a3a] transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold">
                      {c?.avatar || take.coach.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-sm font-medium">{take.coach}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium flex items-center gap-0.5 ${dir.cls}`}>
                          <DirIcon size={9} /> {dir.label}
                        </span>
                        <span className="text-[10px] bg-[#1e1e2a] text-[#64748b] px-1.5 py-0.5 rounded">{take.theme}</span>
                        {take.source === 'outside' && (
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 font-medium">Outside</span>
                        )}
                      </div>
                      <span className="text-xs text-[#64748b]">{take.channel} · {formatTimeAgo(take.timestamp)}</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#c8d0da] leading-relaxed"><TickerText text={take.text} /></p>

                {/* Ticker chip — no clickable link to the source */}
                {take.ticker && (
                  <div className="mt-2">
                    <span className="text-xs bg-[#1e1e2a] text-indigo-400 px-2 py-0.5 rounded">${take.ticker}</span>
                  </div>
                )}

                <div className="flex items-center gap-4 mt-3 text-xs text-[#64748b] border-t border-[#1e1e2a] pt-2">
                  <span className="flex items-center gap-1">
                    <TrendingUp size={14} /> <span>{take.votes}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare size={14} /> <span>{take.replies}</span>
                  </span>
                  <span className="ml-auto text-[10px] text-[#3a3a4a]">Source links disabled</span>
                  <GrabButton
                    quote={{
                      kind: 'take',
                      title: `${take.coach} on $${take.ticker || take.theme}`,
                      body: take.text,
                      ticker: take.ticker,
                      meta: `${dir.label} · ${take.channel} · ${formatTimeAgo(take.timestamp)}`,
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <RightSidebar />
    </div>
  )
}