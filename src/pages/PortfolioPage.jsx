import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  DollarSign,
  PieChart,
  Plus,
  Download,
} from 'lucide-react';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useMarket } from '../context/useMarket';
import { TradeModal } from '../components/TradeModal';
import { convertCurrency, formatCurrency, formatLargeNumber } from '../utils/currency';
import { exportToCsv } from '../utils/csvExport';

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444'];

export function PortfolioPage() {
  const { assets, holdings, currency, cashBalance, addCredits, executeTrade } = useMarket();
  const [tradeTarget, setTradeTarget] = useState(null);
  const [tradeSide, setTradeSide] = useState('Buy');

  const enrichedHoldings = holdings.map((h) => {
    const live = assets.find((a) => a.id === h.assetId);
    const currentPrice = live ? live.currentPrice : h.avgPrice;
    const marketValue = h.quantity * currentPrice;
    const costBasis = h.quantity * h.avgPrice;
    const pnl = marketValue - costBasis;
    const pnlPercent = costBasis > 0 ? (pnl / costBasis) * 100 : 0;

    return {
      ...h,
      liveAsset: live,
      currentPrice,
      marketValue,
      costBasis,
      pnl,
      pnlPercent,
    };
  });

  const totalValue = enrichedHoldings.reduce((sum, h) => sum + h.marketValue, 0);
  const totalCost = enrichedHoldings.reduce((sum, h) => sum + h.costBasis, 0);
  const totalGain = totalValue - totalCost;
  const totalGainPercent = totalCost > 0 ? (totalGain / totalCost) * 100 : 0;

  const pieData = enrichedHoldings.map((h) => ({
    name: h.symbol,
    value: h.marketValue,
  }));

  const handleExportPortfolio = () => {
    const rows = enrichedHoldings.map((h) => ({
      Symbol: h.symbol,
      Name: h.name,
      Quantity: h.quantity,
      AvgPrice: convertCurrency(h.avgPrice, 'USD', currency).toFixed(2),
      CurrentPrice: convertCurrency(h.currentPrice, 'USD', currency).toFixed(2),
      MarketValue: convertCurrency(h.marketValue, 'USD', currency).toFixed(2),
      GainLoss: convertCurrency(h.pnl, 'USD', currency).toFixed(2),
      ReturnPercent: h.pnlPercent.toFixed(2),
      Currency: currency,
    }));
    exportToCsv(`finpulse-portfolio-${currency.toLowerCase()}.csv`, rows);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Portfolio</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Monitor holdings, asset allocation, and paper-trading cash balance
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => addCredits(10000)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl border border-blue-200 dark:border-blue-500/40 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add $10K Credits</span>
          </button>
          <button
            type="button"
            onClick={handleExportPortfolio}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Total Holdings Value</p>
            <Wallet className="w-5 h-5 text-blue-500" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatLargeNumber(convertCurrency(totalValue, 'USD', currency), currency)}
          </h3>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Available Cash</p>
            <DollarSign className="w-5 h-5 text-indigo-500" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatLargeNumber(convertCurrency(cashBalance, 'USD', currency), currency)}
          </h3>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Total Gain / Loss</p>
            {totalGain >= 0 ? (
              <TrendingUp className="w-5 h-5 text-emerald-500" />
            ) : (
              <TrendingDown className="w-5 h-5 text-rose-500" />
            )}
          </div>
          <h3
            className={`text-2xl font-bold ${
              totalGain >= 0
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {totalGain >= 0 ? '+' : '-'}
            {formatCurrency(Math.abs(convertCurrency(totalGain, 'USD', currency)), currency)}
          </h3>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Net Return</p>
            <PieChart className="w-5 h-5 text-purple-500" />
          </div>
          <h3
            className={`text-2xl font-bold ${
              totalGainPercent >= 0
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {totalGainPercent >= 0 ? '+' : ''}
            {totalGainPercent.toFixed(2)}%
          </h3>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
            Portfolio Allocation
          </h3>
          <div className="h-[290px]">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={62}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, idx) => (
                    <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) =>
                    formatCurrency(convertCurrency(value, 'USD', currency), currency)
                  }
                  contentStyle={{
                    borderRadius: '10px',
                    border: 'none',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
                  }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
            Asset Distribution
          </h3>
          <div className="space-y-4">
            {enrichedHoldings.map((holding, idx) => {
              const pct = totalValue > 0 ? (holding.marketValue / totalValue) * 100 : 0;
              return (
                <div key={holding.assetId}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-bold text-gray-700 dark:text-gray-200">
                      {holding.symbol} · {holding.name}
                    </span>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      {pct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5">
                    <div
                      className="h-2.5 rounded-full transition-all duration-500"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: COLORS[idx % COLORS.length],
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Holdings Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/40">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Asset Holdings</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/60 text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider">Asset</th>
                <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-right">Qty</th>
                <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-right">Avg Price</th>
                <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-right">Live Price</th>
                <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-right">Value</th>
                <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-right">Gain / Loss</th>
                <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-right">Trade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {enrichedHoldings.map((h) => (
                <tr key={h.assetId} className="hover:bg-gray-50/80 dark:hover:bg-gray-700/40 transition-colors">
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold text-gray-900 dark:text-white">{h.symbol}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{h.name}</div>
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-medium text-gray-700 dark:text-gray-200">
                    {h.quantity}
                  </td>
                  <td className="px-6 py-4 text-right text-sm text-gray-600 dark:text-gray-300">
                    {formatCurrency(convertCurrency(h.avgPrice, 'USD', currency), currency)}
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-medium text-gray-700 dark:text-gray-200">
                    {formatCurrency(convertCurrency(h.currentPrice, 'USD', currency), currency)}
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-bold text-gray-900 dark:text-white">
                    {formatCurrency(convertCurrency(h.marketValue, 'USD', currency), currency)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div
                      className={
                        h.pnl >= 0
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }
                    >
                      <div className="text-sm font-bold">
                        {h.pnl >= 0 ? '+' : '-'}
                        {formatCurrency(Math.abs(convertCurrency(h.pnl, 'USD', currency)), currency)}
                      </div>
                      <div className="text-xs font-medium">
                        {h.pnlPercent >= 0 ? '+' : ''}
                        {h.pnlPercent.toFixed(2)}%
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {h.liveAsset && (
                      <div className="inline-flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setTradeTarget(h.liveAsset);
                            setTradeSide('Buy');
                          }}
                          className="px-2.5 py-1 text-xs font-bold rounded bg-emerald-600 text-white hover:bg-emerald-700"
                        >
                          Buy
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setTradeTarget(h.liveAsset);
                            setTradeSide('Sell');
                          }}
                          className="px-2.5 py-1 text-xs font-bold rounded bg-rose-600 text-white hover:bg-rose-700"
                        >
                          Sell
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
