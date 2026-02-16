### LongSword - Project Standards

This document outlines the technical standards and architectural decisions for the **LongSword** project.

---

## 🛠️ Tech Stack

* **Framework:** React 19 + Vite (TypeScript + SWC)
* **Styling:** Tailwind CSS v4 (CSS-first approach)
* **UI Components:** Shadcn UI (Zinc base)
* **Routing:** React Router v7 (Data Router API)
* **Quality Control:** Husky v9 + ESLint (Pre-commit hooks)
* **State & Data Sync:** TanStack Query (v5) + Axios.
    - We utilize a Zero-Stale Strategy (`staleTime: 0`) for market data to ensure 1:1 data freshness with the exchange.
    - This setup provides automatic request deduplication, retry logic on network failure, and standardized loading/error states that raw Axios calls lack.

---

## 🎨 Color Palette (LongSword Dark Mode)

* **Background:** `#0B0E11` (Deep LongSword)
* **Card/Surface:** `#181A20` (Panel Gray)
* **Primary:** `#FCD535` (Yellow)
* **Success:** `#0ECB81` (Trading Green)
* **Destructive:** `#F6465D` (Trading Red)
* **Border:** `#2B3139` (Subtle Divider)

---

## 📁 Directory Structure
### 1. The "Triad" Architecture
For every major widget (Order Book, Chart, Terminal), we will split it into three distinct files:
- **The Presenter (Component.tsx):** Pure UI. It receives data via props and handles Tailwind styling. No API calls or WebSocket logic inside.
- **The Brain (useComponentData.ts)**: A custom hook that handles TanStack Query, Axios, and WebSocket subscriptions.
- **The Blueprint (Component.types.ts)**: TypeScript interfaces that define the data shape.

To keep the project scalable and avoid the "mess", we should apply the Triad Architecture in both places, but with a very specific rule for where they live.

The rule is: If it's shared, it goes in src/components/. If it's unique to a feature, it stays in src/pages/Feature/components/.

```text
src/
├── assets/                 # Global static files (Logo, Icons, TradingView assets)
├── components/             # Shared UI Library
│   ├── ui/                 # Shadcn generated components (Button, Input, etc.)
│   └── common/             # Global custom components (Navbar, UserAvatar)
    │   └── ErrorFallback.tsx   # UI for errors for container
    ├── UserAvatar/
    │   ├── OrderBook.tsx       # UI Presenter
    │   ├── useUserAvatar.ts    # Brain - e.g., fetching the image from Gravatar
    │   └── UserAvatar.types.ts # Blueprint: Type definitions
    ├── TradingChart/          # Same Triad Pattern
    └── TradeTerminal/         # Same Triad Pattern
├── hooks/                  # Global utility hooks (useAuth, useLocalStorage)
├── layouts/                # Layout wrappers (MainLayout, AuthLayout)
├── lib/                    # Pure functions (formatters, helpers)
├── constants/              # Enums, config maps, trading constants
├── services/               # API and WebSocket client logic (market.service.ts)
    └── market.service.ts   # Market-specific logic 
    └── auth.service.ts 
    └── user.service.ts
├── types/                  # Centralized domain models (market.types.ts, order.types.ts)
├── routes/                 # Routing logic (index.tsx, private.routes.tsx)
└── pages/                  # Nested Feature Modules
    ├── Futures/            # The core Futures Dashboard
    │   ├── FuturesPage.tsx         # Main Entry View
    │   ├── useFuturesData.ts       # Page-specific state logic/WebSockets
    │   ├── FuturesPage.types.ts    # Scoped types (props, local states)
    │   └── components/             # Components ONLY used on this page
    │       ├── OrderBook.tsx
    │       ├── MarketChart.tsx
    │       └── TradeTerminal.tsx
    ├── Wallet/                     # User Balance & Assets
    │   ├── WalletPage.tsx
    │   └── components/
    │       └── AssetTable.tsx
    └── Auth/                       # Login & Registration
        ├── LoginPage.tsx
        └── RegisterPage.tsx
├── store/                          # Zustand stores
        ├── useUserPreferences.ts   # Theme (Dark/Light), Sidebar open/closed status, and Language selection.
        └── useUIPreferences.ts     # Form inputs that should stay filled if the user switches tabs, or the last selected trading pair.
├── providers/                      # Error Boundary & Context Providers
│   └── ErrorBoundary.tsx           # Custom fallback UI for trading crashes

<!-- root level -->
├── .env                # Root level, not in src/
├── .env.example
├── package.json
└── tsconfig.json

```
## 🧠 Architectural Strategies

### 1. State Management
We follow a tiered state strategy to ensure high performance during rapid market updates:
* **Global UI State:** `Zustand` with persistence for user preferences (Theme, Sidebar etc).
* **Server State (TanStack Query):**  Manages all API data, caching, and synchronization.
* **Local State:** Standard `useState`/`useReducer` for low-scope UI toggles.

### 2. Resilience & Error Handling
To maintain a "never-down" feel for the trading terminal:
* **Isolation:** Critical widgets (Chart, OrderBook) are wrapped in individual `ErrorBoundary` components.
* **Recovery:** A `ErrorFallback` UI allows users to manually retry/resubscribe to data streams without refreshing the full page.
* **Graceful Degradation:** If a WebSocket fails, the app attempts to fallback to REST polling where applicable.

### 3. Environment Control
We use strict prefixing (`VITE_`) for all environment variables.
* `.env.example`: Template for required keys.
* `.env.local`: Local development secrets (not committed).
* GitHub Secrets: Used for CI/CD injection during build time.


### 📌 Core Principles of this Structure
- **Page-Specific Isolation**: If the OrderBook is only ever used in the Trading view, it lives in `pages/Trading/components/`. This keeps the global `components/` folder clean.

- **Page-Specific Logic**: Page-specific hooks (like useTradingData.ts) handle the "heavy lifting" (WebSocket subscriptions, price formatting) so the UI component stays clean.

- **Scalability**: When you add a new feature (e.g., "Leaderboard"), you simply create a new folder under pages/ and follow the same pattern.

- **Type Management**: Use import type for shared types from `@/types` and local types from `@/pages/Trading/TradingPage.types`.
---


## ⚙️ Key Configurations

* **Path Aliases:** Use `@/*` for `src/*` to keep imports clean.
* **Types:** Always use `import type` for TypeScript interfaces (due to `verbatimModuleSyntax`).
* **Routing:** * Public routes (Login/Register) vs. Private routes (Wallet/Settings).
* Use `loader` for authentication checks and data pre-fetching.


* **Husky:** Pre-commit hook runs `npm run lint` on staged files.

---

## 🚀 Dev Rules

1. **Co-location:** Store page-specific components inside their respective page folder.
2. **No Magic Strings:** Use environment variables (`.env`) for API URLs and Keys.
3. **Strict Linting:** No unused variables or incorrect Fast Refresh exports.

