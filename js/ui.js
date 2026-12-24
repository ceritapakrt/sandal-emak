// ============================================================
//  SANDAL EMAK — MENU
// ============================================================
import * as D from './data.js';
import * as A from './art.js';
import * as C from './core.js';
import { S, simpan, hapus, bintangLevel, terbuka } from './simpan.js';
import { gambarLatar } from './latar.js';
import { pilih } from './render.js';
const $ = (id) => document.getElementById(id);
const L = () => $('layar');
const kanvas = (u, fn) => { const k = document.createElement('canvas'), z = 3; k.width = k.height = u * z; const c = k.getContext('2d'); c.scale(z, z); fn(c, u); return k; };
const YT = '<svg viewBox="0 0 34 24"><rect width="34" height="24" rx="7" fill="#f00"/><path d="M13.5 6.5v11l9.5-5.5z" fill="#fff"/></svg>';
const IK = {
  cara: '<svg viewBox="0 0 24 24" fill="none" stroke="#3a1d2b" stroke-width="3.2" stroke-linecap="round"><path d="M8 8.5a4 4 0 1 1 5.6 3.7c-1.2.6-1.6 1.3-1.6 2.6"/><path d="M12 19.4v.1"/></svg>',
  atur: '<svg viewBox="0 0 24 24" fill="none" stroke="#3a1d2b" stroke-width="3" stroke-linecap="round"><path d="M3 7h9M18 7h3M3 17h3M12 17h9"/><circle cx="15" cy="7" r="2.8" fill="#ff3d81"/><circle cx="9" cy="17" r="2.8" fill="#19b58a"/></svg>',
  ikut: '<svg viewBox="0 0 24 24"><rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="#f00" stroke="#3a1d2b" stroke-width="2.2"/><path d="M10 8.7v6.6l5.8-3.3z" fill="#fff"/></svg>',
};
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
    this.tampil('beranda', `<div class="beranda"><button class="tbl" id="bMain">${j ? `<span>Lanjutkan<small>Level ${j.level}, gelombang ${j.gel + 1}</small></span>` : `<span>Main<small>Level ${tuju}: ${D.LEVEL[tuju - 1].nama}</small></span>`}</button><button class="tbl hijau" id="bLevel">Pilih Level</button><div class="ikon"><button id="iCara"><span>${IK.cara}</span><em>Cara Main</em></button><button id="iAtur"><span>${IK.atur}</span><em>Pengaturan</em></button><button id="iIkut"><span>${IK.ikut}</span><em>Ikuti Kami</em></button></div><div class="versi">versi percobaan ${D.VERSION} · @littlefindsbylia</div></div>`, false);
    this.pas('bMain', () => j ? this.g.lanjutkan() : this.g.mulaiLevel(tuju)); this.pas('bLevel', () => this.level()); this.pas('iCara', () => this.cara()); this.pas('iAtur', () => this.atur('beranda')); this.pas('iIkut', () => this.ikuti());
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
    this.bingkai('ikuti', 'Ikuti Kami', `<p class="tengah">Pak RT punya cerita sendiri: <b>Kos Tanggal Tua</b>. Masalah kecil, drama besar.</p><div class="tumpuk"><a class="tbl yt" id="aYt" href="${D.CONFIG.shortTerbaru || D.CONFIG.youtube}" target="_blank" rel="noopener">${YT}<span>Tonton di YouTube</span></a><a class="tbl yt" id="aIg" href="${D.CONFIG.instagram}" target="_blank" rel="noopener"><span>Instagram @littlefindsbylia</span></a></div>`, () => this.g.keBeranda());
    this.pas('aYt', () => this.g.catat('youtube_click', { dari: 'ikuti' })); this.pas('aIg', () => this.g.catat('instagram_click', {}));
  }
  atur(dari) {
    const a = S.atur, geser = (id, n, v) => `<div class="set"><b>${n}</b><input type="range" id="${id}" min="0" max="1" step="0.05" value="${v}" style="--k:${v * 100}%" aria-label="${n}"></div>`, sk = (id, n, k, on) => `<button class="set ${on ? 'on' : ''}" id="${id}" aria-pressed="${on}"><b>${n}${k ? `<small>${k}</small>` : ''}</b><span class="sakl"></span></button>`;
    this.bingkai('atur', 'Pengaturan', geser('rMusik', 'Musik', a.musik) + geser('rEfek', 'Efek suara', a.efek) + (navigator.vibrate ? sk('sGetar', 'Getar', '', a.getar) : '') + sk('sRingan', 'Mode ringan', 'Untuk HP yang tersendat', a.ringan) + (dari === 'beranda' ? sk('sBuka', 'Buka semua level', 'Khusus versi percobaan', a.bukaSemua) + '<div class="tumpuk" style="margin-top:.6em"><button class="tbl putih kecil" id="bHapus">Hapus kemajuan</button></div>' : ''), () => dari === 'beranda' ? this.g.keBeranda() : this.jeda());
    const g = (id, k) => { const e = $(id); e.oninput = () => { a[k] = +e.value; e.style.setProperty('--k', a[k] * 100 + '%'); this.g.terapkanAtur(); }; e.onchange = () => { simpan(); if (k === 'efek') this.g.suara.main('plak0'); }; }; g('rMusik', 'musik'); g('rEfek', 'efek');
    const s = (id, k, fn) => this.pas(id, () => { a[k] = !a[k]; const e = $(id); e.classList.toggle('on', a[k]); e.setAttribute('aria-pressed', a[k]); simpan(); this.g.terapkanAtur(); if (fn) fn(); }); s('sGetar', 'getar', () => this.g.getar(30)); s('sRingan', 'ringan'); s('sBuka', 'bukaSemua');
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
    const n = menang ? C.bintang(w) : 0, LV = C.dataLevel(w), rc = C.rincianBintang(w), kata = tamat ? D.KOMENTAR_TAMAT : pilih(menang ? D.KOMENTAR_MENANG[n] : D.KOMENTAR_KALAH[LV.id]), ada = w.level < D.LEVEL.length;
    this.tampil('hasil', `<div class="kartu muncul ${menang ? 'hasil' : ''}">${menang ? `<div class="bintangB">${[0, 1, 2].map((i) => `<i class="${rc[i] ? 'on' : 'off'}" style="--i:${i}">${BIN}</i>`).join('')}</div>` : ''}<h2>${tamat ? 'Tamat! Ratu kabur!' : menang ? `${LV.nama} aman!` : 'Emak kewalahan…'}</h2><div class="isi"><div class="angka"><b>${w.skor}</b>${rekor ? '<span>REKOR BARU</span>' : (S.level[w.level] ? `<span style="background:#fff">Terbaik ${S.level[w.level].skor}</span>` : '')}</div><div class="rt"><div data-rt></div><p>${kata}</p></div>${menang ? `<ul class="cek"><li class="on">Menang</li><li class="${rc[1] ? 'on' : ''}">Paling banyak 1 ${LV.sebut} hilang</li><li class="${rc[2] ? 'on' : ''}">${LV.bintang3.teks}</li></ul>` : `<p class="tengah" style="font-weight:700">Gelombang ${w.gel + 1} dari ${LV.g.length} · ${w.matiN} serangga kena</p><p class="tengah" style="font-size:1.35em;margin-top:.4em">Tips: ${pilih(D.TIPS)}</p>`}<div class="tumpuk">${menang && ada ? `<button class="tbl" id="bNaik"><span>Lanjut<small>Level ${w.level + 1}: ${D.LEVEL[w.level].nama}</small></span></button><button class="tbl hijau kecil" id="bLagi">Sekali Lagi</button>` : '<button class="tbl" id="bLagi">Sekali Lagi</button>'}<div class="baris"><a class="tbl yt" id="aYt" href="${D.CONFIG.shortTerbaru || D.CONFIG.youtube}" target="_blank" rel="noopener">${YT}<span>Cerita Pak RT</span></a><button class="tbl putih kecil" id="bRumah" style="width:auto;padding:0 1.1em">Beranda</button></div></div></div></div>`);
    L().querySelector('[data-rt]').replaceWith(kanvas(86, (c) => A.pakrt(c, 38, 84, 0.86, { t: 2, rupa: menang && n === 3 ? 'senang' : menang ? 'sinis' : 'sinis', lx: 0.6 })));
    this.balik = () => this.g.keBeranda(); this.pas('bNaik', () => this.g.mulaiLevel(w.level + 1)); this.pas('bLagi', () => this.g.mulaiLevel(w.level, true)); this.pas('bRumah', () => this.g.keBeranda()); this.pas('aYt', () => this.g.catat('youtube_click', { dari: menang ? 'menang' : 'kalah', level: w.level }));
  }
  hitung(n) { this.tampil('hitung', `<div class="hitung" style="">${n}</div>`, false); }
}
const alas = (c, w) => { c.fillStyle = w; c.fillRect(0, 0, 90, 90); };
function gambarKecil(q) { return kanvas(64, (c) => { c.save(); c.scale(0.3, 0.3); c.translate(-95, -70); gambarLatar(c, q.id, 700); c.restore(); if (q.id === 'gelap') A.ratu(c, 32, 36, {}, 0.3, { S: 0.55 }); else if (q.id === 'tamu') { c.translate(32, 36); c.scale(0.55, 0.55); A.tv(c, 0, 6, { hp: 2 }, 1); } else if (q.id === 'mandi') A.nyamuk(c, 34, 32, { x: 0 }, 0.3, { S: 1.15 }); else if (q.id === 'jemuran') A.tikus(c, 32, 38, { dir: 1, st: 'tali' }, 0.3, { S: 0.85 }); else A.kecoa(c, 32, 32, { arah: 1.2, lari: true }, 0.3, { S: 1.05 }); }); }
