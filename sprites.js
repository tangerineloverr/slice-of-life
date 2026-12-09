'use strict';
/* 인생피자 · Slice of Life — original pixel art, drawn in code.
   Every sprite is a tiny string map; every scene is drawn pixel by pixel. */

const PX = (() => {

/* ---------- helpers ---------- */
function hash(x, y, s = 0) {
  let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = (h ^ (h >>> 13)) * 1274126177 | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function vnoise(x, y, s = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function rng(seed) {
  let t = seed >>> 0;
  return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
}
function strSeed(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }
function hex(c) { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function rect(ctx, x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }

/* ---------- sprite maps ---------- */
const SPRITES = {
  mushroom: { pal: { o: '#6b4423', c: '#c9976a', C: '#e2b98c', g: '#7a5236', s: '#f4e6c8' }, rows: [
    '..ooo..', '.oCCco.', 'oCCccco', 'ogsgsgo', '..oso..', '..oso..', '..ooo..'] },
  basil: { pal: { g: '#3f9a3a', G: '#2b6a2a', h: '#79c25a' }, rows: [
    '....gG', '..ghgG', '.ghgGg', 'ghgGg.', 'gGgg..', 'G.....'] },
  pepper: { pal: { G: '#3d8f34', g: '#6cc04f' }, rows: [
    '.GgGgG.', 'Gg...gG', 'G.....g', 'g.....G', 'G.....g', 'gG...Gg', '.GgGgG.'] },
  olive: { pal: { k: '#2c2a33', h: '#6a6676' }, rows: [
    '.kkk.', 'khkkk', 'kk.kk', 'kkkkk', '.kkk.'] },
  tomato: { pal: { r: '#b22b24', R: '#e8584a', y: '#f5c542', p: '#f7a39a' }, rows: [
    '..rrr..', '.rRRRr.', 'rRyRyRr', 'rRRpRRr', 'rRyRyRr', '.rRRRr.', '..rrr..'] },
  spinach: { pal: { g: '#2f6b4a', G: '#1f4d35', h: '#4f9a6c' }, rows: [
    '.gg...', 'ghgg..', 'gghgg.', '.gghgG', '..gGgG', '....GG'] },
  onion: { pal: { p: '#b47ab8', P: '#e9d2ec' }, rows: [
    '.ppppp.', 'pP...Pp', 'p.....p', 'p.....p', 'pP...Pp', '.ppppp.'] },
  meatball: { pal: { b: '#7a4425', B: '#a5683d', d: '#4f2a16' }, rows: [
    '.bbb.', 'bBbbb', 'bbbBb', 'dbBbd', '.ddd.'] },
  corn: { pal: { y: '#f2c12e', Y: '#fde98a' }, rows: [
    'Yy.Y', 'yYyy', '.yYy', 'Yy..'] },
  pineapple: { pal: { p: '#e9b93b', P: '#fde28a', o: '#b58424' }, rows: [
    'oooooo', 'PpPpPo', '.PpPp.', '..Pp..'] },
  pepperoni: { pal: { m: '#b73a2f', M: '#8a2620', h: '#d9594c' }, rows: [
    '.mmmm.', 'mhmMmm', 'mmmmMm', 'mMmmmm', 'mmmMmm', '.mmmm.'] },
  shrimp: { pal: { o: '#e8754f', O: '#fbb59a', t: '#c9502e' }, rows: [
    '.ooo..', 'oOOOo.', 'o...Oo', 't...Oo', '..oOo.', '..oo..'] },
  /* UI icons */
  slice: { pal: { B: '#c98a3a', y: '#f6cf5b', R: '#c8322a' }, rows: [
    'BBBBBBBB', '.yyRyyy.', '.yyyyRy.', '..yRyy..', '..yyyy..', '...yR...', '...yy...', '........'] },
  dough: { pal: { D: '#c98a3a', d: '#f0d49c' }, rows: [
    '.DDDDD.', 'DdddddD', 'DdddddD', 'DdddddD', 'DdddddD', 'DdddddD', '.DDDDD.'] },
  ring: { pal: { k: '#c98a3a', K: '#f2c06a' }, rows: [
    '.kkkkk.', 'kKkkkKk', 'kk...kk', 'kk...kk', 'kk...kk', 'kKkkkKk', '.kkkkk.'] },
  cheese: { pal: { c: '#f4c84a', C: '#fde59a', h: '#d9a52e' }, rows: [
    '....ccc', '..ccCcc', 'ccChccC', 'cccccCc', 'ccccccc'] },
  flame: { pal: { f: '#e2562b', F: '#f59a3b', y: '#ffe07a' }, rows: [
    '..f..', '.fFf.', '.fFf.', 'fFyFf', 'fFyFf', 'fyyyf', '.fff.'] },
  slip: { pal: { p: '#fbf0d9', l: '#c9b08a', r: '#c2493a', k: '#5a3a22' }, rows: [
    'kkkkkk', 'krrrrk', 'kppppk', 'kllllk', 'kppppk', 'klllpk', 'kppppk', 'kkkkkk'] },
  heart: { pal: { h: '#e0607a', H: '#f7a3b5' }, rows: [
    '.hh.hh.', 'hHhhhhh', 'hhhhhhh', '.hhhhh.', '..hhh..', '...h...'] },
  curtain: { pal: { r: '#c2493a', R: '#a33a2e', w: '#f6e9d2', k: '#2a1a10', d: '#23160f' }, rows: [
    'kkkkkkkkkkkkkkkk', 'rrrr.rrrr.rrrr.d', 'rrrr.rrrr.rrrr.d', 'rrrr.rwwr.rrrr.d', 'rrrr.wrrw.rrrr.d',
    'rrrr.rwwr.rrrr.d', 'rrrr.rrrr.rrrr.d', 'rrrr.rrrr.rrrr.d', 'RRRR.RRRR.RRRR.d', 'dddd.dddd.dddd.d',
    'dddddddddddddddd', 'dddddddddddddddd', 'dddddddddddddddd', 'dddddddddddddddd', 'dddddddddddddddd', 'dddddddddddddddd'] },
};

function spriteCanvas(name, palOverride) {
  const s = SPRITES[name];
  const rows = s.rows, h = rows.length, w = Math.max(...rows.map(r => r.length));
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  const pal = Object.assign({}, s.pal, palOverride || {});
  rows.forEach((row, y) => [...row].forEach((ch, x) => { if (pal[ch]) rect(ctx, x, y, 1, 1, pal[ch]); }));
  return c;
}
const spriteCache = {};
function sprite(name, pal) {
  const key = name + JSON.stringify(pal || {});
  return spriteCache[key] || (spriteCache[key] = spriteCanvas(name, pal));
}
function iconURL(name, pal, scale = 4) {
  const s = sprite(name, pal);
  const c = document.createElement('canvas'); c.width = s.width * scale; c.height = s.height * scale;
  const ctx = c.getContext('2d'); ctx.imageSmoothingEnabled = false;
  ctx.drawImage(s, 0, 0, c.width, c.height);
  return c.toDataURL();
}

/* ---------- palettes for pizza parts ---------- */
const CRUST = {
  plain:  { base: '#d9a05a', light: '#efc27f', dark: '#a8702f', spot: '#8a5524', w: 7 },
  future: { base: '#e3a93f', light: '#f9d47a', dark: '#b07b22', spot: '#8a5524', w: 9 },
  people: { base: '#b678a8', light: '#dba6cf', dark: '#8a4f80', spot: '#6e3a64', w: 9 },
  self:   { base: '#ecc87e', light: '#fff0b8', dark: '#c09348', spot: '#f6e7b0', w: 9 },
};
const CHEESE = {
  courage: { c: '#f4c84a', h: '#fde59a' },
  self:    { c: '#fbf1d6', h: '#ffffff' },
  kind:    { c: '#f7d98a', h: '#fff1c4', dot: '#f0a248' },
};

/* ---------- pizza ---------- */
const P = { S: 120, C: 60, R: 50 };
/* layers: { sauce:bool, crust:'plain'|..., cheese:null|key, toppings:[{id, sprite}], baked:bool } */
function renderPizza(layers) {
  const { S, C, R } = P;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const ctx = cv.getContext('2d');
  const img = ctx.createImageData(S, S), d = img.data;
  const crust = CRUST[layers.crust] || CRUST.plain;
  const RIN = R - crust.w;
  const cb = hex(crust.base), cl = hex(crust.light), cd = hex(crust.dark), cs = hex(crust.spot);
  const dough = hex('#f0d49c'), sauce = hex('#c9452f'), sauceD = hex('#a83320'), sauceL = hex('#df6443');
  const outline = hex('#5e3a1e');
  const ch = layers.cheese ? CHEESE[layers.cheese] : null;
  const chc = ch && hex(ch.c), chh = ch && hex(ch.h), chd = ch && ch.dot && hex(ch.dot);
  const brown = hex('#c98a3a');
  const darken = (c, k) => c.map(v => Math.round(v * k));
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = x + 0.5 - C, dy = y + 0.5 - C, r = Math.hypot(dx, dy);
    if (r > R) continue;
    let col;
    if (r > R - 1.1) col = outline;
    else if (r > RIN) {
      const shade = (-dx - dy) / (r * 1.414);
      const bump = vnoise(Math.atan2(dy, dx) * 6 + 10, r * 0.4, 3);
      col = shade + (bump - 0.5) * 0.5 > 0.35 ? cl : shade + (bump - 0.5) * 0.5 < -0.4 ? cd : cb;
      if (hash(x, y, 7) < 0.05) col = cs;
      if (r < RIN + 1.1) col = cd;
      if (layers.baked) col = darken(col, 0.9);
    } else {
      col = dough;
      const edge = RIN - 1.5 + (vnoise(Math.atan2(dy, dx) * 5 + 3, 1, 9) - 0.5) * 2;
      if (layers.sauce && r < edge) {
        const hh = hash(x, y, 11);
        col = hh < 0.08 ? sauceD : hh > 0.94 ? sauceL : sauce;
        if (layers.baked) col = darken(col, 0.93);
      }
      if (ch && r < RIN - 2.5) {
        const n = vnoise(x / 4.2, y / 4.2, 21) * 0.75 + vnoise(x / 1.8, y / 1.8, 22) * 0.25;
        if (n > 0.42) {
          col = n > 0.68 ? chh : chc;
          if (chd && hash(x, y, 5) < 0.04) col = chd;
          if (layers.baked && hash(x, y, 13) < 0.07) col = brown;
        }
      }
    }
    const i = (y * S + x) * 4; d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  // toppings
  const tops = layers.toppings || [];
  const per = tops.length ? Math.max(2, Math.min(5, Math.floor(16 / tops.length))) : 0;
  const placed = [];
  tops.forEach(t => {
    const rand = rng(strSeed(t.id));
    const sp = sprite(t.sprite);
    let n = 0, tries = 0;
    while (n < per && tries < 300) {
      tries++;
      const a = rand() * Math.PI * 2, rr = Math.sqrt(rand()) * (RIN - 9);
      const px = Math.round(C + Math.cos(a) * rr), py = Math.round(C + Math.sin(a) * rr);
      if (placed.some(p => Math.hypot(p[0] - px, p[1] - py) < 9)) continue;
      placed.push([px, py]); n++;
      // tiny drop shadow
      ctx.globalAlpha = 0.25; ctx.drawImage(sp, px - (sp.width >> 1) + 1, py - (sp.height >> 1) + 1);
      ctx.globalAlpha = 1;
      // shadow pass draws sprite colours; tint to black by compositing on a temp would be nicer, keep it light
      ctx.drawImage(sp, px - (sp.width >> 1), py - (sp.height >> 1));
    }
  });
  return cv;
}

/* Draw plate + pizza slices with cut lines, selection offset and bites. */
const PAD = 10, VIEW = P.S + PAD * 2;
function sliceOf(dx, dy) {
  const a = (Math.atan2(dy, dx) + Math.PI / 2 + Math.PI * 2) % (Math.PI * 2);
  return Math.min(5, Math.floor(a / (Math.PI / 3)));
}
function midAngle(s) { return -Math.PI / 2 + (s + 0.5) * Math.PI / 3; }
function biteCircles(s, level) {
  const m = midAngle(s), R = P.R, out = [];
  if (level >= 1) out.push([Math.cos(m) * R * 0.98, Math.sin(m) * R * 0.98, 11]);
  if (level >= 2) {
    out.push([Math.cos(m) * R * 0.82, Math.sin(m) * R * 0.82, 13]);
    out.push([Math.cos(m - 0.2) * R * 0.6, Math.sin(m - 0.2) * R * 0.6, 11]);
    out.push([Math.cos(m + 0.2) * R * 0.6, Math.sin(m + 0.2) * R * 0.6, 11]);
  }
  return out;
}
function drawPlate(ctx) {
  const c = VIEW / 2, R = 66;
  const img = ctx.getImageData(0, 0, VIEW, VIEW), d = img.data;
  const rim = hex('#d8c6a2'), plate = hex('#f5ecd9'), rimL = hex('#fffaf0'), edge = hex('#a8936b'), shadow = [60, 35, 20];
  for (let y = 0; y < VIEW; y++) for (let x = 0; x < VIEW; x++) {
    const dx = x + 0.5 - c, dy = y + 0.5 - c, r = Math.hypot(dx, dy);
    const sr = Math.hypot(dx - 2, dy - 3);
    const i = (y * VIEW + x) * 4;
    if (r <= R) {
      let col = r > R - 1.1 ? edge : r > R - 7 ? ((-dx - dy) / (r * 1.414) > 0.3 ? rimL : rim) : plate;
      if (r > R - 8 && r <= R - 7) col = edge.map(v => Math.min(255, v + 40));
      d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255;
    } else if (sr <= R) {
      d[i] = shadow[0]; d[i + 1] = shadow[1]; d[i + 2] = shadow[2]; d[i + 3] = 70;
    }
  }
  ctx.putImageData(img, 0, 0);
}
function composePizza(ctx, pizzaCanvas, opts = {}) {
  const { cut = false, selected = null, bites = [0, 0, 0, 0, 0, 0], plate = true } = opts;
  ctx.clearRect(0, 0, VIEW, VIEW);
  if (plate) drawPlate(ctx);
  const src = pizzaCanvas.getContext('2d').getImageData(0, 0, P.S, P.S).data;
  const out = ctx.getImageData(0, 0, VIEW, VIEW), d = out.data;
  const crumb = hex('#b07b3a');
  const circles = bites.map((b, s) => biteCircles(s, b));
  const offs = [0, 1, 2, 3, 4, 5].map(s => s === selected ? [Math.round(Math.cos(midAngle(s)) * 4), Math.round(Math.sin(midAngle(s)) * 4)] : [0, 0]);
  for (let y = 0; y < P.S; y++) for (let x = 0; x < P.S; x++) {
    const si = (y * P.S + x) * 4;
    if (!src[si + 3]) continue;
    const dx = x + 0.5 - P.C, dy = y + 0.5 - P.C, r = Math.hypot(dx, dy);
    const s = sliceOf(dx, dy);
    if (cut) {
      if (bites[s] >= 3) continue;
      const a = (Math.atan2(dy, dx) + Math.PI / 2 + Math.PI * 2) % (Math.PI / 3);
      const distLine = Math.min(a, Math.PI / 3 - a) * r;
      if (distLine < 0.55 && r > 1) continue;
      let gone = false, near = false;
      for (const [cx, cy, rad] of circles[s]) {
        const q = Math.hypot(dx - cx, dy - cy);
        if (q < rad) { gone = true; break; }
        if (q < rad + 1.2) near = true;
      }
      if (gone) continue;
      const [ox, oy] = offs[s];
      const di = ((y + PAD + oy) * VIEW + (x + PAD + ox)) * 4;
      if (near) { d[di] = crumb[0]; d[di + 1] = crumb[1]; d[di + 2] = crumb[2]; }
      else { d[di] = src[si]; d[di + 1] = src[si + 1]; d[di + 2] = src[si + 2]; }
      d[di + 3] = 255;
    } else {
      const di = ((y + PAD) * VIEW + (x + PAD)) * 4;
      d[di] = src[si]; d[di + 1] = src[si + 1]; d[di + 2] = src[si + 2]; d[di + 3] = 255;
    }
  }
  ctx.putImageData(out, 0, 0);
}
/* map a click in view coords to a slice index (or null) */
function hitSlice(vx, vy) {
  const dx = vx - PAD - P.C, dy = vy - PAD - P.C;
  if (Math.hypot(dx, dy) > P.R + 5) return null;
  return sliceOf(dx, dy);
}

/* ---------- oven ---------- */
function drawOven(ctx, t, heat) {
  // heat: 'challenge' | 'steady' | 'rest'
  ctx.clearRect(0, 0, VIEW, VIEW);
  const cx = 70;
  // floor shadow
  rect(ctx, 22, 118, 96, 4, 'rgba(40,20,10,.35)');
  // base
  rect(ctx, 24, 96, 92, 22, '#8d5230'); rect(ctx, 24, 96, 92, 2, '#b06a3d');
  for (let x = 24; x < 116; x += 12) rect(ctx, x, 98, 1, 20, '#6b3b22');
  rect(ctx, 24, 106, 92, 1, '#6b3b22');
  // logs
  for (let i = 0; i < 4; i++) { rect(ctx, 44 + i * 14, 108, 10, 6, '#6b4423'); rect(ctx, 46 + i * 14, 110, 4, 2, '#c9976a'); }
  // dome bricks
  for (let y = 30; y < 96; y++) for (let x = 20; x < 120; x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - 96, r = Math.hypot(dx, dy * 1.05);
    if (r > 50) continue;
    const row = Math.floor(y / 5), off = row % 2 ? 4 : 0;
    const mortar = y % 5 === 0 || (x + off) % 9 === 0;
    let c = mortar ? '#e9d5b5' : (hash(Math.floor((x + off) / 9), row, 2) < 0.3 ? '#c4643a' : '#d9784a');
    if (r > 48.5) c = '#7a3a1e';
    rect(ctx, x, y, 1, 1, c);
  }
  // mouth
  for (let y = 62; y < 96; y++) for (let x = 44; x < 96; x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - 96, r = Math.hypot(dx, dy * 1.2);
    if (r > 26) continue;
    rect(ctx, x, y, 1, 1, r > 24.6 ? '#4a2414' : '#2a120a');
  }
  // fire
  const H = heat === 'challenge' ? 22 : heat === 'steady' ? 15 : 8;
  const cols = heat === 'rest' ? ['#e2762b', '#f5a13b', '#ffd27a'] : ['#e2452b', '#f5903b', '#ffe07a'];
  for (let x = 50; x < 90; x++) {
    const dist = Math.abs(x + 0.5 - cx) / 20;
    const flick = t == null ? 0.5 : vnoise(x * 0.35, t * 0.006, 4);
    const h = Math.max(0, Math.round(H * (1 - dist * dist) * (0.65 + flick * 0.5)));
    for (let k = 0; k < h; k++) {
      const yy = 95 - k;
      const f = k / Math.max(1, h);
      rect(ctx, x, yy, 1, 1, f > 0.75 ? cols[0] : f > 0.35 ? cols[1] : cols[2]);
    }
  }
  // glow on dome front
  ctx.globalAlpha = heat === 'challenge' ? 0.22 : heat === 'steady' ? 0.15 : 0.08;
  for (let y = 56; y < 98; y += 2) for (let x = 38 + (y % 4 ? 1 : 0); x < 102; x += 2) {
    if (Math.hypot(x - cx, (y - 92) * 1.3) < 34) rect(ctx, x, y, 1, 1, '#ffd27a');
  }
  ctx.globalAlpha = 1;
  // chimney
  rect(ctx, 62, 32, 14, 18, '#5a3a2a'); rect(ctx, 60, 29, 18, 4, '#3e2618');
  // smoke puffs
  if (t != null) {
    for (let i = 0; i < 3; i++) {
      const p = ((t / 1600) + i / 3) % 1;
      const sy = 26 - p * 18, sx = 69 + Math.sin(p * 6 + i) * 4;
      ctx.globalAlpha = 0.5 * (1 - p);
      rect(ctx, Math.round(sx) - 2, Math.round(sy) - 2, 4, 3, '#efe4d6'); rect(ctx, Math.round(sx) - 1, Math.round(sy) - 3, 2, 1, '#efe4d6');
    }
    ctx.globalAlpha = 1;
  }
}

/* ---------- shop background (320×180) ---------- */
function drawScene(ctx) {
  const W = 320, H = 180;
  // wall planks
  for (let x = 0; x < W; x++) {
    const plank = Math.floor(x / 14);
    const base = hash(plank, 0, 1) < 0.5 ? '#6f4630' : '#7a4f36';
    rect(ctx, x, 0, 1, 104, x % 14 === 0 ? '#4e2f1f' : base);
  }
  for (let i = 0; i < 260; i++) { const x = Math.floor(hash(i, 1, 9) * W), y = Math.floor(hash(i, 2, 9) * 100); rect(ctx, x, y, 1, 2, '#5e3a27'); }
  // wainscot
  rect(ctx, 0, 78, W, 26, '#4f2f1f'); rect(ctx, 0, 78, W, 2, '#8a5a3b');
  for (let x = 6; x < W; x += 20) { rect(ctx, x, 84, 14, 16, '#5a3826'); rect(ctx, x, 84, 14, 1, '#6e4630'); }
  // ceiling beam
  rect(ctx, 0, 0, W, 8, '#3a2216'); rect(ctx, 0, 8, W, 1, '#2a180f');

  // window (left)
  const wx = 16, wy = 22, ww = 78, wh = 52;
  rect(ctx, wx - 3, wy - 3, ww + 6, wh + 6, '#3a2216');
  for (let y = 0; y < wh; y++) rect(ctx, wx, wy + y, ww, 1, y < 16 ? '#1f2a52' : y < 32 ? '#283767' : '#33467a');
  for (let i = 0; i < 24; i++) rect(ctx, wx + Math.floor(hash(i, 3, 4) * ww), wy + Math.floor(hash(i, 4, 4) * 30), 1, 1, '#fff3c4');
  for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) if (x * x + y * y <= 30) rect(ctx, wx + 60 + x, wy + 13 + y, 1, 1, '#fbe7a1');
  // alley silhouettes + lit windows
  rect(ctx, wx, wy + 34, 20, 18, '#18203d'); rect(ctx, wx + 22, wy + 28, 18, 24, '#1b2446'); rect(ctx, wx + 44, wy + 38, 34, 14, '#18203d');
  [[4, 38], [10, 38], [26, 32], [32, 38], [50, 42], [60, 42], [70, 42]].forEach(([x, y]) => rect(ctx, wx + x, wy + y, 3, 3, '#f5c86a'));
  rect(ctx, wx + ww / 2 - 1, wy, 2, wh, '#3a2216'); rect(ctx, wx, wy + wh / 2 - 1, ww, 2, '#3a2216');
  rect(ctx, wx - 5, wy + wh + 2, ww + 10, 4, '#8a5a3b'); rect(ctx, wx - 5, wy + wh + 6, ww + 10, 1, '#3a2216');
  // plant on sill
  rect(ctx, wx + 6, wy + wh - 6, 10, 8, '#c4643a'); rect(ctx, wx + 6, wy + wh - 6, 10, 2, '#d9784a');
  [[8, -12], [11, -15], [14, -11], [5, -9], [16, -8], [10, -9]].forEach(([x, y]) => rect(ctx, wx + x, wy + wh + y, 3, 4, '#4f9a4b'));

  // kitchen doorway with noren curtain (center) — the owner stays behind it
  const dx0 = 132, dy0 = 14, dw = 56, dh = 90;
  rect(ctx, dx0 - 4, dy0 - 4, dw + 8, dh + 4, '#3a2216');
  rect(ctx, dx0, dy0, dw, dh, '#1e130c');
  rect(ctx, dx0 + 6, dy0 + 50, dw - 12, 40, '#2a1a10'); // dim kitchen
  rect(ctx, dx0 + 14, dy0 + 60, 10, 6, '#f5a13b'); // a warm oven glow far inside
  rect(ctx, dx0 + 15, dy0 + 61, 8, 4, '#ffd27a');
  rect(ctx, dx0 - 2, dy0, dw + 4, 3, '#2a1a10'); // rod
  const strips = 3, sw = Math.floor((dw - (strips - 1) * 2) / strips);
  for (let s = 0; s < strips; s++) {
    const sx = dx0 + s * (sw + 2);
    rect(ctx, sx, dy0 + 3, sw, 38, '#c2493a');
    rect(ctx, sx, dy0 + 3, 1, 38, '#d9634f');
    rect(ctx, sx, dy0 + 38, sw, 3, '#a33a2e');
  }
  // emblem: a cream pizza slice across the middle strip
  const ex = dx0 + sw + 2 + Math.floor(sw / 2), ey = dy0 + 14;
  for (let y = 0; y < 12; y++) for (let x = -6; x <= 6; x++) if (Math.abs(x) <= 6 - y / 2) rect(ctx, ex + x, ey + y, 1, 1, y < 2 ? '#e9c27a' : '#f6e9d2');
  rect(ctx, ex - 2, ey + 4, 2, 2, '#c2493a'); rect(ctx, ex + 1, ey + 7, 2, 2, '#c2493a');

  // shelves (right)
  const sx0 = 214;
  [40, 66].forEach((y, row) => {
    rect(ctx, sx0, y, 92, 3, '#3a2216'); rect(ctx, sx0, y + 3, 92, 1, '#2a180f');
    for (let i = 0; i < 7; i++) {
      const x = sx0 + 4 + i * 13, h = 8 + Math.floor(hash(i, row, 5) * 7);
      const cols = ['#e8b04a', '#c2493a', '#4f9a4b', '#f2e2c4', '#b47ab8', '#e07a3f', '#6fa7c9'];
      const c = cols[(i + row * 3) % cols.length];
      if (hash(i, row, 8) < 0.25) { // plant pot
        rect(ctx, x, y - 6, 8, 6, '#c4643a'); [[1, -11], [4, -13], [6, -10], [2, -8]].forEach(([a, b]) => rect(ctx, x + a, y + b, 2, 4, '#4f9a4b'));
      } else {
        rect(ctx, x, y - h, 8, h, c); rect(ctx, x + 1, y - h - 2, 6, 2, '#5a3a2a'); rect(ctx, x + 1, y - h + 1, 2, h - 2, 'rgba(255,255,255,.25)');
      }
    }
  });
  // chalk menu board
  rect(ctx, 236, 14, 56, 20, '#3a2216'); rect(ctx, 238, 16, 52, 16, '#2f4a3a');
  for (let i = 0; i < 3; i++) rect(ctx, 242, 19 + i * 4, 20 + Math.floor(hash(i, 6, 6) * 22), 1, '#d9e6d9');

  // hanging lamps + dithered glow
  [64, 160, 262].forEach(lx => {
    rect(ctx, lx, 0, 1, 10, '#2a180f');
    rect(ctx, lx - 5, 10, 11, 4, '#e8a33d'); rect(ctx, lx - 6, 14, 13, 1, '#b07b22');
    rect(ctx, lx - 2, 15, 5, 2, '#fff1b8');
    ctx.globalAlpha = 0.16;
    for (let y = 0; y < 70; y++) for (let x = -40; x <= 40; x++) {
      if (((x + y) & 1) === 0 && Math.hypot(x, (y - 14) * 1.1) < 38 - y * 0.15) rect(ctx, lx + x, y, 1, 1, '#ffd98a');
    }
    ctx.globalAlpha = 1;
  });

  // counter
  rect(ctx, 0, 104, W, 7, '#d39555'); rect(ctx, 0, 104, W, 2, '#ecb878'); rect(ctx, 0, 111, W, 2, '#6b3b22');
  for (let x = 0; x < W; x++) rect(ctx, x, 113, 1, H - 113, x % 40 === 0 ? '#6b3b22' : '#8d5230');
  for (let x = 6; x < W; x += 40) { rect(ctx, x, 120, 28, 50, '#7e472a'); rect(ctx, x, 120, 28, 1, '#a0613a'); }
  rect(ctx, 0, H - 6, W, 6, '#4f2f1f');
  // things on counter
  rect(ctx, 104, 96, 8, 8, '#f2e2c4'); rect(ctx, 105, 94, 6, 2, '#c2493a'); // jar
  rect(ctx, 210, 98, 12, 6, '#e8b04a'); rect(ctx, 214, 95, 4, 3, '#b07b22'); // bell
  rect(ctx, 40, 99, 14, 5, '#f5ecd9'); rect(ctx, 41, 98, 12, 1, '#d8c6a2'); // plate
}

/* ---------- 2035 street (320×180): drawn in colour, then drained to grey.
   Only the things that still have colour are painted afterwards. ---------- */
function drawStreet(ctx, opts = {}) {
  const W = 320, H = 180, G = 140; // G = ground line
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  ['#9fb0c2', '#a7b7c8', '#aebdcc', '#b5c3d1', '#bcc9d6', '#c3cfda'].forEach((col, i) => rect(x, 0, i * 12, W, 12, col));
  rect(x, 72, 0, W, G - 72, '#c3cfda');
  // far skyline
  const r = rng(7);
  for (let bx = 0; bx < W;) { const w = 16 + Math.floor(r() * 22), h = 40 + Math.floor(r() * 50); rect(x, bx, G - 30 - h, w, h + 30, '#8c99a8'); bx += w + 2; }
  // near buildings (alley gap between 200 and 250)
  const blocks = [[0, 70, 112, '#6f7c8b'], [70, 66, 128, '#7d8796'], [136, 64, 104, '#66717f'], [250, 70, 120, '#737f8e']];
  blocks.forEach(([bx, bw, bh, col], b) => {
    const top = G - bh;
    rect(x, bx, top, bw, bh, col); rect(x, bx, top, bw, 3, '#4f5966');
    for (let wy = top + 10; wy < G - 14; wy += 13) for (let wx = bx + 6; wx < bx + bw - 8; wx += 11) {
      rect(x, wx, wy, 6, 8, hash(wx, wy, b) < 0.55 ? '#d9e2ea' : '#4f5966');
    }
    rect(x, bx + 8, G - 14, bw - 16, 14, '#3e4651'); // shop fronts, shutters down
    for (let sy = G - 12; sy < G; sy += 3) rect(x, bx + 8, sy, bw - 16, 1, '#59626e');
  });
  // the big screen: "AI PICK"
  const top2 = G - 128;
  rect(x, 76, top2 + 8, 54, 34, '#22262c'); rect(x, 79, top2 + 11, 48, 28, '#4a8fe0');
  rect(x, 82, top2 + 14, 9, 9, '#ffffff'); rect(x, 84, top2 + 16, 5, 5, '#4a8fe0'); rect(x, 86, top2 + 18, 1, 1, '#ffffff');
  x.fillStyle = '#ffffff'; x.font = '8px "Galmuri9", "Galmuri11", monospace'; x.textBaseline = 'top';
  x.fillText('AI PICK', 94, top2 + 15);
  [0, 1, 2].forEach(i => { rect(x, 83, top2 + 27 + i * 4, 3, 2, '#ffffff'); rect(x, 88, top2 + 27 + i * 4, 30 - i * 6, 2, '#cfe3fb'); });
  rect(x, 102, top2 + 42, 2, 10, '#22262c');
  // alley
  rect(x, 200, 52, 50, G - 52, '#4a525c');
  rect(x, 200, 52, 6, G - 52, '#3b424b'); rect(x, 244, 52, 6, G - 52, '#3b424b');
  rect(x, 206, 70, 38, 52, '#3c434c'); // back wall
  for (let y = 122; y < G; y++) { const inset = Math.round((G - y) * 0.33); rect(x, 200 + inset, y, 50 - inset * 2, 1, y % 4 ? '#525a64' : '#4a525c'); }
  // street
  rect(x, 0, G, W, 12, '#9aa1a9'); for (let sx = 0; sx < W; sx += 16) rect(x, sx, G, 1, 12, '#878e96');
  rect(x, 0, G + 12, W, H - G - 12, '#59606a');
  for (let sx = 6; sx < W; sx += 28) rect(x, sx, G + 25, 14, 2, '#c9ced4');
  // people: all the same, all looking down at a screen
  [22, 46, 94, 120, 168, 266, 296].forEach((px, i) => {
    const f = G + 6 + (i % 2) * 2;
    rect(x, px, f - 12, 6, 10, '#3b4250'); rect(x, px + 1, f - 2, 2, 2, '#2c313b'); rect(x, px + 3, f - 2, 2, 2, '#2c313b');
    rect(x, px + 2, f - 17, 4, 5, '#c8b49c'); rect(x, px + 2, f - 18, 4, 2, '#2c313b');
    rect(x, px + 5, f - 12, 2, 3, '#e9f1ff');
  });
  // drain the colour
  const img = x.getImageData(0, 0, W, H), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const v = Math.round(d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11); d[i] = d[i + 1] = d[i + 2] = v; }
  x.putImageData(img, 0, 0);

  if (opts.shop) { // the little shop at the end of the alley still has colour
    x.globalAlpha = 0.28;
    for (let y = 118; y < G + 10; y++) for (let gx = 196; gx < 254; gx++) if (((gx + y) & 1) === 0 && Math.abs(gx - 225) < 10 + (y - 118) * 0.9) rect(x, gx, y, 1, 1, '#f2b84b');
    x.globalAlpha = 1;
    rect(x, 210, 90, 30, 32, '#5a3a22'); rect(x, 210, 90, 30, 2, '#8d5230');
    rect(x, 211, 92, 28, 6, '#3a2216'); [214, 219, 224, 229, 234].forEach(sx => rect(x, sx, 94, 3, 2, '#ffd98a'));
    rect(x, 213, 101, 13, 12, '#3a2216'); rect(x, 214, 102, 11, 10, '#f2b84b'); rect(x, 214, 102, 11, 3, '#ffe08a'); rect(x, 219, 102, 1, 10, '#3a2216');
    rect(x, 228, 100, 9, 22, '#1e130c'); rect(x, 228, 100, 9, 7, '#c2493a'); rect(x, 231, 100, 1, 7, '#a33a2e'); rect(x, 234, 100, 1, 7, '#a33a2e');
    rect(x, 229, 112, 7, 4, '#f5a13b');
  }
  if (opts.walker) { // the one person who walked out with a little colour
    const wx = 218, f = G - 2;
    rect(x, wx, f - 13, 8, 11, '#e07a3f'); rect(x, wx, f - 13, 8, 2, '#c2493a');
    rect(x, wx + 1, f - 2, 2, 2, '#3e2618'); rect(x, wx + 5, f - 2, 2, 2, '#3e2618');
    rect(x, wx + 2, f - 19, 5, 6, '#f0c9a0'); rect(x, wx + 2, f - 20, 5, 2, '#3e2618'); rect(x, wx + 1, f - 19, 1, 3, '#3e2618');
    rect(x, wx + 3, f - 16, 1, 1, '#3e2618'); rect(x, wx + 5, f - 16, 1, 1, '#3e2618');
    if (opts.card) { rect(x, wx + 8, f - 11, 5, 6, '#fbf0d9'); rect(x, wx + 8, f - 11, 5, 2, '#c2493a'); }
  }

  if (ctx.canvas.width === W) ctx.drawImage(c, 0, 0);
  else { ctx.imageSmoothingEnabled = false; ctx.drawImage(c, 150, 30, 150, 150, 0, 0, ctx.canvas.width, ctx.canvas.height); }
}

/* ---------- favicon ---------- */
function faviconURL() { return iconURL('slice', null, 4); }

return { sprite, iconURL, renderPizza, composePizza, hitSlice, drawOven, drawScene, drawStreet, faviconURL, VIEW, P, hash };
})();
