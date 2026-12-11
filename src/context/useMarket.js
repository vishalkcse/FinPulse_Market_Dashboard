import { createContext, useContext } from 'react';

export const MarketContext = createContext(null);

export function useMarket() {
  const ctx = useContext(MarketContext);
  if (!ctx) {
    throw new Error('useMarket must be used inside MarketProvider');
  }
  return ctx;
}
