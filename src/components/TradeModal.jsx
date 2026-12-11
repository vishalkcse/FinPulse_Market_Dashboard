import React, { useState } from 'react';
import { X } from 'lucide-react';
import { convertCurrency, formatCurrency } from '../utils/currency';

export function TradeModal({
  isOpen,
  onClose,
  asset,
  initialSide = 'Buy',
  currency,
  cashBalance,
  holdings,
  onExecute,
}) {
  if (!isOpen || !asset) return null;

  return (
    <TradeModalContent
      key={`${asset.id}-${initialSide}`}
      onClose={onClose}
      asset={asset}
      initialSide={initialSide}
      currency={currency}
      cashBalance={cashBalance}
      holdings={holdings}
      onExecute={onExecute}
    />
  );
}

function TradeModalContent({
  onClose,
  asset,
  initialSide,
  currency,
  cashBalance,
  holdings,
  onExecute,
}) {
  const [side, setSide] = useState(initialSide);
  const [quantity, setQuantity] = useState('1');
  const [error, setError] = useState('');

  const qtyNum = Number(quantity) || 0;
  const orderTotalUsd = qtyNum * asset.currentPrice;
  const heldPosition = holdings.find((h) => h.assetId === asset.id);
  const heldQty = heldPosition ? heldPosition.quantity : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = onExecute({ assetId: asset.id, side, quantity: qtyNum });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`px-6 py-4 flex items-center justify-between text-white ${
            side === 'Buy' ? 'bg-emerald-600' : 'bg-rose-600'
          }`}
        >
          <div>
            <h3 className="text-lg font-bold">
              {side} {asset.symbol}
            </h3>
            <p className="text-xs opacity-90">
              {asset.name} ·{' '}
              {formatCurrency(convertCurrency(asset.currentPrice, 'USD', currency), currency)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/15 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-2 bg-gray-100 dark:bg-gray-900 p-1 rounded-xl">
            {['Buy', 'Sell'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setSide(option);
                  setError('');
                }}
                className={`py-2 rounded-lg text-sm font-bold transition-all ${
                  side === option
                    ? option === 'Buy'
                      ? 'bg-white dark:bg-gray-800 text-emerald-600 shadow-sm'
                      : 'bg-white dark:bg-gray-800 text-rose-600 shadow-sm'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              Quantity
            </label>
            <input
              type="number"
              step="any"
              min="0.0001"
              value={quantity}
              onChange={(e) => {
                setQuantity(e.target.value);
                setError('');
              }}
              className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="bg-gray-50 dark:bg-gray-900/60 rounded-xl p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500 dark:text-gray-400">Estimated Total</span>
              <span className="font-bold text-gray-900 dark:text-white">
                {formatCurrency(convertCurrency(orderTotalUsd, 'USD', currency), currency)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 dark:text-gray-400">Available Buying Power</span>
              <span className="font-semibold text-gray-800 dark:text-gray-200">
                {formatCurrency(convertCurrency(cashBalance, 'USD', currency), currency)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 dark:text-gray-400">Current Position</span>
              <span className="font-semibold text-gray-800 dark:text-gray-200">
                {heldQty} {asset.symbol}
              </span>
            </div>
          </div>

          {error && (
            <p className="text-sm font-medium text-rose-600 dark:text-rose-400">{error}</p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-6 py-2.5 text-sm font-bold text-white rounded-xl shadow-sm transition-colors ${
                side === 'Buy'
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-rose-600 hover:bg-rose-700'
              }`}
            >
              Confirm {side}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
