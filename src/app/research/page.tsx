'use client'

import LeftSidebar from '@/components/LeftSidebar'
import RightSidebar from '@/components/RightSidebar'
import { researchReports } from '@/lib/data'
import { useCoach, useResources, addResource, toggleResourcePin, removeResource } from '@/lib/store'
import { useState, useRef, useMemo } from 'react'
import {
  BookOpen, Clock, User, ExternalLink, MessageSquare, MessageCircle, RefreshCw,
  FolderOpen, Plus, X, Pin, PinOff, Trash2, Upload, Link2, FileText, Check, Search,
  ArrowLeft, Lock,
} from 'lucide-react'
import type { ResearchReport, ResearchBlock } from '@/lib/types'

const MAX_UPLOAD = 1.5 * 1024 * 1024 // 1.5MB — stored in the browser for now

const kindLabels: Record<ResearchReport['kind'], string> = {
  'state-of-market': 'State of the Market',
  xrp: 'XRP',
  macro: 'Macro',
  defi: 'DeFi',
}

// ─── Document renderer (Word-style) ────────────────────
function DocBlock({ block }: { block: ResearchBlock }) {
  switch (block.type) {
    case 'heading':
      return <h2 className="text-[22px] font-bold text-white mt-8 mb-3 leading-snug">{block.text}</h2>
    case 'subheading':
      return <h3 className="text-[16px] font-semibold text-[#e2e8f0] mt-6 mb-2">{block.text}</h3>
    case 'paragraph':
      return <p className="text-[15px] text-[#c8d0da] leading-[1.85] mb-4">{block.text}</p>
    case 'bullets':
      return (
        <ul className="mb-4 space-y-2">
          {(block.items || []).map((it, i) => (
            <li key={i} className="flex items-start gap-2 text-[15px] text-[#c8d0da] leading-[1.8]">
              <span className="text-indigo-400 mt-1.5 shrink-0">•</span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      )
    case 'quote':
      return (
        <blockquote className="border-l-2 border-indigo-500/60 pl-4 my-5 text-[15px] italic text-[#94a3b8] leading-[1.8]">
          {block.text}
        </blockquote>
      )
    case 'image':
      return (
        <figure className="my-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={block.imageUrl} alt={block.caption || ''} className="w-full rounded-lg border border-[#1e1e2a]" />
          {block.caption && <figcaption className="text-[11px] text-[#4a4a5a] mt-1.5 text-center">{block.caption}</figcaption>}
        </figure>
      )
    case 'divider':
      return <div className="h-px bg-[#1e1e2a] my-6" />
    default:
      return null
  }
}

export default function ResearchPage() {
  const coach = useCoach()
  const resources = useResources()
  const [activeTab, setActiveTab] = useState<'articles' | 'market-updates' | 'resources'>('articles')
  const [search, setSearch] = useState('')
  const [kindFilter, setKindFilter] = useState<'all' | ResearchReport['kind']>('all')
  const [openReport, setOpenReport] = useState<ResearchReport | null>(null)

  // Resource form (coaches only)
  const [showAddResource, setShowAddResource] = useState(false)
  const [resourceForm, setResourceForm] = useState({ title: '', description: '', url: '' })
  const [uploadedFile, setUploadedFile] = useState<{ fileName: string; dataUrl: string } | null>(null)
  const [resourceError, setResourceError] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File | undefined) => {
    setResourceError(null)
    if (!file) { setUploadedFile(null); return }
    if (file.size > MAX_UPLOAD) {
      setResourceError(`"${file.name}" is ${(file.size / 1024 / 1024).toFixed(1)}MB. Uploads are capped at 1.5MB until cloud storage is wired.`)
      setUploadedFile(null)
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setUploadedFile({ fileName: file.name, dataUrl: String(reader.result) })
      setResourceForm(f => ({ ...f, title: f.title || file.name.replace(/\.[^.]+$/, '') }))
    }
    reader.readAsDataURL(file)
  }

  const submitResource = () => {
    if (!coach) return
    const title = resourceForm.title.trim()
    if (!title) { setResourceError('Give the resource a title.'); return }
    if (!resourceForm.url.trim() && !uploadedFile) {
      setResourceError('Add a link or upload a file.')
      return
    }
    addResource({
      title,
      description: resourceForm.description.trim() || undefined,
      url: resourceForm.url.trim() || undefined,
      fileName: uploadedFile?.fileName,
      dataUrl: uploadedFile?.dataUrl,
      author: coach,
    })
    setResourceForm({ title: '', description: '', url: '' })
    setUploadedFile(null)
    setResourceError(null)
    setShowAddResource(false)
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return researchReports
      .filter(r => {
        if (kindFilter !== 'all' && r.kind !== kindFilter) return false
        if (!q) return true
        const hay = `${r.title} ${r.subtitle || ''} ${r.summary} ${r.tags.join(' ')} ${r.authorName} ${JSON.stringify(r.blocks)}`.toLowerCase()
        return hay.includes(q)
      })
      .sort((a, b) => b.timestamp - a.timestamp)
  }, [search, kindFilter])

  const marketUpdates = [
    { id: 'mu1', source: 'Skool', title: 'Market Open Brief — 2 Dec 2026', summary: 'BTC holding $58k, VVV down 8% on profit-taking after Black Friday run. HYPE showing resilience. NVDA continues slide.', author: 'solge', time: '30 min ago', tags: ['daily', 'macro'] },
    { id: 'mu2', source: 'Slack', title: 'Weekly Positions Check-In', summary: 'Team positions update: VVV still largest collective position. NBIS approaching Nasdaq-100 line. Consider trimming ZEC into strength.', author: 'Keegan', time: '2h ago', tags: ['positions', 'team'] },
    { id: 'mu3', source: 'Skool', title: 'AI x Crypto Landscape — Weekly Roundup', summary: 'New AI agent launches slowing down. Infrastructure plays (VENICE, HYPE) outperforming pure AI tokens. Focus on revenue-generating protocols.', author: 'solge', time: '4h ago', tags: ['ai', 'weekly'] },
    { id: 'mu4', source: 'Slack', title: 'NVDA — Technical Update', summary: 'NVDA down another 0.3%. RSI suggesting oversold but no reversal signal yet. Patience advised — don\'t catch the knife.', author: 'Joni', time: '6h ago', tags: ['technical', 'watch'] },
    { id: 'mu5', source: 'Skool', title: 'DeFi Deep Dive: Perp DEX Market Share', summary: 'Hyperliquid capturing 40% of perp DEX volume. dYdX losing ground. Key metrics to watch: open interest, fee generation, and validator set growth.', author: 'DeFi Mo', time: '8h ago', tags: ['defi', 'research'] },
  ]

  // ─── Reader view ──────────────────────────────────────
  if (openReport) {
    const r = openReport
    return (
      <div className="flex h-[calc(100vh-48px)]">
        <LeftSidebar />
        <div className="flex-1 overflow-y-auto">
          <div className="border-b border-[#1e1e2a] px-4 py-2.5 sticky top-0 bg-[#0a0a0f]/95 backdrop-blur z-10">
            <div className="flex items-center justify-between max-w-[760px] mx-auto">
              <button
                onClick={() => setOpenReport(null)}
                className="flex items-center gap-1.5 text-xs text-[#64748b] hover:text-[#e2e8f0]"
              >
                <ArrowLeft size={13} /> All research
              </button>
              <div className="flex items-center gap-3">
                {r.skoolUrl && (
                  <a
                    href={r.skoolUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-green-400 hover:text-green-300"
                  >
                    Open on Skool <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </div>
          </div>

          <article className="max-w-[760px] mx-auto px-6 py-10">
            <div className="flex items-center gap-2 mb-3">
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                r.access === 'members' ? 'bg-indigo-500/20 text-indigo-300' : 'bg-green-500/20 text-green-300'
              }`}>
                {r.access === 'members' ? 'Members' : 'Public'}
              </span>
              <span className="text-[11px] text-[#64748b]">{kindLabels[r.kind]}</span>
            </div>
            <h1 className="text-[34px] font-bold text-white leading-[1.15] tracking-tight">{r.title}</h1>
            {r.subtitle && <p className="text-[18px] text-[#94a3b8] mt-2 leading-snug">{r.subtitle}</p>}
            <div className="flex items-center gap-3 text-xs text-[#64748b] mt-4 pb-5 border-b border-[#1e1e2a]">
              <span className="flex items-center gap-1"><User size={12} /> {r.authorName}</span>
              <span className="flex items-center gap-1"><Clock size={12} /> {r.date} · {r.readTime}</span>
            </div>

            <div className="mt-6">
              {r.blocks.map((b, i) => <DocBlock key={i} block={b} />)}
            </div>

            <div className="mt-10 pt-5 border-t border-[#1e1e2a] flex items-center gap-2 flex-wrap">
              {r.tags.map(t => (
                <span key={t} className="text-[10px] bg-[#1e1e2a] text-[#64748b] px-2 py-0.5 rounded">#{t}</span>
              ))}
            </div>
          </article>
        </div>
        <RightSidebar />
      </div>
    )
  }

  // ─── List view ────────────────────────────────────────
  return (
    <div className="flex h-[calc(100vh-48px)]">
      <LeftSidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 border-b border-[#1e1e2a]">
          <h1 className="text-lg font-semibold">Research</h1>
          <p className="text-sm text-[#64748b] mt-0.5">
            Long-form market reports from the APU research desk. Free essays open to members.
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
            Reports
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
          <button
            onClick={() => setActiveTab('resources')}
            className={`px-4 py-2.5 text-sm border-b-2 transition-colors ${
              activeTab === 'resources'
                ? 'border-indigo-500 text-white font-medium'
                : 'border-transparent text-[#64748b] hover:text-[#e2e8f0]'
            }`}
          >
            <FolderOpen size={14} className="inline mr-1.5" />
            Resources
            {resources.length > 0 && (
              <span className="ml-1.5 text-[10px] bg-[#1e1e2a] text-[#64748b] px-1.5 py-0.5 rounded">{resources.length}</span>
            )}
          </button>
        </div>

        {activeTab === 'articles' && (
          <>
            {/* Search + filters */}
            <div className="px-4 py-3 border-b border-[#1e1e2a] space-y-2">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b]" />
                <input
                  type="text"
                  placeholder="Search reports by keyword, ticker or theme…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full bg-[#111118] border border-[#1e1e2a] rounded-md pl-9 pr-3 py-2 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
                />
                {search && (
                  <button onClick={() => setSearch('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#e2e8f0]">
                    <X size={13} />
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {(['all', 'state-of-market', 'xrp'] as const).map(k => (
                  <button
                    key={k}
                    onClick={() => setKindFilter(k)}
                    className={`px-3 py-1 text-xs rounded-md transition-colors ${
                      kindFilter === k
                        ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/30'
                        : 'bg-[#111118] text-[#64748b] border border-[#1e1e2a] hover:border-[#2a2a3a]'
                    }`}
                  >
                    {k === 'all' ? 'All' : kindLabels[k]}
                  </button>
                ))}
                <span className="text-[10px] text-[#3a3a4a] ml-auto">{filtered.length} reports</span>
              </div>
            </div>

            {/* Report list */}
            <div className="max-w-[760px] mx-auto px-4 py-2">
              {filtered.length === 0 && (
                <div className="text-center py-12 text-sm text-[#64748b]">Nothing matches that search.</div>
              )}
              {filtered.map(r => (
                <button
                  key={r.id}
                  onClick={() => setOpenReport(r)}
                  className="w-full text-left py-5 border-b border-[#1e1e2a] group"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                      r.access === 'members' ? 'bg-indigo-500/20 text-indigo-300' : 'bg-green-500/20 text-green-300'
                    }`}>
                      {r.access === 'members' ? 'Members' : 'Public'}
                    </span>
                    <span className="text-[11px] text-[#64748b]">{kindLabels[r.kind]}</span>
                    <span className="text-[11px] text-[#4a4a5a] ml-auto">{r.date}</span>
                  </div>
                  <h2 className="text-[19px] font-semibold text-[#e2e8f0] group-hover:text-white leading-snug transition-colors">
                    {r.title}
                  </h2>
                  {r.subtitle && (
                    <p className="text-[13px] text-[#64748b] mt-1 leading-snug">{r.subtitle}</p>
                  )}
                  <div className="flex items-center gap-3 text-[11px] text-[#4a4a5a] mt-2">
                    <span className="flex items-center gap-1"><User size={10} /> {r.authorName}</span>
                    <span className="flex items-center gap-1"><Clock size={10} /> {r.readTime}</span>
                    <span className="flex items-center gap-1 ml-auto text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      Read <ExternalLink size={10} />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <div className="max-w-[760px] mx-auto px-4 pb-6">
              <div className="p-3 rounded-lg bg-gradient-to-r from-green-600/10 to-transparent border border-green-600/20">
                <div className="flex items-center gap-2">
                  <Lock size={14} className="text-green-500" />
                  <span className="text-sm font-medium text-green-400">Pulled from APU Skool</span>
                </div>
                <p className="text-xs text-[#64748b] mt-1">
                  These reports are Joni&apos;s write-ups from Altcoin Pro Crypto University. Tap a report to read it here in full.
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
                </div>
              </div>
            ))}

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
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs text-[#64748b]">
                Sheets, docs and links the coaches use. Newest first, pinned stay on top.
              </p>
              {coach ? (
                <button
                  onClick={() => setShowAddResource(v => !v)}
                  className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-colors"
                >
                  <Plus size={12} /> Add resource
                </button>
              ) : (
                <span className="text-[10px] text-[#3a3a4a]">Sign in as a coach to upload</span>
              )}
            </div>

            {coach && showAddResource && (
              <div className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a] space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium">New resource</h3>
                  <button onClick={() => { setShowAddResource(false); setResourceError(null) }} className="text-[#64748b] hover:text-[#e2e8f0]">
                    <X size={14} />
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Title"
                  value={resourceForm.title}
                  onChange={e => setResourceForm({ ...resourceForm, title: e.target.value })}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
                />
                <input
                  type="text"
                  placeholder="Description (optional)"
                  value={resourceForm.description}
                  onChange={e => setResourceForm({ ...resourceForm, description: e.target.value })}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
                />
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Link2 size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#4a4a5a]" />
                    <input
                      type="url"
                      placeholder="Link (sheet, doc, article)"
                      value={resourceForm.url}
                      onChange={e => setResourceForm({ ...resourceForm, url: e.target.value })}
                      className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md pl-7 pr-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <span className="text-[10px] text-[#4a4a5a]">or</span>
                  <input ref={fileRef} type="file" className="hidden" onChange={e => handleFile(e.target.files?.[0])} />
                  <button
                    onClick={() => fileRef.current?.click()}
                    className="flex items-center gap-1 text-xs bg-[#1e1e2a] text-[#64748b] hover:text-[#e2e8f0] px-2.5 py-1.5 rounded-md"
                  >
                    <Upload size={12} /> Upload
                  </button>
                </div>
                {uploadedFile && (
                  <div className="flex items-center gap-1.5 text-xs text-green-500">
                    <FileText size={12} /> {uploadedFile.fileName}
                    <button onClick={() => setUploadedFile(null)} className="text-[#64748b] hover:text-red-400">
                      <X size={11} />
                    </button>
                  </div>
                )}
                {resourceError && <p className="text-xs text-yellow-500">{resourceError}</p>}
                <div className="flex items-center gap-2">
                  <button
                    onClick={submitResource}
                    className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-colors"
                  >
                    <Check size={12} /> Add to Resources
                  </button>
                  <p className="text-[10px] text-[#4a4a5a]">Uploads up to 1.5MB, stored in this browser until cloud storage is wired.</p>
                </div>
              </div>
            )}

            {resources.length === 0 && (
              <div className="text-center py-10 text-sm text-[#64748b]">No resources yet.</div>
            )}

            {resources.map(resource => (
              <div
                key={resource.id}
                className={`p-4 rounded-lg bg-[#111118] border transition-colors ${
                  resource.pinned ? 'border-indigo-500/40' : 'border-[#1e1e2a] hover:border-[#2a2a3a]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0">
                    <FileText size={15} className={resource.pinned ? 'text-indigo-400 mt-0.5 shrink-0' : 'text-[#64748b] mt-0.5 shrink-0'} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium">{resource.title}</span>
                        {resource.pinned && (
                          <span className="text-[9px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded font-medium flex items-center gap-0.5">
                            <Pin size={8} /> Pinned
                          </span>
                        )}
                      </div>
                      {resource.description && (
                        <p className="text-sm text-[#64748b] mt-1 leading-relaxed">{resource.description}</p>
                      )}
                      <div className="flex items-center gap-3 text-[11px] text-[#4a4a5a] mt-1.5">
                        <span className="flex items-center gap-1"><User size={10} /> {resource.author}</span>
                        <span className="flex items-center gap-1">
                          <Clock size={10} /> {new Date(resource.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                        </span>
                        {resource.fileName && <span className="truncate max-w-[180px]">{resource.fileName}</span>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {(resource.url || resource.dataUrl) && (
                      <a
                        href={resource.url || resource.dataUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#64748b] hover:text-indigo-400 p-1"
                        title={resource.dataUrl ? 'Open file' : 'Open link'}
                      >
                        <ExternalLink size={13} />
                      </a>
                    )}
                    {coach && (
                      <>
                        <button
                          onClick={() => toggleResourcePin(resource.id)}
                          className={`p-1 ${resource.pinned ? 'text-indigo-400 hover:text-indigo-300' : 'text-[#64748b] hover:text-indigo-400'}`}
                          title={resource.pinned ? 'Unpin' : 'Pin to top'}
                        >
                          {resource.pinned ? <PinOff size={13} /> : <Pin size={13} />}
                        </button>
                        <button
                          onClick={() => removeResource(resource.id)}
                          className="text-[#64748b] hover:text-red-400 p-1"
                          title="Remove resource"
                        >
                          <Trash2 size={13} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
      <RightSidebar />
    </div>
  )
}