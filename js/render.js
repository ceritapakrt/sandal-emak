// ============================================================
//  SANDAL EMAK — PENGGAMBAR: dunia, efek, dan rasa gerak
// ============================================================
import * as D from './data.js';
import * as A from './art.js';
import * as C from './core.js';
import { gambarLatar, gambarMeja } from './latar.js';
const { W, TOP, MEJA } = D, TAU = Math.PI * 2, G = A.G, jep = A.jep;
const HURUF = '"Lilita One","Baloo 2",system-ui,sans-serif', TEKS = '"Baloo 2",system-ui,sans-serif';
const ac = (a, b) => a + Math.random() * (b - a);

export class Penggambar {
  constructor(cv) { this.cv = cv; this.c = cv.getContext('2d', { alpha: false }); this.ringan = false; this.t = 0; this.bersih(); }
  bersih() { this.p = []; this.txt = []; this.gepeng = []; this.cincin = []; this.kilat = []; this.jejak = {}; this.goyang = 0; this.putih = 0; this.emo = null; this.ucap = null; this.petir = 0; this.muka = 'sinis'; this.mukaT = 0; this.barangJ = {}; this.garisBidik = null; this.tarik = null; this.spanduk = null; this.zoom = 0; }
  ukur(w, h, dpr) { this.H = h; this.dpr = dpr; this.skala = w / W; this.cv.width = Math.round(w * dpr); this.cv.height = Math.round(h * this.skala * dpr); this.cv.style.width = w + 'px'; this.cv.style.height = h * this.skala + 'px'; this.latarId = null; }
  siapkan(id) {
    const kunci = id + this.H + this.cv.width; if (this.latarId === kunci) return; this.latarId = kunci; const s = this.cv.width / W;
    const buat = (fn, alpha, y0 = 0, hh = this.H) => { const k = document.createElement('canvas'); k.width = this.cv.width; k.height = Math.ceil(hh * s); const c = k.getContext('2d', { alpha }); c.scale(s, s); c.translate(0, -y0); fn(c, id, this.H); return k; };
    this.latar = buat(gambarLatar, false); this.mejaY = this.H - MEJA - 8; this.meja = buat(gambarMeja, true, this.mejaY, MEJA + 8);
  }
  // ---------- kejadian menjadi efek ----------
  emosi(pose, lama, o = {}) { this.emo = { pose, t: 0, lama, ...o }; }
  bicara(teks, siapa = 'emak', lama = 2.3, utama = 0) { if (this.ucap && this.ucap.utama > utama && this.ucap.t < this.ucap.lama * 0.8) return; this.ucap = { teks, siapa, t: 0, lama, utama }; }
  tulis(x, y, s, o = {}) { if (this.txt.length > 16) this.txt.shift(); this.txt.push({ x: jep(x, 44, W - 44), y: Math.max(TOP + 26, y), s, t: 0, lama: 0.8, u: 20, w: '#fff', ...o }); }
  percik(x, y, n, o = {}) { if (this.ringan) n = Math.ceil(n * 0.4); for (let i = 0; i < n && this.p.length < 170; i++) { const a = o.a === undefined ? ac(0, TAU) : o.a + ac(-1, 1) * (o.sb || 0.6), v = ac(0.35, 1) * (o.v || 190); this.p.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.naik || 0), g: o.g === undefined ? 420 : o.g, r: ac(0.6, 1.2) * (o.r || 4), w: Array.isArray(o.w) ? o.w[Math.floor(Math.random() * o.w.length)] : o.w || '#fff', t: 0, lama: ac(0.6, 1.1) * (o.lama || 0.5), b: o.b || 'bulat', rot: ac(0, 6), vr: ac(-9, 9) }); } }
  ledakan(x, y, r, warna, tebal = 7) { this.cincin.push({ x, y, r, w: warna, t: 0, lama: 0.36, tebal }); }
  kejadian(e, w) {
    const T = C.tangan(w);
    switch (e.e) {
      case 'lempar': this.emosi('lempar', 0.3, { bidik: e.sudut }); this.jejak[e.id] = []; this.percik(T.x, T.y, 5, { a: -e.sudut, sb: 0.3, v: 240, w: '#fff', r: 3, lama: 0.25, g: 0 }); break;
      case 'mati': {
        const besar = e.j === 'ratu', k = e.k, arah = Math.atan2(e.vy, e.vx); this.gepeng.push({ j: e.j, x: e.x, y: e.y, vx: jep(e.vx * 0.22, -150, 150) + ac(-40, 40), vy: -190 - Math.random() * 90, rot: 0, vr: ac(-9, 9), t: 0, lama: besar ? 1.7 : 0.95, arah: e.arah, helm: false }); if (this.gepeng.length > 12) this.gepeng.shift();
        this.cincin.push({ x: e.x, y: e.y, t: 0, lama: 0.2 + 0.02 * k, r: besar ? 110 : 26 + 5 * Math.min(k, 6), w: k > 1 ? '#ffd23f' : '#fff', bintang: true, rot: ac(0, 1) });
        this.percik(e.x, e.y, besar ? 50 : 7 + 2 * Math.min(k, 6), { a: e.sebab === 'sandal' ? arah : undefined, sb: 1.5, v: besar ? 420 : 250, w: besar ? ['#ffd23f', '#ff5d8f', '#fff', '#7fe3ff'] : ['#ffe28a', '#fff', '#c97435'], r: besar ? 7 : 4, lama: besar ? 1.1 : 0.5, naik: 60 });
        this.goyang = Math.max(this.goyang, besar ? 16 : 2.2 + 1.5 * Math.min(k, 6));
        if (besar) { this.tulis(e.x, e.y - 10, 'PLAAAK!!!', { u: 54, w: '#ffd23f', lama: 1.6, miring: -0.08 }); this.putih = 0.8; }
        else if (k > 1) this.tulis(e.x, e.y - 18, k + ' SEKALIGUS!', { u: Math.min(38, 21 + k * 3), w: ['#fff', '#fff', '#ffd23f', '#ffa21f', '#ff6b6b', '#ff5dc8'][Math.min(k, 5)], lama: 0.95, miring: ac(-0.1, 0.1), kel: 'k' });
        else this.tulis(e.x, e.y - 14, Math.random() < 0.4 ? 'PLAK!' : '+' + e.poin, { u: 21, miring: ac(-0.15, 0.15) }); break;
      }
      case 'tahan': this.cincin.push({ x: e.x, y: e.y, t: 0, lama: 0.16, r: 24, w: '#fff', bintang: true, rot: ac(0, 1) }); this.goyang = Math.max(this.goyang, 3); if (e.j === 'helm') { this.tulis(e.x, e.y - 20, 'TONG!', { u: 22, w: '#ffb3b3' }); this.p.push({ x: e.x, y: e.y, vx: ac(-90, 90), vy: -260, g: 620, r: 11, w: '#d7263d', t: 0, lama: 1, b: 'tutup', rot: 0, vr: 12 }); } else this.tulis(e.x, e.y - 20, 'Aduh!', { u: 19 }); break;
      case 'pantul': if (e.apa === 'kecil') { this.percik(e.x, e.y, 2, { v: 90, w: '#fff', r: 2.4, lama: 0.22, g: 0 }); break; } this.percik(e.x, e.y, 6, { v: 130, w: ['#fff', '#ffe28a'], r: 3, lama: 0.3, g: 60 }); this.ledakan(e.x, e.y, 22, 'rgba(255,255,255,.9)', 4); this.goyang = Math.max(this.goyang, 1.2); break;
      case 'kain': this.percik(e.x, e.y, 4, { v: 80, w: '#fff', r: 5, lama: 0.4, g: -30, b: 'asap' }); break;
      case 'hap': this.emosi('hap', 0.42); this.ledakan(T.x + 8, T.y - 10, 44, '#7dffb0', 7); this.percik(T.x + 8, T.y - 10, 8, { v: 170, w: ['#7dffb0', '#fff'], r: 3.4, lama: 0.4, g: 0 }); this.tulis(T.x + 8, T.y - 30, e.seri > 1 ? `HAP! x${e.seri}` : 'HAP!', { u: Math.min(36, 25 + e.seri), w: '#7dffb0', lama: 0.75, kel: 'hap' }); if (e.seri % 5 === 0) this.bicara(pilih(D.KATA.hap), 'emak', 1.6, 0); break;
      case 'jatuh': this.percik(e.x, e.y, 5, { a: -Math.PI / 2, sb: 1.2, v: 90, w: '#fff', r: 5, lama: 0.4, g: 0, b: 'asap' }); break;
      case 'pulang': this.percik(200, w.H - MEJA - 40, 3, { v: 60, w: '#fff', r: 2.5, lama: 0.25, g: 0 }); break;
      case 'curi': this.bicara(pilih(D.KATA.curi), 'emak', 1.8, 1); this.tulis(e.x, e.y - 24, 'DICURI!', { u: 23, w: '#ff8a8a', lama: 1 }); this.muka = 'kaget'; this.mukaT = 1; break;
      case 'selamat': this.barangJ[e.i] = { x: e.x, y: e.y + 14, t: 0 }; this.tulis(e.x, e.y - 30, 'SELAMAT!', { u: 23, w: '#8affc1', lama: 0.95 }); break;
      case 'hilang': this.bicara(pilih(D.KATA.hilang), 'emak', 2.4, 2); this.emosi('sedih', 1.2); this.goyang = Math.max(this.goyang, 6); this.merah = 0.5; this.tulis(e.x, e.y + 14, 'HILANG!', { u: 28, w: '#ff6b6b', lama: 1.1 }); break;
      case 'piring': case 'cermin': this.percik(e.x, e.y, 22, { v: 260, w: e.e === 'piring' ? ['#fff', '#3a86ff', '#eaf4ff'] : ['#c9f0ff', '#fff'], r: 7, lama: 0.9, b: 'pecahan' }); this.goyang = 9; this.tulis(e.x, e.y - 20, e.e === 'cermin' && e.hp > 0 ? 'RETAK!' : 'PRANGG!', { u: 32, w: '#ff8a8a', lama: 1.1, miring: -0.1 }); this.bicara(pilih(D.KATA[e.e]), 'emak', 2.6, 3); break;
      case 'tv': this.percik(e.x, e.y, 16, { v: 230, w: ['#ffd23f', '#7fe3ff', '#fff'], r: 4, lama: 0.6 }); this.goyang = 8; this.tulis(e.x, e.y - 40, 'BZZZT!', { u: 30, w: '#7fe3ff', lama: 1 }); this.bicara(pilih(D.KATA.tv), 'emak', 2.6, 3); break;
      case 'bapak': this.goyang = 5; this.tulis(e.x, e.y - 58, 'HEH?!', { u: 30, w: '#ffd23f', lama: 1 }); this.bicara(pilih(D.KATA.bapak), 'bapak', 2.6, 3); break;
      case 'gatal': this.tulis(T.x, T.y - 24, 'Gatal!', { u: 26, w: '#ff9fb0', lama: 1 }); this.bicara(pilih(D.KATA.gatal), 'emak', 1.6, 2); break;
      case 'elak': this.tulis(e.x, e.y - 16, 'Wus!', { u: 17, w: '#d8f4ff', lama: 0.5 }); break;
      case 'ledak': this.cincin.push({ x: e.x, y: e.y, t: 0, lama: 0.34, r: e.R, w: '#ff8c1a', api: true }); this.percik(e.x, e.y, 16, { v: 260, w: ['#ffd23f', '#ff7a1a', '#ff4d2e'], r: 7, lama: 0.5, g: -60 }); this.goyang = Math.max(this.goyang, 7); break;
      case 'setrum': this.kilat.push({ a: [e.x, e.y, e.x2, e.y2], t: 0, lama: 0.22 }); break;
      case 'beranak': this.percik(e.x, e.y, 10, { v: 200, w: ['#ff9ec4', '#fff'], r: 4, lama: 0.4, g: 0, b: 'hati' }); break;
      case 'puf': this.percik(e.x, e.y, 3, { v: 50, w: '#fff', r: 5, lama: 0.3, g: 0, b: 'asap' }); break;
      case 'kapur': this.percik(e.x, w.H - MEJA - 14, 14, { v: 150, w: '#fff', r: 7, lama: 0.6, g: -20, b: 'asap' }); this.tulis(e.x, e.y - 24, 'Kena kapur!', { u: 19, w: '#dbe6ff' }); break;
      case 'teriak': this.emosi('teriak', 0.9); for (let i = 0; i < 4; i++) this.cincin.push({ x: T.x, y: T.y + 26, t: -i * 0.09, lama: 0.6, r: 420, w: ['#ff3d81', '#ff7ba5', '#ffb3cc', '#fff'][i], tebal: 12 }); this.tulis(200, T.y - 90, 'HEEEEEH!!!', { u: 46, w: '#ff5d9e', lama: 1.1, miring: -0.05 }); this.goyang = 12; break;
      case 'gelombang': break;
      case 'angin': if (e.a) this.tulis(200, TOP + 40, e.a > 0 ? 'Angin ke kanan »' : '« Angin ke kiri', { u: 21, w: '#e6fbff', lama: 1.4, diam: true }); break;
      case 'ratu': this.bicara(D.KATA.ratu[0], 'ratu', 3, 4); break;
      case 'ratuKena': this.cincin.push({ x: e.x, y: e.y, t: 0, lama: 0.18, r: 44, w: '#fff', bintang: true, rot: ac(0, 1) }); this.goyang = Math.max(this.goyang, 5); this.tulis(e.x + ac(-30, 30), e.y - 50, '-' + e.n, { u: 25, w: '#ffd23f', lama: 0.6 }); break;
      case 'ratuMarah': this.p.push({ x: e.x, y: e.y - 40, vx: 90, vy: -330, g: 620, r: 1, w: '#fff', t: 0, lama: 1.6, b: 'mahkota', rot: 0, vr: 7 }); this.goyang = 12; this.bicara(D.KATA.ratuMarah[0], 'ratu', 2.4, 4); this.petir = 0.5; break;
      case 'ratuAncang': this.tulis(e.x, e.y - 66, 'AWAS!', { u: 32, w: '#ff6b6b', lama: 0.9 }); this.bicara('Pukul sekarang, sebelum dia menukik!', 'emak', 1.6, 2); break;
      case 'ratuPingsan': this.tulis(e.x, e.y - 60, 'PUSING! x2', { u: 28, w: '#8affc1', lama: 1.2 }); this.goyang = 8; break;
      case 'bersih': this.emosi('menang', e.akhir ? 2.6 : 1.2); if (e.akhir) this.hujanKertas(); break;
      case 'tumbang': this.emosi('sedih', 9); this.muka = 'geleng'; this.mukaT = 9; break;
    }
  }
  hujanKertas() { for (let i = 0; i < (this.ringan ? 24 : 70); i++) this.p.push({ x: ac(0, W), y: ac(-160, 20), vx: ac(-30, 30), vy: ac(60, 170), g: 40, r: ac(4, 8), w: ['#ffd23f', '#ff5d8f', '#2ec4b6', '#7b4bd6', '#fff'][i % 5], t: 0, lama: ac(2, 3.4), b: 'kertas', rot: ac(0, 6), vr: ac(-8, 8) }); }
  // ---------- gerak efek ----------
  maju(dt) {
    this.t += dt; this.goyang *= Math.exp(-dt * 11); this.putih = Math.max(0, this.putih - dt * 2.2); this.merah = Math.max(0, (this.merah || 0) - dt); this.petir = Math.max(0, this.petir - dt); if (this.mukaT > 0 && (this.mukaT -= dt) <= 0) this.muka = 'sinis';
    for (const q of this.p) { q.t += dt; q.vy += q.g * dt; if (q.b === 'asap') { q.vx *= 1 - 3 * dt; q.vy *= 1 - 3 * dt; } q.x += q.vx * dt; q.y += q.vy * dt; q.rot += q.vr * dt; if (q.b === 'kertas') q.vy = Math.min(q.vy, 150); } this.p = this.p.filter((q) => q.t < q.lama && q.y < this.H + 40);
    for (const q of this.gepeng) { q.t += dt; q.vy += 760 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.rot += q.vr * dt; } this.gepeng = this.gepeng.filter((q) => q.t < q.lama && q.y < this.H + 80);
    for (const L of [this.txt, this.cincin, this.kilat]) for (const q of L) q.t += dt; this.txt = this.txt.filter((q) => q.t < q.lama); this.cincin = this.cincin.filter((q) => q.t < q.lama); this.kilat = this.kilat.filter((q) => q.t < q.lama);
    if (this.emo) { this.emo.t += dt; if (this.emo.t > this.emo.lama) this.emo = null; } if (this.ucap) { this.ucap.t += dt; if (this.ucap.t > this.ucap.lama) this.ucap = null; }
    for (const k in this.barangJ) { this.barangJ[k].t += dt; if (this.barangJ[k].t > 0.5) delete this.barangJ[k]; } if (this.spanduk) { this.spanduk.t += dt; if (this.spanduk.t > this.spanduk.lama) this.spanduk = null; }
  }
  judul(a, b, lama = 1.5) { this.spanduk = { a, b, t: 0, lama }; }
  // ---------- gambar satu bingkai ----------
  gambar(w) {
    const c = this.c, L = C.dataLevel(w), s = this.cv.width / W, H = this.H, t = this.t; this.siapkan(L.id); c.setTransform(1, 0, 0, 1, 0, 0);
    const gx = this.goyang > 0.3 ? Math.sin(t * 91) * this.goyang * 0.5 : 0, gy = this.goyang > 0.3 ? Math.cos(t * 77) * this.goyang * 0.5 : 0; c.drawImage(this.latar, 0, 0); if (gx || gy) c.drawImage(this.latar, gx * s, gy * s); c.setTransform(s, 0, 0, s, gx * s, gy * s);
    this.hidupkanLatar(c, w, t);
    for (const q of w.rint) if (q.hp > 0) { const j = q.goy > 0 ? Math.sin(t * 60) * q.goy * 9 : 0; if (q.jenis === 'piring') A.piring(c, q.x + j, q.y); else if (q.jenis === 'tv') A.tv(c, q.x + j, q.y, q, t); else if (q.jenis === 'bapak') { A.bapak(c, q.x + j, q.y, q, t); if (!(q.bangun > 0)) this.zzz(c, q.x - 44, q.y - 26, t); } else if (q.jenis === 'cermin') A.cermin(c, q.x + j, q.y, q); else if (q.jenis === 'kain') A.kain(c, q.x, q.y, q, t, w.angin.a); }
    if (w.kapur > 0) { const y = C.yMeja(w) - 7; A.garis(c, [16, y, W - 16, y], 8, 'rgba(255,255,255,.95)'); A.garis(c, [16, y, W - 16, y], 2.4, '#b9c9ff'); }
    // serangga yang merayap lebih dulu, yang terbang di atasnya
    const atas = (f) => f.j === 'terbang' || f.j === 'nyamuk' || f.j === 'ratu'; for (const f of w.foes) if (!atas(f)) this.foe(c, w, f, t); for (const f of w.foes) if (atas(f)) this.foe(c, w, f, t);
    c.drawImage(this.latar, 0, 0, this.latar.width, Math.round((TOP + 1.5) * s), 0, 0, W, Math.round((TOP + 1.5) * s) / s); // balok atas menutupi serangga yang baru masuk
    this.emak(c, w, t); c.drawImage(this.meja, 0, this.mejaY, W, this.meja.height / s);
    this.barang(c, w, t); A.pakrt(c, 41, H - 5, 0.72, { t, rupa: this.mukaT > 0 ? this.muka : 'sinis', lx: 0.55, ly: -0.5 });
    if (L.gelap) this.gelap(c, w, t);
    for (const q of this.gepeng) this.mati(c, q);
    this.bidik(c, w, t); this.sandal(c, w, t);
    this.efek(c); if (this.ucap) this.balon(c, H); if (this.spanduk) this.gambarSpanduk(c, H); if (this.tarik) this.karet(c);
    c.setTransform(s, 0, 0, s, 0, 0); if (this.merah > 0) { const g = c.createRadialGradient(200, H / 2, H * 0.25, 200, H / 2, H * 0.62); g.addColorStop(0, 'rgba(255,40,60,0)'); g.addColorStop(1, `rgba(255,40,60,${this.merah * 0.9})`); c.fillStyle = g; c.fillRect(0, 0, W, H); } if (this.putih > 0) { c.fillStyle = `rgba(255,255,255,${this.putih})`; c.fillRect(0, 0, W, H); }
  }
  hidupkanLatar(c, w, t) {
    const id = C.dataLevel(w).id, H = this.H, F = H - MEJA - TOP; if (this.ringan) return;
    if (id === 'dapur' || id === 'gelap') { c.fillStyle = id === 'gelap' ? 'rgba(200,200,255,.13)' : 'rgba(255,255,255,.6)'; for (let i = 0; i < 3; i++) { const k = (t * 0.4 + i / 3) % 1; c.globalAlpha = 1 - k; c.beginPath(); c.arc(70 + Math.sin(k * 6 + i) * 7, H - MEJA - 148 - k * 46, 5 + k * 9, 0, TAU); c.fill(); } c.globalAlpha = 1; }
    if (id === 'mandi') { c.strokeStyle = 'rgba(80,190,230,.6)'; c.lineWidth = 2.6; c.lineCap = 'round'; for (let i = 0; i < 8; i++) { const k = (t * 1.5 + i * 0.37) % 1, X = 176 + (i * 13) % 50, y = TOP + F * 0.1 + 24 + k * 92; c.globalAlpha = 1 - k; c.beginPath(); c.moveTo(X + (X - 200) * k * 0.4, y); c.lineTo(X + (X - 200) * k * 0.46, y + 10); c.stroke(); } c.globalAlpha = 1; }
    if (id === 'jemuran') { const a = w.angin.a; if (Math.abs(a) > 30) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3; c.lineCap = 'round'; const d = Math.sign(a); for (let i = 0; i < 7; i++) { const k = (t * (0.35 + Math.abs(a) / 420) + i * 0.29) % 1, X = d > 0 ? -70 + k * 540 : 470 - k * 540, y = TOP + 40 + ((i * 97) % (F - 90)); c.globalAlpha = Math.sin(k * Math.PI) * 0.8; c.beginPath(); c.moveTo(X, y); c.bezierCurveTo(X + d * 24, y - 7, X + d * 40, y + 7, X + d * 64, y); c.stroke(); if (i % 2) { c.save(); c.translate(X + d * 80, y + Math.sin(t * 5 + i) * 9); c.rotate(t * 4 + i); c.beginPath(); c.ellipse(0, 0, 7, 3.4, 0, 0, TAU); c.fillStyle = '#7ac95f'; c.fill(); c.restore(); } } c.globalAlpha = 1; } }
  }
  zzz(c, x, y, t) { c.fillStyle = '#6a5fd0'; for (let i = 0; i < 3; i++) { const k = (t * 0.35 + i / 3) % 1; c.globalAlpha = Math.sin(k * Math.PI); c.font = `${12 + k * 13}px ${HURUF}`; c.fillText('Z', x + Math.sin(k * 5) * 6 - k * 12, y - k * 42); } c.globalAlpha = 1; }
  foe(c, w, f, t) {
    const melayang = f.j === 'terbang' || f.j === 'nyamuk' || f.j === 'ratu', gp = f.t + f.ph; c.fillStyle = 'rgba(50,20,40,.17)'; c.beginPath(); if (melayang) c.ellipse(f.x + 12, f.y + (f.j === 'ratu' ? 52 : 34), f.r * 0.8, f.r * 0.32, 0, 0, TAU); else c.ellipse(f.x + 4, f.y + (f.j === 'tikus' ? 14 : 6), f.r * 1.1, f.r * (f.j === 'tikus' ? 0.35 : 0.85), 0, 0, TAU); c.fill();
    const j = f.kedip > 0 ? 1 + f.kedip * 1.6 : 1, x = f.x + (f.puyeng > 0 ? Math.sin(t * 40) * 1.6 : 0), y = f.y;
    if (f.bawa >= 0) { c.save(); A.barang(c, w.barang[f.bawa].j, x, y + (f.j === 'ratu' ? 84 : f.j === 'tikus' ? -8 : melayang ? 54 : 34), 0.8, { rot: Math.sin(t * 9) * 0.12 }); c.restore(); }
    if (f.j === 'jalan') A.kecoa(c, x, y, f, gp, { S: 1.02, gx: j, gy: j, lari: f.st === 'kabur' || (f.lari && f.puyeng <= 0) }); else if (f.j === 'helm') A.kecoa(c, x, y, f, gp, { S: 1.1, helm: f.hp > 1, gx: j, gy: j, lari: f.st === 'kabur' || (f.lari && f.puyeng <= 0) }); else if (f.j === 'anak') A.kecoa(c, x, y, f, gp, { S: 0.72, anak: true, gx: j, gy: j }); else if (f.j === 'terbang') A.terbang(c, x, y, f, gp, { gx: j, gy: j }); else if (f.j === 'nyamuk') A.nyamuk(c, x, y, f, gp, { S: 1.05, gx: j, gy: j }); else if (f.j === 'tikus') A.tikus(c, x, y, f, gp, { gx: j, gy: j }); else A.ratu(c, x, y, f, t, { gx: j, gy: 2 - j });
    if (f.puyeng > 0 || f.st === 'pingsan') { const r = f.j === 'ratu' ? 34 : 16, yy = y - (f.j === 'ratu' ? 58 : f.r + 6); for (let i = 0; i < 3; i++) { const a = t * 5 + i * TAU / 3; A.bintangP(c, x + Math.cos(a) * r, yy + Math.sin(a) * r * 0.32, 5.5, 2.4, 5, a); A.isi(c, '#ffd23f', 1.8); } }
    if (f.st === 'ancang') { const k = 0.5 + 0.5 * Math.sin(t * 24); c.beginPath(); c.arc(x, y, 58 + k * 6, 0, TAU); c.lineWidth = 5; c.strokeStyle = `rgba(255,70,90,${0.4 + k * 0.5})`; c.stroke(); }
    if (f.st === 'ambil') { c.font = `20px ${HURUF}`; c.textAlign = 'center'; this.teks(c, '!', x, y - f.r - 8, '#ff6b6b', 5); }
  }
  mati(c, q) {
    const k = q.t / q.lama, S = q.j === 'ratu' ? 1 : 1.04, sq = q.t < 0.12 ? 1 + (0.12 - q.t) * 4 : 1; c.save(); c.globalAlpha = k > 0.7 ? (1 - k) / 0.3 : 1; c.translate(q.x, q.y); c.rotate(q.rot); const f = { arah: Math.PI / 2, x: 0, hp: 1, dir: 1, puyeng: 1 }, o = { S, gx: sq, gy: 2 - sq > 0.6 ? 2 - sq : 0.6, x: true, lari: false };
    if (q.j === 'terbang') A.terbang(c, 0, 0, f, 1, o); else if (q.j === 'nyamuk') A.nyamuk(c, 0, 0, f, 1, o); else if (q.j === 'tikus') A.tikus(c, 0, 0, f, 1, o); else if (q.j === 'ratu') A.ratu(c, 0, 0, { marah: true }, 1, o); else A.kecoa(c, 0, 0, f, 1, { ...o, S: q.j === 'anak' ? 0.72 : S, anak: q.j === 'anak' }); c.restore();
  }
  emak(c, w, t) {
    const n = C.siapN(w); let o = { pose: 'siap', t, tangan2: n, bidik: this.sudut === undefined ? Math.PI / 2 + Math.sin(t * 0.7) * 0.4 : this.sudut, api: w.sandals.some((s) => s.st === 'siap' && s.siapApi) }; const e = this.emo;
    if (this.tarik && this.tarik.sah && C.bisaLempar(w)) { o.pose = 'tarik'; o.tarik = this.tarik.k; o.bidik = this.tarik.sudut; }
    if (w.syok > 0) o.pose = 'kaget'; else if (w.gatal > 0) o.pose = 'gatal'; else if (e && !(o.pose === 'tarik' && e.pose !== 'lempar')) { o.pose = e.pose; o.k = e.t / e.lama; if (e.bidik !== undefined) o.bidik = e.bidik; if (e.pose === 'teriak') { o.pose = 'menang'; } }
    A.emak(c, W / 2, w.H - MEJA + 2, 0.86, o);
    if (o.pose === 'siap' && n === 0) { c.font = `17px ${HURUF}`; c.textAlign = 'center'; this.teks(c, 'Tunggu sandal…', 200, w.H - MEJA - 146, '#fff', 5); }
    if (w.syok > 0 || w.gatal > 0) { const k = Math.max(w.syok / 1.5, w.gatal / 1.5); c.beginPath(); c.arc(200, w.H - MEJA - 150, 11, -Math.PI / 2, -Math.PI / 2 + TAU * k); c.lineWidth = 11; c.strokeStyle = G; c.lineCap = 'butt'; c.stroke(); c.lineWidth = 6; c.strokeStyle = '#ff6b6b'; c.stroke(); }
  }
  barang(c, w, t) { const y = C.yMeja(w) + 10; w.barang.forEach((b, i) => { if (b.hilang) { c.setLineDash([4, 5]); c.beginPath(); c.ellipse(b.x, y - 3, 21, 6.5, 0, 0, TAU); c.lineWidth = 2.4; c.strokeStyle = 'rgba(58,29,43,.55)'; c.stroke(); c.setLineDash([]); return; } if (b.bawa) return; const q = this.barangJ[i]; if (q) { const k = A.halus(jep(q.t / 0.45, 0, 1)); A.barang(c, b.j, q.x + (b.x - q.x) * k, q.y + (y - q.y) * k - Math.sin(k * Math.PI) * 46, 1, { rot: (1 - k) * 5 }); return; } const inc = w.foes.some((f) => f.st === 'ambil' && f.tuju === i); A.barang(c, b.j, b.x + (inc ? Math.sin(t * 40) * 2.5 : 0), y, 1.02, { gy: 1 + Math.sin(t * 2 + i) * 0.012 }); }); }
  sandal(c, w, t) {
    const r = C.jariSandal(w) / D.R_SANDAL; for (const s of w.sandals) {
      const J = this.jejak[s.id] || (this.jejak[s.id] = []), bp = s.id === 2;
      if (s.st === 'terbang') {
        J.push(s.x, s.y); if (J.length > 22) J.splice(0, J.length - 22); if (!this.ringan) for (let i = 2; i < J.length; i += 2) { const k = i / J.length; c.beginPath(); c.moveTo(J[i - 2], J[i - 1]); c.lineTo(J[i], J[i + 1]); c.lineWidth = 19 * r * k; c.lineCap = 'round'; c.strokeStyle = s.api ? `rgba(255,140,26,${k * 0.5})` : `rgba(255,255,255,${k * 0.42})`; c.stroke(); }
        if (s.api && Math.random() < 0.7) this.percik(s.x, s.y, 1, { v: 40, w: ['#ffd23f', '#ff7a1a'], r: 5, lama: 0.4, g: -120 }); A.sandal(c, s.x, s.y, s.rot, 0.98 * r, { api: s.api, bapak: bp });
      } else { if (J.length) J.length = 0; if (s.st === 'pulang') { const k = 1 - s.t / s.t0, y = C.yMeja(w) + 6 - Math.abs(Math.sin(k * Math.PI * Math.max(2, Math.round(s.t0 * 4)))) * 24; A.sandal(c, s.x, y - 14, Math.sin(t * 16) * 0.22, 0.86, { wajah: true, bapak: bp }); } }
    } for (const m of w.minis) A.sandal(c, m.x, m.y, m.rot, 0.56, {});
  }
  bidik(c, w, t) {
    const q = this.tarik; if (!q || !q.sah || !C.bisaLempar(w)) return; const R = C.ramal(w, q.sudut), n = R.pts.length; let jl = -(t * 90) % 17, ox = R.pts[0][0], oy = R.pts[0][1], tot = 0;
    c.fillStyle = '#fff'; const titik = []; for (let i = 1; i < n; i++) { const [x, y] = R.pts[i], d = Math.hypot(x - ox, y - oy); let k = 17 - jl; if (jl < 0) k = -jl; for (let z = 17 - ((jl % 17) + 17) % 17; z <= d; z += 17) titik.push([ox + (x - ox) * z / d, oy + (y - oy) * z / d, tot + z]); jl = (((jl + d) % 17) + 17) % 17; tot += d; ox = x; oy = y; }
    const mx = tot || 1; for (const wrn of [0, 1]) { for (const [x, y, z] of titik) { if (z < 24) continue; const k = 1 - z / mx * 0.62, rr = 4.6 * k + (wrn ? 0 : 2); c.beginPath(); c.arc(x, y, rr, 0, TAU); c.fillStyle = wrn ? (R.hap ? '#8affc1' : '#fff') : 'rgba(58,29,43,.75)'; c.fill(); } }
    for (const [x, y, k] of R.pts) if (k) { c.beginPath(); c.arc(x, y, 9, 0, TAU); c.lineWidth = 6; c.strokeStyle = 'rgba(58,29,43,.75)'; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#ffd23f'; c.stroke(); }
    if (R.hap) { const T = C.tangan(w), k = 0.5 + 0.5 * Math.sin(t * 10); c.beginPath(); c.arc(T.x, T.y, C.lebarHap(w) * (0.8 + k * 0.1), 0, TAU); c.lineWidth = 4; c.strokeStyle = `rgba(125,255,176,${0.55 + k * 0.4})`; c.stroke(); }
  }
  karet(c) { const q = this.tarik; c.beginPath(); c.arc(q.x0, q.y0, 15, 0, TAU); c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.75)'; c.stroke(); c.beginPath(); c.arc(q.x0, q.y0, 15, 0, TAU); c.fillStyle = 'rgba(58,29,43,.22)'; c.fill(); if (q.sah) { A.garis(c, [q.x0, q.y0, q.x, q.y], 8, 'rgba(58,29,43,.5)'); A.garis(c, [q.x0, q.y0, q.x, q.y], 4, '#ff7ba5'); c.beginPath(); c.arc(q.x, q.y, 11, 0, TAU); A.isi(c, '#ff3d81', 3); } }
  teks(c, s, x, y, w, lw = 6) { c.lineJoin = 'round'; c.lineWidth = lw; c.strokeStyle = G; c.strokeText(s, x, y); c.fillStyle = w; c.fillText(s, x, y); }
  efek(c) {
    for (const q of this.cincin) { if (q.t < 0) continue; const k = q.t / q.lama; if (q.bintang) { const r = q.r * (0.5 + 0.7 * Math.sqrt(k)); A.bintangP(c, q.x, q.y, r, r * 0.52, 9, q.rot); c.globalAlpha = 1 - k * k; A.isi(c, q.w, 3); c.globalAlpha = 1; } else if (q.api) { c.globalAlpha = 1 - k; c.beginPath(); c.arc(q.x, q.y, q.r * Math.sqrt(k), 0, TAU); c.fillStyle = '#ff8c1a'; c.fill(); c.beginPath(); c.arc(q.x, q.y, q.r * Math.sqrt(k) * 0.66, 0, TAU); c.fillStyle = '#ffe28a'; c.fill(); c.globalAlpha = 1; } else { c.globalAlpha = 1 - k; c.beginPath(); c.arc(q.x, q.y, q.r * (0.25 + 0.75 * Math.sqrt(k)), 0, TAU); c.lineWidth = (q.tebal || 7) * (1 - k * 0.6); c.strokeStyle = q.w; c.stroke(); c.globalAlpha = 1; } }
    for (const q of this.kilat) { const [x, y, x2, y2] = q.a, pt = [x, y]; for (let i = 1; i < 6; i++) pt.push(x + (x2 - x) * i / 6 + ac(-11, 11), y + (y2 - y) * i / 6 + ac(-11, 11)); pt.push(x2, y2); A.garis(c, pt, 9, 'rgba(58,134,255,.8)'); A.garis(c, pt, 4, '#e8f6ff'); }
    for (const q of this.p) { const k = 1 - q.t / q.lama; c.save(); c.translate(q.x, q.y); if (q.b === 'mahkota') { A.mahkota(c, 0, 0, 1, q.rot); c.restore(); continue; } if (q.b === 'tutup') { c.rotate(q.rot); A.bulat(c, 0, 0, 12, 12, '#d7263d', 3); A.bulat(c, 0, 0, 7, 7, '#fff3d6', 1.6); c.restore(); continue; } c.fillStyle = q.w;
      if (q.b === 'asap') { c.globalAlpha = k * 0.75; c.beginPath(); c.arc(0, 0, q.r * (1.7 - k * 0.7), 0, TAU); c.fill(); } else if (q.b === 'pecahan') { c.rotate(q.rot); c.globalAlpha = Math.min(1, k * 2); c.beginPath(); c.moveTo(-q.r, q.r * 0.6); c.lineTo(q.r * 0.9, q.r * 0.3); c.lineTo(0, -q.r); c.closePath(); A.isi(c, q.w, 2); } else if (q.b === 'kertas') { c.rotate(q.rot); c.scale(1, Math.cos(q.t * 9)); c.fillRect(-q.r / 2, -q.r, q.r, q.r * 1.7); } else if (q.b === 'hati') { const r = q.r * k; c.beginPath(); c.moveTo(0, r * 1.4); c.bezierCurveTo(-r * 2.4, -r * 0.4, -r, -r * 2, 0, -r * 0.7); c.bezierCurveTo(r, -r * 2, r * 2.4, -r * 0.4, 0, r * 1.4); c.fill(); } else { c.beginPath(); c.arc(0, 0, q.r * k, 0, TAU); c.fill(); } c.restore(); }
    c.textAlign = 'center'; const terakhir = {}; for (const q of this.txt) if (q.kel) terakhir[q.kel] = q;
    for (const q of this.txt) { if (q.kel && terakhir[q.kel] !== q) { q.t += 0.05; } const k = q.t / q.lama, z = q.t < 0.1 ? 0.4 + q.t * 8 : q.t < 0.18 ? 1.2 - (q.t - 0.1) * 2.5 : 1; c.save(); c.translate(q.x, q.y - (q.diam ? 0 : k * 30)); c.rotate(q.miring || 0); c.scale(z, z); c.globalAlpha = k > 0.72 ? (1 - k) / 0.28 : 1; c.font = `${q.u}px ${HURUF}`; const lb = c.measureText(q.s).width, pas = Math.min(1, 372 / lb); if (pas < 1) c.scale(pas, pas); const lebih = Math.max(0, lb * pas / 2 + 8 - Math.min(q.x, W - q.x)); this.teks(c, q.s, q.x < 200 ? lebih : -lebih, 0, q.w, q.u * 0.24); c.restore(); }
  }
  // ucapan selalu di taplak, jadi tidak pernah menutupi serangga
  balon(c, H) {
    const q = this.ucap, z = q.t < 0.12 ? q.t / 0.12 : q.t > q.lama - 0.15 ? Math.max(0, (q.lama - q.t) / 0.15) : 1; c.save(); c.font = `800 15px ${TEKS}`; const kata = q.teks.split(' '), br = []; let b = ''; for (const k of kata) { if (c.measureText(b + ' ' + k).width > 268 && b) { br.push(b); b = k; } else b = b ? b + ' ' + k : k; } br.push(b);
    const lb = Math.max(...br.map((s) => c.measureText(s).width)) + 26, tg = br.length * 18 + 14, x = 88, y = H - 12 - tg - (br.length > 1 ? 4 : 14); c.translate(x + 10, y + tg); c.scale(z, z); c.translate(-x - 10, -y - tg); c.beginPath(); c.roundRect(x, y, lb, tg, 12); A.isi(c, q.siapa === 'ratu' ? '#ffd9ec' : q.siapa === 'pakrt' ? '#ffe8cc' : '#fff', 3); if (q.siapa === 'pakrt') { A.poli(c, [x + 2, y + tg * 0.4, x - 11, y + tg * 0.55, x + 2, y + tg * 0.75], '#ffe8cc', 3); c.fillStyle = '#ffe8cc'; c.fillRect(x + 1.6, y + tg * 0.42, 5, tg * 0.32); } else if (q.siapa === 'emak') { A.poli(c, [150, y + 1, 168, y - 11, 172, y + 1], '#fff', 3); c.fillStyle = '#fff'; c.fillRect(152, y + 1.6, 19, 5); }
    c.fillStyle = G; c.textAlign = 'left'; br.forEach((s, i) => c.fillText(s, x + 13, y + 21 + i * 18)); c.restore();
  }
  gambarSpanduk(c, H) { const q = this.spanduk, y = TOP + (H - MEJA - TOP) * 0.4, k = q.t < 0.22 ? A.halus(q.t / 0.22) : q.t > q.lama - 0.22 ? A.halus(Math.max(0, (q.lama - q.t) / 0.22)) : 1; c.save(); c.translate(200, y); c.rotate(-0.035); c.scale(1, k); c.fillStyle = '#ff3d81'; c.fillRect(-240, -44, 480, 88); c.fillStyle = '#ffd23f'; c.fillRect(-240, -50, 480, 7); c.fillRect(-240, 43, 480, 7); c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = -7; i < 8; i++) A.poli(c, [i * 40, -43, i * 40 + 18, -43, i * 40 + 2, 43, i * 40 - 16, 43], 'rgba(255,255,255,.10)', 0); c.textAlign = 'center'; let u = 38; c.font = `${u}px ${HURUF}`; const l = c.measureText(q.a).width; if (l > 360) c.font = `${u * 360 / l}px ${HURUF}`; this.teks(c, q.a, 0, q.b ? 3 : 13, '#fff', 9); if (q.b) { c.font = `800 17px ${TEKS}`; const l2 = c.measureText(q.b).width; if (l2 > 370) c.font = `800 ${17 * 370 / l2}px ${TEKS}`; c.fillStyle = '#fff'; c.fillText(q.b, 0, 29); } c.restore(); }
  gelap(c, w, t) {
    const H = this.H, q = this.kGelap || (this.kGelap = document.createElement('canvas')), z = 0.5; if (q.width !== W * z || q.height !== Math.ceil(H * z)) { q.width = W * z; q.height = Math.ceil(H * z); } const d = q.getContext('2d'); d.setTransform(z, 0, 0, z, 0, 0); d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, W, H); if (this.petir <= 0 && Math.random() < 0.0016) { this.petir = 0.55; this.guruh = true; }
    const pt = this.petir > 0 ? Math.abs(Math.sin(this.petir * 20)) * 0.6 : 0; d.fillStyle = `rgba(10,8,40,${0.74 * (1 - pt)})`; d.fillRect(0, TOP, W, H - TOP); d.globalCompositeOperation = 'destination-out';
    const lampu = (x, y, r, k = 1) => { const g = d.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(0,0,0,${k})`); g.addColorStop(0.55, `rgba(0,0,0,${k * 0.75})`); g.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = g; d.fillRect(x - r, y - r, r * 2, r * 2); }; const kd = Math.sin(t * 9) * 5 + Math.sin(t * 23) * 3;
    lampu(200, H - MEJA - 60, 215 + kd); lampu(60, H - MEJA, 90, 0.8); lampu(340, H - MEJA, 90, 0.8); d.fillStyle = 'rgba(0,0,0,.85)'; d.fillRect(0, H - MEJA + 14, W, MEJA); for (const s of w.sandals) if (s.st === 'terbang') lampu(s.x, s.y, 118); for (const m of w.minis) lampu(m.x, m.y, 60, 0.7); for (const e of this.cincin) if (e.t >= 0 && (e.bintang || e.api)) lampu(e.x, e.y, e.r * 2.6, 1 - e.t / e.lama); for (const f of w.foes) if (f.j === 'ratu') lampu(f.x, f.y, 105, 0.85); else lampu(f.x, f.y, 30, 0.35);
    c.imageSmoothingEnabled = true; c.drawImage(q, 0, 0, W, H);
    // cahaya hangat lilin dan mata yang berkilat dalam gelap
    c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(200, H - MEJA - 50, 10, 200, H - MEJA - 50, 190); g.addColorStop(0, 'rgba(255,150,50,.20)'); g.addColorStop(1, 'rgba(255,120,30,0)'); c.fillStyle = g; c.fillRect(0, H - MEJA - 240, W, 260); c.globalCompositeOperation = 'source-over'; c.save(); c.beginPath(); c.rect(0, TOP, W, H - TOP - MEJA); c.clip();
    for (const f of w.foes) if (f.j !== 'ratu' && Math.hypot(f.x - 200, f.y - (H - MEJA - 60)) > 120) { const k = f.j === 'terbang' || f.j === 'nyamuk', dx = k ? 1 : Math.cos(f.arah), dy = k ? 0 : Math.sin(f.arah), cx = f.x + (k ? 0 : dx * 16), cy = f.y + (k ? -10 : dy * 16); c.fillStyle = '#ffe66b'; for (const s of [-1, 1]) { const px = cx + (k ? s * 6 : -dy * s * 6), py = cy + (k ? 0 : dx * s * 6); c.beginPath(); c.arc(px, py, 4, 0, TAU); c.fill(); } c.fillStyle = '#3a1d2b'; for (const s of [-1, 1]) { const px = cx + (k ? s * 6 : -dy * s * 6), py = cy + (k ? 0 : dx * s * 6); c.beginPath(); c.arc(px + dx * 1, py + 1, 1.7, 0, TAU); c.fill(); } } c.restore();
  }
}
export const pilih = (a) => a[Math.floor(Math.random() * a.length)];
