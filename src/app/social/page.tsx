'use client'

import RightSidebar from '@/components/RightSidebar'
import { chatMessages, coaches } from '@/lib/data'
import { useCoach } from '@/lib/store'
import { useQuote, clearQuote } from '@/lib/quote'
import { QuotedCard } from '@/components/GrabButton'
import { formatTimeAgo } from '@/lib/utils'
import { useState, useEffect, useRef, useMemo } from 'react'
import { Send, Hash, MessageSquare, ThumbsUp, Reply, Lock, CheckCircle, AlertTriangle, Sparkles, Eye, X, PanelLeftClose, PanelLeftOpen, AtSign, ArrowDown } from 'lucide-react'

const chatRooms = [
  { id: 'global', name: 'Global chat', active: true, desc: '299 members, 13 online' },
  { id: 'coaches', name: 'Coaches Team', active: false, desc: 'Private · solge, DeFi Mo, Joni, James, Keegan', private: true },
  { id: 'pitches', name: 'Pitches', active: false, desc: '27 Nov — latest pitch from Kyle' },
  { id: 'ai-reviews', name: 'AI Review', active: false, desc: 'Posts needing AI approval before publishing' },
  { id: 'soldge', name: '@solge', active: false, desc: 'Direct messages' },
]

export default function SocialPage() {
  const coach = useCoach()
  const quote = useQuote()
  const [newMessage, setNewMessage] = useState('')
  const [activeRoom, setActiveRoom] = useState('global')
  const [pitchDraft, setPitchDraft] = useState('')
  const [showPitchForm, setShowPitchForm] = useState(false)
  const [roomsOpen, setRoomsOpen] = useState(true)
  const [posted, setPosted] = useState<{ id: string; text: string; quoteTitle?: string }[]>([])
  const [lastReadTs, setLastReadTs] = useState<number>(() => Date.now() - 1000 * 60 * 30)
  const scrollRef = useRef<HTMLDivElement>(null)
  const mentionRefs = useRef<Record<string, HTMLDivElement | null>>({})

  const coachesMessages = [
    { id: 'cm1', coach: 'solge', text: 'VVV Black Friday numbers look good. Anyone seeing anything weird in the burn data?', timestamp: Date.now() - 600000 },
    { id: 'cm2', coach: 'DeFi Mo', text: 'Burn rate is accelerating as expected. Kyle mentioned 1B ARR by EOY — starting to believe it.', timestamp: Date.now() - 300000 },
    { id: 'cm3', coach: 'Keegan', text: 'NBIS holding $94. Nasdaq-100 rebalancing this week — $97 line is key.', timestamp: Date.now() - 120000 },
    { id: 'cm4', coach: 'Joni', text: 'ZEC up 3% today. Privacy narrative picking up steam with the AI surveillance stories.', timestamp: Date.now() - 60000 },
  ]

  const aiApprovals = [
    {
      id: 'ar1',
      author: 'Keegan',
      text: 'NBIS is set for Nasdaq-100 retention this week. The $97 line is critical — if we hold above it through Friday, the rebalancing flows could push us to $120. Accumulating here.',
      ticker: 'NBIS',
      aiStatus: 'approved',
      aiReasoning: 'Clear thesis with price levels and catalyst. Data supports the call. No red flags.',
      timestamp: Date.now() - 7200000,
    },
    {
      id: 'ar2',
      author: 'Joni',
      text: 'ZEC to $1000. Privacy is the next big narrative. Quantum fears + AI surveillance = perfect storm for privacy coins.',
      ticker: 'ZEC',
      aiStatus: 'needs-review',
      aiReasoning: 'Strong narrative but lacks specific catalyst dates and entry/exit levels. Consider adding concrete price targets and a timeline.',
      timestamp: Date.now() - 3600000,
    },
    {
      id: 'ar3',
      author: 'DeFi Mo',
      text: 'HYPE/SOL pair trade is widening. Capital concentrating in top projects. Going long HYPE, short SOL.',
      ticker: 'HYPE',
      aiStatus: 'unsure',
      aiReasoning: 'Pair trade thesis makes sense but correlation data is mixed this week. Recommend manually reviewing the latest dispersion metrics before posting.',
      timestamp: Date.now() - 1800000,
    },
  ]

  const currentRoom = chatRooms.find(r => r.id === activeRoom) || chatRooms[0]

  // Messages oldest → newest so the latest sits at the bottom of the page.
  const roomMessages = useMemo(() => {
    const base = activeRoom === 'coaches' ? coachesMessages : chatMessages
    const merged = [
      ...base.map(m => ({
        id: m.id,
        coach: m.coach,
        text: m.text,
        timestamp: m.timestamp,
        reactions: (m as { reactions?: { emoji: string; count: number }[] }).reactions || [],
        replies: (m as { replies?: number }).replies || 0,
        mine: false,
        quoteTitle: undefined as string | undefined,
      })),
      ...posted
        .filter(() => activeRoom === 'global')
        .map(m => ({
          id: m.id,
          coach: coach ?? 'You',
          text: m.text,
          timestamp: Date.now(),
          reactions: [] as { emoji: string; count: number }[],
          replies: 0,
          mine: true,
          quoteTitle: m.quoteTitle,
        })),
    ]
    return merged.sort((a, b) => a.timestamp - b.timestamp)
  }, [activeRoom, posted, coach])

  const isMention = (m: { text: string; mine: boolean; coach: string }) =>
    Boolean(coach) && !m.mine && m.text.toLowerCase().includes(`@${String(coach).toLowerCase()}`)

  const unreadMentions = roomMessages.filter(m => isMention(m) && m.timestamp > lastReadTs)

  // Land at the newest message whenever you switch rooms.
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [activeRoom])

  const jumpToMention = () => {
    const first = unreadMentions[0]
    if (!first) return
    mentionRefs.current[first.id]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setLastReadTs(Date.now())
  }

  const jumpToLatest = () => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }

  const submitMessage = () => {
    if (!newMessage.trim()) return
    setPosted(prev => [
      ...prev,
      { id: `local-${Date.now()}`, text: newMessage.trim(), quoteTitle: quote?.title },
    ])
    setNewMessage('')
    clearQuote()
    setLastReadTs(Date.now())
    requestAnimationFrame(() => jumpToLatest())
  }

  return (
    <div className="flex h-[calc(100vh-48px)]">
      <div className="flex-1 flex min-w-0">
        {/* Chat Rooms Sidebar — collapsible so the chat takes the full width */}
        {roomsOpen && (
          <div className="w-56 min-w-0 border-r border-[#1e1e2a] bg-[#0a0a0f] p-3">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">Chats</h3>
              <button
                onClick={() => setRoomsOpen(false)}
                className="text-[#64748b] hover:text-[#e2e8f0] p-0.5"
                title="Hide chat list"
              >
                <PanelLeftClose size={13} />
              </button>
            </div>
            <div className="space-y-0.5">
              {chatRooms.map(room => (
                <button
                  key={room.id}
                  onClick={() => setActiveRoom(room.id)}
                  className={`w-full text-left px-2 py-2 rounded-md text-sm transition-colors ${
                    activeRoom === room.id
                      ? 'bg-[#1e1e2a] text-[#e2e8f0]'
                      : 'text-[#64748b] hover:bg-[#16161f] hover:text-[#e2e8f0]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {room.private ? <Lock size={14} className="text-indigo-400" /> : <Hash size={14} />}
                    <span>{room.name}</span>
                  </div>
                  <p className="text-[10px] text-[#4a4a5a] mt-0.5 ml-6">{room.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="p-3 border-b border-[#1e1e2a] bg-[#0a0a0f]">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium flex items-center gap-2">
                {!roomsOpen && (
                  <button
                    onClick={() => setRoomsOpen(true)}
                    className="text-[#64748b] hover:text-[#e2e8f0] p-0.5"
                    title="Show chat list"
                  >
                    <PanelLeftOpen size={15} />
                  </button>
                )}
                {currentRoom.private ? <Lock size={16} className="text-indigo-400" /> : <Hash size={16} className="text-[#64748b]" />}
                {currentRoom.name}
                {currentRoom.private && <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded">Private</span>}
                <span className="text-xs text-[#64748b] font-normal">{currentRoom.desc}</span>
              </h2>
              {(activeRoom === 'ai-reviews') && (
                <span className="text-xs text-indigo-400 flex items-center gap-1">
                  <Sparkles size={12} /> AI review queue
                </span>
              )}
            </div>
          </div>

          {/* AI Review Queue */}
          {activeRoom === 'ai-reviews' && (
            <div className="p-3 space-y-2 overflow-y-auto flex-1">
              <div className="text-xs text-[#64748b] mb-2">
                Posts needing AI approval before publishing. Review and approve, edit, or reject.
              </div>
              {aiApprovals.map(item => (
                <div key={item.id} className={`p-3 rounded-lg border ${
                  item.aiStatus === 'approved' ? 'bg-green-500/5 border-green-500/20' :
                  item.aiStatus === 'needs-review' ? 'bg-yellow-500/5 border-yellow-500/20' :
                  'bg-orange-500/5 border-orange-500/20'
                }`}>
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{item.author}</span>
                      {item.ticker && (
                        <span className="text-[10px] bg-[#1e1e2a] text-indigo-400 px-1.5 py-0.5 rounded">${item.ticker}</span>
                      )}
                    </div>
                    <span className={`flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded font-medium ${
                      item.aiStatus === 'approved' ? 'bg-green-500/20 text-green-500' :
                      item.aiStatus === 'needs-review' ? 'bg-yellow-500/20 text-yellow-500' :
                      'bg-orange-500/20 text-orange-500'
                    }`}>
                      {item.aiStatus === 'approved' && <><CheckCircle size={10} /> Approved</>}
                      {item.aiStatus === 'needs-review' && <><AlertTriangle size={10} /> Needs Review</>}
                      {item.aiStatus === 'unsure' && <><Eye size={10} /> AI Unsure</>}
                    </span>
                  </div>
                  <p className="text-sm text-[#c8d0da] mt-1">{item.text}</p>
                  <div className="mt-2 p-2 rounded bg-[#111118] border border-[#1e1e2a]">
                    <div className="flex items-center gap-1 text-[10px] text-[#64748b] mb-0.5">
                      <Sparkles size={10} className="text-indigo-400" />
                      AI Review
                    </div>
                    <p className="text-xs text-[#64748b]">{item.aiReasoning}</p>
                  </div>
                  {coach && (
                    <div className="flex items-center gap-2 mt-2">
                      {item.aiStatus !== 'approved' && (
                        <button className="text-xs bg-green-500/20 text-green-500 hover:bg-green-500/30 px-2 py-1 rounded transition-colors flex items-center gap-1">
                          <CheckCircle size={10} /> Approve
                        </button>
                      )}
                      {item.aiStatus === 'approved' && (
                        <button className="text-xs bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 px-2 py-1 rounded transition-colors flex items-center gap-1">
                          <Send size={10} /> Publish
                        </button>
                      )}
                      <button className="text-xs bg-[#1e1e2a] text-[#64748b] hover:text-[#e2e8f0] px-2 py-1 rounded transition-colors">
                        Edit
                      </button>
                      <button className="text-xs text-[#64748b] hover:text-red-400 px-2 py-1 rounded transition-colors">
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Regular chat area */}
          {activeRoom !== 'ai-reviews' && (
            <>
              <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
                {roomMessages.map(msg => {
                  const msgCoach = coaches.find(c => c.name === msg.coach)
                  const mention = isMention(msg)
                  const unread = mention && msg.timestamp > lastReadTs
                  return (
                    <div
                      key={msg.id}
                      ref={el => { mentionRefs.current[msg.id] = el }}
                      className={`group rounded-lg transition-colors ${unread ? 'bg-indigo-500/5 border-l-2 border-indigo-500 pl-3 -ml-1' : ''}`}
                    >
                      <div className="flex items-start gap-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${msg.mine ? 'bg-green-600' : 'bg-indigo-600'}`}>
                          {msg.mine ? (coach ? coach.slice(0, 2).toUpperCase() : 'ME') : (msgCoach?.avatar || '?')}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-medium">{msg.coach}</span>
                            {mention && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-medium flex items-center gap-0.5">
                                <AtSign size={8} /> mentioned you
                              </span>
                            )}
                            <span className="text-xs text-[#64748b]">{msg.mine ? 'just now' : formatTimeAgo(msg.timestamp)}</span>
                          </div>
                          {msg.quoteTitle && (
                            <div className="mt-1 pl-2 border-l-2 border-indigo-500/40 text-[11px] text-[#64748b]">
                              Quoting: {msg.quoteTitle}
                            </div>
                          )}
                          <p className="text-sm text-[#c8d0da] mt-0.5">{msg.text}</p>
                          {msg.reactions.length > 0 && (
                            <div className="flex items-center gap-1.5 mt-1">
                              {msg.reactions.map((r, i) => (
                                <span key={i} className="text-xs bg-[#1e1e2a] px-1.5 py-0.5 rounded inline-flex items-center gap-1">
                                  {r.emoji} {r.count}
                                </span>
                              ))}
                            </div>
                          )}
                          <div className="flex items-center gap-3 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="text-xs text-[#64748b] hover:text-green-500 flex items-center gap-1">
                              <ThumbsUp size={12} /> Like
                            </button>
                            <button className="text-xs text-[#64748b] hover:text-indigo-400 flex items-center gap-1">
                              <Reply size={12} /> Reply {msg.replies ? `(${msg.replies})` : ''}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Mention / latest jump bar */}
              {(unreadMentions.length > 0) && (
                <div className="px-3 -mt-1 pb-1 flex justify-end">
                  <button
                    onClick={jumpToMention}
                    className="flex items-center gap-1.5 text-[11px] bg-indigo-600 text-white hover:bg-indigo-500 px-2.5 py-1.5 rounded-full shadow-lg transition-colors"
                    title="Jump to the first mention you haven't seen"
                  >
                    <AtSign size={11} />
                    {unreadMentions.length} mention{unreadMentions.length > 1 ? 's' : ''}
                  </button>
                </div>
              )}

              {/* Message Input */}
              <div className="p-3 border-t border-[#1e1e2a] bg-[#0a0a0f]">
                {quote && <QuotedCard quote={quote} onRemove={clearQuote} />}
                <div className="flex items-center gap-2 bg-[#111118] border border-[#1e1e2a] rounded-lg px-3 py-2">
                  <input
                    type="text"
                    placeholder={quote ? `Ask about ${quote.ticker ? '$' + quote.ticker : 'this'}…` : (activeRoom === 'coaches' ? "Message the team..." : "Write to the room…")}
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    className="flex-1 bg-transparent text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none"
                    onKeyDown={e => { if (e.key === 'Enter') submitMessage() }}
                  />
                  <button
                    onClick={submitMessage}
                    className="p-1.5 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
                  >
                    <Send size={14} />
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-1 text-[10px] text-[#64748b]">
                  <button className="flex items-center gap-1 hover:text-[#e2e8f0]">
                    <MessageSquare size={12} /> Text
                  </button>
                  {coach && (
                    <>
                      <span>·</span>
                      <button
                        onClick={() => setShowPitchForm(!showPitchForm)}
                        className="flex items-center gap-1 hover:text-indigo-400"
                      >
                        <Sparkles size={12} /> Draft a pull
                      </button>
                    </>
                  )}
                  {coach && activeRoom === 'coaches' && (
                    <>
                      <span>·</span>
                      <button className="flex items-center gap-1 hover:text-indigo-400">
                        <CheckCircle size={12} /> Submit for AI review
                      </button>
                    </>
                  )}
                </div>

                {/* Pitch draft form */}
                {showPitchForm && (
                  <div className="mt-2 p-3 rounded-lg bg-[#111118] border border-[#1e1e2a]">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-xs font-medium flex items-center gap-1">
                        <Sparkles size={12} className="text-indigo-400" /> Draft a pull
                      </h4>
                      <button onClick={() => setShowPitchForm(false)} className="text-[#64748b] hover:text-[#e2e8f0]">
                        <X size={12} />
                      </button>
                    </div>
                    <textarea
                      placeholder="Write your trade idea, callout, or market view..."
                      value={pitchDraft}
                      onChange={e => setPitchDraft(e.target.value)}
                      rows={3}
                      className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded px-2 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500 resize-none mb-2"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => { setShowPitchForm(false); setPitchDraft('') }}
                        className="flex items-center gap-1 text-xs bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 px-2 py-1.5 rounded transition-colors"
                      >
                        <Sparkles size={10} />
                        Submit for AI review
                      </button>
                      <button
                        onClick={() => { setShowPitchForm(false); setPitchDraft('') }}
                        className="text-xs text-[#64748b] hover:text-[#e2e8f0]"
                      >
                        Post directly
                      </button>
                    </div>
                    <p className="text-[10px] text-[#4a4a5a] mt-1">
                      AI reviews for quality, data support, and risk flags before publishing.
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
      <RightSidebar />
    </div>
  )
}
