'use client'

import { useState, useEffect } from 'react'
import { GripVertical, Save, EyeOff, Eye, RotateCcw, X, Loader2, Check } from 'lucide-react'
import { useCoach } from '@/lib/store'
import {
  useSiteSettings, useEditMode, setEditMode, patchSettings,
  resetSettings, saveSiteSettings, syncFromServer,
} from '@/lib/site'

export default function SiteEditBar() {
  const coach = useCoach()
  const editing = useEditMode()
  const settings = useSiteSettings()
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  // Pull site-wide settings once on mount.
  useEffect(() => { syncFromServer() }, [])

  if (!coach || !editing) return null

  const handleSave = async () => {
    setSaving(true)
    const result = await saveSiteSettings(coach)
    setSaving(false)
    setToast(result.message)
    setTimeout(() => setToast(null), 4000)
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[70] border-t border-indigo-500/30 bg-[#12121c] shadow-[0_-4px_16px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-3 px-4 py-2 flex-wrap">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-indigo-300">
          <GripVertical size={12} /> Site edit mode
        </span>
        <span className="text-[10px] text-[#64748b]">Drag the grip on any sidebar section to reorder.</span>

        <button
          onClick={() => patchSettings({ hideCoachPortfolio: !settings.hideCoachPortfolio })}
          className={`flex items-center gap-1 text-[11px] px-2 py-1 rounded-md border transition-colors ${
            settings.hideCoachPortfolio
              ? 'bg-[#111118] text-[#64748b] border-[#1e1e2a] hover:border-[#2a2a3a]'
              : 'bg-indigo-600/20 text-indigo-300 border-indigo-500/40'
          }`}
          title="Toggle coach portfolio figures across the site"
        >
          {settings.hideCoachPortfolio ? <EyeOff size={11} /> : <Eye size={11} />}
          Coach portfolio: {settings.hideCoachPortfolio ? 'hidden' : 'shown'}
        </button>

        <button
          onClick={resetSettings}
          className="flex items-center gap-1 text-[11px] px-2 py-1 rounded-md text-[#64748b] hover:text-[#e2e8f0]"
          title="Reset layout to defaults"
        >
          <RotateCcw size={11} /> Reset
        </button>

        <div className="ml-auto flex items-center gap-2">
          {toast && (
            <span className="text-[10px] text-green-400 flex items-center gap-1">
              <Check size={10} /> {toast}
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white px-3 py-1 rounded-md text-xs font-medium transition-colors"
          >
            {saving ? <Loader2 size={11} className="animate-spin" /> : <Save size={11} />}
            {saving ? 'Saving…' : 'Save site settings'}
          </button>
          <button
            onClick={() => setEditMode(false)}
            className="text-[#64748b] hover:text-[#e2e8f0] p-1"
            title="Exit edit mode"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
