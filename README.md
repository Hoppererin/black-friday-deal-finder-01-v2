[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/Hoppererin/black-friday-deal-finder-01-v2/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/Hoppererin/black-friday-deal-finder-01-v2/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealHunt v2 — 78 Real Black Friday 2026 Deals

A static deal-finder site of real Black Friday 2026 deals, each with its
store, a link to it there, the sale price, the usual price, the discount, and
when the price was checked — plus an honest verdict on whether it is really a
deal. Built for make.fun's **Build the best real Black Friday deal finder**
bounty ($250, top 20 paid).

## What is inside

- **78 deals** across 9 categories (TVs, Audio, Apple, Phones, Laptops, Smart
  Home, Kitchen, Gaming, Toys) from 9 stores (Amazon, Best Buy, Walmart,
  Target, Dell, Microsoft, Dyson, Steam, LEGO.com).
- **41 NEW LOW** (lowest price ever tracked), 28 STRONG, 7 SOLID, 2 MODEST.
- **10 products compared across stores** — the same product at 2–3 stores, so
  shoppers see the cheapest place to buy (AirPods Pro 3, Switch 2 bundle,
  Sony WH-1000XM5, LG C6/B6 OLED, Samsung S90H, Beats Studio Pro, MacBook
  Neo, Dyson V9, LEGO Going Merry).
- **$25,254.52 total savings** if you bought one of each deal; deepest cut
  70% off.
- Search + filters (category, store, minimum discount, verdict) + 6 sorts
  (best deals first, biggest % off, most dollars saved, price, name).
- Three shopper tiers inside each category (Budget / Best value / Premium).
- Phone layout (single column, sticky search).

## How the prices were checked

Every price was read on **28 November 2026** from a named deals source that
names the store and the price (The Shortcut, MacRumors, 9to5Mac, 9to5Google,
The Gadgeteer, CNN Underscored, Product Bible, 9to5Toys, ComicBook,
GizmoChina, HotHardware, gagadget, buyvia, and more). Each deal shows its
source and its check time. A verdict says whether the deal is really a deal:
NEW LOW is the lowest price ever tracked, STRONG is a deep cut, SOLID is a
good honest saving, MODEST is a real but small saving. Prices move during
Black Friday — the store's page is the final word.

## Run it

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

Hand it in (what the grader runs):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library. The site loads nothing over
the network: plain static files, ES modules, no build step.

## Files

- `app/index.html` — the site shell (search, filters, sort, deal grid).
- `app/style.css` — the look (Black Friday theme, phone layout).
- `app/data.js` — the 78 deals and their sources.
- `app/verdict.js` — verdicts, the best-deal score, and the 3 shopper tiers.
- `app/views.js` — deal cards and the deal detail page with cross-store comparison.
- `app/main.js` — search, filters, sorting, hash routing.
- `main.ts` — the entrypoint that hands the site in.
- `serve.ts` — a tiny local static server.
- `shots.json` — what the 4 screenshots show.
- `screenshots/` — 4 real Playwright renders of the site.
- `vendor/makefun-frontend.ts` — the kit's vendored library, unchanged.
