export function formatPrice(price: number): string {
  if (price >= 1) {
    return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }
  return price.toFixed(6)
}

export function formatChange(pct: number): string {
  return `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%`
}

export function formatTimeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp
  const minutes = Math.floor(diff / 60000)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

export function formatUSD(size: number): string {
  if (size >= 1000) {
    return `$${(size / 1000).toFixed(1)}k`
  }
  return `$${size.toFixed(0)}`
}

export function getChangeColor(pct: number): string {
  if (pct > 0) return 'text-green-500'
  if (pct < 0) return 'text-red-500'
  return 'text-gray-300'
}

/** "2 Dec" — compact trade date shown at the top right of a trade row. */
export function formatTradeDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

export function cn(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}