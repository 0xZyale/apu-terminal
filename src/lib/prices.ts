// Live price data from Binance, CoinGecko and DexScreener.
// All three are public, keyless APIs (CoinMarketCap needs a paid key, so it is not used).

export interface PriceResult {
  ticker: string
  name: string
  price: number
  change24h: number
  marketCap?: string
  marketCapRank?: number
  source: 'binance' | 'coingecko' | 'dexscreener'
  contractAddress?: string
}

const COINGECKO_IDS: Record<string, string> = {
  BTC: 'bitcoin', ETH: 'ethereum', HYPE: 'hyperliquid', SOL: 'solana', XRP: 'xrp',
  VVV: 'venice-token', ZEC: 'zcash', XMR: 'monero', BOT: 'bot', SLC: 'silencio',
  PEARL: 'pearl', DIEM: 'diem', PURR: 'purr', SKY: 'sky', DOGE: 'dogecoin',
  ADA: 'cardano', AVAX: 'avalanche-2', LINK: 'chainlink', SUI: 'sui', APT: 'aptos',
  ARB: 'arbitrum', OP: 'optimism', TIA: 'celestia', SEI: 'sei-network', INJ: 'injective-protocol',
}

// ─── Binance (fast, exact ticker match, USDT pairs) ─────
async function fetchBinance(ticker: string): Promise<PriceResult | null> {
  const symbol = `${ticker.toUpperCase()}USDT`
  try {
    const res = await fetch(`https://api.binance.com/api/v3/ticker/24hr?symbol=${symbol}`)
    if (!res.ok) return null
    const d = await res.json()
    const price = parseFloat(d.lastPrice)
    if (!price || price <= 0) return null
    return {
      ticker: ticker.toUpperCase(),
      name: ticker.toUpperCase(),
      price,
      change24h: parseFloat(d.priceChangePercent) || 0,
      source: 'binance',
    }
  } catch {
    return null
  }
}

async function fetchBinanceBatch(tickers: string[]): Promise<Record<string, PriceResult>> {
  const out: Record<string, PriceResult> = {}
  const symbols = tickers.map(t => `${t.toUpperCase()}USDT`)
  try {
    const res = await fetch(
      `https://api.binance.com/api/v3/ticker/24hr?symbols=${encodeURIComponent(JSON.stringify(symbols))}`
    )
    if (!res.ok) return out
    const arr = await res.json()
    if (!Array.isArray(arr)) return out
    for (const d of arr) {
      const ticker = d.symbol.replace(/USDT$/, '')
      const price = parseFloat(d.lastPrice)
      if (price > 0) {
        out[ticker] = {
          ticker,
          name: ticker,
          price,
          change24h: parseFloat(d.priceChangePercent) || 0,
          source: 'binance',
        }
      }
    }
  } catch {
    /* ignore */
  }
  return out
}

// ─── CoinGecko ─────────────────────────────────────────
async function fetchCoinGecko(query: string): Promise<PriceResult[]> {
  const ticker = query.toUpperCase()
  const cgId = COINGECKO_IDS[ticker]
  if (cgId) {
    try {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${cgId}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true`
      )
      if (res.ok) {
        const coin = (await res.json())[cgId]
        if (coin?.usd) {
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
    } catch {
      /* fall through to search */
    }
  }
  try {
    const searchRes = await fetch(`https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(query)}`)
    if (!searchRes.ok) return []
    const searchData = await searchRes.json()
    if (!searchData.coins?.length) return []
    const top = searchData.coins.slice(0, 5)
    const ids = top.map((c: { id: string }) => c.id).join(',')
    const priceRes = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`
    )
    const priceData = priceRes.ok ? await priceRes.json() : {}
    return top.map((c: { id: string; symbol: string; name: string; market_cap_rank?: number }) => ({
      ticker: c.symbol.toUpperCase(),
      name: c.name,
      price: priceData[c.id]?.usd || 0,
      change24h: priceData[c.id]?.usd_24h_change || 0,
      marketCapRank: c.market_cap_rank,
      marketCap: c.market_cap_rank ? `#${c.market_cap_rank}` : undefined,
      source: 'coingecko' as const,
    }))
  } catch {
    return []
  }
}

// ─── DexScreener (handles contract addresses + long-tail tokens) ──
async function fetchDexScreener(query: string): Promise<PriceResult[]> {
  try {
    const res = await fetch(`https://api.dexscreener.com/latest/dex/search?q=${encodeURIComponent(query)}`)
    if (!res.ok) return []
    const data = await res.json()
    if (!data.pairs?.length) return []
    const seen = new Set<string>()
    return data.pairs
      .filter((p: { baseToken?: { symbol?: string; address?: string } }) => {
        const key = p.baseToken?.symbol || p.baseToken?.address
        if (!key || seen.has(key)) return false
        seen.add(key)
        return true
      })
      .slice(0, 10)
      .map((p: {
        baseToken?: { symbol?: string; name?: string; address?: string }
        priceUsd?: string
        priceChange?: { h24?: string }
        fdv?: number
      }) => ({
        ticker: p.baseToken?.symbol || query.toUpperCase(),
        name: p.baseToken?.name || query,
        price: parseFloat(p.priceUsd || '0') || 0,
        change24h: parseFloat(p.priceChange?.h24 || '0') || 0,
        marketCap: p.fdv ? `$${formatMarketCap(p.fdv)}` : undefined,
        source: 'dexscreener' as const,
        contractAddress: p.baseToken?.address,
      }))
  } catch {
    return []
  }
}

// ─── Public API ────────────────────────────────────────
export async function searchPrice(query: string): Promise<PriceResult[]> {
  const [binance, cg, dex] = await Promise.all([
    fetchBinance(query),
    fetchCoinGecko(query),
    fetchDexScreener(query),
  ])
  const seen = new Set<string>()
  const merged: PriceResult[] = []
  for (const r of [binance, ...cg, ...dex]) {
    if (!r) continue
    const key = r.ticker
    if (seen.has(key)) continue
    seen.add(key)
    merged.push(r)
  }
  return merged
}

/** Batch-refresh live prices for a list of tickers. Binance covers most; the
 *  rest fall back to CoinGecko lookups. Returns a ticker → result map. */
export async function fetchLivePrices(tickers: string[]): Promise<Record<string, PriceResult>> {
  const results = await fetchBinanceBatch(tickers)
  const missing = tickers.filter(t => !results[t.toUpperCase()])
  if (missing.length) {
    const cg = await Promise.all(missing.map(t => fetchCoinGecko(t)))
    cg.flat().forEach(r => {
      if (r && r.price > 0 && !results[r.ticker]) results[r.ticker] = r
    })
  }
  return results
}

function formatMarketCap(mc: number): string {
  if (mc >= 1e12) return `${(mc / 1e12).toFixed(2)}T`
  if (mc >= 1e9) return `${(mc / 1e9).toFixed(2)}B`
  if (mc >= 1e6) return `${(mc / 1e6).toFixed(2)}M`
  return `${(mc / 1e3).toFixed(1)}K`
}