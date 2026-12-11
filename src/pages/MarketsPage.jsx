import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, TrendingUp, TrendingDown } from 'lucide-react';
import { useMarket } from '../context/useMarket';
import { MarketTable } from '../components/MarketTable';
import { TradeModal } from '../components/TradeModal';
import { convertCurrency, formatCurrency } from '../utils/currency';

export function MarketsPage() {
  const {
    assets,
    currency,
    selectedAssetId,
    setSelectedAssetId,
    favorites,
    toggleFavorite,
    holdings,
    cashBalance,
    executeTrade,
  } = useMarket();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [tradeTarget, setTradeTarget] = useState(null);
  const [tradeSide, setTradeSide] = useState('Buy');

  const filteredAssets = useMemo(() => {
    return assets
      .filter((asset) => {
        const q = searchTerm.toLowerCase();
        const matchesSearch =
          asset.name.toLowerCase().includes(q) ||
          asset.symbol.toLowerCase().includes(q) ||
          asset.sector.toLowerCase().includes(q);
        const matchesType =
          filterType === 'all' ||
          (filterType === 'favorites' ? favorites.includes(asset.id) : asset.type === filterType);
        return matchesSearch && matchesType;
      })
      .sort((a, b) => {
        if (sortBy === 'price') return b.currentPrice - a.currentPrice;
        if (sortBy === 'change') return b.changePercent24h - a.changePercent24h;
        if (sortBy === 'volume') return b.volume24h - a.volume24h;
        return a.name.localeCompare(b.name);
      });
  }, [assets, searchTerm, filterType, sortBy, favorites]);

  const gainers = useMemo(
    () => [...assets].sort((a, b) => b.changePercent24h - a.changePercent24h).slice(0, 3),
    [assets]
  );

  const losers = useMemo(
    () => [...assets].sort((a, b) => a.changePercent24h - b.changePercent24h).slice(0, 3),
    [assets]
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Markets</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Filter, sort, star, and trade across equities, crypto, indices, and commodities
        </p>
      </div>

      {/* Top Movers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Top Gainers</h3>
          </div>
          <div className="space-y-3">
            {gainers.map((asset) => (
              <div
                key={asset.id}
                onClick={() => setSelectedAssetId(asset.id)}
                className="flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/40 p-2 rounded-lg transition-colors"
              >
                <div>
                  <p className="text-sm font-bold uppercase text-gray-900 dark:text-white">
                    {asset.symbol}
                  </p>
                  <p className="text-xs text-gray-400">{asset.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    {formatCurrency(convertCurrency(asset.currentPrice, 'USD', currency), currency)}
                  </p>
                  <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    +{asset.changePercent24h.toFixed(2)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="w-5 h-5 text-rose-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Top Losers</h3>
          </div>
          <div className="space-y-3">
            {losers.map((asset) => (
              <div
                key={asset.id}
                onClick={() => setSelectedAssetId(asset.id)}
                className="flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/40 p-2 rounded-lg transition-colors"
              >
                <div>
                  <p className="text-sm font-bold uppercase text-gray-900 dark:text-white">
                    {asset.symbol}
                  </p>
                  <p className="text-xs text-gray-400">{asset.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    {formatCurrency(convertCurrency(asset.currentPrice, 'USD', currency), currency)}
                  </p>
                  <p className="text-xs font-bold text-rose-600 dark:text-rose-400">
                    {asset.changePercent24h.toFixed(2)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search symbol, name, or sector..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap bg-gray-100 dark:bg-gray-900 p-1 rounded-lg">
              {['all', 'favorites', 'stock', 'crypto', 'index', 'commodity'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFilterType(type)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-all ${
                    filterType === type
                      ? 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-xs'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 border-l pl-3 border-gray-200 dark:border-gray-700">
              <SlidersHorizontal className="w-4 h-4 text-gray-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-sm font-medium text-gray-700 dark:text-gray-200 focus:outline-none"
              >
                <option value="name" className="dark:bg-gray-800">Sort by Name</option>
                <option value="price" className="dark:bg-gray-800">Sort by Price</option>
                <option value="change" className="dark:bg-gray-800">Sort by 24h Change</option>
                <option value="volume" className="dark:bg-gray-800">Sort by Volume</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <MarketTable
        assets={filteredAssets}
        currency={currency}
        onSelectAsset={setSelectedAssetId}
        selectedAssetId={selectedAssetId}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        onTrade={(asset, side) => {
          setTradeTarget(asset);
          setTradeSide(side);
        }}
      />

      <TradeModal
        isOpen={Boolean(tradeTarget)}
        onClose={() => setTradeTarget(null)}
        asset={tradeTarget}
        initialSide={tradeSide}
        currency={currency}
        cashBalance={cashBalance}
        holdings={holdings}
        onExecute={executeTrade}
      />
    </div>
  );
}
