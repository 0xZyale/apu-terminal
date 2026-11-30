'use client'

import LeftSidebar from '@/components/LeftSidebar'
import RightSidebar from '@/components/RightSidebar'
import { positions, coaches } from '@/lib/data'
import { formatPrice, formatChange, formatUSD, getChangeColor, formatTimeAgo } from '@/lib/utils'
import { useState } from 'react'
import { Plus, X, TrendingUp, ArrowUpDown } from 'lucide-react'

export default function PositionsPage() {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    coin: '',
    ticker: '',
    side: 'long' as 'long' | 'short',
    entry: 0,
    size: 0,
    thesis: '',
    coach: '',
  })

  const activePositions = positions.filter(p => p.side !== 'closed')
  const closedPositions = positions.filter(p => p.side === 'closed')

  return (
    <div className="flex h-[calc(100vh-48px)]">
      <LeftSidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 border-b border-[#1e1e2a]">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold">Positions</h1>
              <p className="text-sm text-[#64748b] mt-0.5">
                {activePositions.length} active · Total value: {formatUSD(activePositions.reduce((s, p) => s + p.size, 0))}
              </p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-md text-sm transition-colors"
            >
              <Plus size={14} />
              New position
            </button>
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
                <input
                  type="text"
                  placeholder="e.g. Venice Token"
                  value={form.coin}
                  onChange={e => setForm({ ...form, coin: e.target.value })}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="text-xs text-[#64748b] block mb-1">Ticker</label>
                <input
                  type="text"
                  placeholder="e.g. VVV"
                  value={form.ticker}
                  onChange={e => setForm({ ...form, ticker: e.target.value.toUpperCase() })}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="text-xs text-[#64748b] block mb-1">Side</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setForm({ ...form, side: 'long' })}
                    className={`flex-1 py-1.5 rounded-md text-sm transition-colors ${
                      form.side === 'long' ? 'bg-green-500/20 text-green-500 border border-green-500/30' : 'bg-[#0a0a0f] text-[#64748b] border border-[#1e1e2a]'
                    }`}
                  >
                    Long
                  </button>
                  <button
                    onClick={() => setForm({ ...form, side: 'short' })}
                    className={`flex-1 py-1.5 rounded-md text-sm transition-colors ${
                      form.side === 'short' ? 'bg-red-500/20 text-red-500 border border-red-500/30' : 'bg-[#0a0a0f] text-[#64748b] border border-[#1e1e2a]'
                    }`}
                  >
                    Short
                  </button>
                </div>
              </div>
              <div>
                <label className="text-xs text-[#64748b] block mb-1">Coach</label>
                <select
                  value={form.coach}
                  onChange={e => setForm({ ...form, coach: e.target.value })}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] focus:outline-none focus:border-indigo-500"
                >
                  <option value="">Select coach</option>
                  {coaches.map(c => (
                    <option key={c.name} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-[#64748b] block mb-1">Entry Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={form.entry || ''}
                  onChange={e => setForm({ ...form, entry: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="text-xs text-[#64748b] block mb-1">Position Size ($)</label>
                <input
                  type="number"
                  step="100"
                  placeholder="0"
                  value={form.size || ''}
                  onChange={e => setForm({ ...form, size: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div className="col-span-2">
                <label className="text-xs text-[#64748b] block mb-1">Thesis</label>
                <textarea
                  placeholder="Why this position?"
                  value={form.thesis}
                  onChange={e => setForm({ ...form, thesis: e.target.value })}
                  rows={2}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>
            </div>
            <button className="mt-3 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-md text-sm transition-colors">
              Submit Position
            </button>
          </div>
        )}

        {/* Active Positions Table */}
        <div className="p-4">
          <h3 className="text-sm font-medium mb-3 flex items-center gap-1.5">
            <TrendingUp size={14} className="text-green-500" />
            Active Positions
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
                  <th className="text-right py-2 px-2 font-medium">P&L</th>
                  <th className="text-right py-2 px-2 font-medium">P&L $</th>
                  <th className="text-left py-2 px-2 font-medium">Thesis</th>
                  <th className="text-right py-2 px-2 font-medium">Updated</th>
                </tr>
              </thead>
              <tbody>
                {activePositions.map(pos => {
                  const coach = coaches.find(c => c.name === pos.coach)
                  const pnlDollars = (pos.currentPrice - pos.entry) / pos.entry * pos.size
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
                      <td className="py-2.5 px-2 text-right">${formatPrice(pos.entry)}</td>
                      <td className="py-2.5 px-2 text-right">{formatUSD(pos.size)}</td>
                      <td className="py-2.5 px-2 text-right">${formatPrice(pos.currentPrice)}</td>
                      <td className={`py-2.5 px-2 text-right font-medium ${getChangeColor(pos.pnl)}`}>
                        {formatChange(pos.pnl)}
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
        <div className="px-4 pb-4 grid grid-cols-3 gap-3">
          <div className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a]">
            <p className="text-xs text-[#64748b]">Win Rate</p>
            <p className="text-lg font-semibold text-green-500">80%</p>
          </div>
          <div className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a]">
            <p className="text-xs text-[#64748b]">Avg Return</p>
            <p className="text-lg font-semibold text-green-500">+13.3%</p>
          </div>
          <div className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a]">
            <p className="text-xs text-[#64748b]">Largest Position</p>
            <p className="text-lg font-semibold text-[#e2e8f0]">$VVV — $43k</p>
          </div>
        </div>
      </div>
      <RightSidebar />
    </div>
  )
}