// Builds the whole site from src/. Usage: node build.mjs [--pdf]
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { execFileSync } from 'node:child_process'; import { createHash } from 'node:crypto';
import { lessons, glossary, DATE } from './src/lessons.mjs'; import { calc, esc } from './src/parts.mjs';
const ROOT = import.meta.dirname, SITE = 'https://lopushokbot.github.io/defi-course/', TG = 'https://t.me/investsema', UPDATED = '2026-12-22', ISO = '2025-09-09';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const w = (f, s) => { f = path.join(ROOT, f); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };

const LIGHT = 'color-scheme:light;--bg:#fff;--page:radial-gradient(1100px 720px at 82% -12%,#e6f9ef 0%,rgba(240,236,255,.9) 44%,#fbfbff 78%);--card:#fff;--soft:#f1eefb;--field:#fbfbff;--text:#17163a;--text2:#5a5978;--accent:#5a3ce6;--accent-h:#4a2fd6;--on:#fff;--green:#10d090;--greenink:#087a55;--greenbg:#e2f8ee;--bad:#c02f2f;--badbg:#fdeeee;--line:rgba(23,22,58,.08);--line2:rgba(23,22,58,.16);--shadow:0 2px 6px rgba(40,30,90,.05),0 18px 40px rgba(40,30,90,.07);--nav:#17163a;';
const DARK = 'color-scheme:dark;--bg:#0a0912;--page:radial-gradient(1100px 720px at 82% -12%,#14231e 0%,#14122a 44%,#0a0912 80%);--card:#17152b;--soft:#221d3d;--field:#100e1f;--text:#f3f2fb;--text2:#a9a7c6;--accent:#9a8cff;--accent-h:#b0a4ff;--on:#17163a;--green:#22e0a0;--greenink:#22e0a0;--greenbg:#12271f;--bad:#f08080;--badbg:#321a26;--line:rgba(255,255,255,.1);--line2:rgba(255,255,255,.18);--shadow:none;--nav:#201d38;';
const css = fs.readFileSync(path.join(ROOT, 'src/style.css'), 'utf8').replaceAll('/*LIGHT*/', LIGHT).replace('/*DARK*/', `:root[data-theme=dark]{${DARK}}@media(prefers-color-scheme:dark){:root:not([data-theme=light]){${DARK}}}`);
const js = fs.readFileSync(path.join(ROOT, 'src/app.js'), 'utf8');
w('assets/style.css', css); w('assets/app.js', js);
const V = createHash('sha1').update(css + js).digest('hex').slice(0, 8);

const MARK = '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><circle cx="12" cy="16" r="9" fill="#10d090"/><circle cx="20" cy="16" r="9" fill="#9a8cff" fill-opacity=".9"/></svg>';
w('assets/favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#17163a"/><circle cx="12.5" cy="16" r="7" fill="#10d090"/><circle cx="19.5" cy="16" r="7" fill="#9a8cff" fill-opacity=".9"/></svg>');
const pdf = l => `assets/pdf/${l.slug}.pdf`;
const strip = h => h.replace(/<p class="printonly">.*?<\/p>/g, '').replace(/<[^>]+>/g, ' ');
const mins = l => Math.max(2, Math.round(strip(l.sections.map(s => s[1]).join(' ') + l.points.join(' ') + l.quiz.flat(2).join(' ')).split(/\s+/).length / 180));
const vids = l => (l.sections.map(s => s[1]).join('').match(/class="play"/g) || []).length;
const id = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function page({ file, title, desc, body, schema = [], on = '' }) {
  const up = file.includes('/') ? '../' : '', url = SITE + (file === 'index.html' ? '' : file);
  const nav = [['index.html#lessons', 'Lessons'], ['tools.html', 'Tools'], ['glossary.html', 'Glossary']];
  w(file, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0a0912" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website"><meta property="og:site_name" content="DeFi Course"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${SITE}assets/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${up}assets/icon-180.png">
<link rel="preload" href="${up}assets/fonts/OpenRunde-Bold.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="${up}assets/fonts/OpenRunde-Regular.woff2" as="font" type="font/woff2" crossorigin>
<script>try{var t=JSON.parse(localStorage.getItem('dc-theme'));if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
<link rel="stylesheet" href="${up}assets/style.css?v=${V}">
${schema.map(s => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...s }).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><nav class="main" aria-label="Main"><a class="brand" href="${up}index.html" aria-label="DeFi Course, home">${MARK}<span>DeFi Course</span></a>${nav.map(([h, t]) => `<a href="${up}${h}"${on === t ? ' class="on"' : ''}>${t}</a>`).join('')}<button class="theme" aria-label="Switch between light and dark"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor"/></svg></button></nav></header>
<main id="main">${body(up)}</main>
<footer><div class="wrap"><div class="row"><a href="${up}index.html#lessons">Lessons</a><a href="${up}tools.html">Tools</a><a href="${up}glossary.html">Glossary</a><a href="${TG}" target="_blank" rel="noopener">Telegram</a></div><p>This course was made on ${DATE}. Yields, TVL and fees were accurate on that date and have changed since.</p><p>For education only. Nothing here is financial advice. You can lose all the money you put into DeFi.</p></div></footer>
<script src="${up}assets/app.js?v=${V}"></script>
</body>
</html>
`);
}

const card = (l, i) => `<a class="card lcard" href="lessons/${l.slug}.html" data-lesson="${l.slug}" data-n="${i + 1}"><span class="n">Lesson ${i + 1}</span><h3>${l.short}</h3><p>${l.lead}</p><span class="meta"><span>${mins(l)} min${vids(l) ? ` · ${vids(l)} video${vids(l) > 1 ? 's' : ''}` : ''}</span><span class="state"></span></span></a>`;
const groups = [...new Set(lessons.map(l => l.group))];
page({ file: 'index.html', title: 'DeFi Course: 9 free lessons on decentralised finance', on: '',
  desc: 'Learn how DeFi works, where the yield comes from and what can go wrong. 9 free lessons with videos, PDF guides, quizzes and calculators.',
  schema: [{ '@type': 'Course', name: 'DeFi Course', description: 'A free course on decentralised finance: stablecoins, liquidity pools, lending, perpetual DEXs, farming, staking, bridges and security.', url: SITE, inLanguage: 'en', isAccessibleForFree: true, dateCreated: ISO, dateModified: UPDATED, provider: { '@type': 'Organization', name: 'DeFi Course', url: SITE }, offers: { '@type': 'Offer', category: 'Free', price: 0, priceCurrency: 'USD' }, hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'PT2H' }, syllabusSections: lessons.map(l => ({ '@type': 'Syllabus', name: l.title, description: l.lead })) }],
  body: () => `<div class="wrap">
<section class="hero"><h1>Learn DeFi from scratch</h1><p>How decentralised finance works, where the yield comes from, and what can go wrong. In plain English, and free.</p><div class="row"><a class="btn" data-start href="lessons/${lessons[0].slug}.html">Start lesson 1</a><a class="btn ghost" href="#lessons">See all lessons</a></div><small>9 lessons with videos, PDF guides and quizzes. Made on ${DATE}.</small></section>
<section class="sec" id="lessons"><h2>Lessons</h2><p class="sub">Take them in order, or open the one you need. Your progress is saved on this device.</p><div class="prog" data-progress hidden><div><i></i></div><span></span></div>
${groups.map(g => `<h3 class="group">${g}</h3><div class="grid${lessons.filter(l => l.group === g).length === 2 ? ' two' : ' five'}">${lessons.map((l, i) => l.group === g ? card(l, i) : '').join('')}</div>`).join('')}</section>
<section class="sec"><h2>Try the numbers yourself</h2><p class="sub">Three calculators for the questions that decide whether a position makes sense.</p><div class="grid"><a class="card" href="tools.html#il"><h3>Impermanent loss</h3><p>Would you have done better by simply holding?</p></a><a class="card" href="tools.html#liq"><h3>Liquidation price</h3><p>How far can your collateral fall before you lose it?</p></a><a class="card" href="tools.html#yield"><h3>Real yield after costs</h3><p>What is left once you pay the fees?</p></a></div></section>
<section class="sec"><h2>Who it is for</h2><div class="grid" style="margin-top:20px"><div class="card"><h3>Crypto holders</h3><p>You own crypto and want to understand lending, pools and staking before you put it to work.</p></div><div class="card"><h3>Traditional investors</h3><p>You know bonds and deposits, and want to see how DeFi yields compare and what risks come with them.</p></div><div class="card"><h3>Business owners</h3><p>Your company holds stablecoins, and you want to know what lending them out really involves.</p></div></div></section>
<section class="cta"><h2>Follow on Telegram</h2><p>Posts about investing from the author of this course, in Russian.</p><div class="row"><a class="btn" href="${TG}" target="_blank" rel="noopener">Open @investsema</a></div></section></div>` });

lessons.forEach((l, i) => {
  const prev = lessons[i - 1], next = lessons[i + 1];
  page({ file: `lessons/${l.slug}.html`, title: `${l.title} | DeFi Course`, desc: l.lead, on: 'Lessons',
    schema: [{ '@type': 'LearningResource', name: l.title, description: l.lead, url: `${SITE}lessons/${l.slug}.html`, inLanguage: 'en', isAccessibleForFree: true, dateCreated: ISO, dateModified: UPDATED, learningResourceType: 'Lesson', isPartOf: { '@type': 'Course', name: 'DeFi Course', url: SITE } }],
    body: () => `<div class="wrap lesson"><article>
<div class="lhead"><p class="eyebrow">Lesson ${i + 1} of ${lessons.length} · ${mins(l)} min read</p><h1>${esc(l.title)}</h1><p class="lead">${l.lead}</p><div class="row"><a class="btn ghost" href="../${pdf(l)}" download>Download PDF</a></div><p class="dated">Made on ${DATE}. The yields and TVL in this lesson were accurate on that date and have changed since.<span class="printonly-inline"> For education only, not financial advice.</span></p></div>
<div class="key"><h3>Key points</h3><ul>${l.points.map(p => `<li>${p}</li>`).join('')}</ul></div>
<div class="body">${l.sections.map(([t, h]) => `<section id="${id(t)}"><h2>${t}</h2>${h}</section>`).join('\n')}</div>
<section class="quiz" id="quiz"><h2>Check yourself</h2><p class="noprint">Three questions. Finishing them marks the lesson as done.</p>${l.quiz.map(([q, o, ok, why]) => `<fieldset class="q" data-ok="${ok}"><legend>${q}</legend>${o.map(x => `<button type="button">${x}</button>`).join('')}<p class="why" role="status"><b></b><span class="printonly-inline">${o[ok]}. </span>${why}</p></fieldset>`).join('')}<p class="score" role="status"></p></section>
<div class="finish"><button class="btn ghost" data-done="${l.slug}">Mark lesson as done</button></div>
<div class="next">${prev ? `<a class="card" href="${prev.slug}.html"><span>Previous</span><b>${prev.short}</b></a>` : ''}${next ? `<a class="card to" href="${next.slug}.html"><span>Next lesson</span><b>${next.short}</b></a>` : `<a class="card to" href="community.html"><span>You are done</span><b>What to do next</b></a>`}</div>
</article><aside class="side"><nav aria-label="In this lesson"><b>In this lesson</b>${l.sections.map(([t]) => `<a href="#${id(t)}">${t}</a>`).join('')}<a href="#quiz">Check yourself</a></nav></aside></div>` });
});

page({ file: 'tools.html', title: 'DeFi calculators: impermanent loss, liquidation, real yield | DeFi Course', desc: 'Free calculators for impermanent loss, liquidation price and yield after costs.', on: 'Tools',
  body: () => `<div class="wrap page"><h1>Tools</h1><p class="lead">Change the numbers to match your own position. Nothing you type leaves this page.</p>${['il', 'liq', 'yield'].map(calc).join('')}</div>` });
page({ file: 'glossary.html', title: 'DeFi glossary: key terms in plain English | DeFi Course', desc: `${glossary.length} DeFi terms explained in one or two sentences each.`, on: 'Glossary',
  body: () => `<div class="wrap page"><h1>Glossary</h1><p class="lead">${glossary.length} terms from the course, in plain English.</p><input class="search" type="search" data-search placeholder="Find a term" aria-label="Find a term"><dl class="terms">${glossary.map(([t, d, n]) => `<div><dt>${t}</dt><dd>${d} <a href="lessons/${lessons[n - 1].slug}.html">Lesson ${n}</a></dd></div>`).join('')}<p class="none" hidden>No such term here yet.</p></dl></div>` });
page({ file: 'lessons/community.html', title: 'You finished the course | DeFi Course', desc: 'What to do after the course: first steps with a small amount, and where to follow the author.',
  body: () => `<div class="wrap page"><h1>You finished the course</h1><p class="lead">The best next step is a small one. Try each part with an amount you can afford to lose.</p><ol class="steps"><li><b>Set up a separate wallet</b><span>Write down the seed phrase and store it offline.</span></li><li><b>Lend a small amount of stablecoins</b><span>Pick a large, long-running protocol. Withdraw some the next day to see how it works.</span></li><li><b>Record the result</b><span>Note what you put in, what you got back and every fee.</span></li></ol><div class="cta" style="margin-top:24px"><h2>Follow on Telegram</h2><p>Posts about investing from the author of this course, in Russian.</p><div class="row"><a class="btn" href="${TG}" target="_blank" rel="noopener">Open @investsema</a><a class="btn ghost" href="../index.html#lessons">Back to the lessons</a></div></div></div>` });

const urls = ['', ...lessons.map(l => `lessons/${l.slug}.html`), 'tools.html', 'glossary.html', 'lessons/community.html'];
w('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${UPDATED}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log('pages:', urls.length);

if (process.argv.includes('--pdf')) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dc-')), chrome = (...args) => execFileSync(CHROME, ['--headless=new', `--user-data-dir=${tmp}`, '--allow-file-access-from-files', '--hide-scrollbars', '--virtual-time-budget=4000', ...args], { stdio: 'ignore', timeout: 90000 });
  fs.mkdirSync(path.join(ROOT, 'assets/pdf'), { recursive: true });
  for (const l of lessons) { chrome('--no-pdf-header-footer', `--print-to-pdf=${path.join(ROOT, pdf(l))}`, `file://${ROOT}/lessons/${l.slug}.html`); console.log(pdf(l)); }
  const f = `file://${ROOT}/assets/fonts/`, og = path.join(tmp, 'og.html'), ic = path.join(tmp, 'ic.html');
  fs.writeFileSync(og, `<style>@font-face{font-family:R;font-weight:700;src:url(${f}OpenRunde-Bold.woff2)}@font-face{font-family:R;font-weight:500;src:url(${f}OpenRunde-Medium.woff2)}body{margin:0;width:1200px;height:630px;box-sizing:border-box;padding:72px 80px;font:500 36px/1.35 R;color:#5a5978;background:radial-gradient(1000px 700px at 85% -10%,#c9f4e0,#ece6ff 50%,#fbfbff 85%);display:flex;flex-direction:column}b{font-weight:700;color:#17163a}.b{display:flex;align-items:center;gap:16px;font-size:36px}h1{font:700 118px/1 R;letter-spacing:-.04em;color:#17163a;margin:auto 0 28px}</style><div class="b">${MARK.replace(/"26"/g, '"60"')}<b>DeFi Course</b></div><h1>Learn DeFi<br>from scratch</h1><div>9 free lessons with videos, PDF guides and quizzes</div>`);
  chrome('--window-size=1200,630', `--screenshot=${path.join(ROOT, 'assets/og.png')}`, `file://${og}`);
  fs.writeFileSync(ic, `<body style="margin:0;background:#17163a"><svg viewBox="0 0 32 32" width="180" height="180"><circle cx="12.5" cy="16" r="7" fill="#10d090"/><circle cx="19.5" cy="16" r="7" fill="#9a8cff" fill-opacity=".9"/></svg>`);
  chrome('--window-size=180,180', `--screenshot=${path.join(ROOT, 'assets/icon-180.png')}`, `file://${ic}`);
  fs.rmSync(tmp, { recursive: true, force: true });
}
