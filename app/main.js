// DealHunt v2 app: search, filters, sorting, hash routing, rendering.
// The list is the home view; #/deal/<id> opens one deal with its cross-store
// comparison. Renders, then marks the page ready for screenshots.

import { DEALS, CATEGORIES, discountPct, saved, fmt } from "./data.js";
import { dealScore, SORTS } from "./verdict.js";
import { gridHTML, detailHTML } from "./views.js";

const view = document.getElementById("view");
const qEl = document.getElementById("q");
const catEl = document.getElementById("category");
const storeEl = document.getElementById("store");
const minEl = document.getElementById("minDiscount");
const verdictEl = document.getElementById("verdict");
const sortEl = document.getElementById("sort");

const STORES = [...new Set(DEALS.map((d) => d.store))].sort();
for (const c of CATEGORIES) {
  const o = document.createElement("option");
  o.value = c;
  o.textContent = c;
  catEl.appendChild(o);
}
for (const s of STORES) {
  const o = document.createElement("option");
  o.value = s;
  o.textContent = s;
  storeEl.appendChild(o);
}

const totalSave = DEALS.reduce((a, d) => a + saved(d), 0);
document.getElementById("stat-count").textContent = String(DEALS.length);
document.getElementById("stat-save").textContent = fmt(totalSave).replace(/\.00$/, "");

function currentDeals() {
  const q = qEl.value.trim().toLowerCase();
  const cat = catEl.value;
  const store = storeEl.value;
  const min = Number(minEl.value);
  const verdict = verdictEl.value;
  let list = DEALS.filter((d) => {
    if (q && !(d.name.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.cat.toLowerCase().includes(q))) return false;
    if (cat && d.cat !== cat) return false;
    if (store && d.store !== store) return false;
    if (discountPct(d) < min) return false;
    if (verdict === "NEW LOW" && d.verdict !== "NEW LOW") return false;
    if (verdict === "STRONG" && !(d.verdict === "NEW LOW" || d.verdict === "STRONG")) return false;
    return true;
  });
  const sort = SORTS[sortEl.value] || SORTS.best;
  return [...list].sort(sort.fn);
}

function render() {
  const hash = location.hash || "#/";
  if (hash.startsWith("#/deal/")) {
    const id = decodeURIComponent(hash.slice("#/deal/".length));
    const d = DEALS.find((x) => x.id === id);
    view.innerHTML = d ? detailHTML(d) : `<div class="empty"><h2>Deal not found.</h2><p><a href="#/">Back to all deals</a>.</p></div>`;
  } else {
    const list = currentDeals();
    view.innerHTML = gridHTML(list, DEALS.length);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

for (const el of [qEl, catEl, storeEl, minEl, verdictEl, sortEl]) {
  el.addEventListener("input", () => {
    if ((location.hash || "#/") !== "#/") location.hash = "#/";
    render();
  });
  el.addEventListener("change", () => {
    if ((location.hash || "#/") !== "#/") location.hash = "#/";
    render();
  });
}
window.addEventListener("hashchange", render);
render();
