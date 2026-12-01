'use client'

import LeftSidebar from '@/components/LeftSidebar'
import RightSidebar from '@/components/RightSidebar'
import { researchArticles } from '@/lib/data'
import { useState } from 'react'
import { BookOpen, Clock, User, ArrowRight, ExternalLink, Filter, MessageSquare, MessageCircle, RefreshCw } from 'lucide-react'

export default function ResearchPage() {
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null)
  const [sourceFilter, setSourceFilter] = useState<'all' | 'skool' | 'member'>('all')
  const [activeTab, setActiveTab] = useState<'articles' | 'market-updates'>('articles')

  const filtered = sourceFilter === 'all' 
    ? researchArticles 
    : researchArticles.filter(a => a.source === sourceFilter)

  const marketUpdates = [
    { id: 'mu1', source: 'Skool', title: 'Market Open Brief — 2 Dec 2026', summary: 'BTC holding $58k, VVV down 8% on profit-taking after Black Friday run. HYPE showing resilience. NVDA continues slide.', author: 'solge', time: '30 min ago', tags: ['daily', 'macro'] },
    { id: 'mu2', source: 'Slack', title: 'Weekly Positions Check-In', summary: 'Team positions update: VVV still largest collective position. NBIS approaching Nasdaq-100 line. Consider trimming ZEC into strength.', author: 'Keegan', time: '2h ago', tags: ['positions', 'team'] },
    { id: 'mu3', source: 'Skool', title: 'AI x Crypto Landscape — Weekly Roundup', summary: 'New AI agent launches slowing down. Infrastructure plays (VENICE, HYPE) outperforming pure AI tokens. Focus on revenue-generating protocols.', author: 'solge', time: '4h ago', tags: ['ai', 'weekly'] },
    { id: 'mu4', source: 'Slack', title: 'NVDA — Technical Update', summary: 'NVDA down another 0.3%. RSI suggesting oversold but no reversal signal yet. Patience advised — don\'t catch the knife.', author: 'Joni', time: '6h ago', tags: ['technical', 'watch'] },
    { id: 'mu5', source: 'Skool', title: 'DeFi Deep Dive: Perp DEX Market Share', summary: 'Hyperliquid capturing 40% of perp DEX volume. dYdX losing ground. Key metrics to watch: open interest, fee generation, and validator set growth.', author: 'DeFi Mo', time: '8h ago', tags: ['defi', 'research'] },
  ]

  return (
    <div className="flex h-[calc(100vh-48px)]">
      <LeftSidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 border-b border-[#1e1e2a]">
          <h1 className="text-lg font-semibold">Research</h1>
          <p className="text-sm text-[#64748b] mt-0.5">
            Deep dives, market updates, and coach contributions from Skool &amp; Slack
          </p>
        </div>

        {/* Tab bar */}
        <div className="flex border-b border-[#1e1e2a] px-4">
          <button
            onClick={() => setActiveTab('articles')}
            className={`px-4 py-2.5 text-sm border-b-2 transition-colors ${
              activeTab === 'articles'
                ? 'border-indigo-500 text-white font-medium'
                : 'border-transparent text-[#64748b] hover:text-[#e2e8f0]'
            }`}
          >
            <BookOpen size={14} className="inline mr-1.5" />
            Articles
          </button>
          <button
            onClick={() => setActiveTab('market-updates')}
            className={`px-4 py-2.5 text-sm border-b-2 transition-colors ${
              activeTab === 'market-updates'
                ? 'border-indigo-500 text-white font-medium'
                : 'border-transparent text-[#64748b] hover:text-[#e2e8f0]'
            }`}
          >
            <RefreshCw size={14} className="inline mr-1.5" />
            Market Updates
          </button>
        </div>

        {activeTab === 'articles' && (
          <>
            {/* Filter bar */}
            <div className="flex items-center gap-2 px-4 py-2 border-b border-[#1e1e2a]">
              <Filter size={14} className="text-[#64748b]" />
              <button 
                onClick={() => setSourceFilter('all')}
                className={`px-3 py-1 text-xs rounded-md transition-colors ${
                  sourceFilter === 'all' ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/30' : 'bg-[#111118] text-[#64748b] border border-[#1e1e2a] hover:border-[#2a2a3a]'
                }`}
              >
                All
              </button>
              <button 
                onClick={() => setSourceFilter('skool')}
                className={`px-3 py-1 text-xs rounded-md transition-colors ${
                  sourceFilter === 'skool' ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/30' : 'bg-[#111118] text-[#64748b] border border-[#1e1e2a] hover:border-[#2a2a3a]'
                }`}
              >
                <BookOpen size={10} className="inline mr-1" />
                Skool Classroom
              </button>
              <button 
                onClick={() => setSourceFilter('member')}
                className={`px-3 py-1 text-xs rounded-md transition-colors ${
                  sourceFilter === 'member' ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/30' : 'bg-[#111118] text-[#64748b] border border-[#1e1e2a] hover:border-[#2a2a3a]'
                }`}
              >
                Member
              </button>
            </div>

            <div className="p-4 grid gap-3">
              {filtered.map(article => (
                <div
                  key={article.id}
                  className="p-4 rounded-lg bg-[#111118] border border-[#1e1e2a] hover:border-[#2a2a3a] transition-colors cursor-pointer"
                  onClick={() => setSelectedArticle(selectedArticle === article.id ? null : article.id)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                          article.source === 'skool' 
                            ? 'bg-green-500/20 text-green-500' 
                            : 'bg-indigo-500/20 text-indigo-400'
                        }`}>
                          {article.source === 'skool' ? 'Skool' : 'Member'}
                        </span>
                        <span className="text-sm font-medium">{article.title}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-[#64748b]">
                        <span className="flex items-center gap-1">
                          <User size={12} /> {article.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={12} /> {article.readTime} · {article.date}
                        </span>
                      </div>
                    </div>
                    <ExternalLink size={14} className="text-[#64748b] shrink-0" />
                  </div>
                  <p className="text-sm text-[#64748b] leading-relaxed">{article.summary}</p>
                  {selectedArticle === article.id && (
                    <div className="mt-3 pt-3 border-t border-[#1e1e2a]">
                      <p className="text-sm text-[#c8d0da] leading-relaxed">{article.content}</p>
                      <div className="flex items-center gap-2 mt-3">
                        {article.tags.map(tag => (
                          <span key={tag} className="text-[10px] bg-[#1e1e2a] text-[#64748b] px-2 py-0.5 rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <button className="mt-3 text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                        Open full article <ArrowRight size={12} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Skool integration note */}
            <div className="px-4 pb-4">
              <div className="p-3 rounded-lg bg-gradient-to-r from-green-600/10 to-transparent border border-green-600/20">
                <div className="flex items-center gap-2">
                  <BookOpen size={16} className="text-green-500" />
                  <span className="text-sm font-medium text-green-400">Skool Classroom</span>
                </div>
                <p className="text-xs text-[#64748b] mt-1">
                  Research articles marked as <span className="text-green-500">Skool</span> are synced from Altcoin Pro Crypto University lessons.
                  New articles appear here automatically as they&apos;re published on Skool.
                </p>
              </div>
            </div>
          </>
        )}

        {activeTab === 'market-updates' && (
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs text-[#64748b]">
                Live market updates sourced from <strong className="text-green-500">Skool</strong> posts and <strong className="text-indigo-400">Slack</strong> channels.
              </p>
              <button className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                <RefreshCw size={12} /> Refresh
              </button>
            </div>

            {marketUpdates.map(update => (
              <div key={update.id} className="p-4 rounded-lg bg-[#111118] border border-[#1e1e2a] hover:border-[#2a2a3a] transition-colors">
                <div className="flex items-start justify-between mb-1">
                  <div className="flex items-center gap-2">
                    {update.source === 'Skool' ? (
                      <BookOpen size={14} className="text-green-500" />
                    ) : (
                      <MessageSquare size={14} className="text-indigo-400" />
                    )}
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                      update.source === 'Skool' ? 'bg-green-500/20 text-green-500' : 'bg-indigo-500/20 text-indigo-400'
                    }`}>
                      {update.source}
                    </span>
                    <span className="text-sm font-medium">{update.title}</span>
                  </div>
                  <span className="text-[10px] text-[#4a4a5a] shrink-0">{update.time}</span>
                </div>
                <p className="text-sm text-[#64748b] mt-1.5 leading-relaxed">{update.summary}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#64748b] flex items-center gap-1">
                      <User size={10} /> {update.author}
                    </span>
                    <div className="flex gap-1">
                      {update.tags.map(tag => (
                        <span key={tag} className="text-[10px] bg-[#1e1e2a] text-[#4a4a5a] px-1.5 py-0.5 rounded">#{tag}</span>
                      ))}
                    </div>
                  </div>
                  <button className="text-[10px] text-indigo-400 hover:text-indigo-300">View source →</button>
                </div>
              </div>
            ))}

            {/* Integration status */}
            <div className="p-3 rounded-lg bg-gradient-to-r from-indigo-600/5 to-transparent border border-indigo-600/20">
              <div className="flex items-center gap-2">
                <MessageCircle size={16} className="text-indigo-400" />
                <span className="text-sm font-medium text-indigo-400">Slack Integration</span>
              </div>
              <p className="text-xs text-[#64748b] mt-1">
                Market updates from the team&apos;s Slack workspace appear here in real-time.
                Connected channels: <span className="text-indigo-400">#positions</span>, <span className="text-indigo-400">#market-talk</span>.
              </p>
            </div>
            
            <div className="p-3 rounded-lg bg-gradient-to-r from-green-600/5 to-transparent border border-green-600/20">
              <div className="flex items-center gap-2">
                <BookOpen size={16} className="text-green-500" />
                <span className="text-sm font-medium text-green-400">Skool Sync</span>
              </div>
              <p className="text-xs text-[#64748b] mt-1">
                Skool posts from Altcoin Pro Crypto University are synced automatically.
                New posts appear in both Articles and Market Updates.
              </p>
            </div>
          </div>
        )}
      </div>
      <RightSidebar />
    </div>
  )
}