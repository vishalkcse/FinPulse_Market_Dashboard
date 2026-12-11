# 📈 FinPulse Market Dashboard

Designed by **Vishal Kumar**

A responsive multi-asset market analytics and paper-trading dashboard built with **React**, **Vite**, **Tailwind CSS**, and **Recharts**. FinPulse tracks equities, cryptocurrencies, global benchmark indices, and commodities with live-simulated price updates, multi-currency conversion, portfolio tracking, and order execution.

---

## ✨ Key Features

* **Market Overview & Global Indices:** Live KPI summary cards, global benchmark strip (`S&P 500`, `Nasdaq 100`, `Dow 30`, `Nikkei 225`), OHLC inspection, and regional institutional cash-flow breakdown.
* **Interactive Visualizations:** Area, Line, and Bar charts powered by `Recharts` with `7D` / `14D` / `30D` timeframes and hover tooltips.
* **Multi-Currency Engine:** Instant global conversion and formatting across **USD ($)**, **EUR (€)**, and **INR (₹)**.
* **Spotlight Quick Search & Watchlist:** Autocomplete search overlay across symbols, companies, and sectors, plus persistent starred watchlist pinning.
* **Paper Trading & Order Ledger:** Simulated Buy/Sell order modal with buying-power validation, position updates, credit top-ups, date/side order filters, and CSV report exports.
* **Asset Comparison & Market Notes:** Normalized relative performance comparison (`Base = 100`) and a categorized Market News & Notes feed.
* **Light & Dark Themes:** FinTech light theme by default with a persistent Dark Mode toggle in both the header and Settings.

---

## 🚀 Tech Stack

| Category | Technology |
| --- | --- |
| **Frontend** | React 19 (JSX) |
| **Build Tool** | Vite (`rolldown-vite`) |
| **Styling** | Tailwind CSS v4 |
| **Charts** | Recharts |
| **Icons** | Lucide React & React Icons (`react-icons/ai`) |
| **Routing** | React Router DOM |
| **State & Persistence** | React Context + `localStorage` |

---

## 📂 Project Structure

```text
finpulse-market-dashboard/
├── index.html                        # HTML entry point & metadata
├── package.json                      # Dependencies & npm scripts
├── vite.config.js                    # Vite + Tailwind v4 plugin config
├── eslint.config.js                  # ESLint flat configuration
├── .gitignore                        # Ignored build & dependency directories
├── README.md                         # Project documentation
└── src/
    ├── main.jsx                      # React DOM bootstrap
    ├── App.jsx                       # Router shell, header, search, and theme wrapper
    ├── index.css                     # Tailwind CSS v4 & dark variant setup
    ├── context/
    │   ├── MarketContext.jsx         # Market feed, portfolio, orders, and preferences state
    │   └── useMarket.js              # Context hook helper
    ├── components/
    │   ├── Sidebar.jsx               # Navigation menu & currency switcher
    │   ├── StatsCard.jsx             # KPI summary cards
    │   ├── ChartWidget.jsx           # Recharts Area, Line, and Bar visualizations
    │   ├── MarketTable.jsx           # Interactive rankings table with watchlist & trade actions
    │   ├── SpotlightSearch.jsx       # Quick symbol/sector search modal
    │   └── TradeModal.jsx            # Paper-trading Buy/Sell order dialog
    ├── pages/
    │   ├── DashboardPage.jsx         # Market overview, indices, charts, IPOs & watchlist
    │   ├── MarketsPage.jsx           # Top movers, filters, sorting, and full market list
    │   ├── PortfolioPage.jsx         # Holdings valuation, pie allocation & credit top-up
    │   ├── OrdersPage.jsx            # Order history, date/side filters & CSV export
    │   ├── ComparePage.jsx           # Side-by-side normalized asset comparison
    │   ├── NewsPage.jsx              # Market briefings & personal research notes
    │   └── SettingsPage.jsx          # Profile, currency, dark mode & alert preferences
    └── utils/
        ├── currency.js               # Exchange conversion & number formatting
        ├── marketData.js             # Multi-asset catalog, IPOs, indices & simulation steppers
        └── csvExport.js              # Client-side CSV download utility
```

---

## 🛠️ Getting Started

### 1. Prerequisites

* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* `npm`

### 2. Installation

```bash
git clone https://github.com/vishalkcse/FinPulse_Market_Dashboard.git
cd FinPulse_Market_Dashboard
npm install
```

### 3. Available Scripts

```bash
# Start local development server
npm run dev

# Run ESLint checks
npm run lint

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## 📊 Simulation & Persistence Notes

* **Live Market Loop:** Prices and global indices update every 30 seconds (with an on-demand **Refresh** button in the header) using volatility-based steps in `src/utils/marketData.js`.
* **Local Persistence:** Watchlist pins, portfolio holdings, cash balance, executed orders, posted market notes, theme selection, and currency choice are saved automatically in `localStorage`.
