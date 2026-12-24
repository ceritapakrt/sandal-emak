// Lukisan beranda: Emak siap menimpuk, kecoa kocar-kacir, Pak RT menonton
import { W } from './data.js';
import * as A from './art.js';
import { gambarMeja } from './latar.js';
const TAU = Math.PI * 2;
export function lukisBeranda(g, t) {
  const c = g.c, H = g.H, s = g.cv.width / W, kaki = H - 262; c.setTransform(s, 0, 0, s, 0, 0);
  const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#ff5a8a'); gr.addColorStop(0.5, '#ff9a4d'); gr.addColorStop(1, '#ffd65c'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
  c.save(); c.translate(200, kaki - 110); c.rotate(t * 0.05); c.fillStyle = 'rgba(255,255,255,.15)'; for (let i = 0; i < 14; i++) { c.rotate(TAU / 14); c.beginPath(); c.moveTo(0, 0); c.lineTo(-52, -720); c.lineTo(52, -720); c.fill(); } c.restore();
  c.fillStyle = 'rgba(255,246,210,.5)'; c.beginPath(); c.arc(200, kaki - 100, 142 + Math.sin(t * 2) * 3, 0, TAU); c.fill();
  // kecoa kabur melingkar, sandal mengejar
  const cy = kaki - 104, sudut = t * 0.55; for (let i = 0; i < 5; i++) { const a = sudut + i * TAU / 5, x = 200 + Math.cos(a) * 158, y = cy + Math.sin(a) * 108 + Math.sin(t * 3 + i) * 6; if (i === 0) { for (let k = 5; k > 0; k--) { const b = a - k * 0.075; c.globalAlpha = 0.1 * (6 - k); A.bulat(c, 200 + Math.cos(b) * 158, cy + Math.sin(b) * 108, 15, 15, '#fff', 0); } c.globalAlpha = 1; A.sandal(c, x, y, t * 14, 1.25); } else if (i % 2) A.terbang(c, x, y, { arah: a + 1.6 }, t + i, { S: 1.08 }); else A.kecoa(c, x, y, { arah: a + Math.PI / 2, lari: true }, t + i, { S: 1.12 }); }
  const fase = t % 5; A.emak(c, 200, kaki + 34, 1.42, { t, pose: fase < 3.3 ? 'tarik' : fase < 3.6 ? 'lempar' : 'menang', k: (fase - 3.3) / 0.3, bidik: 1.9 + Math.sin(t * 0.9) * 0.5, tarik: 0.8, tangan2: 2 });
  c.save(); c.translate(0, kaki + 28 - (H - 104)); gambarMejaPanjang(c, H, g); c.restore();
  ['ayam', 'tempe', 'sayur'].forEach((b, i) => A.barang(c, b, [48, 112, 292][i], kaki + 44, 1.1)); A.pakrt(c, 350, kaki + 46, 0.86, { t, lx: -0.7, ly: -0.6 });
  judul(c, H, t);
}
let sim = null;
function gambarMejaPanjang(c, H, g) { const s = g.cv.width / W, k = 'b' + H + s; if (!sim || sim.k !== k) { const q = document.createElement('canvas'); q.width = g.cv.width; q.height = Math.ceil(300 * s); const d = q.getContext('2d'); d.scale(s, s); d.translate(0, -(H - 112)); gambarMeja(d, 'dapur', H); d.fillStyle = '#fff'; const T = H - 90 + 7; for (let y = H; y < H + 200; y += 0) break; sim = { k, q }; } c.drawImage(sim.q, 0, H - 112, W, 300); c.save(); c.beginPath(); c.rect(0, H - 2, W, 220); c.clip(); c.fillStyle = '#fff'; c.fillRect(0, H - 2, W, 220); c.fillStyle = '#ff6b6b'; c.globalAlpha = 0.5; for (let x = 0; x < W; x += 40) c.fillRect(x, H - 2, 20, 220); for (let y = H - 90 + 80; y < H + 220; y += 40) c.fillRect(0, y, W, 20); c.restore(); }
function judul(c, H, t) {
  const kecil = H < 690, y1 = kecil ? 62 : 76 + Math.min(30, (H - 690) * 0.2), g = '"Lilita One","Baloo 2",sans-serif'; c.textAlign = 'center'; c.lineJoin = 'round';
  const kata = (s, u, x, y, r, isi, k) => { c.save(); c.translate(x, y); c.rotate(r + Math.sin(t * 1.7 + k) * 0.008); c.font = `${u}px ${g}`; c.lineWidth = u * 0.30; c.strokeStyle = A.G; c.strokeText(s, 0, u * 0.09); c.strokeText(s, 0, 0); c.lineWidth = u * 0.13; c.strokeStyle = '#fff'; c.strokeText(s, 0, 0); c.fillStyle = isi; c.fillText(s, 0, 0); c.restore(); };
  kata('SANDAL', kecil ? 66 : 74, 196, y1, -0.05, '#ff3d81', 0); kata('EMAK', kecil ? 80 : 92, 204, y1 + (kecil ? 68 : 78), 0.035, '#7b4bd6', 2);
}
