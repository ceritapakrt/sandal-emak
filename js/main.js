// ============================================================
//  SANDAL EMAK — PENGATUR UTAMA: putaran waktu, sentuhan, suara, simpanan
// ============================================================
import * as D from './data.js';
import * as C from './core.js';
import { Penggambar } from './render.js';
import { Suara } from './audio.js';
import { Menu } from './ui.js';
import { lukisBeranda } from './beranda.js';
import { S, muat, simpan, bintangLevel, terbuka } from './simpan.js';
import { mulaiCatat, catat, catatKeluar } from './analytics.js';
import { garis, bulat } from './art.js';
import { bacaTantangan, angka } from './kartu.js';

const $ = (id) => document.getElementById(id), Q = new URLSearchParams(location.search), DEBUG = Q.has('debug');
const LANG = 1 / 120;
class Game {
  constructor() {
    muat(); this.g = new Penggambar($('game')); this.suara = new Suara(); this.ui = new Menu(this); this.catat = catat; this.w = null; this.modus = 'beranda'; this.sisa = 0; this.beku = 0; this.lambat = 0; this.lalu = 0; this.t = 0; this.simpanT = 0; this.ema = 16; this.berat = 0; this.skorT = 0;
    this.terapkanAtur(); this.ukur(); this.sentuh(); mulaiCatat(); S.buka++; const h = new Date().toISOString().slice(0, 10); if (S.hariTerakhir && S.hariTerakhir !== h) catat('kembali_hari_lain', {}); S.hariTerakhir = h; simpan(); catat('buka_game', { ke: S.buka });
    addEventListener('resize', () => this.ukur()); addEventListener('orientationchange', () => setTimeout(() => this.ukur(), 250));
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.tinggal(); else this.suara.lanjut(); }); addEventListener('pagehide', () => this.tinggal()); addEventListener('blur', () => { if (this.modus === 'main') this.jeda(); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') this.kembali(); }); const tt = bacaTantangan(Q); history.replaceState({ se: 0 }, ''); addEventListener('popstate', () => { if (this.modus !== 'beranda' || this.ui.kini !== 'beranda') { this.kembali(); if (this.modus !== 'beranda' || this.ui.kini !== 'beranda') history.pushState({ se: 1 }, ''); } });
    $('bJeda').onclick = () => this.jeda(); const bangun = () => { this.suara.mulai(); }; for (const e of ['pointerdown', 'pointerup', 'touchend', 'keydown', 'click']) addEventListener(e, bangun, { passive: true });
    this.keBeranda(); if (tt) { catat('tantangan_buka', tt); this.ui.tantangan(tt); setTimeout(() => { try { history.replaceState(history.state, '', location.pathname); } catch (e) { /* abaikan */ } }, 4000); } if (!Q.has('manual')) requestAnimationFrame((t) => this.putar(t));
  }
  // ---------- ukuran ----------
  ukur() {
    const cs = getComputedStyle(document.documentElement); const at = this.amanAtas(), vw = innerWidth, vh = innerHeight - at; let H = vh / (vw / D.W), s = vw / D.W, lebar = false; if (H < 640) { H = 700; s = vh / H; lebar = true; } if (H > 930) H = 930; H = Math.round(H);
    const w = Math.round(D.W * s), h = Math.round(H * s), st = $('stage'); st.style.width = w + 'px'; st.style.height = h + 'px'; st.style.left = Math.round((vw - w) / 2) + 'px'; st.style.top = at + Math.max(0, Math.round((vh - h) / 2)) + 'px'; st.style.fontSize = 10 * w / D.W + 'px'; st.classList.toggle('lebar', lebar);
    this.k = w / D.W; const dpr = Math.min(devicePixelRatio || 1, S.atur.ringan ? 1.25 : 2); this.g.ukur(w, H, dpr); if (this.w) C.ubahTinggi(this.w, H);
  }
  amanAtas() { const d = document.createElement('div'); d.style.cssText = 'position:fixed;top:0;height:env(safe-area-inset-top,0px);width:1px'; document.body.append(d); const h = d.offsetHeight; d.remove(); return h; }
  terapkanAtur() { const a = S.atur; this.suara.vol.musik = a.musik; this.suara.vol.efek = a.efek; this.suara.terapkan(); if (this.g.ringan !== a.ringan) { this.g.ringan = a.ringan; if (this.k) this.ukur(); } }
  getar(p) { if (S.atur.getar && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { /* abaikan */ } }

  // ---------- alur ----------
  levelBerikut() { for (const q of D.LEVEL) if (terbuka(q.no) && !bintangLevel(q.no)) return q.no; return S.level.akhir || 1; }
  keBeranda() { if (this.w && ['main', 'jeda', 'jurus', 'hitung'].includes(this.modus)) this.simpanJalan(); this.modus = 'beranda'; this.w = null; this.g.tarik = null; this.diam(); this.ui.hud(false); this.ui.beranda(); this.suara.musik('beranda'); }
  diam() { this.suara.dengung('dengung', 0); this.suara.dengung('nging', 0); }
  mulaiLevel(n, lagi, lawan) {
    if (lagi) catat('sekali_lagi', { level: n }); this.w = C.buatDunia({ level: n, seed: (Math.random() * 2 ** 31) | 0, H: this.g.H }); if (lawan) this.w.tantangan = { level: lawan.level, skor: lawan.skor }; S.jalan = null; S.level.akhir = n; S.level['m' + n] = (S.level['m' + n] || 0) + 1; simpan(); catat('level_start', { level: n, ke: S.level['m' + n], tantangan: lawan ? 1 : 0 });
    this.mulaiMain(); if (history.state && history.state.se === 0) history.pushState({ se: 1 }, ''); this.ucapMulai(); if (this.w.fase === 'pilih') this.bukaJurus(); else this.modus = 'main';
  }
  mulaiMain() { this.g.bersih(); this.sisa = 0; this.beku = 0; this.lambat = 0; this.ui.tutup(); this.ui.hud(true); const L = C.dataLevel(this.w); $('hLevel').textContent = `${L.no}. ${L.nama}`; $('hGel').innerHTML = L.g.map((q) => `<i class="${q.bos ? 'bos' : ''}"></i>`).join(''); this.skorT = this.w.skor; this.hud(true); this.suara.musik(L.no % 2 ? 'main' : 'main2'); }
  ucapMulai() { const L = C.dataLevel(this.w); const T = this.w.tantangan; this.g.judul(`${L.no}. ${L.nama}`, T ? `Kalahkan skor ${angka(T.skor)}` : L.ket, 1.7); }
  lanjutkan() { const j = S.jalan; if (!j) return this.mulaiLevel(this.levelBerikut()); this.w = JSON.parse(JSON.stringify(j)); this.w.ev = []; C.ubahTinggi(this.w, this.g.H); this.mulaiMain(); if (history.state && history.state.se === 0) history.pushState({ se: 1 }, ''); if (this.w.bos) this.suara.musik('bos'); catat('lanjut_simpanan', { level: this.w.level }); if (this.w.fase === 'pilih') this.bukaJurus(); else this.hitungMundur(); }
  hitungMundur() { this.modus = 'hitung'; let n = 3; clearInterval(this.hm); const f = () => { if (this.modus !== 'hitung') { clearInterval(this.hm); return; } if (n > 0) { this.ui.hitung(n--); this.suara.main('cetak'); } else { clearInterval(this.hm); this.ui.tutup(); this.modus = 'main'; } }; f(); this.hm = setInterval(f, 560); }
  bukaJurus() { this.modus = 'jurus'; this.g.tarik = null; this.diam(); this.suara.redup(0.55, 0.4); this.ui.jurus(this.w); this.simpanJalan(); }
  ambilJurus(id) { if (!C.pilihJurus(this.w, id)) return; this.suara.main('pilih'); catat('jurus_pick', { jurus: id, level: this.w.level, gelombang: this.w.gel + 1 }); this.ui.tutup(); this.modus = 'main'; const g = C.dataLevel(this.w).g[this.w.gel]; if (g.bos) { this.g.judul('RATU KECOA', 'Hajar saat dia bersiap menukik!', 1.6); this.suara.musik('bos'); } else if (this.w.gel === 0) this.ucapMulai(); else this.g.judul(`Gelombang ${this.w.gel + 1}`, '', 1.4); }
  jeda() { if (this.modus === 'hitung') { clearInterval(this.hm); } else if (this.modus !== 'main') return; if (!this.w || ['menang', 'kalah'].includes(this.w.fase)) return; this.modus = 'jeda'; this.g.tarik = null; this.diam(); this.suara.redup(0.35, 9999); this.ui.jeda(); this.simpanJalan(); }
  lepasJeda() { this.suara.redup(1, 0.01); this.hitungMundur(); }
  kembali() { const u = this.ui; if (u.batalTanya) return u.batalTanya(); if (this.modus === 'main' || this.modus === 'hitung') return this.jeda(); if (this.modus === 'jurus') return u.keluar(); if (this.modus === 'jeda' && u.kini === 'jeda') return u.keluar(); if (u.kini && u.kini !== 'beranda' && u.balik) u.balik(); }
  simpanJalan() { const w = this.w; if (!w || ['menang', 'kalah', 'tumbang'].includes(w.fase)) return; S.jalan = JSON.parse(JSON.stringify({ ...w, ev: [] })); simpan(); }
  tinggal() { if (this.modus === 'main' || this.modus === 'hitung') { this.jeda(); catatKeluar({ level: this.w.level, gelombang: this.w.gel + 1 }); } simpan(); this.suara.jeda(); }
  selesai(menang) {
    const w = this.w, n = menang ? C.bintang(w) : 0, r = S.level[w.level], rekor = !r || w.skor > r.skor, dulu = bintangLevel(w.level), sah = terbuka(w.level); if (menang && sah) { S.level[w.level] = { bintang: Math.max(dulu, n), skor: Math.max(r ? r.skor : 0, w.skor) }; } S.jalan = null; simpan();
    catat('level_end', { level: w.level, hasil: menang ? 'menang' : 'kalah', bintang: n, skor: w.skor, gelombang: w.gel + 1, detik: Math.round(w.tg), hap: w.hapN, lempar: w.lemparN, tantangan: w.tantangan ? (w.skor > w.tantangan.skor ? 'lewat' : 'kurang') : 'tidak' }); this.modus = 'hasil'; this.diam(); this.g.tarik = null; this.ui.hud(false); this.ui.hasil(w, menang, menang && sah && rekor, menang && sah && w.level === D.LEVEL.length && !dulu); this.suara.redup(0.25, menang ? 2.2 : 1.9); this.suara.main(menang ? 'menang' : 'kalah'); if (menang) { const rc = C.rincianBintang(w); rc.forEach((v, i) => v && setTimeout(() => this.modus === 'hasil' && this.suara.main('bintang' + i, { jarak: 0.01 }), 430 + i * 380)); } if (this.suara.kini && this.suara.kini.nama === 'bos') this.suara.musik('main');
  }

  // ---------- sentuhan: tarik ke bawah seperti ketapel, atau geser ke atas; keduanya melempar ke atas ----------
  sentuh() {
    const cv = $('game'), pos = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / this.k, (e.clientY - r.top) / this.k]; }; let id = null, cara = 0;
    const hitung = (q) => { let vx = q.x0 - q.x, vy = q.y0 - q.y; const d = Math.hypot(vx, vy); if (!cara && d > 13) cara = vy <= 0 ? 1 : -1; if (cara < 0) { vx = -vx; vy = -vy; } q.k = Math.min(1, d / 80); q.sah = d >= 18; let a = Math.atan2(-vy, vx); if (a < 0) a = a < -Math.PI / 2 ? Math.PI : 0; q.sudut = Math.max(D.SUDUT_MIN, Math.min(Math.PI - D.SUDUT_MIN, a)); };
    cv.addEventListener('pointerdown', (e) => { if (this.modus !== 'main' || id !== null || (e.button || 0) > 0) return; e.preventDefault(); id = e.pointerId; cara = 0; try { cv.setPointerCapture(id); } catch (x) { /* abaikan */ } const [x, y] = pos(e); this.g.tarik = { x0: x, y0: y, x, y, k: 0, sah: false, sudut: Math.PI / 2 }; });
    addEventListener('pointermove', (e) => { const q = this.g.tarik; if (e.pointerId !== id || !q) return; [q.x, q.y] = pos(e); const s = q.sah; hitung(q); if (q.sah && !s) this.suara.main('klik', { v: 0.35 }); }, { passive: true });
    const lepas = (e, batal) => { if (e.pointerId !== id) return; id = null; const q = this.g.tarik; this.g.tarik = null; if (!q || batal || this.modus !== 'main') return; [q.x, q.y] = pos(e); hitung(q); if (!q.sah) return; if (C.bisaLempar(this.w)) { this.g.sudut = q.sudut; C.lempar(this.w, q.sudut); this.kejadian(); } else this.antre = { sudut: q.sudut, t: 0.45 }; };
    addEventListener('pointerup', (e) => lepas(e, false)); addEventListener('pointercancel', (e) => lepas(e, true)); cv.addEventListener('contextmenu', (e) => e.preventDefault()); document.addEventListener('touchmove', (e) => { if (e.target === cv) e.preventDefault(); }, { passive: false }); document.addEventListener('gesturestart', (e) => e.preventDefault());
  }

  // ---------- kejadian: suara, getar, petunjuk ----------
  kejadian() {
    const w = this.w, A = this.suara, pan = (x) => (x - 200) / 260;
    for (const e of w.ev.splice(0)) {
      this.g.kejadian(e, w);
      switch (e.e) {
        case 'lempar': A.acak('lempar', 3, { v: 0.9 }); if (Math.random() < 0.38) A.acak('e_hup', 3, { v: 0.7, jarak: 0.5 }); this.petunjuk('lempar'); break;
        case 'mati': if (e.j === 'ratu') { A.main('r_mati'); this.lambat = 1.5; this.beku = 0.12; this.getar([60, 40, 120]); A.redup(0.2, 1.5); break; } A.acak('plak', 4, { v: 0.72 + 0.07 * Math.min(4, e.k), pan: pan(e.x), laju: 1 + Math.min(8, e.k - 1) * 0.06, jarak: 0.04 }); A.acak('kres', 3, { v: 0.6, pan: pan(e.x) }); if (e.sebab === 'sandal' || e.k > 1) { this.beku = Math.max(this.beku, 0.026 + 0.011 * Math.min(e.k, 5)); this.getar(8 + 5 * Math.min(4, e.k)); } if (e.k === 3 && Math.random() < 0.6) this.g.bicara(kata('banyak'), 'emak', 1.7, 1), A.acak('e_oceh', 4, { v: 0.6, jarak: 1.2 }); break;
        case 'tahan': A.main('tahan', { v: 0.8, pan: pan(e.x) }); this.beku = Math.max(this.beku, 0.03); this.getar(12); break;
        case 'pantul': if (e.apa === 'kecil') A.main('pantul3', { v: 0.16, laju: 1.4, jarak: 0.07 }); else if (e.apa === 'empuk') A.main('kain', { v: 0.7 }); else A.main('pantul' + Math.min(3, (e.n || 1) - 1), { v: 0.55, pan: pan(e.x), kel: 'pantul' }); break;
        case 'kain': A.main('kain', { v: 0.8 }); break;
        case 'hap': A.main('hap' + Math.min(7, e.seri - 1), { kel: 'hap' }); this.getar(14); this.petunjuk('hap'); break;
        case 'jatuh': A.main('jatuh', { v: 0.8, pan: pan(e.x) }); this.petunjuk('jatuh'); break; case 'pulang': A.main('pulang', { v: 0.7 }); break;
        case 'curi': A.main('curi', { v: 0.8 }); A.acak('e_oceh', 4, { v: 0.75, jarak: 1 }); this.petunjuk('curi'); break; case 'selamat': A.main('selamat'); break; case 'hilang': A.main('hilang'); A.main('e_sedih', { v: 0.6, jarak: 2 }); this.getar([30, 40, 50]); break;
        case 'piring': A.main('piring'); A.main('e_kaget', { v: 0.85, jarak: 1 }); this.getar([40, 30, 60]); break; case 'cermin': A.main('kaca'); A.main('e_kaget', { v: 0.7, jarak: 1 }); this.getar(50); break; case 'tv': A.main('tv'); A.main('e_kaget', { v: 0.75, jarak: 1 }); this.getar(50); break; case 'bapak': A.main('b_heh'); this.getar(40); break;
        case 'gatal': A.main('gatal'); A.main('e_aduh', { v: 0.8, jarak: 0.8 }); break; case 'elak': A.main('lempar1', { v: 0.35, laju: 1.7, kel: 'elak' }); this.petunjuk('elak'); break;
        case 'ledak': A.main('ledak', { v: 0.9 }); break; case 'setrum': A.main('setrum', { v: 0.75, jarak: 0.07 }); break; case 'beranak': A.main('beranak', { v: 0.7 }); break; case 'kapur': A.main('kapur'); break; case 'teriak': A.main('e_teriak'); this.beku = 0.09; this.getar([50, 20, 90]); break;
        case 'gelombang': { A.main('gelombang', { v: 0.8 }); const L = C.dataLevel(w); if (L.g[e.n].bos) break; const t = e.n === 0 ? D.KATA.mulai[L.id] : D.KATA.gelombang[e.n - 1]; if (!(e.n === 0 && this.petunjuk('level' + w.level))) { this.g.bicara(t, 'emak', 2.4, 1); A.acak('e_oceh', 4, { v: 0.75 }); } break; }
        case 'angin': if (e.a) A.main('angin'); break;
        case 'ratu': A.main('r_tawa'); break; case 'ratuKena': A.acak('plak', 4, { v: 1, jarak: 0.04 }); this.beku = 0.05; this.getar(20); break; case 'ratuMarah': A.main('r_marah'); this.beku = 0.16; this.getar([40, 30, 80]); break; case 'ratuAnak': A.main('beranak', { v: 0.5, laju: 0.8 }); break; case 'ratuAncang': A.main('r_ancang', { v: 0.8 }); break; case 'ratuPingsan': A.main('r_aduh', { v: 0.9 }); break;
        case 'bersih': A.main('e_hore', { v: 0.75 }); if (e.akhir && !w.bos) this.lambat = 0.5; break; case 'tumbang': A.main('e_sedih'); this.lambat = 1.2; break;
        case 'pilih': this.bukaJurus(); break; case 'menang': this.selesai(true); break; case 'kalah': this.selesai(false); break;
      }
      if (!this.w) return;
    }
  }
  // petunjuk Pak RT: masing-masing hanya sekali seumur simpanan
  petunjuk(k) {
    const P = { level1: 'Tarik jari ke bawah, bidik, lalu lepas.', hap: 'HAP! Sandal yang pulang ke tangan bisa langsung dilempar lagi.', jatuh: 'Meleset? Tunggu, sandalnya jalan pulang sendiri.', curi: 'Malingnya masih bisa kena. Barangnya balik ke meja.', level2: 'Piring, TV, dan Bapak jangan sampai kena. Kecoa berhelm perlu dua pukulan.', level3: 'Dinding basah, sandal makin ngebut tiap memantul.', elak: 'Nyamuk pandai menghindar. Kena saat sandal memantul balik.', level4: 'Lihat arah angin dulu, baru bidik. Garisnya ikut membelok.', level5: 'Mati lampu. Cari mata yang menyala.' };
    if (k === 'lempar') { this.sudahLempar = true; if (!S.tahu.lempar) { S.tahu.lempar = 1; simpan(); } return false; } if (!P[k] || S.tahu[k] || ((k === 'hap' || k === 'jatuh') && !S.tahu.lempar)) return false; S.tahu[k] = 1; this.g.bicara(P[k], 'pakrt', k.startsWith('level') ? 4.5 : 3.8, 5); this.suara.acak('meong', 2, { v: 0.6 }); return true;
  }
  tangan(c) { // jari penunjuk sampai lemparan pertama
    const w = this.w, H = w.H, k = (this.t * 0.55) % 1, u = k < 0.18 ? 0 : k < 0.62 ? (k - 0.18) / 0.44 : 1, e = u * u * (3 - 2 * u), x = 200 + e * -16, y = H * 0.38 + e * 92, al = k < 0.1 ? k * 10 : k > 0.86 ? (1 - k) / 0.14 : 1; c.save(); c.globalAlpha = Math.max(0, al); garis(c, [200, H * 0.38, x, y], 9, 'rgba(58,29,43,.55)'); garis(c, [200, H * 0.38, x, y], 5, '#ff7ba5'); bulat(c, 200, H * 0.38, 10, 10, 'rgba(255,255,255,.7)', 3); c.translate(x, y); if (k > 0.62 && k < 0.8) { c.beginPath(); c.arc(0, 0, 14 + (k - 0.62) * 130, 0, 7); c.lineWidth = 4; c.strokeStyle = '#fff'; c.stroke(); }
    c.rotate(-0.25); const sk = k > 0.62 ? 1.08 : 1; c.scale(sk, sk); c.beginPath(); c.roundRect(-9, -8, 18, 50, 9); c.fillStyle = '#ffe0c2'; c.fill(); c.lineWidth = 3.4; c.strokeStyle = '#3a1d2b'; c.stroke(); c.beginPath(); c.roundRect(-14, 28, 46, 40, 15); c.fill(); c.stroke(); c.fillRect(-7, 24, 14, 16); garis(c, [12, 30, 12, 42], 3, '#3a1d2b'); garis(c, [22, 32, 22, 43], 3, '#3a1d2b'); c.fillStyle = '#ffc6a0'; c.beginPath(); c.roundRect(-5, -5, 10, 11, 5); c.fill(); c.restore();
  }
  hud(paksa) {
    const w = this.w; if (!w) return; if (this.skorT !== w.skor || paksa) { const d = w.skor - this.skorT; this.skorT = paksa ? w.skor : this.skorT + (Math.abs(d) < 4 ? d : Math.ceil(d * 0.28)); const e = $('hSkor'); e.textContent = this.skorT; if (d > 0 && !e.classList.contains('lonjak')) { e.classList.add('lonjak'); setTimeout(() => e.classList.remove('lonjak'), 190); } }
    const m = Math.round(C.majuGelombang(w) * 50) * 2, ki = w.gel * 1000 + m; if (ki !== this.hudK || paksa) { this.hudK = ki; [...$('hGel').children].forEach((e, i) => e.style.setProperty('--k', i < w.gel ? '100%' : i === w.gel ? m + '%' : '0%')); }
  }

  // ---------- putaran waktu ----------
  putar(now) {
    requestAnimationFrame((t) => this.putar(t)); if (document.hidden) { this.lalu = now; return; } let dt = (now - (this.lalu || now)) / 1000; this.lalu = now; if (dt > 0.1) dt = 0.1; if (dt > 0) this.bingkai(dt);
  }
  bingkai(dt) {
    this.t += dt; const w = this.w;
    if (!w) { this.g.t += dt; lukisBeranda(this.g, this.t); return; }
    if (this.modus === 'main') {
      // HP yang terus kewalahan: mode ringan menyala sendiri, sekali saja
      this.ema += (dt * 1000 - this.ema) * 0.05; if (this.ema > 34 && !S.atur.ringan && !S.atur.ringanOto && !DEBUG) { this.berat += dt; if (this.berat > 5) { S.atur.ringan = S.atur.ringanOto = true; simpan(); this.terapkanAtur(); } } else this.berat = Math.max(0, this.berat - dt);
      let d = dt; if (this.beku > 0) { const b = Math.min(this.beku, d); this.beku -= b; d -= b; } if (this.lambat > 0) { this.lambat -= dt; d *= 0.32; }
      if (this.antre) { this.antre.t -= dt; if (C.bisaLempar(w)) { this.g.sudut = this.antre.sudut; C.lempar(w, this.antre.sudut); this.antre = null; } else if (this.antre.t <= 0) this.antre = null; }
      this.sisa += d; let n = 0; while (this.sisa >= LANG && n++ < 14) { C.langkah(w, LANG); this.sisa -= LANG; if (w.ev.length) { this.kejadian(); if (this.modus !== 'main') break; } } if (n > 14) this.sisa = 0;
      if (this.w !== w) return; this.simpanT += dt; if (this.simpanT > 4) { this.simpanT = 0; this.simpanJalan(); }
      const tb = w.foes.reduce((a, f) => a + (f.j === 'terbang' ? 1 : f.j === 'ratu' ? 2.5 : 0), 0), ny = w.foes.filter((f) => f.j === 'nyamuk').length; this.suara.dengung('dengung', tb ? 0.08 + 0.035 * Math.min(5, tb) : 0); this.suara.dengung('nging', ny ? 0.035 + 0.012 * Math.min(4, ny) : 0); if (w.level === 2 && w.rint.some((q) => q.jenis === 'bapak' && !(q.bangun > 0))) { this.nk = (this.nk || 0) - dt; if (this.nk <= 0) { this.nk = 4.2; this.suara.main('ngorok', { v: 0.7, pan: 0.4 }); } }
      if (this.g.guruh) { this.g.guruh = false; this.suara.main('guruh', { v: 0.8, jarak: 6 }); } this.hud();
    }
    if (this.modus !== 'jeda' && this.modus !== 'hitung') this.g.maju(this.beku > 0 ? dt * 0.3 : dt); this.g.gambar(w);
    if ((w.level === 1 || (w.tantangan && !S.tahu.lempar)) && this.modus === 'main' && w.lemparN === 0 && !this.g.tarik && w.fase === 'main' && w.gel === 0) { const c = this.g.c, s = this.g.cv.width / D.W; c.setTransform(s, 0, 0, s, 0, 0); this.tangan(c); }
  }
}
const kata = (k) => { const a = D.KATA[k]; return a[Math.floor(Math.random() * a.length)]; };
const siap = document.fonts && document.fonts.load ? Promise.race([Promise.all([document.fonts.load('20px "Lilita One"'), document.fonts.load('800 15px "Baloo 2"')]), new Promise((r) => setTimeout(r, 1500))]) : Promise.resolve();
siap.finally(() => { const g = new Game(); if (DEBUG) window.SE = { g, C, D, S }; });
if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
