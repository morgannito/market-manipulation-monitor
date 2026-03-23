# Market Manipulation Monitor

AI-powered tracker for crypto exchange market manipulation events. Monitors wash trading, spoofing, regulatory enforcement actions, and DeFi exploits across the crypto ecosystem.

Built with the [Product Development Kit](https://github.com/1712n/product-kit-template) from DN Institute.

## What it tracks

| Category | Description |
|---|---|
| **Wash Trading** | Fake volume, self-trading, bot-driven manipulation on exchanges |
| **Market Manipulation** | Price manipulation, pump & dump schemes, insider trading |
| **Regulatory Enforcement** | SEC/CFTC/DOJ actions, fines, settlements against exchanges |
| **Spoofing** | Order book manipulation, layering, phantom orders |
| **DeFi Exploits** | Flash loan attacks, reentrancy exploits, rug pulls |

## How it works

1. **Data Collection** — Fetches events from the CPW Tracker API across 5 monitored categories every week via GitHub Actions
2. **AI Analysis** — Uses GitHub Models to generate weekly intelligence briefs summarizing key events
3. **Static Site** — Publishes results to GitHub Pages with a clean, searchable interface

## Live Site

**[View the Monitor](https://morgannito.github.io/market-manipulation-monitor/)**

## Setup

1. Fork this repository
2. Add `RAPIDAPI_KEY` to your repository secrets (Settings > Secrets > Actions)
3. Get your API key from [RapidAPI](https://rapidapi.com/hub)
4. GitHub Actions will automatically update data weekly

### Manual update

```bash
export RAPIDAPI_KEY=your-key
node scripts/api-call.js
```

## Data

- `data/events.json` — Raw event data with timestamps and categories
- `data/summary.json` — Aggregated statistics and category breakdown

## License

MIT
