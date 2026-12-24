// node build.js            live site → _site/ (drafts left out)
// node build.js --drafts   preview   → _preview/ (drafts shown and marked); add --serve to open it
// node build.js --check    only check the prompt files
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { Marked } from 'marked';
import { load, blanksIn, BLANK, CATEGORIES } from './lib/prompts.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const has = f => process.argv.includes(f), opt = f => { const i = process.argv.indexOf(f); return i > 0 ? process.argv[i + 1] : ''; };
const DRAFTS = has('--drafts');
const SRC = path.resolve(opt('--prompts') || path.join(ROOT, 'prompts'));
const OUT = path.resolve(opt('--out') || path.join(ROOT, DRAFTS ? '_preview' : '_site'));
const site = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.json'), 'utf8'));
const URL_ = site.url.replace(/\/$/, '');

/* ---------- check ---------- */
const all = load(SRC);
const bad = all.filter(p => p.errors.length), drafts = all.filter(p => p.draft && !p.errors.length), live = all.filter(p => !p.draft && !p.errors.length);
console.log(`\n${all.length} prompts: ${live.length} live, ${drafts.length} draft, ${bad.length} with problems`);
for (const p of bad) console.log(`\n  ✗ prompts/${p.file}\n${p.errors.map(e => '      ' + e).join('\n')}`);
if (drafts.length) console.log('\nDrafts, not on the live site:');
for (const p of drafts) console.log(`  · prompts/${p.file}\n      needs ${p.missing.join(', ')}`);
console.log('');
if (bad.length) { console.error('Nothing was built. Fix the problems above, then run it again.\n'); process.exit(1); }
if (has('--check')) process.exit(0);

/* ---------- helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cap = s => s[0].toUpperCase() + s.slice(1);
const nice = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
// Results are shown as written: raw HTML is escaped (except line breaks), and images or links inside them become text.
const md = new Marked({ gfm: true, renderer: {
  html: t => /^<br ?\/?>$/i.test(t.text.trim()) ? "<br>" : esc(t.text), image: t => esc(t.text), link(t) { return this.parser.parseInline(t.tokens); },
  code: t => `<pre tabindex="0" role="region" aria-label="Text layout"><code>${esc(t.text)}</code></pre>`,
  heading(t) { return `<p class="rh">${this.parser.parseInline(t.tokens)}</p>`; },
  table(t) { return `<div class="tw" tabindex="0" role="region" aria-label="Table"><table><thead><tr>${t.header.map(c => `<th>${this.parser.parseInline(c.tokens)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${this.parser.parseInline(c.tokens)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; },
} });
const write = (f, s) => { const p = path.join(OUT, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const hash = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8);
const ICON = {
  copy: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="7" y="7" width="9.5" height="9.5" rx="2"/><path d="M13 7V5.5a2 2 0 0 0-2-2H5.5a2 2 0 0 0-2 2V11a2 2 0 0 0 2 2H7"/></svg>',
  save: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 3.5h9v13L10 13l-4.5 3.5z"/></svg>',
  link: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8.5 11.5a3 3 0 0 0 4.3 0l2.8-2.8a3 3 0 0 0-4.3-4.3l-1 1M11.5 8.5a3 3 0 0 0-4.3 0l-2.8 2.8a3 3 0 0 0 4.3 4.3l1-1"/></svg>',
};

/* ---------- output folder and assets ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.cpSync(path.join(ROOT, 'src/fonts'), path.join(OUT, 'assets/fonts'), { recursive: true });
const css = fs.readFileSync(path.join(ROOT, 'src/style.css'), 'utf8'), js = fs.readFileSync(path.join(ROOT, 'src/app.js'), 'utf8');
write('assets/style.css', css); write('assets/app.js', js);

const list = [...live, ...(DRAFTS ? drafts : [])].sort((a, b) => (b.tested || '').localeCompare(a.tested || '') || a.title.localeCompare(b.title));

for (const p of list) {
  p.mat = CATEGORIES[p.category]; p.blankNames = blanksIn(p.prompt);
  if (!p.result) continue;
  const src = path.join(SRC, 'images', p.result);
  const meta = await sharp(src).rotate().toBuffer({ resolveWithObject: true }).then(r => r.info);
  p.w = meta.width; p.h = meta.height; p.sizes = [];
  const id = hash(fs.readFileSync(src));
  for (const w of [480, 800, 1400, 2000].filter((w, i, a) => w <= meta.width || i === 0 || a[i - 1] < meta.width)) {
    const rw = Math.min(w, meta.width), f = `assets/results/${p.slug}-${id}-${rw}.webp`;
    if (p.sizes.some(s => s.w === rw)) continue;
    fs.mkdirSync(path.join(OUT, 'assets/results'), { recursive: true });
    await sharp(src).rotate().resize({ width: rw }).webp({ quality: 80 }).toFile(path.join(OUT, f));
    p.sizes.push({ w: rw, f });
  }
}

/* ---------- preview images for shared links ---------- */
const label = (text, size, width, colour, font = 'Funnel Display Medium', file = 'FunnelDisplay-Medium.ttf') => sharp({ text: {
  text: `<span foreground="${colour}">${esc(text)}</span>`, font: `${font} ${size}`, fontfile: path.join(ROOT, 'tools/fonts', file), width, rgba: true, dpi: 72, spacing: 4 } }).png().toBuffer();
async function card(file, bg, layers) { fs.mkdirSync(path.join(OUT, 'og'), { recursive: true }); await sharp({ create: { width: 1200, height: 630, channels: 3, background: bg } }).composite(layers).png({ palette: true }).toFile(path.join(OUT, file)); }
// Text for the picture: no Markdown marks, and each table cell on its own line. It runs past the bottom of the card on purpose.
const plain = s => s.replace(/^\|.*\|[ \t]*\n\|[\s|:-]+\|[ \t]*$/gm, '').replace(/<br ?\/?>/gi, '\n').replace(/^\|(.*)\|[ \t]*$/gm, (_, r) => r.split('|').map(c => c.trim()).filter(c => !/^\d*$/.test(c)).join('\n'))
  .replace(/^```.*$/gm, '').replace(/^\s*(#+|>)\s*/gm, '').replace(/[*`]/g, '').replace(/\s*\n\s*/g, '\n').trim().replace(/^([\s\S]{700})[\s\S]*$/, '$1');
const rect = (w, h, fill, r = 20) => Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" fill="${fill}"/></svg>`);
for (const p of list) {
  const ink = ['UI ideas', 'Case studies'].includes(p.category) ? '#ffffff' : '#16181d';
  const layers = [{ input: await label(p.title, 58, 440, ink), left: 64, top: 64 }, { input: await label(site.name, 26, 440, ink), left: 64, top: 536 }];
  if (p.result) {
    const im = await sharp(path.join(SRC, 'images', p.result)).rotate().resize(560, 502, { fit: 'inside' }).png().toBuffer({ resolveWithObject: true });
    layers.push({ input: im.data, left: 576 + Math.round((560 - im.info.width) / 2), top: Math.round((630 - im.info.height) / 2) });
  } else {
    layers.push({ input: rect(560, 566, '#ffffff'), left: 576, top: 64 });
    const words = p.draft ? 'Draft, needs a real result' : plain(p.resultText);
    const t = await sharp(await label(words, 28, 480, '#16181d', 'Funnel Sans', 'FunnelSans-Regular.ttf')).toBuffer({ resolveWithObject: true });
    layers.push({ input: await sharp(t.data).extract({ left: 0, top: 0, width: t.info.width, height: Math.min(t.info.height, 526) }).toBuffer(), left: 616, top: 104 });
  }
  await card(`og/${p.slug}.png`, p.mat, layers);
}
await card('og/home.png', '#ffffff', [
  { input: await label('See what the prompt made before you copy it.', 84, 1040, '#16181d'), left: 64, top: 72 },
  { input: await label(site.name, 30, 500, '#16181d'), left: 64, top: 400 },
  ...Object.values(CATEGORIES).map((c, i) => ({ input: rect(140, 96, c, 14), left: 64 + i * 154, top: 470 })),
]);

/* ---------- pages ---------- */
const analytics = site.goatcounter && !DRAFTS ? `<script data-goatcounter="https://${esc(site.goatcounter)}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>` : '';
if (!site.goatcounter) console.log('Note: analytics is off. Put your GoatCounter code in site.json to turn it on.');
const matOf = p => `style="--mat:${p.mat}"`;

const page = ({ base, title, desc, canon, og, body, robots, header = '' }) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
${DRAFTS || robots ? '<meta name="robots" content="noindex">' : ''}${canon ? `<link rel="canonical" href="${canon}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canon}">
<meta property="og:image" content="${URL_}/${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">` : ''}
<link rel="icon" href="${base}assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/funnel-display-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/style.css?${hash(css)}"></head>
<body data-base="${base}"><a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap"><a class="logo" href="${base}">${esc(site.name)}</a>
<!-- Tool switcher goes here (planned, not built yet). -->
${header}</div></header>
${body}
<footer><div class="wrap">Made by <a href="https://ganeshuxcraft.in">Ganesh</a></div></footer>
<div id="live" class="sr" role="status"></div><div id="note" aria-hidden="true"></div>
<script src="${base}assets/app.js?${hash(js)}" defer></script>${analytics}</body></html>`;

const img = (p, base, sizes, eager) => `<img src="${base}${p.sizes.at(-1).f}" srcset="${p.sizes.map(s => `${base}${s.f} ${s.w}w`).join(', ')}" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${esc(p.result_alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const DRAFT = '<span class="draft">Draft, needs a real result</span>';
const excerpt = t => { let n = 0; return t.split('\n').filter(l => (n += l.length + 1) < 700).join('\n') || t.slice(0, 600); };
const saveBtn = p => `<button class="save" type="button" data-save="${p.slug}" aria-pressed="false" aria-label="Save ${esc(p.title)}">${ICON.save}</button>`;

function tile(p, base, i = 9, h = 'h2') {
  const inside = p.draft ? `<div class="sheet empty">${DRAFT}</div>` : p.result
    ? `<div class="shot${p.h / p.w > 1.05 ? ' tall' : ''}">${img(p, base, '(max-width:760px) 84vw, (max-width:1100px) 42vw, 380px', i < 3)}</div>`
    : `<div class="sheet text" aria-hidden="true"><div class="res">${md.parse(excerpt(p.resultText)).replace(/ tabindex="0" role="region" aria-label="[^"]*"/g, '')}</div></div>`;
  return `<article class="card" data-slug="${p.slug}" data-cat="${esc(p.category)}" data-tool="${esc(p.tool)}" ${matOf(p)}><div class="mat">${inside}</div>
<div class="row"><div><${h}><a href="${base}p/${p.slug}/">${esc(p.title)}</a></${h}><p class="meta"><span>${esc(p.category)}</span>${p.tool ? `<span>${esc(p.tool)}</span>` : ''}</p></div>
<button class="copy" type="button" data-copy="${p.slug}" aria-label="Copy prompt: ${esc(p.title)}">${ICON.copy}<span>Copy</span></button>${saveBtn(p)}</div></article>`;
}
const data = ps => `<script type="application/json" id="data">${JSON.stringify(Object.fromEntries(ps.map(p => [p.slug, { title: p.title, prompt: p.prompt }]))).replace(/</g, '\\u003c')}</script>`;

const cats = Object.keys(CATEGORIES).filter(c => list.some(p => p.category === c));
const tools = [...new Set(list.map(p => p.tool).filter(Boolean))].sort();
write('index.html', page({
  base: './', title: `${site.name}: AI prompts for designers, with real results`, desc: site.description, canon: URL_ + '/', og: 'og/home.png',
  header: list.length ? `<label class="search"><span class="sr">Search prompts</span><input id="q" type="search" placeholder="Search prompts" autocomplete="off" enterkeyhint="search"><kbd aria-hidden="true">/</kbd></label>
<button id="savedBtn" class="saved" type="button" aria-pressed="false">${ICON.save}Saved <span id="savedN"></span></button>` : '',
  body: `<main id="main" class="wrap"><h1 class="hero">See what the prompt made before you copy it.</h1><p class="lede">${esc(site.description)}</p>
${list.length ? `<div class="bar"><div id="cats" role="group" aria-label="Category"><button type="button" data-cat="" aria-pressed="true">All</button>${cats.map(c => `<button type="button" data-cat="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('')}</div>
${tools.length > 1 ? `<label class="tool"><span class="sr">AI tool</span><select id="tool"><option value="">Any AI tool</option>${tools.map(t => `<option>${esc(t)}</option>`).join('')}</select></label>` : ''}</div>
<div class="grid" id="grid">${list.map((p, i) => tile(p, './', i)).join('\n')}</div><div id="none" class="none" hidden></div>${data(list)}`
    : `<div class="none"><h2>The first prompts are being tested</h2><p>Each one goes up with the real result it gave. Come back soon.</p></div>`}</main>`,
}));

for (const p of list) {
  const base = '../../', canon = `${URL_}/p/${p.slug}/`;
  const rel = list.filter(x => x !== p).map(x => ({ x, s: (x.category === p.category ? 2 : 0) + (x.tool && x.tool === p.tool ? 1 : 0) })).sort((a, b) => b.s - a.s).slice(0, 3).map(r => r.x);
  const result = p.draft ? `<div class="sheet empty">${DRAFT}</div>` : p.result
    ? `<a class="full" href="${base}${p.sizes.at(-1).f}" aria-label="Open the full size image. ${esc(p.result_alt)}">${img(p, base, '(max-width:960px) 88vw, 720px', true)}</a>`
    : `<div class="sheet"><div class="res" id="res">${md.parse(p.resultText)}</div></div><button type="button" class="more" id="more" aria-expanded="false" aria-controls="res" hidden>Show the full result</button>`;
  const marked = esc(p.prompt).replace(BLANK, (m, n) => `<mark data-b="${n}">${n}</mark>`);
  const tested = [['Tool', p.tool], ['Model', p.model], ['Date', p.tested && nice(p.tested)], ...p.blankNames.map(b => [cap(b), p.blanks[b]])].filter(x => x[1]);
  write(`p/${p.slug}/index.html`, page({
    base, title: `${p.title}: AI prompt and result`, desc: p.when, canon, og: `og/${p.slug}.png`,
    header: `<a class="saved" href="${base}?saved=1">${ICON.save}Saved <span id="savedN"></span></a>`,
    body: `<main id="main" class="wrap one" ${matOf(p)}><a class="back" href="${base}">All prompts</a>
<div class="head"><div><h1>${esc(p.title)}</h1><p class="lede"><b>Use it when</b> ${esc(p.when[0].toLowerCase() + p.when.slice(1))}</p></div>
<div class="acts">${saveBtn(p)}<button type="button" class="link" id="share">${ICON.link}<span>Copy link</span></button></div></div>
<div class="two"><section class="out" aria-labelledby="h-res"><h2 id="h-res" class="sr">Result</h2><div class="mat">${result}</div></section>
<section class="in" aria-labelledby="h-pr"><h2 id="h-pr">Prompt</h2><div class="prompt" id="prompt">${marked}</div>
${p.blankNames.length ? `<fieldset id="fields"><legend>Fill in the blanks</legend>${p.blankNames.map((b, i) => `<div class="f"><label for="b${i}">${cap(b)}</label><textarea id="b${i}" data-b="${b}" rows="1" autocomplete="off"></textarea></div>`).join('')}</fieldset>` : ''}
<div class="copybar"><button class="main" type="button" id="copy" data-slug="${p.slug}">${ICON.copy}<span>Copy prompt</span></button><span id="left"></span></div></section>
<section class="facts"><div><h2>For a better result</h2><p>${esc(p.tip)}</p></div>${tested.length && !p.draft ? `<div><h2>Tested with</h2><p class="small">What went into the blanks for this result. Yours will differ.</p><dl>${tested.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>` : ''}</section></div>
${rel.length ? `<section class="rel" aria-labelledby="h-rel"><h2 id="h-rel">Related prompts</h2><div class="grid">${rel.map(x => tile(x, base, 9, 'h3')).join('')}</div></section>` : ''}${data([p, ...rel])}</main>`,
  }));
}

const root = new URL(URL_ + '/').pathname;
write('404.html', page({ base: root, title: `Page not found: ${site.name}`, desc: 'This page does not exist.', robots: true,
  body: `<main id="main" class="wrap"><div class="none"><h1>This prompt isn’t here</h1><p>The link may be old or mistyped. The prompt may also have been renamed.</p><a class="btn" href="${root}">See all prompts</a></div></main>` }));
write('assets/icon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#2D4BC8"/><rect x="7" y="9" width="18" height="14" rx="2.5" fill="#fff"/><rect x="10" y="13" width="8" height="6" rx="1" fill="#F0C24F"/></svg>');
write('robots.txt', DRAFTS ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${URL_}/sitemap.xml\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[['/'], ...list.map(p => [`/p/${p.slug}/`, p.tested])].map(([u, d]) => `<url><loc>${URL_}${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`).join('')}</urlset>\n`);
console.log(`Built ${list.length} prompt pages in ${path.relative(process.cwd(), OUT) || '.'}/\n`);

/* ---------- local preview ---------- */
if (has('--serve')) {
  const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
  const port = Number(process.env.PORT) || 8820;
  http.createServer((q, r) => {
    let f = path.join(OUT, path.normalize(decodeURIComponent(q.url.split('?')[0])));
    if (!f.startsWith(OUT)) f = OUT;
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    const ok = fs.existsSync(f); if (!ok) f = path.join(OUT, '404.html');
    r.writeHead(ok ? 200 : 404, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(fs.readFileSync(f));
  }).listen(port, '127.0.0.1', () => console.log(`Open http://localhost:${port}  (Ctrl+C stops it)`));
}
