'use client'

import { watchlist } from '@/lib/data'
import { formatPrice, formatChange, getChangeColor } from '@/lib/utils'
import { Edit3 } from 'lucide-react'

export default function RightSidebar() {
  return (
    <div className="w-[300px] min-w-[300px] h-[calc(100vh-48px)] border-l border-[#1e1e2a] flex flex-col bg-[#0a0a0f] overflow-y-auto">
      {/* Watchlist */}
      <div className="p-3 border-b border-[#1e1e2a]">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">Watchlist</h3>
          <button className="text-[#64748b] hover:text-[#e2e8f0]">
            <Edit3 size={14} />
          </button>
        </div>
        <div className="space-y-0.5">
          {watchlist.map(item => (
            <div
              key={item.ticker}
              className="flex items-center justify-between px-2 py-1.5 rounded hover:bg-[#16161f] cursor-pointer text-sm"
            >
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className="font-medium text-[#e2e8f0]">${item.ticker}</span>
                <span className="text-[10px] text-[#64748b]">{item.mentionCount}</span>
              </div>
              <div className="text-right">
                <div className="text-[#e2e8f0] text-xs">${formatPrice(item.price)}</div>
                <div className={`text-[10px] ${getChangeColor(item.change24h)}`}>
                  {formatChange(item.change24h)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Social Mentions */}
      <div className="p-3 border-b border-[#1e1e2a]">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b] mb-2">Social Mentions</h3>
        <div className="space-y-1">
          {[
            { ticker: 'DIEM', count: 4 },
            { ticker: 'SOL', count: 3 },
            { ticker: 'BOT', count: 2 },
            { ticker: 'NBIS', count: 2 },
            { ticker: 'XMR', count: 1 },
            { ticker: 'ANT', count: 1 },
          ].map(m => (
            <div key={m.ticker} className="flex items-center justify-between px-2 py-1 text-xs text-[#64748b]">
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

      {/* Bug Report Quick Access */}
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