export type PositionSide = "long" | "short" | "closed"

export interface Position {
  id: string
  coin: string
  ticker: string
  side: PositionSide
  entry: number
  size: number
  currentPrice: number
  pnl: number
  thesis: string
  coach: string
  timestamp: number
  updatedAt: number
}

export interface Take {
  id: string
  coach: string
  text: string
  ticker?: string
  type: "pitch" | "position" | "research" | "alpha"
  timestamp: number
  votes: number
  replies: number
  bullish?: boolean
  bearish?: boolean
  priceAtTake?: number      // Price when the take was given
  pnlSince?: number          // P&L % since the take
  currentPrice?: number      // Current price for P&L calculation
  tags?: string[]            // Coach-created tags, e.g. perps, trading, low caps, security
}

export interface PriceSnapshot {
  ticker: string
  price: number
  timestamp: number
  source?: string
}

export interface Lesson {
  id: string
  title: string
  description: string
  content: string
  source: 'skool' | 'terminal'
  date: string
  readTime: string
  tags: string[]
  author?: string
}

export interface ChatMessage {
  id: string
  coach: string
  text: string
  timestamp: number
  reactions: { emoji: string; count: number }[]
  replies: number
}

export interface CoachSentiment {
  ticker: string
  sentiment: "bullish" | "bearish" | "neutral"
  reasoning: string
  timestamp: number
}

export interface FocusCoin {
  ticker: string
  name: string
  action: "accumulate" | "hold" | "trim" | "sell"
  reasoning: string
  allocation: number // percentage of focus portfolio
}

export interface LPFocus {
  name: string
  protocol: string
  chain: string
  thesis: string
  tvl: string
}

export interface CoachStats {
  equitiesBullish: number   // % of equity takes that are bullish
  equitiesBearish: number   // % bearish
  cryptoBullish: number     // % of crypto takes that are bullish
  cryptoBearish: number     // % bearish
  totalPortfolioValue: number
  portfolioChange24h: number
  largestPosition: { ticker: string; size: number }
}

export interface Coach {
  name: string
  handle: string
  avatar: string
  active: boolean
  pnl7d?: string
  topCall?: string
  sentiments: CoachSentiment[]
  stats: CoachStats
}

export interface ResearchArticle {
  id: string
  title: string
  author: string
  summary: string
  content: string
  date: string
  readTime: string
  source: "skool" | "member"
  tags: string[]
}

export interface WatchlistItem {
  ticker: string
  name: string
  price: number
  change24h: number
  mentionCount: number
  latestNote: string
  marketCapRank: number
  marketCap: string
  sentiments: { coach: string; sentiment: "bullish" | "bearish" | "neutral"; reasoning: string }[]
}

// ─── Recent Trades ─────────────────────────────────────

export type TradeAction = 'long' | 'short' | 'tp' | 'close' | 'cut' | 'stopped-out'
export type TradeExtraAction = 'hedge' | 'trim' | 'swing'

export interface Trade {
  id: string
  ticker: string
  coach: string
  action: TradeAction
  price: number
  timestamp: number
  source: 'pick-sheet' | 'terminal'
  extraAction?: TradeExtraAction
  comment?: string
}

// ─── Research Resources ────────────────────────────────

export interface Resource {
  id: string
  title: string
  description?: string
  url?: string
  fileName?: string
  dataUrl?: string          // small uploads, stored in the browser
  author: string
  createdAt: number
  pinned: boolean
}

// ─── Skool Posts ────────────────────────────────────────

export type SkoolCategory = 'defi' | 'altcoins' | 'guides' | 'market-update' | 'general'

export interface SkoolPost {
  id: string
  title: string
  summary: string
  content: string              // full markdown-style content for inline viewer
  author: string
  authorName: string
  category: SkoolCategory
  tickers: string[]
  tags: string[]
  date: string                 // display date
  timestamp: number
  imageUrl?: string            // optional thumbnail
  skoolUrl: string             // link to the actual Skool post
}

// ─── Research Reports (long-form, Word-style reader) ────

export type ResearchKind = 'state-of-market' | 'xrp' | 'macro' | 'defi'

export interface ResearchBlock {
  type: 'heading' | 'subheading' | 'paragraph' | 'bullets' | 'quote' | 'image' | 'divider'
  text?: string
  items?: string[]
  imageUrl?: string
  caption?: string
}

export interface ResearchReport {
  id: string
  title: string
  subtitle?: string
  author: string            // coach handle
  authorName: string        // display name, e.g. "Joni (curious J)"
  kind: ResearchKind
  date: string
  timestamp: number
  readTime: string
  summary: string
  tags: string[]
  blocks: ResearchBlock[]
  skoolUrl?: string
  access?: 'members' | 'public'
}

// ─── Alpha items (APU takes + outside news) ─────────────

export interface AlphaItem {
  id: string
  coach: string
  source: 'apu' | 'outside'
  channel: string           // e.g. "Market Research", "Crypto News"
  text: string
  ticker?: string
  direction: 'bullish' | 'bearish' | 'neutral'
  theme: string
  timestamp: number
  votes: number
  replies: number
  externalUrl?: string      // kept for data, never rendered as a link
}

export interface BugReport {
  id: string
  title: string
  description: string
  screenshot?: string
  status: "open" | "in-progress" | "resolved"
  reporter: string
  timestamp: number
  annotations: { x: number; y: number; text: string; author: string }[]
}