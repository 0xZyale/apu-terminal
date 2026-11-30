'use client'

import { coaches, positions } from '@/lib/data'
import { formatPrice, formatChange, formatUSD, getChangeColor } from '@/lib/utils'
import Link from 'next/link'
import { Plus, TrendingUp } from 'lucide-react'

export default function LeftSidebar() {
  // Aggregate positions per coach
  const coachPositions = coaches.map(c => ({
    ...c,
    positions: positions.filter(p => p.coach === c.name),
    totalPnl: positions
      .filter(p => p.coach === c.name && p.side !== 'closed')
      .reduce((sum, p) => sum + p.pnl, 0),
  }))

  return (
    <div className="w-[300px] min-w-[300px] h-[calc(100vh-48px)] border-r border-[#1e1e2a] flex flex-col bg-[#0a0a0f] overflow-y-auto">
      {/* Section: Coaches */}
      <div className="p-3 border-b border-[#1e1e2a]">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">Coaches</h3>
          <Link href="/positions" className="text-[#6366f1] hover:text-indigo-400">
            <Plus size={14} />
          </Link>
        </div>
        <div className="space-y-1">
          {coachPositions.map(coach => (
            <Link
              key={coach.name}
              href={`/social?coach=${coach.handle}`}
              className="flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-[#16161f] transition-colors group"
            >
              <div className="flex items-center gap-2">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  coach.active ? 'bg-indigo-600' : 'bg-[#2a2a3a]'
                }`}>
                  {coach.avatar}
                </div>
                <span className={`text-sm ${coach.active ? 'text-[#e2e8f0]' : 'text-[#64748b]'}`}>
                  {coach.name}
                </span>
                {coach.active && <span className="w-1.5 h-1.5 rounded-full bg-green-500 live-dot" />}
              </div>
              {coach.pnl7d && (
                <span className={`text-xs font-medium ${coach.totalPnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {coach.totalPnl >= 0 ? '+' : ''}{coach.totalPnl.toFixed(1)}%
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* Section: Core Portfolio */}
      <div className="p-3 border-b border-[#1e1e2a]">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b] mb-2">Core Portfolio</h3>
        <div className="space-y-2">
          {['VVV', 'HYPE', 'BOT', 'ORBIO', 'Cash'].map((asset, i) => {
            const pcts = [43.3, 17.8, 5.8, 5, 28.1]
            return (
              <div key={asset} className="flex items-center justify-between text-sm">
                <span className="text-[#e2e8f0]">{asset}</span>
                <span className="text-[#64748b]">{pcts[i]}%</span>
              </div>
            )
          })}
        </div>
        <p className="text-[10px] text-[#64748b] mt-2">Last updated 23 Nov</p>
      </div>

      {/* Section: Recent Takes */}
      <div className="p-3 border-b border-[#1e1e2a] flex-1">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">Recent Takes</h3>
          <Link href="/alpha" className="text-[#6366f1] text-xs hover:text-indigo-400">
            <TrendingUp size={14} />
          </Link>
        </div>
        <div className="space-y-2">
          {positions.slice(0, 4).map(pos => {
            const coach = coaches.find(c => c.name === pos.coach)
            return (
              <div key={pos.id} className="text-xs px-2 py-1.5 rounded hover:bg-[#16161f] cursor-pointer">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="font-medium text-[#e2e8f0]">${pos.ticker}</span>
                    <span className={`px-1 rounded text-[10px] ${
                      pos.side === 'long' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
                    }`}>
                      {pos.side}
                    </span>
                  </div>
                  <span className={getChangeColor(pos.pnl)}>{formatChange(pos.pnl)}</span>
                </div>
                <div className="text-[#64748b] mt-0.5">
                  {coach?.name} · {formatUSD(pos.size)}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Report Bug */}
      <div className="p-3">
        <Link
          href="/report"
          className="flex items-center gap-2 px-3 py-2 rounded-md bg-[#1e1e2a] hover:bg-[#2a2a3a] transition-colors text-sm text-[#e2e8f0]"
        >
          <span className="w-4 h-4 rounded bg-red-500/20 text-red-400 flex items-center justify-center text-xs">!</span>
          Report a bug
        </Link>
      </div>
    </div>
  )
}