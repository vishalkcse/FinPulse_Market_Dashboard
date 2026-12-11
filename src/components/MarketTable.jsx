import React from 'react';
import { convertCurrency, formatCurrency, formatLargeNumber } from '../utils/currency';
import { TrendingUp, TrendingDown, Star } from 'lucide-react';

const TYPE_BADGES = {
  crypto: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  stock: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
  index: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  commodity: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
};

export function MarketTable({
  assets,
  currency,
  onSelectAsset,
  selectedAssetId,
  favorites = [],
  onToggleFavorite,
  onTrade,
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-900/60 border-b border-gray-200 dark:border-gray-700">
              <th className="px-4 py-3.5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Watch
              </th>
              <th className="px-5 py-3.5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Asset
              </th>
              <th className="px-4 py-3.5 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Type
              </th>
              <th className="px-5 py-3.5 text-right text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Price
              </th>
              <th className="px-5 py-3.5 text-right text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                24h Change
              </th>
              <th className="px-5 py-3.5 text-right text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">
                Market Cap
              </th>
              <th className="px-5 py-3.5 text-right text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">
                Volume (24h)
              </th>
              {onTrade && (
                <th className="px-5 py-3.5 text-right text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Action
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700/70">
            {assets.map((asset) => {
              const convertedPrice = convertCurrency(asset.currentPrice, 'USD', currency);
              const convertedMarketCap = convertCurrency(asset.marketCap, 'USD', currency);
              const convertedVolume = convertCurrency(asset.volume24h, 'USD', currency);
              const isPositive = asset.changePercent24h >= 0;
              const isSelected = asset.id === selectedAssetId;
              const isFav = favorites.includes(asset.id);

              return (
                <tr
                  key={asset.id}
                  onClick={() => onSelectAsset && onSelectAsset(asset.id)}
                  className={`hover:bg-blue-50/40 dark:hover:bg-gray-700/40 cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-blue-50/80 dark:bg-blue-900/20 ring-1 ring-inset ring-blue-200 dark:ring-blue-500/40'
                      : ''
                  }`}
                >
                  <td
                    className="px-4 py-3.5 whitespace-nowrap"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onToggleFavorite) onToggleFavorite(asset.id);
                    }}
                  >
                    <button
                      type="button"
                      aria-label={`Toggle favorite for ${asset.symbol}`}
                      className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          isFav
                            ? 'text-orange-500 fill-orange-500'
                            : 'text-gray-300 dark:text-gray-600'
                        }`}
                      />
                    </button>
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-gray-900 dark:text-white">
                        {asset.symbol}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {asset.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span
                      className={`px-2.5 py-1 text-[10px] font-bold uppercase rounded-md tracking-wider ${
                        TYPE_BADGES[asset.type] || TYPE_BADGES.stock
                      }`}
                    >
                      {asset.type}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-right text-sm font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(convertedPrice, currency)}
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-right">
                    <div
                      className={`inline-flex items-center justify-end gap-1 font-bold ${
                        isPositive
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {isPositive ? (
                        <TrendingUp className="w-3.5 h-3.5" />
                      ) : (
                        <TrendingDown className="w-3.5 h-3.5" />
                      )}
                      <span className="text-sm">
                        {isPositive ? '+' : ''}
                        {asset.changePercent24h.toFixed(2)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-right text-sm text-gray-600 dark:text-gray-300 hidden md:table-cell">
                    {formatLargeNumber(convertedMarketCap, currency)}
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-right text-sm text-gray-600 dark:text-gray-300 hidden lg:table-cell">
                    {formatLargeNumber(convertedVolume, currency)}
                  </td>
                  {onTrade && (
                    <td
                      className="px-5 py-3.5 whitespace-nowrap text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onTrade(asset, 'Buy')}
                          className="px-2.5 py-1 text-xs font-bold rounded-md bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                        >
                          Buy
                        </button>
                        <button
                          type="button"
                          onClick={() => onTrade(asset, 'Sell')}
                          className="px-2.5 py-1 text-xs font-bold rounded-md bg-rose-600 text-white hover:bg-rose-700 transition-colors"
                        >
                          Sell
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
