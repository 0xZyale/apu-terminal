'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bell, Command, ChevronDown, Bug, User, Check, LayoutGrid } from 'lucide-react'
import { useState } from 'react'
import { coaches } from '@/lib/data'
import { useCoach, signInCoach } from '@/lib/store'
import { useEditMode, setEditMode } from '@/lib/site'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Social', href: '/social' },
  { label: 'Alpha', href: '/alpha' },
  { label: 'Lessons', href: '/lessons' },
  { label: 'Research', href: '/research' },
]

export default function TopNav() {
  const pathname = usePathname()
  const coach = useCoach()
  const editing = useEditMode()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="h-12 border-b border-[#1e1e2a] flex items-center px-4 bg-[#0a0a0f] z-50">
      <div className="flex items-center gap-2 mr-8">
        <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center text-xs font-bold">AP</div>
        <span className="font-semibold text-sm tracking-tight">APU Terminal</span>
        <span className="text-[10px] text-[#22c55e] ml-1 flex items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1 live-dot" />
          BETA
        </span>
      </div>

      <div className="flex items-center gap-1">
        {navItems.map(item => {
          const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 py-1.5 text-sm rounded-md transition-colors ${
                active
                  ? 'bg-[#1e1e2a] text-white font-medium'
                  : 'text-[#64748b] hover:text-[#e2e8f0] hover:bg-[#16161f]'
              }`}
            >
              {item.label}
            </Link>
          )
        })}
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button className="p-1.5 rounded-md hover:bg-[#16161f] text-[#64748b] relative">
          <Bell size={16} />
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center font-bold text-white">7</span>
        </button>
        <button className="p-1.5 rounded-md hover:bg-[#16161f] text-[#64748b]">
          <Command size={16} />
        </button>
        <Link
          href="/report"
          className="p-1.5 rounded-md hover:bg-[#16161f] text-[#64748b] hover:text-yellow-500 relative group"
          title="Report a bug (⌘⇧S)"
        >
          <Bug size={16} />
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-[#1e1e1e] text-[10px] text-[#64748b] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity pointer-events-none">
            ⌘⇧S
          </span>
        </Link>
        <div className="relative flex items-center gap-1.5 pl-2 border-l border-[#1e1e2a]">
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="flex items-center gap-1.5 hover:bg-[#16161f] rounded-md px-1 py-1 transition-colors"
            title={coach ? 'Signed in as coach' : 'Sign in as a coach'}
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${coach ? 'bg-indigo-600' : 'bg-[#2a2a3a] text-[#64748b]'}`}>
              {coach ? coach.slice(0, 2).toUpperCase() : <User size={12} />}
            </div>
            <span className="text-sm">{coach ?? 'Guest'}</span>
            {coach && <span className="text-[9px] bg-green-500/20 text-green-500 px-1 py-0.5 rounded font-medium">COACH</span>}
            <ChevronDown size={14} className="text-[#64748b]" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full mt-1 w-56 bg-[#111118] border border-[#1e1e2a] rounded-lg shadow-xl z-50 py-1">
              <p className="px-3 py-1 text-[10px] uppercase tracking-wider text-[#4a4a5a]">View as</p>
              <button
                onClick={() => { signInCoach(null); setMenuOpen(false) }}
                className="w-full flex items-center justify-between px-3 py-1.5 text-sm text-[#64748b] hover:bg-[#16161f] hover:text-[#e2e8f0]"
              >
                <span className="flex items-center gap-2"><User size={12} /> Guest / viewer</span>
                {!coach && <Check size={12} className="text-indigo-400" />}
              </button>
              <p className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-wider text-[#4a4a5a]">Coaches</p>
              {coaches.map(c => (
                <button
                  key={c.name}
                  onClick={() => { signInCoach(c.name); setMenuOpen(false) }}
                  className="w-full flex items-center justify-between px-3 py-1.5 text-sm text-[#64748b] hover:bg-[#16161f] hover:text-[#e2e8f0]"
                >
                  <span className="flex items-center gap-2">
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold ${c.active ? 'bg-indigo-600 text-white' : 'bg-[#2a2a3a]'}`}>{c.avatar}</span>
                    {c.name}
                  </span>
                  {coach === c.name && <Check size={12} className="text-indigo-400" />}
                </button>
              ))}
              <p className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-wider text-[#4a4a5a] border-t border-[#1e1e2a] mt-1">
                Site
              </p>
              <button
                onClick={() => { setEditMode(!editing); setMenuOpen(false) }}
                className={`w-full flex items-center justify-between px-3 py-1.5 text-sm hover:bg-[#16161f] ${
                  editing ? 'text-indigo-300' : 'text-[#64748b] hover:text-[#e2e8f0]'
                }`}
              >
                <span className="flex items-center gap-2"><LayoutGrid size={12} /> Site edit mode</span>
                {editing && <Check size={12} className="text-indigo-400" />}
              </button>
              <p className="px-3 pb-2 pt-1 text-[10px] text-[#3a3a4a]">
                Reorder sections, hide portfolio, save settings. Coaches only.
              </p>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}