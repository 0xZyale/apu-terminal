// Data types and mock data for APU Terminal

import type { Position, Take, ChatMessage, Coach, ResearchArticle, WatchlistItem, BugReport, FocusCoin, LPFocus, Lesson, Trade, Resource, SkoolPost } from './types'

// ─── Mock Coaches ───────────────────────────────────────

export const coaches: Coach[] = [
  {
    name: "solge", handle: "@solge", avatar: "SO", active: true, pnl7d: "+12.3%", topCall: "VVV $45 by Dec",
    stats: { equitiesBullish: 45, equitiesBearish: 35, cryptoBullish: 65, cryptoBearish: 20, totalPortfolioValue: 100000, portfolioChange24h: -2.1, largestPosition: { ticker: "VVV", size: 43000 } },
    sentiments: [
      { ticker: "VVV", sentiment: "bullish", reasoning: "AI inference layer, Black Friday burn records accelerating. Holding through drawdown.", timestamp: Date.now() - 3600000 },
      { ticker: "HYPE", sentiment: "bullish", reasoning: "Buyback mechanics create structural bid. Perp DEX taking market share.", timestamp: Date.now() - 7200000 },
      { ticker: "BTC", sentiment: "neutral", reasoning: "Not inspiring at $58k but not selling. Waiting for macro trigger.", timestamp: Date.now() - 14400000 },
      { ticker: "ORBIO", sentiment: "bullish", reasoning: "Small bio position, long-term hold. Asymmetric upside.", timestamp: Date.now() - 28800000 },
      { ticker: "GOOGL", sentiment: "bullish", reasoning: "AI disruption overblown. Core search revenue still dominates.", timestamp: Date.now() - 43200000 },
      { ticker: "NVDA", sentiment: "bearish", reasoning: "RSI speed limits and pretraining pause signal weaker 2027 GPU demand.", timestamp: Date.now() - 60000000 },
    ]
  },
  {
    name: "DeFi Mo", handle: "@defimo", avatar: "DM", active: true, pnl7d: "+8.1%", topCall: "HYPE 2x",
    stats: { equitiesBullish: 30, equitiesBearish: 50, cryptoBullish: 70, cryptoBearish: 15, totalPortfolioValue: 75000, portfolioChange24h: 1.8, largestPosition: { ticker: "VVV", size: 15000 } },
    sentiments: [
      { ticker: "VVV", sentiment: "bullish", reasoning: "Follow Kyle conviction, burn mechanics strong. Trimmed some into strength.", timestamp: Date.now() - 3600000 },
      { ticker: "HYPE", sentiment: "bullish", reasoning: "HYPE/SOL pair trade — dispersion widening as capital concentrates.", timestamp: Date.now() - 7200000 },
      { ticker: "SOL", sentiment: "neutral", reasoning: "Good ecosystem but losing share to HYPE in perps.", timestamp: Date.now() - 14400000 },
      { ticker: "BTC", sentiment: "neutral", reasoning: "Holding $58k, not inspiring but not collapsing. Waiting for trigger.", timestamp: Date.now() - 28800000 },
      { ticker: "ANT", sentiment: "bearish", reasoning: "SaaS move hits software names. CRM, NOW, WDAY all at risk.", timestamp: Date.now() - 43200000 },
    ]
  },
  {
    name: "Joni", handle: "@joni", avatar: "JO", active: true, pnl7d: "-3.2%", topCall: "ZEC to $1000",
    stats: { equitiesBullish: 20, equitiesBearish: 40, cryptoBullish: 55, cryptoBearish: 30, totalPortfolioValue: 35000, portfolioChange24h: -5.3, largestPosition: { ticker: "ZEC", size: 5000 } },
    sentiments: [
      { ticker: "ZEC", sentiment: "bullish", reasoning: "Only real privacy play left. Quantum fears = catalyst.", timestamp: Date.now() - 3600000 },
      { ticker: "XMR", sentiment: "bullish", reasoning: "Privacy narrative gaining with AI fears. Best-in-class privacy coin.", timestamp: Date.now() - 7200000 },
      { ticker: "BTC", sentiment: "bullish", reasoning: "Range-bound but accumulation phase. Pre-halving logic still intact.", timestamp: Date.now() - 14400000 },
      { ticker: "NVDA", sentiment: "bearish", reasoning: "Semis down 40% in 5 months. 2000 took 7 months to fall that far.", timestamp: Date.now() - 28800000 },
    ]
  },
  {
    name: "James", handle: "@james", avatar: "JA", active: false, pnl7d: "--", topCall: "--",
    stats: { equitiesBullish: 40, equitiesBearish: 30, cryptoBullish: 40, cryptoBearish: 30, totalPortfolioValue: 10000, portfolioChange24h: -5.3, largestPosition: { ticker: "BTC", size: 10000 } },
    sentiments: [
      { ticker: "BTC", sentiment: "bullish", reasoning: "Holding through bear, macro hedge. Long-term conviction.", timestamp: Date.now() - 86400000 },
      { ticker: "HYPE", sentiment: "bullish", reasoning: "Considering moving some BTC to HYPE for the yield.", timestamp: Date.now() - 86400000 },
    ]
  },
  {
    name: "Keegan", handle: "@keegan", avatar: "KE", active: true, pnl7d: "+5.7%", topCall: "GOOGL $350",
    stats: { equitiesBullish: 60, equitiesBearish: 20, cryptoBullish: 45, cryptoBearish: 25, totalPortfolioValue: 50000, portfolioChange24h: 3.2, largestPosition: { ticker: "NBIS", size: 20000 } },
    sentiments: [
      { ticker: "HYPE", sentiment: "bullish", reasoning: "Perp DEX taking share, buyback thesis. Best risk/reward in crypto.", timestamp: Date.now() - 1800000 },
      { ticker: "NBIS", sentiment: "bullish", reasoning: "Nasdaq-100 retention line at $97. Biggest position, highest conviction.", timestamp: Date.now() - 3600000 },
      { ticker: "GOOGL", sentiment: "bullish", reasoning: "AI infra spend will pay off. Core biz undervalued.", timestamp: Date.now() - 14400000 },
      { ticker: "VVV", sentiment: "neutral", reasoning: "Trimmed some into strength. Still core hold but taking profits.", timestamp: Date.now() - 7200000 },
    ]
  },
]

// ─── Mock Positions ─────────────────────────────────────

export const positions: Position[] = [
  { id: "p1", coin: "Venice Token", ticker: "VVV", side: "long", entry: 18.50, size: 43000, currentPrice: 23.65, pnl: 27.8, thesis: "AI inference layer, Black Friday burn records", coach: "solge", timestamp: Date.now() - 86400000 * 5, updatedAt: Date.now() - 3600000 },
  { id: "p2", coin: "Venice Token", ticker: "VVV", side: "long", entry: 22.10, size: 15000, currentPrice: 23.65, pnl: 7.0, thesis: "Follow Kyle's conviction, burn mechanics strong", coach: "DeFi Mo", timestamp: Date.now() - 86400000 * 3, updatedAt: Date.now() - 7200000 },
  { id: "p3", coin: "Hyperliquid", ticker: "HYPE", side: "long", entry: 52.00, size: 20000, currentPrice: 64.38, pnl: 23.8, thesis: "Perp DEX taking share, buyback thesis", coach: "Keegan", timestamp: Date.now() - 86400000 * 10, updatedAt: Date.now() - 1800000 },
  { id: "p4", coin: "Zcash", ticker: "ZEC", side: "long", entry: 680.00, size: 5000, currentPrice: 769.61, pnl: 13.2, thesis: "Privacy narrative gaining with AI fears", coach: "Joni", timestamp: Date.now() - 86400000 * 7, updatedAt: Date.now() - 3600000 * 3 },
  { id: "p5", coin: "Bitcoin", ticker: "BTC", side: "long", entry: 62000, size: 10000, currentPrice: 58702, pnl: -5.3, thesis: "Holding through bear, macro hedge", coach: "James", timestamp: Date.now() - 86400000 * 30, updatedAt: Date.now() - 86400000 },
  { id: "p6", coin: "Nebius", ticker: "NBIS", side: "long", entry: 78.50, size: 20000, currentPrice: 94.50, pnl: 20.4, thesis: "Nasdaq-100 retention, $120 target per Jordi", coach: "Keegan", timestamp: Date.now() - 86400000 * 5, updatedAt: Date.now() - 3600000 },
  { id: "p7", coin: "Orbital Infrastructure", ticker: "ORBIO", side: "long", entry: 0.0162, size: 5000, currentPrice: 0.01567, pnl: -3.3, thesis: "Early stage infra, asymmetric upside", coach: "solge", timestamp: Date.now() - 86400000 * 30, updatedAt: Date.now() - 86400000 * 2 },
  { id: "p8", coin: "Venice Token", ticker: "VVV", side: "long", entry: 21.00, size: 10000, currentPrice: 23.65, pnl: 12.6, thesis: "FOMO entry after Black Friday hype", coach: "Joni", timestamp: Date.now() - 86400000 * 2, updatedAt: Date.now() - 3600000 * 6 },
]

// ─── Mock Takes (Alpha Feed) ────────────────────────────

export const takes: Take[] = [
  { id: "t1", coach: "solge", text: "VVV Black Friday signups hit records — burn rate accelerating. Holding through drawdown.", ticker: "VVV", type: "alpha", timestamp: Date.now() - 3600000, votes: 8, replies: 3, bullish: true, priceAtTake: 25.70, currentPrice: 23.65, pnlSince: -8.0, tags: ["ai", "venice"] },
  { id: "t2", coach: "DeFi Mo", text: "HYPE/SOL pair trade looking juicy — dispersion widening as capital concentrates in top 8-10 projects.", ticker: "HYPE", type: "research", timestamp: Date.now() - 7200000, votes: 5, replies: 2, bullish: true, priceAtTake: 63.80, currentPrice: 64.38, pnlSince: 0.9, tags: ["perps", "trading"] },
  { id: "t3", coach: "Joni", text: "ZEC quietly grinding up. Only real privacy play left. If quantum fears hit, this flies.", ticker: "ZEC", type: "pitch", timestamp: Date.now() - 14400000, votes: 3, replies: 1, bullish: true, priceAtTake: 745.00, currentPrice: 769.61, pnlSince: 3.3, tags: ["privacy", "low-caps"] },
  { id: "t4", coach: "Keegan", text: "NBIS under $80 for $120 target. Nasdaq-100 line at $97 — retention there would be massive.", ticker: "NBIS", type: "position", timestamp: Date.now() - 28800000, votes: 12, replies: 5, bullish: true, priceAtTake: 88.20, currentPrice: 94.50, pnlSince: 7.1, tags: ["ai", "trading"] },
  { id: "t5", coach: "DeFi Mo", text: "BTC holding $58k — not inspiring but not collapsing. Waiting for a trigger.", ticker: "BTC", type: "research", timestamp: Date.now() - 43200000, votes: 2, replies: 4, priceAtTake: 59200, currentPrice: 58702, pnlSince: -0.8, tags: ["macro"] },
  { id: "t6", coach: "solge", text: "Google vs Ant pair trade -10.7% since posted. Still like the thesis: ANT's SaaS move hits software names.", ticker: "GOOGL", type: "pitch", timestamp: Date.now() - 60000000, votes: 6, replies: 2, bearish: true, priceAtTake: 305.00, currentPrice: 289.65, pnlSince: 5.3, tags: ["trading"] },
  { id: "t7", coach: "Joni", text: "Semis down 40% in 5 months. 2000 crash took 7 months to fall that far. Not catching this knife.", ticker: "NVDA", type: "research", timestamp: Date.now() - 86400000, votes: 4, replies: 1, bearish: true, priceAtTake: 155.00, currentPrice: 150.05, pnlSince: -3.2, tags: ["semis"] },
  { id: "t8", coach: "Keegan", text: "GOOGL at $290 is a steal. AI infra narrative is overblown — search cash cow still prints.", ticker: "GOOGL", type: "pitch", timestamp: Date.now() - 86400000 * 2, votes: 9, replies: 3, bullish: true, priceAtTake: 275.00, currentPrice: 289.65, pnlSince: 5.3, tags: ["ai", "trading"] },
]

// ─── Mock Chat Messages ─────────────────────────────────

export const chatMessages: ChatMessage[] = [
  { id: "m1", coach: "solge", text: "Anyone watching VVV this morning? Burn data from Black Friday should start flowing through.", timestamp: Date.now() - 120000, reactions: [{ emoji: "🔥", count: 3 }], replies: 2 },
  { id: "m2", coach: "DeFi Mo", text: "Yeah — if Kyle's right about 1B ARR by EOY, current MC is absurd. 15B MC at 228x multiple is cheap for AI infra.", timestamp: Date.now() - 60000, reactions: [{ emoji: "👍", count: 5 }], replies: 1 },
  { id: "m3", coach: "Joni", text: "Anyone catch the NBIS pump overnight? $94.50 now. Nasdaq-100 close would be huge.", timestamp: Date.now() - 300000, reactions: [{ emoji: "👀", count: 2 }, { emoji: "🚀", count: 1 }], replies: 0 },
  { id: "m4", coach: "Keegan", text: "Trimmed some VVV into strength. Still core hold but taking profits off the table.", timestamp: Date.now() - 900000, reactions: [{ emoji: "📊", count: 1 }], replies: 3 },
  { id: "m5", coach: "James", text: "BTC range-bound forever? Thinking of moving some to HYPE for the yield.", timestamp: Date.now() - 1800000, reactions: [{ emoji: "🤔", count: 2 }], replies: 0 },
]

// ─── Top 100 Crypto Watchlist (ranked by market cap) ────

export const cryptoWatchlist: WatchlistItem[] = [
  // Top 10
  { ticker: "BTC", name: "Bitcoin", price: 58702, change24h: -1.8, mentionCount: 174, latestNote: "Only hope Venice and Hype with buybacks", marketCapRank: 1, marketCap: "$1.16T", sentiments: [
    { coach: "solge", sentiment: "neutral", reasoning: "Not inspiring at $58k but not selling. Waiting for macro trigger." },
    { coach: "Joni", sentiment: "bullish", reasoning: "Range-bound but accumulation phase." },
    { coach: "James", sentiment: "bullish", reasoning: "Holding through bear, macro hedge." },
  ]},
  { ticker: "ETH", name: "Ethereum", price: 2230, change24h: -2.1, mentionCount: 89, latestNote: "L2 fragmentation still a concern", marketCapRank: 2, marketCap: "$268B", sentiments: [
    { coach: "DeFi Mo", sentiment: "neutral", reasoning: "Good ecosystem but losing narrative to SOL and new L1s." },
  ]},
  { ticker: "HYPE", name: "Hyperliquid", price: 64.38, change24h: -0.4, mentionCount: 107, latestNote: "Generating Alpha From Pair Trading", marketCapRank: 3, marketCap: "$21.5B", sentiments: [
    { coach: "solge", sentiment: "bullish", reasoning: "Buyback mechanics create structural bid." },
    { coach: "DeFi Mo", sentiment: "bullish", reasoning: "HYPE/SOL pair trade — dispersion widening." },
    { coach: "Keegan", sentiment: "bullish", reasoning: "Best risk/reward in crypto. Perp DEX taking share." },
  ]},
  { ticker: "SOL", name: "Solana", price: 124.50, change24h: -1.5, mentionCount: 56, latestNote: "Ecosystem activity declining from peak", marketCapRank: 4, marketCap: "$58.2B", sentiments: [
    { coach: "DeFi Mo", sentiment: "neutral", reasoning: "Good ecosystem but losing share to HYPE in perps." },
  ]},
  { ticker: "XRP", name: "XRP", price: 0.82, change24h: -0.8, mentionCount: 23, latestNote: "Legal clarity but no narrative catalyst", marketCapRank: 5, marketCap: "$46.1B", sentiments: [
    { coach: "Joni", sentiment: "neutral", reasoning: "No real catalyst in this cycle." },
  ]},
  { ticker: "VVV", name: "Venice Token", price: 23.65, change24h: -8.0, mentionCount: 231, latestNote: "VeniceAI Black Friday signups and VVV burn set records", marketCapRank: 6, marketCap: "$8.2B", sentiments: [
    { coach: "solge", sentiment: "bullish", reasoning: "AI inference layer, Black Friday burn records accelerating. 40% of portfolio." },
    { coach: "DeFi Mo", sentiment: "bullish", reasoning: "Follow Kyle's conviction, burn mechanics strong." },
    { coach: "Keegan", sentiment: "neutral", reasoning: "Trimmed some into strength. Still core hold." },
  ]},
  { ticker: "ZEC", name: "Zcash", price: 769.61, change24h: 3.0, mentionCount: 96, latestNote: "Privacy narrative with AI fears", marketCapRank: 7, marketCap: "$12.5B", sentiments: [
    { coach: "Joni", sentiment: "bullish", reasoning: "Only real privacy play left. Quantum fears = catalyst." },
    { coach: "solge", sentiment: "neutral", reasoning: "Interesting privacy play but small position." },
  ]},
  { ticker: "XMR", name: "Monero", price: 215.30, change24h: 1.2, mentionCount: 12, latestNote: "Privacy narrative gaining", marketCapRank: 8, marketCap: "$3.9B", sentiments: [
    { coach: "Joni", sentiment: "bullish", reasoning: "Privacy narrative gaining with AI fears. Best-in-class privacy coin." },
  ]},
  { ticker: "BOT", name: "BOT", price: 4.82, change24h: -3.5, mentionCount: 34, latestNote: "Kyle's thesis post expected soon", marketCapRank: 9, marketCap: "$1.8B", sentiments: [
    { coach: "solge", sentiment: "neutral", reasoning: "Waiting for Kyle's full thesis. Small holding from cycle plays." },
  ]},
  { ticker: "SURPLUS", name: "Surplus", price: 0.0001452, change24h: -16.2, mentionCount: 13, latestNote: "Interesting microcap, high risk", marketCapRank: 10, marketCap: "$145M", sentiments: [
    { coach: "solge", sentiment: "neutral", reasoning: "Interesting but too small to have strong conviction." },
  ]},
  // Rest of top 100 (condensed for mock)
  { ticker: "CARDS", name: "Parallel Cards", price: 0.1592, change24h: -1.9, mentionCount: 64, latestNote: "TCG market cooling down", marketCapRank: 11, marketCap: "$159M", sentiments: []},
  { ticker: "PEARL", name: "Pearl", price: 1.82, change24h: 7.2, mentionCount: 18, latestNote: "Duplex mining thesis gaining traction", marketCapRank: 12, marketCap: "$210M", sentiments: [
    { coach: "Keegan", sentiment: "bullish", reasoning: "Interesting thesis on aligned incentives via duplex mining." },
  ]},
  { ticker: "SKY", name: "Sky", price: 3.45, change24h: -0.5, mentionCount: 15, latestNote: "Stablecoin competition heating up", marketCapRank: 13, marketCap: "$520M", sentiments: []},
  { ticker: "PURR", name: "PURR", price: 0.089, change24h: -12.4, mentionCount: 8, latestNote: "Speculative microcap", marketCapRank: 14, marketCap: "$89M", sentiments: []},
  { ticker: "DIEM", name: "Diem", price: 0.45, change24h: 22.1, mentionCount: 4, latestNote: "Momentum play, high vol", marketCapRank: 15, marketCap: "$45M", sentiments: [
    { coach: "DeFi Mo", sentiment: "bullish", reasoning: "Volume triggers buybacks, 75% of revenue to token holders." },
  ]},
  { ticker: "SLC", name: "Silencio", price: 0.0012, change24h: 5.8, mentionCount: 3, latestNote: "AI client volume starting", marketCapRank: 16, marketCap: "$3.3M", sentiments: []},
  { ticker: "NBIS", name: "Nebius", price: 94.50, change24h: 3.2, mentionCount: 45, latestNote: "Nasdaq-100 retention close at $97", marketCapRank: 17, marketCap: "$27.7B", sentiments: [
    { coach: "Keegan", sentiment: "bullish", reasoning: "Nasdaq-100 retention line at $97. Biggest position." },
  ]},
  { ticker: "GOOGL", name: "Alphabet", price: 289.65, change24h: 5.3, mentionCount: 90, latestNote: "Sold BE 190 weeklys, long GOOGL", marketCapRank: 18, marketCap: "$3.6T", sentiments: [
    { coach: "Keegan", sentiment: "bullish", reasoning: "AI infra overblown — core search undervalued." },
    { coach: "solge", sentiment: "bullish", reasoning: "AI disruption overblown. Core search revenue still dominates." },
  ]},
  { ticker: "NVDA", name: "NVIDIA", price: 150.05, change24h: -0.3, mentionCount: 498, latestNote: "RSI speed limits signal weaker 2027 GPU demand", marketCapRank: 19, marketCap: "$3.75T", sentiments: [
    { coach: "solge", sentiment: "bearish", reasoning: "RSI speed limits and pretraining pause signal weaker 2027 GPU demand." },
    { coach: "Joni", sentiment: "bearish", reasoning: "Semis down 40% in 5 months. 2000 took 7 months to fall that far." },
  ]},
  { ticker: "ANT", name: "Anthropic", price: 98.50, change24h: -2.8, mentionCount: 42, latestNote: "SaaS disruption narrative weighing on software names", marketCapRank: 20, marketCap: "$78B", sentiments: [
    { coach: "DeFi Mo", sentiment: "bearish", reasoning: "SaaS move hits software names. Overvalued ahead of earnings." },
  ]},
  // Remaining top 100 in abbreviated form
  { ticker: "MSFT", name: "Microsoft", price: 490.08, change24h: -0.6, mentionCount: 31, latestNote: "Neocloud distress isn't purely bullish for hyperscalers", marketCapRank: 21, marketCap: "$3.64T", sentiments: []},
  { ticker: "TSLA", name: "Tesla", price: 358.20, change24h: 4.1, mentionCount: 27, latestNote: "SPCX merger premium creating upside", marketCapRank: 22, marketCap: "$1.14T", sentiments: []},
  { ticker: "SPCX", name: "SPAC Composite", price: 135.49, change24h: 1.4, mentionCount: 25, latestNote: "Large GPU cluster rents rising, small clusters falling", marketCapRank: 23, marketCap: "--", sentiments: []},
  { ticker: "WPRL", name: "WPRL", price: 1.68, change24h: -1.4, mentionCount: 23, latestNote: "Pearl company and network share incentives via duplex mining", marketCapRank: 24, marketCap: "$340M", sentiments: []},
  { ticker: "NRR", name: "Narrow Road", price: 15.58, change24h: -1.5, mentionCount: 4, latestNote: "Kyle sold all of his position.", marketCapRank: 25, marketCap: "$780M", sentiments: []},
  { ticker: "ORBIO", name: "Orbital Infrastructure", price: 0.01567, change24h: -3.4, mentionCount: 52, latestNote: "Holding through drawdowns", marketCapRank: 26, marketCap: "$52M", sentiments: [
    { coach: "solge", sentiment: "bullish", reasoning: "Small bio position, long-term hold. Asymmetric upside." },
  ]},
  { ticker: "BE", name: "Bloom Energy", price: 182.40, change24h: -1.2, mentionCount: 14, latestNote: "Sold 190 weeklys for downside protection", marketCapRank: 27, marketCap: "$41B", sentiments: []},
  { ticker: "SKHY", name: "SK Hynix", price: 186.75, change24h: 0.8, mentionCount: 11, latestNote: "Memory cycle recovery play", marketCapRank: 28, marketCap: "$130B", sentiments: []},
  { ticker: "ALAB", name: "ALAB", price: 67.30, change24h: 3.6, mentionCount: 9, latestNote: "Bullish on AI infrastructure alignment", marketCapRank: 29, marketCap: "--", sentiments: []},
  { ticker: "META", name: "Meta Platforms", price: 575.80, change24h: -1.9, mentionCount: 22, latestNote: "Muse download buzz hides META's agent unit economics", marketCapRank: 30, marketCap: "$1.45T", sentiments: [
    { coach: "solge", sentiment: "bearish", reasoning: "Muse is a margin drag. 20x inference compute with no clear monetization." },
  ]},
  { ticker: "ADBE", name: "Adobe", price: 445.20, change24h: -3.2, mentionCount: 5, latestNote: "Affected by ANT's SaaS disruption narrative", marketCapRank: 31, marketCap: "$200B", sentiments: []},
  { ticker: "CRM", name: "Salesforce", price: 298.50, change24h: -2.5, mentionCount: 4, latestNote: "ANT SaaS threat weighing on stock", marketCapRank: 32, marketCap: "$290B", sentiments: []},
  { ticker: "OPEN", name: "Opendoor", price: 1.15, change24h: -5.7, mentionCount: 8, latestNote: "Debt load and weak profit — worth nothing per DVB", marketCapRank: 33, marketCap: "$1.19B", sentiments: [
    { coach: "DeFi Mo", sentiment: "bearish", reasoning: "Debt load makes it uninvestable. $698M convertible bonds." },
  ]},
]

// Filter down to just what we use for the watchlist
export const watchlist: WatchlistItem[] = cryptoWatchlist

// ─── Focus Coins (Altcoins We're Focusing On) ──────────

export const focusCoins: FocusCoin[] = [
  { ticker: "VVV", name: "Venice Token", action: "hold", reasoning: "AI inference layer leader. Burn mechanics strong but already run up. Hold for thesis, don't add.", allocation: 35 },
  { ticker: "HYPE", name: "Hyperliquid", action: "accumulate", reasoning: "Perp DEX market share growing. Buyback creates structural bid. Best risk/reward in crypto.", allocation: 25 },
  { ticker: "NBIS", name: "Nebius", action: "accumulate", reasoning: "Nasdaq-100 retention catalyst at $97. Strong AI infra play with upside to $120.", allocation: 20 },
  { ticker: "ZEC", name: "Zcash", action: "hold", reasoning: "Privacy narrative gaining but volatile. Hold position, don't add until quantum catalyst materializes.", allocation: 10 },
  { ticker: "ORBIO", name: "Orbital Infrastructure", action: "accumulate", reasoning: "Early stage, asymmetric upside. Small allocations only — high risk.", allocation: 5 },
  { ticker: "GOOGL", name: "Alphabet", action: "accumulate", reasoning: "AI disruption overblown. Core search undervalued at $290. Buy on weakness.", allocation: 5 },
]

// ─── Altcoin Picks — Week view ─────────────────────────
// "Week" scans the altcoin picks sheet for what we are looking at this week.
// Long term reuses focusCoins (the core thesis book).

export const weekPicks: FocusCoin[] = [
  { ticker: "HYPE", name: "Hyperliquid", action: "accumulate", reasoning: "Perp DEX volume share at highs and buyback bid holding. Core add for the week.", allocation: 30 },
  { ticker: "VVV", name: "Venice Token", action: "hold", reasoning: "Burn records post-Black Friday. Already run — hold, don't chase.", allocation: 30 },
  { ticker: "NBIS", name: "Nebius", action: "accumulate", reasoning: "Nasdaq-100 retention test at $97 this week. Add on confirmation.", allocation: 20 },
  { ticker: "ZEC", name: "Zcash", action: "trim", reasoning: "Privacy bid lifting the tape. Trim a slice into strength, keep a core.", allocation: 10 },
  { ticker: "ORBIO", name: "Orbital Infrastructure", action: "accumulate", reasoning: "Asymmetric small cap. Starter size only while it bases.", allocation: 10 },
]

export const altcoinPicks: { week: FocusCoin[]; longTerm: FocusCoin[] } = {
  week: weekPicks,
  longTerm: focusCoins,
}

// ─── LPs We're Focusing On ─────────────────────────────

export const focusLPs: LPFocus[] = [
  { name: "HYPE/USDC", protocol: "Hyperliquid", chain: "HyperEVM", thesis: "Deepest liquidity on Hyperliquid perp DEX. Core pair for HYPE ecosystem exposure.", tvl: "$340M" },
  { name: "VVV/ETH", protocol: "Uniswap V3", chain: "Ethereum", thesis: "Primary DEX pair for Venice Token. Concentrated liquidity in tight range for fee capture.", tvl: "$28M" },
  { name: "SOL/USDC", protocol: "Jupiter", chain: "Solana", thesis: "Highest volume Solana pair. Capital-efficient concentrated range strategy.", tvl: "$210M" },
  { name: "BTC/USDC", protocol: "Hyperliquid", chain: "HyperEVM", thesis: "Flagship BTC pair on Hyperliquid. Low-correlation yield vs centralized perps.", tvl: "$180M" },
]

// ─── Timeline (Slack + Skool + terminal posts) ─────────
// The Home "Latest" tab is a time-ordered feed of everything the group posts:
// announcements in the APU channel, Skool market updates, and terminal takes.

export interface TimelinePost {
  id: string
  source: 'slack' | 'skool' | 'terminal'
  channel: string
  author: string
  text: string
  timestamp: number
  kind: 'announcement' | 'market-update' | 'take' | 'content'
  tickers: string[]
  tags: string[]
}

export const timelinePosts: TimelinePost[] = [
  {
    id: 'tl1', source: 'slack', channel: 'APU Group', author: 'Kyle', kind: 'announcement',
    text: 'Reminder: the altcoin picks sheet is refreshed every Monday. If you are adding a name, put the invalidation level next to it so we can track it.',
    timestamp: Date.now() - 1000 * 60 * 25, tickers: [], tags: ['process'],
  },
  {
    id: 'tl2', source: 'skool', channel: 'Market Update', author: 'solge', kind: 'market-update',
    text: 'Market open brief: $BTC holding $58k, $VVV down 8% on profit-taking after the Black Friday run. $HYPE showing resilience, $NVDA continues its slide.',
    timestamp: Date.now() - 1000 * 60 * 45, tickers: ['BTC', 'VVV', 'HYPE', 'NVDA'], tags: ['daily', 'macro'],
  },
  {
    id: 'tl3', source: 'terminal', channel: 'Alpha', author: 'Keegan', kind: 'take',
    text: '$NBIS under $80 for the $120 target. The Nasdaq-100 line at $97 is the level that matters this week.',
    timestamp: Date.now() - 1000 * 60 * 90, tickers: ['NBIS'], tags: ['trading', 'ai'],
  },
  {
    id: 'tl4', source: 'skool', channel: 'Market Update', author: 'DeFi Mo', kind: 'market-update',
    text: '$HYPE is capturing ~40% of perp DEX volume. Watch open interest and fee generation; $SOL keeps losing share in perps.',
    timestamp: Date.now() - 1000 * 60 * 60 * 4, tickers: ['HYPE', 'SOL'], tags: ['defi', 'research'],
  },
  {
    id: 'tl5', source: 'slack', channel: 'APU Group', author: 'Joni', kind: 'announcement',
    text: 'I am posting the privacy basket write-up tonight. $ZEC and $XMR both in it — feedback welcome before I put it on Skool.',
    timestamp: Date.now() - 1000 * 60 * 60 * 7, tickers: ['ZEC', 'XMR'], tags: ['privacy'],
  },
  {
    id: 'tl6', source: 'skool', channel: 'Classroom', author: 'solge', kind: 'content',
    text: 'New lesson up: Position sizing and risk management. The 1% rule, Kelly sizing, and where to put stops.',
    timestamp: Date.now() - 1000 * 60 * 60 * 26, tickers: [], tags: ['lesson', 'risk'],
  },
  {
    id: 'tl7', source: 'skool', channel: 'Market Update', author: 'Keegan', kind: 'market-update',
    text: 'Semis down 40% in five months. The 2000 crash took seven months to fall that far. Not catching the knife on $NVDA.',
    timestamp: Date.now() - 1000 * 60 * 60 * 30, tickers: ['NVDA'], tags: ['technical', 'semis'],
  },
  {
    id: 'tl8', source: 'terminal', channel: 'Alpha', author: 'DeFi Mo', kind: 'take',
    text: '$HYPE/$SOL pair trade is widening — dispersion opening as capital concentrates in the top names. Long $HYPE, short $SOL.',
    timestamp: Date.now() - 1000 * 60 * 60 * 50, tickers: ['HYPE', 'SOL'], tags: ['perps', 'trading'],
  },
]

// ─── Recent Trades (from the picks sheet) ──────────────
export const seedTrades: Trade[] = [
  { id: 'tr1', ticker: 'HYPE', coach: 'solge', action: 'long', price: 62.10, timestamp: Date.now() - 3600000 * 5, source: 'pick-sheet' },
  { id: 'tr2', ticker: 'VVV', coach: 'Keegan', action: 'tp', price: 24.80, timestamp: Date.now() - 86400000, source: 'pick-sheet' },
  { id: 'tr3', ticker: 'ZEC', coach: 'Joni', action: 'tp', price: 782.40, timestamp: Date.now() - 86400000 * 2, source: 'pick-sheet' },
  { id: 'tr4', ticker: 'NBIS', coach: 'Keegan', action: 'long', price: 88.20, timestamp: Date.now() - 86400000 * 3, source: 'pick-sheet' },
]

// ─── Research Resources (uploaded by coaches) ──────────

export const seedResources: Resource[] = [
  {
    id: 'res1',
    title: 'Altcoin Picks Sheet — Week 49',
    description: 'This week\'s altcoin picks, position sizes and invalidation levels.',
    url: 'https://docs.google.com/spreadsheets',
    author: 'solge',
    createdAt: Date.now() - 3600000 * 8,
    pinned: true,
  },
  {
    id: 'res2',
    title: 'DeFi Picks Sheet — Week 49',
    description: 'LP focus list, ranges and thesis notes for the week.',
    url: 'https://docs.google.com/spreadsheets',
    author: 'DeFi Mo',
    createdAt: Date.now() - 3600000 * 20,
    pinned: false,
  },
]

// ─── Mock Research / Skool Lessons ────────────────────

export const researchArticles: ResearchArticle[] = [
  { id: "r1", title: "Market Structure: Identifying Accumulation vs Distribution", author: "solge", summary: "How to tell when smart money is accumulating vs distributing based on volume profile and price action structure.", content: "Full article about market structure...", date: "28 Nov 2026", readTime: "12 min", source: "skool", tags: ["trading", "market-structure"] },
  { id: "r2", title: "AI x Crypto: The Venice Thesis Deep Dive", author: "solge", summary: "Why Venice is the highest-conviction AI x Crypto play. Revenue model, burn mechanics, and competitive moat.", content: "Full article about Venice thesis...", date: "25 Nov 2026", readTime: "15 min", source: "skool", tags: ["ai", "crypto", "venice"] },
  { id: "r3", title: "Pair Trading 101: Generating Alpha in Any Market", author: "DeFi Mo", summary: "How to execute pair trades using correlation and dispersion to extract alpha regardless of market direction.", content: "Full article about pair trading...", date: "22 Nov 2026", readTime: "8 min", source: "member", tags: ["trading", "pairs"] },
  { id: "r4", title: "Portfolio Construction for Bear Markets", author: "Joni", summary: "Position sizing, stop-loss placement, and cash management during prolonged downtrends.", content: "Full article about bear market portfolio...", date: "20 Nov 2026", readTime: "10 min", source: "skool", tags: ["portfolio", "risk-management"] },
  { id: "r5", title: "Understanding Token Buybacks: The HYPE Model", author: "Keegan", summary: "Why buyback mechanisms create a structural bid — using HYPE's fee-buyback model as a case study.", content: "Full article about token buybacks...", date: "18 Nov 2026", readTime: "6 min", source: "member", tags: ["crypto", "fundamentals"] },
]

// ─── Lessons (from Skool) ───────────────────────────────

export const lessons: Lesson[] = [
  {
    id: "l1",
    title: "Crypto Fundamentals: Market Structure & Cycles",
    description: "Learn how to identify market cycles using on-chain data, volume profile, and price action. The foundational lesson every APU member starts with.",
    content: `# Crypto Fundamentals: Market Structure & Cycles

## Understanding Market Cycles

Crypto markets move in predictable cycles driven by liquidity, sentiment, and technological adoption. Understanding where we are in the cycle is the single most important skill for a crypto investor.

### The Four Phases

1. **Accumulation** — Smart money builds positions quietly. Price ranges sideways. Volume is low.
2. **Markup** — The public catches on. Price trends up with increasing volume. This is where most profits are made.
3. **Distribution** — Smart money sells to latecomers. Price ranges sideways again, often with high volatility.
4. **Markdown** — Panic selling. Price drops sharply. Volume spikes at capitulation points.

## Key Indicators

- **Bitcoin Dominance** — Rising BTC.D = bearish for alts. Falling = alt season.
- **Stablecoin Supply Ratio** — High USDT+USDC supply relative to market cap = dry powder for buying.
- **Exchange Flows** — Net outflows from exchanges = accumulation. Net inflows = potential selling.
- **Funding Rates** — Perpetual swap funding rates show retail sentiment. Extremely positive = crowded long.

## On-Chain Metrics

- **MVRV Ratio** — Market Value to Realized Value. Above 3.5 = overvalued. Below 1 = undervalued.
- **SOPR** — Spent Output Profit Ratio. Above 1 = profitable spending. Below 1 = selling at a loss (capitulation).
- **NUPL** — Net Unrealized Profit/Loss. Maps market phases from "Belief" to "Euphoria" to "Capitulation".

## Practical Application

Use the on-chain dashboard on your terminal to check these metrics before making any significant portfolio decision. Never trade a position larger than 5% of your portfolio without checking where we are in the cycle.`,
    source: 'skool',
    date: '1 Nov 2026',
    readTime: '15 min',
    tags: ['fundamentals', 'market-structure', 'cycles', 'beginner'],
    author: 'solge',
  },
  {
    id: "l2",
    title: "Position Sizing & Risk Management",
    description: "Core principles of position sizing, stop-loss placement, and managing portfolio risk across bull and bear markets.",
    content: `# Position Sizing & Risk Management

## The 1% Rule

Never risk more than 1% of your total portfolio on any single trade. This ensures a string of losses won't wipe you out.

### Position Size Formula

Position Size = (Account × Risk %) / (Entry - Stop Loss)

## Kelly Criterion

For traders with an edge, the Kelly formula tells you the optimal fraction to bet:

f* = (bp - q) / b

Where:
- b = odds ratio
- p = probability of winning
- q = probability of losing

## Diversification

- 40-60% in top 3 conviction plays
- 20-30% in mid-cap opportunities
- 10-20% in LPs and yield
- 10-20% cash for opportunities

## Stop Loss Placement

- Technical: Below support levels or EMAs
- Volatility: 2x ATR below entry
- Time: Exit if thesis doesn't play out within expected timeframe`,
    source: 'skool',
    date: '5 Nov 2026',
    readTime: '10 min',
    tags: ['risk-management', 'position-sizing', 'beginner'],
    author: 'Joni',
  },
  {
    id: "l3",
    title: "DeFi Fundamentals: LPs, Yields & Impermanent Loss",
    description: "Understanding liquidity provision, yield farming strategies, and how to manage impermanent loss risk.",
    content: `# DeFi Fundamentals

## What is a Liquidity Pool?

A liquidity pool is a smart contract that holds two or more tokens, allowing users to trade between them. Liquidity providers (LPs) deposit tokens into these pools and earn fees from trades.

## Impermanent Loss

IL occurs when the price ratio of deposited tokens changes. The wider the divergence, the greater the loss compared to simply holding.

### Mitigation Strategies
- Concentrated liquidity in tight ranges
- Stablecoin pairs (minimal IL)
- Pairs with high volume (fees outweigh IL)
- Single-sided LP positions

## Yield Sources
1. Trading fees
2. Protocol incentives (token emissions)
3. Reinvested rewards

## Risk Assessment
Always check: TVL, audit status, team reputation, and tokenomics before committing capital.`,
    source: 'skool',
    date: '10 Nov 2026',
    readTime: '12 min',
    tags: ['defi', 'liquidity-pools', 'yield', 'intermediate'],
    author: 'DeFi Mo',
  },
  {
    id: "l4",
    title: "AI x Crypto: The Convergence Thesis",
    description: "Why AI and crypto are converging, and how to position your portfolio for the next wave of AI-native crypto protocols.",
    content: `# AI x Crypto: The Convergence

## The Thesis

AI needs crypto for: decentralized compute, verifiable inference, and permissionless access. Crypto needs AI for: autonomous agents, smart contract optimization, and predictive analytics.

## Key Sectors

1. **AI Inference Layer** — Protocols like Venice providing decentralized GPU compute for AI inference
2. **Autonomous Agents** — AI agents executing trades, managing portfolios, and interacting with DeFi
3. **Data Markets** — Decentralized marketplaces for training data
4. **ZKML** — Zero-knowledge machine learning for verifiable off-chain computation

## Portfolio Allocation

- 40% AI Infrastructure (compute, inference)
- 30% AI Agent Protocols
- 20% Data & Oracle Networks
- 10% Experimental / Early Stage

## Conviction Picks

The highest-conviction AI x Crypto plays combine real revenue, strong tokenomics, and a clear use case. Look for protocols with: active development, growing user base, and sustainable fee generation.`,
    source: 'skool',
    date: '15 Nov 2026',
    readTime: '14 min',
    tags: ['ai', 'crypto', 'thesis', 'advanced'],
    author: 'solge',
  },
]

// ─── Skool Posts (last 2 per coach) ────────────────────
// Each coach: Joni (curious J), solge, DeFi Mo (mo), James (James porter)
// Categories: defi, altcoins, guides, market-update, general
// Labels are derived from the category.

export const skoolCoachPosts: SkoolPost[] = [
  // ─── solge ───────────────────────────────────────────
  {
    id: 'sk-solge-1',
    title: 'Venice Black Friday Burn Analysis — Records Across the Board',
    summary: 'Black Friday drove record signups and VVV token burn. Kyle reported 2.3M new signups in 72 hours, with $4.2M in fees burned. Network effects accelerating — this changes the AI inference landscape.',
    content: `## Venice Black Friday — The Numbers\n\nKyle just dropped the Black Friday post in the APU group. The headline: **2.3 million new signups** over the 72-hour event, driving **$4.2M in VVV burn**.\n\n### Why This Matters\n\n- Previous monthly burn averaged $800k. This weekend did 5x that.\n- Signup surge = expanded user base for the inference layer.\n- Burn accelerating: at this rate, annualized burn exceeds \n\n### Our Take\n\nHold your core position. Don't chase the pop — the weekend move is already priced in. Watch for the weekly burn report Wednesday.\n\n### Key Levels\n- Support: $22.50 (previous resistance)\n- Resistance: $26.00 (ATH zone)\n- Invalidation: Weekly close below $20.00`,
    author: 'solge',
    authorName: 'solge',
    category: 'altcoins',
    tickers: ['VVV'],
    tags: ['venice', 'burn', 'black-friday', 'altcoins'],
    date: '1 Dec 2026',
    timestamp: Date.now() - 1000 * 60 * 60 * 3,
    skoolUrl: 'https://www.skool.com/altcoinpro/venice-bf-burn',
  },
  {
    id: 'sk-solge-2',
    title: 'Market Structure: Identifying Wyckoff Accumulation in Crypto',
    summary: 'Step-by-step guide to reading Wyckoff accumulation schematics on lower-timeframe crypto charts. How smart money builds positions before a markup phase.',
    content: `## Wyckoff Accumulation in Crypto\n\nWyckoff accumulation follows a predictable schematic. Here's how to spot it on your crypto charts.\n\n### Phase A — Supply Line\n- Selling climax (SC) — high volume, wide spread\n- Automatic rally (AR) — price bounces off the low\n- Secondary test (ST) — lower volume retest of the low\n\n### Phase B — Building a Cause\n- Price ranges between SC low and AR high\n- Multiple tests of support with declining volume\n- "Upthrust after distribution" fails — the trap for late shorts\n\n### Phase C — The Spring\n- A final shakeout below the range (this is where stops get hunted)\n- Springs are short-lived — 1-3 candles max\n- Immediate recovery back into the range\n\n### Phase D — The Markup Begins\n- Volume expands, price breaks above the range\n- Last point of support (LPS) — the pullback that doesn't retest the low\n\n### Phase E — Markup\n- Price trends upward in a series of higher highs and higher lows\n- Volume confirms: expanding on up candles, contracting on pullbacks\n\n## Practical Example\n\nLook at $HYPE on the 4H chart right now — we're in Phase B/C. The spring is likely coming this week before the next leg up.`,
    author: 'solge',
    authorName: 'solge',
    category: 'guides',
    tickers: ['HYPE'],
    tags: ['wyckoff', 'accumulation', 'market-structure', 'guides'],
    date: '30 Nov 2026',
    timestamp: Date.now() - 1000 * 60 * 60 * 28,
    skoolUrl: 'https://www.skool.com/altcoinpro/wyckoff-crypto',
  },
  // ─── DeFi Mo ──────────────────────────────────────────
  {
    id: 'sk-mo-1',
    title: 'DeFi Deep Dive: Perp DEX Market Share — Q4 2026 Update',
    summary: 'Hyperliquid capturing 40% of perp DEX volume while dYdX and GMX lose ground. Open interest, fee generation, and validator set growth compared across the top 5 perp DEXs.',
    content: `## Perp DEX Market Share — Q4 2026\n\n### The Landscape\n- **Hyperliquid**: 40% market share — up from 28% in Q3\n- **dYdX**: 22% — down from 30%\n- **GMX**: 15% — stable\n- **Aevo**: 12% — growing\n- **Vertex**: 11% — declining\n\n### Why HYPE Is Winning\n\n1. **Buyback mechanics** — 100% of fees go to buy & burn HYPE\n2. **Lower fees** — 0.01% maker, 0.05% taker vs. 0.02%/0.07% on dYdX\n3. **Better UX** — No wallet popups for one-click trading\n\n### Key Metrics to Watch\n\n- **Open interest**: Currently $8.2B (ATH was $9.1B)\n- **Daily volume**: $12-15B range\n- **Fee generation**: $1.2M/day — $438M annualized\n\n### Our Positioning\n\nWe're overweight HYPE for a reason. The structural bid from buybacks plus growing market share makes this the best risk/reward in crypto right now. Our core position stays.`,
    author: 'DeFi Mo',
    authorName: 'DeFi Mo',
    category: 'defi',
    tickers: ['HYPE', 'SOL'],
    tags: ['defi', 'perps', 'market-share', 'hyperliquid'],
    date: '1 Dec 2026',
    timestamp: Date.now() - 1000 * 60 * 60 * 6,
    skoolUrl: 'https://www.skool.com/altcoinpro/perp-dex-market-share',
  },
  {
    id: 'sk-mo-2',
    title: 'Liquidity Provision Strategy: Concentrated Ranges in a Volatile Market',
    summary: 'How to set up concentrated liquidity positions that survive volatility without getting dumped on. Range selection, fee tier choice, and rebalancing cadence.',
    content: `## Concentrated LP Strategy for Volatile Markets\n\n### The Problem\n\nStandard Uniswap V3 ranges are too tight for current volatility. One 15% move and you're fully in one token.\n\n### Our Approach\n\n**1. Wider-than-comfortable ranges**\n- Tight range: ±5% → too risky in this environment\n- Our range: ±15-20% → captures 80% of fee volume while surviving most swings\n\n**2. Fee tier selection**\n- Stable pairs (USDC/USDT): 0.01%\n- Major pairs (ETH/USDC): 0.05%\n- Alt pairs (VVV/ETH): 0.30% — higher fee compensates for IL risk\n\n**3. Rebalancing cadence**\n- Once a week minimum\n- Rebalance when one side exceeds 70% of the position\n- Move to post-volatility ranges after a large move\n\n### Current LP Positions\n\n- HYPE/USDC on Hyperliquid: $340M TVL — deepest liquidity, lowest risk\n- VVV/ETH on Uniswap: $28M TVL — tight range, high fee capture\n- SOL/USDC on Jupiter: $210M TVL — capital-efficient\n\nStay within these parameters and your LP positions will outperform simple holding.`,
    author: 'DeFi Mo',
    authorName: 'DeFi Mo',
    category: 'defi',
    tickers: ['VVV', 'HYPE', 'SOL', 'ETH'],
    tags: ['defi', 'liquidity', 'lps', 'strategy'],
    date: '29 Nov 2026',
    timestamp: Date.now() - 1000 * 60 * 60 * 50,
    skoolUrl: 'https://www.skool.com/altcoinpro/concentrated-lp-strategy',
  },
  // ─── Joni ──────────────────────────────────────────────
  {
    id: 'sk-joni-1',
    title: 'Privacy Crypto: The Quantum Catalyst Thesis',
    summary: 'Why quantum computing fears could be the biggest catalyst for privacy coins (ZEC, XMR) since their inception. How to position and what to watch.',
    content: `## The Quantum Catalyst for Privacy Coins\n\n### The Thesis\n\nAs quantum computing advances, the market will increasingly value privacy-preserving crypto assets. Here's why:\n\n**1. Quantum threat = privacy need**\n- In a world where quantum computers can break existing encryption, privacy coins that use quantum-resistant cryptography become the only safe haven.\n- This isn't a 2027 problem — it's a sentiment shift that's already starting.\n\n**2. Zcash: Best positioned**\n- zk-SNARKs technology is fundamentally quantum-resistant\n- Active development on FROST (Flexible Round-Optimized Schnorr Threshold signatures)\n- Small market cap ($12.5B) leaves massive room for upside\n\n**3. Monero: The purest play**\n- Ring signatures and stealth addresses provide strong privacy\n- More decentralized than ZEC (no trusted setup)\n- But: larger cap, slower development pace\n\n### Portfolio Allocation\n\n- 5-10% in ZEC as a core privacy position\n- 3-5% in XMR as a satellite position\n- Both are asymmetric bets — small allocation, massive upside\n\nWe're long both and adding on dips.`,
    author: 'Joni',
    authorName: 'Joni (curious J)',
    category: 'altcoins',
    tickers: ['ZEC', 'XMR'],
    tags: ['privacy', 'quantum', 'altcoins', 'zec', 'xmr'],
    date: '1 Dec 2026',
    timestamp: Date.now() - 1000 * 60 * 60 * 10,
    skoolUrl: 'https://www.skool.com/altcoinpro/privacy-quantum-thesis',
  },
  {
    id: 'sk-joni-2',
    title: 'Risk Management for Bear Markets: The 1% Rule in Practice',
    summary: 'Applying the 1% risk management rule during prolonged downtrends. Position sizing adjustments, stop placement, and when to go to cash.',
    content: `## Risk Management in Bear Markets\n\n### Why the 1% Rule Matters More Now\n\nIn a bull market, you can afford to be loose with risk. In a bear market, one bad trade can take months to recover from. The 1% rule becomes your lifeline.\n\n### The 1% Rule\n\nNever risk more than 1% of your total portfolio on **any single trade**.\n\n**Formula**: Position Size = (Account × 1%) ÷ (Entry − Stop Loss)\n\n**Example**: $100k account, BUY BTC at $60k, stop at $57k\nPosition = ($100k × 1%) ÷ ($60k − $57k) = $1,000 ÷ $3,000 = **0.33 BTC**\n\n### Bear Market Adjustments\n\n1. **Reduce position sizes by 50%** — If you'd normally risk 1%, risk 0.5%\n2. **Tighter stops** — 5-8% instead of 10-15%\n3. **Fewer positions** — Max 3-4 open positions vs. 6-8 in a bull market\n4. **Higher cash allocation** — 20-30% minimum\n\n### When to Go to Cash\n\n- After 3 consecutive losses: pause and review\n- If total drawdown exceeds 15%: reduce to 50% cash\n- If total drawdown exceeds 25%: 100% cash — wait for the market to come to you\n\n### The Discipline\n\nThe hardest part of bear market risk management isn't the math — it's the discipline to follow it. Set your stops when you enter, not when you're in pain.`,
    author: 'Joni',
    authorName: 'Joni (curious J)',
    category: 'guides',
    tickers: ['BTC'],
    tags: ['risk-management', 'bear-market', 'guides', 'position-sizing'],
    date: '28 Nov 2026',
    timestamp: Date.now() - 1000 * 60 * 60 * 72,
    skoolUrl: 'https://www.skool.com/altcoinpro/risk-management-bear',
  },
  // ─── James ─────────────────────────────────────────────
  {
    id: 'sk-james-1',
    title: 'Macro Outlook: What the Fixed Income Market Is Telling Us',
    summary: 'Treasury yield curve movements and their implications for crypto. The 2-10 spread, real rates, and how institutional flows are positioning heading into 2027.',
    content: `## Macro Outlook — Dec 2026\n\n### The Fixed Income Signal\n\nThe 2-10 Treasury spread has been telling us something important. Here's what it says:\n\n**Current state**:\n- 2-Year: 4.15%\n- 10-Year: 4.35%\n- Spread: +20bp (positive, but near inversion)\n\n### What This Means for Crypto\n\n1. **Real rates are still high** — This caps speculative asset valuations. We won't see a full crypto bull market until real rates fall significantly.\n\n2. **Institutional positioning** — Large macro funds are still underweight crypto. They're waiting for either:\n   - A rate cut cycle to begin, or\n   - A structural catalyst (ETF inflows, regulatory clarity)\n\n3. **When the pivot comes** — If rates drop 100bp, expect massive institutional rotation into crypto. The setup is similar to late 2020.\n\n### Our Strategy\n\n- Stay invested but don't get aggressive\n- Keep 15-20% cash ready for when the pivot happens\n- Focus on high-conviction names that survive any macro environment\n\nBTC as macro hedge, HYPE and VVV as growth plays. Don't try to time the macro pivot — just be ready when it comes.`,
    author: 'James',
    authorName: 'James Porter',
    category: 'market-update',
    tickers: ['BTC', 'HYPE', 'VVV'],
    tags: ['macro', 'treasury', 'rates', 'market-update'],
    date: '30 Nov 2026',
    timestamp: Date.now() - 1000 * 60 * 60 * 20,
    skoolUrl: 'https://www.skool.com/altcoinpro/macro-outlook-dec',
  },
  {
    id: 'sk-james-2',
    title: 'Asset Allocation Framework for Crypto Native Portfolios',
    summary: 'A comprehensive framework for allocating across crypto asset classes: L1s, DeFi, AI, privacy, and stablecoin yields. Risk-adjusted weighting approach.',
    content: `## Crypto Asset Allocation Framework\n\n### The Core Question\n\nHow do you build a portfolio that survives bear markets and compounds in bull markets?\n\n### Our Allocation Framework\n\n**40-50%**: Core positions (high conviction, long time horizon)\n- BTC ($BTC) — macro hedge\n- HYPE ($HYPE) — strongest risk/reward in DeFi\n- VVV ($VVV) — AI inference layer leader\n\n**20-30%**: Mid-cap opportunities\n- NBIS ($NBIS) — Nasdaq-100 retention play\n- ZEC ($ZEC) — asymmetric privacy bet\n\n**10-20%**: Yield and LP positions\n- HYPE/USDC on Hyperliquid\n- VVV/ETH on Uniswap\n\n**10-20%**: Cash\n- Ready for the macro pivot\n- Dry powder for opportunities\n\n### Rebalancing\n\n- Quarterly rebalance for core positions\n- Monthly for yield positions\n- Rebalance into weakness (not out of strength)\n\nThe best investors don't try to time the market — they build a framework that works in any market and stick to it.`,
    author: 'James',
    authorName: 'James Porter',
    category: 'guides',
    tickers: ['BTC', 'HYPE', 'VVV', 'NBIS', 'ZEC', 'ETH'],
    tags: ['allocation', 'portfolio', 'guides', 'framework'],
    date: '27 Nov 2026',
    timestamp: Date.now() - 1000 * 60 * 60 * 96,
    skoolUrl: 'https://www.skool.com/altcoinpro/crypto-allocation-framework',
  },
]

// ─── Bug Reports ────────────────────────────────────────

export const bugReports: BugReport[] = [
  { id: "b1", title: "Watchlist not updating live prices", description: "The watchlist prices only update on page refresh. Need WebSocket connection.", status: "in-progress", reporter: "solge", timestamp: Date.now() - 86400000 * 2, annotations: [] },
  { id: "b2", title: "Position form submits without validation", description: "Can submit empty coin name or negative size values.", status: "open", reporter: "DeFi Mo", timestamp: Date.now() - 86400000, annotations: [] },
]