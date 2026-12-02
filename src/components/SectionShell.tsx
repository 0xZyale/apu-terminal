'use client'

import { ChevronDown, ChevronUp, GripVertical } from 'lucide-react'
import type { ReactNode } from 'react'

/** Collapsible sidebar section. In site edit mode it becomes draggable. */
export default function SectionShell({
  title,
  collapsed,
  onToggle,
  right,
  children,
  editMode,
  dragging,
  onDragStart,
  onDragOver,
  onDrop,
  className = '',
}: {
  title: ReactNode
  collapsed: boolean
  onToggle: () => void
  right?: ReactNode
  children: ReactNode
  editMode: boolean
  dragging: boolean
  onDragStart: () => void
  onDragOver: (e: React.DragEvent) => void
  onDrop: () => void
  className?: string
}) {
  return (
    <div
      draggable={editMode}
      onDragStart={editMode ? onDragStart : undefined}
      onDragOver={editMode ? onDragOver : undefined}
      onDrop={editMode ? onDrop : undefined}
      className={`p-3 border-b border-[#1e1e2a] transition-colors ${className} ${
        editMode ? 'outline-dashed outline-1 outline-indigo-500/40' : ''
      } ${dragging ? 'opacity-50' : ''}`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1">
          {editMode && <GripVertical size={12} className="text-indigo-400 cursor-grab shrink-0" />}
          <button
            onClick={onToggle}
            className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#64748b] hover:text-[#e2e8f0]"
          >
            {title}
            {collapsed ? <ChevronDown size={12} /> : <ChevronUp size={12} />}
          </button>
        </div>
        {right}
      </div>
      {!collapsed && children}
    </div>
  )
}
