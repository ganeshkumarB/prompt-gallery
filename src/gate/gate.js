/* The way between the worlds and the sites. Clouds close, the page changes behind them, the same clouds part on the other side.
   One copy lives in each site; this one (worlds repo, docs/gate/) is the original. Load it early in <head>, not deferred:
     <script src="gate/gate.js" data-world="2"></script>      0 worlds · 1 Portfolio · 2 Kalai Kit · 3 Mascot Gallery · 4 Prompt Gallery
   Links stay plain links: without this script, with a modifier key, or when motion is reduced, they simply open. */
(function () {
  if (window.top !== window) return;
  var D = document, R = D.documentElement, me = D.currentScript, base = me.src.replace(/[^\/]*$/, ''), here = +me.dataset.world || 0;
  var HOME = 'https://ganeshuxcraft.in/', SITES = [['https://gallery.ganeshuxcraft.in/', 2], ['https://prompts.ganeshuxcraft.in/', 4], ['https://ganeshkumarb.github.io/mascot-gallery/', 3], [HOME + 'mascots/', 3], [HOME, 1]];
  var NAME = ['the worlds', 'Portfolio', 'Kalai Kit', 'Mascot Gallery', 'Prompt Gallery', 'Portfolio'];
  var SKY = [['#93bdf3', '#e6effb'], ['#93bdf3', '#e6effb'], ['#c4bbf6', '#fcebf2'], ['#ffc6ae', '#fff2df'], ['#a5dacd', '#f7f8e6'], ['#f3b6c4', '#fff0e2']], NIGHT = ['#1b2250', '#48508c'];
  var store = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* storage off */ } } };
  function calm() {
    var own = null; try { own = here ? null : localStorage.getItem('worlds:motion'); } catch (e) { /* storage off */ }
    return own ? own === 'off' : matchMedia('(prefers-reduced-motion: reduce)').matches || R.classList.contains('reduce-motion');
  }
  /* which world an address belongs to: 0 for the worlds page itself, -1 for anywhere else */
  function worldOf(url) {
    for (var i = 0; i < SITES.length; i++) if (url.indexOf(SITES[i][0]) === 0) {
      var rest = url.slice(SITES[i][0].length);
      if (SITES[i][0] === HOME) { if (/^(index\.html)?(\?[^#]*)?$/.test(rest)) return 0; if (/^assets\/|\.(pdf|zip)([?#]|$)/.test(rest)) return -1; if (/#process$/.test(rest)) return 5; }
      return SITES[i][1];
    }
    return -1;
  }

  // ---------- the clouds ----------
  var css = '.gate{all:initial;position:fixed;inset:0;width:100vw;height:100vh;height:100lvh;max-width:none;max-height:none;margin:0;padding:0;border:0;overflow:hidden;background:none;z-index:2147483647;display:block;contain:strict;cursor:progress}' +
    '.gate.is-off{pointer-events:none}.gate i{position:absolute;display:block;background:center/100% 100% no-repeat;will-change:transform}.gate .gate__sky{inset:0;background:linear-gradient(var(--a),var(--b));will-change:opacity}' +
    '.gate.is-night i:not(.gate__sky){filter:brightness(.56) sepia(.35) hue-rotate(195deg) saturate(1.7)}' +
    '.gate p{all:initial;position:absolute;left:0;right:0;top:50%;translate:0 -50%;text-align:center;font:600 19px/1.4 system-ui,sans-serif;color:#10264f;opacity:0;transition:opacity .3s}.gate.is-slow p{opacity:1}' +
    '@media(forced-colors:active){.gate p{background:Canvas;color:CanvasText}}@media print{.gate{display:none}}';
  var el = null, puffs = [], sky = null, pics = null;
  function load() { return pics || (pics = Promise.all(['a', 'b'].map(function (k) { var m = new Image(); m.src = base + 'cloud-' + k + '.webp'; return m.decode ? m.decode().catch(function () {}) : Promise.resolve(); }))); }
  function build(w, night) {
    drop(); if (!D.getElementById('gate-css')) { var st = D.createElement('style'); st.id = 'gate-css'; st.textContent = css; (D.head || R).appendChild(st); }
    load(); el = D.createElement('div'); el.className = 'gate' + (night ? ' is-night' : ''); var c = night ? NIGHT : SKY[w] || SKY[1]; el.style.setProperty('--a', c[0]); el.style.setProperty('--b', c[1]);
    sky = D.createElement('i'); sky.className = 'gate__sky'; el.appendChild(sky); puffs = [];
    var W = innerWidth, H = innerHeight, tall = H > W, rows = tall ? 8 : 6, wide = tall ? Math.max(W * 1.25, H * .52) : Math.max(W * .62, H * .9), high = wide * .46;
    for (var r = 0; r < rows; r++) for (var s = -1; s < 2; s += 2) {
      var i = D.createElement('i'), n = r * 2 + (s > 0), k = .88 + (n * 7 % 5) * .07, x = W / 2 + s * (wide * (.20 + (n * 3 % 4) * .07)) - wide * k / 2, y = (r + .5 + (s > 0 ? .32 : -.12)) / rows * H - high * k / 2;
      i.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + wide * k + 'px;height:' + high * k + 'px;scale:' + (n % 3 ? 1 : -1) + ' 1;background-image:url("' + base + 'cloud-' + (n % 2 ? 'a' : 'b') + '.webp")';
      el.appendChild(i); puffs.push({ i: i, off: s < 0 ? -(x + wide * k) - 40 : W - x + 40, wait: (n * 5 % 7) * 22 });
    }
    R.appendChild(el); return el;
  }
  function drop() { if (el) { el.remove(); el = null; } clearTimeout(slow); clearTimeout(stuck); }
  function move(open, ms) {   // open: true parts them, false brings them together
    var a = [sky.animate(open ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 0, offset: .45 }, { opacity: 1 }], { duration: ms * (open ? .55 : 1), easing: 'ease-in-out', fill: 'both' })];
    puffs.forEach(function (p) { var far = 'translateX(' + p.off + 'px)', near = 'translateX(0)'; a.push(p.i.animate([{ transform: open ? near : far }, { transform: open ? far : near }], { duration: ms, delay: p.wait, easing: open ? 'cubic-bezier(.55,.05,.35,1)' : 'cubic-bezier(.3,.6,.25,1)', fill: 'both' })); });
    return Promise.all(a.map(function (x) { return x.finished; })).catch(function () {});
  }
  var opening = false;
  function open(ms) { if (!el || opening) return Promise.resolve(); opening = true; el.classList.add('is-off'); el.classList.remove('is-slow'); clearTimeout(slow); var p = el.querySelector('p'); if (p) p.remove(); return move(true, ms || 1050).then(function () { opening = false; drop(); }); }

  // ---------- leaving ----------
  var going = null, slow = 0, stuck = 0;
  function away() {   // the clouds are shut: change the page
    if (!going || going.sent) return; going.sent = true; var g = going, p = D.createElement('p'); p.setAttribute('role', 'status'); if (el) el.appendChild(p);
    slow = setTimeout(function () { if (el) { p.textContent = 'Opening ' + NAME[g.w]; el.classList.add('is-slow'); } }, 900);
    stuck = setTimeout(back, 12000);   // the next page never came: give this one back
    location.href = g.url;
  }
  function back() { going = null; if (api.onback) api.onback(); open(700); }
  function top() { if (el && el.showPopover && D.querySelector('dialog[open]')) { el.popover = 'manual'; try { el.showPopover(); } catch (e) { /* stays below the dialog */ } } }
  function shut(w, night, quick) { build(w, night); top(); return quick ? el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 170, fill: 'both' }).finished : load().then(function () { return el && move(false, 620); }); }
  function fetchSoon(url) {
    var S = window.HTMLScriptElement, s;
    if (S && S.supports && S.supports('speculationrules')) { s = D.createElement('script'); s.type = 'speculationrules'; s.textContent = JSON.stringify({ prefetch: [{ source: 'list', urls: [url] }] }); }
    else { s = D.createElement('link'); s.rel = 'prefetch'; s.href = url; }
    D.head.appendChild(s);
  }
  function leave(href, w) {
    var u = new URL(href), still = calm(), night = !!(api.night && api.night());
    if (w === 0) { u.searchParams.set('w', store.get('gate:w') || here || 1); if (!still) u.searchParams.set('back', '1'); }
    else if (!still) u.searchParams.set('from', 'w' + w + (night ? 'n' : ''));
    if (still) { location.href = u.href; return; }
    going = { url: u.href, w: w, t: performance.now() }; fetchSoon(u.href); load();
    var done = function () { if (going && !going.sent) shut(w || +store.get('gate:w') || here, night, true).then(away, away); };
    if (api.onleave && api.onleave(done, w)) return;
    shut(w || +store.get('gate:w') || here, night).then(away, away);
  }
  D.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.hasAttribute('download') || a.target && a.target !== '_self') return;
    var w = worldOf(a.href); if (w < 0 || w === here || w === 5 && here === 1) return;
    e.preventDefault(); if (going) return away(); leave(a.href, w);
  });
  addEventListener('pointerdown', function () { if (going && !going.sent && performance.now() - going.t > 250) { if (!el) build(going.w || here, false); away(); } }, true);   // in a hurry: go now
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && going) { e.preventDefault(); e.stopPropagation(); if (going.sent) window.stop(); back(); } }, true);
  addEventListener('pageshow', function (e) { if (e.persisted && (going || el)) { opening = false; if (el) { el.getAnimations({ subtree: true }).forEach(function (x) { x.cancel(); }); } back(); } });   // the browser's Back button brought this page back as it was left

  // ---------- arriving ----------
  var api = window.gate = { open: open, leave: leave, worldOf: worldOf, get going() { return !!going; } };
  if (here) {
    var q = new URLSearchParams(location.search), f = /^w([1-5])(n?)$/.exec(q.get('from') || '');
    if (f) {
      store.set('gate:w', f[1]); q.delete('from'); var s = q.toString();
      try { history.replaceState(history.state, '', location.pathname + (s ? '?' + s : '') + location.hash); } catch (e) { /* the address keeps its extra word */ }
      if (!calm()) {
        build(+f[1], !!f[2]);
        var ready = new Promise(function (r) { D.readyState === 'loading' ? D.addEventListener('DOMContentLoaded', r) : r(); });
        Promise.race([Promise.all([ready, load()]), new Promise(function (r) { setTimeout(r, 1800); })]).then(function () { setTimeout(function () { requestAnimationFrame(function () { open(); }); }, 140); });
      }
    }
  } else if (/[?&]back=1/.test(location.search) && !calm()) {   // coming back out: keep the clouds up until the worlds page has drawn its own
    build(Math.min(5, Math.max(1, +new URLSearchParams(location.search).get('w') || 1)), false); el.classList.add('is-off'); setTimeout(fade, 900);
  }
  function fade() { if (el && !going) { var x = el; x.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, fill: 'both' }).finished.then(function () { if (el === x) drop(); }); } }
  api.fade = fade;
})();
