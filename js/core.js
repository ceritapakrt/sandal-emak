// ============================================================
//  SANDAL EMAK — LOGIKA PERMAINAN (murni, tanpa gambar dan suara)
//  Dunia = objek JSON biasa, jadi bisa disimpan, diulang, dan diuji oleh bot.
//  Kejadian dikirim lewat w.ev, lalu dibaca main.js untuk suara dan efek.
// ============================================================
import * as D from './data.js';
const { W, TOP, MEJA } = D;
const jep = (v, a, b) => v < a ? a : v > b ? b : v;
const jrk = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);

export function acak(w) { // mulberry32, keadaannya ikut tersimpan
  w.s = (w.s + 0x6D2B79F5) | 0; let t = w.s;
  t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const antara = (w, a, b) => a + (b - a) * acak(w);
const lv = (w, id) => w.jurus[id] || 0;

export const tangan = (w) => ({ x: W / 2, y: w.H - MEJA - 112 });
export const yMeja = (w) => w.H - MEJA;
export const lebarHap = (w) => D.R_HAP * [1, 1.55, 2.1][lv(w, 'karet')];
export const jariSandal = (w) => D.R_SANDAL * [1, 1.4, 1.75][lv(w, 'jumbo')];
export const sakitSandal = (w) => 1 + lv(w, 'jumbo');
export const dataLevel = (w) => D.LEVEL[w.level - 1];

function pasangRintangan(w) {
  const L = dataLevel(w), F = w.H - MEJA - TOP, y = (f) => TOP + F * f, r = [];
  const tambah = (jenis, x, yy, lw, th, hp, lain) => r.push({ id: r.length + 1, jenis, x, y: yy, w: lw, h: th, hp, goy: 0, ...lain });
  if (L.rintangan === 'tamu') {
    tambah('piring', 134, y(0.13), 42, 42, 1); tambah('piring', 266, y(0.13), 42, 42, 1);
    tambah('tv', 66, y(0.47), 92, 64, 2); tambah('bapak', 326, y(0.69), 122, 58, 99, { bangun: 0 });
  } else if (L.rintangan === 'mandi') {
    tambah('cermin', 84, y(0.30), 62, 78, 2); tambah('cermin', 316, y(0.30), 62, 78, 2);
  } else if (L.rintangan === 'jemuran') {
    tambah('kain', 130, y(0.27) + 34, 92, 66, 99, { x0: 130, amp: 62, om: 0.42, ph: 0, rupa: 'seprai', tali: y(0.27) });
    tambah('kain', 290, y(0.27) + 26, 56, 50, 99, { x0: 292, amp: 62, om: 0.42, ph: 0, rupa: 'kaos', tali: y(0.27) });
    tambah('kain', 210, y(0.56) + 30, 74, 58, 99, { x0: 200, amp: 120, om: 0.55, ph: 2, rupa: 'sarung', tali: y(0.56) });
  } else if (L.rintangan === 'gelap') {
    tambah('piring', 92, y(0.40), 42, 42, 1); tambah('piring', 308, y(0.40), 42, 42, 1);
  }
  w.rint = r;
}

// layar diputar atau ukurannya berubah di tengah permainan: letak semua benda disesuaikan
export function ubahTinggi(w, H) {
  if (H === w.H) return; const k = (H - MEJA - TOP) / (w.H - MEJA - TOP), y = (v) => TOP + (v - TOP) * k, lama = w.rint; w.H = H;
  for (const f of w.foes) f.y = y(f.y); for (const s of w.sandals) s.y = y(s.y); for (const m of w.minis) m.y = y(m.y);
  pasangRintangan(w); w.rint.forEach((q, i) => { const o = lama[i]; if (o) { q.hp = o.hp; q.rusak = o.rusak; q.bangun = o.bangun; } });
}
export function buatDunia({ level = 1, seed = 1, H = 700, jurus = {}, mode = 'cerita' } = {}) {
  const L = D.LEVEL[level - 1];
  const w = {
    v: 1, mode, level, seed, s: seed | 0, H, t: 0, tg: 0, gel: 0, fase: level === 1 ? 'siap' : 'pilih', tf: 0,
    jurus: { ...jurus }, tawar: null, foes: [], minis: [], sandals: [], rint: [], nid: 1, tid: 1, tk: {},
    barang: L.barang.map((j, i) => ({ j, x: D.XBARANG[i], bawa: 0, hilang: false, balik: 0 })),
    sisa: 0, tSpawn: 0, syok: 0, gatal: 0, skor: 0, hapN: 0, hapSeri: 0, hapMaks: 0, teriakN: 0, lemparN: 0, matiN: 0, beruntun: 0, pecah: 0,
    kapur: 0, angin: { a: 0, tuju: 0, t: 5 }, ev: [], bos: 0, kalahT: 0,
  };
  aturSandal(w); pasangRintangan(w);
  if (w.fase === 'pilih') w.tawar = tawarkan(w);
  return w;
}
function aturSandal(w) {
  const n = 2 + lv(w, 'bapak');
  while (w.sandals.length < n) w.sandals.push({ id: w.sandals.length, st: 'siap', x: 200, y: 0, vx: 0, vy: 0, rot: 0, umur: 0, pantul: 0, kena: [], tid: 0, api: false, siapApi: false, t: 0, t0: 1, dari: 200, anak: false });
}
export const siapN = (w) => w.sandals.filter((s) => s.st === 'siap').length;
export const bisaLempar = (w) => (w.fase === 'main' || w.fase === 'siap') && w.syok <= 0 && w.gatal <= 0 && siapN(w) > 0;

export function tawarkan(w) {
  const bisa = D.URUT_JURUS.filter((k) => lv(w, k) < D.JURUS[k].maks && !(k === 'mata' && w.level === 1) && !(k === 'kapur' && w.gel >= 3 && dataLevel(w).g[3].bos));
  const out = [];
  while (out.length < 3 && bisa.length) {
    // jurus yang sudah dimiliki sedikit lebih sering muncul, supaya bisa ditingkatkan
    const b = bisa.map((k) => 1 + (lv(w, k) > 0 ? 0.6 : 0)); let r = acak(w) * b.reduce((a, c) => a + c, 0), i = 0;
    while (i < b.length - 1 && (r -= b[i]) > 0) i++;
    out.push(bisa.splice(i, 1)[0]);
  }
  return out;
}
export function pilihJurus(w, id) {
  if (w.fase !== 'pilih' || !w.tawar || !w.tawar.includes(id)) return false;
  w.jurus[id] = lv(w, id) + 1; w.tawar = null; aturSandal(w); w.fase = 'siap'; w.tf = 0; return true;
}
function mulaiGelombang(w) {
  const g = dataLevel(w).g[w.gel]; w.fase = 'main'; w.tf = 0; w.sisa = g.n; w.tSpawn = w.level === 1 && w.gel === 0 ? 0.3 : 0.6;
  w.kapur = lv(w, 'kapur') * 2; w.ev.push({ e: 'gelombang', n: w.gel });
  if (g.bos) { w.bos = w.nid; w.foes.push(foeBaru(w, 'ratu', 200, TOP - 60)); w.sisa = 0; w.ev.push({ e: 'ratu' }); }
}

// ---------- lempar ----------
export function lempar(w, sudut) {
  if (!bisaLempar(w)) return null;
  const s = w.sandals.find((q) => q.st === 'siap' && q.siapApi) || w.sandals.find((q) => q.st === 'siap'), T = tangan(w);
  sudut = jep(sudut, D.SUDUT_MIN, Math.PI - D.SUDUT_MIN);
  Object.assign(s, { st: 'terbang', x: T.x, y: T.y, vx: Math.cos(sudut) * D.V_SANDAL, vy: -Math.sin(sudut) * D.V_SANDAL, umur: 0, pantul: 0, kena: [], tid: w.tid++, api: s.siapApi, siapApi: false, anak: false });
  w.tk[s.tid] = 0; w.lemparN++; w.ev.push({ e: 'lempar', id: s.id, sudut, api: s.api }); return s;
}

// satu langkah gerak sandal. Dipakai oleh permainan dan oleh garis bidik, jadi garisnya selalu jujur.
function gerak(w, p, r, dt, lapor) {
  if (w.angin.a) p.vx += w.angin.a * dt;
  if (p.umur > D.UMUR) { p.vy += 1100 * dt; p.vx *= 1 - 1.2 * dt; }
  const b = lv(w, 'bumerang');
  if (b && p.pantul > 0 && !p.kecil) {
    const T = tangan(w), v = Math.hypot(p.vx, p.vy), a = Math.atan2(p.vy, p.vx), tu = Math.atan2(T.y - p.y, T.x - p.x);
    let d = tu - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    const k = (b === 1 ? 2.3 : 5) * dt, n = a + jep(d, -k, k); p.vx = Math.cos(n) * v; p.vy = Math.sin(n) * v;
  }
  p.x += p.vx * dt; p.y += p.vy * dt; p.umur += dt;
  let kena = null;
  if (p.x < r && p.vx < 0) { p.x = r; p.vx = -p.vx; kena = 'dinding'; }
  else if (p.x > W - r && p.vx > 0) { p.x = W - r; p.vx = -p.vx; kena = 'dinding'; }
  if (p.y < TOP + r && p.vy < 0) { p.y = TOP + r; p.vy = -p.vy; kena = 'atap'; }
  let o = null;
  for (const q of w.rint) {
    if (q.hp <= 0) continue;
    const hw = q.w / 2, hh = q.h / 2, dx = p.x - q.x, dy = p.y - q.y;
    if (Math.abs(dx) > hw + r || Math.abs(dy) > hh + r) continue;
    const cx = jep(dx, -hw, hw), cy = jep(dy, -hh, hh); let nx = dx - cx, ny = dy - cy, d = Math.hypot(nx, ny);
    if (d > r) continue;
    if (d < 0.001) { const px = hw - Math.abs(dx), py = hh - Math.abs(dy); if (px < py) { nx = Math.sign(dx) || 1; ny = 0; d = -px; } else { nx = 0; ny = Math.sign(dy) || 1; d = -py; } } else { nx /= d; ny /= d; }
    p.x += nx * (r - d); p.y += ny * (r - d); const vn = p.vx * nx + p.vy * ny;
    if (vn < 0) { p.vx -= 2 * vn * nx; p.vy -= 2 * vn * ny; kena = 'benda'; o = q; }
  }
  if (kena) {
    p.pantul++;
    if (dataLevel(w).licin) { const v = Math.hypot(p.vx, p.vy), k = Math.min(1.14, D.V_SANDAL * 1.55 / v); if (k > 1) { p.vx *= k; p.vy *= k; } }
    if (lapor) lapor(kena, o);
  }
  return kena;
}
const tertangkap = (w, p) => { const T = tangan(w); return (p.pantul > 0 || p.balik) && jrk(p.x, p.y, T.x, T.y) < lebarHap(w) && (p.vy > 0 || p.umur > 0.5); };

export function ramal(w, sudut) {
  const T = tangan(w), r = jariSandal(w), mata = lv(w, 'mata'), latihan = w.level === 1;
  sudut = jep(sudut, D.SUDUT_MIN, Math.PI - D.SUDUT_MIN);
  const p = { x: T.x, y: T.y, vx: Math.cos(sudut) * D.V_SANDAL, vy: -Math.sin(sudut) * D.V_SANDAL, umur: 0, pantul: 0 };
  const pts = [[p.x, p.y, 0]], batas = mata ? 99 : latihan ? 3 : 1; let hap = false, sisa = mata || latihan ? 9999 : 120, larut = 0;
  for (let i = 0; i < 480; i++) {
    const ox = p.x, oy = p.y; const k = gerak(w, p, r, 1 / 120); larut += jrk(ox, oy, p.x, p.y);
    if (k || larut > 13) { pts.push([p.x, p.y, k ? 1 : 0]); larut = 0; }
    if (tertangkap(w, p)) { hap = true; break; }
    if (p.pantul > batas || p.y > yMeja(w) + 6) break;
    if (p.pantul >= batas && (sisa -= jrk(ox, oy, p.x, p.y)) < 0) break;
  }
  return { pts, hap };
}

// ---------- serangga ----------
function foeBaru(w, j, x, y, lain) {
  const F = D.FOE[j];
  return { id: w.nid++, j, x, y, hp: F.hp, hpm: F.hp, r: F.r, v: F.v * (j === 'ratu' ? 1 : (dataLevel(w).g[w.gel].cepat || 1)) * (j === 'ratu' || j === 'tikus' ? 1 : jep((w.H - MEJA - TOP) / 549, 0.8, 1.3)), // layar pendek = lebih pelan, jadi waktunya sama di semua HP
    ph: acak(w) * 6.28, st: 'datang', t: 0, tj: antara(w, 0.6, 1.2), lari: true, tuju: -1, bawa: -1, arah: Math.PI / 2, puyeng: 0, kedip: 0, cd: 0, ...lain };
}
function pilihJenis(w, isi) { const k = Object.keys(isi); let r = acak(w) * k.reduce((a, c) => a + isi[c], 0); for (const q of k) if ((r -= isi[q]) <= 0) return q; return k[0]; }
function datangkan(w) {
  const g = dataLevel(w).g[w.gel], j = pilihJenis(w, g.isi), F = w.H - MEJA - TOP;
  if (j === 'tikus') { const kiri = acak(w) < 0.5; w.foes.push(foeBaru(w, 'tikus', kiri ? -26 : W + 26, TOP + F * 0.27 - 13, { st: 'tali', dir: kiri ? 1 : -1, lantai: 0, turun: antara(w, 90, 310) })); w.sisa--; return; }
  if (w.sisa >= 3 && (j === 'jalan' || j === 'terbang') && acak(w) < (g.baris || 0)) {
    const x = antara(w, 70, W - 70), ph = acak(w) * 6.28, tuju = pilihBarang(w), mir = antara(w, -16, 16);
    for (let i = 0; i < 3; i++) w.foes.push(foeBaru(w, j, x + mir * i, TOP - 24 - i * 40, { ph, tuju, baris: true, tj: 1, lari: true }));
    w.sisa -= 3; return;
  }
  let x, y;
  if (j === 'nyamuk' || (j === 'terbang' && acak(w) < 0.45)) { const kiri = acak(w) < 0.5; x = kiri ? -24 : W + 24; y = TOP + F * antara(w, 0.12, 0.42); }
  else { x = antara(w, 36, W - 36); if (w.level === 1 && w.gel === 0 && w.sisa === g.n) x = 200; y = TOP - 24; }
  w.foes.push(foeBaru(w, j, x, y)); w.sisa--;
}
function pilihBarang(w) { const b = []; w.barang.forEach((q, i) => { if (!q.hilang && !q.bawa) b.push(i); }); return b.length ? b[Math.floor(acak(w) * b.length)] : -1; }

export function lukai(w, f, n, sebab, s) {
  if (f.hp <= 0) return false;
  if (f.j === 'ratu') return lukaiRatu(w, f, n, sebab, s);
  f.hp -= n; f.kedip = 0.16;
  const tid = s ? s.tid : 0;
  if (f.hp > 0) { f.puyeng = Math.max(f.puyeng, 0.4); f.y = Math.max(TOP + 16, f.y - 24); w.ev.push({ e: 'tahan', id: f.id, j: f.j, x: f.x, y: f.y }); return false; }
  const k = tid ? (w.tk[tid] = (w.tk[tid] || 0) + 1) : 1; w.beruntun = Math.max(w.beruntun, k); w.matiN++;
  const pm = s ? 1 + 0.25 * lv(w, 'pantul') * Math.min(6, s.pantul || 0) : 1;
  const poin = Math.round(D.FOE[f.j].poin * Math.min(k, 8) * pm); w.skor += poin;
  w.ev.push({ e: 'mati', id: f.id, j: f.j, x: f.x, y: f.y, arah: f.arah, k, poin, sebab, vx: s ? s.vx : 0, vy: s ? s.vy : 0, helm: f.j === 'helm' });
  lepasBarang(w, f, true); return true;
}
function lepasBarang(w, f, lapor) {
  if (f.bawa < 0) return; const b = w.barang[f.bawa]; b.bawa = 0; b.balik = 0.55; b.dx = f.x; b.dy = f.y + 16; w.skor += 15;
  if (lapor) w.ev.push({ e: 'selamat', i: f.bawa, x: f.x, y: f.y }); f.bawa = -1;
}
function lukaiRatu(w, f, n, sebab, s) {
  if (f.st === 'masuk') return false;
  if (f.st === 'pingsan') n *= 2;
  f.hp -= n; f.kedip = 0.16; w.skor += 10 * n; w.ev.push({ e: 'ratuKena', x: f.x, y: f.y, n, hp: f.hp });
  if (f.hp <= 0) {
    const k = s && s.tid ? (w.tk[s.tid] = (w.tk[s.tid] || 0) + 1) : 1; w.beruntun = Math.max(w.beruntun, k); w.matiN++; w.skor += D.FOE.ratu.poin;
    lepasBarang(w, f, true); w.ev.push({ e: 'mati', id: f.id, j: 'ratu', x: f.x, y: f.y, arah: 0, k, poin: D.FOE.ratu.poin, vx: s ? s.vx : 0, vy: s ? s.vy : 0 });
    for (const q of w.foes) if (q !== f && q.hp > 0) lukai(w, q, 99, 'ratu', null);
    return true;
  }
  if (!f.marah && f.hp <= f.hpm / 2) { f.marah = true; w.ev.push({ e: 'ratuMarah', x: f.x, y: f.y }); }
  if ((f.st === 'ancang' || f.st === 'terjang') && f.st !== 'pingsan') { f.st = 'pingsan'; f.t = 0; w.ev.push({ e: 'ratuPingsan', x: f.x, y: f.y }); }
  else if (f.st === 'kabur') { f.tahan = (f.tahan || 0) + n; if (f.tahan >= 2) { lepasBarang(w, f, true); f.st = 'patroli'; f.t = 0; } }
  return false;
}
function gerakRatu(w, f, dt) {
  const F = w.H - MEJA - TOP, c = f.marah ? 0.68 : 1; f.t += dt; f.tl = (f.tl || 0) + dt; f.ts = (f.ts === undefined ? 2.5 : f.ts) - dt; f.tt = (f.tt === undefined ? 5 : f.tt) - dt;
  const px = 200 + 128 * Math.sin(f.tl * (f.marah ? 1.05 : 0.75)), py = TOP + F * 0.2 + 24 * Math.sin(f.tl * 1.9);
  if (f.st === 'datang') f.st = 'masuk';
  if (f.st === 'masuk') { f.y += (py - f.y) * Math.min(1, dt * 1.6); f.x += (px - f.x) * Math.min(1, dt * 1.6); if (f.t > 1.8) { f.st = 'patroli'; f.t = 0; } return; }
  if (f.st === 'patroli') {
    const k = Math.min(1, dt * 3); f.x += (px - f.x) * k; f.y += (py - f.y) * k;
    if (f.ts <= 0 && w.foes.length < 9) { f.ts = 5.2 * c; const n = f.marah ? 3 : 2; for (let i = 0; i < n; i++) w.foes.push(foeBaru(w, 'anak', jep(f.x + (i - (n - 1) / 2) * 44, 24, W - 24), f.y + 38)); w.ev.push({ e: 'ratuAnak', x: f.x, y: f.y }); }
    if (f.tt <= 0) { f.tuju = pilihBarang(w); if (f.tuju < 0) f.tt = 1; else { f.st = 'ancang'; f.t = 0; w.ev.push({ e: 'ratuAncang', x: f.x, y: f.y }); } }
  } else if (f.st === 'ancang') { f.y -= 18 * dt; if (f.t > 1.15 * (f.marah ? 0.8 : 1)) { f.st = 'terjang'; f.t = 0; } }
  else if (f.st === 'terjang') {
    let b = w.barang[f.tuju]; if (!b || b.hilang || b.bawa) { f.tuju = pilihBarang(w); b = w.barang[f.tuju]; if (!b) { f.st = 'patroli'; f.tt = 2; return; } }
    const tx = b.x, ty = yMeja(w) - 42, d = jrk(f.x, f.y, tx, ty), v = (f.marah ? 330 : 265) * dt;
    if (d < v + 4) { f.bawa = f.tuju; b.bawa = f.id; f.st = 'kabur'; f.t = 0; f.tahan = 0; w.ev.push({ e: 'curi', i: f.bawa, x: f.x, y: f.y, j: 'ratu' }); } else { f.x += (tx - f.x) / d * v; f.y += (ty - f.y) / d * v; }
  } else if (f.st === 'kabur') {
    f.y -= (f.marah ? 105 : 85) * dt; f.x += Math.sin(f.t * 2.4) * 60 * dt; f.x = jep(f.x, 50, W - 50);
    if (f.y < TOP + F * 0.14) { const b = w.barang[f.bawa]; b.hilang = true; b.bawa = 0; w.ev.push({ e: 'hilang', i: f.bawa, x: f.x, y: f.y }); f.bawa = -1; f.st = 'patroli'; f.tt = 6.5 * c; }
  } else if (f.st === 'pingsan') { f.y += (Math.min(f.y + 40, TOP + F * 0.62) - f.y) * dt * 2; if (f.t > 1.9) { f.st = 'patroli'; f.t = 0; f.tt = 6.2 * c; } }
}
function gerakFoe(w, f, dt) {
  f.kedip = Math.max(0, f.kedip - dt); f.cd = Math.max(0, f.cd - dt);
  if (f.j === 'ratu') { if (f.puyeng > 0) { f.puyeng -= dt; return; } gerakRatu(w, f, dt); return; }
  if (f.puyeng > 0) { f.puyeng -= dt; return; }
  f.t += dt; const F = w.H - MEJA - TOP;
  if (f.st === 'tali') { // tikus berlari di tali atau rak, lalu turun
    f.x += f.dir * f.v * dt; f.arah = f.dir > 0 ? 0 : Math.PI;
    if ((f.dir > 0 && f.x > f.turun) || (f.dir < 0 && f.x < f.turun)) { f.st = 'turun'; f.vy = -60; }
    return;
  }
  if (f.st === 'turun') {
    f.vy += 620 * dt; f.y += f.vy * dt; const yb = f.lantai === 0 ? TOP + F * 0.56 - 13 : yMeja(w) - 18;
    if (f.y >= yb) { f.y = yb; f.vy = 0; f.lantai++; if (f.lantai >= 2) { f.st = 'meja'; f.tuju = pilihBarang(w); } else { f.st = 'tali'; f.dir = f.x < 200 ? 1 : -1; f.turun = f.dir > 0 ? antara(w, 230, 345) : antara(w, 55, 170); } }
    return;
  }
  if (f.st === 'meja') {
    const b = w.barang[f.tuju]; if (!b || b.hilang || b.bawa) { f.tuju = pilihBarang(w); if (f.tuju < 0) { f.x += Math.sin(f.t * 3) * 40 * dt; } return; }
    f.dir = Math.sign(b.x - f.x) || 1; f.arah = f.dir > 0 ? 0 : Math.PI; const v = f.v * 0.8 * dt;
    if (kapurKena(w, f)) return;
    if (Math.abs(b.x - f.x) < v + 3) ambil(w, f); else f.x += f.dir * v; return;
  }
  if (f.st === 'ambil') { if (f.t > 0.75) { const b = w.barang[f.tuju]; if (!b || b.hilang || (b.bawa && b.bawa !== f.id)) { f.st = f.j === 'tikus' ? 'meja' : 'datang'; f.tuju = -1; return; } b.bawa = f.id; f.bawa = f.tuju; f.st = 'kabur'; f.t = 0; f.dir = b.x < 200 ? -1 : 1; w.ev.push({ e: 'curi', i: f.bawa, x: f.x, y: f.y, j: f.j }); } return; }
  if (f.st === 'kabur') {
    if (f.j === 'tikus') { // melompat balik ke tali, lalu kabur ke sisi yang jauh: masih sempat ditimpuk
      const yt = TOP + F * 0.56 - 13; if (f.y > yt + 1) { f.y = Math.max(yt, f.y - 230 * dt); f.x += (200 - f.x) * dt * 0.5; f.dir = f.x < 200 ? 1 : -1; } else f.x += f.dir * f.v * 0.72 * dt; f.arah = f.dir > 0 ? 0 : Math.PI; }
    else { const v = Math.max(50, f.v * 1.05); f.y -= v * dt; f.x = jep(f.x + Math.sin(f.t * 2.6 + f.ph) * 46 * dt, 22, W - 22); f.arah = -Math.PI / 2 + Math.sin(f.t * 2.6 + f.ph) * 0.4; }
    if (f.y < TOP - 22 || f.x < -34 || f.x > W + 34) { const b = w.barang[f.bawa]; b.hilang = true; b.bawa = 0; f.hp = 0; f.pergi = true; w.ev.push({ e: 'hilang', i: f.bawa, x: jep(f.x, 30, W - 30), y: Math.max(TOP + 20, f.y) }); f.bawa = -1; }
    return;
  }
  if (f.j === 'nyamuk') {
    const T = tangan(w);
    if (f.elak > 0) { f.elak -= dt; f.x = jep(f.x + f.ex * 430 * dt, 18, W - 18); f.y = Math.max(TOP + 18, f.y + f.ey * 430 * dt); return; }
    if (f.cd <= 0) for (const s of w.sandals) if (s.st === 'terbang') {
      const dx = f.x - s.x, dy = f.y - s.y, d = Math.hypot(dx, dy), v = Math.hypot(s.vx, s.vy);
      if (d < 105 && (dx * s.vx + dy * s.vy) / (d * v || 1) > 0.72) { const sisi = (s.vx * dy - s.vy * dx) >= 0 ? 1 : -1; f.ex = -s.vy / v * sisi; f.ey = s.vx / v * sisi; if (f.x + f.ex * 60 < 20 || f.x + f.ex * 60 > W - 20) { f.ex *= -1; f.ey *= -1; } f.elak = 0.15; f.cd = 2.4; w.ev.push({ e: 'elak', x: f.x, y: f.y }); return; }
    }
    if (f.st === 'gigit') { if (f.t > 0.5) { w.gatal = 1.5; w.ev.push({ e: 'gatal', x: f.x, y: f.y }); f.st = 'mundur'; f.t = 0; } return; }
    if (f.st === 'mundur') { f.y -= f.v * 1.5 * dt; f.x += Math.sin(f.t * 5 + f.ph) * 120 * dt; f.x = jep(f.x, 20, W - 20); if (f.y < TOP + F * 0.35) { f.st = 'datang'; } return; }
    const a = Math.atan2(T.y + 14 - f.y, T.x - f.x) + 1.35 * Math.sin(f.t * 4.2 + f.ph); f.x = jep(f.x + Math.cos(a) * f.v * dt, -26, W + 26); f.y += Math.sin(a) * f.v * dt; f.arah = a;
    if (jrk(f.x, f.y, T.x, T.y + 14) < 36) { f.st = 'gigit'; f.t = 0; } return;
  }
  // kecoa: menuju barang di meja
  let b = w.barang[f.tuju];
  if (!b || b.hilang || b.bawa) { if (!(f.baris && f.y < TOP)) f.tuju = pilihBarang(w); b = w.barang[f.tuju]; }
  if (!b) { f.arah += Math.sin(f.t + f.ph) * dt * 2; f.x = jep(f.x + Math.cos(f.arah) * f.v * 0.5 * dt, 24, W - 24); f.y = jep(f.y + Math.sin(f.arah) * f.v * 0.4 * dt, TOP + 20, yMeja(w) - 90); return; }
  const tx = b.x, ty = yMeja(w) - 20, d = jrk(f.x, f.y, tx, ty);
  if (d < 14) { ambil(w, f); return; }
  let v = f.v;
  if (f.j === 'terbang') { const g = d > 90 ? 0.95 : 0.3; f.arah = Math.atan2(ty - f.y, tx - f.x) + g * Math.sin(f.t * 1.9 + f.ph); }
  else {
    f.tj -= dt; if (f.tj <= 0) { f.lari = !f.lari; f.tj = f.lari ? antara(w, 0.7, 1.5) : antara(w, 0.25, 0.65); }
    v = f.lari ? f.v * 1.5 : 0; const tu = Math.atan2(ty - f.y, tx - f.x) + (d > 80 ? 0.6 : 0.15) * Math.sin(f.t * 1.4 + f.ph); let q = tu - f.arah; while (q > Math.PI) q -= 6.283; while (q < -Math.PI) q += 6.283; f.arah += q * Math.min(1, dt * 6);
  }
  f.x = jep(f.x + Math.cos(f.arah) * v * dt, f.y < TOP ? 24 : -26, W + 26); f.y += Math.sin(f.arah) * v * dt;
  if (f.y > yMeja(w) - 46) kapurKena(w, f);
}
function kapurKena(w, f) { if (w.kapur > 0 && f.hp > 0 && f.st !== 'ambil') { w.kapur--; w.ev.push({ e: 'kapur', x: f.x, y: f.y }); lukai(w, f, 99, 'kapur', null); return true; } return false; }
function ambil(w, f) { f.st = 'ambil'; f.t = 0; w.ev.push({ e: 'sentuh', i: f.tuju, x: f.x, y: f.y }); }

// ---------- tumbukan ----------
function kenai(w, s, r, n) {
  for (const f of w.foes) {
    if (f.hp <= 0 || f.y < TOP + 6 || s.kena.includes(f.id) || jrk(s.x, s.y, f.x, f.y) > r + f.r) continue;
    s.kena.push(f.id); const dmg = n + (s.kecil ? 0 : lv(w, 'pantul') * Math.min(4, s.pantul)); const mati = lukai(w, f, dmg, s.kecil ? 'anak' : 'sandal', s); s.balik = true;
    if (!s.kecil && s.api) ledak(w, s, f.x, f.y);
    if (!s.kecil && lv(w, 'setrum')) setrum(w, s, f);
    if (!mati) { // yang tahan pukul memantulkan sandal
      const dx = s.x - f.x, dy = s.y - f.y, d = Math.hypot(dx, dy) || 1, nx = dx / d, ny = dy / d, vn = s.vx * nx + s.vy * ny; if (vn < 0) { s.vx -= 2 * vn * nx; s.vy -= 2 * vn * ny; } s.pantul++;
    }
  }
}
function ledak(w, s, x, y) {
  const R = lv(w, 'panas') > 1 ? 105 : 72; w.ev.push({ e: 'ledak', x, y, R });
  for (const f of w.foes) if (f.hp > 0 && !s.kena.includes(f.id) && f.y > TOP + 6 && jrk(x, y, f.x, f.y) < R + f.r * 0.5) { s.kena.push(f.id); lukai(w, f, 1, 'api', s); }
}
function setrum(w, s, asal) {
  const n = [0, 1, 2, 4][lv(w, 'setrum')]; let dari = asal; const sudah = new Set([asal.id]);
  for (let i = 0; i < n; i++) {
    let t = null, dm = 165; for (const f of w.foes) if (f.hp > 0 && !sudah.has(f.id) && f.y > TOP) { const d = jrk(dari.x, dari.y, f.x, f.y); if (d < dm) { dm = d; t = f; } }
    if (!t) break; sudah.add(t.id); w.ev.push({ e: 'setrum', x: dari.x, y: dari.y, x2: t.x, y2: t.y }); lukai(w, t, 1, 'setrum', s); dari = t;
  }
}
function kenaBenda(w, q, s) {
  q.goy = 0.4; if (s.kecil) { w.ev.push({ e: 'pantul', x: s.x, y: s.y, apa: 'kecil', n: 0 }); return; }
  const kaget = (e, t) => { w.syok = Math.max(w.syok, t); w.pecah++; w.ev.push({ e, id: q.id, x: q.x, y: q.y, hp: q.hp }); };
  if (q.jenis === 'piring') { q.hp = 0; kaget('piring', 1.5); }
  else if (q.jenis === 'tv') { if (q.rusak) { w.ev.push({ e: 'pantul', x: s.x, y: s.y, apa: 'benda', n: s.pantul }); } else { if (--q.hp <= 0) { q.rusak = true; q.hp = 99; } kaget('tv', 1.5); } }
  else if (q.jenis === 'cermin') { q.hp--; kaget('cermin', q.hp > 0 ? 0.8 : 1.5); }
  else if (q.jenis === 'bapak') { if (q.bangun > 0) w.ev.push({ e: 'pantul', x: s.x, y: s.y, apa: 'empuk', n: s.pantul }); else { q.bangun = 3; kaget('bapak', 1.5); } }
  else w.ev.push({ e: 'kain', x: s.x, y: s.y, id: q.id });
}

function gerakSandal(w, s, dt) {
  const r = jariSandal(w);
  if (s.st === 'pulang') { s.t -= dt; const k = jep(1 - s.t / s.t0, 0, 1); s.x = s.dari + (200 - s.dari) * k; if (s.t <= 0) { s.st = 'siap'; w.ev.push({ e: 'pulang', id: s.id }); } return; }
  if (s.st !== 'terbang') return;
  s.rot += dt * 19 * (s.vx >= 0 ? 1 : -1);
  gerak(w, s, r, dt, (apa, o) => {
    s.kena = []; if (o) kenaBenda(w, o, s); else w.ev.push({ e: 'pantul', x: s.x, y: s.y, apa, n: s.pantul });
    if (!s.anak && lv(w, 'beranak')) { // sandal kecil lahir di pantulan pertama
      s.anak = true; const n = [0, 2, 3, 5][lv(w, 'beranak')], a = Math.atan2(s.vy, s.vx);
      for (let i = 0; i < n; i++) { const b = a + (i - (n - 1) / 2) * (n > 3 ? 0.34 : 0.5) + (n % 2 ? 0.12 : 0); w.minis.push({ kecil: true, x: s.x, y: s.y, vx: Math.cos(b) * 640, vy: Math.sin(b) * 640, umur: 0, pantul: 0, kena: [], tid: s.tid, rot: acak(w) * 6 }); }
      w.ev.push({ e: 'beranak', x: s.x, y: s.y });
    }
  });
  if (s.st === 'terbang') kenai(w, s, r, sakitSandal(w));
  if (tertangkap(w, s)) {
    s.st = 'siap'; w.hapN++; w.hapSeri++; w.hapMaks = Math.max(w.hapMaks, w.hapSeri); const poin = 5 * Math.min(10, w.hapSeri); w.skor += poin;
    if (lv(w, 'panas')) s.siapApi = true;
    w.ev.push({ e: 'hap', x: s.x, y: s.y, seri: w.hapSeri, poin, k: w.tk[s.tid] || 0 }); selesaiLempar(w, s);
    if (lv(w, 'teriak')) { w.teriakN++; if (w.teriakN >= (lv(w, 'teriak') > 1 ? 3 : 4)) { w.teriakN = 0; teriak(w); } }
    return;
  }
  if (s.y > yMeja(w) + 8) {
    s.st = 'pulang'; s.dari = jep(s.x, 14, W - 14); s.y = yMeja(w) + 8; s.t0 = s.t = (0.75 + Math.abs(s.dari - 200) / 200 * 1.05) * [1, 0.45, 0.15][lv(w, 'jinjit')] * (dataLevel(w).licin ? 1.25 : 1); w.hapSeri = 0;
    w.ev.push({ e: 'jatuh', id: s.id, x: s.x, y: s.y, k: w.tk[s.tid] || 0 }); selesaiLempar(w, s);
  }
}
function selesaiLempar(w, s) { const k = w.tk[s.tid] || 0; if (k === 0) w.ev.push({ e: 'meleset' }); if (!w.minis.some((m) => m.tid === s.tid)) delete w.tk[s.tid]; }
function teriak(w) {
  w.ev.push({ e: 'teriak' }); const n = lv(w, 'teriak') > 1 ? 1 : 0;
  for (const f of w.foes) if (f.hp > 0) { f.puyeng = Math.max(f.puyeng, f.j === 'ratu' ? 0.9 : 2.2); if (f.j !== 'ratu' && f.j !== 'tikus') f.y = Math.max(TOP + 18, f.y - 46); if (n) lukai(w, f, n, 'teriak', null); }
}

// ---------- satu langkah waktu ----------
export function langkah(w, dt) {
  w.t += dt; w.tf += dt;
  w.syok = Math.max(0, w.syok - dt); w.gatal = Math.max(0, w.gatal - dt);
  for (const b of w.barang) if (b.balik > 0) b.balik = Math.max(0, b.balik - dt);
  const L = dataLevel(w), g = L.g[w.gel];
  if (w.fase === 'pilih' || w.fase === 'menang' || w.fase === 'kalah') return;
  if (L.angin) {
    const A = w.angin; A.t -= dt; A.a += (A.tuju - A.a) * Math.min(1, dt * 1.8);
    if (A.t <= 0) { const kuat = 130 + 45 * w.gel, lama = A.tuju; A.tuju = lama === 0 ? (acak(w) < 0.5 ? -1 : 1) * kuat : acak(w) < 0.25 ? 0 : -Math.sign(lama) * kuat * antara(w, 0.7, 1.1); A.t = antara(w, 5, 8); w.ev.push({ e: 'angin', a: A.tuju }); }
  }
  for (const q of w.rint) { q.goy = Math.max(0, q.goy - dt); if (q.jenis === 'kain') q.x = q.x0 + q.amp * Math.sin(w.t * q.om + q.ph); if (q.bangun > 0) { q.bangun = Math.max(0, q.bangun - dt); if (!q.bangun) w.ev.push({ e: 'tidurLagi', x: q.x, y: q.y }); } }
  for (const s of w.sandals) gerakSandal(w, s, dt);
  for (const m of w.minis) { gerak(w, m, 10, dt, (apa, o) => { m.kena = []; if (o) kenaBenda(w, o, m); else w.ev.push({ e: 'pantul', apa: 'kecil', x: m.x, y: m.y, n: m.pantul }); }); m.rot += dt * 22; kenai(w, m, 10, 1); if (m.umur > 2.1 || m.y > yMeja(w)) { m.mati = true; w.ev.push({ e: 'puf', x: m.x, y: m.y }); } }
  if (w.minis.some((m) => m.mati)) w.minis = w.minis.filter((m) => !m.mati);

  if (w.fase === 'siap') { if (w.tf > 1.5) mulaiGelombang(w); return; }
  if (w.fase === 'main') {
    w.tg += dt; w.tSpawn -= dt;
    // kalau lapangan kosong, yang berikutnya dipercepat supaya tidak ada waktu mati
    if (w.sisa > 0 && w.foes.length === 0 && w.tSpawn > 0.55) w.tSpawn = 0.55;
    if (w.sisa > 0 && w.tSpawn <= 0) { datangkan(w); w.tSpawn = antara(w, g.jeda[0], g.jeda[1]); }
  }
  for (const f of w.foes.slice()) if (f.hp > 0) gerakFoe(w, f, dt);
  // saling menjauh sedikit, supaya tidak menumpuk jadi satu gumpalan
  for (let i = 0; i < w.foes.length; i++) { const a = w.foes[i]; if (a.st !== 'datang' || a.j === 'ratu') continue; for (let j = i + 1; j < w.foes.length; j++) { const b = w.foes[j]; if (b.st !== 'datang' || b.j === 'ratu') continue; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, m = (a.r + b.r) * 0.92; if (d < m) { const k = (m - d) / d * 1.6 * dt; a.x -= dx * k; a.y -= dy * k * 0.6; b.x += dx * k; b.y += dy * k * 0.6; } } }
  if (w.foes.some((f) => f.hp <= 0)) w.foes = w.foes.filter((f) => f.hp > 0);
  if (w.fase === 'main') {
    if (w.barang.every((b) => b.hilang)) { w.fase = 'tumbang'; w.tf = 0; w.ev.push({ e: 'tumbang' }); return; }
    if (w.sisa <= 0 && !w.foes.length) { w.fase = 'bersih'; w.tf = 0; const akhir = w.gel >= L.g.length - 1; w.ev.push({ e: 'bersih', akhir }); }
  } else if (w.fase === 'tumbang') { if (w.tf > 1.6) { w.fase = 'kalah'; w.ev.push({ e: 'kalah' }); } }
  else if (w.fase === 'bersih' && w.tf > (g.bos ? 2.2 : 1.1) && w.sandals.every((s) => s.st === 'siap' || w.tf > 2.4)) {
    for (const s of w.sandals) if (s.st !== 'siap') s.st = 'siap';
    w.minis = []; w.tk = {};
    if (w.gel >= L.g.length - 1) { w.skor += sisaBarang(w) * 50; w.fase = 'menang'; w.ev.push({ e: 'menang', bintang: bintang(w) }); }
    else { w.gel++; w.fase = 'pilih'; w.tf = 0; w.tawar = tawarkan(w); w.ev.push({ e: 'pilih' }); }
  }
}
export const sisaBarang = (w) => w.barang.filter((b) => !b.hilang).length;
export function syarat3(w) {
  const q = dataLevel(w).bintang3;
  return q.jenis === 'hap' ? w.hapN >= q.n : q.jenis === 'utuh' ? w.pecah <= q.n : q.jenis === 'beruntun' ? w.beruntun >= q.n : sisaBarang(w) >= q.n;
}
// bintang 1 = menang, 2 = paling banyak satu barang hilang, 3 = tantangan khas level
export const rincianBintang = (w) => [true, sisaBarang(w) >= 3, syarat3(w)];
export const bintang = (w) => rincianBintang(w).filter(Boolean).length;
export function majuGelombang(w) { const L = dataLevel(w), n = L.g[w.gel].n || 1; if (L.g[w.gel].bos) { const r = w.foes.find((f) => f.j === 'ratu'); return w.fase === 'main' ? 1 - (r ? r.hp / r.hpm : 0) : w.fase === 'siap' ? 0 : 1; } return w.fase === 'siap' || w.fase === 'pilih' ? 0 : jep((n - w.sisa - w.foes.length) / n, 0, 1); }
