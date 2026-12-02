'use client'

import { X, Minimize2, ExternalLink, BookOpen } from 'lucide-react'
import TickerText from '@/components/TickerText'
import type { SkoolPost } from '@/lib/types'

const categoryStyles: Record<SkoolPost['category'], { label: string; cls: string }> = {
  defi: { label: 'DeFi', cls: 'bg-blue-500/15 text-blue-300' },
  altcoins: { label: 'Altcoins', cls: 'bg-green-500/15 text-green-300' },
  guides: { label: 'Guide', cls: 'bg-purple-500/15 text-purple-300' },
  'market-update': { label: 'Market Update', cls: 'bg-orange-500/15 text-orange-300' },
  general: { label: 'General', cls: 'bg-slate-500/15 text-slate-300' },
}

// Renders the inline markdown-ish content: headings, bullets, bold lines,
// dividers, images, and inline $TICKERS. Emoji pass straight through.
function PostBody({ content }: { content: string }) {
  const lines = content.split('\n')
  return (
    <div className="space-y-2.5">
      {lines.map((line, i) => {
        const t = line.trim()
        const img = /^!\[(.*?)\]\((.*?)\)$/.exec(t)
        const em = /^\*\*(.+)\*\*$/.exec(t)
        const bullet = /^[-•] (.*)$/.exec(t)
        const h3 = /^### (.*)$/.exec(t)
        const h2 = /^## (.*)$/.exec(t)
        if (img) {
          return (
            <figure key={i} className="my-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img[2]} alt={img[1]} className="w-full rounded-lg border border-[#1e1e2a]" />
              {img[1] && <figcaption className="text-[10px] text-[#4a4a5a] mt-1 text-center">{img[1]}</figcaption>}
            </figure>
          )
        }
        if (h3) return <div key={i} className="text-[13px] font-semibold text-[#e2e8f0] pt-2">{h3[1]}</div>
        if (h2) return <div key={i} className="text-[15px] font-bold text-white pt-3">{h2[1]}</div>
        if (t.startsWith('---')) return <div key={i} className="h-px bg-[#1e1e2a] my-1" />
        if (em) return <div key={i} className="text-[13px] font-medium text-[#c8d0da]">{em[1]}</div>
        if (bullet) return (
          <div key={i} className="flex items-start gap-1.5 text-[13px] text-[#c8d0da]">
            <span className="text-indigo-400 mt-0.5 shrink-0">•</span>
            <span><TickerText text={bullet[1]} /></span>
          </div>
        )
        if (!t) return <div key={i} className="h-1" />
        return <p key={i} className="text-[13px] text-[#c8d0da] leading-relaxed"><TickerText text={t} /></p>
      })}
    </div>
  )
}

/** Small floating bar shown when the reader is minimised. The right rail
 *  (watchlist, recent takes) is visible again while this stays pinned. */
export function SkoolMinimizedBar({
  post,
  onRestore,
  onClose,
}: {
  post: SkoolPost
  onRestore: () => void
  onClose: () => void
}) {
  const cat = categoryStyles[post.category]
  return (
    <div className="fixed bottom-4 right-[320px] z-40 max-w-[320px]">
      <div className="flex items-center gap-2 bg-[#15151f] border border-[#2a2a3a] rounded-lg shadow-2xl pl-2 pr-1 py-1.5">
        <span className={`text-[8px] px-1.5 py-0.5 rounded font-medium shrink-0 ${cat.cls}`}>{cat.label}</span>
        <button onClick={onRestore} className="text-[11px] text-[#e2e8f0] truncate max-w-[190px] hover:text-green-300 text-left" title={post.title}>
          {post.title}
        </button>
        <button onClick={onClose} className="text-[#64748b] hover:text-red-400 p-1 rounded hover:bg-[#1e1e2a] shrink-0" title="Close">
          <X size={12} />
        </button>
      </div>
    </div>
  )
}

export default function SkoolViewer({
  post,
  onMinimize,
  onClose,
}: {
  post: SkoolPost
  onMinimize: () => void
  onClose: () => void
}) {
  const cat = categoryStyles[post.category]

  return (
    <div className="w-[340px] min-w-[340px] h-[calc(100vh-48px)] border-l border-[#1e1e2a] bg-[#0a0a0f] flex flex-col">
      {/* Header */}
      <div className="border-b border-[#1e1e2a] p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <BookOpen size={13} className="text-green-500" />
            <span className="text-[10px] uppercase tracking-wider text-[#64748b] font-semibold">Skool Reader</span>
          </div>
          <div className="flex items-center gap-0.5">
            <button onClick={onMinimize} className="text-[#64748b] hover:text-indigo-400 p-1 rounded hover:bg-[#16161f]" title="Minimise (watchlist comes back)">
              <Minimize2 size={13} />
            </button>
            <button onClick={onClose} className="text-[#64748b] hover:text-red-400 p-1 rounded hover:bg-[#16161f]" title="Close">
              <X size={13} />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
          <span className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${cat.cls}`}>{cat.label}</span>
          <span className="text-[10px] text-[#64748b]">{post.authorName}</span>
          <span className="text-[10px] text-[#4a4a5a]">{post.date}</span>
        </div>
        <h2 className="text-sm font-semibold text-white leading-snug">{post.title}</h2>
        {post.tickers.length > 0 && (
          <div className="flex items-center gap-1 mt-1.5 flex-wrap">
            {post.tickers.map(t => (
              <span key={t} className="text-[10px] font-mono text-indigo-300 bg-indigo-500/10 px-1.5 py-0.5 rounded">${t}</span>
            ))}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4">
        {post.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.imageUrl} alt={post.title} className="w-full rounded-lg border border-[#1e1e2a] mb-3" />
        )}
        <PostBody content={post.content} />
      </div>

      {/* Footer */}
      <div className="border-t border-[#1e1e2a] p-3">
        <div className="flex items-center gap-2">
          <button
            onClick={onMinimize}
            className="flex-1 text-xs bg-[#111118] border border-[#1e1e2a] text-[#64748b] hover:text-[#e2e8f0] hover:border-[#2a2a3a] py-1.5 rounded-md transition-colors"
          >
            Minimise
          </button>
          <a
            href={post.skoolUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 text-xs bg-green-600/20 text-green-400 hover:bg-green-600/30 border border-green-500/30 py-1.5 rounded-md transition-colors font-medium"
          >
            Open in Skool <ExternalLink size={11} />
          </a>
        </div>
      </div>
    </div>
  )
}