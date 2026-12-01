'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bell, Command, ChevronDown, Bug } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Social', href: '/social' },
  { label: 'Alpha', href: '/alpha' },
  { label: 'Lessons', href: '/lessons' },
  { label: 'Research', href: '/research' },
]

export default function TopNav() {
  const pathname = usePathname()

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
        <div className="flex items-center gap-1.5 pl-2 border-l border-[#1e1e2a]">
          <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold">SO</div>
          <span className="text-sm">@solge</span>
          <ChevronDown size={14} className="text-[#64748b]" />
        </div>
      </div>
    </nav>
  )
}