'use client'

import LeftSidebar from '@/components/LeftSidebar'
import RightSidebar from '@/components/RightSidebar'
import { chatMessages, coaches } from '@/lib/data'
import { formatTimeAgo } from '@/lib/utils'
import { useState } from 'react'
import { Send, Hash, MessageSquare, ThumbsUp, Reply } from 'lucide-react'

const chatRooms = [
  { id: 'global', name: 'Global chat', active: true, desc: '299 members, 13 online' },
  { id: 'pitches', name: 'Pitches', active: false, desc: '27 Nov — latest pitch from Kyle' },
  { id: 'soldge', name: '@solge', active: false, desc: 'Direct messages' },
]

export default function SocialPage() {
  const [newMessage, setNewMessage] = useState('')
  const [activeRoom, setActiveRoom] = useState('global')

  return (
    <div className="flex h-[calc(100vh-48px)]">
      <LeftSidebar />
      <div className="flex-1 flex">
        {/* Chat Rooms Sidebar */}
        <div className="w-64 min-w-0 border-r border-[#1e1e2a] bg-[#0a0a0f] p-3">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">Chats</h3>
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
                  <Hash size={14} />
                  <span>{room.name}</span>
                </div>
                <p className="text-[10px] text-[#4a4a5a] mt-0.5 ml-6">{room.desc}</p>
              </button>
            ))}
          </div>
          <div className="mt-4">
            <button className="text-xs text-[#6366f1] hover:text-indigo-400 px-2">Inactive chats</button>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          <div className="p-3 border-b border-[#1e1e2a] bg-[#0a0a0f]">
            <h2 className="text-sm font-medium flex items-center gap-2">
              <Hash size={16} className="text-[#64748b]" />
              Global chat
              <span className="text-xs text-[#64748b] font-normal">299 members, 13 online</span>
            </h2>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.map(msg => {
              const coach = coaches.find(c => c.name === msg.coach)
              return (
                <div key={msg.id} className="group">
                  <div className="flex items-start gap-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      {coach?.avatar || '?'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{msg.coach}</span>
                        <span className="text-xs text-[#64748b]">{formatTimeAgo(msg.timestamp)}</span>
                      </div>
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
                          <Reply size={12} /> Reply ({msg.replies})
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Message Input */}
          <div className="p-3 border-t border-[#1e1e2a] bg-[#0a0a0f]">
            <div className="flex items-center gap-2 bg-[#111118] border border-[#1e1e2a] rounded-lg px-3 py-2">
              <input
                type="text"
                placeholder="Write to the room…"
                value={newMessage}
                onChange={e => setNewMessage(e.target.value)}
                className="flex-1 bg-transparent text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none"
                onKeyDown={e => {
                  if (e.key === 'Enter' && newMessage.trim()) {
                    // In MVP this would send via WebSocket
                    setNewMessage('')
                  }
                }}
              />
              <button
                onClick={() => {
                  if (newMessage.trim()) setNewMessage('')
                }}
                className="p-1.5 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
              >
                <Send size={14} />
              </button>
            </div>
            <div className="flex items-center gap-2 mt-1 text-[10px] text-[#64748b]">
              <button className="flex items-center gap-1 hover:text-[#e2e8f0]">
                <MessageSquare size={12} /> Text
              </button>
              <span>·</span>
              <button className="flex items-center gap-1 hover:text-[#e2e8f0]">
                Switch to pitch
              </button>
            </div>
          </div>
        </div>
      </div>
      <RightSidebar />
    </div>
  )
}