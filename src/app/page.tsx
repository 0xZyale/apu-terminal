'use client'

import LeftSidebar from '@/components/LeftSidebar'
import RightSidebar from '@/components/RightSidebar'
import { takes, coaches, positions } from '@/lib/data'
import { formatTimeAgo, formatChange, getChangeColor, formatUSD } from '@/lib/utils'
import { TrendingUp, MessageSquare, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="flex h-[calc(100vh-48px)]">
      <LeftSidebar />
      {/* Center Panel */}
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
          {['Latest', 'Market Views', 'Library'].map(tab => (
            <button
              key={tab}
              className={`px-4 py-2.5 text-sm border-b-2 transition-colors ${
                tab === 'Latest'
                  ? 'border-indigo-500 text-white font-medium'
                  : 'border-transparent text-[#64748b] hover:text-[#e2e8f0]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Alpha Feed */}
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-sm font-medium flex items-center gap-1.5">
              <TrendingUp size={16} className="text-indigo-400" />
              Alpha Feed
            </h2>
            <Link href="/alpha" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
              View all <ArrowUpRight size={12} />
            </Link>
          </div>

          {takes.slice(0, 4).map(take => {
            const coach = coaches.find(c => c.name === take.coach)
            return (
              <div key={take.id} className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a] hover:border-[#2a2a3a] transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] font-bold">
                      {coach?.avatar || '?'}
                    </div>
                    <span className="text-sm font-medium">{take.coach}</span>
                    {take.bullish && <span className="text-[10px] bg-green-500/20 text-green-500 px-1.5 rounded">Bullish</span>}
                    {take.bearish && <span className="text-[10px] bg-red-500/20 text-red-500 px-1.5 rounded">Bearish</span>}
                    <span className="text-[10px] bg-[#1e1e2a] text-[#64748b] px-1.5 rounded uppercase">{take.type}</span>
                    <span className="text-xs text-[#64748b]">{formatTimeAgo(take.timestamp)}</span>
                  </div>
                </div>
                <p className="text-sm text-[#c8d0da] mt-2">{take.text}</p>
                {take.ticker && (
                  <div className="mt-2 flex items-center gap-2">
                    <Link
                      href={`/alpha?ticker=${take.ticker}`}
                      className="text-xs bg-[#1e1e2a] text-indigo-400 px-2 py-0.5 rounded hover:bg-[#2a2a3a]"
                    >
                      ${take.ticker}
                    </Link>
                  </div>
                )}
                <div className="flex items-center gap-4 mt-2 text-xs text-[#64748b]">
                  <span className="flex items-center gap-1">
                    <TrendingUp size={12} /> {take.votes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare size={12} /> {take.replies}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Position Board */}
        <div className="p-4 pt-0">
          <div className="flex items-center justify-between mb-3 mt-2">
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
                    <tr key={pos.id} className="border-b border-[#1e1e2a] hover:bg-[#111118] transition-colors">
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
                      <td className="py-2.5 px-2 text-[#64748b] text-xs max-w-[200px] truncate">{pos.thesis}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <RightSidebar />
    </div>
  )
}