'use client'

import { useState, useRef, useEffect } from 'react'
import { bugReports as mockBugs } from '@/lib/data'
import { formatTimeAgo } from '@/lib/utils'
import { Camera, Plus, X, Check, MessageSquare, Bug, MousePointer, Pen, Send } from 'lucide-react'

export default function ReportPage() {
  const [bugs, setBugs] = useState(mockBugs)
  const [showForm, setShowForm] = useState(false)
  const [screenshot, setScreenshot] = useState<string | null>(null)
  const [annotations, setAnnotations] = useState<{ x: number; y: number; text: string; author: string }[]>([])
  const [newAnnotation, setNewAnnotation] = useState('')
  const [annotationMode, setAnnotationMode] = useState(false)
  const [clickPos, setClickPos] = useState<{ x: number; y: number } | null>(null)
  const screenshotRef = useRef<HTMLDivElement>(null)
  const [form, setForm] = useState({ title: '', description: '' })

  // Load persisted bugs on mount
  useEffect(() => {
    // Check for screenshot from keyboard shortcut
    const savedScreenshot = sessionStorage.getItem('apu-screenshot')
    if (savedScreenshot) {
      setScreenshot(savedScreenshot)
      sessionStorage.removeItem('apu-screenshot')
      setShowForm(true)
    }

    fetch('/api/bugs')
      .then(res => res.json())
      .then(persistedBugs => {
        if (persistedBugs.length > 0) {
          setBugs(prev => {
            const existing = [...prev]
            for (const pb of persistedBugs) {
              if (!existing.find(b => b.id === pb.id)) {
                existing.unshift(pb)
              }
            }
            return existing
          })
        }
      })
      .catch(() => {}) // silently fall back to mock data
  }, [])

  const handleSubmit = async () => {
    if (!form.title.trim()) return
    try {
      const res = await fetch('/api/bugs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          screenshot: screenshot || undefined,
          annotations,
          reporter: 'solge',
        }),
      })
      if (res.ok) {
        const newBug = await res.json()
        setBugs(prev => [newBug, ...prev])
        setForm({ title: '', description: '' })
        setScreenshot(null)
        setAnnotations([])
        setShowForm(false)
      }
    } catch {
      // Fallback: add locally
      const newBug = {
        id: `b-local-${Date.now()}`,
        title: form.title,
        description: form.description,
        screenshot: screenshot || undefined,
        status: 'open' as const,
        reporter: 'solge',
        timestamp: Date.now(),
        annotations: [],
      }
      setBugs(prev => [newBug, ...prev])
      setForm({ title: '', description: '' })
      setScreenshot(null)
      setAnnotations([])
      setShowForm(false)
    }
  }

  const handleScreenshot = () => {
    // In browser: canvas approach. For MVP we use a placeholder "snapshot"
    // Real implementation would use html2canvas or the Canvas API
    const canvas = document.createElement('canvas')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.fillStyle = '#0a0a0f'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      // Draw a fake snapshot of the terminal
      ctx.fillStyle = '#1e1e2a'
      ctx.fillRect(0, 0, canvas.width, 48) // top nav
      ctx.fillStyle = '#111118'
      ctx.fillRect(0, 48, 300, canvas.height - 48) // left sidebar
      ctx.fillRect(canvas.width - 300, 48, 300, canvas.height - 48) // right sidebar
      // Title text
      ctx.fillStyle = '#e2e8f0'
      ctx.font = '14px Inter, sans-serif'
      ctx.fillText('APU Terminal Snapshot', 20, 70)
      ctx.fillStyle = '#64748b'
      ctx.font = '12px Inter, sans-serif'
      ctx.fillText(`Captured: ${new Date().toLocaleString()}`, 20, 90)
      ctx.fillText('Click anywhere on this snapshot to annotate.', 20, 110)

      setScreenshot(canvas.toDataURL())
    }
  }

  const handleScreenshotClick = (e: React.MouseEvent) => {
    if (!annotationMode || !screenshotRef.current) return
    const rect = screenshotRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setClickPos({ x, y })
    setNewAnnotation('')
  }

  const addAnnotation = () => {
    if (!clickPos || !newAnnotation.trim()) return
    setAnnotations([...annotations, { ...clickPos, text: newAnnotation.trim(), author: 'solge' }])
    setClickPos(null)
    setNewAnnotation('')
  }

  const statusColors = {
    'open': 'bg-yellow-500/20 text-yellow-500',
    'in-progress': 'bg-blue-500/20 text-blue-500',
    'resolved': 'bg-green-500/20 text-green-500',
  }

  return (
    <div className="flex flex-col h-[calc(100vh-48px)]">
      <div className="flex-1 flex">
        {/* Bug Reports List */}
        <div className="w-96 border-r border-[#1e1e2a] flex flex-col bg-[#0a0a0f]">
          <div className="p-4 border-b border-[#1e1e2a]">
            <div className="flex items-center justify-between">
              <h1 className="text-lg font-semibold flex items-center gap-2">
                <Bug size={18} className="text-yellow-500" />
                Bug Reports
              </h1>
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-md text-sm transition-colors"
              >
                <Plus size={14} />
                New
              </button>
            </div>
            <p className="text-sm text-[#64748b] mt-0.5">Report issues with annotations and screenshots</p>
          </div>

          {/* New Bug Form */}
          {showForm && (
            <div className="p-3 border-b border-[#1e1e2a] bg-[#111118]">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium">New Bug Report</h3>
                <button onClick={() => setShowForm(false)} className="text-[#64748b] hover:text-[#e2e8f0]">
                  <X size={14} />
                </button>
              </div>
              <input
                type="text"
                placeholder="Bug title"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500 mb-2"
              />
              <textarea
                placeholder="Describe what happened..."
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                rows={2}
                className="w-full bg-[#0a0a0f] border border-[#1e1e2a] rounded-md px-3 py-1.5 text-sm text-[#e2e8f0] placeholder-[#64748b] focus:outline-none focus:border-indigo-500 resize-none mb-2"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleScreenshot}
                  className="flex items-center gap-1 text-xs bg-[#1e1e2a] text-[#e2e8f0] px-2 py-1.5 rounded hover:bg-[#2a2a3a] transition-colors"
                >
                  <Camera size={12} />
                  Attach snapshot
                </button>
                <button onClick={handleSubmit} className="flex items-center gap-1 text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded transition-colors">
                  <Send size={12} />
                  Submit
                </button>
              </div>
            </div>
          )}

          {/* Bug List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {bugs.map(bug => (
              <div key={bug.id} className="p-3 rounded-lg bg-[#111118] border border-[#1e1e2a] hover:border-[#2a2a3a] transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">{bug.title}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${statusColors[bug.status]}`}>
                    {bug.status}
                  </span>
                </div>
                <p className="text-xs text-[#64748b] line-clamp-2">{bug.description}</p>
                <div className="flex items-center justify-between mt-2 text-[10px] text-[#4a4a5a]">
                  <span>{bug.reporter} · {formatTimeAgo(bug.timestamp)}</span>
                  <span className="flex items-center gap-1">
                    <MessageSquare size={10} /> {bug.annotations.length} annotations
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Screenshot + Annotation Area */}
        <div className="flex-1 bg-[#08080d] flex flex-col">
          <div className="p-3 border-b border-[#1e1e2a] bg-[#0a0a0f] flex items-center justify-between">
            <h3 className="text-sm font-medium">Snapshot Viewer</h3>
            <div className="flex items-center gap-2">
              {screenshot && (
                <>
                  <button
                    onClick={() => { setAnnotationMode(!annotationMode); setClickPos(null) }}
                    className={`flex items-center gap-1 text-xs px-2 py-1.5 rounded transition-colors ${
                      annotationMode 
                        ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/30' 
                        : 'bg-[#1e1e2a] text-[#64748b] hover:text-[#e2e8f0]'
                    }`}
                  >
                    <Pen size={12} />
                    {annotationMode ? 'Annotating...' : 'Annotate'}
                  </button>
                  <button
                    onClick={() => { setScreenshot(null); setAnnotations([]); setAnnotationMode(false) }}
                    className="flex items-center gap-1 text-xs bg-[#1e1e2a] text-[#64748b] hover:text-[#e2e8f0] px-2 py-1.5 rounded transition-colors"
                  >
                    <X size={12} />
                    Clear
                  </button>
                </>
              )}
              <button
                onClick={handleScreenshot}
                className="flex items-center gap-1 text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded transition-colors"
              >
                <Camera size={12} />
                Capture snapshot
              </button>
            </div>
          </div>

          <div 
            ref={screenshotRef}
            className="flex-1 relative overflow-auto flex items-center justify-center bg-[#050508]"
            onClick={handleScreenshotClick}
            style={{ cursor: annotationMode ? 'crosshair' : 'default' }}
          >
            {screenshot ? (
              <div className="relative max-w-full max-h-full">
                <img src={screenshot} alt="Terminal snapshot" className="max-w-full max-h-[calc(100vh-140px)] object-contain" />
                
                {/* Annotations */}
                {annotations.map((a, i) => (
                  <div 
                    key={i}
                    className="absolute"
                    style={{ left: a.x, top: a.y }}
                  >
                    <div className="relative">
                      <div className="w-4 h-4 rounded-full bg-yellow-500 border-2 border-white flex items-center justify-center text-[8px] font-bold text-black">
                        {i + 1}
                      </div>
                      <div className="absolute top-5 left-0 bg-[#1e1e1e] border border-[#333] rounded p-1.5 text-xs text-[#e2e8f0] min-w-[140px] shadow-lg">
                        <p className="font-medium text-yellow-500">{a.author}</p>
                        <p>{a.text}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* New annotation cursor */}
                {clickPos && annotationMode && (
                  <div 
                    className="absolute"
                    style={{ left: clickPos.x, top: clickPos.y }}
                  >
                    <div className="w-4 h-4 rounded-full bg-indigo-500 border-2 border-white animate-pulse" />
                    <div className="absolute top-5 left-0 bg-[#1e1e1e] border border-indigo-500/50 rounded p-2 shadow-lg min-w-[200px]">
                      <input
                        type="text"
                        placeholder="What's the issue?"
                        value={newAnnotation}
                        onChange={e => setNewAnnotation(e.target.value)}
                        className="w-full bg-transparent text-xs text-[#e2e8f0] placeholder-[#64748b] border-b border-[#333] pb-1 focus:outline-none"
                        autoFocus
                        onKeyDown={e => {
                          if (e.key === 'Enter') addAnnotation()
                        }}
                      />
                      <div className="flex gap-2 mt-1">
                        <button onClick={addAnnotation} className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-0.5">
                          <Check size={10} /> Add
                        </button>
                        <button onClick={() => setClickPos(null)} className="text-xs text-[#64748b] hover:text-[#e2e8f0]">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {annotationMode && !clickPos && (
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-[#1e1e1e] border border-[#333] rounded px-3 py-1.5 text-xs text-[#64748b]">
                    <Pen size={12} className="inline mr-1" />
                    Click anywhere on the screenshot to add an annotation
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#1e1e2a] flex items-center justify-center mx-auto mb-3">
                  <Camera size={24} className="text-[#64748b]" />
                </div>
                <p className="text-sm text-[#64748b]">No snapshot captured</p>
                <p className="text-xs text-[#4a4a5a] mt-1">
                  Click &quot;Capture snapshot&quot; to take a screenshot of the terminal,
                  <br />or attach one from your files.
                </p>
                <button
                  onClick={handleScreenshot}
                  className="mt-3 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-md text-sm transition-colors"
                >
                  <Camera size={14} className="inline mr-1" />
                  Capture Now
                </button>
              </div>
            )}
          </div>

          {/* Annotation Details Panel */}
          {annotations.length > 0 && (
            <div className="p-3 border-t border-[#1e1e2a] bg-[#0a0a0f]">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748b] mb-2">
                Annotations ({annotations.length})
              </h4>
              <div className="flex flex-wrap gap-2">
                {annotations.map((a, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-xs bg-[#111118] border border-[#1e1e2a] rounded px-2 py-1">
                    <span className="w-3 h-3 rounded-full bg-yellow-500 flex items-center justify-center text-[8px] font-bold text-black">
                      {i + 1}
                    </span>
                    <span className="text-yellow-500">{a.author}:</span>
                    <span className="text-[#64748b]">{a.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}