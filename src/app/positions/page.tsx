'use client'

import LeftSidebar from '@/components/LeftSidebar'
import RightSidebar from '@/components/RightSidebar'
import { positions, coaches } from '@/lib/data'
import { formatPrice, formatChange, formatUSD, getChangeColor, formatTimeAgo } from '@/lib/utils'
import { useSiteSettings } from '@/lib/site'
import { useState } from 'react'
import { Plus, X, TrendingUp, TrendingDown, Minus, Wallet, BarChart3, RefreshCw } from 'lucide-react'

export default function PositionsPage() {
  const hidePortfolio = useSiteSettings().hideCoachPortfolio
  const [showForm, setShowForm] = useState(false)
  const [priceSim, setPriceSim] = useState<Record<string, number>>({})
  const [simActive, setSimActive] = useState(false)
  const [form, setForm] = useState({
    coin: '', ticker: '', side: 'long' as 'long' | 'short',
    entry: 0, size: 0, thesis: '', coach: '',
  })

  // Simulate price fluctuation: apply a random -5% to +5% movement
  const simulatePrices = () => {
    const sim: Record<string, number> = {}
    positions.forEach(p => {
      const change = (Math.random() - 0.5) * 10 // -5% to +5%
      sim[p.id] = p.currentPrice * (1 + change / 100)
    })
    setPriceSim(sim)
    setSimActive(true)
  }

  const resetPrices = () => {
    setPriceSim({})
    setSimActive(false)
  }

  const getPrice = (pos: typeof positions[0]) => priceSim[pos.id] ?? pos.currentPrice
  const getPnl = (pos: typeof positions[0]) => {
    const price = getPrice(pos)
    return ((price - pos.entry) / pos.entry) * 100
  }
  const getPnlDollars = (pos: typeof positions[0]) => {
    const price = getPrice(pos)
    return (price - pos.entry) / pos.entry * pos.size
  }

  const activePositions = positions.filter(p => p.side !== 'closed')
  const closedPositions = positions.filter(p => p.side === 'closed')

  // Aggregate positions per coach
  const coachBreakdown = coaches.map(c => {
    const coachPositions = activePositions.filter(p => p.coach === c.name)
    const totalValue = coachPositions.reduce((s, p) => s + p.size, 0)
    return {
      ...c,
      positions: coachPositions,
      totalValue,
      avgReturn: coachPositions.length > 0
        ? coachPositions.reduce((s, p) => s + (simActive ? getPnl(p) : p.pnl), 0) / coachPositions.length
        : 0,
      equitiesPct: c.stats.equitiesBullish,
      cryptoPct: c.stats.cryptoBullish,
    }
  }).filter(c => c.totalValue > 0)

  const totalPortfolioValue = activePositions.reduce((s, p) => s + p.size, 0)
  const totalPnl = activePositions.reduce((s, p) => s + (simActive ? getPnlDollars(p) : (p.currentPrice - p.entry) / p.entry * p.size), 0)

  return (
    <div className="flex h-[calc(100vh-48px)]">
      <LeftSidebar />
      <div className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="p-4 border-b border-[#1e1e2a]">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold">Positions</h1>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-sm text-[#64748b]">
                  {activePositions.length} active{hidePortfolio ? '' : ` · ${formatUSD(totalPortfolioValue)}`}
                </span>
                {!hidePortfolio && (
                  <span className={`text-sm font-medium flex items-center gap-1 ${totalPnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {totalPnl >= 0 ? '+' : ''}{formatUSD(totalPnl)}
                    {simActive && <span className="text-[10px] text-[#64748b] font-normal">(simulated)</span>}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={simActive ? resetPrices : simulatePrices}
                className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-md transition-colors ${
                  simActive
                    ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
                    : 'bg-[#111118] text-[#64748b] border border-[#1e1e2a] hover:border-[#2a2a3a]'
                }`}
              >
                <RefreshCw size={12} className={simActive ? 'animate-spin' : ''} />
                {simActive ? 'Reset prices' : 'Simulate fluctuation'}
              </button>
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-md text-sm transition-colors"
              >
                <Plus size={14} />
                New position
              </button>
            </div>
          </div>
        </div>

        {/* New Position Form */}
        {showForm && (
          <div className="p-4 border-b border-[#1e1e2a] bg-[#111118]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium">Open New Position</h3>
              <button onClick={() => setShowForm(false)} className="text-[#64748b] hover:text-[#e2e8f0]">
                <X size={16} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-[#64748b] block mb-1">Coin Name</label>
                <input type="text" placeholder="e.g. Venice Token" value={form.coin} onChange={e => setForm({ ...form, coin: e.target.value })}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label className="text-xs text-[#64748b] block mb-1">Ticker</label>
                <input type="text" placeholder="e.g. VVV" value={form.ticker} onChange={e => setForm({ ...form, ticker: e.target.value.toUpperCase() })}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label className="text-xs text-[#64748b] block mb-1">Side</label>
                <div className="flex gap-2">
                  <button onClick={() => setForm({ ...form, side: 'long' })}
                    className={`flex-1 py-1.5 rounded-md text-sm transition-colors ${form.side === 'long' ? 'bg-green-500/20 text-green-500 border border-green-500/30' : 'bg-[#0a0a0f] text-[#64748b] border border-[#1e1e2a]'}`}>Long</button>
                  <button onClick={() => setForm({ ...form, side: 'short' })}
                    className={`flex-1 py-1.5 rounded-md text-sm transition-colors ${form.side === 'short' ? 'bg-red-500/20 text-red-500 border border-red-500/30' : 'bg-[#0a0a0f] text-[#64748b] border border-[#1e1e2a]'}`}>Short</button>
                </div>
              </div>
              <div>
                <label className="text-xs text-[#64748b] block mb-1">Coach</label>
                <select value={form.coach} onChange={e => setForm({ ...form, coach: e.target.value })}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] focus:outline-none focus:border-indigo-500">
                  <option value="">Select coach</option>
                  {coaches.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-[#64748b] block mb-1">Entry Price ($)</label>
                <input type="number" step="0.01" placeholder="0.00" value={form.entry || ''} onChange={e => setForm({ ...form, entry: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label className="text-xs text-[#64748b] block mb-1">Position Size ($)</label>
                <input type="number" step="100" placeholder="0" value={form.size || ''} onChange={e => setForm({ ...form, size: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500" />
              </div>
              <div className="col-span-2">
                <label className="text-xs text-[#64748b] block mb-1">Thesis</label>
                <textarea placeholder="Why this position?" value={form.thesis} onChange={e => setForm({ ...form, thesis: e.target.value })} rows={2}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500 resize-none" />
              </div>
            </div>
            <button className="mt-3 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-md text-sm transition-colors">
              Submit Position
            </button>
          </div>
        )}

        {/* Coach Positioning Overview */}
        <div className="p-4 border-b border-[#1e1e2a]">
          <h3 className="text-sm font-medium mb-3 flex items-center gap-1.5">
            <BarChart3 size={14} className="text-indigo-400" />
            Coach Positioning
          </h3>
          <div className="grid grid-cols-4 gap-3">
            {coachBreakdown.map(c => (
              <div key={c.name} className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] font-bold">{c.avatar}</div>
                  <span className="text-sm font-medium">{c.name}</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  {!hidePortfolio && (
                    <>
                      <div className="flex items-center justify-between text-[#64748b]">
                        <span>Portfolio</span>
                        <span className="text-[#e2e8f0]">{formatUSD(c.totalValue)}</span>
                      </div>
                      <div className="flex items-center justify-between text-[#64748b]">
                        <span>Avg return</span>
                        <span className={c.avgReturn >= 0 ? 'text-green-500' : 'text-red-500'}>{c.avgReturn >= 0 ? '+' : ''}{c.avgReturn.toFixed(1)}%</span>
                      </div>
                    </>
                  )}
                  <div>
                    <div className="flex items-center justify-between text-[10px] text-[#64748b] mb-0.5">
                      <span>Equities <TrendingUp size={10} className="inline text-green-500" /></span>
                      <span className="text-green-500">{c.stats.equitiesBullish}%</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-[#64748b] mb-0.5">
                      <span>Crypto <TrendingUp size={10} className="inline text-green-500" /></span>
                      <span className="text-green-500">{c.stats.cryptoBullish}%</span>
                    </div>
                    <div className="flex gap-1">
                      <div className="h-1.5 flex-1 rounded-full bg-green-500/30" style={{ width: `${c.stats.cryptoBullish}%` }} />
                      <div className="h-1.5 flex-1 rounded-full bg-red-500/30" style={{ width: `${c.stats.cryptoBearish}%` }} />
                    </div>
                  </div>
                  {/* Coach top positions */}
                  {c.positions.length > 0 && (
                    <div className="pt-1 border-t border-[#1e1e2a]">
                      <p className="text-[10px] text-[#64748b] mb-1">Top positions</p>
                      {c.positions.slice(0, 2).map(p => (
                        <div key={p.id} className="flex items-center justify-between text-[10px] text-[#64748b]">
                          <span>${p.ticker}</span>
                          <span className={getChangeColor(p.pnl)}>{formatChange(p.pnl)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Positions Table */}
        <div className="p-4">
          <h3 className="text-sm font-medium mb-3 flex items-center gap-1.5">
            <TrendingUp size={14} className="text-green-500" />
            Active Positions
            {simActive && (
              <span className="text-[10px] text-yellow-500 bg-yellow-500/10 px-1.5 py-0.5 rounded">SIMULATED</span>
            )}
          </h3>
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
                  <th className="text-right py-2 px-2 font-medium">P&L %</th>
                  <th className="text-right py-2 px-2 font-medium">P&L $</th>
                  <th className="text-left py-2 px-2 font-medium">Thesis</th>
                  <th className="text-right py-2 px-2 font-medium">Updated</th>
                </tr>
              </thead>
              <tbody>
                {activePositions.map(pos => {
                  const coach = coaches.find(c => c.name === pos.coach)
                  const price = getPrice(pos)
                  const pnl = getPnl(pos)
                  const pnlDollars = getPnlDollars(pos)
                  const hasChanged = simActive && priceSim[pos.id] !== undefined
                  return (
                    <tr key={pos.id} className={`border-b border-[#1e1e2a] hover:bg-[#111118] transition-colors ${hasChanged ? 'bg-yellow-500/5' : ''}`}>
                      <td className="py-2.5 px-2">
                        <div className="flex items-center gap-1.5">
                          <div className="w-4 h-4 rounded-full bg-indigo-600 flex items-center justify-center text-[8px] font-bold">{coach?.avatar || '?'}</div>
                          <span>{pos.coach}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-2 font-medium">${pos.ticker}</td>
                      <td className="py-2.5 px-2">
                        <span className={`text-[10px] px-1.5 py-0.5 rounded ${pos.side === 'long' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>{pos.side}</span>
                      </td>
                      <td className="py-2.5 px-2 text-right">${formatPrice(pos.entry)}</td>
                      <td className="py-2.5 px-2 text-right">{formatUSD(pos.size)}</td>
                      <td className="py-2.5 px-2 text-right">
                        <span>${formatPrice(price)}</span>
                        {hasChanged && (
                          <span className={`text-[10px] ml-1 ${price >= pos.currentPrice ? 'text-green-500' : 'text-red-500'}`}>
                            {price >= pos.currentPrice ? '↑' : '↓'}
                          </span>
                        )}
                      </td>
                      <td className={`py-2.5 px-2 text-right font-medium ${getChangeColor(pnl)}`}>
                        {formatChange(pnl)}
                      </td>
                      <td className={`py-2.5 px-2 text-right font-medium ${getChangeColor(pnlDollars)}`}>
                        {pnlDollars >= 0 ? '+' : ''}${pnlDollars.toFixed(0)}
                      </td>
                      <td className="py-2.5 px-2 text-[#64748b] text-xs max-w-[200px] truncate">{pos.thesis}</td>
                      <td className="py-2.5 px-2 text-right text-xs text-[#64748b]">{formatTimeAgo(pos.updatedAt)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Position Stats */}
        <div className={`px-4 pb-4 grid gap-3 ${hidePortfolio ? 'grid-cols-3' : 'grid-cols-4'}`}>
          {!hidePortfolio && (
            <div className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a]">
              <p className="text-xs text-[#64748b]">Total Portfolio</p>
              <p className="text-lg font-semibold text-[#e2e8f0]">{formatUSD(totalPortfolioValue)}</p>
              <p className={`text-xs ${totalPnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {totalPnl >= 0 ? '+' : ''}{formatUSD(totalPnl)} total P&L
              </p>
            </div>
          )}
          <div className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a]">
            <p className="text-xs text-[#64748b]">Win Rate</p>
            <p className="text-lg font-semibold text-green-500">80%</p>
            <p className="text-xs text-[#64748b]">{activePositions.filter(p => p.pnl > 0).length}/{activePositions.length} profitable</p>
          </div>
          <div className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a]">
            <p className="text-xs text-[#64748b]">Avg Return</p>
            <p className={`text-lg font-semibold ${activePositions.reduce((s, p) => s + p.pnl, 0) / activePositions.length >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {formatChange(activePositions.reduce((s, p) => s + p.pnl, 0) / activePositions.length)}
            </p>
          </div>
          <div className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a]">
            <p className="text-xs text-[#64748b]">Largest Position</p>
            <p className="text-lg font-semibold text-[#e2e8f0]">
              ${activePositions.sort((a, b) => b.size - a.size)[0]?.ticker || '--'}
            </p>
            <p className="text-xs text-[#64748b]">{formatUSD(activePositions.sort((a, b) => b.size - a.size)[0]?.size || 0)}</p>
          </div>
        </div>
      </div>
      <RightSidebar />
    </div>
  )
}