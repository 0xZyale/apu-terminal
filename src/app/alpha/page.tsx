'use client'

import LeftSidebar from '@/components/LeftSidebar'
import RightSidebar from '@/components/RightSidebar'
import { coaches } from '@/lib/data'
import { useTakes, useCoach } from '@/lib/store'
import { formatTimeAgo } from '@/lib/utils'
import { TrendingUp, MessageSquare, Search, ArrowUpRight, Tag, Plus, X } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import GrabButton from '@/components/GrabButton'
import TickerText from '@/components/TickerText'

const filterTypes = ['All', 'Pitch', 'Position', 'Research', 'Alpha']

export default function AlphaPage() {
  const coach = useCoach()
  const takes = useTakes()
  const [activeType, setActiveType] = useState('All')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [coachTags, setCoachTags] = useState<string[]>(['perps', 'trading', 'low-caps', 'security', 'ai', 'defi', 'privacy'])
  const [newTag, setNewTag] = useState('')
  const [showTagInput, setShowTagInput] = useState(false)

  const addTag = () => {
    const clean = newTag.trim().toLowerCase().replace(/\s+/g, '-')
    if (clean && !coachTags.includes(clean)) {
      setCoachTags(prev => [...prev, clean])
    }
    setNewTag('')
    setShowTagInput(false)
  }

  const filtered = takes.filter(t => {
    if (activeType !== 'All' && t.type !== activeType.toLowerCase()) return false
    if (activeTag && !(t.tags || []).includes(activeTag)) return false
    if (search && !t.text.toLowerCase().includes(search.toLowerCase()) && !t.ticker?.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div className="flex h-[calc(100vh-48px)]">
      <LeftSidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 border-b border-[#1e1e2a]">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-lg font-semibold">Alpha</h1>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b]" />
              <input
                type="text"
                placeholder="Search a token..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-48 bg-[#111118] border border-[#1e1e2a] rounded-md pl-8 pr-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Type filters */}
          <div className="flex items-center gap-2 flex-wrap mb-2">
            {filterTypes.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveType(tag)}
                className={`px-3 py-1 text-xs rounded-md transition-colors ${
                  activeType === tag
                    ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/30'
                    : 'bg-[#111118] text-[#64748b] border border-[#1e1e2a] hover:border-[#2a2a3a]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Coach tags */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] uppercase tracking-wider text-[#4a4a5a] flex items-center gap-1">
              <Tag size={10} /> Tags
            </span>
            {coachTags.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className={`text-[10px] px-2 py-0.5 rounded-full transition-colors ${
                  activeTag === tag
                    ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40'
                    : 'bg-[#1e1e2a] text-[#64748b] hover:text-[#e2e8f0]'
                }`}
              >
                #{tag}
              </button>
            ))}
            {coach && (showTagInput ? (
              <span className="inline-flex items-center gap-1">
                <input
                  type="text"
                  autoFocus
                  value={newTag}
                  onChange={e => setNewTag(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') addTag(); if (e.key === 'Escape') setShowTagInput(false) }}
                  placeholder="new tag"
                  className="w-20 bg-[#0a0a0f] border border-indigo-500/50 rounded-full px-2 py-0.5 text-[10px] text-[#e2e8f0] focus:outline-none"
                />
                <button onClick={addTag} className="text-green-500 hover:text-green-400"><Plus size={12} /></button>
                <button onClick={() => { setShowTagInput(false); setNewTag('') }} className="text-[#64748b] hover:text-[#e2e8f0]"><X size={12} /></button>
              </span>
            ) : (
              <button
                onClick={() => setShowTagInput(true)}
                className="text-[10px] px-2 py-0.5 rounded-full border border-dashed border-[#2a2a3a] text-[#64748b] hover:text-indigo-400 hover:border-indigo-500/40 flex items-center gap-0.5"
                title="Create a tag (coaches)"
              >
                <Plus size={10} /> tag
              </button>
            ))}
          </div>
        </div>

        {/* Feed */}
        <div className="p-4 space-y-3">
          {filtered.length === 0 && (
            <div className="text-center py-12 text-sm text-[#64748b]">No takes match this filter.</div>
          )}
          {filtered.map(take => {
            const coach = coaches.find(c => c.name === take.coach)
            return (
              <div key={take.id} className="p-4 rounded-lg bg-[#111118] border border-[#1e1e2a] hover:border-[#2a2a3a] transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold">
                      {coach?.avatar || '?'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{take.coach}</span>
                        {take.bullish && <span className="text-xs px-1.5 py-0.5 rounded bg-green-500/20 text-green-500 font-medium">Bullish</span>}
                        {take.bearish && <span className="text-xs px-1.5 py-0.5 rounded bg-red-500/20 text-red-500 font-medium">Bearish</span>}
                        <span className="text-[10px] bg-[#1e1e2a] text-[#64748b] px-1.5 py-0.5 rounded uppercase">{take.type}</span>
                      </div>
                      <span className="text-xs text-[#64748b]">{formatTimeAgo(take.timestamp)}</span>
                    </div>
                  </div>
                  <Link href="/social" className="text-xs text-indigo-400 hover:text-indigo-300">
                    <MessageSquare size={14} />
                  </Link>
                </div>
                <p className="text-sm text-[#c8d0da] leading-relaxed"><TickerText text={take.text} /></p>

                {/* Price at take + P&L since */}
                {take.priceAtTake !== undefined && (
                  <div className="mt-2 flex items-center gap-3 text-[11px]">
                    <span className="text-[#64748b]">Entry <span className="text-[#c8d0da]">${take.priceAtTake.toLocaleString()}</span></span>
                    {take.currentPrice !== undefined && (
                      <span className="text-[#64748b]">Now <span className="text-[#c8d0da]">${take.currentPrice.toLocaleString()}</span></span>
                    )}
                    {take.pnlSince !== undefined && (
                      <span className={`font-medium ${take.pnlSince >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {take.pnlSince >= 0 ? '+' : ''}{take.pnlSince.toFixed(1)}% since
                      </span>
                    )}
                  </div>
                )}

                {take.ticker && (
                  <div className="mt-2 flex items-center gap-2">
                    <Link href={`/alpha?ticker=${take.ticker}`} className="text-xs bg-[#1e1e2a] text-indigo-400 px-2 py-0.5 rounded hover:bg-[#2a2a3a]">
                      ${take.ticker}
                    </Link>
                    <Link href={`https://x.com/search?q=${take.ticker}&src=typed_query`} target="_blank" className="text-xs text-[#64748b] hover:text-[#e2e8f0] flex items-center gap-0.5">
                      Open on X <ArrowUpRight size={10} />
                    </Link>
                  </div>
                )}

                {/* Tags on take */}
                {take.tags && take.tags.length > 0 && (
                  <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                    {take.tags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                        className="text-[10px] bg-[#1e1e2a] text-[#64748b] px-1.5 py-0.5 rounded hover:text-indigo-400"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-4 mt-3 text-xs text-[#64748b] border-t border-[#1e1e2a] pt-2">
                  <button className="flex items-center gap-1 hover:text-green-500 transition-colors">
                    <TrendingUp size={14} /> <span>{take.votes}</span>
                  </button>
                  <button className="flex items-center gap-1 hover:text-indigo-400 transition-colors">
                    <MessageSquare size={14} /> <span>{take.replies}</span>
                  </button>
                  <button className="flex items-center gap-1 hover:text-[#e2e8f0] transition-colors ml-auto">
                    Share as image
                  </button>
                  <GrabButton
                    quote={{
                      kind: 'take',
                      title: `${take.coach} on $${take.ticker || 'market'}`,
                      body: take.text,
                      ticker: take.ticker,
                      meta: take.priceAtTake ? `Entry $${take.priceAtTake.toLocaleString()} · ${formatTimeAgo(take.timestamp)}` : formatTimeAgo(take.timestamp),
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        <div className="px-4 pb-4">
          <div className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a]">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b] mb-2">Trending Topics</h3>
            <div className="flex flex-wrap gap-2">
              {['ai chip substrates', 'data center power', 'token buybacks', 'abf substrate capacity', 'ai capex', 'quantum risk'].map(topic => (
                <span key={topic} className="text-xs bg-[#1e1e2a] text-[#64748b] px-2 py-1 rounded hover:bg-[#2a2a3a] cursor-pointer">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <RightSidebar />
    </div>
  )
}