const ASSET_CATALOG = [
  { id: 'aapl', symbol: 'AAPL', name: 'Apple Inc.', type: 'stock', sector: 'Technology', exchange: 'NASDAQ', micCode: 'XNGS', basePrice: 186.4, region: 'USA', marketCapFactor: 15.2e9 },
  { id: 'msft', symbol: 'MSFT', name: 'Microsoft Corp.', type: 'stock', sector: 'Technology', exchange: 'NASDAQ', micCode: 'XNGS', basePrice: 418.2, region: 'USA', marketCapFactor: 7.4e9 },
  { id: 'nvda', symbol: 'NVDA', name: 'NVIDIA Corp.', type: 'stock', sector: 'Semiconductors', exchange: 'NASDAQ', micCode: 'XNGS', basePrice: 495.0, region: 'USA', marketCapFactor: 2.5e9 },
  { id: 'googl', symbol: 'GOOGL', name: 'Alphabet Inc.', type: 'stock', sector: 'Communication', exchange: 'NASDAQ', micCode: 'XNGS', basePrice: 154.8, region: 'USA', marketCapFactor: 12.1e9 },
  { id: 'tsla', symbol: 'TSLA', name: 'Tesla Inc.', type: 'stock', sector: 'Automotive', exchange: 'NASDAQ', micCode: 'XNGS', basePrice: 248.5, region: 'USA', marketCapFactor: 3.1e9 },
  { id: 'amd', symbol: 'AMD', name: 'Advanced Micro Devices', type: 'stock', sector: 'Semiconductors', exchange: 'NASDAQ', micCode: 'XNGS', basePrice: 162.3, region: 'USA', marketCapFactor: 1.6e9 },
  { id: 'infy', symbol: 'INFY', name: 'Infosys Ltd.', type: 'stock', sector: 'IT Services', exchange: 'NYSE', micCode: 'XNYS', basePrice: 18.75, region: 'IND', marketCapFactor: 4.1e9 },
  { id: 'csco', symbol: 'CSCO', name: 'Cisco Systems', type: 'stock', sector: 'Networking', exchange: 'NASDAQ', micCode: 'XNGS', basePrice: 51.4, region: 'USA', marketCapFactor: 4.0e9 },
  { id: 'btc', symbol: 'BTC', name: 'Bitcoin', type: 'crypto', sector: 'Digital Asset', exchange: 'GLOBAL', micCode: 'XCRY', basePrice: 64444.0, region: 'GLOBAL', marketCapFactor: 19.7e6 },
  { id: 'eth', symbol: 'ETH', name: 'Ethereum', type: 'crypto', sector: 'Smart Contracts', exchange: 'GLOBAL', micCode: 'XCRY', basePrice: 3180.0, region: 'GLOBAL', marketCapFactor: 120.2e6 },
  { id: 'sol', symbol: 'SOL', name: 'Solana', type: 'crypto', sector: 'Layer 1', exchange: 'GLOBAL', micCode: 'XCRY', basePrice: 146.5, region: 'GLOBAL', marketCapFactor: 465.0e6 },
  { id: 'bnb', symbol: 'BNB', name: 'Binance Coin', type: 'crypto', sector: 'Exchange Token', exchange: 'GLOBAL', micCode: 'XCRY', basePrice: 562.0, region: 'GLOBAL', marketCapFactor: 147.5e6 },
  { id: 'nifty', symbol: 'NIFTY', name: 'NIFTY 50 Index', type: 'index', sector: 'Benchmark', exchange: 'NSE', micCode: 'XNSE', basePrice: 23467.0, region: 'IND', marketCapFactor: 1.1e8 },
  { id: 'banknifty', symbol: 'BANKNIFTY', name: 'Nifty Bank Index', type: 'index', sector: 'Financials', exchange: 'NSE', micCode: 'XNSE', basePrice: 51613.35, region: 'IND', marketCapFactor: 4.2e7 },
  { id: 'xauusd', symbol: 'XAUUSD', name: 'Gold Spot / USD', type: 'commodity', sector: 'Precious Metals', exchange: 'COMEX', micCode: 'XCEC', basePrice: 2321.88, region: 'EUR', marketCapFactor: 6.5e8 },
  { id: 'wticous', symbol: 'WTICOUS', name: 'WTI Crude Oil', type: 'commodity', sector: 'Energy', exchange: 'NYMEX', micCode: 'XNYM', basePrice: 80.95, region: 'USA', marketCapFactor: 9.2e8 },
];

export const INITIAL_INDICES = [
  { id: 'spx', symbol: 'GSPC', name: 'S&P 500', exchange: 'NYSE', micCode: 'XNYS', value: 5464.61, change: -0.16, flag: '🇺🇸' },
  { id: 'ixic', symbol: 'IXIC', name: 'Nasdaq 100', exchange: 'NASDAQ', micCode: 'XNGS', value: 19700.43, change: -0.26, flag: '🇺🇸' },
  { id: 'djia', symbol: 'DJIA', name: 'Dow 30', exchange: 'NYSE', micCode: 'XNYS', value: 39150.34, change: 0.04, flag: '🇺🇸' },
  { id: 'n225', symbol: 'N225', name: 'Nikkei 225', exchange: 'TSE', micCode: 'XTKS', value: 38596.40, change: -0.09, flag: '🇯🇵' },
];

export const UPCOMING_IPOS = [
  { id: 'ipo-1', company: 'CoreGrid Cloud Systems', symbol: 'CGRD', sector: 'Cloud Infra', priceRange: '$28 - $32', expectedDate: '2026-12-18', valuation: '$4.2B', status: 'Open' },
  { id: 'ipo-2', company: 'Helios BioLabs Inc.', symbol: 'HLBS', sector: 'Biotech', priceRange: '$19 - $22', expectedDate: '2026-12-22', valuation: '$1.8B', status: 'Upcoming' },
  { id: 'ipo-3', company: 'Vanguard Mobility Tech', symbol: 'VMOB', sector: 'EV & Robotics', priceRange: '$34 - $38', expectedDate: '2027-01-06', valuation: '$6.1B', status: 'Upcoming' },
  { id: 'ipo-4', company: 'Bharat FinPay Services', symbol: 'BFIN', sector: 'FinTech', priceRange: '$14 - $17', expectedDate: '2027-01-12', valuation: '$2.4B', status: 'Filed' },
];

export const REGIONAL_FLOW = [
  { region: 'USA', allocation: 48, cashInflow: 142.5, cashOutflow: 98.2 },
  { region: 'IND', allocation: 24, cashInflow: 84.3, cashOutflow: 52.1 },
  { region: 'EUR', allocation: 18, cashInflow: 64.0, cashOutflow: 47.6 },
  { region: 'JPN', allocation: 10, cashInflow: 38.4, cashOutflow: 29.1 },
];

export const INITIAL_NEWS = [
  {
    id: 'news-1',
    topic: 'Semiconductor Demand Drives NASDAQ Volume Higher',
    content: 'Institutional order flow across AI infrastructure and chipmakers pushed semiconductor volume 18% above its 30-day average while traders watch upcoming earnings guidance.',
    category: 'Equities',
    author: 'Vishal Kumar',
    publishedAt: '2026-12-11 09:30',
  },
  {
    id: 'news-2',
    topic: 'NIFTY & BankNifty Consolidate Near Key Support',
    content: 'Domestic banking and IT bellwethers traded in a narrow range as foreign institutional flows balanced out ahead of quarterly policy commentary.',
    category: 'Indices',
    author: 'Desk Research',
    publishedAt: '2026-12-11 11:15',
  },
  {
    id: 'news-3',
    topic: 'Spot Gold Holds Steady Amid Currency Shifts',
    content: 'Precious metals and crude oil benchmarks saw measured hedging activity as treasury yields stabilized across US and European sessions.',
    category: 'Commodities',
    author: 'Desk Research',
    publishedAt: '2026-12-10 16:45',
  },
  {
    id: 'news-4',
    topic: 'Digital Asset Liquidity Concentrates in BTC & ETH',
    content: 'Spot exchange volumes remained concentrated in large-cap digital assets with tighter intraday spreads over the past seven trading sessions.',
    category: 'Crypto',
    author: 'Vishal Kumar',
    publishedAt: '2026-12-10 14:00',
  },
];

export const INITIAL_HOLDINGS = [
  { assetId: 'btc', symbol: 'BTC', name: 'Bitcoin', quantity: 0.45, avgPrice: 59800, type: 'crypto' },
  { assetId: 'eth', symbol: 'ETH', name: 'Ethereum', quantity: 4.5, avgPrice: 2890, type: 'crypto' },
  { assetId: 'aapl', symbol: 'AAPL', name: 'Apple Inc.', quantity: 25, avgPrice: 174.5, type: 'stock' },
  { assetId: 'nvda', symbol: 'NVDA', name: 'NVIDIA Corp.', quantity: 14, avgPrice: 448.0, type: 'stock' },
  { assetId: 'tsla', symbol: 'TSLA', name: 'Tesla Inc.', quantity: 12, avgPrice: 235.0, type: 'stock' },
];

export const INITIAL_ORDERS = [
  { id: 'ORD-8421', symbol: 'NVDA', side: 'Buy', quantity: 14, price: 448.0, total: 6272.0, status: 'Executed', timestamp: '2026-12-09 10:14' },
  { id: 'ORD-8418', symbol: 'AAPL', side: 'Buy', quantity: 25, price: 174.5, total: 4362.5, status: 'Executed', timestamp: '2026-12-07 14:42' },
  { id: 'ORD-8412', symbol: 'BTC', side: 'Buy', quantity: 0.45, price: 59800.0, total: 26910.0, status: 'Executed', timestamp: '2026-12-05 09:05' },
  { id: 'ORD-8405', symbol: 'TSLA', side: 'Buy', quantity: 12, price: 235.0, total: 2820.0, status: 'Executed', timestamp: '2026-12-02 15:28' },
];

export function fluctuatePrice(price, volatility = 0.008) {
  const delta = (Math.random() - 0.49) * 2 * volatility * price;
  return Math.max(0.01, Number((price + delta).toFixed(price < 10 ? 4 : 2)));
}

export function buildInitialAssets() {
  return ASSET_CATALOG.map((item) => {
    const currentPrice = fluctuatePrice(item.basePrice, 0.012);
    const openPrice = item.basePrice;
    const change24h = currentPrice - openPrice;
    const changePercent24h = (change24h / openPrice) * 100;
    const high24h = Math.max(openPrice, currentPrice) * (1 + Math.random() * 0.018);
    const low24h = Math.min(openPrice, currentPrice) * (1 - Math.random() * 0.018);

    return {
      ...item,
      openPrice,
      currentPrice,
      change24h,
      changePercent24h,
      high24h: Number(high24h.toFixed(currentPrice < 10 ? 4 : 2)),
      low24h: Number(low24h.toFixed(currentPrice < 10 ? 4 : 2)),
      marketCap: currentPrice * item.marketCapFactor,
      volume24h: (Math.random() * 4.2 + 0.8) * 1e9,
    };
  });
}

export function stepAssetPrices(assets) {
  return assets.map((asset) => {
    const nextPrice = fluctuatePrice(asset.currentPrice, 0.0045);
    const change24h = nextPrice - asset.openPrice;
    const changePercent24h = (change24h / asset.openPrice) * 100;

    return {
      ...asset,
      currentPrice: nextPrice,
      change24h,
      changePercent24h,
      high24h: Math.max(asset.high24h, nextPrice),
      low24h: Math.min(asset.low24h, nextPrice),
      marketCap: nextPrice * asset.marketCapFactor,
    };
  });
}

export function stepIndices(indices) {
  return indices.map((idx) => {
    const nextValue = fluctuatePrice(idx.value, 0.0025);
    const nextChange = Number((idx.change + (Math.random() - 0.5) * 0.14).toFixed(2));
    return {
      ...idx,
      value: nextValue,
      change: nextChange,
    };
  });
}

export function generateHistoricalSeries(asset, days = 14) {
  const base = asset?.basePrice || 100;
  const points = [];
  const now = Date.now();
  let runningPrice = base * (0.94 + Math.random() * 0.06);

  for (let i = days; i >= 0; i--) {
    const ts = now - i * 24 * 60 * 60 * 1000;
    const open = runningPrice;
    runningPrice = fluctuatePrice(runningPrice, 0.022);
    const close = i === 0 && asset ? asset.currentPrice : runningPrice;
    const high = Math.max(open, close) * (1 + Math.random() * 0.015);
    const low = Math.min(open, close) * (1 - Math.random() * 0.015);
    const volume = (Math.random() * 3.5 + 0.7) * 1e9;

    points.push({
      date: new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: Number(close.toFixed(close < 10 ? 4 : 2)),
      open: Number(open.toFixed(open < 10 ? 4 : 2)),
      high: Number(high.toFixed(high < 10 ? 4 : 2)),
      low: Number(low.toFixed(low < 10 ? 4 : 2)),
      volume,
      normalized: Number(((close / base) * 100).toFixed(2)),
    });
  }

  return points;
}
