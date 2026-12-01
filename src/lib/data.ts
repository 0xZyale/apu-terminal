// Data types and mock data for APU Terminal

import type { Position, Take, ChatMessage, Coach, ResearchArticle, WatchlistItem, BugReport, FocusCoin, LPFocus } from './types'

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
  { id: "t1", coach: "solge", text: "VVV Black Friday signups hit records — burn rate accelerating. Holding through drawdown.", ticker: "VVV", type: "alpha", timestamp: Date.now() - 3600000, votes: 8, replies: 3, bullish: true },
  { id: "t2", coach: "DeFi Mo", text: "HYPE/SOL pair trade looking juicy — dispersion widening as capital concentrates in top 8-10 projects.", ticker: "HYPE", type: "research", timestamp: Date.now() - 7200000, votes: 5, replies: 2, bullish: true },
  { id: "t3", coach: "Joni", text: "ZEC quietly grinding up. Only real privacy play left. If quantum fears hit, this flies.", ticker: "ZEC", type: "pitch", timestamp: Date.now() - 14400000, votes: 3, replies: 1, bullish: true },
  { id: "t4", coach: "Keegan", text: "NBIS under $80 for $120 target. Nasdaq-100 line at $97 — retention there would be massive.", ticker: "NBIS", type: "position", timestamp: Date.now() - 28800000, votes: 12, replies: 5, bullish: true },
  { id: "t5", coach: "DeFi Mo", text: "BTC holding $58k — not inspiring but not collapsing. Waiting for a trigger.", ticker: "BTC", type: "research", timestamp: Date.now() - 43200000, votes: 2, replies: 4 },
  { id: "t6", coach: "solge", text: "Google vs Ant pair trade -10.7% since posted. Still like the thesis: ANT's SaaS move hits software names.", ticker: "GOOGL", type: "pitch", timestamp: Date.now() - 60000000, votes: 6, replies: 2, bearish: true },
  { id: "t7", coach: "Joni", text: "Semis down 40% in 5 months. 2000 crash took 7 months to fall that far. Not catching this knife.", ticker: "NVDA", type: "research", timestamp: Date.now() - 86400000, votes: 4, replies: 1, bearish: true },
  { id: "t8", coach: "Keegan", text: "GOOGL at $290 is a steal. AI infra narrative is overblown — search cash cow still prints.", ticker: "GOOGL", type: "pitch", timestamp: Date.now() - 86400000 * 2, votes: 9, replies: 3, bullish: true },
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

// ─── LPs We're Focusing On ─────────────────────────────

export const focusLPs: LPFocus[] = [
  { name: "HYPE/USDC", protocol: "Hyperliquid", chain: "HyperEVM", thesis: "Deepest liquidity on Hyperliquid perp DEX. Core pair for HYPE ecosystem exposure.", tvl: "$340M" },
  { name: "VVV/ETH", protocol: "Uniswap V3", chain: "Ethereum", thesis: "Primary DEX pair for Venice Token. Concentrated liquidity in tight range for fee capture.", tvl: "$28M" },
  { name: "SOL/USDC", protocol: "Jupiter", chain: "Solana", thesis: "Highest volume Solana pair. Capital-efficient concentrated range strategy.", tvl: "$210M" },
  { name: "BTC/USDC", protocol: "Hyperliquid", chain: "HyperEVM", thesis: "Flagship BTC pair on Hyperliquid. Low-correlation yield vs centralized perps.", tvl: "$180M" },
]

// ─── Mock Research / Skool Lessons ────────────────────

export const researchArticles: ResearchArticle[] = [
  { id: "r1", title: "Market Structure: Identifying Accumulation vs Distribution", author: "solge", summary: "How to tell when smart money is accumulating vs distributing based on volume profile and price action structure.", content: "Full article about market structure...", date: "28 Nov 2026", readTime: "12 min", source: "skool", tags: ["trading", "market-structure"] },
  { id: "r2", title: "AI x Crypto: The Venice Thesis Deep Dive", author: "solge", summary: "Why Venice is the highest-conviction AI x Crypto play. Revenue model, burn mechanics, and competitive moat.", content: "Full article about Venice thesis...", date: "25 Nov 2026", readTime: "15 min", source: "skool", tags: ["ai", "crypto", "venice"] },
  { id: "r3", title: "Pair Trading 101: Generating Alpha in Any Market", author: "DeFi Mo", summary: "How to execute pair trades using correlation and dispersion to extract alpha regardless of market direction.", content: "Full article about pair trading...", date: "22 Nov 2026", readTime: "8 min", source: "member", tags: ["trading", "pairs"] },
  { id: "r4", title: "Portfolio Construction for Bear Markets", author: "Joni", summary: "Position sizing, stop-loss placement, and cash management during prolonged downtrends.", content: "Full article about bear market portfolio...", date: "20 Nov 2026", readTime: "10 min", source: "skool", tags: ["portfolio", "risk-management"] },
  { id: "r5", title: "Understanding Token Buybacks: The HYPE Model", author: "Keegan", summary: "Why buyback mechanisms create a structural bid — using HYPE's fee-buyback model as a case study.", content: "Full article about token buybacks...", date: "18 Nov 2026", readTime: "6 min", source: "member", tags: ["crypto", "fundamentals"] },
]

// ─── Bug Reports ────────────────────────────────────────

export const bugReports: BugReport[] = [
  { id: "b1", title: "Watchlist not updating live prices", description: "The watchlist prices only update on page refresh. Need WebSocket connection.", status: "in-progress", reporter: "solge", timestamp: Date.now() - 86400000 * 2, annotations: [] },
  { id: "b2", title: "Position form submits without validation", description: "Can submit empty coin name or negative size values.", status: "open", reporter: "DeFi Mo", timestamp: Date.now() - 86400000, annotations: [] },
]