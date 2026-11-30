// Data types and mock data for APU Terminal

export type PositionSide = "long" | "short" | "closed"

export interface Position {
  id: string
  coin: string
  ticker: string
  side: PositionSide
  entry: number
  size: number // in USD
  currentPrice: number
  pnl: number // percentage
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
}

export interface ChatMessage {
  id: string
  coach: string
  text: string
  timestamp: number
  reactions: { emoji: string; count: number }[]
  replies: number
}

export interface Coach {
  name: string
  handle: string
  avatar: string // initials fallback
  active: boolean
  pnl7d?: string
  topCall?: string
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
  price: number
  change24h: number
  mentionCount: number
  latestNote: string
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

// Mock Coaches
export const coaches: Coach[] = [
  { name: "solge", handle: "@solge", avatar: "SO", active: true, pnl7d: "+12.3%", topCall: "VVV $45 by Dec" },
  { name: "DeFi Mo", handle: "@defimo", avatar: "DM", active: true, pnl7d: "+8.1%", topCall: "HYPE 2x" },
  { name: "Joni", handle: "@joni", avatar: "JO", active: true, pnl7d: "-3.2%", topCall: "ZEC to $1000" },
  { name: "James", handle: "@james", avatar: "JA", active: false, pnl7d: "--", topCall: "--" },
  { name: "Keegan", handle: "@keegan", avatar: "KE", active: true, pnl7d: "+5.7%", topCall: "GOOGL $350" },
]

// Mock Positions
export const positions: Position[] = [
  { id: "p1", coin: "Venice Token", ticker: "VVV", side: "long", entry: 18.50, size: 43000, currentPrice: 23.65, pnl: 27.8, thesis: "AI inference layer, Black Friday burn records", coach: "solge", timestamp: Date.now() - 86400000 * 5, updatedAt: Date.now() - 3600000 },
  { id: "p2", coin: "Venice Token", ticker: "VVV", side: "long", entry: 22.10, size: 15000, currentPrice: 23.65, pnl: 7.0, thesis: "Follow Kyle's conviction, burn mechanics strong", coach: "DeFi Mo", timestamp: Date.now() - 86400000 * 3, updatedAt: Date.now() - 7200000 },
  { id: "p3", coin: "Hyperliquid", ticker: "HYPE", side: "long", entry: 52.00, size: 20000, currentPrice: 64.38, pnl: 23.8, thesis: "Perp DEX taking share, buyback thesis", coach: "Keegan", timestamp: Date.now() - 86400000 * 10, updatedAt: Date.now() - 1800000 },
  { id: "p4", coin: "Zcash", ticker: "ZEC", side: "long", entry: 680.00, size: 5000, currentPrice: 769.61, pnl: 13.2, thesis: "Privacy narrative gaining with AI fears", coach: "Joni", timestamp: Date.now() - 86400000 * 7, updatedAt: Date.now() - 3600000 * 3 },
  { id: "p5", coin: "Bitcoin", ticker: "BTC", side: "long", entry: 62000, size: 10000, currentPrice: 58702, pnl: -5.3, thesis: "Holding through bear, macro hedge", coach: "James", timestamp: Date.now() - 86400000 * 30, updatedAt: Date.now() - 86400000 },
]

// Mock Takes (Alpha Feed)
export const takes: Take[] = [
  { id: "t1", coach: "solge", text: "VVV Black Friday signups hit records — burn rate accelerating. Holding through drawdown.", ticker: "VVV", type: "alpha", timestamp: Date.now() - 3600000, votes: 8, replies: 3, bullish: true },
  { id: "t2", coach: "DeFi Mo", text: "HYPE/SOL pair trade looking juicy — dispersion widening as capital concentrates in top 8-10 projects.", ticker: "HYPE", type: "research", timestamp: Date.now() - 7200000, votes: 5, replies: 2, bullish: true },
  { id: "t3", coach: "Joni", text: "ZEC quietly grinding up. Only real privacy play left. If quantum fears hit, this flies.", ticker: "ZEC", type: "pitch", timestamp: Date.now() - 14400000, votes: 3, replies: 1, bullish: true },
  { id: "t4", coach: "Keegan", text: "NBIS under $80 for $120 target. Nasdaq-100 line at $97 — retention there would be massive.", ticker: "NBIS", type: "position", timestamp: Date.now() - 28800000, votes: 12, replies: 5, bullish: true },
  { id: "t5", coach: "DeFi Mo", text: "BTC holding $58k — not inspiring but not collapsing. Waiting for a trigger.", ticker: "BTC", type: "research", timestamp: Date.now() - 43200000, votes: 2, replies: 4 },
  { id: "t6", coach: "solge", text: "Google vs Ant pair trade -10.7% since posted. Still like the thesis: ANTs SaaS move hits software names.", ticker: "GOOGL", type: "pitch", timestamp: Date.now() - 60000000, votes: 6, replies: 2, bearish: true },
]

// Mock Chat Messages
export const chatMessages: ChatMessage[] = [
  { id: "m1", coach: "solge", text: "Anyone watching VVV this morning? Burn data from Black Friday should start flowing through.", timestamp: Date.now() - 120000, reactions: [{ emoji: "🔥", count: 3 }], replies: 2 },
  { id: "m2", coach: "DeFi Mo", text: "Yeah — if Kyle's right about 1B ARR by EOY, current MC is absurd. 15B MC at 228x multiple is cheap for AI infra.", timestamp: Date.now() - 60000, reactions: [{ emoji: "👍", count: 5 }], replies: 1 },
  { id: "m3", coach: "Joni", text: "Anyone catch the NBIS pump overnight? $94.50 now. Nasdaq-100 close would be huge.", timestamp: Date.now() - 300000, reactions: [{ emoji: "👀", count: 2 }, { emoji: "🚀", count: 1 }], replies: 0 },
  { id: "m4", coach: "Keegan", text: "Trimmed some VVV into strength. Still core hold but taking profits off the table.", timestamp: Date.now() - 900000, reactions: [{ emoji: "📊", count: 1 }], replies: 3 },
  { id: "m5", coach: "James", text: "BTC range-bound forever? Thinking of moving some to HYPE for the yield.", timestamp: Date.now() - 1800000, reactions: [{ emoji: "🤔", count: 2 }], replies: 0 },
]

// Mock Watchlist
export const watchlist: WatchlistItem[] = [
  { ticker: "VVV", price: 23.65, change24h: -8.0, mentionCount: 231, latestNote: "VeniceAI Black Friday signups and VVV burn set records" },
  { ticker: "HYPE", price: 64.38, change24h: -0.4, mentionCount: 107, latestNote: "Generating Alpha From Pair Trading" },
  { ticker: "NBIS", price: 94.50, change24h: 3.2, mentionCount: 45, latestNote: "Close near $97 needed for Nasdaq-100" },
  { ticker: "BTC", price: 58702, change24h: -1.8, mentionCount: 174, latestNote: "Only hope Venice and Hype with buybacks" },
  { ticker: "ZEC", price: 769.61, change24h: 3.0, mentionCount: 96, latestNote: "Privacy narrative with AI fears" },
  { ticker: "GOOGL", price: 289.65, change24h: 5.3, mentionCount: 90, latestNote: "Sold BE 190 weeklys, long GOOGL, QQQ" },
  { ticker: "NVDA", price: 150.05, change24h: -0.3, mentionCount: 498, latestNote: "RSI speed limits signal weaker 2027 GPU demand" },
  { ticker: "ORBIO", price: 0.01567, change24h: -3.4, mentionCount: 52, latestNote: "Holding through drawdowns" },
]

// Mock Research / Skool Lessons
export const researchArticles: ResearchArticle[] = [
  { id: "r1", title: "Market Structure: Identifying Accumulation vs Distribution", author: "solge", summary: "How to tell when smart money is accumulating vs distributing based on volume profile and price action structure.", content: "Full article about market structure...", date: "28 Nov 2026", readTime: "12 min", source: "skool", tags: ["trading", "market-structure"] },
  { id: "r2", title: "AI x Crypto: The Venice Thesis Deep Dive", author: "solge", summary: "Why Venice is the highest-conviction AI x Crypto play. Revenue model, burn mechanics, and competitive moat.", content: "Full article about Venice thesis...", date: "25 Nov 2026", readTime: "15 min", source: "skool", tags: ["ai", "crypto", "venice"] },
  { id: "r3", title: "Pair Trading 101: Generating Alpha in Any Market", author: "DeFi Mo", summary: "How to execute pair trades using correlation and dispersion to extract alpha regardless of market direction.", content: "Full article about pair trading...", date: "22 Nov 2026", readTime: "8 min", source: "member", tags: ["trading", "pairs"] },
  { id: "r4", title: "Portfolio Construction for Bear Markets", author: "Joni", summary: "Position sizing, stop-loss placement, and cash management during prolonged downtrends.", content: "Full article about bear market portfolio...", date: "20 Nov 2026", readTime: "10 min", source: "skool", tags: ["portfolio", "risk-management"] },
  { id: "r5", title: "Understanding Token Buybacks: The HYPE Model", author: "Keegan", summary: "Why buyback mechanisms create a structural bid — using HYPE's fee-buyback model as a case study.", content: "Full article about token buybacks...", date: "18 Nov 2026", readTime: "6 min", source: "member", tags: ["crypto", "fundamentals"] },
]

// Mock Bug Reports
export const bugReports: BugReport[] = [
  { id: "b1", title: "Watchlist not updating live prices", description: "The watchlist prices only update on page refresh. Need WebSocket connection.", status: "in-progress", reporter: "solge", timestamp: Date.now() - 86400000 * 2, annotations: [] },
  { id: "b2", title: "Position form submits without validation", description: "Can submit empty coin name or negative size values.", status: "open", reporter: "DeFi Mo", timestamp: Date.now() - 86400000, annotations: [] },
]