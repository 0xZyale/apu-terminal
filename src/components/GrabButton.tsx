'use client'

import { Quote as QuoteIcon, X, ArrowRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { setQuote, type Quote } from '@/lib/quote'

/**
 * Small "grab" affordance shown on cards. Clicking it parks the item as a
 * quote and takes the user to Social with it ready in the composer.
 */
export default function GrabButton({ quote, className = '' }: { quote: Quote; className?: string }) {
  const router = useRouter()
  return (
    <button
      onClick={e => {
        e.stopPropagation()
        e.preventDefault()
        setQuote(quote)
        router.push('/social')
      }}
      className={`flex items-center gap-0.5 text-[9px] text-[#4a4a5a] hover:text-indigo-400 transition-colors ${className}`}
      title="Grab into chat"
    >
      <QuoteIcon size={9} /> grab
    </button>
  )
}

export function QuotedCard({ quote, onRemove }: { quote: Quote; onRemove: () => void }) {
  return (
    <div className="rounded-lg border border-indigo-500/30 bg-indigo-500/5 p-2 mb-2">
      <div className="flex items-center justify-between mb-1">
        <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-indigo-300">
          <QuoteIcon size={9} /> Quoting {quote.kind}
        </span>
        <button onClick={onRemove} className="text-[#64748b] hover:text-red-400" title="Remove quote">
          <X size={11} />
        </button>
      </div>
      <p className="text-xs font-medium text-[#e2e8f0]">{quote.title}</p>
      {quote.body && <p className="text-[11px] text-[#64748b] leading-snug mt-0.5 line-clamp-3">{quote.body}</p>}
      {quote.meta && <p className="text-[10px] text-[#4a4a5a] mt-1">{quote.meta}</p>}
    </div>
  )
}

export function GrabHint({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-0.5 text-[9px] text-[#3a3a4a] ${className}`}>
      <ArrowRight size={8} /> grab sends it to chat
    </span>
  )
}
