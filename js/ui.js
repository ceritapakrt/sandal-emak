// ============================================================
//  SANDAL EMAK — MENU
// ============================================================
import * as D from './data.js';
import * as A from './art.js';
import * as C from './core.js';
import { S, simpan, hapus, bintangLevel, terbuka } from './simpan.js';
import { gambarLatar } from './latar.js';
import { pilih } from './render.js';
import { kartu, tautan, ajakan, angka } from './kartu.js';
const $ = (id) => document.getElementById(id);
const L = () => $('layar');
const kanvas = (u, fn) => { const k = document.createElement('canvas'), z = 3; k.width = k.height = u * z; const c = k.getContext('2d'); c.scale(z, z); fn(c, u); return k; };
const YT = '<svg viewBox="0 0 34 24"><rect width="34" height="24" rx="7" fill="#f00"/><path d="M13.5 6.5v11l9.5-5.5z" fill="#fff"/></svg>';
const IK = {
  cara: '<svg viewBox="0 0 24 24" fill="none" stroke="#3a1d2b" stroke-width="3.2" stroke-linecap="round"><path d="M8 8.5a4 4 0 1 1 5.6 3.7c-1.2.6-1.6 1.3-1.6 2.6"/><path d="M12 19.4v.1"/></svg>',
  atur: '<svg viewBox="0 0 24 24" fill="none" stroke="#3a1d2b" stroke-width="3" stroke-linecap="round"><path d="M3 7h9M18 7h3M3 17h3M12 17h9"/><circle cx="15" cy="7" r="2.8" fill="#ff3d81"/><circle cx="9" cy="17" r="2.8" fill="#19b58a"/></svg>',
  ikut: '<svg viewBox="0 0 24 24"><path d="M12 20.5S3 15.2 3 9.2A4.7 4.7 0 0 1 12 7a4.7 4.7 0 0 1 9 2.2c0 6-9 11.3-9 11.3z" fill="#ff3d81" stroke="#3a1d2b" stroke-width="2.4" stroke-linejoin="round"/></svg>',
  bagi: '<svg viewBox="0 0 24 24" fill="none" stroke="#3a1d2b" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14.5V3.6M7.6 7.6L12 3.2l4.4 4.4"/><path d="M5 12.5v7.7h14v-7.7"/></svg>',
};
const IGR = '<svg viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="6.5" fill="#d6336c"/><g fill="none" stroke="#fff" stroke-width="2"><rect x="5" y="5" width="14" height="14" rx="4.2"/><circle cx="12" cy="12" r="3.4"/></g><circle cx="16.3" cy="7.7" r="1.2" fill="#fff"/></svg>';
const TT = '<svg viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="6.5" fill="#111"/><path d="M13.2 5v9.4a2.9 2.9 0 1 1-2.6-2.9M13.2 5c.3 2.4 1.9 3.9 4.2 4.1" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round"/></svg>';
const FB = '<svg viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="6.5" fill="#1877f2"/><path d="M13 21v-7.2h2.7l.5-3H13V9c0-1 .5-1.7 1.8-1.7h1.5V4.7c-.5-.1-1.3-.2-2.2-.2-2.5 0-4 1.5-4 4.1v2.2H7.5v3h2.6V21z" fill="#fff"/></svg>';
const luar = (id, kls, url, isi) => `<a class="tbl ${kls}" id="${id}" href="${url}" target="_blank" rel="noopener">${isi}</a>`;
const BIN = '<svg viewBox="0 0 100 100"><path d="M50 6l13.6 28.6 31.4 4.2-23 21.7 5.8 31.2L50 76.4 22.2 91.7 28 60.5 5 38.8l31.4-4.2z" fill="#ffc21a" stroke="#3a1d2b" stroke-width="6" stroke-linejoin="round"/><path d="M50 17l9.4 20.5-9.4 4z" fill="#ffe78f"/></svg>';
export const binKecil = (n) => `<span class="bin">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;

export class Menu {
  constructor(g) { this.g = g; this.kini = null; document.addEventListener('click', (e) => { if (e.target.closest('button,a')) g.suara.main('klik', { v: 0.7 }); }); }
  tampil(nama, html, tabir = true) { this.kini = nama; const l = L(); l.className = tabir ? 'tabir' : ''; l.innerHTML = html; }
  tutup() { this.kini = null; L().className = 'hilang'; L().innerHTML = ''; }
  pas(id, fn) { const b = $(id); if (b) b.onclick = fn; }
  hud(ada) { $('hud').classList.toggle('hilang', !ada); }

  beranda() {
    const j = S.jalan, tuju = this.g.levelBerikut();
    this.tampil('beranda', `<div class="beranda"><button class="tbl" id="bMain">${j ? `<span>Lanjutkan<small>Level ${j.level}, gelombang ${j.gel + 1}</small></span>` : `<span>Main<small>Level ${tuju}: ${D.LEVEL[tuju - 1].nama}</small></span>`}</button><button class="tbl hijau" id="bLevel">Pilih Level</button><div class="ikon"><button id="iCara"><span>${IK.cara}</span><em>Cara Main</em></button><button id="iAtur"><span>${IK.atur}</span><em>Pengaturan</em></button><button id="iBagi"><span>${IK.bagi}</span><em>Bagikan</em></button><button id="iIkut"><span>${IK.ikut}</span><em>Ikuti Kami</em></button></div><a class="versi" id="aLaman" href="${D.CONFIG.laman}" target="_blank" rel="noopener">littlefindsbylia.my.id</a></div>`, false);
    this.pas('bMain', () => j ? this.g.lanjutkan() : this.g.mulaiLevel(tuju)); this.pas('bLevel', () => this.level()); this.pas('iCara', () => this.cara()); this.pas('iAtur', () => this.atur('beranda')); this.pas('iIkut', () => this.ikuti()); this.pas('iBagi', () => this.bagiGame()); this.catatLuar('beranda');
  }
  bingkai(nama, judul, isi, balik) { this.tampil(nama, `<div class="kartu muncul"><button class="tutup" id="xTutup" aria-label="Tutup"></button><h2>${judul}</h2><div class="isi">${isi}</div></div>`); this.pas('xTutup', balik); this.balik = balik; }
  level() {
    this.bingkai('level', 'Pilih Level', D.LEVEL.map((q) => { const b = terbuka(q.no), r = S.level[q.no]; return `<button class="lv ${b ? '' : 'kunci'}" data-n="${q.no}"><div class="gbr" style="flex:none"></div><div><b>${q.no}. ${q.nama}</b><small>${b ? q.baru : `Selesaikan level ${q.no - 1} dulu`}</small></div><div class="bt" style="flex:none">${binKecil(bintangLevel(q.no))}<em>${r ? r.skor : ''}</em></div></button>`; }).join(''), () => this.g.keBeranda());
    L().querySelectorAll('.lv').forEach((b) => { const n = +b.dataset.n, q = D.LEVEL[n - 1]; b.querySelector('.gbr').replaceWith(gambarKecil(q)); b.onclick = async () => { if (!terbuka(n)) return; if (S.jalan && !(await this.tanya('Mulai level ini?', `Permainan level ${S.jalan.level} yang tertunda akan diganti.`, 'Mulai', 'Batal'))) return; this.g.mulaiLevel(n); }; });
  }
  cara() {
    this.bingkai('cara', 'Cara Main', [['Tarik, bidik, lepas', 'Tarik jari ke bawah, arahkan titiknya, lalu lepas. Batal? Kembalikan jari ke titik awal.'], ['Tangkap lagi: HAP!', 'Sandal cuma sepasang. Kalau pantulannya pulang ke tangan, bisa langsung dilempar lagi. Kalau jatuh, tunggu.'], ['Jaga barang di meja', 'Empat barang hilang, Emak kalah. Maling yang kabur masih bisa kena, dan barangnya balik.'], ['Jangan kena yang ini', 'Piring, TV, cermin, dan Bapak yang tidur. Kena sekali, Emak kaget sebentar.']].map(([a, b], i) => `<div class="cara"><div data-c="${i}"></div><p><b>${a}</b>${b}</p></div>`).join(''), () => this.g.keBeranda());
    const G = [(c) => { alas(c, '#ffe0a8'); A.emak(c, 52, 96, 0.5, { pose: 'tarik', bidik: 1.0, tarik: 1, tangan2: 2, t: 1 }); for (let i = 0; i < 4; i++) A.bulat(c, 63 + i * 6, 16 - i * 0 + 0 - i * 1 + (3 - i) * 3 - 8, 3 - i * 0.3, undefined, '#fff', 1.6); }, (c) => { alas(c, '#c8f2dc'); A.emak(c, 44, 96, 0.5, { pose: 'hap', k: 0, tangan2: 2, t: 1 }); c.font = '19px "Lilita One"'; c.textAlign = 'center'; c.lineWidth = 5; c.strokeStyle = A.G; c.strokeText('HAP!', 67, 40); c.fillStyle = '#7dffb0'; c.fillText('HAP!', 67, 40); }, (c) => { alas(c, '#ffd3c4'); A.terbang(c, 45, 32, { arah: 1.6 }, 0.3); A.barang(c, 'ayam', 45, 80, 0.95); }, (c) => { alas(c, '#d9d6ff'); A.piring(c, 27, 28, 0.85); A.piring(c, 64, 28, 0.85); c.save(); c.translate(45, 68); c.scale(0.55, 0.55); A.bapak(c, 0, 0, {}, 1); c.restore(); }];
    L().querySelectorAll('[data-c]').forEach((e) => e.replaceWith(kanvas(90, G[+e.dataset.c])));
  }
  ikuti() {
    const K = D.CONFIG;
    this.bingkai('ikuti', 'Ikuti Kami', `<p class="tengah">Pak RT punya cerita sendiri: <b>Kos Tanggal Tua</b>. Masalah kecil, drama besar.</p><div class="tumpuk">${luar('aLaman', '', K.laman, '<span>Buka laman kami<small>Game lain, komik, dan novel</small></span>')}<div class="kisi">${luar('aYt', 'yt', K.shortTerbaru || K.youtube, YT + '<span>YouTube</span>')}${luar('aIg', 'yt', K.instagram, IGR + '<span>Instagram</span>')}${luar('aTt', 'yt', K.tiktok, TT + '<span>TikTok</span>')}${luar('aFb', 'yt', K.facebook, FB + '<span>Facebook</span>')}</div></div>`, () => this.g.keBeranda());
    this.catatLuar('ikuti');
  }
  catatLuar(dari, x = {}) { for (const [id, n] of [['aLaman', 'laman'], ['aYt', 'youtube'], ['aIg', 'instagram'], ['aTt', 'tiktok'], ['aFb', 'facebook'], ['aMd', 'mampir'], ['aTr', 'traktir']]) this.pas(id, () => this.g.catat(n + '_click', { dari, ...x })); }
  async salin(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (x) { /* abaikan */ } a.remove(); return ok; } }
  kabar(id, t) { const e = $(id); if (!e) return; const s = e.querySelector('span'); if (!e.dataset.l) e.dataset.l = s.textContent; s.textContent = t; clearTimeout(e.jam); e.jam = setTimeout(() => { s.textContent = e.dataset.l; }, 1900); }
  // bagikan game tanpa skor, dari beranda
  async bagiGame() {
    const teks = 'Kecoa mengincar lauk Emak, sandalnya cuma sepasang. Coba main:', url = D.CONFIG.alamat;
    if (navigator.share) { this.g.catat('bagikan', { dari: 'beranda', cara: 'buka' }); try { await navigator.share({ title: 'Sandal Emak', text: teks, url }); } catch (e) { /* batal */ } return; }
    this.bingkai('bagiGame', 'Bagikan', `<p class="tengah">Kirim tautan ini ke teman yang takut kecoa.</p><p class="taut">${url}</p><div class="tumpuk"><button class="tbl" id="bSalin"><span>Salin tautan</span></button></div>`, () => this.g.keBeranda());
    this.pas('bSalin', async () => { this.kabar('bSalin', (await this.salin(url)) ? 'Tersalin!' : 'Belum bisa disalin'); this.g.catat('bagikan', { dari: 'beranda', cara: 'salin' }); });
  }
  // kartu tantangan dari layar hasil
  bagi(h) {
    const { w, menang } = h, level = w.level, skor = w.skor, url = tautan(level, skor), teks = ajakan(level, skor, menang), k = kartu({ level, skor, menang, bintang: menang ? C.bintang(w) : 0 }), dari = menang ? 'menang' : 'kalah', nama = `sandal-emak-${skor}.png`; let berkas = null;
    this.bingkai('bagi', 'Tantang Teman', `<div class="pratinjau" id="kartuP"></div><p class="tengah">Temanmu langsung main di level ini, dengan skormu sebagai target.</p><div class="tumpuk">${navigator.share ? '<button class="tbl" id="bKirim"><span>Kirim tantangan</span></button>' : ''}<div class="baris"><button class="tbl putih kecil" id="bSalin"><span>Salin tautan</span></button><button class="tbl putih kecil" id="bSimpan"><span>Simpan gambar</span></button></div></div>`, () => this.hasil(w, menang, h.rekor, h.tamat));
    $('kartuP').append(k); k.toBlob((b) => { if (b) berkas = new File([b], nama, { type: 'image/png' }); }, 'image/png');
    const cat = (cara) => this.g.catat('bagikan', { dari, cara, level, skor });
    this.pas('bKirim', async () => { cat('buka'); const isi = { text: `${teks} ${url}` }; try { if (berkas && navigator.canShare && navigator.canShare({ files: [berkas] })) await navigator.share({ ...isi, files: [berkas] }); else await navigator.share({ title: 'Sandal Emak', text: teks, url }); } catch (e) { if (e.name !== 'AbortError') this.kabar('bKirim', 'Coba salin tautannya'); } });
    this.pas('bSalin', async () => { this.kabar('bSalin', (await this.salin(`${teks} ${url}`)) ? 'Tersalin!' : 'Belum bisa'); cat('salin'); });
    this.pas('bSimpan', () => { if (!berkas) return; const u = URL.createObjectURL(berkas), a = document.createElement('a'); a.href = u; a.download = nama; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 30000); this.kabar('bSimpan', 'Tersimpan!'); cat('simpan'); });
  }
  // pembuka untuk yang datang dari tautan teman
  tantangan(t) {
    const L_ = D.LEVEL[t.level - 1]; this.bingkai('tantangan', 'Kamu ditantang!', `<div class="angka"><b>${angka(t.skor)}</b></div><p class="tengah">Itu skor temanmu di <b>${L_.nama}</b>. Berani lawan?</p><div class="tengah" style="margin-top:1em"><div data-rt></div></div>${S.jalan ? `<p class="tengah kecilT">Permainan level ${S.jalan.level} yang tertunda akan diganti.</p>` : ''}<div class="tumpuk"><button class="tbl" id="bLawan">Lawan!</button><button class="tbl putih kecil" id="bNanti">Nanti saja</button></div>`, () => this.g.keBeranda());
    L().querySelector('[data-rt]').replaceWith(kanvas(110, (c) => A.pakrt(c, 50, 106, 1.1, { t: 2, rupa: 'sinis', lx: 0.4 }))); this.pas('bLawan', () => this.g.mulaiLevel(t.level, false, t)); this.pas('bNanti', () => this.g.keBeranda());
  }
  atur(dari) {
    const a = S.atur, geser = (id, n, v) => `<div class="set"><b>${n}</b><input type="range" id="${id}" min="0" max="1" step="0.05" value="${v}" style="--k:${v * 100}%" aria-label="${n}"></div>`, sk = (id, n, k, on) => `<button class="set ${on ? 'on' : ''}" id="${id}" aria-pressed="${on}"><b>${n}${k ? `<small>${k}</small>` : ''}</b><span class="sakl"></span></button>`;
    this.bingkai('atur', 'Pengaturan', geser('rMusik', 'Musik', a.musik) + geser('rEfek', 'Efek suara', a.efek) + (navigator.vibrate ? sk('sGetar', 'Getar', '', a.getar) : '') + sk('sRingan', 'Mode ringan', 'Untuk HP yang tersendat', a.ringan) + (dari === 'beranda' ? '<div class="tumpuk" style="margin-top:.6em"><button class="tbl putih kecil" id="bHapus">Hapus kemajuan</button></div><p class="nomor">Versi ' + D.VERSION + '</p>' : ''), () => dari === 'beranda' ? this.g.keBeranda() : this.jeda());
    const g = (id, k) => { const e = $(id); e.oninput = () => { a[k] = +e.value; e.style.setProperty('--k', a[k] * 100 + '%'); this.g.terapkanAtur(); }; e.onchange = () => { simpan(); if (k === 'efek') this.g.suara.main('plak0'); }; }; g('rMusik', 'musik'); g('rEfek', 'efek');
    const s = (id, k, fn) => this.pas(id, () => { a[k] = !a[k]; const e = $(id); e.classList.toggle('on', a[k]); e.setAttribute('aria-pressed', a[k]); simpan(); this.g.terapkanAtur(); if (fn) fn(); }); s('sGetar', 'getar', () => this.g.getar(30)); s('sRingan', 'ringan');
    this.pas('bHapus', async () => { if (await this.tanya('Hapus kemajuan?', 'Bintang, skor, dan permainan tertunda akan hilang.', 'Hapus', 'Batal')) { hapus(); this.g.keBeranda(); } });
  }
  jeda() {
    const w = this.g.w; this.tampil('jeda', `<div class="kartu muncul"><h2>Istirahat dulu</h2><p class="tengah">Level ${w.level}: ${C.dataLevel(w).nama}</p>${this.punya(w)}<div class="tumpuk"><button class="tbl" id="bLanjut">Lanjut</button><button class="tbl hijau kecil" id="bUlang">Ulangi Level</button><div class="baris"><button class="tbl putih kecil" id="bAtur">Pengaturan</button><button class="tbl putih kecil" id="bKeluar">Keluar</button></div></div></div>`);
    this.isiPunya(w); this.balik = () => this.g.lepasJeda(); this.pas('bLanjut', () => this.g.lepasJeda()); this.pas('bAtur', () => this.atur('jeda')); this.pas('bUlang', async () => { if (await this.tanya('Ulangi dari awal?', 'Jurus dan skor ronde ini akan hilang.', 'Ulangi', 'Batal')) this.g.mulaiLevel(w.level, true); }); this.pas('bKeluar', () => this.keluar());
  }
  async keluar() { if (await this.tanya('Keluar ke beranda?', 'Permainan ini disimpan dan bisa dilanjutkan.', 'Keluar', 'Batal')) this.g.keBeranda(); }
  tanya(judul, teks, ya, tidak) { return new Promise((ok) => { const t = $('tanya'); t.className = ''; t.innerHTML = `<div class="kartu muncul"><h2>${judul}</h2><p class="tengah">${teks}</p><div class="baris" style="margin-top:1.6em"><button class="tbl putih kecil" id="tT">${tidak}</button><button class="tbl kecil" id="tY">${ya}</button></div></div>`; const s = (v) => { t.className = 'hilang'; t.innerHTML = ''; this.batalTanya = null; ok(v); }; this.batalTanya = () => s(false); this.pas('tY', () => s(true)); this.pas('tT', () => s(false)); }); }
  punya(w) { const k = Object.keys(w.jurus); return k.length ? `<div class="punya" style="margin-top:1.2em">${k.map((j) => `<span style="--w:${D.JURUS[j].warna}" data-j="${j}">${w.jurus[j] > 1 ? `<u>${w.jurus[j]}</u>` : ''}</span>`).join('')}</div>` : ''; }
  isiPunya() { L().querySelectorAll('.punya [data-j]').forEach((e) => e.prepend(kanvas(36, (c) => { c.translate(18, 18); c.scale(0.5, 0.5); A.ikonJurus(c, e.dataset.j); }))); }
  jurus(w) {
    const awal = w.gel === 0; this.tampil('jurus', `<div class="jurus"><h2>${awal ? 'Bekal Emak' : 'Pilih satu jurus'}</h2><p>${awal ? 'Pilih satu jurus sebelum mulai' : `Gelombang ${w.gel + 1} dari ${C.dataLevel(w).g.length} sebentar lagi`}</p>${w.tawar.map((j, i) => { const J = D.JURUS[j], n = w.jurus[j] || 0; return `<button class="jr" style="--w:${J.warna};--i:${i}" data-j="${j}"><div class="gb"></div><div class="k"><b>${J.nama}</b><small>${J.lv[n]}</small>${J.maks > 1 ? `<div class="pip">${Array.from({ length: J.maks }, (_, q) => `<i class="${q <= n ? 'on' : ''}"></i>`).join('')}${n ? '<span class="naik">NAIK TINGKAT</span>' : ''}</div>` : ''}</div></button>`; }).join('')}${this.punya(w)}</div>`);
    this.isiPunya(w); let sudah = false; const buka = performance.now(); L().querySelectorAll('.jr').forEach((b) => { b.querySelector('.gb').append(kanvas(70, (c) => { c.translate(35, 35); A.ikonJurus(c, b.dataset.j); })); b.onclick = () => { if (sudah || performance.now() - buka < 380) return; sudah = true; b.classList.add('ambil'); L().querySelectorAll('.jr').forEach((q) => q !== b && q.classList.add('buang')); setTimeout(() => this.g.ambilJurus(b.dataset.j), 330); }; });
    for (let i = 0; i < w.tawar.length; i++) setTimeout(() => this.g.suara.main('kartu', { jarak: 0.02 }), 60 + i * 80);
  }
  hasil(w, menang, rekor, tamat) {
    const n = menang ? C.bintang(w) : 0, LV = C.dataLevel(w), rc = C.rincianBintang(w), kata = tamat ? D.KOMENTAR_TAMAT : pilih(menang ? D.KOMENTAR_MENANG[n] : D.KOMENTAR_KALAH[LV.id]), T = w.tantangan, lewat = T && w.skor > T.skor;
    const ada = menang && w.level < D.LEVEL.length && terbuka(w.level + 1), habis = menang && w.level === D.LEVEL.length;
    const lawan = T ? `<p class="lawan ${lewat ? 'on' : ''}">${lewat ? `Skor temanmu ${angka(T.skor)} terlewati!` : w.skor === T.skor ? 'Seri! Skornya sama persis.' : `Kurang ${angka(T.skor - w.skor)} lagi dari skor temanmu`}</p>` : '';
    const bagi = w.skor > 0 ? `<button class="tbl hijau kecil" id="bTantang">${lewat ? 'Balas Tantang' : 'Tantang Teman'}</button>` : '';
    this.tampil('hasil', `<div class="kartu muncul ${menang ? 'hasil' : ''}">${menang ? `<div class="bintangB">${[0, 1, 2].map((i) => `<i class="${rc[i] ? 'on' : 'off'}" style="--i:${i}">${BIN}</i>`).join('')}</div>` : ''}<h2>${tamat ? 'Tamat! Ratu kabur!' : menang ? `${LV.nama} aman!` : 'Emak kewalahan…'}</h2><div class="isi"><div class="angka"><b>${angka(w.skor)}</b>${rekor ? '<span>REKOR BARU</span>' : (S.level[w.level] ? `<span style="background:#fff">Terbaik ${angka(S.level[w.level].skor)}</span>` : '')}</div>${lawan}<div class="rt"><div data-rt></div><p>${kata}</p></div>${menang ? `<ul class="cek"><li class="on">Menang</li><li class="${rc[1] ? 'on' : ''}">Paling banyak 1 ${LV.sebut} hilang</li><li class="${rc[2] ? 'on' : ''}">${LV.bintang3.teks}</li></ul>` : `<p class="tengah" style="font-weight:700">Gelombang ${w.gel + 1} dari ${LV.g.length} · ${w.matiN} serangga kena</p><p class="tengah" style="font-size:1.35em;margin-top:.4em">Tips: ${pilih(D.TIPS)}</p>`}<div class="tumpuk">${ada ? `<button class="tbl" id="bNaik"><span>Lanjut<small>Level ${w.level + 1}: ${D.LEVEL[w.level].nama}</small></span></button><div class="baris"><button class="tbl putih kecil" id="bLagi">Sekali Lagi</button>${bagi}</div>` : `<button class="tbl" id="bLagi">Sekali Lagi</button>${bagi}`}${habis ? `<p class="tengah lanjutM">Habis ini main apa?</p><div class="baris">${luar('aMd', 'yt', D.CONFIG.mampir, '<span>Mampir Dulu!</span>')}${luar('aLaman', 'yt', D.CONFIG.laman, '<span>Laman kami</span>')}</div>` : ''}<div class="baris">${luar('aYt', 'yt', D.CONFIG.shortTerbaru || D.CONFIG.youtube, YT + '<span>Cerita Pak RT</span>')}<button class="tbl putih kecil" id="bRumah" style="width:auto;padding:0 1.1em">Beranda</button></div>${D.CONFIG.traktir && window.Traktir ? window.Traktir.html({ tautan: D.CONFIG.traktir, id: 'aTr' }) : ''}</div></div></div>`);
    L().querySelector('[data-rt]').replaceWith(kanvas(86, (c) => A.pakrt(c, 38, 84, 0.86, { t: 2, rupa: menang && n === 3 ? 'senang' : 'sinis', lx: 0.6 })));
    this.balik = () => this.g.keBeranda(); this.pas('bNaik', () => this.g.mulaiLevel(w.level + 1)); this.pas('bLagi', () => this.g.mulaiLevel(w.level, true, T)); this.pas('bRumah', () => this.g.keBeranda()); this.pas('bTantang', () => this.bagi({ w, menang, rekor, tamat })); this.catatLuar(menang ? 'menang' : 'kalah', { level: w.level });
  }
  hitung(n) { this.tampil('hitung', `<div class="hitung" style="">${n}</div>`, false); }
}
const alas = (c, w) => { c.fillStyle = w; c.fillRect(0, 0, 90, 90); };
function gambarKecil(q) { return kanvas(64, (c) => { c.save(); c.scale(0.3, 0.3); c.translate(-95, -70); gambarLatar(c, q.id, 700); c.restore(); if (q.id === 'gelap') A.ratu(c, 32, 36, {}, 0.3, { S: 0.55 }); else if (q.id === 'tamu') { c.translate(32, 36); c.scale(0.55, 0.55); A.tv(c, 0, 6, { hp: 2 }, 1); } else if (q.id === 'mandi') A.nyamuk(c, 34, 32, { x: 0 }, 0.3, { S: 1.15 }); else if (q.id === 'jemuran') A.tikus(c, 32, 38, { dir: 1, st: 'tali' }, 0.3, { S: 0.85 }); else A.kecoa(c, 32, 32, { arah: 1.2, lari: true }, 0.3, { S: 1.05 }); }); }
