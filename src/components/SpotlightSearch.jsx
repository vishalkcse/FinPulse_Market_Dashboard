import React, { useState, useMemo } from 'react';
import { Search, X, TrendingUp, TrendingDown } from 'lucide-react';
import { AiOutlineFundView } from 'react-icons/ai';
import { convertCurrency, formatCurrency } from '../utils/currency';

export function SpotlightSearch({ isOpen, onClose, assets, currency, onSelectAsset }) {
  const [query, setQuery] = useState('');

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  const matches = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return assets.slice(0, 7);
    return assets
      .filter(
        (item) =>
          item.symbol.toLowerCase().includes(trimmed) ||
          item.name.toLowerCase().includes(trimmed) ||
          item.sector.toLowerCase().includes(trimmed)
      )
      .slice(0, 8);
  }, [assets, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-20 px-4"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-xl bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-200 dark:border-gray-700">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search symbol, company, crypto, or sector..."
            className="flex-1 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none text-sm"
          />
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700">
          {matches.length === 0 ? (
            <div className="p-8 text-center text-sm text-gray-500 dark:text-gray-400">
              No matching symbols found.
            </div>
          ) : (
            matches.map((asset) => {
              const isPos = asset.changePercent24h >= 0;
              const price = convertCurrency(asset.currentPrice, 'USD', currency);
              return (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() => {
                    onSelectAsset(asset.id);
                    handleClose();
                  }}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-blue-50/60 dark:hover:bg-gray-700/60 text-left transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                      <AiOutlineFundView className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-gray-900 dark:text-white">
                          {asset.symbol}
                        </span>
                        <span className="text-[11px] text-gray-400 uppercase">
                          {asset.exchange}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {asset.name} · {asset.sector}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(price, currency)}
                    </p>
                    <p
                      className={`text-xs font-semibold inline-flex items-center gap-1 ${
                        isPos
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {isPos ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      {isPos ? '+' : ''}
                      {asset.changePercent24h.toFixed(2)}%
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
