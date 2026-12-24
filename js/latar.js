// ============================================================
//  SANDAL EMAK — LATAR LIMA RUANGAN (digambar sekali ke kanvas simpanan)
//  Garis latar sengaja tipis dan sewarna dinding, supaya serangga selalu menonjol.
// ============================================================
import { W, TOP, MEJA } from './data.js';
import { bulat as B, kotak as K, garis as L, poli as P, isi } from './art.js';
const TAU = Math.PI * 2;
let LG = '#d8a86a';                              // warna garis latar saat ini
const kt = (c, x, y, w, h, r, f, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); isi(c, f, lw, LG); };
const bl = (c, x, y, rx, ry, f, lw = 2) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); isi(c, f, lw, LG); };
const pl = (c, p, f, lw = 2) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); isi(c, f, lw, LG); };
const gr = (c, p, w = 2, s = LG) => L(c, p, w, s);
const grad = (c, y0, y1, ...s) => { const g = c.createLinearGradient(0, y0, 0, y1); s.forEach((q, i) => g.addColorStop(i / (s.length - 1), q)); return g; };

export const TEMA = {
  dapur:   { balok: '#c8553d', balok2: '#a63f2b', kainA: '#ffffff', kainB: '#ff6b6b', tepi: '#d6455a', kayu: '#c98544' },
  tamu:    { balok: '#7b4bd6', balok2: '#6236b8', kainA: '#fff6d8', kainB: '#ffc857', tepi: '#e09b1a', kayu: '#a8623a' },
  mandi:   { balok: '#1687a7', balok2: '#0f6c87', kainA: '#ffffff', kainB: '#7ad7f0', tepi: '#2a9fc2', kayu: '#8fc7d6' },
  jemuran: { balok: '#4c9f38', balok2: '#3a7f2a', kainA: '#fdf3d0', kainB: '#9bd770', tepi: '#5aa73f', kayu: '#b98a52' },
  gelap:   { balok: '#33306b', balok2: '#262353', kainA: '#a7a3df', kainB: '#5a55a6', tepi: '#3d3980', kayu: '#6a5a86' },
};

function jendela(c, x, y, w, h, malam, tirai) {
  kt(c, x - 7, y - 7, w + 14, h + 14, 6, malam ? '#5b5a9c' : '#fffaf0', 2.4); c.save(); c.beginPath(); c.roundRect(x, y, w, h, 3); c.clip();
  c.fillStyle = malam ? grad(c, y, y + h, '#1b1f4d', '#3b3f86') : grad(c, y, y + h, '#8fdcff', '#dff6ff'); c.fillRect(x, y, w, h);
  if (malam) { c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(x + w * 0.7, y + h * 0.32, 13, 0, TAU); c.fill(); c.fillStyle = '#262a63'; c.beginPath(); c.arc(x + w * 0.7 - 6, y + h * 0.32 - 3, 11, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; for (const [a, b] of [[0.15, 0.2], [0.35, 0.5], [0.5, 0.15], [0.2, 0.7]]) { c.beginPath(); c.arc(x + w * a, y + h * b, 1.4, 0, TAU); c.fill(); } }
  else { c.fillStyle = '#fff'; for (const [a, b, r] of [[0.25, 0.3, 9], [0.36, 0.27, 12], [0.48, 0.32, 9]]) { c.beginPath(); c.arc(x + w * a, y + h * b, r, 0, TAU); c.fill(); } }
  c.fillStyle = malam ? '#2c4a5a' : '#86cf6d'; c.beginPath(); c.moveTo(x, y + h); for (let i = 0; i <= 8; i++) c.quadraticCurveTo(x + w * (i + 0.5) / 8, y + h * (0.55 + (i % 3) * 0.07), x + w * (i + 1) / 8, y + h * 0.8); c.lineTo(x + w, y + h); c.fill(); c.restore();
  gr(c, [x + w / 2, y, x + w / 2, y + h], 5, malam ? '#5b5a9c' : '#fffaf0'); gr(c, [x, y + h / 2, x + w, y + h / 2], 5, malam ? '#5b5a9c' : '#fffaf0'); kt(c, x - 13, y + h + 5, w + 26, 9, 3, malam ? '#6d6bb3' : '#fff');
  if (tirai) for (const s of [0, 1]) { const X = s ? x + w + 6 : x - 6, q = s ? -1 : 1; c.beginPath(); c.moveTo(X - q * 6, y - 12); c.lineTo(X + q * w * 0.36, y - 12); c.quadraticCurveTo(X + q * w * 0.26, y + h * 0.4, X + q * 6, y + h * 0.62); c.quadraticCurveTo(X + q * 14, y + h * 0.9, X + q * 12, y + h + 14); c.lineTo(X - q * 8, y + h + 14); c.closePath(); isi(c, tirai, 2.2, LG); }
  if (tirai) { gr(c, [x - 20, y - 13, x + w + 20, y - 13], 5); }
}
function ubin(c, y0, y1, sz, a, b) { c.fillStyle = a; c.fillRect(0, y0, W, y1 - y0); c.strokeStyle = b; c.lineWidth = 2; c.beginPath(); for (let y = y0; y < y1; y += sz) { c.moveTo(0, y); c.lineTo(W, y); } for (let x = 0; x <= W; x += sz) { c.moveTo(x, y0); c.lineTo(x, y1); } c.stroke(); }

function dapur(c, H, malam) {
  const D = H - MEJA, F = D - TOP, y = (f) => TOP + F * f; LG = malam ? '#474585' : '#e0ad6c';
  c.fillStyle = malam ? grad(c, TOP, D, '#4a4a8e', '#5a5796') : grad(c, TOP, D, '#ffe9b8', '#ffdca0'); c.fillRect(0, 0, W, H);
  c.fillStyle = malam ? 'rgba(255,255,255,.035)' : 'rgba(255,255,255,.3)'; for (let i = 0; i < 9; i++) c.fillRect(i * 48 + 10, TOP, 16, F);
  const yt = y(0.60); ubin(c, yt, D, 40, malam ? '#5f69a8' : '#fff4dc', malam ? '#525b98' : '#f3d9a8'); c.fillStyle = malam ? '#6f8fc0' : '#8ed8c8'; for (let x = 0; x < W; x += 40) for (let k = 0; k < 2; k++) if ((x / 40 + k) % 2 === 0) { c.beginPath(); c.arc(x + 20, yt + 20 + k * 40, 6, 0, TAU); c.fill(); }
  kt(c, -6, yt - 7, W + 12, 10, 2, malam ? '#7a78b8' : '#ffc56e');
  jendela(c, 142, y(0.10), 116, Math.min(112, F * 0.19), malam, malam ? '#6c5fb0' : '#ff9f8f');
  // rak dan stoples kiri
  const rk = y(0.27); kt(c, 14, rk, 98, 8, 3, malam ? '#7a6aa0' : '#e8a559'); gr(c, [24, rk + 8, 24, rk + 20], 4); gr(c, [102, rk + 8, 102, rk + 20], 4);
  const w = malam ? ['#8d7fc7', '#7a8fc7', '#a07fb8'] : ['#ffb3a0', '#a5dcc9', '#ffd97a']; for (let i = 0; i < 3; i++) { kt(c, 20 + i * 30, rk - 30, 24, 30, 5, w[i]); kt(c, 18 + i * 30, rk - 36, 28, 8, 3, malam ? '#6a5a96' : '#fff'); }
  // gantungan alat dapur kanan
  const gt = y(0.16); gr(c, [288, gt, 388, gt], 5); const al = malam ? '#7c7bb8' : '#f2cf98'; bl(c, 312, gt + 40, 21, 21, al); bl(c, 312, gt + 40, 14, 14, malam ? '#6b6aa8' : '#e9bf80', 1.6); gr(c, [312, gt, 312, gt + 18], 5); gr(c, [348, gt, 348, gt + 44], 4); bl(c, 348, gt + 52, 8, 11, al); gr(c, [374, gt, 374, gt + 38], 4); kt(c, 366, gt + 36, 16, 24, 4, al);
  // kalender
  const kl = y(0.40); kt(c, 34, kl, 56, 62, 4, malam ? '#8886c4' : '#fff'); kt(c, 34, kl, 56, 17, 4, malam ? '#8d5f9f' : '#ff8b7a'); c.fillStyle = malam ? '#5a5899' : '#f3c9a0'; for (let i = 0; i < 12; i++) c.fillRect(40 + (i % 4) * 12, kl + 24 + Math.floor(i / 4) * 11, 7, 6); bl(c, 78, kl + 49, 6, 6, 'transparent', 2);
  // meja dapur: kompor, panci, galon, penanak nasi
  const m = D - 74; kt(c, -8, m, W + 16, 90, 4, malam ? '#5d5590' : '#f0b469'); kt(c, -8, m - 8, W + 16, 12, 4, malam ? '#8482bd' : '#fff0d4');
  kt(c, 34, m - 24, 92, 17, 4, malam ? '#68669f' : '#d9dfe6'); bl(c, 56, m - 11, 5, 5, malam ? '#8d5f9f' : '#ff8b7a', 1.6); bl(c, 104, m - 11, 5, 5, malam ? '#8d5f9f' : '#ff8b7a', 1.6); kt(c, 42, m - 56, 56, 32, 7, malam ? '#7c7bb8' : '#ff9f8f'); kt(c, 38, m - 62, 64, 9, 4, malam ? '#8f8dcb' : '#ffc0b4'); bl(c, 70, m - 65, 5, 4, malam ? '#8f8dcb' : '#ffc0b4', 1.8);
  kt(c, 286, m - 58, 58, 50, 14, malam ? '#8d88c6' : '#fff'); kt(c, 298, m - 34, 34, 14, 5, malam ? '#6d6bb0' : '#ffb3a0'); gr(c, [300, m - 62, 330, m - 62], 6); kt(c, 354, m - 82, 34, 74, 9, malam ? '#5f7fc0' : '#a9dcf7'); kt(c, 362, m - 94, 18, 13, 3, malam ? '#5f7fc0' : '#7cc3ea');
}
function tamu(c, H) {
  const D = H - MEJA, F = D - TOP, y = (f) => TOP + F * f; LG = '#e79a86'; c.fillStyle = grad(c, TOP, D, '#ffd9c7', '#ffcdb8'); c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 12; i++) for (let j = 0; j < 16; j++) { const X = i * 36 + (j % 2) * 18, Y = TOP + 16 + j * 34; if (Y > y(0.74)) break; c.beginPath(); c.ellipse(X, Y, 3.6, 7, 0, 0, TAU); c.ellipse(X, Y, 7, 3.6, 0, 0, TAU); c.fill(); }
  // rel piring
  kt(c, 92, y(0.13) + 26, 216, 7, 3, '#f0b08f');
  // foto keluarga dan jam
  const fx = 314, fy = y(0.25); kt(c, fx, fy, 64, 78, 5, '#f7c66b', 2.4); kt(c, fx + 7, fy + 7, 50, 64, 3, '#fff4e8', 1.8); bl(c, fx + 23, fy + 32, 9, 10, '#e9b48c', 1.8); bl(c, fx + 42, fy + 34, 9, 10, '#dba67c', 1.8); kt(c, fx + 13, fy + 43, 20, 27, 7, '#b9aee8', 1.8); kt(c, fx + 33, fy + 45, 19, 25, 7, '#fff', 1.8); c.fillStyle = '#a57b68'; c.beginPath(); c.arc(fx + 23, fy + 28, 9.6, Math.PI, 0); c.fill(); c.beginPath(); c.arc(fx + 42, fy + 30, 9.6, Math.PI, 0); c.fill();
  bl(c, 52, y(0.24), 26, 26, '#fff', 2.6); gr(c, [52, y(0.24), 52, y(0.24) - 16], 3.4); gr(c, [52, y(0.24), 63, y(0.24) + 6], 3.4);
  jendela(c, 146, y(0.27), 108, Math.min(116, F * 0.2), false, '#ffb0a8');
  // lantai
  const lt = y(0.76); c.fillStyle = '#f2b28e'; c.fillRect(0, lt, W, D - lt + 20); c.strokeStyle = '#e59f79'; c.lineWidth = 2; for (let i = -8; i < 16; i++) { c.beginPath(); c.moveTo(200 + (i - 4) * 36, lt); c.lineTo(200 + (i - 4) * 74, D); c.stroke(); } for (const f of [0.82, 0.9]) gr(c, [0, y(f), W, y(f)], 2, '#e59f79'); kt(c, -6, lt - 8, W + 12, 11, 2, '#fff1e6');
  c.beginPath(); c.ellipse(200, y(0.90), 150, 26, 0, 0, TAU); isi(c, '#e88f8f', 2.4, LG); c.beginPath(); c.ellipse(200, y(0.90), 124, 19, 0, 0, TAU); isi(c, '#ffd9a8', 2, LG);
  // lemari tv dan tanaman
  const ly = y(0.47) + 32; kt(c, 10, ly, 114, Math.max(40, lt + 14 - ly), 6, '#e2a06f', 2.4); kt(c, 18, ly + 9, 46, Math.max(22, lt - 4 - ly), 4, '#eeb283', 2); kt(c, 70, ly + 9, 46, Math.max(22, lt - 4 - ly), 4, '#eeb283', 2); bl(c, 58, ly + 26, 3, 3, '#fff', 1.6); bl(c, 76, ly + 26, 3, 3, '#fff', 1.6);
  const px = 168, py = lt + 6; for (const a of [-0.9, -0.4, 0.1, 0.6]) { c.save(); c.translate(px, py - 26); c.rotate(a); c.beginPath(); c.ellipse(0, -24, 9, 26, 0, 0, TAU); isi(c, '#9ccf8f', 2, '#7db571'); c.restore(); } pl(c, [px - 16, py - 28, px + 16, py - 28, px + 11, py, px - 11, py], '#fff4e8');
}
function mandi(c, H) {
  const D = H - MEJA, F = D - TOP, y = (f) => TOP + F * f; LG = '#79c4d8'; ubin(c, 0, D + 20, 44, '#d6f4fb', '#bfe8f2'); c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 9; i++) for (let j = 0; j < 15; j++) if ((i * 7 + j * 5) % 6 === 0) { c.beginPath(); c.roundRect(i * 44 + 6, j * 44 + 6, 14, 5, 2.5); c.fill(); }
  const st = y(0.50); c.fillStyle = '#8fdcf0'; c.fillRect(0, st, W, 22); c.fillStyle = '#fff'; for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(i * 44, st + 22); c.quadraticCurveTo(i * 44 + 22, st - 8, i * 44 + 44, st + 22); c.fill(); }
  // pancuran
  gr(c, [200, TOP, 200, y(0.10)], 9, '#9bb8c4'); pl(c, [180, y(0.10), 220, y(0.10), 232, y(0.10) + 16, 168, y(0.10) + 16], '#c7dbe3'); c.strokeStyle = 'rgba(110,200,230,.75)'; c.lineWidth = 3; c.lineCap = 'round'; for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) { const X = 176 + i * 8 + (i - 3) * j * 2.4, Y = y(0.10) + 26 + j * 30 + (i % 2) * 10; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + (i - 3) * 0.8, Y + 11); c.stroke(); }
  // handuk
  gr(c, [282, y(0.46) + 44, 384, y(0.46) + 44], 6, '#9bb8c4'); kt(c, 298, y(0.46) + 44, 44, 82, 4, '#ffb7c9'); c.fillStyle = '#fff'; c.fillRect(300, y(0.46) + 100, 40, 6); c.fillRect(300, y(0.46) + 110, 40, 4);
  // bak mandi dan gayung
  const bk = D - 104; kt(c, -10, bk, 172, 130, 8, '#a8e3f2', 2.6); c.strokeStyle = '#8fd3e6'; c.lineWidth = 2; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(-10 + i * 43, bk + 18); c.lineTo(-10 + i * 43, D + 20); c.stroke(); } kt(c, -10, bk - 8, 180, 18, 5, '#f4fdff', 2.4); c.beginPath(); c.ellipse(76, bk + 1, 80, 4.6, 0, 0, TAU); c.fillStyle = '#58c4e6'; c.fill();
  kt(c, 96, bk - 34, 38, 30, 7, '#ff9ecb'); gr(c, [134, bk - 24, 160, bk - 32], 8, '#e27fb0'); gr(c, [30, bk - 58, 30, bk - 30], 9, '#9bb8c4'); gr(c, [30, bk - 58, 48, bk - 58, 48, bk - 48], 8, '#9bb8c4');
  // ember
  pl(c, [306, D - 66, 378, D - 66, 368, D + 10, 316, D + 10], '#ffd97a', 2.4); c.beginPath(); c.ellipse(342, D - 66, 37, 7, 0, 0, TAU); isi(c, '#fff', 2.4, LG); for (const [a, b, r] of [[322, -72, 9], [340, -78, 11], [358, -72, 9]]) bl(c, a, D + b, r, r, '#fff', 1.8);
}
function jemuran(c, H) {
  const D = H - MEJA, F = D - TOP, y = (f) => TOP + F * f; LG = '#8bbfd6'; c.fillStyle = grad(c, TOP, D, '#7fd3f7', '#c9f0ff', '#fff2d0'); c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,244,190,.9)'; c.beginPath(); c.arc(330, y(0.13), 26, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,244,190,.35)'; c.beginPath(); c.arc(330, y(0.13), 42, 0, TAU); c.fill();
  const aw = (x, yy, s) => { c.fillStyle = '#fff'; for (const [a, b, r] of [[-26, 4, 14], [-8, -6, 19], [14, -2, 16], [30, 6, 11]]) { c.beginPath(); c.arc(x + a * s, yy + b * s, r * s, 0, TAU); c.fill(); } c.beginPath(); c.roundRect(x - 40 * s, yy + 3 * s, 82 * s, 15 * s, 7 * s); c.fill(); }; aw(84, y(0.14), 1); aw(236, y(0.42), 0.8); aw(62, y(0.50), 0.62);
  // atap kampung di kejauhan
  const at = y(0.74); for (const [x, w, h, a, b] of [[-20, 120, 40, '#f0a58a', '#fbe3c6'], [84, 104, 30, '#e8907a', '#fff0d9'], [170, 130, 46, '#f0a58a', '#fbe3c6'], [282, 140, 34, '#e8907a', '#fff0d9']]) { c.fillStyle = b; c.fillRect(x + 8, at, w - 16, 130); pl(c, [x, at + 2, x + w * 0.22, at - h, x + w * 0.78, at - h, x + w, at + 2], a, 2); kt(c, x + w * 0.4, at + 14, 18, 20, 2, '#a5d8ea', 1.8); }
  gr(c, [210, at - 46, 210, at - 92], 3); gr(c, [196, at - 88, 224, at - 88], 3); gr(c, [200, at - 78, 220, at - 78], 3);
  // pohon pisang
  for (const a of [-1.3, -0.75, -0.2, 0.3, 0.8]) { c.save(); c.translate(26, y(0.66)); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(20, -46, 2, -98); c.quadraticCurveTo(-18, -46, 0, 0); isi(c, '#8fd17a', 2, '#6fb55c'); gr(c, [0, -4, 1, -86], 2, '#6fb55c'); c.restore(); } gr(c, [26, y(0.66), 22, D], 18, '#a9cf7c');
  // pagar tembok
  const pg = D - 72; kt(c, -8, pg, W + 16, 120, 2, '#f3cfa3', 2.2); c.strokeStyle = '#e3b785'; c.lineWidth = 2; for (let j = 0; j < 4; j++) for (let i = 0; i < 10; i++) c.strokeRect(i * 46 - (j % 2) * 23, pg + 8 + j * 20, 46, 20); kt(c, -8, pg - 9, W + 16, 14, 3, '#fff0dc', 2.2);
  // tiang dan tali
  for (const f of [0.27, 0.56]) { c.beginPath(); c.moveTo(0, y(f) - 6); c.quadraticCurveTo(200, y(f) + 5, 400, y(f) - 6); c.lineWidth = 6; c.strokeStyle = '#3a1d2b'; c.stroke(); c.lineWidth = 2.6; c.strokeStyle = '#fff'; c.stroke(); }
}
export function gambarLatar(c, id, H) {
  const T = TEMA[id]; ({ dapur, tamu, mandi, jemuran, gelap: (q, h) => dapur(q, h, true) })[id](c, H);
  // bayangan lembut di pinggir supaya tengah lapangan terang
  const g = c.createLinearGradient(0, 0, W, 0); const b = id === 'gelap' ? 'rgba(15,10,50,.28)' : 'rgba(110,50,20,.13)'; g.addColorStop(0, b); g.addColorStop(0.1, 'rgba(0,0,0,0)'); g.addColorStop(0.9, 'rgba(0,0,0,0)'); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, TOP, W, H);
  // balok atas, batas pantul
  c.fillStyle = T.balok; c.fillRect(0, 0, W, TOP); c.fillStyle = T.balok2; c.fillRect(0, TOP - 9, W, 9); c.fillStyle = 'rgba(255,255,255,.10)'; for (let i = 0; i < 12; i++) { c.save(); c.translate(i * 36 + 18, 24); c.rotate(Math.PI / 4); for (const [a, d] of [[0, -8], [8, 0], [0, 8], [-8, 0]]) { c.beginPath(); c.ellipse(a, d, a ? 7 : 4, a ? 4 : 7, 0, 0, TAU); c.fill(); } c.restore(); }
  L(c, [0, TOP, W, TOP], 3.4, '#3a1d2b'); c.fillStyle = 'rgba(58,29,43,.14)'; c.fillRect(0, TOP + 2, W, 7);
}
export function gambarMeja(c, id, H) { // meja depan: dipisah karena menutupi pinggang Emak
  const T = TEMA[id], y = H - MEJA; K(c, -8, y - 4, W + 16, 26, 7, T.kayu, 3.4); c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(0, y, W, 5);
  // taplak kotak-kotak
  c.save(); c.beginPath(); c.moveTo(-6, y + 14); c.lineTo(W + 6, y + 14); c.lineTo(W + 6, H + 6); c.lineTo(-6, H + 6); c.closePath(); c.clip(); c.fillStyle = T.kainA; c.fillRect(0, y + 14, W, H); c.fillStyle = T.kainB; c.globalAlpha = 0.5; for (let x = 0; x < W; x += 40) c.fillRect(x, y + 14, 20, MEJA); for (let q = y + 14; q < H; q += 40) c.fillRect(0, q, W, 20); c.globalAlpha = 1; c.fillStyle = T.tepi; c.fillRect(0, y + 14, W, 7); for (let x = 0; x < W + 20; x += 20) { c.beginPath(); c.arc(x + 10, y + 21, 7, 0, Math.PI); c.fill(); } c.restore();
  L(c, [0, y + 14, W, y + 14], 3.2, '#3a1d2b');
}
