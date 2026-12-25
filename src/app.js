(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const DATA = JSON.parse($('#data')?.textContent || '{}');
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const OK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4.5 10.5 3.8 3.8 7.2-8"/></svg>';
const BLANK = /\[([a-z][a-z0-9 -]*)\]/g;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const count = n => n === 1 ? '1 blank' : n + ' blanks';

/* theme: follows the device until someone picks one */
const root = document.documentElement, tb = $('[data-theme-toggle]'), mq = matchMedia('(prefers-color-scheme:dark)');
const theme = t => { root.dataset.theme = t; tb.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); };
const picked = () => { try { return localStorage.getItem('pg-theme'); } catch { return ''; } };
theme(root.dataset.theme);
tb.addEventListener('click', () => { const t = root.dataset.theme === 'dark' ? 'light' : 'dark'; theme(t); try { localStorage.setItem('pg-theme', t); } catch {} });
mq.addEventListener('change', () => { if (!picked()) theme(mq.matches ? 'dark' : 'light'); });

/* Menu: the column as a sheet on narrow screens */
const mb = $('[data-menu]'), side = $('#side'), narrow = matchMedia('(max-width:1023px)');
const menu = (on, back) => { root.classList.toggle('menu-on', on); mb.setAttribute('aria-expanded', on); $('span', mb).textContent = on ? 'Close' : 'Menu'; $('.shell__main').inert = on; if (on) ($('[aria-current]', side) || $('a', side)).focus(); else if (back) mb.focus(); };
mb.addEventListener('click', () => menu(mb.getAttribute('aria-expanded') !== 'true', true));
$('[data-scrim]').addEventListener('click', () => menu(false, true));
narrow.addEventListener('change', () => { if (!narrow.matches) menu(false); });

/* search: in the bar on wide screens, over the bar behind its icon on the rest */
const q = $('#q'), fo = $('[data-find]'), bar = $('.nav');
const find = on => { bar.classList.toggle('finding', on); if (on) { menu(false); q.focus(); q.select(); } else if (fo.offsetParent) fo.focus(); };
fo.addEventListener('click', () => find(true)); $('[data-find-close]').addEventListener('click', () => find(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (root.classList.contains('menu-on')) menu(false, true); else if (bar.classList.contains('finding') && !q.value) find(false); }
  if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { e.preventDefault(); find(true); }
});

/* analytics: anonymous counts only, never what someone types into a blank */
const track = (path, title) => { try { window.goatcounter?.count?.({ path, title, event: true }); } catch {} };
const say = t => { const l = $('#live'); l.textContent = ''; setTimeout(() => l.textContent = t, 30); };
const note = t => { const n = $('#note'); n.textContent = t; n.classList.add('on'); clearTimeout(n.t); n.t = setTimeout(() => n.classList.remove('on'), 2600); say(t); };

/* copy */
async function put(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const t = document.createElement('textarea'), was = document.activeElement;
  t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(t); t.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch {} t.remove(); was?.focus?.({ preventScroll: true }); return ok;
}
async function copy(btn, text, done, message) {
  const ok = await put(text);
  if (!ok) { note('Copy didn’t work. Select the text and copy it yourself.'); return false; }
  btn.html ??= btn.innerHTML; btn.innerHTML = OK + `<span>${done}</span>`; btn.classList.add('done'); message ? note(message) : ($('#note').classList.remove('on'), say(done));
  clearTimeout(btn.t); btn.t = setTimeout(() => { btn.innerHTML = btn.html; btn.classList.remove('done'); }, 2000); return true;
}
const blanks = t => new Set([...t.matchAll(BLANK)].map(m => m[1])).size;

/* favourites, kept in this browser */
const KEY = 'prompt-gallery-saved';
const read = () => { try { const a = JSON.parse(localStorage.getItem(KEY)); return new Set(Array.isArray(a) ? a : []); } catch { return new Set(); } };
let saved = read();
const paint = () => { $$('[data-save]').forEach(b => b.setAttribute('aria-pressed', saved.has(b.dataset.save))); $$('[data-saved-n]').forEach(n => n.textContent = saved.size || ''); };
function toggle(slug) {
  saved = read(); saved.has(slug) ? saved.delete(slug) : saved.add(slug);
  try { localStorage.setItem(KEY, JSON.stringify([...saved])); } catch { note('This browser is blocking storage, so it can’t save prompts.'); saved = read(); paint(); return; }
  paint(); say(saved.has(slug) ? 'Saved' : 'Removed from saved');
}
addEventListener('storage', e => { if (e.key === KEY) { saved = read(); paint(); draw?.(); } });

/* a result image that fails to load */
function broken(img) {
  if (img.nextElementSibling?.classList.contains('broke')) return;
  img.classList.add('broken'); const link = img.closest('a.full'), d = document.createElement('div');
  d.className = 'broke'; d.innerHTML = 'The result didn’t load.<button type="button">Try again</button>'; (link || img).after(d); if (link) link.hidden = true;
  $('button', d).onclick = () => { d.remove(); if (link) link.hidden = false; img.classList.remove('broken'); const s = img.src, ss = img.srcset; img.srcset = ''; img.src = ''; img.srcset = ss; img.src = s; };
}
$$('main img').forEach(i => { i.addEventListener('error', () => i.getAttribute('src') && broken(i)); if (i.complete && !i.naturalWidth && i.currentSrc) broken(i); });

/* home: search and filters */
let draw;
if ($('#grid')) {
  const cards = $$('#grid .card').map(el => ({ el, slug: el.dataset.slug, cat: el.dataset.cat, tool: el.dataset.tool, hay: [DATA[el.dataset.slug].title, el.dataset.cat, el.dataset.tool, DATA[el.dataset.slug].prompt].join(' ').toLowerCase() }));
  const tool = $('#tool'), none = $('#none'), st = {};
  const load = () => { const p = new URLSearchParams(location.search); st.q = p.get('q') || ''; st.cat = p.get('category') || ''; st.tool = p.get('tool') || ''; st.saved = p.has('saved');
    if (!$$('[data-cat]').some(b => b.tagName === 'BUTTON' && b.dataset.cat === st.cat)) st.cat = '';
    q.value = st.q; if (tool) { tool.value = st.tool; if (tool.selectedIndex < 0) { tool.value = ''; st.tool = ''; } } else st.tool = ''; };
  const store = () => { const p = new URLSearchParams(); if (st.q) p.set('q', st.q); if (st.cat) p.set('category', st.cat); if (st.tool) p.set('tool', st.tool); if (st.saved) p.set('saved', '1'); history.replaceState(null, '', p.size ? '?' + p : location.pathname); };
  let t, last = '';
  draw = () => {
    const words = st.q.toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    for (const c of cards) { const on = (!st.cat || c.cat === st.cat) && (!st.tool || c.tool === st.tool) && (!st.saved || saved.has(c.slug)) && words.every(w => c.hay.includes(w)); c.el.hidden = !on; n += on; }
    $$('#cats button').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === st.cat));
    $$('[data-view]').forEach(a => (a.dataset.view === 'saved') === st.saved ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    $('#blank').textContent = st.saved ? 'Saved' : 'All'; $('#h1').textContent = st.saved ? 'Saved prompts' : 'All prompts';
    none.hidden = !!n;
    if (!n) {
      const mine = st.saved && !cards.some(c => saved.has(c.slug)), narrowed = st.cat || st.tool || st.saved;
      none.innerHTML = mine ? '<h2>Nothing saved yet</h2><p>Use the bookmark on any prompt to keep it here. It stays in this browser only.</p><button type="button" data-reset>Show all prompts</button>'
        : `<h2>No prompts match${st.q ? ' “' + esc(st.q) + '”' : ' these filters'}</h2><p>${st.q ? 'Try one broader word, such as “error”, “layout” or “notes”' + (narrowed ? ', or clear the filters.' : '.') : 'Try another category or AI tool.'}</p><button type="button" data-reset>Show all prompts</button>`;
    }
    clearTimeout(t); t = setTimeout(() => {
      say(n ? n + (n === 1 ? ' prompt' : ' prompts') : 'No prompts match');
      // Only short plain words are counted, so a pasted email or number is never sent.
      const term = st.q.toLowerCase().trim(); const all = words.length && !cards.some(c => words.every(w => c.hay.includes(w)));
      if (all && term !== last) { last = term; const clean = /^[\p{L}\p{M} -]{2,40}$/u.test(term); track('search-none/' + (clean ? term : 'other'), 'Search with no results'); }
    }, 1200);
  };
  const go = () => { store(); if (document.startViewTransition && !calm.matches) { const v = document.startViewTransition(draw); v.ready.catch(() => {}); v.finished.catch(() => {}); setTimeout(draw, 200); } else draw(); };
  q.addEventListener('input', () => { st.q = q.value.trim(); store(); draw(); });
  q.addEventListener('keydown', e => { if (e.key === 'Escape') { q.value = st.q = ''; store(); draw(); } });
  q.form.addEventListener('submit', e => { e.preventDefault(); q.blur(); });
  tool?.addEventListener('change', () => { st.tool = tool.value; go(); });
  $('#cats').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st.cat = b.dataset.cat; go(); } });
  $$('[data-view]').forEach(a => a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault();
    st.saved = a.dataset.view === 'saved'; st.cat = st.tool = st.q = q.value = ''; if (tool) tool.value = ''; if (narrow.matches) menu(false, true); scrollTo(0, 0); go(); }));
  $('[data-any]').addEventListener('click', () => { const c = cards[Math.floor(Math.random() * cards.length)]; location.href = $('a', c.el).href; });
  const key = $('[data-hero-copy]'); key.addEventListener('click', async () => { const p = DATA[key.dataset.heroCopy], n = blanks(p.prompt);
    if (await put(p.prompt)) { note(`Copied “${p.title}”.` + (n ? ` It has ${count(n)} to fill in.` : '')); track('copy/' + key.dataset.heroCopy, 'Copied: ' + p.title); } else note('Copy didn’t work. Open the prompt and select its text.'); });
  none.addEventListener('click', e => { if ('reset' in e.target.dataset) { Object.assign(st, { q: '', cat: '', tool: '', saved: false }); q.value = ''; if (tool) tool.value = ''; store(); draw(); q.focus(); } });
  addEventListener('pageshow', () => { saved = read(); paint(); load(); draw(); });
  load(); draw();
}

/* cards everywhere */
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.save) { toggle(b.dataset.save); if (draw && /[?&]saved=1/.test(location.search)) { draw(); if (!b.offsetParent) ($$('#grid .card:not([hidden]) a')[0] || $('#none button')).focus(); } }
  if (b.dataset.copy) { const p = DATA[b.dataset.copy], n = blanks(p.prompt); if (await copy(b, p.prompt, 'Copied', n && `Copied. It has ${count(n)} to fill in.`)) track('copy/' + b.dataset.copy, 'Copied: ' + p.title); }
});

/* prompt page: blanks */
const main = $('#copy');
if (main) {
  const slug = main.dataset.slug, { prompt, title } = DATA[slug], fields = $$('#fields textarea'), val = {};
  const left = () => { const n = fields.filter(f => !f.value.trim()).length; $('#left').textContent = n && fields.length ? count(n) + ' left' : ''; return n; };
  const grow = f => { if (!CSS.supports('field-sizing', 'content')) { f.style.height = 'auto'; f.style.height = f.scrollHeight + 2 + 'px'; } };
  const sync = f => { val[f.dataset.b] = f.value.trim(); $$(`#prompt mark`).forEach(m => { if (m.dataset.b === f.dataset.b) m.textContent = val[f.dataset.b] || f.dataset.b; }); grow(f); left(); };
  const glow = (f, on) => $$('#prompt mark').forEach(m => m.classList.toggle('on', on && m.dataset.b === f.dataset.b));
  fields.forEach(f => { f.addEventListener('input', () => sync(f)); f.addEventListener('focus', () => glow(f, true)); f.addEventListener('blur', () => glow(f, false)); });
  $('#prompt').addEventListener('click', e => { const m = e.target.closest('mark'); if (m && !String(getSelection())) fields.find(f => f.dataset.b === m.dataset.b)?.focus(); });
  addEventListener('pageshow', () => { fields.forEach(sync); saved = read(); paint(); });
  main.addEventListener('click', async () => {
    const n = left(), text = prompt.replace(BLANK, (m, b) => val[b] || m);
    if (await copy(main, text, 'Copied', n ? `Copied with ${count(n)} still empty.` : '')) track('copy/' + slug, 'Copied: ' + title);
  });
  $('#share').addEventListener('click', e => copy(e.currentTarget, $('link[rel=canonical]').href, 'Link copied'));
  // keep the panel beside a long result, without hiding its Copy button on short screens
  const panel = $('.in'), stick = () => panel.style.setProperty('--stick', Math.min(84, innerHeight - panel.offsetHeight - 24) + 'px');
  new ResizeObserver(stick).observe(panel); addEventListener('resize', stick);
  const res = $('#res'), more = $('#more'), small = matchMedia('(max-width:1023px)').matches;
  const fit = () => { if (!res || !small) return; res.classList.remove('cut'); more.hidden = res.scrollHeight <= 640; res.classList.toggle('cut', !more.hidden); more.setAttribute('aria-expanded', 'false'); more.textContent = 'Show all of it'; };
  more?.addEventListener('click', () => { const cut = res.classList.toggle('cut'); more.setAttribute('aria-expanded', !cut); more.textContent = cut ? 'Show all of it' : 'Show less'; if (cut) $('.res-col').scrollIntoView({ block: 'start' }); });
  $$('[data-show]').forEach(b => b.addEventListener('click', () => { const pv = b.dataset.show === 'pv'; $('#pv').hidden = !pv; $('#ans').hidden = pv; $('#said').hidden = !pv; $$('[data-show]').forEach(x => x.setAttribute('aria-pressed', x === b)); fit(); }));
  fit();
}
paint();
})();
