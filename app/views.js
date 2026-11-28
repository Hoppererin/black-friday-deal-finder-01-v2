// Rendering for DealHunt v2: deal cards and the deal detail page.
// Every card shows the product, its store, the sale price, the usual price,
// the discount, the store link, the check time and the source — the things a
// shopper needs to act. The detail page adds the same product at other stores.

import { discountPct, saved, fmt, dealsInGroup, SOURCES, CHECKED_AT } from "./data.js";
import { verdictOf, TIERS } from "./verdict.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function cardHTML(d) {
  const v = verdictOf(d);
  const pct = discountPct(d);
  const tier = TIERS[d.id] || "Best value";
  return `<article class="card" data-id="${esc(d.id)}">
    <div class="card-top"><span class="cat">${esc(d.cat)}</span><span class="tier">${esc(tier)}</span><span class="verdict ${v.cls}">${esc(v.label)}</span></div>
    <h3 class="name"><a href="#/deal/${esc(d.id)}">${esc(d.name)}</a></h3>
    <div class="store">${esc(d.store)}</div>
    <div class="prices"><span class="sale">${fmt(d.sale)}</span> <s class="usual">${fmt(d.usual)}</s> <span class="off">-${pct}%</span></div>
    <div class="save">You save ${fmt(saved(d))}</div>
    <p class="why">${esc(d.why)}</p>
    <div class="meta">Checked ${esc(CHECKED_AT)} · Source: ${esc(d.src)}</div>
    <a class="buy" href="${esc(d.link)}" target="_blank" rel="noopener">Buy at ${esc(d.store)} &rarr;</a>
  </article>`;
}

export function gridHTML(deals, total) {
  if (!deals.length) {
    return `<div class="empty"><h2>No deals match.</h2><p>Try a different search or loosen the filters.</p></div>`;
  }
  const cards = deals.map(cardHTML).join("\n");
  return `<div class="result-line"><strong>${deals.length}</strong> of ${total} deals shown</div><div class="grid">${cards}</div>`;
}

export function detailHTML(d) {
  const v = verdictOf(d);
  const pct = discountPct(d);
  const group = dealsInGroup(d.id);
  const others = group.filter((x) => x.id !== d.id);
  const srcUrl = SOURCES[d.src] || "#";
  const compare = group.length > 1
    ? `<section class="compare"><h2>Same product at other stores</h2>
      <table><thead><tr><th>Store</th><th>Price</th><th>Usual</th><th>Off</th><th></th></tr></thead><tbody>
      ${group.map((x) => `<tr class="${x.id === d.id ? "here" : ""}"><td>${esc(x.store)}</td><td><strong>${fmt(x.sale)}</strong></td><td><s>${fmt(x.usual)}</s></td><td>-${discountPct(x)}%</td><td>${x.id === d.id ? "This deal" : `<a href="#/deal/${esc(x.id)}">View</a>`}</td></tr>`).join("\n")}
      </tbody></table>
      <p class="compare-note">Best price in this comparison: <strong>${fmt(Math.min(...group.map((x) => x.sale)))}</strong> at ${esc(group.reduce((a, b) => (a.sale <= b.sale ? a : b)).store)}.</p></section>`
    : "";
  const related = "";
  return `<div class="detail">
    <p class="back"><a href="#/">&larr; All deals</a></p>
    <div class="detail-head">
      <div>
        <div class="card-top"><span class="cat">${esc(d.cat)}</span><span class="tier">${esc(TIERS[d.id] || "Best value")}</span><span class="verdict ${v.cls}">${esc(v.label)}</span></div>
        <h2>${esc(d.name)}</h2>
        <div class="store big">${esc(d.store)}</div>
      </div>
      <div class="detail-price">
        <div class="sale big">${fmt(d.sale)}</div>
        <div><s>${fmt(d.usual)}</s> <span class="off">-${pct}%</span></div>
        <div class="save">You save ${fmt(saved(d))}</div>
      </div>
    </div>
    <p class="why big">${esc(d.why)}</p>
    <p class="verdict-note"><strong>${esc(v.label)}:</strong> ${esc(v.note)}.</p>
    <div class="detail-actions"><a class="buy big" href="${esc(d.link)}" target="_blank" rel="noopener">Buy at ${esc(d.store)} &rarr;</a></div>
    <p class="meta">Price checked ${esc(CHECKED_AT)} · Source: <a href="${esc(srcUrl)}" target="_blank" rel="noopener">${esc(d.src)}</a> · Prices move during Black Friday; the store's page is the final word.</p>
    ${compare}
    ${related}
  </div>`;
}
