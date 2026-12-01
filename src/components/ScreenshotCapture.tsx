'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function ScreenshotCapture() {
  const router = useRouter()

  useEffect(() => {
    const handleKeyDown = async (e: KeyboardEvent) => {
      // Cmd+Shift+S to capture screenshot
      if (e.key === 'S' && (e.metaKey || e.ctrlKey) && e.shiftKey) {
        e.preventDefault()
        await captureAndNavigate()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [router])

  async function captureAndNavigate() {
    try {
      // Create a canvas snapshot of the viewport
      const canvas = document.createElement('canvas')
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        router.push('/report')
        return
      }

      // Draw a simplified snapshot of the terminal UI
      ctx.fillStyle = '#0a0a0f'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw sections based on actual DOM positions
      const nav = document.querySelector('nav')
      if (nav) {
        const rect = nav.getBoundingClientRect()
        ctx.fillStyle = '#0a0a0f'
        ctx.fillRect(rect.left, rect.top, rect.width, rect.height)
        ctx.strokeStyle = '#1e1e2a'
        ctx.strokeRect(rect.left, rect.top, rect.width, rect.height)
      }

      // Draw sidebar areas
      const sidebars = document.querySelectorAll('[class*="sidebar"], [class*="Sidebar"]')
      sidebars.forEach(sb => {
        const rect = sb.getBoundingClientRect()
        ctx.fillStyle = '#0a0a0f'
        ctx.fillRect(rect.left, rect.top, rect.width, rect.height)
        ctx.strokeStyle = '#1e1e2a'
        ctx.strokeRect(rect.left, rect.top, rect.width, rect.height)
      })

      // Title and timestamp
      ctx.fillStyle = '#e2e8f0'
      ctx.font = '14px Inter, sans-serif'
      ctx.fillText('APU Terminal — Snapshot', 20, 40)
      ctx.fillStyle = '#64748b'
      ctx.font = '12px Inter, sans-serif'
      ctx.fillText(`Captured: ${new Date().toLocaleString()}`, 20, 60)
      ctx.fillText('Use Cmd+Shift+S to capture at any time', 20, 80)

      // Draw visible headings from the page
      ctx.fillStyle = '#64748b'
      ctx.font = '11px Inter, sans-serif'
      const headings = document.querySelectorAll('h1, h2, h3')
      let y = 110
      headings.forEach(h => {
        if (h.textContent && h.getBoundingClientRect().top < window.innerHeight) {
          ctx.fillText(`• ${h.textContent.trim().slice(0, 50)}`, 20, y)
          y += 18
        }
      })

      const dataUrl = canvas.toDataURL()
      // Store in sessionStorage for the report page
      sessionStorage.setItem('apu-screenshot', dataUrl)
      router.push('/report?snapshot=true')
    } catch {
      router.push('/report')
    }
  }

  return null
}