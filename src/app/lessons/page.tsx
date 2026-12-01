'use client'

import LeftSidebar from '@/components/LeftSidebar'
import RightSidebar from '@/components/RightSidebar'
import { lessons } from '@/lib/data'
import { useState } from 'react'
import { BookOpen, Clock, User, ArrowRight, Search, GraduationCap, Tag, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react'

export default function LessonsPage() {
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [tagFilter, setTagFilter] = useState<string | null>(null)

  const allTags = Array.from(new Set(lessons.flatMap(l => l.tags)))

  const filtered = lessons.filter(l => {
    const matchesSearch = !search || 
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.description.toLowerCase().includes(search.toLowerCase()) ||
      l.tags.some(t => t.includes(search.toLowerCase()))
    const matchesTag = !tagFilter || l.tags.includes(tagFilter)
    return matchesSearch && matchesTag
  })

  return (
    <div className="flex h-[calc(100vh-48px)]">
      <LeftSidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 border-b border-[#1e1e2a]">
          <div className="flex items-center gap-2">
            <GraduationCap size={20} className="text-indigo-400" />
            <h1 className="text-lg font-semibold">Lessons</h1>
          </div>
          <p className="text-sm text-[#64748b] mt-0.5">
            Curated lessons from Altcoin Pro Crypto University on Skool
          </p>
        </div>

        {/* Search + Tags */}
        <div className="px-4 py-2 border-b border-[#1e1e2a] space-y-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4a4a5a]" />
            <input
              type="text"
              placeholder="Search lessons..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-[#111118] border border-[#1e1e2a] rounded-md pl-8 pr-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#4a4a5a] focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setTagFilter(null)}
              className={`text-[10px] px-2 py-0.5 rounded-full transition-colors ${
                !tagFilter ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/30' : 'bg-[#1e1e2a] text-[#64748b] hover:text-[#e2e8f0]'
              }`}
            >
              All
            </button>
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setTagFilter(tag === tagFilter ? null : tag)}
                className={`text-[10px] px-2 py-0.5 rounded-full transition-colors capitalize ${
                  tagFilter === tag ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/30' : 'bg-[#1e1e2a] text-[#64748b] hover:text-[#e2e8f0]'
                }`}
              >
                {tag.replace(/-/g, ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Lesson Cards */}
        <div className="p-4 space-y-3">
          {filtered.map(lesson => (
            <div
              key={lesson.id}
              className="rounded-lg bg-[#111118] border border-[#1e1e2a] hover:border-[#2a2a3a] transition-colors overflow-hidden"
            >
              <div
                className="p-4 cursor-pointer"
                onClick={() => setSelectedLesson(selectedLesson === lesson.id ? null : lesson.id)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] bg-green-500/20 text-green-500 px-1.5 py-0.5 rounded font-medium flex items-center gap-1">
                        <BookOpen size={10} /> Skool
                      </span>
                      <span className="text-sm font-medium">{lesson.title}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-[#64748b]">
                      <span className="flex items-center gap-1">
                        <User size={12} /> {lesson.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {lesson.readTime} · {lesson.date}
                      </span>
                    </div>
                  </div>
                  {selectedLesson === lesson.id ? <ChevronUp size={14} className="text-[#64748b]" /> : <ChevronDown size={14} className="text-[#64748b]" />}
                </div>
                <p className="text-sm text-[#64748b] leading-relaxed">{lesson.description}</p>
                <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                  {lesson.tags.map(tag => (
                    <span key={tag} className="text-[10px] bg-[#1e1e2a] text-[#4a4a5a] px-1.5 py-0.5 rounded capitalize">
                      #{tag.replace(/-/g, ' ')}
                    </span>
                  ))}
                </div>
              </div>

              {/* Expanded Content */}
              {selectedLesson === lesson.id && (
                <div className="px-4 pb-4 pt-0 border-t border-[#1e1e2a]">
                  <div className="prose prose-invert prose-sm max-w-none mt-3 text-[#c8d0da] leading-relaxed whitespace-pre-line">
                    {lesson.content.split('\n').map((line, i) => {
                      if (line.startsWith('# ')) return <h1 key={i} className="text-lg font-bold text-[#e2e8f0] mt-4 mb-2">{line.slice(2)}</h1>
                      if (line.startsWith('## ')) return <h2 key={i} className="text-base font-semibold text-[#e2e8f0] mt-3 mb-1.5">{line.slice(3)}</h2>
                      if (line.startsWith('### ')) return <h3 key={i} className="text-sm font-medium text-[#e2e8f0] mt-2 mb-1">{line.slice(4)}</h3>
                      if (line.match(/^\d+\.\s/)) return <li key={i} className="text-sm text-[#c8d0da] ml-4 list-decimal">{line.replace(/^\d+\.\s+/, '')}</li>
                      if (line.startsWith('- ')) return <li key={i} className="text-sm text-[#c8d0da] ml-4 list-disc">{line.slice(2)}</li>
                      if (line.startsWith('**') && line.endsWith('**')) return <p key={i} className="text-sm font-bold text-[#e2e8f0] mt-2">{line.slice(2, -2)}</p>
                      if (line.trim() === '') return <div key={i} className="h-2" />
                      return <p key={i} className="text-sm text-[#c8d0da]">{line}</p>
                    })}
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#1e1e2a] flex items-center justify-between">
                    <span className="text-[10px] text-[#4a4a5a]">Source: Skool — Altcoin Pro Crypto University</span>
                    <button className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                      Open on Skool <ExternalLink size={10} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Skool sync note */}
        <div className="px-4 pb-4">
          <div className="p-3 rounded-lg bg-gradient-to-r from-green-600/10 to-transparent border border-green-600/20">
            <div className="flex items-center gap-2">
              <BookOpen size={16} className="text-green-500" />
              <span className="text-sm font-medium text-green-400">Skool Sync Active</span>
            </div>
            <p className="text-xs text-[#64748b] mt-1">
              Lessons are synced from the Altcoin Pro Crypto University classroom on Skool. 
              New lessons appear here as they&apos;re published.
            </p>
          </div>
        </div>
      </div>
      <RightSidebar />
    </div>
  )
}