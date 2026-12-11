import React, { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useMarket } from '../context/useMarket';
import { generateHistoricalSeries } from '../utils/marketData';
import { convertCurrency, formatCurrency, formatLargeNumber } from '../utils/currency';

export function ComparePage() {
  const { assets, currency } = useMarket();
  const [primaryId, setPrimaryId] = useState('aapl');
  const [secondaryId, setSecondaryId] = useState('msft');
  const [days, setDays] = useState(14);

  const primary = assets.find((a) => a.id === primaryId) || assets[0];
  const secondary = assets.find((a) => a.id === secondaryId) || assets[1];

  const comparisonSeries = useMemo(() => {
    if (!primary || !secondary) return [];
    const s1 = generateHistoricalSeries(primary, days);
    const s2 = generateHistoricalSeries(secondary, days);
    return s1.map((pt, idx) => ({
      date: pt.date,
      [primary.symbol]: pt.normalized,
      [secondary.symbol]: s2[idx]?.normalized ?? 100,
    }));
  }, [primary, secondary, days]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
          Compare Assets
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Normalized relative performance (Base = 100) and key market metrics side-by-side
        </p>
      </div>

      {/* Selector Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 shadow-sm flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex-1">
          <label className="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-1">
            Primary Asset
          </label>
          <select
            value={primaryId}
            onChange={(e) => setPrimaryId(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
          >
            {assets.map((a) => (
              <option key={a.id} value={a.id}>
                {a.symbol} — {a.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1">
          <label className="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-1">
            Compare Against
          </label>
          <select
            value={secondaryId}
            onChange={(e) => setSecondaryId(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
          >
            {assets.map((a) => (
              <option key={a.id} value={a.id}>
                {a.symbol} — {a.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-1">
            Window
          </label>
          <div className="flex bg-gray-100 dark:bg-gray-900 p-1 rounded-lg">
            {[7, 14, 30].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDays(d)}
                className={`px-3 py-1.5 text-xs font-bold rounded-md ${
                  days === d
                    ? 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {d}D
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Comparison Chart */}
      {primary && secondary && (
        <>
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              {primary.symbol} vs {secondary.symbol} — Relative Index ({days}D)
            </h3>
            <div className="h-[340px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={comparisonSeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.4} vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#9ca3af" axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                  <Tooltip />
                  <Legend verticalAlign="top" height={36} />
                  <Line type="monotone" dataKey={primary.symbol} stroke="#3b82f6" strokeWidth={2.5} dot={false} />
                  <Line type="monotone" dataKey={secondary.symbol} stroke="#10b981" strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[primary, secondary].map((asset, idx) => (
              <div
                key={`${asset.id}-${idx}`}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                      {asset.symbol} · {asset.name}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {asset.exchange} ({asset.micCode}) · {asset.sector}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 text-xs font-bold rounded-md ${
                      asset.changePercent24h >= 0
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                        : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                    }`}
                  >
                    {asset.changePercent24h >= 0 ? '+' : ''}
                    {asset.changePercent24h.toFixed(2)}%
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2 text-sm">
                  <div>
                    <p className="text-xs text-gray-400">Live Price</p>
                    <p className="font-bold text-gray-900 dark:text-white">
                      {formatCurrency(convertCurrency(asset.currentPrice, 'USD', currency), currency)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Market Cap</p>
                    <p className="font-bold text-gray-900 dark:text-white">
                      {formatLargeNumber(convertCurrency(asset.marketCap, 'USD', currency), currency)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">24h High</p>
                    <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {formatCurrency(convertCurrency(asset.high24h, 'USD', currency), currency)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">24h Low</p>
                    <p className="font-semibold text-rose-600 dark:text-rose-400">
                      {formatCurrency(convertCurrency(asset.low24h, 'USD', currency), currency)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
