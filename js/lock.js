/* =========================================================
   Colour lock (trial) — Samsung Internet's forced dark mode
   repaints DOM colours (backgrounds, text, borders, images)
   but leaves <canvas> pixels alone. With ?lock=1 the hero
   artwork, hero text and header are painted on canvases so
   their colours cannot be changed. Off for everyone else.
   ========================================================= */
(() => {
  'use strict';
  if (new URLSearchParams(location.search).get('lock') !== '1') return;

  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const dpr = () => Math.min(window.devicePixelRatio || 1, 3);
  const cv = cls => { const c = document.createElement('canvas'); c.className = 'pl-c ' + cls; c.setAttribute('aria-hidden', 'true'); return c; };
  const WHITE = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAADklEQVR4nGP4DwYMEAoAU7oL9ZisIGcAAAAASUVORK5CYII=';

  document.documentElement.classList.add('pl');
  const style = document.createElement('style');
  style.textContent = `
.pl-c{position:absolute;display:block;pointer-events:none;letter-spacing:normal;word-spacing:normal;text-transform:none}
.pl-layer{inset:0;width:100%;height:100%}
.pl-box{z-index:-1}
.pl-text{z-index:3}
canvas.pl-img{display:block;max-width:100%;height:auto}
.pl .header{background:none}
.pl-hbg{inset:0;width:100%;height:100%;z-index:-1;opacity:0;transition:opacity .4s}
.pl .header.is-solid .pl-hbg{opacity:1}
.pl .menu-btn i,.pl .menu-btn i::before,.pl .menu-btn i::after{background-color:transparent;background-image:url(${WHITE})}
.pl .menu-open .menu-btn i{background-image:none}
.pl .lang button,.pl .hero__more{transition:none}
`;
  document.head.appendChild(style);

  /* ---- artwork layers: CSS background image → canvas (only the painted part of each image) ---- */
  const PAINTED = {            // [x0, y0, x1, y1] of the non-transparent pixels in assets/kv/*.png
    '01_grid': [0, 0, 1536, 494], '02_glow': [173, 0, 1536, 287],
    '10_line1': [7, 432, 2809, 539], '11_line2': [7, 460, 2809, 568], '12_line3': [7, 488, 2809, 595],
    '20_wave1': [7, 530, 2808, 896], '21_wave2': [7, 619, 2808, 896], '22_wave3': [7, 716, 2808, 896], '23_wave4': [7, 803, 2808, 896]
  };
  function layer(el, scale) {
    const m = /url\(["']?(.*?)["']?\)/.exec(getComputedStyle(el).backgroundImage);
    if (!m) return;
    const im = new Image();
    im.onload = () => {
      const W = im.naturalWidth, H = im.naturalHeight;
      const key = (/([^\/]+)\.png/.exec(m[1]) || [])[1], p = PAINTED[key];
      const x0 = p ? Math.max(0, p[0] - 2) : 0, y0 = p ? Math.max(0, p[1] - 2) : 0;
      const x1 = p ? Math.min(W, p[2] + 2) : W, y1 = p ? Math.min(H, p[3] + 2) : H;
      const c = cv('pl-layer');
      c.width = Math.max(1, Math.round((x1 - x0) * scale)); c.height = Math.max(1, Math.round((y1 - y0) * scale));
      c.getContext('2d').drawImage(im, x0, y0, x1 - x0, y1 - y0, 0, 0, c.width, c.height);
      Object.assign(c.style, { inset: 'auto', left: x0 / W * 100 + '%', top: y0 / H * 100 + '%', width: (x1 - x0) / W * 100 + '%', height: (y1 - y0) / H * 100 + '%' });
      el.appendChild(c);
      el.style.backgroundImage = 'none';
    };
    im.src = m[1];
  }

  /* ---- <img> → <canvas> with the same classes ---- */
  const images = [];
  function image(img) {
    const go = () => {
      const c = document.createElement('canvas');
      c.className = img.className + ' pl-img';
      c.setAttribute('role', 'img'); c.setAttribute('aria-label', img.alt || '');
      const r = img.getBoundingClientRect();
      c._src = img; c._ratio = r.width && r.height ? r.height / r.width : (img.naturalHeight || 1) / (img.naturalWidth || 1);
      c.width = 300; c.height = Math.round(300 * c._ratio);
      c.style.aspectRatio = `1 / ${c._ratio}`;
      img.replaceWith(c);
      images.push(c); drawImage(c);
    };
    if (img.complete && img.naturalWidth) go(); else img.addEventListener('load', go, { once: true });
  }
  function drawImage(c) {
    const w = c.getBoundingClientRect().width || c.offsetWidth; if (!w) return;
    const k = dpr(), W = Math.round(w * k), H = Math.round(w * k * c._ratio);
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    const ctx = c.getContext('2d'); ctx.clearRect(0, 0, W, H); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(c._src, 0, 0, W, H);
  }

  /* ---- box: background colour + border → canvas under the content ---- */
  const boxes = new Set();
  function shiftOf(el) {      // translation applied by transforms on el and its ancestors
    let x = 0, y = 0;
    for (let a = el; a && a.nodeType === 1; a = a.parentElement) {
      const t = getComputedStyle(a).transform;
      if (t && t !== 'none') { const m = new DOMMatrixReadOnly(t); x += m.m41; y += m.m42; }
    }
    return { x, y };
  }
  function box(el) {
    if (!el.isConnected) { boxes.delete(el); return; }
    let c = el._plb;
    if (c) { el.style.removeProperty('background'); el.style.removeProperty('border-color'); }
    const cs = getComputedStyle(el);
    const bg = cs.backgroundColor, bw = parseFloat(cs.borderTopWidth) || 0, bc = cs.borderTopColor;
    const rad = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map(p => cs['border' + p + 'Radius']);
    let w = parseFloat(cs.width), h = parseFloat(cs.height);
    if (isNaN(w) || isNaN(h)) { w = el.offsetWidth; h = el.offsetHeight; }
    else if (cs.boxSizing !== 'border-box') {
      w += parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth);
      h += parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
    }
    if (!c) {
      c = el._plb = cv('pl-box');
      if (cs.position === 'static') el.style.position = 'relative';
      el.style.isolation = 'isolate';
      el.insertBefore(c, el.firstChild);
    }
    el.style.background = 'none'; el.style.borderColor = 'transparent';
    if (!w || !h) return;
    const z = window.devicePixelRatio || 1, k = Math.min(z, 4);
    const R = el.getBoundingClientRect(), sh = shiftOf(el), x = R.left - sh.x + scrollX, y = R.top - sh.y + scrollY;
    const snap = v => Math.round(v * z) / z;
    const L = snap(x), T = snap(y), W = Math.max(1 / z, snap(x + w) - L), H = Math.max(1 / z, snap(y + h) - T);
    c.width = Math.max(1, Math.round(W * k)); c.height = Math.max(1, Math.round(H * k));
    Object.assign(c.style, { left: L - x - (parseFloat(cs.borderLeftWidth) || 0) + 'px', top: T - y - bw + 'px', width: c.width / k + 'px', height: c.height / k + 'px' });
    const ctx = c.getContext('2d');
    ctx.setTransform(k, 0, 0, k, 0, 0); ctx.clearRect(0, 0, W, H);
    const r = rad.map(v => { const n = parseFloat(v) || 0; return Math.min(/%/.test(v) ? n / 100 * Math.min(W, H) : n, W / 2, H / 2); });
    ctx.beginPath(); ctx.roundRect(0, 0, W, H, r); ctx.fillStyle = bg; ctx.fill();
    if (bw > 0) {
      ctx.beginPath(); ctx.roundRect(bw / 2, bw / 2, W - bw, H - bw, r.map(v => Math.max(0, v - bw / 2)));
      ctx.lineWidth = bw; ctx.strokeStyle = bc; ctx.stroke();
    }
  }

  /* ---- text: every text node under `root` is redrawn on a canvas at its own position ---- */
  const PAD = 48, FAR = 6000;
  const roots = new Set();
  const range = document.createRange();
  // layout rounds font ascent/descent at device resolution; measure the same way
  const mctx = document.createElement('canvas').getContext('2d'), mcache = new Map();
  function metrics(cs) {
    const z = window.devicePixelRatio || 1, px = parseFloat(cs.fontSize) * z;
    const f = `${cs.fontStyle} ${cs.fontWeight} ${px}px ${cs.fontFamily}`;
    let m = mcache.get(f);
    if (!m) { mctx.font = f; const t = mctx.measureText('Hg'); m = { asc: Math.round(t.fontBoundingBoxAscent) / z, desc: Math.round(t.fontBoundingBoxDescent) / z }; mcache.set(f, m); }
    return m;
  }
  function shadowsOf(str) {
    const out = [], re = /(rgba?\([^)]+\)|#[0-9a-f]+)\s+(-?[\d.]+)px\s+(-?[\d.]+)px(?:\s+([\d.]+)px)?/gi;
    for (let m; (m = re.exec(str || ''));) out.push({ color: m[1], x: +m[2], y: +m[3], blur: +(m[4] || 0) });
    return out;
  }
  function mirror(root) {
    if (!root.isConnected) { roots.delete(root); return; }
    let c = root._plt;
    if (!c) {
      c = root._plt = cv('pl-text');
      if (getComputedStyle(root).position === 'static') root.style.position = 'relative';
      root.appendChild(c);
      root.style.webkitTextFillColor = 'transparent';
    }
    const w = root.offsetWidth, h = root.offsetHeight;
    if (!w || !h) return;
    const z = window.devicePixelRatio || 1, k = Math.min(z, 4), R = root.getBoundingClientRect();
    const ox = R.left + root.clientLeft, oy = R.top + root.clientTop;
    // where the root sits in the document before transforms; the canvas origin is snapped to a device pixel there
    const sh = shiftOf(root), dx = ox - sh.x + scrollX, dy = oy - sh.y + scrollY;
    const cx = Math.round((dx - PAD) * z) / z, cy = Math.round((dy - PAD) * z) / z;
    c.width = Math.ceil((w + 2 * PAD) * k); c.height = Math.ceil((h + 2 * PAD) * k);
    Object.assign(c.style, { left: cx - dx + 'px', top: cy - dy + 'px', width: c.width / k + 'px', height: c.height / k + 'px' });
    const ctx = c.getContext('2d');
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.textBaseline = 'alphabetic';

    const items = [];
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = tw.nextNode());) {
      const s = n.nodeValue;
      if (!/\S/.test(s)) continue;
      const el = n.parentElement, cs = getComputedStyle(el);
      if (cs.visibility === 'hidden') continue;
      if (el._pls === undefined) { el._pls = cs.textShadow === 'none' ? '' : cs.textShadow; if (el._pls) el.style.textShadow = 'none'; }
      const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const ls = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
      const up = cs.textTransform === 'uppercase';
      let alpha = 1;
      for (let a = el; a && a !== root; a = a.parentElement) alpha *= parseFloat(getComputedStyle(a).opacity);
      const shadows = shadowsOf(el._pls);
      const { asc, desc } = metrics(cs);
      const add = (t, r) => {
        // layout snaps the top of a text box to a device pixel, then adds the (whole-pixel) ascent
        const top = dy + (r.top - oy) + (r.height - (asc + desc)) / 2;
        items.push({ t, font, ls, color: cs.color, alpha, sh: shadows, x: dx + (r.left - ox) - cx, y: Math.round(top * z) / z + asc - cy });
      };
      const re = /\S+/g;
      for (let m; (m = re.exec(s));) {
        const word = up ? m[0].toUpperCase() : m[0];
        range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
        const rs = range.getClientRects();
        if (rs.length === 1) add(word, rs[0]);
        else for (let i = 0; i < m[0].length; i++) {      // a word split across lines: place it letter by letter
          range.setStart(n, m.index + i); range.setEnd(n, m.index + i + 1);
          const r = range.getClientRects()[0];
          if (r && r.width) add(word[i], r);
        }
      }
    }
    // shadows first (drawn alone by pushing the glyphs far off canvas), then the glyphs
    for (const it of items) {
      ctx.font = it.font; ctx.letterSpacing = it.ls;
      for (let i = it.sh.length - 1; i >= 0; i--) {
        const s = it.sh[i];
        ctx.save();
        ctx.globalAlpha = it.alpha; ctx.fillStyle = '#000';
        ctx.shadowColor = s.color; ctx.shadowBlur = s.blur * k;
        ctx.shadowOffsetX = (s.x - FAR) * k; ctx.shadowOffsetY = s.y * k;
        ctx.fillText(it.t, it.x + FAR, it.y);
        ctx.restore();
      }
    }
    for (const it of items) {
      ctx.font = it.font; ctx.letterSpacing = it.ls;
      ctx.globalAlpha = it.alpha; ctx.fillStyle = it.color;
      ctx.fillText(it.t, it.x, it.y);
    }
    ctx.globalAlpha = 1;
  }

  /* ---- wiring ---- */
  let raf = 0;
  const refresh = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; images.forEach(drawImage); boxes.forEach(box); roots.forEach(mirror); }); };

  function init() {
    // hero artwork (the paper-coloured cut at the bottom stays DOM so it follows the section below it)
    $$('.kv__l, .kv__w:not(.w-cut)').forEach(el => layer(el, el.matches('.kv__bg, .kv__glow') ? .5 : 1));
    $$('.hero__logos').forEach(image);

    // header: solid backdrop, brand, language switch, progress bar
    const header = document.getElementById('header');
    if (header) {
      const b = cv('pl-hbg'); b.width = b.height = 1;
      const x = b.getContext('2d'); x.fillStyle = 'rgba(7, 46, 38, .92)'; x.fillRect(0, 0, 1, 1);
      header.insertBefore(b, header.firstChild);
    }
    $$('.hero__rule, .hero__more, .lang, .lang button, .progress').forEach(el => boxes.add(el));
    $$('.hero__eyebrow, .hero__title .grp, .hero__meta, .hero__cta, .header__brand, .lang').forEach(el => roots.add(el));
    refresh();
    setTimeout(refresh, 2600);     // once more when the entrance transition has settled

    addEventListener('resize', refresh);
    if (document.fonts) {
      document.fonts.ready.then(() => { mcache.clear(); refresh(); });
      document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', () => { mcache.clear(); refresh(); });
    }
    const mo = new MutationObserver(list => {
      if (list.some(m => m.type !== 'childList' || [...m.addedNodes, ...m.removedNodes].some(n => !(n.classList && n.classList.contains('pl-c'))))) refresh();
    });
    $$('.hero__inner, .header').forEach(el => mo.observe(el, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-pressed'] }));
  }
  if (document.readyState === 'complete') init(); else addEventListener('load', init);
})();
