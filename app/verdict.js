// Verdicts and shopper scoring for DealHunt v2.
// A verdict says, honestly, whether a deal is really a deal, and on what
// evidence. The best-deal score ranks deals for shoppers: the verdict first,
// then how deep the cut is, then how many dollars it saves.

import { discountPct, saved, DEALS } from "./data.js";

export const VERDICTS = {
  "NEW LOW": { label: "NEW LOW", cls: "v-new", rank: 4, note: "Lowest price ever tracked" },
  "STRONG": { label: "STRONG DEAL", cls: "v-strong", rank: 3, note: "Deep cut, well below usual" },
  "SOLID": { label: "SOLID DEAL", cls: "v-solid", rank: 2, note: "A good, honest saving" },
  "MODEST": { label: "MODEST", cls: "v-modest", rank: 1, note: "A real but small saving" },
};

export function verdictOf(d) {
  return VERDICTS[d.verdict] || VERDICTS.SOLID;
}

// Best-deal score: verdict weight dominates, then discount %, then dollars saved.
export function dealScore(d) {
  const v = verdictOf(d).rank;
  return v * 1000 + discountPct(d) * 10 + Math.min(saved(d), 500) / 50;
}

// Three shopper tiers inside each category, by sale price: the cheapest third
// is the Budget pick, the middle third Best value, the dearest third Premium.
export function assignTiers(deals) {
  const byCat = {};
  deals.forEach((d) => {
    (byCat[d.cat] = byCat[d.cat] || []).push(d);
  });
  const tier = {};
  for (const cat of Object.keys(byCat)) {
    const sorted = [...byCat[cat]].sort((a, b) => a.sale - b.sale);
    const n = sorted.length;
    sorted.forEach((d, i) => {
      tier[d.id] = i < Math.ceil(n / 3) ? "Budget" : i < Math.ceil(2 * n / 3) ? "Best value" : "Premium";
    });
  }
  return tier;
}

export const TIERS = assignTiers(DEALS);

export const SORTS = {
  best: { label: "Best deals first", fn: (a, b) => dealScore(b) - dealScore(a) },
  discount: { label: "Biggest % off", fn: (a, b) => discountPct(b) - discountPct(a) },
  saving: { label: "Most dollars saved", fn: (a, b) => saved(b) - saved(a) },
  priceAsc: { label: "Price: low to high", fn: (a, b) => a.sale - b.sale },
  priceDesc: { label: "Price: high to low", fn: (a, b) => b.sale - a.sale },
  name: { label: "Name A-Z", fn: (a, b) => a.name.localeCompare(b.name) },
};
