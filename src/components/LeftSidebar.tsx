'use client'

import { coaches, positions } from '@/lib/data'
import { formatPrice, formatChange, formatUSD, getChangeColor } from '@/lib/utils'
import Link from 'next/link'
import { useState } from 'react'
import { Plus, TrendingUp, TrendingDown, Minus, Wallet, Target } from 'lucide-react'

const sentimentBadge = {
  bullish: { icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-500/10' },
  bearish: { icon: TrendingDown, color: 'text-red-500', bg: 'bg-red-500/10' },
  neutral: { icon: Minus, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
}

export default function LeftSidebar() {
  const [selectedCoach, setSelectedCoach] = useState<string | null>(null)

  const coachPositions = coaches.map(c => ({
    ...c,
    positions: positions.filter(p => p.coach === c.name),
    totalPnl: positions
      .filter(p => p.coach === c.name && p.side !== 'closed')
      .reduce((sum, p) => sum + p.pnl, 0),
  }))

  return (
    <div className="w-[300px] min-w-[300px] h-[calc(100vh-48px)] border-r border-[#1e1e2a] flex flex-col bg-[#0a0a0f] overflow-y-auto">
      {/* Section: Coaches with Sentiment Breakdown */}
      <div className="p-3 border-b border-[#1e1e2a]">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">Coaches</h3>
          <Link href="/positions" className="text-[#6366f1] hover:text-indigo-400">
            <Plus size={14} />
          </Link>
        </div>
        <div className="space-y-1.5">
          {coachPositions.map(coach => {
            const s = coach.stats
            return (
              <div key={coach.name}>
                <div
                  className="flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-[#16161f] transition-colors cursor-pointer"
                  onClick={() => setSelectedCoach(selectedCoach === coach.name ? null : coach.name)}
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
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-medium ${s.portfolioChange24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {s.portfolioChange24h >= 0 ? '+' : ''}{s.portfolioChange24h.toFixed(1)}%
                    </span>
                    <TrendingUp size={12} className={s.portfolioChange24h >= 0 ? 'text-green-500' : 'text-red-500'} />
                  </div>
                </div>

                {/* Expanded coach positioning stats */}
                {selectedCoach === coach.name && (
                  <div className="px-2 pb-1.5 space-y-1.5">
                    {/* Portfolio Value */}
                    <div className="flex items-center justify-between text-xs text-[#64748b] pt-1 border-t border-[#1e1e2a]">
                      <span className="flex items-center gap-1"><Wallet size={10} /> Portfolio</span>
                      <span className="text-[#e2e8f0]">{formatUSD(s.totalPortfolioValue)}</span>
                    </div>

                    {/* Largest Position */}
                    <div className="flex items-center justify-between text-xs text-[#64748b]">
                      <span className="flex items-center gap-1"><Target size={10} /> Top</span>
                      <span className="text-[#e2e8f0]">${s.largestPosition.ticker} ({formatUSD(s.largestPosition.size)})</span>
                    </div>

                    {/* Equity Sentiment Bar */}
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-[#64748b] mb-0.5">
                        <span>Equities</span>
                        <div className="flex items-center gap-1.5">
                          <TrendingUp size={10} className="text-green-500" />
                          <span className="text-green-500">{s.equitiesBullish}%</span>
                          <TrendingDown size={10} className="text-red-500" />
                          <span className="text-red-500">{s.equitiesBearish}%</span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 bg-[#1e1e2a] rounded-full overflow-hidden flex">
                        <div
                          className="h-full bg-green-500/60 rounded-l-full transition-all"
                          style={{ width: `${s.equitiesBullish}%` }}
                        />
                        <div
                          className="h-full bg-red-500/60 transition-all"
                          style={{ width: `${100 - s.equitiesBullish - s.equitiesBearish}%` }}
                        />
                        <div
                          className="h-full bg-yellow-500/60 rounded-r-full transition-all"
                          style={{ width: `${s.equitiesBearish}%` }}
                        />
                      </div>
                    </div>

                    {/* Crypto Sentiment Bar */}
                    <div>
                      <div className="flex items-center justify-between text-[10px] text-[#64748b] mb-0.5">
                        <span>Crypto</span>
                        <div className="flex items-center gap-1.5">
                          <TrendingUp size={10} className="text-green-500" />
                          <span className="text-green-500">{s.cryptoBullish}%</span>
                          <TrendingDown size={10} className="text-red-500" />
                          <span className="text-red-500">{s.cryptoBearish}%</span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 bg-[#1e1e2a] rounded-full overflow-hidden flex">
                        <div
                          className="h-full bg-green-500/60 rounded-l-full transition-all"
                          style={{ width: `${s.cryptoBullish}%` }}
                        />
                        <div
                          className="h-full bg-red-500/60 transition-all"
                          style={{ width: `${100 - s.cryptoBullish - s.cryptoBearish}%` }}
                        />
                        <div
                          className="h-full bg-yellow-500/60 rounded-r-full transition-all"
                          style={{ width: `${s.cryptoBearish}%` }}
                        />
                      </div>
                    </div>

                    {/* Sentiment list */}
                    {coach.sentiments.slice(0, 3).map(s => {
                      const badge = sentimentBadge[s.sentiment]
                      return (
                        <div key={s.ticker} className={`flex items-start gap-1.5 text-[10px] ${badge.bg} rounded px-1.5 py-1`}>
                          <badge.icon size={10} className={`${badge.color} mt-0.5 shrink-0`} />
                          <div>
                            <span className="font-medium text-[#e2e8f0]">${s.ticker}</span>
                            <span className="text-[#64748b]"> — {s.reasoning.slice(0, 60)}...</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Portfolio Overview */}
      <div className="p-3 border-b border-[#1e1e2a]">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b] mb-2">Portfolio Overview</h3>
        {(() => {
          const pcts = [38.2, 15.3, 8.9, 5.4, 4.2, 3.1, 1.8, 23.1]
          const totalVal = 218000
          const totalChange = -1.2
          return (
            <>
              <div className="space-y-2">
                {['VVV', 'HYPE', 'NBIS', 'ZEC', 'BTC', 'ORBIO', 'BOT', 'Cash'].map((asset, i) => (
                  <div key={asset} className="flex items-center justify-between text-sm">
                    <span className="text-[#e2e8f0]">${asset}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[#64748b]">{pcts[i]}%</span>
                      <div className="w-16 h-1.5 bg-[#1e1e2a] rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500/60 rounded-full" style={{ width: `${pcts[i]}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#1e1e2a] text-xs">
                <span className="text-[#64748b]">Total</span>
                <span className="flex items-center gap-1">
                  <span className="font-medium text-[#e2e8f0]">${(totalVal / 1000).toFixed(0)}k</span>
                  <span className={totalChange >= 0 ? 'text-green-500' : 'text-red-500'}>
                    {totalChange >= 0 ? '+' : ''}{totalChange}%
                  </span>
                </span>
              </div>
            </>
          )
        })()}
      </div>

      {/* Recent Takes */}
      <div className="p-3 border-b border-[#1e1e2a] flex-1">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">Recent Takes</h3>
          <Link href="/alpha" className="text-[#6366f1] text-xs hover:text-indigo-400">
            <TrendingUp size={14} />
          </Link>
        </div>
        <div className="space-y-2">
          {positions.slice(0, 5).map(pos => {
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
                <div className="flex items-center justify-between text-[#64748b] mt-0.5">
                  <span>{coach?.name} · {formatUSD(pos.size)}</span>
                  <span className="text-[10px]">${formatPrice(pos.entry)} → ${formatPrice(pos.currentPrice)}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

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