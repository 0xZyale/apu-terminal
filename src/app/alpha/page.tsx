'use client'

import LeftSidebar from '@/components/LeftSidebar'
import RightSidebar from '@/components/RightSidebar'
import { takes, coaches } from '@/lib/data'
import { formatTimeAgo } from '@/lib/utils'
import { TrendingUp, MessageSquare, Search, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const filterTags = ['All', 'Pitch', 'Position', 'Research', 'Alpha']

export default function AlphaPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = takes.filter(t => {
    if (activeFilter !== 'All' && t.type !== activeFilter.toLowerCase()) return false
    if (search && !t.text.toLowerCase().includes(search.toLowerCase()) && !t.ticker?.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div className="flex h-[calc(100vh-48px)]">
      <LeftSidebar />
      <div className="flex-1 overflow-y-auto">
        {/* Alpha header */}
        <div className="p-4 border-b border-[#1e1e2a]">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-lg font-semibold">Alpha</h1>
            <div className="flex items-center gap-2">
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
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {filterTags.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveFilter(tag)}
                className={`px-3 py-1 text-xs rounded-md transition-colors ${
                  activeFilter === tag
                    ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/30'
                    : 'bg-[#111118] text-[#64748b] border border-[#1e1e2a] hover:border-[#2a2a3a]'
                }`}
              >
                {tag}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2 text-xs text-[#64748b]">
              <span className="underline cursor-pointer hover:text-[#e2e8f0]">24 hours</span>
              <span>· 7 days · 30 days</span>
            </div>
          </div>
        </div>

        {/* Alpha Feed */}
        <div className="p-4 space-y-3">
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
                <p className="text-sm text-[#c8d0da] leading-relaxed">{take.text}</p>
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
                </div>
              </div>
            )
          })}
        </div>

        {/* Trending sidebar within center — simple section */}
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