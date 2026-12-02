'use client'

import Link from 'next/link'

/**
 * Renders post text with $TICKER mentions highlighted as chips.
 * Splits on $WORD (2–10 chars, letters/numbers).
 */
export default function TickerText({ text, className = '' }: { text: string; className?: string }) {
  const parts = text.split(/(\$[A-Za-z][A-Za-z0-9]{1,9})/g)
  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (/^\$[A-Za-z][A-Za-z0-9]{1,9}$/.test(part)) {
          const ticker = part.slice(1).toUpperCase()
          return (
            <Link
              key={i}
              href={`/alpha?ticker=${ticker}`}
              onClick={e => e.stopPropagation()}
              className="text-indigo-400 hover:text-indigo-300 bg-[#1e1e2a] px-1 rounded font-medium"
            >
              {part}
            </Link>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </span>
  )
}
