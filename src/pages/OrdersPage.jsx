import React, { useState, useMemo } from 'react';
import { Search, Download } from 'lucide-react';
import { useMarket } from '../context/useMarket';
import { convertCurrency, formatCurrency } from '../utils/currency';
import { exportToCsv } from '../utils/csvExport';

export function OrdersPage() {
  const { orders, currency } = useMarket();
  const [symbolFilter, setSymbolFilter] = useState('');
  const [sideFilter, setSideFilter] = useState('All');
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-12-31');

  const filteredOrders = useMemo(() => {
    return orders.filter((ord) => {
      const matchesSymbol = ord.symbol.toLowerCase().includes(symbolFilter.trim().toLowerCase());
      const matchesSide = sideFilter === 'All' || ord.side === sideFilter;
      const orderDay = ord.timestamp.slice(0, 10);
      const matchesStart = !startDate || orderDay >= startDate;
      const matchesEnd = !endDate || orderDay <= endDate;
      return matchesSymbol && matchesSide && matchesStart && matchesEnd;
    });
  }, [orders, symbolFilter, sideFilter, startDate, endDate]);

  const handleDownloadCsv = () => {
    const rows = filteredOrders.map((o) => ({
      OrderID: o.id,
      Symbol: o.symbol,
      Side: o.side,
      Quantity: o.quantity,
      Price: convertCurrency(o.price, 'USD', currency).toFixed(2),
      Total: convertCurrency(o.total, 'USD', currency).toFixed(2),
      Currency: currency,
      Status: o.status,
      Timestamp: o.timestamp,
    }));
    exportToCsv('finpulse-orders.csv', rows);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            Orders & Executions
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Filter simulated order history by symbol, side, or date range
          </p>
        </div>
        <button
          type="button"
          onClick={handleDownloadCsv}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Orders CSV</span>
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter by symbol..."
              value={symbolFilter}
              onChange={(e) => setSymbolFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={sideFilter}
            onChange={(e) => setSideFilter(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Sides</option>
            <option value="Buy">Buy Only</option>
            <option value="Sell">Sell Only</option>
          </select>

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/60 border-b border-gray-200 dark:border-gray-700 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                <th className="px-6 py-3.5">Order ID</th>
                <th className="px-6 py-3.5">Symbol</th>
                <th className="px-6 py-3.5">Trade Time</th>
                <th className="px-6 py-3.5">Side</th>
                <th className="px-6 py-3.5 text-right">Qty</th>
                <th className="px-6 py-3.5 text-right">Price</th>
                <th className="px-6 py-3.5 text-right">Total</th>
                <th className="px-6 py-3.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                    No matching orders for the selected filters.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/40">
                    <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-blue-600 dark:text-blue-400">
                      {order.symbol}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                      {order.timestamp}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-0.5 text-xs font-bold rounded ${
                          order.side === 'Buy'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                            : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                        }`}
                      >
                        {order.side}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-medium text-gray-700 dark:text-gray-200">
                      {order.quantity}
                    </td>
                    <td className="px-6 py-4 text-right text-sm text-gray-600 dark:text-gray-300">
                      {formatCurrency(convertCurrency(order.price, 'USD', currency), currency)}
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-bold text-gray-900 dark:text-white">
                      {formatCurrency(convertCurrency(order.total, 'USD', currency), currency)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
