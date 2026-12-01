'use client'

import { coaches, positions, focusCoins, focusLPs } from '@/lib/data'
import { formatPrice, formatChange, formatUSD, getChangeColor } from '@/lib/utils'
import Link from 'next/link'
import { useState } from 'react'
import { Plus, TrendingUp, TrendingDown, Minus, Wallet, Target, Layers, ChevronDown } from 'lucide-react'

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

      {/* Coins We're Focusing On */}
      <div className="p-3 border-b border-[#1e1e2a]">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b] mb-2">Coins We're Focusing On</h3>
        <div className="space-y-2">
          {focusCoins.map(coin => {
            const actionColors: Record<string, string> = {
              accumulate: 'bg-green-500/20 text-green-500',
              hold: 'bg-yellow-500/20 text-yellow-500',
              trim: 'bg-orange-500/20 text-orange-500',
              sell: 'bg-red-500/20 text-red-500',
            }
            return (
              <div key={coin.ticker} className="px-2 py-1.5 rounded hover:bg-[#16161f] transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#e2e8f0]">${coin.ticker}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${actionColors[coin.action]}`}>
                    {coin.action}
                  </span>
                </div>
                <p className="text-[10px] text-[#64748b] mt-0.5 leading-relaxed line-clamp-2">{coin.reasoning}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* LPs We're Focusing On */}
      <div className="p-3 border-b border-[#1e1e2a]">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b] mb-2 flex items-center gap-1.5">
          <Layers size={12} className="text-indigo-400" />
          LPs We're Focusing On
        </h3>
        <div className="space-y-1.5">
          {focusLPs.map(lp => (
            <div key={lp.name} className="px-2 py-1.5 rounded hover:bg-[#16161f] transition-colors">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#e2e8f0]">{lp.name}</span>
                <span className="text-[10px] text-[#4a4a5a]">{lp.protocol}</span>
              </div>
              <p className="text-[10px] text-[#64748b] mt-0.5 leading-relaxed">{lp.thesis}</p>
              <div className="flex items-center gap-2 mt-0.5 text-[10px] text-[#4a4a5a]">
                <span>{lp.chain}</span>
                <span>TVL: {lp.tvl}</span>
              </div>
            </div>
          ))}
        </div>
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

      
    </div>
  )
}