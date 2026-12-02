'use client'

import { ExternalLink, ChevronRight, BookOpen } from 'lucide-react'
import TickerText from '@/components/TickerText'
import type { SkoolPost } from '@/lib/types'

const categoryStyles: Record<SkoolPost['category'], { label: string; cls: string }> = {
  defi: { label: 'DeFi', cls: 'bg-blue-500/15 text-blue-300' },
  altcoins: { label: 'Altcoins', cls: 'bg-green-500/15 text-green-300' },
  guides: { label: 'Guide', cls: 'bg-purple-500/15 text-purple-300' },
  'market-update': { label: 'Market Update', cls: 'bg-orange-500/15 text-orange-300' },
  general: { label: 'General', cls: 'bg-slate-500/15 text-slate-300' },
}

export default function SkoolPostsFeed({
  posts,
  onOpen,
}: {
  posts: SkoolPost[]
  onOpen: (post: SkoolPost) => void
}) {
  return (
    <div className="space-y-2">
      {posts.map(post => {
        const cat = categoryStyles[post.category]
        return (
          <div
            key={post.id}
            className="group p-3 rounded-lg bg-[#111118] border border-[#1e1e2a] hover:border-green-500/30 transition-colors cursor-pointer"
            onClick={() => onOpen(post)}
          >
            {/* Top row: author · category · date, and the follow-link on the right */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                <div className="w-5 h-5 rounded-full bg-green-600 flex items-center justify-center text-[9px] font-bold shrink-0">
                  {post.authorName.slice(0, 2).toUpperCase()}
                </div>
                <span className="text-xs font-medium text-[#e2e8f0]">{post.authorName}</span>
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-medium flex items-center gap-0.5 ${cat.cls}`}>
                  <BookOpen size={9} /> {cat.label}
                </span>
                <span className="text-[10px] text-[#4a4a5a]">{post.date}</span>
              </div>
              {/* Click-to-follow link icon */}
              <div className="flex items-center gap-1 shrink-0">
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${
                    post.tickers.length ? 'bg-indigo-500/15 text-indigo-300' : 'hidden'
                  }`}
                >
                  {post.tickers.map(t => `$${t}`).join(' · ')}
                </span>
                <button
                  onClick={e => { e.stopPropagation(); onOpen(post) }}
                  className="p-1.5 rounded-md border border-[#1e1e2a] text-[#64748b] hover:text-green-400 hover:border-green-500/40 bg-[#0a0a0f] transition-colors"
                  title="Open in reader"
                >
                  <ExternalLink size={12} />
                </button>
              </div>
            </div>

            {/* Title + summary */}
            <h3 className="text-sm font-semibold text-[#e2e8f0] mt-2 leading-snug group-hover:text-green-300 transition-colors">
              {post.title}
            </h3>
            <p className="text-xs text-[#64748b] mt-1 leading-relaxed line-clamp-3">
              <TickerText text={post.summary} />
            </p>

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="flex items-center gap-1.5 mt-2">
                {post.tags.slice(0, 4).map(t => (
                  <span key={t} className="text-[9px] bg-[#1e1e2a] text-[#64748b] px-1.5 py-0.5 rounded">#{t}</span>
                ))}
                <ChevronRight size={12} className="ml-auto text-[#2a2a3a] group-hover:text-green-500/50 transition-colors" />
              </div>
            )}
          </div>
        )
      })}
      <p className="text-[9px] text-[#3a3a4a] px-1">Latest posts from each coach · click the link icon or card to read inline</p>
    </div>
  )
}