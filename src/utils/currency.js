export const EXCHANGE_RATES = {
  USD: 1,
  EUR: 0.92,
  INR: 83.12,
};

export const CURRENCY_SYMBOLS = {
  USD: '$',
  EUR: '€',
  INR: '₹',
};

export function convertCurrency(amount, fromCurrency = 'USD', toCurrency = 'USD') {
  const numeric = Number(amount) || 0;
  const fromRate = EXCHANGE_RATES[fromCurrency] || 1;
  const toRate = EXCHANGE_RATES[toCurrency] || 1;
  return (numeric / fromRate) * toRate;
}

export function formatCurrency(amount, currency = 'USD') {
  const symbol = CURRENCY_SYMBOLS[currency] || '$';
  const numeric = Number(amount) || 0;
  const absFormatted = Math.abs(numeric).toLocaleString('en-US', {
    minimumFractionDigits: numeric < 2 && numeric > 0 ? 4 : 2,
    maximumFractionDigits: numeric < 2 && numeric > 0 ? 4 : 2,
  });
  return `${numeric < 0 ? '-' : ''}${symbol}${absFormatted}`;
}

export function formatLargeNumber(num, currency = 'USD') {
  const symbol = CURRENCY_SYMBOLS[currency] || '$';
  const abs = Math.abs(Number(num) || 0);
  const sign = num < 0 ? '-' : '';

  if (abs >= 1e12) return `${sign}${symbol}${(abs / 1e12).toFixed(2)}T`;
  if (abs >= 1e9) return `${sign}${symbol}${(abs / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${sign}${symbol}${(abs / 1e6).toFixed(2)}M`;
  if (abs >= 1e3) return `${sign}${symbol}${(abs / 1e3).toFixed(2)}K`;

  return formatCurrency(num, currency);
}
