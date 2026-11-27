// DealVerdict — the finder: search, filter, sort and the deal detail view.
// All data is local (data.js); nothing is fetched at runtime.
import { DEALS, CATEGORIES, VERDICTS, CHECKED_RANGE, discountPct, saving, storeUrl, money } from './data.js';

const $ = (s) => document.querySelector(s);
const grid = $('#grid');
const detail = $('#detail');
const empty = $('#empty');
const count = $('#count');

const state = { q: '', cat: '', store: '', verdict: '', mindisc: 0, sort: 'verdict' };
const VERDICT_RANK = { 'new-low': 0, great: 1, good: 2, routine: 3 };

// ---- stats strip ----
(function renderStats() {
  const totalSave = DEALS.reduce((a, d) => a + saving(d), 0);
  const avgPct = Math.round(DEALS.reduce((a, d) => a + discountPct(d), 0) / DEALS.length);
  const newLows = DEALS.filter((d) => d.verdict === 'new-low').length;
  const best = DEALS.reduce((a, d) => (discountPct(d) > discountPct(a) ? d : a), DEALS[0]);
  $('#stats').innerHTML = [
    [DEALS.length, 'real deals checked'],
    [newLows, 'all-time new lows'],
    [avgPct + '%', 'average discount'],
    [money(Math.round(totalSave)), 'total savings on this page'],
    [discountPct(best) + '%', 'deepest cut: ' + best.name.split('(')[0].trim().slice(0, 34)],
  ].map(([b, s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join('');
})();

// ---- verdict key ----
$('#verdict-key').innerHTML = Object.entries(VERDICTS).map(([k, v]) => `
  <div class="vk"><span class="badge ${k}">${v.label}</span><p>${v.blurb}</p></div>`).join('');

// ---- category chips ----
const chips = $('#chips');
chips.innerHTML = [''].concat(CATEGORIES).map((c) =>
  `<button class="chip${state.cat === c ? ' on' : ''}" data-cat="${c}">${c === '' ? 'All categories' : c}</button>`).join('');
chips.addEventListener('click', (e) => {
  const b = e.target.closest('.chip');
  if (!b) return;
  state.cat = b.dataset.cat;
  chips.querySelectorAll('.chip').forEach((x) => x.classList.toggle('on', x === b));
  render();
});

// ---- store select ----
const storeSel = $('#store');
[...new Set(DEALS.map((d) => d.store))].sort().forEach((s) => {
  const o = document.createElement('option');
  o.value = s; o.textContent = s; storeSel.appendChild(o);
});

// ---- wire controls ----
$('#search').addEventListener('input', (e) => { state.q = e.target.value.trim().toLowerCase(); render(); });
storeSel.addEventListener('change', (e) => { state.store = e.target.value; render(); });
$('#verdict').addEventListener('change', (e) => { state.verdict = e.target.value; render(); });
$('#mindisc').addEventListener('change', (e) => { state.mindisc = Number(e.target.value); render(); });
$('#sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });

// ---- filtering + sorting ----
function filtered() {
  let list = DEALS.filter((d) => {
    if (state.cat && d.cat !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.verdict && d.verdict !== state.verdict) return false;
    if (discountPct(d) < state.mindisc) return false;
    if (state.q) {
      // Match the name, store and category — and the verdict explanation
      // (d.why) and any note: a shopper searching "cheapest", "OLED" or
      // "gift" is looking for what the deal's verdict says, not just its
      // product name, and used to get zero results for those words.
      const hay = (d.name + ' ' + d.store + ' ' + d.cat + ' ' + d.why + ' ' + (d.note || '')).toLowerCase();
      if (!state.q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });
  const by = {
    verdict: (a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountPct(b) - discountPct(a),
    pct: (a, b) => discountPct(b) - discountPct(a),
    save: (a, b) => saving(b) - saving(a),
    'price-asc': (a, b) => a.sale - b.sale,
    'price-desc': (a, b) => b.sale - a.sale,
  }[state.sort];
  return list.sort(by);
}

// ---- card + detail rendering ----
function cardHTML(d) {
  const v = VERDICTS[d.verdict];
  return `
  <article class="card" data-id="${d.id}" tabindex="0" role="link" aria-label="${d.name}">
    <div class="card-top"><span class="cat">${d.cat}</span><span class="badge ${d.verdict}">${v.label}</span></div>
    <h3>${d.name}</h3>
    <div class="store">at <b>${d.store}</b></div>
    <div class="prices"><span class="sale">${money(d.sale)}</span><span class="was">${money(d.was)}</span><span class="pct">−${discountPct(d)}%</span></div>
    <div class="save">You save ${money(saving(d))}</div>
    <p class="why">${d.why}</p>
    <div class="checked">Price checked ${d.checked} 2026 · ${d.source}</div>
    <a class="shop" href="${storeUrl(d)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">View at ${d.store} ↗</a>
  </article>`;
}

function render() {
  const list = filtered();
  grid.innerHTML = list.map(cardHTML).join('');
  empty.hidden = list.length > 0;
  count.innerHTML = `<b>${list.length}</b> of ${DEALS.length} deals · prices checked ${CHECKED_RANGE}`;
}

grid.addEventListener('click', (e) => {
  if (e.target.closest('a')) return;
  const card = e.target.closest('.card');
  if (card) location.hash = '#/deal/' + card.dataset.id;
});
grid.addEventListener('keydown', (e) => {
  // Cards are keyboard-focusable links: Enter and Space both open the deal.
  // (Space used to do nothing but scroll the page.)
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const card = e.target.closest('.card');
  if (!card) return;
  e.preventDefault();
  location.hash = '#/deal/' + card.dataset.id;
});

function renderDetail() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (!m) { detail.hidden = true; return; }
  const d = DEALS.find((x) => x.id === m[1]);
  if (!d) { detail.hidden = true; return; }
  const v = VERDICTS[d.verdict];
  const twin = DEALS.find((x) => x !== d && x.name === d.name);
  detail.innerHTML = `
    <button class="back" id="back">← All deals</button>
    <div class="card-top"><span class="cat">${d.cat}</span><span class="badge ${d.verdict}">${v.label}</span></div>
    <h2>${d.name}</h2>
    <div class="prices"><span class="sale">${money(d.sale)}</span><span class="was">${money(d.was)}</span><span class="pct">−${discountPct(d)}%</span></div>
    <div class="save">You save ${money(saving(d))} at ${d.store}</div>
    <p class="why">${d.why}</p>
    ${twin ? `<div class="compare"><b>Same product, two stores:</b> ${d.store} has it at ${money(d.sale)}; ${twin.store} has it at ${money(twin.sale)} — ${d.sale < twin.sale ? 'this one is ' + money(twin.sale - d.sale) + ' cheaper' : twin.store + ' is ' + money(d.sale - twin.sale) + ' cheaper'}.</div>` : ''}
    <dl>
      <dt>Store</dt><dd>${d.store}</dd>
      <dt>Sale price</dt><dd>${money(d.sale)}</dd>
      <dt>Usual price</dt><dd>${money(d.was)}</dd>
      <dt>Discount</dt><dd>${discountPct(d)}% off — you save ${money(saving(d))}</dd>
      <dt>Verdict</dt><dd><strong>${v.label}</strong> — ${v.blurb}</dd>
      <dt>Price checked</dt><dd>${d.checked} 2026</dd>
      <dt>Source</dt><dd>${d.source}</dd>
      ${d.note ? `<dt>Note</dt><dd>${d.note}</dd>` : ''}
    </dl>
    <a class="shop" href="${storeUrl(d)}" target="_blank" rel="noopener">View at ${d.store} ↗</a>`;
  detail.hidden = false;
  $('#back').addEventListener('click', () => { location.hash = '#/'; });
  detail.scrollIntoView({ block: 'start' });
}

window.addEventListener('hashchange', renderDetail);

// ---- deep links: ?verdict=new-low etc. preset the filters (used by screenshots) ----
(function applyQuery() {
  const p = new URLSearchParams(location.search);
  if (p.get('verdict')) { state.verdict = p.get('verdict'); $('#verdict').value = state.verdict; }
  if (p.get('cat')) { state.cat = p.get('cat'); chips.querySelectorAll('.chip').forEach((x) => x.classList.toggle('on', x.dataset.cat === state.cat)); }
  if (p.get('store')) { state.store = p.get('store'); storeSel.value = state.store; }
  if (p.get('q')) { state.q = p.get('q'); $('#search').value = state.q; }
  if (p.get('sort')) { state.sort = p.get('sort'); $('#sort').value = state.sort; }
})();

render();
renderDetail();
