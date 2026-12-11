import React, { useMemo, useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Activity,
  BarChart3,
  Download,
  Star,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useMarket } from '../context/useMarket';
import { StatsCard } from '../components/StatsCard';
import { ChartWidget } from '../components/ChartWidget';
import { MarketTable } from '../components/MarketTable';
import { TradeModal } from '../components/TradeModal';
import { convertCurrency, formatCurrency, formatLargeNumber } from '../utils/currency';
import { generateHistoricalSeries, UPCOMING_IPOS, REGIONAL_FLOW } from '../utils/marketData';
import { exportToCsv } from '../utils/csvExport';

export function DashboardPage() {
  const {
    currency,
    assets,
    indices,
    selectedAssetId,
    setSelectedAssetId,
    favorites,
    toggleFavorite,
    holdings,
    orders,
    cashBalance,
    executeTrade,
  } = useMarket();

  const [rangeDays, setRangeDays] = useState(7);
  const [chartType, setChartType] = useState('area');
  const [tradeTarget, setTradeTarget] = useState(null);
  const [tradeSide, setTradeSide] = useState('Buy');

  const selectedAsset = useMemo(
    () => assets.find((a) => a.id === selectedAssetId) || assets[0],
    [assets, selectedAssetId]
  );

  const chartData = useMemo(() => {
    if (!selectedAsset) return [];
    const series = generateHistoricalSeries(selectedAsset, rangeDays);
    return series.map((pt) => ({
      ...pt,
      price: Number(convertCurrency(pt.price, 'USD', currency).toFixed(2)),
      high: Number(convertCurrency(pt.high, 'USD', currency).toFixed(2)),
      low: Number(convertCurrency(pt.low, 'USD', currency).toFixed(2)),
      volume: convertCurrency(pt.volume, 'USD', currency),
    }));
  }, [selectedAsset, rangeDays, currency]);

  const totalMarketCap = assets.reduce((sum, a) => sum + a.marketCap, 0);
  const total24hVolume = assets.reduce((sum, a) => sum + a.volume24h, 0);
  const avgChange =
    assets.length > 0
      ? assets.reduce((sum, a) => sum + a.changePercent24h, 0) / assets.length
      : 0;

  const watchlistAssets = useMemo(() => {
    const starred = assets.filter((a) => favorites.includes(a.id));
    return starred.length > 0 ? starred : assets.slice(0, 6);
  }, [assets, favorites]);

  const handleDownloadSnapshot = () => {
    const rows = assets.map((a) => ({
      Symbol: a.symbol,
      Name: a.name,
      Type: a.type,
      Exchange: a.exchange,
      Price: convertCurrency(a.currentPrice, 'USD', currency).toFixed(2),
      Currency: currency,
      Change24hPercent: a.changePercent24h.toFixed(2),
      High24h: convertCurrency(a.high24h, 'USD', currency).toFixed(2),
      Low24h: convertCurrency(a.low24h, 'USD', currency).toFixed(2),
    }));
    exportToCsv(`finpulse-market-snapshot-${currency.toLowerCase()}.csv`, rows);
  };

  const openTrade = (asset, side) => {
    setTradeTarget(asset);
    setTradeSide(side);
  };

  return (
    <div className="space-y-6">
      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard
          title="Total Market Cap"
          value={formatLargeNumber(convertCurrency(totalMarketCap, 'USD', currency), currency)}
          change={`${avgChange >= 0 ? '+' : ''}${avgChange.toFixed(2)}% (24h)`}
          changeType={avgChange >= 0 ? 'positive' : 'negative'}
          icon={DollarSign}
          iconColor="bg-blue-600"
        />
        <StatsCard
          title="24h Trading Volume"
          value={formatLargeNumber(convertCurrency(total24hVolume, 'USD', currency), currency)}
          change="16 tracked instruments"
          changeType="neutral"
          icon={Activity}
          iconColor="bg-indigo-600"
        />
        <StatsCard
          title="Buying Power"
          value={formatCurrency(convertCurrency(cashBalance, 'USD', currency), currency)}
          change={`${holdings.length} active holdings`}
          changeType="positive"
          icon={BarChart3}
          iconColor="bg-emerald-600"
        />
        {selectedAsset && (
          <StatsCard
            title={`${selectedAsset.symbol} Spot Price`}
            value={formatCurrency(
              convertCurrency(selectedAsset.currentPrice, 'USD', currency),
              currency
            )}
            change={`${selectedAsset.changePercent24h >= 0 ? '+' : ''}${selectedAsset.changePercent24h.toFixed(2)}%`}
            changeType={selectedAsset.changePercent24h >= 0 ? 'positive' : 'negative'}
            icon={TrendingUp}
            iconColor="bg-orange-500"
          />
        )}
      </div>

      {/* Global Indices Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {indices.map((idx) => {
          const isPos = idx.change >= 0;
          return (
            <div
              key={idx.id}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 shadow-sm flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 flex items-center gap-1.5">
                  <span className="text-base">{idx.flag}</span>
                  <span>{idx.name}</span>
                </span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-md font-bold ${
                    isPos
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                      : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                  }`}
                >
                  {isPos ? '+' : ''}
                  {idx.change.toFixed(2)}%
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-xl font-bold text-gray-900 dark:text-white">
                  {idx.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className="text-[11px] font-medium text-gray-400">
                  {idx.exchange} · {idx.micCode}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Asset Detail + Charts + Watchlist */}
      {selectedAsset && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-9 space-y-6">
            {/* OHLC & Quick Trade Header */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {selectedAsset.name} ({selectedAsset.symbol})
                  </h3>
                  <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                    {selectedAsset.exchange} · {selectedAsset.micCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(selectedAsset.id)}
                    className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                    aria-label="Toggle watchlist"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        favorites.includes(selectedAsset.id)
                          ? 'text-orange-500 fill-orange-500'
                          : 'text-gray-400'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-5 mt-2 text-xs text-gray-500 dark:text-gray-400">
                  <span>
                    Open:{' '}
                    <strong className="text-gray-800 dark:text-gray-200">
                      {formatCurrency(convertCurrency(selectedAsset.openPrice, 'USD', currency), currency)}
                    </strong>
                  </span>
                  <span>
                    24h High:{' '}
                    <strong className="text-emerald-600 dark:text-emerald-400">
                      {formatCurrency(convertCurrency(selectedAsset.high24h, 'USD', currency), currency)}
                    </strong>
                  </span>
                  <span>
                    24h Low:{' '}
                    <strong className="text-rose-600 dark:text-rose-400">
                      {formatCurrency(convertCurrency(selectedAsset.low24h, 'USD', currency), currency)}
                    </strong>
                  </span>
                  <span>
                    Sector:{' '}
                    <strong className="text-gray-800 dark:text-gray-200">
                      {selectedAsset.sector}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex bg-gray-100 dark:bg-gray-900 p-1 rounded-lg">
                  {[7, 14, 30].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setRangeDays(d)}
                      className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors ${
                        rangeDays === d
                          ? 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-xs'
                          : 'text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {d}D
                    </button>
                  ))}
                </div>
                <div className="flex bg-gray-100 dark:bg-gray-900 p-1 rounded-lg">
                  {['area', 'line'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setChartType(mode)}
                      className={`px-2.5 py-1 text-xs font-bold rounded-md capitalize transition-colors ${
                        chartType === mode
                          ? 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-xs'
                          : 'text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => openTrade(selectedAsset, 'Buy')}
                  className="px-4 py-1.5 text-xs font-bold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                >
                  Buy
                </button>
                <button
                  type="button"
                  onClick={() => openTrade(selectedAsset, 'Sell')}
                  className="px-4 py-1.5 text-xs font-bold rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition-colors"
                >
                  Sell
                </button>
              </div>
            </div>

            {/* Price & Volume Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ChartWidget
                data={chartData}
                title={`${selectedAsset.name} - Price Trend (${rangeDays}D)`}
                type={chartType}
                currency={currency}
                color={selectedAsset.changePercent24h >= 0 ? '#10b981' : '#ef4444'}
              />
              <ChartWidget
                data={chartData}
                title={`${selectedAsset.name} - Volume (${rangeDays}D)`}
                type="bar"
                currency={currency}
                color="#6366f1"
              />
            </div>
          </div>

          {/* Right Watchlist Sidebar */}
          <aside className="xl:col-span-3 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-gray-900 dark:text-white">
                Watchlist
              </h3>
              <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                {watchlistAssets.length} pinned
              </span>
            </div>

            <div className="space-y-2.5 flex-1 overflow-y-auto max-h-[420px] pr-1">
              {watchlistAssets.map((item) => {
                const isPos = item.changePercent24h >= 0;
                const active = item.id === selectedAsset.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedAssetId(item.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      active
                        ? 'bg-blue-50/70 dark:bg-blue-900/20 border-blue-200 dark:border-blue-500/40'
                        : 'bg-gray-50/70 dark:bg-gray-900/50 border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700/60'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">
                        {item.symbol}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {formatCurrency(convertCurrency(item.currentPrice, 'USD', currency), currency)}
                      </p>
                    </div>
                    <div
                      className={`flex items-center gap-1 text-xs font-bold ${
                        isPos
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {isPos ? (
                        <TrendingUp className="w-3.5 h-3.5" />
                      ) : (
                        <TrendingDown className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isPos ? '+' : ''}
                        {item.changePercent24h.toFixed(2)}%
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}

      {/* Regional Cash Flow, Upcoming IPOs, Recent Executions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">
            Regional Cash Flow
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
            Institutional inflow vs outflow ($B)
          </p>
          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REGIONAL_FLOW}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.4} vertical={false} />
                <XAxis dataKey="region" tick={{ fontSize: 11 }} stroke="#9ca3af" axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="cashInflow" name="Inflow" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="cashOutflow" name="Outflow" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Upcoming IPOs
            </h3>
            <span className="text-xs font-medium text-gray-400">Primary Market</span>
          </div>
          <div className="space-y-3">
            {UPCOMING_IPOS.map((ipo) => (
              <div
                key={ipo.id}
                className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700"
              >
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {ipo.symbol}{' '}
                    <span className="font-normal text-gray-500 dark:text-gray-400">
                      · {ipo.company}
                    </span>
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {ipo.sector} · Target {ipo.priceRange}
                  </p>
                </div>
                <div className="text-right">
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded ${
                      ipo.status === 'Open'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                        : 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                    }`}
                  >
                    {ipo.status}
                  </span>
                  <p className="text-[11px] text-gray-400 mt-1">{ipo.expectedDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Recent Activity
            </h3>
            <span className="text-xs font-medium text-gray-400">Paper Ledger</span>
          </div>
          <div className="space-y-3">
            {orders.slice(0, 4).map((ord) => (
              <div
                key={ord.id}
                className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700"
              >
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {ord.side} {ord.quantity} {ord.symbol}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {ord.id} · {ord.timestamp}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg ${
                    ord.side === 'Buy'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                      : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                  }`}
                >
                  {formatCurrency(convertCurrency(ord.total, 'USD', currency), currency)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Market Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            All Markets
          </h3>
          <button
            type="button"
            onClick={handleDownloadSnapshot}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl bg-blue-600 text-white hover:bg-blue-700 shadow-xs transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download Report</span>
          </button>
        </div>

        <MarketTable
          assets={assets}
          currency={currency}
          onSelectAsset={setSelectedAssetId}
          selectedAssetId={selectedAsset?.id}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onTrade={openTrade}
        />
      </div>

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
