'use client'

import LeftSidebar from '@/components/LeftSidebar'
import RightSidebar from '@/components/RightSidebar'
import { researchArticles } from '@/lib/data'
import { useState } from 'react'
import { BookOpen, Clock, User, ArrowRight, ExternalLink, Filter } from 'lucide-react'

export default function ResearchPage() {
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null)
  const [sourceFilter, setSourceFilter] = useState<'all' | 'skool' | 'member'>('all')

  const filtered = sourceFilter === 'all' 
    ? researchArticles 
    : researchArticles.filter(a => a.source === sourceFilter)

  return (
    <div className="flex h-[calc(100vh-48px)]">
      <LeftSidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 border-b border-[#1e1e2a]">
          <h1 className="text-lg font-semibold">Research</h1>
          <p className="text-sm text-[#64748b] mt-0.5">
            Deep dives, Skool classroom lessons, and coach contributions
          </p>
        </div>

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
      </div>
      <RightSidebar />
    </div>
  )
}