import React, { useState, useEffect, useCallback } from 'react';
import { MarketContext } from './useMarket';
import {
  buildInitialAssets,
  stepAssetPrices,
  stepIndices,
  INITIAL_INDICES,
  INITIAL_HOLDINGS,
  INITIAL_ORDERS,
  INITIAL_NEWS,
} from '../utils/marketData';

const STORAGE_KEY = 'finpulse_state_v1';

function readSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function MarketProvider({ children }) {
  const saved = readSavedState();

  const [currency, setCurrency] = useState(saved?.currency || 'USD');
  const [darkMode, setDarkMode] = useState(Boolean(saved?.darkMode));
  const [assets, setAssets] = useState(() => buildInitialAssets());
  const [indices, setIndices] = useState(INITIAL_INDICES);
  const [selectedAssetId, setSelectedAssetId] = useState('aapl');
  const [favorites, setFavorites] = useState(saved?.favorites || ['aapl', 'nvda', 'btc', 'nifty']);
  const [holdings, setHoldings] = useState(saved?.holdings || INITIAL_HOLDINGS);
  const [orders, setOrders] = useState(saved?.orders || INITIAL_ORDERS);
  const [cashBalance, setCashBalance] = useState(
    typeof saved?.cashBalance === 'number' ? saved.cashBalance : 50000
  );
  const [newsItems, setNewsItems] = useState(saved?.newsItems || INITIAL_NEWS);
  const [profile, setProfile] = useState(
    saved?.profile || {
      fullName: 'Vishal Kumar',
      email: 'vishal.kumar@finpulse.local',
      phone: '+91 98000 00000',
      riskAppetite: 'Moderate',
      language: 'English',
    }
  );
  const [notifications, setNotifications] = useState(
    saved?.notifications || {
      priceAlerts: true,
      newsUpdates: false,
      portfolioChanges: true,
      marketTrends: true,
    }
  );
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = useCallback((text, tone = 'info') => {
    setToastMessage({ id: Date.now(), text, tone });
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currency,
          darkMode,
          favorites,
          holdings,
          orders,
          cashBalance,
          newsItems,
          profile,
          notifications,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [currency, darkMode, favorites, holdings, orders, cashBalance, newsItems, profile, notifications]);

  const refreshMarket = useCallback(() => {
    setIsRefreshing(true);
    setAssets((prev) => stepAssetPrices(prev));
    setIndices((prev) => stepIndices(prev));
    setLastUpdate(new Date());
    setTimeout(() => setIsRefreshing(false), 450);
  }, []);

  useEffect(() => {
    const interval = setInterval(refreshMarket, 30000);
    return () => clearInterval(interval);
  }, [refreshMarket]);

  const toggleFavorite = useCallback(
    (assetId) => {
      setFavorites((prev) => {
        const exists = prev.includes(assetId);
        const target = assets.find((a) => a.id === assetId);
        const label = target ? target.symbol : assetId.toUpperCase();
        showToast(exists ? `Removed ${label} from watchlist` : `Added ${label} to watchlist`);
        return exists ? prev.filter((id) => id !== assetId) : [...prev, assetId];
      });
    },
    [assets, showToast]
  );

  const executeTrade = useCallback(
    ({ assetId, side, quantity }) => {
      const qty = Number(quantity);
      const asset = assets.find((a) => a.id === assetId);
      if (!asset || !qty || qty <= 0) {
        return { ok: false, error: 'Enter a valid trade quantity.' };
      }

      const tradeTotal = qty * asset.currentPrice;

      if (side === 'Buy') {
        if (tradeTotal > cashBalance) {
          return { ok: false, error: 'Insufficient buying power for this order.' };
        }
        setCashBalance((prev) => Number((prev - tradeTotal).toFixed(2)));
        setHoldings((prev) => {
          const existing = prev.find((h) => h.assetId === asset.id);
          if (!existing) {
            return [
              ...prev,
              {
                assetId: asset.id,
                symbol: asset.symbol,
                name: asset.name,
                quantity: qty,
                avgPrice: asset.currentPrice,
                type: asset.type,
              },
            ];
          }
          const combinedQty = existing.quantity + qty;
          const weightedAvg =
            (existing.quantity * existing.avgPrice + tradeTotal) / combinedQty;
          return prev.map((h) =>
            h.assetId === asset.id
              ? { ...h, quantity: Number(combinedQty.toFixed(4)), avgPrice: weightedAvg }
              : h
          );
        });
      } else {
        const existing = holdings.find((h) => h.assetId === asset.id);
        if (!existing || existing.quantity < qty) {
          return { ok: false, error: 'Not enough shares/units held to sell.' };
        }
        setCashBalance((prev) => Number((prev + tradeTotal).toFixed(2)));
        setHoldings((prev) =>
          prev
            .map((h) =>
              h.assetId === asset.id
                ? { ...h, quantity: Number((h.quantity - qty).toFixed(4)) }
                : h
            )
            .filter((h) => h.quantity > 0.00001)
        );
      }

      const now = new Date();
      const stamp = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
      const order = {
        id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        symbol: asset.symbol,
        side,
        quantity: qty,
        price: asset.currentPrice,
        total: Number(tradeTotal.toFixed(2)),
        status: 'Executed',
        timestamp: stamp,
      };
      setOrders((prev) => [order, ...prev]);
      showToast(`${side} order executed: ${qty} ${asset.symbol}`, 'success');
      return { ok: true, order };
    },
    [assets, cashBalance, holdings, showToast]
  );

  const addCredits = useCallback(
    (amount) => {
      const value = Number(amount);
      if (!value || value <= 0) return;
      setCashBalance((prev) => Number((prev + value).toFixed(2)));
      showToast(`Added $${value.toLocaleString()} paper trading credits`, 'success');
    },
    [showToast]
  );

  const postNews = useCallback(
    ({ topic, content, category }) => {
      if (!topic.trim() || !content.trim()) return;
      const now = new Date();
      const newPost = {
        id: `news-${Date.now()}`,
        topic: topic.trim(),
        content: content.trim(),
        category: category || 'Equities',
        author: profile.fullName || 'Vishal Kumar',
        publishedAt: `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`,
      };
      setNewsItems((prev) => [newPost, ...prev]);
      showToast('Published market note to News feed', 'success');
    },
    [profile.fullName, showToast]
  );

  return (
    <MarketContext.Provider
      value={{
        currency,
        setCurrency,
        darkMode,
        setDarkMode,
        assets,
        indices,
        selectedAssetId,
        setSelectedAssetId,
        favorites,
        toggleFavorite,
        holdings,
        orders,
        cashBalance,
        addCredits,
        executeTrade,
        newsItems,
        postNews,
        profile,
        setProfile,
        notifications,
        setNotifications,
        lastUpdate,
        isRefreshing,
        refreshMarket,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </MarketContext.Provider>
  );
}
