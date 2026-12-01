// Price data fetching from CoinGecko and DexScreener APIs

export interface PriceResult {
  ticker: string
  name: string
  price: number
  change24h: number
  marketCap?: string
  marketCapRank?: number
  source: 'coingecko' | 'dexscreener' | 'unknown'
  contractAddress?: string
}

// Common token mappings: ticker → CoinGecko ID
const COINGECKO_IDS: Record<string, string> = {
  BTC: 'bitcoin',
  ETH: 'ethereum',
  HYPE: 'hyperliquid',
  SOL: 'solana',
  XRP: 'xrp',
  VVV: 'venice-token',
  ZEC: 'zcash',
  XMR: 'monero',
  NBIS: 'nebius',
  GOOGL: 'alphabet',
  NVDA: 'nvidia',
  ANT: 'anthropic',
  META: 'meta',
  TSLA: 'tesla',
  MSFT: 'microsoft',
  ORBIO: 'orbital-infrastructure',
  BOT: 'bot',
  SLC: 'silencio',
  PEARL: 'pearl',
  DIEM: 'diem',
  PURR: 'purr',
  SURPLUS: 'surplus',
  CARDS: 'parallel-cards',
  SKY: 'sky',
}

export async function searchCoinGecko(query: string): Promise<PriceResult[]> {
  try {
    // Try direct ticker lookup first
    const ticker = query.toUpperCase()
    const cgId = COINGECKO_IDS[ticker]
    if (cgId) {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${cgId}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true`
      )
      if (res.ok) {
        const data = await res.json()
        const coin = data[cgId]
        if (coin && coin.usd) {
          return [{
            ticker,
            name: ticker,
            price: coin.usd,
            change24h: coin.usd_24h_change ?? 0,
            marketCap: coin.usd_market_cap ? `$${formatMarketCap(coin.usd_market_cap)}` : undefined,
            source: 'coingecko',
          }]
        }
      }
    }

    // Search by name or contract address via CoinGecko search
    const searchRes = await fetch(
      `https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(query)}`
    )
    if (searchRes.ok) {
      const searchData = await searchRes.json()
      if (searchData.coins && searchData.coins.length > 0) {
        const top = searchData.coins.slice(0, 5)
        const ids = top.map((c: any) => c.id).join(',')
        const priceRes = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`
        )
        const priceData = priceRes.ok ? await priceRes.json() : {}
        return top.map((c: any) => ({
          ticker: c.symbol.toUpperCase(),
          name: c.name,
          price: priceData[c.id]?.usd || 0,
          change24h: priceData[c.id]?.usd_24h_change || 0,
          marketCapRank: c.market_cap_rank,
          marketCap: c.market_cap_rank ? `#${c.market_cap_rank}` : undefined,
          source: 'coingecko' as const,
        }))
      }
    }

    return []
  } catch (e) {
    console.error('CoinGecko search error:', e)
    return []
  }
}

export async function searchDexScreener(query: string): Promise<PriceResult[]> {
  try {
    // DexScreener search accepts name, ticker, or contract address
    const res = await fetch(
      `https://api.dexscreener.com/latest/dex/search?q=${encodeURIComponent(query)}`
    )
    if (res.ok) {
      const data = await res.json()
      if (data.pairs && data.pairs.length > 0) {
        // Deduplicate by base token
        const seen = new Set<string>()
        return data.pairs
          .filter((p: any) => {
            const key = p.baseToken?.symbol || p.baseToken?.address
            if (seen.has(key)) return false
            seen.add(key)
            return true
          })
          .slice(0, 10)
          .map((p: any) => ({
            ticker: p.baseToken?.symbol || query.toUpperCase(),
            name: p.baseToken?.name || query,
            price: parseFloat(p.priceUsd) || 0,
            change24h: parseFloat(p.priceChange?.h24) || 0,
            marketCap: p.fdv ? `$${formatMarketCap(p.fdv)}` : undefined,
            source: 'dexscreener' as const,
            contractAddress: p.baseToken?.address,
          }))
      }
    }
    return []
  } catch (e) {
    console.error('DexScreener search error:', e)
    return []
  }
}

export async function searchPrice(query: string): Promise<PriceResult[]> {
  // Try both sources in parallel
  const [cgResults, dexResults] = await Promise.all([
    searchCoinGecko(query),
    searchDexScreener(query),
  ])

  // Merge: CoinGecko first (more reliable pricing), then DexScreener
  const seen = new Set<string>()
  const merged = [...cgResults, ...dexResults].filter(r => {
    const key = r.ticker
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })

  return merged
}

function formatMarketCap(mc: number): string {
  if (mc >= 1e12) return `${(mc / 1e12).toFixed(2)}T`
  if (mc >= 1e9) return `${(mc / 1e9).toFixed(2)}B`
  if (mc >= 1e6) return `${(mc / 1e6).toFixed(2)}M`
  return `${(mc / 1e3).toFixed(1)}K`
}