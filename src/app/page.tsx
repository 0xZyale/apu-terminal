'use client'

import LeftSidebar from '@/components/LeftSidebar'
import RightSidebar from '@/components/RightSidebar'
import TickerText from '@/components/TickerText'
import GrabButton from '@/components/GrabButton'
import SkoolPostsFeed from '@/components/SkoolPostsFeed'
import SkoolViewer, { SkoolMinimizedBar } from '@/components/SkoolViewer'
import { timelinePosts, coaches, positions, researchArticles, lessons, skoolCoachPosts, type TimelinePost } from '@/lib/data'
import { formatTimeAgo, formatChange, getChangeColor, formatUSD } from '@/lib/utils'
import {
  TrendingUp, ArrowUpRight, Search, Hash, BookOpen, MessageCircle,
  CalendarDays, X, SlidersHorizontal, Newspaper, Layers,
} from 'lucide-react'
import Link from 'next/link'
import { useState, useMemo } from 'react'
import type { SkoolPost } from '@/lib/types'

const sourceStyles: Record<TimelinePost['source'], { label: string; cls: string; icon: typeof Hash }> = {
  slack: { label: 'Slack', cls: 'bg-indigo-500/20 text-indigo-300', icon: MessageCircle },
  skool: { label: 'Skool', cls: 'bg-green-500/20 text-green-400', icon: BookOpen },
  terminal: { label: 'Terminal', cls: 'bg-yellow-500/20 text-yellow-400', icon: TrendingUp },
}

const kindStyles: Record<TimelinePost['kind'], string> = {
  announcement: 'bg-[#1e1e2a] text-[#94a3b8]',
  'market-update': 'bg-blue-500/15 text-blue-300',
  take: 'bg-indigo-500/15 text-indigo-300',
  content: 'bg-purple-500/15 text-purple-300',
}

const kindLabels: Record<TimelinePost['kind'], string> = {
  announcement: 'Announcement',
  'market-update': 'Market update',
  take: 'Take',
  content: 'Content',
}

function dayKey(ts: number) {
  const d = new Date(ts)
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
}

function dayLabel(ts: number) {
  const d = new Date(ts)
  const today = new Date()
  const yesterday = new Date(Date.now() - 86400000)
  if (dayKey(ts) === dayKey(today.getTime())) return 'Today'
  if (dayKey(ts) === dayKey(yesterday.getTime())) return 'Yesterday'
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

function PostCard({ post }: { post: TimelinePost }) {
  const src = sourceStyles[post.source]
  const SrcIcon = src.icon
  return (
    <div className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a] hover:border-[#2a2a3a] transition-colors">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap min-w-0">
          <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] font-bold shrink-0">
            {post.author.slice(0, 2).toUpperCase()}
          </div>
          <span className="text-sm font-medium">{post.author}</span>
          <span className={`text-[9px] px-1.5 py-0.5 rounded font-medium flex items-center gap-0.5 ${src.cls}`}>
            <SrcIcon size={9} /> {src.label}
          </span>
          <span className="text-[10px] text-[#4a4a5a]">#{post.channel}</span>
          <span className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${kindStyles[post.kind]}`}>
            {kindLabels[post.kind]}
          </span>
          <span className="text-[10px] text-[#4a4a5a]">{formatTimeAgo(post.timestamp)}</span>
        </div>
        <GrabButton
          quote={{
            kind: 'news',
            title: `${post.author} · ${src.label} #${post.channel}`,
            body: post.text,
            meta: `${kindLabels[post.kind]} · ${formatTimeAgo(post.timestamp)}`,
          }}
        />
      </div>
      <p className="text-sm text-[#c8d0da] mt-2 leading-relaxed">
        <TickerText text={post.text} />
      </p>
      {post.tags.length > 0 && (
        <div className="flex items-center gap-1.5 mt-2">
          {post.tags.map(t => (
            <span key={t} className="text-[10px] bg-[#1e1e2a] text-[#64748b] px-1.5 py-0.5 rounded">#{t}</span>
          ))}
        </div>
      )}
    </div>
  )
}

export default function HomePage() {
  const [tab, setTab] = useState<'Latest' | 'Market Views' | 'Library'>('Latest')
  const [coachFilter, setCoachFilter] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [onlyMarketUpdates, setOnlyMarketUpdates] = useState(false)
  const [activeSkoolPost, setActiveSkoolPost] = useState<SkoolPost | null>(null)
  const [skoolMinimized, setSkoolMinimized] = useState(false)

  const filteredSkool = useMemo(() => {
    const q = search.trim().toLowerCase()
    return skoolCoachPosts
      .filter(p => {
        if (coachFilter && p.author !== coachFilter) return false
        if (q) {
          const hay = `${p.title} ${p.summary} ${p.authorName} ${p.tickers.join(' ')} ${p.tags.join(' ')}`.toLowerCase()
          if (!hay.includes(q)) return false
        }
        return true
      })
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 8)
  }, [coachFilter, search])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const from = fromDate ? new Date(fromDate + 'T00:00:00').getTime() : null
    const to = toDate ? new Date(toDate + 'T23:59:59').getTime() : null
    return timelinePosts
      .filter(p => {
        if (coachFilter && p.author !== coachFilter) return false
        if (onlyMarketUpdates && p.kind !== 'market-update') return false
        if (from && p.timestamp < from) return false
        if (to && p.timestamp > to) return false
        if (q) {
          const hay = `${p.text} ${p.author} ${p.channel} ${p.tickers.join(' ')} ${p.tags.join(' ')}`.toLowerCase()
          if (!hay.includes(q)) return false
        }
        return true
      })
      .sort((a, b) => b.timestamp - a.timestamp)
  }, [coachFilter, search, fromDate, toDate, onlyMarketUpdates])

  // Group the timeline by day for the date dividers.
  const grouped = useMemo(() => {
    const out: { day: string; posts: TimelinePost[] }[] = []
    for (const post of filtered) {
      const key = dayKey(post.timestamp)
      const last = out[out.length - 1]
      if (last && last.day === key) last.posts.push(post)
      else out.push({ day: key, posts: [post] })
    }
    return out
  }, [filtered])

  const filtersActive = Boolean(coachFilter || search || fromDate || toDate || onlyMarketUpdates)

  return (
    <div className="flex h-[calc(100vh-48px)]">
      <LeftSidebar />
      <div className="flex-1 overflow-y-auto">
        {/* Welcome Banner */}
        <div className="p-4 border-b border-[#1e1e2a] bg-gradient-to-r from-indigo-600/5 to-transparent">
          <h1 className="text-lg font-semibold">APU Terminal</h1>
          <p className="text-sm text-[#64748b] mt-0.5">
            Real-time coaching hub — {coaches.filter(c => c.active).length} coaches online · {positions.length} active positions
          </p>
        </div>

        {/* Tabs under banner */}
        <div className="flex border-b border-[#1e1e2a] px-4">
          {(['Latest', 'Market Views', 'Library'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2.5 text-sm border-b-2 transition-colors ${
                tab === t
                  ? 'border-indigo-500 text-white font-medium'
                  : 'border-transparent text-[#64748b] hover:text-[#e2e8f0]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === 'Latest' && (
          <>
            {/* Coach circles + search */}
            <div className="p-4 border-b border-[#1e1e2a] space-y-3">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 overflow-x-auto">
                  <button
                    onClick={() => setCoachFilter(null)}
                    className={`flex flex-col items-center gap-1 shrink-0 ${!coachFilter ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
                    title="Everyone"
                  >
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-bold border-2 ${
                      !coachFilter ? 'border-indigo-500 bg-indigo-600' : 'border-[#2a2a3a] bg-[#1a1a24]'
                    }`}>ALL</div>
                    <span className="text-[9px] text-[#64748b]">Everyone</span>
                  </button>
                  {coaches.map(c => (
                    <button
                      key={c.name}
                      onClick={() => setCoachFilter(coachFilter === c.name ? null : c.name)}
                      className={`flex flex-col items-center gap-1 shrink-0 ${coachFilter === c.name ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
                      title={`Filter to ${c.name}`}
                    >
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold border-2 ${
                        coachFilter === c.name ? 'border-indigo-500' : 'border-transparent'
                      } ${c.active ? 'bg-indigo-600' : 'bg-[#2a2a3a]'}`}>
                        {c.avatar}
                      </div>
                      <span className="text-[9px] text-[#64748b] truncate max-w-[44px]">{c.name}</span>
                    </button>
                  ))}
                </div>
                <div className="ml-auto flex items-center gap-1.5 shrink-0">
                  <div className="relative">
                    <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#64748b]" />
                    <input
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      placeholder="Search posts, tickers, tags…"
                      className="w-52 bg-[#111118] border border-[#1e1e2a] rounded-md pl-7 pr-2 py-1.5 text-xs text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <button
                    onClick={() => setShowFilters(v => !v)}
                    className={`p-1.5 rounded-md border transition-colors ${
                      showFilters || fromDate || toDate
                        ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-300'
                        : 'bg-[#111118] border-[#1e1e2a] text-[#64748b] hover:text-[#e2e8f0]'
                    }`}
                    title="Date range and filters"
                  >
                    <CalendarDays size={14} />
                  </button>
                </div>
              </div>

              {/* Filter row */}
              {showFilters && (
                <div className="flex items-center gap-2 flex-wrap">
                  <SlidersHorizontal size={12} className="text-[#64748b]" />
                  <label className="flex items-center gap-1 text-[10px] text-[#64748b]">
                    From
                    <input
                      type="date" value={fromDate} onChange={e => setFromDate(e.target.value)}
                      className="bg-[#0a0a0f] border border-[#1e1e2a] rounded px-1.5 py-1 text-[11px] text-[#e2e8f0] focus:outline-none focus:border-indigo-500"
                    />
                  </label>
                  <label className="flex items-center gap-1 text-[10px] text-[#64748b]">
                    To
                    <input
                      type="date" value={toDate} onChange={e => setToDate(e.target.value)}
                      className="bg-[#0a0a0f] border border-[#1e1e2a] rounded px-1.5 py-1 text-[11px] text-[#e2e8f0] focus:outline-none focus:border-indigo-500"
                    />
                  </label>
                  <button
                    onClick={() => setOnlyMarketUpdates(v => !v)}
                    className={`flex items-center gap-1 text-[10px] px-2 py-1 rounded-md border transition-colors ${
                      onlyMarketUpdates
                        ? 'bg-blue-500/20 border-blue-500/40 text-blue-300'
                        : 'bg-[#111118] border-[#1e1e2a] text-[#64748b]'
                    }`}
                  >
                    <Newspaper size={10} /> Market updates only
                  </button>
                  {filtersActive && (
                    <button
                      onClick={() => { setCoachFilter(null); setSearch(''); setFromDate(''); setToDate(''); setOnlyMarketUpdates(false) }}
                      className="flex items-center gap-0.5 text-[10px] text-[#64748b] hover:text-red-400"
                    >
                      <X size={10} /> Clear
                    </button>
                  )}
                  <span className="text-[10px] text-[#3a3a4a] ml-auto">{filtered.length} posts</span>
                </div>
              )}
            </div>

            {/* Skool posts — last 2 per coach */}
            <div className="p-4 pb-0">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-medium flex items-center gap-1.5">
                  <BookOpen size={14} className="text-green-500" /> Latest from Skool
                </h2>
                <span className="text-[10px] text-[#64748b]">
                  {coachFilter ? `${coachFilter}'s posts` : 'Curious J · Solge · DeFi Mo · James'}
                </span>
              </div>
              <SkoolPostsFeed
                posts={filteredSkool}
                onOpen={(post) => {
                  setActiveSkoolPost(post)
                  setSkoolMinimized(false)
                }}
              />
            </div>

            {/* Timeline */}
            <div className="p-4 space-y-4">
              {grouped.length === 0 && (
                <div className="text-center py-12 text-sm text-[#64748b]">
                  Nothing matches these filters.
                </div>
              )}
              {grouped.map(group => (
                <div key={group.day}>
                  <div className="flex items-center gap-2 mb-2 sticky top-0 bg-[#0a0a0f] py-1 z-10">
                    <span className="text-[10px] uppercase tracking-wider text-[#64748b] font-semibold">
                      {dayLabel(group.posts[0].timestamp)}
                    </span>
                    <div className="h-px flex-1 bg-[#1e1e2a]" />
                    <span className="text-[9px] text-[#3a3a4a]">{group.posts.length}</span>
                  </div>
                  <div className="space-y-2">
                    {group.posts.map(post => <PostCard key={post.id} post={post} />)}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'Market Views' && (
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs text-[#64748b]">
                Market updates from <strong className="text-green-400">Skool</strong> and <strong className="text-indigo-300">Slack</strong>, newest first.
              </p>
              <Link href="/research" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                Research <ArrowUpRight size={11} />
              </Link>
            </div>
            {timelinePosts
              .filter(p => p.kind === 'market-update')
              .sort((a, b) => b.timestamp - a.timestamp)
              .map(post => <PostCard key={post.id} post={post} />)}
          </div>
        )}

        {tab === 'Library' && (
          <div className="p-4 space-y-4">
            <div>
              <h2 className="text-sm font-medium mb-2 flex items-center gap-1.5">
                <BookOpen size={14} className="text-green-500" /> Lessons
              </h2>
              <div className="grid gap-2">
                {lessons.slice(0, 3).map(l => (
                  <Link key={l.id} href="/lessons" className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a] hover:border-[#2a2a3a] transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{l.title}</span>
                      <span className="text-[10px] text-[#64748b]">{l.readTime}</span>
                    </div>
                    <p className="text-xs text-[#64748b] mt-1 line-clamp-2">{l.description}</p>
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-sm font-medium mb-2 flex items-center gap-1.5">
                <Layers size={14} className="text-indigo-400" /> Research
              </h2>
              <div className="grid gap-2">
                {researchArticles.slice(0, 3).map(a => (
                  <Link key={a.id} href="/research" className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a] hover:border-[#2a2a3a] transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{a.title}</span>
                      <span className="text-[10px] text-[#64748b]">{a.date}</span>
                    </div>
                    <p className="text-xs text-[#64748b] mt-1 line-clamp-2">{a.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Position Board */}
        <div className="p-4 pt-0 border-t border-[#1e1e2a] mt-4">
          <div className="flex items-center justify-between mb-3 mt-4">
            <h2 className="text-sm font-medium">Open Positions</h2>
            <Link href="/positions" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
              Manage <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-[#64748b] border-b border-[#1e1e2a]">
                  <th className="text-left py-2 px-2 font-medium">Coach</th>
                  <th className="text-left py-2 px-2 font-medium">Ticker</th>
                  <th className="text-left py-2 px-2 font-medium">Side</th>
                  <th className="text-right py-2 px-2 font-medium">Entry</th>
                  <th className="text-right py-2 px-2 font-medium">Size</th>
                  <th className="text-right py-2 px-2 font-medium">Current</th>
                  <th className="text-right py-2 px-2 font-medium">P&L</th>
                  <th className="text-left py-2 px-2 font-medium">Thesis</th>
                </tr>
              </thead>
              <tbody>
                {positions.map(pos => {
                  const coach = coaches.find(c => c.name === pos.coach)
                  return (
                    <tr key={pos.id} className="border-b border-[#1e1e2a] hover:bg-[#111118] transition-colors group">
                      <td className="py-2.5 px-2">
                        <div className="flex items-center gap-1.5">
                          <div className="w-4 h-4 rounded-full bg-indigo-600 flex items-center justify-center text-[8px] font-bold">
                            {coach?.avatar || '?'}
                          </div>
                          <span>{pos.coach}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-2 font-medium">${pos.ticker}</td>
                      <td className="py-2.5 px-2">
                        <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                          pos.side === 'long' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
                        }`}>
                          {pos.side}
                        </span>
                      </td>
                      <td className="py-2.5 px-2 text-right">${pos.entry.toFixed(pos.entry < 1 ? 6 : 2)}</td>
                      <td className="py-2.5 px-2 text-right">{formatUSD(pos.size)}</td>
                      <td className="py-2.5 px-2 text-right">${pos.currentPrice.toFixed(pos.currentPrice < 1 ? 6 : 2)}</td>
                      <td className={`py-2.5 px-2 text-right font-medium ${getChangeColor(pos.pnl)}`}>
                        {formatChange(pos.pnl)}
                      </td>
                      <td className="py-2.5 px-2 text-[#64748b] text-xs max-w-[200px]">
                        <div className="flex items-center gap-2">
                          <span className="truncate">{pos.thesis}</span>
                          <GrabButton
                            className="opacity-0 group-hover:opacity-100 shrink-0"
                            quote={{
                              kind: 'position',
                              title: `${pos.coach} · ${pos.side.toUpperCase()} $${pos.ticker}`,
                              body: pos.thesis,
                              ticker: pos.ticker,
                              meta: `Entry $${pos.entry} · ${formatChange(pos.pnl)} · size ${formatUSD(pos.size)}`,
                            }}
                          />
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {activeSkoolPost && !skoolMinimized && (
        <SkoolViewer
          post={activeSkoolPost}
          onMinimize={() => setSkoolMinimized(true)}
          onClose={() => setActiveSkoolPost(null)}
        />
      )}
      {( !activeSkoolPost || skoolMinimized ) && <RightSidebar />}
      {activeSkoolPost && skoolMinimized && (
        <SkoolMinimizedBar
          post={activeSkoolPost}
          onRestore={() => setSkoolMinimized(false)}
          onClose={() => setActiveSkoolPost(null)}
        />
      )}
    </div>
  )
}
