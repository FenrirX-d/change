# Crypto Exchange (Vue 3 + TypeScript)

A single-page crypto exchange demo built with Vue 3 (Composition API), TypeScript, Pinia, Tailwind CSS, and axios. It displays live USD rates for BTC, ETH, USDT, SOL, lets you convert between them via USD, and keeps a local history of conversions.

## Tech Stack
- Vue 3 (Composition API)
- TypeScript (strict)
- Vite
- Pinia + pinia-plugin-persistedstate
- Tailwind CSS
- axios
- vue-imask (numeric input formatting)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the dev server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Features
- Live USD rates from CoinGecko (auto-refresh every 15s)
- Exchange form with two-way conversion and masked numeric inputs
- Confirmation on price change before finalizing
- Conversion history in local storage (max 50, newest first)
- Global error notifier for HTTP errors

## Architecture
```
src/
  api/
    http.ts         # axios instance + error normalization + error events
    rates.ts        # fetchRates(ids: CurrencyId[])
  components/
    ErrorNotifier.vue
    RatesTable.vue
    ExchangeForm.vue
    HistoryList.vue
  domain/
    currency.ts     # Coin/Ticker, ConversionRecord
  stores/
    ratesStore.ts   # live rates + auto-refresh
    exchangeStore.ts# conversion state/logic
    historyStore.ts # persisted conversion history
  utils/
    convert.ts      # convertViaUsd()
    format.ts       # helpers (parseEventNumber, etc.)
    mask.ts         # buildNumberMask() for vue-imask
  App.vue
  main.ts
```

### Data Flow
- Rates: `ratesStore` fetches via `api/rates.ts`, refreshed every 15s.
- Exchange: `exchangeStore` computes amounts via USD pivot, recalculates when amounts or coins change.
- History: `historyStore` persists history to localStorage (via Pinia persist), maintains sort and max size.
- Errors: `api/http.ts` normalizes axios errors and emits events consumed by `ErrorNotifier`.

## Configuration
- Auto-refresh interval: 15s (see `ratesStore.ts`).
- Supported coins: BTC, ETH, USDT, SOL.
- History max size: 50 (see `historyStore.ts`).

## Notes
- No router; everything on one page.
- Styling is minimal, material-inspired using Tailwind.
