// Building blocks used by the lessons. Plain HTML/SVG strings, no dependencies.
export const esc = s => String(s).replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const a = (t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
export const flow = n => `<div class="flow">${n.map(([t, d]) => `<div class="node"><b>${t}</b><span>${d}</span></div>`).join('<i class="arr" aria-hidden="true"></i>')}</div>`;
export const cards = c => `<div class="cards">${c.map(([t, b]) => `<div class="box"><h3>${t}</h3>${b}</div>`).join('')}</div>`;
export const note = (t, k = '') => `<aside class="note ${k}"><b>${k === 'risk' ? 'Warning' : 'Remember'}</b><p>${t}</p></aside>`;
export const steps = s => `<ol class="steps">${s.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join('')}</ol>`;
export const table = (h, rows) => `<div class="tw" tabindex="0" role="region" aria-label="Table"><table><thead><tr>${h.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const PLAY = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor"/></svg>';
export const yt = (id, t, len) => `<figure class="video"><button class="play" data-yt="${id}" aria-label="Play video: ${esc(t)}"><span class="pb">${PLAY}</span><b>${t}</b><small>${len} · YouTube</small></button><p class="printonly">Video: ${t}<br>https://youtu.be/${id}</p></figure>`;
export const mp4 = (f, n, t, len, size) => { const u = `../assets/lessons/${encodeURIComponent(f)}`; return `<figure class="video alt"><button class="play" data-mp4="${u}" aria-label="Play video: ${esc(t)}"><span class="pb">${PLAY}</span><b>${t}</b><small>${len}</small></button><figcaption><a href="${u}" download>Download video · ${size}</a></figcaption><p class="printonly">Video: ${t}, on the course website.</p></figure>`; };

const R = v => (v / 60 * 100).toFixed(2);
export const ranges = rows => `<figure class="chart"><figcaption><b>Typical yearly yield</b><span>September 2025, % a year</span></figcaption><div class="rg" role="img" aria-label="${rows.map(([n, l, h]) => `${n}: ${l} to ${h}%`).join('; ')}">${rows.map(([n, l, h]) => `<div class="rr"><span>${n}</span><div class="tr"><i style="left:${R(l)}%;width:${R(h - l)}%"></i></div><b>${l}–${h}%</b></div>`).join('')}</div></figure>`;

export const rateCurve = () => {
  const X = u => 44 + u * 5.2, Y = r => 190 - r * 3.4, p = [[0, 0], [90, 6], [100, 45]].map(([u, r]) => `${X(u)},${Y(r).toFixed(1)}`).join(' ');
  return `<figure class="chart"><figcaption><b>The borrowing rate jumps when a pool is nearly empty</b><span>Illustrative curve, not a real market</span></figcaption><svg viewBox="-14 0 606 240" role="img" aria-label="Borrowing rate rises slowly from 0 to 6% until 90% of the pool is borrowed, then climbs steeply to 45% at full use.">
${[0, 20, 40].map(r => `<line class="gl" x1="44" x2="564" y1="${Y(r)}" y2="${Y(r)}"/><text class="ax" x="36" y="${Y(r) + 4}" text-anchor="end">${r}%</text>`).join('')}
${[0, 50, 90, 100].map(u => `<text class="ax" x="${X(u)}" y="210" text-anchor="${u >= 90 ? 'end' : 'middle'}">${u}%</text>`).join('')}
<line class="dash" x1="${X(90)}" x2="${X(90)}" y1="${Y(45)}" y2="190"/><polyline class="ln" points="${p}"/><circle class="dot" cx="${X(90)}" cy="${Y(6)}" r="5"/>
<text class="lb" x="${X(88)}" y="${Y(12)}" text-anchor="end">Above 90%, the rate climbs fast</text><text class="ax" x="304" y="234" text-anchor="middle">Share of the pool that is borrowed</text></svg></figure>`;
};

export const dilution = () => `<figure class="chart"><figcaption><b>Same rewards, more people, lower yield</b><span>$100,000 of rewards a year</span></figcaption><div class="rg" role="img" aria-label="$500,000 pool: 20%; $1 million: 10%; $2 million: 5%; $10 million: 1%">${[['$500K in the pool', 20], ['$1M', 10], ['$2M', 5], ['$10M', 1]].map(([n, v]) => `<div class="rr"><span>${n}</span><div class="tr"><i style="left:0;width:${v * 5}%"></i></div><b>${v}%</b></div>`).join('')}</div></figure>`;
export const layers = l => `<div class="layers">${l.map(([t, d], i) => `<div style="--w:${100 - i * 14}%"><b>${t}</b><span>${d}</span></div>`).join('')}</div>`;
export const checklist = items => `<ul class="checklist">${items.map((t, i) => `<li><label><input type="checkbox" data-check="${i}"><span>${t}</span></label></li>`).join('')}</ul><button class="link" data-uncheck>Clear the checklist</button>`;

const field = (id, label, val, attrs = '', unit = '') => `<label class="f"><span>${label}</span><span class="in">${unit === '$' ? '<i>$</i>' : ''}<input type="number" inputmode="decimal" data-i="${id}" value="${val}" ${attrs}>${unit && unit !== '$' ? `<i>${unit}</i>` : ''}</span></label>`;
const out = (id, label) => `<div><span>${label}</span><b data-o="${id}"></b></div>`;
const CALC = {
  il: ['Impermanent loss', 'A 50/50 pool against holding the same tokens, before fees.', `${field('dep', 'Your deposit', 2000, 'min="0" step="100"', '$')}<label class="f wide"><span>Price change of the volatile token <b data-o="chg"></b></span><input type="range" data-i="r" min="-90" max="400" step="5" value="100"></label>`, out('hold', 'If you held') + out('pool', 'In the pool') + out('loss', 'Impermanent loss'), '<div class="plot" data-plot></div>', 'Classic full-range pool paired with a stablecoin. In a narrow price range the loss is larger.'],
  liq: ['Liquidation price', 'How far your collateral can fall before the loan is liquidated.', `${field('amt', 'Collateral, ETH', 1, 'min="0" step="0.1"')}${field('px', 'ETH price', 3000, 'min="0" step="50"', '$')}${field('debt', 'You borrow', 2000, 'min="0" step="100"', '$')}${field('th', 'Threshold', 83, 'min="1" max="100" step="1"', '%')}`, out('lp', 'Liquidation at') + out('drop', 'ETH can fall by') + out('hf', 'Health factor'), '<div class="meter" aria-hidden="true"><i data-bar></i><u data-mark></u></div><p class="mt" data-o="ltv"></p>', 'Assumes a stablecoin loan and ignores interest, which slowly raises your debt. The threshold differs by asset and protocol.'],
  yield: ['Real yield after costs', 'What is left once you pay to get in and out.', `${field('dep', 'Your deposit', 1000, 'min="0" step="100"', '$')}${field('apr', 'Yearly rate (APR)', 10, 'min="0" step="0.5"', '%')}${field('mo', 'Months', 6, 'min="0" step="1"')}${field('cost', 'Total fees', 10, 'min="0" step="1"', '$')}`, out('net', 'You keep') + out('eff', 'Yearly rate after costs') + out('be', 'Time to cover costs'), '', 'Simple interest at a constant rate. Real rates change daily.'],
};
export const calc = k => { const [t, d, f, o, x, n] = CALC[k]; return `<div class="calc" data-calc="${k}" id="${k}"><h3>${t} calculator</h3><p>${d}</p><div class="fs">${f}</div><div class="outs" aria-live="polite">${o}</div>${x}<small>${n}</small></div>`; };
