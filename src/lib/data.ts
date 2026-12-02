// Data types and mock data for APU Terminal

import type { Position, Take, ChatMessage, Coach, ResearchArticle, WatchlistItem, BugReport, FocusCoin, LPFocus, Lesson, Trade, Resource, SkoolPost, ResearchReport, AlphaItem } from './types'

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
  { id: "m1", coach: "solge", text: "Anyone watching VVV this morning? Burn data from Black Friday should start flowing through.", timestamp: Date.now() - 1800000, reactions: [{ emoji: "🔥", count: 3 }], replies: 2 },
  { id: "m2", coach: "DeFi Mo", text: "Yeah — if Kyle's right about 1B ARR by EOY, current MC is absurd. 15B MC at 228x multiple is cheap for AI infra.", timestamp: Date.now() - 1500000, reactions: [{ emoji: "👍", count: 5 }], replies: 1 },
  { id: "m3", coach: "Joni", text: "Anyone catch the NBIS pump overnight? $94.50 now. Nasdaq-100 close would be huge.", timestamp: Date.now() - 1200000, reactions: [{ emoji: "👀", count: 2 }, { emoji: "🚀", count: 1 }], replies: 0 },
  { id: "m4", coach: "Keegan", text: "Trimmed some VVV into strength. Still core hold but taking profits off the table.", timestamp: Date.now() - 900000, reactions: [{ emoji: "📊", count: 1 }], replies: 3 },
  { id: "m5", coach: "James", text: "BTC range-bound forever? Thinking of moving some to HYPE for the yield.", timestamp: Date.now() - 600000, reactions: [{ emoji: "🤔", count: 2 }], replies: 0 },
  { id: "m6", coach: "Joni", text: "@solge your read on the HYPE/SOL pair still stand? Wondering if the dispersion has closed.", timestamp: Date.now() - 420000, reactions: [], replies: 1 },
  { id: "m7", coach: "DeFi Mo", text: "Also @solge — the altcoin picks sheet needs the invalidation level for ORBIO before Monday.", timestamp: Date.now() - 240000, reactions: [{ emoji: "👍", count: 1 }], replies: 0 },
  { id: "m8", coach: "Keegan", text: "ZEC grinding. Privacy narrative is the only thing working today.", timestamp: Date.now() - 90000, reactions: [], replies: 0 },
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

// ─── Skool Posts (latest, pulled from APU Skool) ───────
// Real posts with real links, newest first per coach.
// Titles keep their emojis; categories map to the label shown in the feed.

export const skoolCoachPosts: SkoolPost[] = [
  // ─── Curious J (Joni) ────────────────────────────────
  {
    id: 'sk-joni-fidelity',
    title: '💥 BREAKING: Fidelity Forms a Hyperliquid Fund Trust',
    summary: 'A Delaware statutory trust named Fidelity Hyperliquid Fund appears in state records (file 10846543, formed 19 Nov 2026). Not an SEC filing yet — no S-1, no ticker, no listing. HYPE around $66.73, down 3.2% on the day.',
    content: `## What broke this week\n\nA Delaware statutory trust named **Fidelity Hyperliquid Fund** shows up in the Delaware Division of Corporations records. The official entry lists file number **10846543** and a formation date of **November 19, 2026**. The registered agent is CSC Delaware Trust Company.\n\nThis is not an SEC filing yet. There's no S-1 or 19b-4 for a Fidelity Hyperliquid or HYPE ETF on EDGAR as of this week, so no ticker, no listing exchange, and no prospectus spelling out fees or whether the fund would stake HYPE.\n\n### What it means\n\nTrust filings like this can lead to ETFs. A Delaware statutory trust is the legal container issuers set up before launching an ETF, and forming one is often one of the first steps toward an ETF filing. It's not an approval or a listing, and it's not something anyone can buy yet.\n\nThe next step to watch for is an **S-1** — the registration statement a fund files with the SEC before it can offer shares to the public.\n\n### Already trading\n\nThree U.S. spot HYPE ETFs already trade:\n- 21Shares Hyperliquid Staking ETF (THYP) on Nasdaq\n- Bitwise Hyperliquid ETF (BHYP) on NYSE Arca\n- Grayscale Hyperliquid Staking ETF (HYPG) on Nasdaq\n\nThose products went effective in May, after S-1 filings that started in late 2025 and early 2026. None of that is new this week.\n\n$HYPE is around **$66.73**, down about **3.2%** on the day.\n\n### Question\n\nAre you waiting for an actual SEC filing from Fidelity before this matters, or does just seeing this trust in the Delaware records change how you think about HYPE?`,
    author: 'Joni', authorName: 'Curious J', category: 'market-update',
    tickers: ['HYPE'], tags: ['breaking', 'hype', 'etf'],
    date: 'Today', timestamp: Date.now() - 1000 * 60 * 60 * 4,
    skoolUrl: 'https://www.skool.com/altcoin-pro/breaking-fidelity-forms-a-hyperliquid-fund-trust',
  },
  {
    id: 'sk-joni-cftc',
    title: '💥 BREAKING: CFTC Names 24/7 Trading Roundtable Lineup',
    summary: 'The CFTC released participants for its 15 Dec roundtable on 24/7 derivatives trading: Coinbase, Circle, Robinhood, Kalshi, Jump Trading sitting with CME, ICE and Goldman. A discussion, not a rule change.',
    content: `## What broke this week\n\nThe **CFTC** released the participant list for its industry roundtable on whether U.S. derivatives markets can move to **24/7 trading**. The session is on **December 15** at CFTC headquarters in Washington, open to the public and livestreamed.\n\n### The three sessions\n\n- Which asset classes look ready for 24/7 trading and which don't\n- What 24/7 clearing would need (margin, tokenization, stablecoins)\n- Market-structure issues: weekend liquidity, volatility controls, staffing, technology\n\n### Who's at the table\n\nCrypto and fintech names include **Coinbase, Circle, Robinhood, Kalshi, Backpack, trade[xyz], Douro Labs and Jump Trading**. They sit with **CME Group, Intercontinental Exchange, Goldman Sachs, Optiver**, and a long list of energy, farm and commodity firms.\n\nChairman Michael S. Selig said the CFTC wants to hear how 24/7 trading would affect different business models so the Commission can tailor its rules.\n\n### What it means\n\nThis is a discussion, not a new rule and not an approval. U.S. futures markets still largely close on weekends, while crypto already trades around the clock. Putting Coinbase and Circle at the same table as CME and Goldman is about whether derivatives can follow those hours — and what has to be rebuilt if they do.\n\nMargin is the collateral posted to back a trade. Clearing is the plumbing that settles trades and stands in the middle if one side defaults. Tokenization here means putting collateral on a blockchain so it can move even when banking rails are closed.`,
    author: 'Joni', authorName: 'Curious J', category: 'market-update',
    tickers: [], tags: ['breaking', 'regulation', 'cftc'],
    date: 'Today', timestamp: Date.now() - 1000 * 60 * 60 * 4,
    skoolUrl: 'https://www.skool.com/altcoin-pro/breaking-cftc-names-247-trading-roundtable-lineup',
  },
  {
    id: 'sk-joni-weekend',
    title: '📈 Weekend Catch-Up Update: Stocks Rip, Bitcoin Logs an 8th Red Week',
    summary: 'Weekend catch-up across equities and crypto: stocks rallied while Bitcoin closed an eighth consecutive red week. What the divergence means for positioning into December.',
    content: `## Weekend catch-up\n\nStocks ripped higher over the weekend session while **$BTC** logged an **8th consecutive red week** — a divergence worth paying attention to.\n\n### What I'm watching\n\n- Whether equities strength pulls crypto back up or crypto keeps leaking on its own supply\n- The $BTC range: holding the lows is the only thing that keeps the structure intact\n- Altcoin dispersion: some names are holding, others are falling apart\n\n### Takeaway\n\nNothing here changes the plan. Stay selective, keep dry powder, and wait for clean setups rather than forcing trades in a choppy tape.`,
    author: 'Joni', authorName: 'Curious J', category: 'market-update',
    tickers: ['BTC'], tags: ['weekly', 'bitcoin', 'macro'],
    date: 'Yesterday', timestamp: Date.now() - 1000 * 60 * 60 * 26,
    skoolUrl: 'https://www.skool.com/altcoin-pro/weekend-catch-up-update-stocks-rip-bitcoin-logs-an-8th-red-week',
  },
  // ─── Solge (you) ─────────────────────────────────────
  {
    id: 'sk-solge-buffet',
    title: '🗞️ Warren Buffet Passes Away',
    summary: 'A tribute to Buffett: the man who would hold a stock for decades just to be right. Liquidity is king, gains are easy but keeping them is hard, and compounding across time is the real edge.',
    content: `## RIP to a legend\n\nTo me, he's known as the man who will hold a stock over **DECADES** just to prove he is RIGHT. Not particularly inspired by him for most of my trading journey at first — in 2021 we saw Cathie Wood outperform him and make sensational news, then give it all back.\n\nThat's when I learned two important things in markets:\n\n- **Liquidity is king**\n- **Gains are easy, keeping them isn't** — compounding across time is difficult as hell, but you must at least have things to compound on\n\nBuffett spent decades in the market, invested his way up non-stop. I saw an interview where his pal missed out on $15 million of ROI from a $10k seed.\n\nIn this AI age and inflation era, having a thesis 5-10 years out is crazy, and there's so much to learn from Buffett himself. Good ol' Coca-Cola and Apple lover — I'll dive into some lessons that highlight his core thesis soon.\n\nTruly smart money.`,
    author: 'solge', authorName: 'Solge King', category: 'general',
    tickers: [], tags: ['tribute', 'macro', 'investing'],
    date: 'Today', timestamp: Date.now() - 1000 * 60 * 60 * 10,
    skoolUrl: 'https://www.skool.com/altcoin-pro/warren-buffet-passes-away',
  },
  {
    id: 'sk-solge-mu',
    title: '📈 Market Update — Equities Rebound 5.5%, Bitcoin Sits It Out — Monday, November 30, 2026',
    summary: 'Macro context: Bitcoin sits at $60k while equities rebound 5.5%. The divergence and what it means for the week ahead.',
    content: `## Macro context\n\nBitcoin sits at **$60k** while equities rebounded **5.5%** on Monday. Crypto is not following the risk-on move — that divergence is the story.\n\n### What it means\n\n- Equities are pricing a softer macro backdrop; crypto is still digesting supply\n- $BTC needs to hold the $58-60k shelf to keep the structure intact\n- Altcoins remain selective — no broad bid yet\n\n### Plan\n\nStay patient. Watch whether BTC follows equities or keeps decoupling. A clean reclaim of $62k would be the first real sign of rotation back into crypto.`,
    author: 'solge', authorName: 'Solge King', category: 'market-update',
    tickers: ['BTC'], tags: ['daily', 'macro'],
    date: '2 days ago', timestamp: Date.now() - 1000 * 60 * 60 * 50,
    skoolUrl: 'https://www.skool.com/altcoin-pro/market-update-equities-rebound-55-bitcoin-sits-it-out-monday-november-30-2026',
  },
  // ─── DeFi Mo ─────────────────────────────────────────
  {
    id: 'sk-mo-macro',
    title: '📈 Macro Market Update: Relief Rally or Dead Cat Bounce?',
    summary: 'Markets are attempting to recover after a brutal selloff, but the bigger question is whether this is a relief rally or a dead cat bounce. Levels and positioning.',
    content: `## Relief rally or dead cat bounce?\n\nMarkets are attempting to recover after a brutal selloff, but the bigger question is whether this bounce has legs.\n\n### The case for a relief rally\n\n- Funding has reset — leverage is cleaner than it was two weeks ago\n- Stablecoin supply is still elevated, so dry powder exists\n- Equities are leading, and crypto usually follows with a lag\n\n### The case for a dead cat bounce\n\n- Volume on the bounce is thin\n- No real capitulation candle yet\n- Altcoin dispersion is widening, which usually precedes another leg lower\n\n### Positioning\n\nI'm not chasing this bounce. Staying in **trusted stablecoins and blue-chip DeFi** until we get a higher low on volume. If it's real, there will be time to add.`,
    author: 'DeFi Mo', authorName: 'DeFi Mo', category: 'market-update',
    tickers: [], tags: ['macro', 'defi', 'positioning'],
    date: 'Yesterday', timestamp: Date.now() - 1000 * 60 * 60 * 24,
    skoolUrl: 'https://www.skool.com/altcoin-pro/macro-market-update-relief-rally-or-dead-cat-bounce',
  },
  {
    id: 'sk-mo-defi',
    title: '📈 DeFi Market Update – November 29, 2026',
    summary: 'DeFi remains in a defensive regime as November closes with Extreme Fear. Where the yield is, which protocols are holding, and what to avoid.',
    content: `## DeFi in a defensive regime\n\nDeFi remains in a **defensive regime** as November closes out with **Extreme Fear**.\n\n### Where the yield is\n\n- Stablecoin lending on blue-chip protocols is paying decent real yield with low risk\n- Concentrated LP positions are getting punished by volatility — widen ranges or sit out\n- New emissions are not worth the smart-contract risk right now\n\n### What to avoid\n\n- Fresh vaults with double-digit APY and no track record\n- Anything relying on a token price to stay solvent\n\n### Takeaway\n\nPreserve capital. The best DeFi trade right now is patience plus stablecoin yield, then redeploy when the regime shifts.`,
    author: 'DeFi Mo', authorName: 'DeFi Mo', category: 'defi',
    tickers: [], tags: ['defi', 'yield', 'market-update'],
    date: '3 days ago', timestamp: Date.now() - 1000 * 60 * 60 * 74,
    skoolUrl: 'https://www.skool.com/altcoin-pro/defi-market-update-november-29-2026',
  },
  // ─── James Porter ────────────────────────────────────
  {
    id: 'sk-james-truenorth',
    title: '🚀 TrueNorth Series, Part 4: Arbitrage',
    summary: 'Part 4 of the TrueNorth series: using the Arbitrage Scanner to set up a delta-neutral position that earns from funding, no directional call needed. Requires two exchanges connected.',
    content: `## TrueNorth Series — Part 4: Arbitrage\n\nPart 4 is live. This time we're using the **Arbitrage Scanner** to set up a **delta-neutral** position that earns from funding — no directional call needed.\n\n### What you need\n\n- Two exchanges connected\n- Enough balance on both sides to hold the hedge\n- A funding spread wide enough to cover fees\n\n### How it works\n\n1. Find a perp with a funding rate that pays the short side\n2. Buy spot on one venue, short the perp on another\n3. Collect funding while price risk nets to roughly zero\n\n### Risk to watch\n\nDelta-neutral is not risk-free. Exchange risk, funding flipping, and liquidation on the short leg are the things that actually bite. Size accordingly.`,
    author: 'James', authorName: 'James Porter', category: 'guides',
    tickers: [], tags: ['arbitrage', 'delta-neutral', 'funding'],
    date: 'Today', timestamp: Date.now() - 1000 * 60 * 60 * 15,
    skoolUrl: 'https://www.skool.com/altcoin-pro/truenorth-series-part-4-arbitrage',
  },
]

// ─── Research Reports (Joni's long-form work) ──────────

export const researchReports: ResearchReport[] = [
  {
    id: 'rr-sotm-nov24',
    title: 'State of the Market: November Monthly Recap',
    subtitle: 'The month that changed everything',
    author: 'Joni',
    authorName: 'Joni (curious J)',
    kind: 'state-of-market',
    date: '2 Dec 2024',
    timestamp: new Date('2024-12-02').getTime(),
    readTime: '12 min read',
    summary: 'November 2024 was one of the most transformative months in crypto history — historic airdrops, institutional inflows, and a regulatory reset. What it means for December.',
    tags: ['state-of-market', 'recap', 'macro'],
    access: 'members',
    skoolUrl: 'https://www.skool.com/altcoin-pro/november-state-of-the-market-repport',
    blocks: [
      { type: 'paragraph', text: 'November 2024 will be remembered as one of the most transformative months in crypto history. With surging prices, historic airdrops, institutional inflows, and regulatory shifts, the market is positioned for an even bigger December. Let’s break down the month’s highlights, including the $HYPE airdrop, Bitcoin and Ethereum’s rally, and the resurgence of legacy tokens.' },
      { type: 'heading', text: '💥 Major News & Market Movements' },
      { type: 'subheading', text: '1. Trump’s Victory Sparks Crypto Euphoria' },
      { type: 'paragraph', text: 'Trump’s decisive win and Republican control of Congress led to optimism over pro-crypto policies, including:' },
      { type: 'bullets', items: ['Rumored capital gains tax elimination on U.S.-based crypto', 'Potential creation of a Bitcoin Strategic Reserve', 'CFTC likely to oversee crypto regulations'] },
      { type: 'paragraph', text: 'Market impact: Bitcoin rallied +38%, hitting a new ATH of $99,000, driven by institutional inflows and renewed regulatory optimism. Memecoins like $DOGE surged +150%, fueled by speculation of Elon Musk’s role in Trump’s administration.' },
      { type: 'subheading', text: '2. $HYPE Airdrop: One of the Largest in Crypto History' },
      { type: 'bullets', items: ['310 million tokens out of a 1 billion supply were airdropped to eligible participants', '$HYPE traded at $9, giving the airdrop a valuation of $2.79 billion — one of the largest and most impactful in crypto history'] },
      { type: 'paragraph', text: 'Market impact: the airdrop bolstered Ethereum’s infrastructure narrative, as $HYPE is closely tied to Ethereum DeFi activity, pushing related tokens like $LDO and $ENS higher.' },
      { type: 'subheading', text: '3. Bitcoin ETF Boom & Institutional Inflows' },
      { type: 'bullets', items: ['Bitcoin ETFs attracted $6.5 billion while Ethereum ETFs added $1.1 billion — one of the best months ever for ETFs', 'Launch of IBIT Bitcoin ETF Options brought new tools for institutional traders', 'MicroStrategy bought $12B BTC in three separate portions'] },
      { type: 'paragraph', text: 'Institutional interest drove Bitcoin’s surge, while Ethereum’s +50% rally signalled a broader altcoin season.' },
      { type: 'subheading', text: '4. Regulatory Shakeups & Legal Wins' },
      { type: 'bullets', items: ['Gensler resigns as SEC Chair, effective January 20th', 'Tornado Cash sanctions ruled unlawful — a major win for privacy in crypto', '18 states sue the SEC over constitutional overreach'] },
      { type: 'paragraph', text: 'The legal victories and regulatory optimism drove legacy utility tokens like $XRP, $XLM, $HBAR, $ALGO and $XDC higher, tied to the ISO20022 narrative.' },
      { type: 'subheading', text: '5. Ecosystem Rotations: Solana to Ethereum' },
      { type: 'bullets', items: ['First half: Solana tokens like $BONK, $RAY, $KMNO and $CLOUD led early gains', 'Second half: Ethereum took centre stage with $LDO, $ENS and $ETHFI as capital rotated into infrastructure'] },
      { type: 'subheading', text: '6. Base Ecosystem Boom & AI Tokens' },
      { type: 'bullets', items: ['VIRTUAL delivered a 6x rally, becoming the leader of the Base AI narrative', '$AIXBT, #ZEREBRO and $FARTCOIN also surged', 'Base solidified itself as a hub for on-chain AI'] },
      { type: 'heading', text: '🔥 Dino Coins & the ISO20022 Narrative' },
      { type: 'paragraph', text: 'Legacy tokens tied to ISO20022 financial messaging standards saw massive growth. Top performers: $XRP, $XLM, $HBAR, $ALGO, $XDC. These tokens rose from $45 billion to $170 billion (+280%), making them November’s standout sector.' },
      { type: 'bullets', items: ['Institutional adoption of blockchain for financial messaging', 'Legal clarity boosting confidence in regulated utility tokens'] },
      { type: 'heading', text: '📊 Key November Metrics' },
      { type: 'bullets', items: ['Bitcoin dominance declined to 56.5%, signalling rotation into altcoins', 'Ethereum dominance increased significantly with ETH’s +50% rally', 'Crypto market cap hit an ATH of $3.5 trillion, adding $1 trillion in November alone'] },
      { type: 'heading', text: '💡 What’s Next for December?' },
      { type: 'subheading', text: '1. Altcoin Season Ahead' },
      { type: 'paragraph', text: 'Bitcoin’s consolidation and Ethereum’s strength suggest further rotation into altcoins, particularly DeFi and legacy tokens.' },
      { type: 'subheading', text: '2. Institutional Acceleration' },
      { type: 'paragraph', text: 'With ETF inflows at record levels, expect continued institutional interest in Bitcoin and Ethereum.' },
      { type: 'subheading', text: '3. Regulatory Optimism' },
      { type: 'paragraph', text: 'A pro-crypto SEC Chair could drive new waves of adoption in 2025, while legal clarity around Tornado Cash and DeFi protocols may spur innovation.' },
      { type: 'heading', text: 'Crypto Watchlist for the Week Ahead' },
      { type: 'bullets', items: ['$SOL — major announcements starting Dec 5, rumoured to be airdrop-related', '$JTO — $510M of JTO (103% of circulating supply) unlocks Dec 7', '$ENA — Ethena releases USDtb, a stablecoin backed by BlackRock’s BUIDL fund', '$DOGE — Musk and Ramaswamy present Department of Government Efficiency proposals', '$BTC — US unemployment data released Dec 6', '$JUP — vote on revised airdrop proposal, ~$860M of JUP in January'] },
      { type: 'heading', text: '⚠️ December Thoughts: Why It’s Time to Be Cautious' },
      { type: 'paragraph', text: 'If you’re trading heavily or leveraging into positions, it might be smart to tread lightly this December.' },
      { type: 'subheading', text: 'Altcoins Cooling Off' },
      { type: 'paragraph', text: 'Many major alts had explosive moves last month — 4x, 5x, even more in some cases. But nothing goes up in a straight line. A cool-off in the first week of December wouldn’t be surprising.' },
      { type: 'subheading', text: 'Momentum is Fading' },
      { type: 'paragraph', text: 'A lot of strong alts have already lost their fire, and we haven’t seen a real market-wide correction yet. Altcoin dispersion is becoming more noticeable — some projects are holding, others are falling apart.' },
      { type: 'subheading', text: 'Hasty Decisions Don’t Pay' },
      { type: 'paragraph', text: 'I’ve caught myself making rushed entries recently, and it’s been a wake-up call. When the market isn’t giving clean setups, forcing trades is a fast way to bleed capital.' },
      { type: 'subheading', text: 'Beware of the “Max Long” Hype' },
      { type: 'paragraph', text: '“You have to be max long because the biggest gains come in the final phase of the bull market.” Most people repeating this aren’t outperforming the index. If a narrative is everywhere, it’s worth questioning.' },
      { type: 'subheading', text: 'You Don’t Have to Be Overexposed' },
      { type: 'paragraph', text: 'It’s okay to wait for the best setups. Right now the market feels fragmented, choppy and uncertain. That’s not the environment for overexposure — it’s the time to preserve capital and be patient.' },
      { type: 'quote', text: 'The big money is made by sitting and waiting, not by chasing every setup.' },
      { type: 'subheading', text: 'Signs We Might Be at a Local Top (Not the Cycle Top)' },
      { type: 'bullets', items: ['XRP nearing all-time highs — legacy tokens running hot', 'NFTs back in action, often a sign of speculative froth', 'Bitcoin doubled in 60 days — a pace that rarely sustains without cooling off', 'Enron launching tokens; HYPE being called “the next Axie”; XRP-themed memecoins everywhere'] },
      { type: 'subheading', text: 'A Reminder About Drawdowns' },
      { type: 'paragraph', text: 'Even in bull markets, 20-30% corrections are perfectly normal. These shakeouts are part of the process and often create better buying opportunities later on.' },
    ],
  },
  {
    id: 'rr-sotm-raw',
    title: 'State of the Market: Raw Thoughts',
    subtitle: 'Hedging the downside without leaving the market',
    author: 'Joni',
    authorName: 'Joni (curious J)',
    kind: 'state-of-market',
    date: 'Nov 2025',
    timestamp: new Date('2025-11-15').getTime(),
    readTime: '6 min read',
    summary: 'An honest update after a heavy week of research: reducing exposure, not touching BTC, playing safe in DeFi, and staying ready for both scenarios.',
    tags: ['state-of-market', 'positioning', 'risk'],
    access: 'members',
    skoolUrl: 'https://www.skool.com/altcoin-pro/state-of-the-market-raw-thoughts',
    blocks: [
      { type: 'paragraph', text: 'Hi beautiful people, apologies for my absence — I have spent the last few days reading research reports, analysing markets, and trying to take in all feedback from respected figures in this space. Honestly I have never been more uncertain on where we go in the next few weeks or months, but I do know we will go higher once this passes.' },
      { type: 'heading', text: 'TLDR — what I’m doing' },
      { type: 'paragraph', text: 'Hedging against the downside by reducing exposure. Not touching BTC — not worried even if we dip into the 80ks or lower; it is a liquidity sponge and comes back. At the same time I’m still foot-in-the-market, because if you aren’t in, you don’t get to truly be engaged without skin in the game.' },
      { type: 'bullets', items: ['Playing safe in DeFi: no vaults, trusted stablecoins and DeFi protocols only', 'ETH: hedged since it broke $4k; if it dips below I’m increasing shorts — happy to get liquidated on the way up as the portfolio recovers more', 'Alts: selective exposure to $HYPE and $SOL', 'Low caps: always a small part of my portfolio — protected on the downside, can size up under favourable conditions'] },
      { type: 'heading', text: 'Is this over?' },
      { type: 'paragraph', text: 'No, absolutely not. In fact I will have a greater sense of relief if it goes either direction, because the strategy becomes more obvious then. Uncertainty is here short term, but this is a position where you want to be ready for both scenarios.' },
      { type: 'bullets', items: ['If we pump into year-end: perfect — you understand de-risking and it’s an opportunity', 'If we break down: I’m inclined to believe it’s a short breakdown caused by a liquidity crunch, government shutdown and trade wars — and opportunities will once again be obvious', 'That breakdown would, in a weird way, invalidate the four-year cycle theory into an extension into 2026'] },
      { type: 'paragraph', text: 'Yes, there’s always a possibility we enter a recession-style market reversal, but there are too many upcoming catalysts against that direction, so I give it the lowest probability.' },
      { type: 'quote', text: 'I want all of us here to be prepared. Despite how crappy the market has been, I’m very confident we will have better times — but I can’t tell you how important it is to stay in tune with the markets during these times.' },
      { type: 'paragraph', text: 'Love you all, more on this tomorrow!' },
    ],
  },
  {
    id: 'rr-xrp-update',
    title: '📈 XRP Market Update',
    subtitle: 'Key levels after a $100B November',
    author: 'Joni',
    authorName: 'Joni (curious J)',
    kind: 'xrp',
    date: 'Dec 2024',
    timestamp: new Date('2024-12-05').getTime(),
    readTime: '5 min read',
    summary: 'XRP added $100 billion in market cap in November. After a run like that, a pullback is expected — but it is still holding key levels. Support, resistance, and an XLM bonus setup.',
    tags: ['xrp', 'levels', 'technical'],
    access: 'members',
    skoolUrl: 'https://www.skool.com/altcoin-pro/xrp-market-update',
    blocks: [
      { type: 'paragraph', text: 'XRP just came off a massive November, adding $100 billion in market cap — one of its most bullish months ever. After a run like that, a pullback or consolidation is expected, but XRP is still holding key levels.' },
      { type: 'heading', text: '⚠️ Key Levels to Watch' },
      { type: 'bullets', items: ['🟩 $2.50 (current support zone): XRP broke above this earlier today. If it holds, we could see a push toward $2.67', '🟦 $2.67 (next resistance): breaking this level could spark another leg up and potentially take XRP to new highs', '🟥 If $2.50 fails: first stop is weak orange support, then the stronger yellow ascending trendline, then a deeper correction into the lower red channel'] },
      { type: 'heading', text: '✅ Actionable Steps for XRP' },
      { type: 'bullets', items: ['If $2.50 holds: hold tight — the next likely move is toward $2.67', 'If $2.67 breaks: significant upside, which would trigger profit-taking for me as new highs are broken', 'If $2.50 fails: don’t panic — watch for stronger supports like the yellow trendline to buy lower'] },
      { type: 'heading', text: '🌟 Bonus: XLM Setup' },
      { type: 'paragraph', text: 'XLM is forming a bull pennant on the 4H chart — a bullish continuation pattern if it breaks upward. A breakout above the pennant could send XLM higher, especially since it often moves in sync with XRP.' },
      { type: 'heading', text: '📊 Big Picture' },
      { type: 'paragraph', text: 'XRP is trading in clear zones, giving great opportunities for planning moves. November’s rally was massive, and while some cooling off is normal, the uptrend remains solid as long as these supports hold.' },
    ],
  },
  {
    id: 'rr-xrp-deep',
    title: 'XRP Deep Dive',
    subtitle: 'Separating Ripple’s progress from what it means for XRP holders',
    author: 'Joni',
    authorName: 'Joni (curious J)',
    kind: 'xrp',
    date: '28 Oct 2025',
    timestamp: new Date('2025-10-28').getTime(),
    readTime: '8 min read',
    summary: 'A video series breaking down the latest XRP report — the positives, the risks, and how to separate Ripple the company from the XRP token. For anyone with a large XRP position.',
    tags: ['xrp', 'ripple', 'research'],
    access: 'members',
    skoolUrl: 'https://www.skool.com/altcoin-pro/new-video-lesson-xrp-deep-dive',
    blocks: [
      { type: 'paragraph', text: 'I put together a series of videos breaking down our latest XRP report, looking at the positives, the risks, and how to separate Ripple’s progress from what it means for XRP holders.' },
      { type: 'paragraph', text: 'You’ll find it in the Altcoin Research Methodologies module in the classroom. Tag me if you don’t have access and I’ll grant it.' },
      { type: 'quote', text: 'Just to be clear, I’m not bearish on XRP. This isn’t about telling anyone they’re wrong for holding it, or convincing you to sell.' },
      { type: 'heading', text: 'Why I made it' },
      { type: 'paragraph', text: 'It’s mainly for those of you who have a large portion of your portfolio in XRP. When one asset makes up that much of your portfolio, it’s worth taking a step back and checking whether your conviction still lines up with the data and your goals.' },
      { type: 'heading', text: 'What you’ll get from it' },
      { type: 'bullets', items: ['The positives in the XRP thesis, laid out fairly', 'The risks most people don’t price in', 'The difference between Ripple the company succeeding and XRP the token benefiting', 'A framework to decide your own position size and expectations'] },
      { type: 'paragraph', text: 'You might finish the series feeling more confident in your position. Or it might give you a few things to think about — position size, expectations, or overall plan. Either is a useful outcome.' },
      { type: 'quote', text: 'The goal is to help you make an informed decision you’re comfortable with, not make that decision for you.' },
    ],
  },
]

// ─── Alpha items ───────────────────────────────────────
// APU takes pulled from the coaches' Slack "Market Research" channel and
// Skool posts, plus outside news for the toggle. Links are never rendered.

export const alphaItems: AlphaItem[] = [
  {
    id: 'al1', coach: 'DeFi Mo', source: 'apu', channel: 'Market Research',
    text: 'HYPE is capturing ~40% of perp DEX volume now. Open interest is rebuilding and the buyback bid is real. This is the cleanest risk/reward in DeFi — core add on any flush toward $60.',
    ticker: 'HYPE', direction: 'bullish', theme: 'Perp DEXs', timestamp: Date.now() - 1000 * 60 * 60 * 2, votes: 24, replies: 6,
  },
  {
    id: 'al2', coach: 'Joni', source: 'apu', channel: 'Market Research',
    text: 'ZEC is the only real privacy play left and the tape is finally respecting it. Quantum + AI-surveillance narrative is a multi-year tailwind. Trim into strength, keep a core.',
    ticker: 'ZEC', direction: 'bullish', theme: 'Privacy', timestamp: Date.now() - 1000 * 60 * 60 * 5, votes: 18, replies: 4,
  },
  {
    id: 'al3', coach: 'Keegan', source: 'apu', channel: 'Market Research',
    text: 'NBIS under $80 for the $120 target. The Nasdaq-100 retention line at $97 is the level that matters. If we hold it through the rebalance, flows do the rest.',
    ticker: 'NBIS', direction: 'bullish', theme: 'AI infrastructure', timestamp: Date.now() - 1000 * 60 * 60 * 9, votes: 31, replies: 9,
  },
  {
    id: 'al4', coach: 'Joni', source: 'apu', channel: 'Market Research',
    text: 'Semis are down 40% in five months. The 2000 crash took seven months to fall that far. Not catching this knife on NVDA — patience until we see a real base.',
    ticker: 'NVDA', direction: 'bearish', theme: 'Semis', timestamp: Date.now() - 1000 * 60 * 60 * 14, votes: 15, replies: 3,
  },
  {
    id: 'al5', coach: 'solge', source: 'apu', channel: 'Market Research',
    text: 'VVV burn records post-Black Friday are the real signal. Already ran hard, so hold the core and do not chase. The weekly burn report is the next catalyst.',
    ticker: 'VVV', direction: 'bullish', theme: 'AI inference', timestamp: Date.now() - 1000 * 60 * 60 * 20, votes: 27, replies: 7,
  },
  {
    id: 'al6', coach: 'DeFi Mo', source: 'apu', channel: 'Market Research',
    text: 'BTC holding $58-60k while equities rip 5.5% is a red flag. Crypto is decoupling to the downside. Keep dry powder and wait for a clean higher low.',
    ticker: 'BTC', direction: 'bearish', theme: 'Macro', timestamp: Date.now() - 1000 * 60 * 60 * 26, votes: 12, replies: 5,
  },
  {
    id: 'al7', coach: 'Keegan', source: 'apu', channel: 'Market Research',
    text: 'GOOGL at $290 is a steal. The AI-disruption narrative is overblown — search cash cow still prints, and infra spend pays off over time.',
    ticker: 'GOOGL', direction: 'bullish', theme: 'Big tech', timestamp: Date.now() - 1000 * 60 * 60 * 34, votes: 20, replies: 2,
  },
  {
    id: 'al8', coach: 'Joni', source: 'apu', channel: 'Market Research',
    text: 'XRP added $100B in market cap in November. That pace rarely holds without a cool-off. Watching $2.50 as the line — lose it and the lower channel opens.',
    ticker: 'XRP', direction: 'bearish', theme: 'Legacy alts', timestamp: Date.now() - 1000 * 60 * 60 * 40, votes: 16, replies: 8,
  },
  // Outside news (APU filter off)
  {
    id: 'al9', coach: 'CoinDesk', source: 'outside', channel: 'Outside news',
    text: 'Fidelity forms a Delaware statutory trust for a Hyperliquid fund, an early step toward a potential ETF filing. No SEC registration yet.',
    ticker: 'HYPE', direction: 'bullish', theme: 'ETFs', timestamp: Date.now() - 1000 * 60 * 60 * 3, votes: 9, replies: 1,
  },
  {
    id: 'al10', coach: 'The Block', source: 'outside', channel: 'Outside news',
    text: 'CFTC names Coinbase, Circle and Jump Trading alongside CME and Goldman for its December 15 roundtable on 24/7 derivatives trading.',
    direction: 'neutral', theme: 'Regulation', timestamp: Date.now() - 1000 * 60 * 60 * 7, votes: 6, replies: 0,
  },
  {
    id: 'al11', coach: 'Bloomberg', source: 'outside', channel: 'Outside news',
    text: 'Bitcoin logs an eighth consecutive red week even as equities rebound. Strategists point to thinning spot demand and ETF outflows.',
    ticker: 'BTC', direction: 'bearish', theme: 'Macro', timestamp: Date.now() - 1000 * 60 * 60 * 12, votes: 11, replies: 2,
  },
]

// ─── Bug Reports ────────────────────────────────────────

export const bugReports: BugReport[] = [
  { id: "b1", title: "Watchlist not updating live prices", description: "The watchlist prices only update on page refresh. Need WebSocket connection.", status: "in-progress", reporter: "solge", timestamp: Date.now() - 86400000 * 2, annotations: [] },
  { id: "b2", title: "Position form submits without validation", description: "Can submit empty coin name or negative size values.", status: "open", reporter: "DeFi Mo", timestamp: Date.now() - 86400000, annotations: [] },
]