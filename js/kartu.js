// ============================================================
//  SANDAL EMAK — KARTU TANTANGAN: gambar 1080 x 1350 dan tautan untuk teman
// ============================================================
import * as D from './data.js';
import * as A from './art.js';
const TAU = Math.PI * 2, LEBAR = 400, TINGGI = 500, Z = 2.7;
export const angka = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
export const tautan = (level, skor) => skor > 0 ? `${D.CONFIG.alamat}?l=${level}&s=${skor}` : D.CONFIG.alamat;
export const ajakan = (level, skor, menang) => `${menang ? 'Skor' : 'Emakku tumbang di skor'} ${angka(skor)}, level ${D.LEVEL[level - 1].nama}, Sandal Emak. Berani lawan?`;
// Tantangan dari tautan teman (?l=level&s=skor). Angka aneh diabaikan.
export function bacaTantangan(Q) { const l = Number(Q.get('l')), s = Number(Q.get('s')); return Number.isInteger(l) && l >= 1 && l <= D.LEVEL.length && Number.isInteger(s) && s > 0 && s <= 99999 ? { level: l, skor: s } : null; }

function kata(c, s, u, x, y, r, isi) { c.save(); c.translate(x, y); c.rotate(r); c.font = `${u}px "Lilita One","Baloo 2",sans-serif`; c.textAlign = 'center'; c.lineJoin = 'round'; c.lineWidth = u * 0.3; c.strokeStyle = A.G; c.strokeText(s, 0, u * 0.09); c.strokeText(s, 0, 0); c.lineWidth = u * 0.13; c.strokeStyle = '#fff'; c.strokeText(s, 0, 0); c.fillStyle = isi; c.fillText(s, 0, 0); c.restore(); }
function pas(c, s, u, lebar, huruf) { do { c.font = `${u}px ${huruf}`; u--; } while (c.measureText(s).width > lebar && u > 10); }

export function kartu({ level, skor, bintang, menang }) {
  const k = document.createElement('canvas'); k.width = LEBAR * Z; k.height = TINGGI * Z; const c = k.getContext('2d'); c.scale(Z, Z); const L = D.LEVEL[level - 1];
  const gr = c.createLinearGradient(0, 0, 0, TINGGI); gr.addColorStop(0, '#ff5a8a'); gr.addColorStop(0.55, '#ff9a4d'); gr.addColorStop(1, '#ffd65c'); c.fillStyle = gr; c.fillRect(0, 0, LEBAR, TINGGI);
  c.save(); c.translate(150, 210); c.rotate(0.12); c.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 0; i < 14; i++) { c.rotate(TAU / 14); c.beginPath(); c.moveTo(0, 0); c.lineTo(-52, -620); c.lineTo(52, -620); c.fill(); } c.restore();
  c.fillStyle = 'rgba(255,246,210,.5)'; c.beginPath(); c.arc(150, 222, 104, 0, TAU); c.fill();
  A.terbang(c, 294, 158, { arah: 0.6 }, 0.3, { S: 1.25 }); A.kecoa(c, 362, 222, { arah: 0.9, lari: true }, 0.3, { S: 1.1 }); if (level === 5) A.ratu(c, 296, 238, {}, 0.3, { S: 0.62 }); else A.kecoa(c, 268, 238, { arah: 2.2, lari: true }, 0.8, { S: 1 });
  A.emak(c, 146, 318, 1.12, { t: 0.4, pose: menang ? 'menang' : 'tarik', bidik: 1.15, tarik: 0.8, tangan2: 2 });
  c.fillStyle = '#b5683c'; c.fillRect(0, 306, LEBAR, 24); A.garis(c, [0, 306, LEBAR, 306], 4, A.G); A.garis(c, [0, 330, LEBAR, 330], 4, A.G); c.fillStyle = '#fff1dc'; c.fillRect(0, 332, LEBAR, 170);
  L.barang.slice(0, 2).forEach((b, i) => A.barang(c, b, [34, 256][i], 320, 0.95)); A.pakrt(c, 344, 322, 0.86, { t: 1, lx: -0.7, rupa: menang && bintang === 3 ? 'senang' : 'sinis' });
  kata(c, 'SANDAL', 45, 116, 54, -0.05, '#ff3d81'); kata(c, 'EMAK', 52, 292, 62, 0.035, '#7b4bd6');
  c.fillStyle = A.G; pas(c, angka(skor), 74, 210, '"Lilita One",sans-serif'); c.textAlign = 'left'; c.fillText(angka(skor), 26, 402);
  c.font = '800 17px "Baloo 2",sans-serif'; c.fillText(`Level ${level}: ${L.nama}`, 28, 426);
  for (let i = 0; i < 3; i++) { A.bintangP(c, 262 + i * 46, 374 - (i === 1 ? 6 : 0), 21, 10, 5, -Math.PI / 2); A.isi(c, menang && i < bintang ? '#ffc21a' : '#e2d0b4', 3.2); }
  c.textAlign = 'center'; c.fillStyle = A.G; c.font = '800 17px "Baloo 2",sans-serif'; c.fillText(menang ? 'Emak menang!' : 'Emak kewalahan', 308, 426);
  c.fillStyle = '#ff3d81'; c.fillRect(0, 442, LEBAR, 58); A.garis(c, [0, 442, LEBAR, 442], 4, A.G); c.fillStyle = '#fff'; c.font = '24px "Lilita One",sans-serif'; c.textAlign = 'left'; c.fillText('Berani lawan?', 26, 479); c.textAlign = 'right'; c.font = '800 13.5px "Baloo 2",sans-serif'; c.fillText(D.CONFIG.alamat.replace(/^https:\/\/|\/$/g, ''), 376, 477);
  return k;
}
