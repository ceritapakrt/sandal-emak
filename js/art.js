// ============================================================
//  SANDAL EMAK — GAMBAR TOKOH & BENDA (semua digambar dengan kode)
//  Gaya: garis tebal cokelat tua, warna datar cerah, satu bayangan.
// ============================================================
export const G = '#3a1d2b';                    // warna garis
const TAU = Math.PI * 2;
export const jep = (v, a, b) => v < a ? a : v > b ? b : v;
export const halus = (k) => k * k * (3 - 2 * k);

// ---- alat bantu ----
export function isi(c, f, lw = 3, s = G) { if (f) { c.fillStyle = f; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = s; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); } }
export function bulat(c, x, y, rx, ry, f, lw = 3, rot = 0) { c.beginPath(); c.ellipse(x, y, rx, ry === undefined ? rx : ry, rot, 0, TAU); isi(c, f, lw); }
export function kotak(c, x, y, w, h, r, f, lw = 3) { c.beginPath(); c.roundRect(x, y, w, h, r); isi(c, f, lw); }
export function garis(c, pts, w, s, tutup) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); if (tutup) c.closePath(); c.lineWidth = w; c.strokeStyle = s; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); }
export function poli(c, pts, f, lw = 3) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); isi(c, f, lw); }
export function lengkung(c, d, f, lw = 3) { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (lw) { c.lineWidth = lw; c.strokeStyle = G; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(p); } }
// lengan atau ekor: satu garis tebal dengan tepi
function anggota(c, pts, w, warna, lw = 3) {
  const g = () => { c.beginPath(); c.moveTo(pts[0], pts[1]); if (pts.length === 6) c.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]); else for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); };
  c.lineCap = 'round'; c.lineJoin = 'round'; g(); c.lineWidth = w + lw * 2; c.strokeStyle = G; c.stroke(); g(); c.lineWidth = w; c.strokeStyle = warna; c.stroke();
}
export function bintangP(c, x, y, r, r2, n, rot = 0) { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n, q = i % 2 ? r2 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); }

// ---- sandal ----
export function sandal(c, x, y, rot, S = 1, o = {}) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(S, S);
  const sol = o.api ? '#ffb703' : o.bapak ? '#8d6e53' : '#7b3ff2', atas = o.api ? '#ffe08a' : o.bapak ? '#d9b88f' : '#fff3d6', tali = o.api ? '#e5383b' : o.bapak ? '#3b2a20' : '#ff3d81';
  const tapak = (dx, dy) => { c.beginPath(); c.moveTo(-6 + dx, -20 + dy); c.bezierCurveTo(4 + dx, -25 + dy, 13 + dx, -17 + dy, 11 + dx, -6 + dy); c.bezierCurveTo(9.5 + dx, 2 + dy, 9 + dx, 8 + dy, 9 + dx, 14 + dy); c.bezierCurveTo(9 + dx, 23 + dy, -8 + dx, 23 + dy, -8.5 + dx, 14 + dy); c.bezierCurveTo(-9 + dx, 5 + dy, -11 + dx, 1 + dy, -12 + dx, -7 + dy); c.bezierCurveTo(-13 + dx, -14 + dy, -11 + dx, -18 + dy, -6 + dx, -20 + dy); c.closePath(); };
  tapak(1.5, 2.5); isi(c, sol, 3); tapak(0, 0); isi(c, atas, 2.6);
  c.fillStyle = o.api ? '#ffca5a' : o.bapak ? '#c9a478' : '#ffe2b0'; c.beginPath(); c.ellipse(0, 13, 5, 6, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(-1, -10, 7, 5.5, -0.3, 0, TAU); c.fill();
  const jep2 = () => { c.beginPath(); c.moveTo(-1, -13); c.quadraticCurveTo(-9, -6, -9, 3); c.moveTo(-1, -13); c.quadraticCurveTo(8, -6, 8.5, 2); };
  c.lineCap = 'round'; jep2(); c.lineWidth = 7.4; c.strokeStyle = G; c.stroke(); jep2(); c.lineWidth = 3.8; c.strokeStyle = tali; c.stroke();
  bulat(c, -1, -13.5, 2.6, 2.6, tali, 1.8);
  if (o.wajah) { c.fillStyle = G; c.beginPath(); c.arc(-4, 10, 1.6, 0, TAU); c.arc(4, 10, 1.6, 0, TAU); c.fill(); }
  c.restore();
}

// ---- mata kartun ----
function mata(c, x, y, rx, ry, lx, ly, o = {}) {
  if (o.pejam) { c.beginPath(); c.arc(x, y + (o.senang ? 2 : -2), rx * 0.8, o.senang ? Math.PI * 1.1 : 0.1 * Math.PI, o.senang ? Math.PI * 1.9 : 0.9 * Math.PI); isi(c, null, 2.8); return; }
  if (o.x) { garis(c, [x - rx * 0.6, y - ry * 0.6, x + rx * 0.6, y + ry * 0.6], 3, G); garis(c, [x + rx * 0.6, y - ry * 0.6, x - rx * 0.6, y + ry * 0.6], 3, G); return; }
  bulat(c, x, y, rx, ry, '#fff', o.lw || 2.4);
  c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.clip();
  const pr = (o.pr || 0.52) * Math.min(rx, ry); c.fillStyle = o.iris || G; c.beginPath(); c.arc(x + lx * (rx - pr) * 0.85, y + ly * (ry - pr) * 0.85, pr, 0, TAU); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(x + lx * (rx - pr) * 0.85 - pr * 0.3, y + ly * (ry - pr) * 0.85 - pr * 0.35, pr * 0.34, 0, TAU); c.fill();
  if (o.kelopak) { c.fillStyle = o.kulit || '#8a4a22'; c.beginPath(); c.rect(x - rx - 1, y - ry - 1, rx * 2 + 2, ry * 2 * o.kelopak + 1); c.fill(); garis(c, [x - rx, y - ry + ry * 2 * o.kelopak, x + rx, y - ry + ry * 2 * o.kelopak], 2.2, G); }
  c.restore();
}

// ============================================================
//  EMAK. Titik (0,0) = pinggang, tepat di tepi meja. Tinggi sekitar 135.
//  o: { pose, t, bidik (sudut), tarik 0..1, tangan2 (jumlah sandal siap), api }
// ============================================================
const KULIT = '#dd9a6b', KULIT2 = '#c67f52', RAMBUT = '#2f1a26', DASTER = '#12a594', DASTER2 = '#0c8577';
export function emak(c, x, y, S, o = {}) {
  const t = o.t || 0, pose = o.pose || 'siap', bidik = o.bidik === undefined ? Math.PI / 2 : o.bidik, tarik = o.tarik || 0;
  const cs = Math.cos(bidik), lempar = pose === 'lempar' ? o.k || 0 : 0, hap = pose === 'hap' ? 1 - (o.k || 0) : 0, kaget = pose === 'kaget', gatal = pose === 'gatal', menang = pose === 'menang', sedih = pose === 'sedih';
  const napas = Math.sin(t * 2.6) * 1.3, getar = kaget ? Math.sin(t * 50) * 1.6 : gatal ? Math.sin(t * 34) * 1.6 : 0, loncat = menang ? Math.abs(Math.sin(t * 6)) * 9 : hap * 5;
  c.save(); c.translate(x + getar, y - loncat); c.scale(S, S);
  const miring = -cs * 0.05 * (0.4 + tarik) - (pose === 'tarik' ? cs * 0.07 * tarik : 0) + lempar * cs * 0.12; c.rotate(miring);
  const sq = 1 + tarik * 0.03 - hap * 0.05; c.scale(1 / sq, sq);
  const sandalTangan = (X, Y, r) => sandal(c, X, Y, r, 0.95, { api: o.api });
  // sudut tangan pelempar: tarik ke belakang, lalu ayun ke arah bidikan
  const bx = -Math.cos(bidik), by = Math.sin(bidik), tgn = { x: 36, y: -58 };
  let hx, hy;
  if (pose === 'tarik') { hx = 55 + bx * 9 * tarik + Math.sin(t * 38) * tarik * 0.8; hy = -112 - 16 * tarik; }
  else if (pose === 'lempar') { const k = halus(jep(lempar * 1.4, 0, 1)); hx = 22 + cs * 30 * (1 - k) + 26 * k; hy = -164 + k * 84; }
  else if (pose === 'hap') { hx = 22 + 26 * (1 - hap); hy = -156 + 66 * (1 - hap); }
  else if (menang) { hx = 48; hy = -140 + Math.sin(t * 12) * 5; }
  else if (kaget) { hx = 30; hy = -92; }
  else if (gatal) { hx = 26 + Math.sin(t * 30) * 5; hy = -44; }
  else if (sedih) { hx = 24; hy = -66; }
  else { hx = 52; hy = -74 + napas; }
  // sanggul di belakang kepala
  bulat(c, 4 - cs * 2, -139, 18, 16, RAMBUT, 3); c.strokeStyle = '#5b3a4c'; c.lineWidth = 2; c.beginPath(); c.arc(4, -139, 10, 3.6, 5.6); c.stroke();
  poli(c, [18, -150, 34, -160, 36, -156, 21, -145], '#ffd23f', 2.4); bulat(c, 35, -159, 4, 4, '#ff3d81', 2.2);
  // lengan kiri (gambar): bertolak pinggang, atau ikut pose
  const kiri = (sx, sy) => {
    if (menang) { anggota(c, [-34, -56, -56, -84, -48, -132 + Math.sin(t * 12 + 1) * 5], 13, KULIT); return; }
    if (kaget) { anggota(c, [-34, -56, -52, -66, -30, -92], 13, KULIT); return; }
    if (sedih) { anggota(c, [-34, -54, -50, -40, -24, -66], 13, KULIT); return; }
    if (gatal) { anggota(c, [-34, -54, -46, -30, -20, -34], 13, KULIT); return; }
    anggota(c, [-35, -54, -64, -34, -38, -14], 13, KULIT);
    if (o.tangan2 > 1) sandal(c, -50, -10, 0.5 + napas * 0.03, 0.9, { bapak: false });
    bulat(c, -40, -13, 8.5, 7.5, KULIT, 2.8);
  };
  if (!kaget && !sedih && !gatal) kiri();
  // badan daster
  c.beginPath(); c.moveTo(-26, -70); c.bezierCurveTo(-46, -66, -50, -40, -50, 4); c.lineTo(50, 4); c.bezierCurveTo(50, -40, 46, -66, 26, -70); c.quadraticCurveTo(0, -60, -26, -70); c.closePath();
  isi(c, DASTER, 3.4); c.save(); c.clip();
  c.fillStyle = DASTER2; c.beginPath(); c.moveTo(50, 6); c.lineTo(50, -70); c.lineTo(30, -70); c.quadraticCurveTo(42, -30, 26, 6); c.fill();
  const bunga = (X, Y, r, a) => { c.fillStyle = a; for (let i = 0; i < 5; i++) { const q = i * TAU / 5 + X; c.beginPath(); c.arc(X + Math.cos(q) * r, Y + Math.sin(q) * r, r * 0.72, 0, TAU); c.fill(); } c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(X, Y, r * 0.55, 0, TAU); c.fill(); };
  bunga(-32, -38, 4.6, '#ffd23f'); bunga(-12, -20, 4.6, '#ff7aa8'); bunga(14, -36, 4.6, '#ffd23f'); bunga(34, -16, 4.6, '#ff7aa8'); bunga(-34, -6, 4.6, '#ff7aa8'); bunga(8, 0, 4.6, '#ffd23f'); bunga(33, -52, 4, '#ffd23f');
  c.restore();
  // leher dan kerah
  c.beginPath(); c.moveTo(-15, -76); c.lineTo(15, -76); c.quadraticCurveTo(15, -56, 0, -52); c.quadraticCurveTo(-15, -56, -15, -76); isi(c, KULIT2, 0); garis(c, [-16, -68, -8, -57, 0, -53, 8, -57, 16, -68], 6.4, G); garis(c, [-16, -68, -8, -57, 0, -53, 8, -57, 16, -68], 2.6, '#ffd23f');
  // serbet di bahu
  c.save(); c.translate(-28, -66); c.rotate(-0.12); kotak(c, -9, -3, 18, 40, 4, '#fff', 2.8); c.save(); c.beginPath(); c.roundRect(-8, -2, 16, 38, 3); c.clip(); c.fillStyle = '#ff6b6b'; c.fillRect(-8, 6, 16, 4); c.fillRect(-8, 16, 16, 4); c.fillRect(-8, 26, 16, 4); c.fillStyle = 'rgba(255,107,107,.45)'; c.fillRect(-4, -2, 4, 40); c.fillRect(3, -2, 4, 40); c.restore(); c.restore();
  // ---- kepala ----
  const mir = (pose === 'tarik' ? -cs * 0.12 : 0) + (sedih ? 0.12 : 0) + (menang ? Math.sin(t * 6) * 0.06 : 0) + Math.sin(t * 1.3) * 0.012, ngX = cs * (pose === 'tarik' || pose === 'siap' ? 0.7 : 0.4);
  c.save(); c.translate(0, -76); c.rotate(mir); c.translate(0, -26 + napas * 0.5);
  bulat(c, -35, 3, 7, 8.5, KULIT, 3); bulat(c, 35, 3, 7, 8.5, KULIT2, 3); bulat(c, -37, 13, 3.4, 3.4, '#ffd23f', 2); bulat(c, 37, 13, 3.4, 3.4, '#ffd23f', 2);
  c.beginPath(); c.moveTo(-34, -6); c.bezierCurveTo(-37, 20, -24, 34, 0, 34); c.bezierCurveTo(24, 34, 37, 20, 34, -6); c.bezierCurveTo(33, -38, -33, -38, -34, -6); isi(c, KULIT, 3.4);
  c.save(); c.clip(); c.fillStyle = KULIT2; c.globalAlpha = 0.45; c.beginPath(); c.moveTo(38, -20); c.lineTo(38, 36); c.lineTo(-4, 36); c.quadraticCurveTo(26, 28, 27, -6); c.fill(); c.globalAlpha = 1; c.restore();
  // rambut depan, belah tengah, dengan rol
  c.beginPath(); c.moveTo(-37, 2); c.bezierCurveTo(-46, -46, 46, -46, 37, 2); c.bezierCurveTo(34, -14, 22, -20, 4, -23); c.bezierCurveTo(-14, -21, -32, -16, -37, 2); isi(c, RAMBUT, 3.2); c.strokeStyle = '#5b3a4c'; c.lineWidth = 2.2; c.beginPath(); c.arc(-6, -4, 27, 3.7, 4.4); c.stroke();
  c.save(); c.translate(-13, -31); c.rotate(-0.22); kotak(c, -12, -7, 24, 14, 6, '#ff86b3', 2.8); garis(c, [-5, -6, -5, 6], 2, '#c9427a'); garis(c, [1, -6, 1, 6], 2, '#c9427a'); garis(c, [7, -6, 7, 6], 2, '#c9427a'); c.restore();
  // pipi
  c.fillStyle = 'rgba(255,92,104,.38)'; c.beginPath(); c.ellipse(-23 + ngX * 2, 14, 7, 5, 0, 0, TAU); c.ellipse(23 + ngX * 2, 14, 7, 5, 0, 0, TAU); c.fill();
  // mata dan alis
  const kedip = (t % 3.7) < 0.12, lx = ngX, ly = pose === 'siap' || pose === 'tarik' || pose === 'lempar' ? -0.75 : sedih ? 0.5 : -0.1, ex = 13.5, ox = ngX * 4;
  const besar = kaget ? 1.22 : 1;
  if (menang || hap > 0.05 || (kedip && !kaget)) { mata(c, -ex + ox, 1, 9, 10, 0, 0, { pejam: true, senang: menang || hap > 0.05 }); mata(c, ex + ox, 1, 9, 10, 0, 0, { pejam: true, senang: menang || hap > 0.05 }); }
  else { mata(c, -ex + ox, 0, 8.6 * besar, 10.4 * besar, lx, ly, { pr: kaget ? 0.3 : 0.55 }); mata(c, ex + ox, 0, 8.6 * besar, 10.4 * besar, lx, ly, { pr: kaget ? 0.3 : 0.55 }); garis(c, [-ex + ox - 9, -3, -ex + ox - 13, -6], 2.6, G); garis(c, [ex + ox + 9, -3, ex + ox + 13, -6], 2.6, G); }
  const al = pose === 'tarik' || pose === 'lempar' ? 5 : sedih ? -5 : kaget ? -3 : gatal ? 4 : menang || hap ? -2 : 2, ay = kaget ? -19 : -14.5;
  garis(c, [-ex + ox - 9, ay - al * 0.7, -ex + ox + 7, ay + al * 0.8], 4.2, RAMBUT); garis(c, [ex + ox + 9, ay - al * 0.7, ex + ox - 7, ay + al * 0.8], 4.2, RAMBUT);
  // hidung
  c.beginPath(); c.arc(ox * 1.3, 9, 4.6, 0.15 * Math.PI, 0.95 * Math.PI); isi(c, null, 2.6);
  // mulut
  const mx = ox * 1.1, my = 21;
  if (kaget) { bulat(c, mx, my + 1, 8, 9, '#7a1f33', 2.8); c.fillStyle = '#ff7a8a'; c.beginPath(); c.ellipse(mx, my + 6, 5, 3, 0, 0, TAU); c.fill(); }
  else if (pose === 'lempar' || pose === 'teriak' || menang) { c.beginPath(); c.moveTo(mx - 12, my - 4); c.quadraticCurveTo(mx, my - 7, mx + 12, my - 4); c.quadraticCurveTo(mx + 10, my + 11, mx, my + 11); c.quadraticCurveTo(mx - 10, my + 11, mx - 12, my - 4); isi(c, '#7a1f33', 2.8); c.save(); c.clip(); c.fillStyle = '#fff'; c.fillRect(mx - 12, my - 8, 24, 6); c.fillStyle = '#ff7a8a'; c.beginPath(); c.ellipse(mx, my + 10, 7, 5, 0, 0, TAU); c.fill(); c.restore(); c.beginPath(); c.moveTo(mx - 12, my - 4); c.quadraticCurveTo(mx, my - 7, mx + 12, my - 4); isi(c, null, 2.8); }
  else if (sedih || gatal) { c.beginPath(); c.moveTo(mx - 8, my + 3); c.quadraticCurveTo(mx - 3, my - 5, mx, my); c.quadraticCurveTo(mx + 4, my + 4, mx + 8, my - 1); isi(c, null, 3); }
  else if (pose === 'tarik') { c.beginPath(); c.moveTo(mx - 9, my + 1); c.quadraticCurveTo(mx + 1, my - 3, mx + 9, my - 2); isi(c, null, 3); c.beginPath(); c.arc(mx + 5, my + 2, 4, 0.2, 2.6); isi(c, '#ff7a8a', 2.2); }
  else { c.beginPath(); c.moveTo(mx - 9, my - 2); c.quadraticCurveTo(mx, my + 8, mx + 10, my - 3); isi(c, null, 3); }
  if (sedih) { c.fillStyle = '#6ed0ff'; const d = (t * 0.7) % 1; c.beginPath(); c.ellipse(-ex + ox - 3, 12 + d * 16, 3, 4.6, 0, 0, TAU); isi(c, '#8fdcff', 1.8); }
  if (kaget || pose === 'tarik' && tarik > 0.9) { c.save(); c.translate(34, -24); lengkung(c, 'M0 0C6 6 7 11 2 13C-4 13 -4 7 0 0Z', '#9fe2ff', 2); c.restore(); }
  c.restore();
  if (kaget || sedih || gatal) kiri();
  // lengan kanan pelempar
  const sik = { x: (tgn.x + hx) / 2 + (hy < -100 ? 20 : 14), y: (tgn.y + hy) / 2 + (hy < -100 ? 8 : 12) };
  if (kaget) { anggota(c, [34, -56, 52, -66, 30, -92], 13, KULIT); }
  else {
    if (o.tangan2 > 0 && (pose === 'siap' || pose === 'tarik' || pose === 'hap' || menang)) sandalTangan(hx + 2, hy - 14, pose === 'tarik' ? 0.5 + (Math.PI / 2 - bidik) * 0.5 : 0.35 + napas * 0.04);
    anggota(c, [tgn.x, tgn.y, sik.x, sik.y, hx, hy], 13, KULIT); bulat(c, hx, hy, 8.8, 8.4, KULIT, 2.8);
  }
  // lengan baju
  const lg = (sg) => { c.beginPath(); c.moveTo(sg * 22, -70); c.quadraticCurveTo(sg * 50, -72, sg * 50, -46); c.quadraticCurveTo(sg * 38, -40, sg * 28, -48); c.closePath(); isi(c, sg > 0 ? DASTER2 : DASTER, 3.2); };
  if (!menang && !kaget) { lg(-1); } lg(1);
  c.restore();
}

// ============================================================
//  SERANGGA. Kecoa dilihat dari atas, kepala menghadap +x (arah gerak).
// ============================================================
function kakiKecoa(c, t, lari, s) {
  c.lineCap = 'round';
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
    const a = lari ? Math.sin(t * 26 + i * 2.1 + (sd > 0 ? Math.PI : 0)) * 4.5 : 0, x = 7 - i * 8, q = [x, sd * 6, x + 2 - i * 2 + a * 0.4, sd * 15, x + 3 - i * 5 + a, sd * 21];
    garis(c, q, 5 * s, G); garis(c, q, 2 * s, '#8a4a22');
  }
}
export function kecoa(c, x, y, f, t, o = {}) {
  const S = o.S || 1; c.save(); c.translate(x, y); c.rotate(o.arah === undefined ? (f ? f.arah : Math.PI / 2) : o.arah); c.scale(S * (o.gx || 1), S * (o.gy || 1));
  const lari = o.lari === undefined ? (f ? f.lari : true) : o.lari, anak = o.anak;
  kakiKecoa(c, t, lari, 1);
  for (const sd of [-1, 1]) { const g = Math.sin(t * 7 + sd) * 4; c.beginPath(); c.moveTo(18, sd * 3); c.quadraticCurveTo(28, sd * 5 + g * 0.4, 34, sd * 13 + g); isi(c, null, 2.4); }
  // badan
  const w1 = anak ? '#d98a4a' : '#a4511f', w2 = anak ? '#c06f34' : '#7f3a15', w3 = anak ? '#f0ab6c' : '#c97435';
  bulat(c, -5, 0, 19, 12.5, w1, 3);
  c.save(); c.beginPath(); c.ellipse(-5, 0, 19, 12.5, 0, 0, TAU); c.clip(); c.fillStyle = w2; c.beginPath(); c.ellipse(-8, 9, 20, 8, 0, 0, TAU); c.fill(); c.fillStyle = w3; c.beginPath(); c.ellipse(-4, -6.5, 10, 2.6, -0.1, 0, TAU); c.fill(); c.restore();
  garis(c, [8, 0, -23, 0], 2.2, G); c.beginPath(); c.moveTo(8, 0); c.quadraticCurveTo(-2, -4, -20, -5); c.moveTo(8, 0); c.quadraticCurveTo(-2, 4, -20, 5); c.lineWidth = 1.4; c.strokeStyle = 'rgba(58,29,43,.55)'; c.stroke();
  bulat(c, 13, 0, 9.5, 10.5, w3, 3);
  // mata besar supaya raut wajahnya terbaca
  const pj = o.x; mata(c, 16, -6, 5.6, 5.6, 0.7, 0.1, { lw: 2, x: pj }); mata(c, 16, 6, 5.6, 5.6, 0.7, -0.1, { lw: 2, x: pj });
  if (o.helm) { c.save(); c.translate(8, 0); bulat(c, 0, 0, 13, 13.5, '#d7263d', 3); c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * TAU / 16; c.moveTo(Math.cos(a) * 9.5, Math.sin(a) * 9.8); c.lineTo(Math.cos(a) * 12.5, Math.sin(a) * 13); } c.lineWidth = 1.8; c.strokeStyle = G; c.stroke(); bulat(c, 0, 0, 7.6, 7.8, '#fff3d6', 1.8); c.fillStyle = '#d7263d'; bintangP(c, 0, 0, 5, 2.2, 5, -Math.PI / 2); c.fill(); c.restore(); }
  c.restore();
}
// kecoa terbang: menghadap pemain, sayap mengembang
export function terbang(c, x, y, f, t, o = {}) {
  const S = o.S || 1, k = Math.sin(t * 46), mir = f ? Math.cos(f.arah) * 0.3 : 0; c.save(); c.translate(x, y + Math.sin(t * 9) * 1.5); c.rotate(mir); c.scale(S * (o.gx || 1), S * (o.gy || 1));
  for (const sd of [-1, 1]) for (const q of [0, 1]) { c.save(); c.translate(sd * 6, -4); c.rotate(sd * (q ? 0.55 : -0.05) + sd * k * 0.34); c.beginPath(); c.ellipse(sd * 19, -5, 19, q ? 6.5 : 8, sd * -0.32, 0, TAU); c.globalAlpha = 0.86; isi(c, q ? '#ffd9a0' : '#ffe9c4', 2.2); c.globalAlpha = 1; c.restore(); }
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) { const p = [sd * 7, 6 + i * 6, sd * 15, 9 + i * 7 + k, sd * 13, 17 + i * 7]; garis(c, p, 5, G); garis(c, p, 2, '#8a4a22'); }
  bulat(c, 0, 10, 10, 15, '#a4511f', 3); c.save(); c.beginPath(); c.ellipse(0, 10, 10, 15, 0, 0, TAU); c.clip(); c.fillStyle = '#e8b07a'; c.beginPath(); c.ellipse(0, 12, 6, 13, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(58,29,43,.5)'; c.lineWidth = 1.6; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-8, 7 + i * 5); c.quadraticCurveTo(0, 10 + i * 5, 8, 7 + i * 5); c.stroke(); } c.restore();
  for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 5, -17); c.quadraticCurveTo(sd * 9, -30, sd * 19, -29 + k * 1.5); isi(c, null, 2.4); }
  bulat(c, 0, -8, 13.5, 12, '#c97435', 3);
  mata(c, -5.8, -10, 6.2, 7, 0, 0.6, { lw: 2, x: o.x, kelopak: o.x ? 0 : 0.28, kulit: '#a4511f' }); mata(c, 5.8, -10, 6.2, 7, 0, 0.6, { lw: 2, x: o.x, kelopak: o.x ? 0 : 0.28, kulit: '#a4511f' });
  c.beginPath(); c.moveTo(-5, -1); c.quadraticCurveTo(1, 3.5, 6, -2.5); isi(c, null, 2.2);
  c.restore();
}
export function nyamuk(c, x, y, f, t, o = {}) {
  const S = o.S || 1, k = Math.sin(t * 70), dir = f && f.x > 200 ? -1 : 1; c.save(); c.translate(x, y); c.scale(S * dir * (o.gx || 1), S * (o.gy || 1)); c.rotate(0.3);
  c.globalAlpha = 0.75; for (const a of [-0.95, -1.75]) { c.save(); c.translate(-2, -6); c.rotate(a + k * 0.22); bulat(c, 13, 0, 14, 5, '#e6f7ff', 2); c.restore(); } c.globalAlpha = 1;
  for (let i = 0; i < 3; i++) { const g = Math.sin(t * 9 + i) * 2, p = [-3 + i * 4, 3, -10 + i * 9, 10, -8 + i * 8 + g, 21]; garis(c, p, 3.6, G); }
  c.save(); c.translate(-12, 5); c.rotate(-0.5 + 0.9); c.beginPath(); c.ellipse(0, 0, 13, 6, 0, 0, TAU); isi(c, '#59617a', 2.6); c.save(); c.clip(); c.fillStyle = '#eef1fa'; c.fillRect(-7, -8, 3.4, 16); c.fillRect(0, -8, 3.4, 16); c.fillRect(7, -8, 3, 16); c.restore(); c.restore();
  bulat(c, 1, -1, 7.5, 7, '#6f7a96', 2.6); garis(c, [14, 2, 28, 11], 5, G); garis(c, [14, 2, 27, 10.3], 2, '#ff6b6b');
  bulat(c, 10, -4, 8, 7.6, '#6f7a96', 2.6); mata(c, 12, -6, 5.6, 6, 0.6, 0.3, { lw: 2, x: o.x, kelopak: o.x ? 0 : 0.4, kulit: '#59617a' });
  garis(c, [8, -11, 12, -19], 2.2, G); garis(c, [11, -11, 17, -18], 2.2, G);
  c.restore();
}
export function tikus(c, x, y, f, t, o = {}) {
  const S = o.S || 1, dir = f ? f.dir || 1 : 1, lari = f ? (f.st === 'tali' || f.st === 'meja' || f.st === 'kabur') && !(f.puyeng > 0) : true, a = lari ? Math.sin(t * 24) : 0; c.save(); c.translate(x, y); c.scale(S * dir * (o.gx || 1), S * (o.gy || 1)); c.translate(0, -Math.abs(a) * 2);
  anggota(c, [-20, 3, -34, 8 - a * 3, -40, -8 + a * 3], 3.2, '#ff9fb0', 2);
  for (const [px, s] of [[-13, 1], [8, -1]]) { garis(c, [px, 8, px + a * 6 * s, 15], 8, G); garis(c, [px, 8, px + a * 6 * s, 14.6], 3.4, '#ff9fb0'); }
  c.beginPath(); c.moveTo(-24, 6); c.bezierCurveTo(-26, -18, 0, -20, 14, -10); c.bezierCurveTo(24, -6, 32, 0, 32, 4); c.bezierCurveTo(28, 11, 14, 12, -10, 12); c.bezierCurveTo(-18, 12, -24, 12, -24, 6); isi(c, '#8d93a6', 3); c.save(); c.clip(); c.fillStyle = '#c4c8d6'; c.beginPath(); c.ellipse(0, 13, 26, 7, 0, 0, TAU); c.fill(); c.restore();
  bulat(c, 6, -14, 8, 8.6, '#8d93a6', 2.8); bulat(c, 6.5, -13.5, 4.6, 5, '#ff9fb0', 0); bulat(c, 32, 3, 3.6, 3.2, '#ff6b8a', 2.2);
  mata(c, 19, -3.5, 5, 5.6, 0.6, 0.1, { lw: 2, x: o.x }); garis(c, [14, -10, 22, -8.6], 2.6, G); garis(c, [24, 7, 27, 9], 2, G); poli(c, [25, 7.5, 29, 7, 27.5, 12], '#fff', 1.6);
  garis(c, [26, 3, 38, 0], 1.4, G); garis(c, [26, 5, 38, 7], 1.4, G);
  if (f && f.hp > 1 && !o.x) { c.save(); c.translate(-2, -15); c.rotate(-0.12); c.beginPath(); c.moveTo(-14, 3); c.quadraticCurveTo(-12, -11, 1, -11); c.quadraticCurveTo(13, -11, 14, 3); c.closePath(); /* kopiah serbet */ c.restore(); }
  c.restore();
}
export function ratu(c, x, y, f, t, o = {}) {
  const S = o.S || 1, marah = f && f.marah, pingsan = f && f.st === 'pingsan', ancang = f && f.st === 'ancang', k = Math.sin(t * (marah ? 44 : 34)); c.save(); c.translate(x + (ancang ? Math.sin(t * 60) * 2.5 : 0), y); c.rotate(pingsan ? Math.sin(t * 5) * 0.16 : f && f.st === 'terjang' ? 0 : Math.sin(t * 1.9) * 0.06); c.scale(S * (o.gx || 1), S * (o.gy || 1));
  // jubah
  lengkung(c, 'M-20 -6C-44 14 -46 40 -36 56C-28 50 -22 58 -14 54C-6 60 6 60 14 54C22 58 28 50 36 56C46 40 44 14 20 -6Z', '#8e1f5b', 3.2); c.fillStyle = '#6d1244'; c.beginPath(); c.moveTo(10, 2); c.lineTo(20, 52); c.lineTo(34, 52); c.quadraticCurveTo(40, 26, 20, -2); c.fill();
  for (const sd of [-1, 1]) for (const q of [0, 1]) { c.save(); c.translate(sd * 14, -6); c.rotate(sd * (q ? 0.55 : -0.12) + sd * k * (pingsan ? 0.05 : 0.26) + (pingsan ? sd * 0.7 : 0)); c.beginPath(); c.ellipse(sd * 34, -8, 34, q ? 11 : 15, sd * -0.35, 0, TAU); c.globalAlpha = 0.9; isi(c, q ? '#ffc2dd' : '#ffe0ee', 2.8); c.globalAlpha = 1; c.beginPath(); c.moveTo(sd * 6, -2); c.lineTo(sd * 54, -26); c.lineWidth = 1.6; c.strokeStyle = 'rgba(58,29,43,.4)'; c.stroke(); c.restore(); }
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const p = [sd * 14, 8 + i * 10, sd * 29, 10 + i * 12 + k, sd * 26, 24 + i * 12]; garis(c, p, 7.4, G); garis(c, p, 3.4, '#a4511f'); }
  bulat(c, 0, 20, 21, 30, '#8a3a14', 3.4); c.save(); c.beginPath(); c.ellipse(0, 20, 21, 30, 0, 0, TAU); c.clip(); c.fillStyle = '#f0b981'; c.beginPath(); c.ellipse(0, 25, 13, 27, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(58,29,43,.5)'; c.lineWidth = 2; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-15, 10 + i * 8); c.quadraticCurveTo(0, 15 + i * 8, 15, 10 + i * 8); c.stroke(); } c.restore();
  for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 10, -34); c.quadraticCurveTo(sd * 20, -58, sd * 40, -56 + k * 2); isi(c, null, 3); }
  bulat(c, 0, -17, 27, 24, marah ? '#e0592f' : '#c97435', 3.4);
  c.fillStyle = 'rgba(255,70,110,.4)'; c.beginPath(); c.ellipse(-18, -8, 5.5, 4, 0, 0, TAU); c.ellipse(18, -8, 5.5, 4, 0, 0, TAU); c.fill();
  const kd = pingsan || o.x; mata(c, -10.5, -20, 10, 11.5, 0, 0.45, { x: kd, kelopak: kd ? 0 : marah ? 0.2 : 0.38, kulit: '#d6538d' }); mata(c, 10.5, -20, 10, 11.5, 0, 0.45, { x: kd, kelopak: kd ? 0 : marah ? 0.2 : 0.38, kulit: '#d6538d' });
  if (!kd) for (const sd of [-1, 1]) { garis(c, [sd * 19, -25, sd * 25, -30], 2.6, G); garis(c, [sd * 20, -21, sd * 27, -23], 2.6, G); }
  if (marah && !kd) { garis(c, [-20, -36, -4, -29], 4, G); garis(c, [20, -36, 4, -29], 4, G); }
  if (marah || ancang) { c.beginPath(); c.moveTo(-9, -5); c.quadraticCurveTo(0, -9, 9, -5); c.quadraticCurveTo(7, 5, 0, 5); c.quadraticCurveTo(-7, 5, -9, -5); isi(c, '#5a1020', 2.8); poli(c, [-6, -5.5, -2, -6.5, -4, -1], '#fff', 1.2); poli(c, [6, -5.5, 2, -6.5, 4, -1], '#fff', 1.2); }
  else { c.beginPath(); c.moveTo(-7, -4); c.quadraticCurveTo(-3, -7, 0, -5); c.quadraticCurveTo(3, -7, 7, -4); c.quadraticCurveTo(0, 3, -7, -4); isi(c, '#e0218a', 2.2); }
  if (!marah) mahkota(c, 0, -40, 1, -0.06); else { c.save(); c.translate(-8, -39); c.rotate(-0.5); c.fillStyle = '#ffd9a0'; kotak(c, -8, -4, 18, 8, 3, '#ffe6c0', 2.2); c.restore(); c.save(); c.translate(-6, -40); c.rotate(0.5); kotak(c, -8, -4, 18, 8, 3, '#ffe6c0', 2.2); c.restore(); }
  c.restore();
}
export function mahkota(c, x, y, S, rot) { c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(S, S); poli(c, [-17, 6, -20, -14, -9, -4, 0, -19, 9, -4, 20, -14, 17, 6], '#ffcf33', 3); c.fillStyle = '#f0a500'; c.fillRect(-15, 1, 30, 3.6); bulat(c, 0, -2, 3.6, 3.6, '#ff3d81', 1.8); bulat(c, -20, -15, 3, 3, '#7fe3ff', 1.8); bulat(c, 20, -15, 3, 3, '#7fe3ff', 1.8); bulat(c, 0, -20, 3.2, 3.2, '#ff3d81', 1.8); c.restore(); }

// ============================================================
//  PAK RT, kucing oranye. (0,0) = tengah bawah, tinggi sekitar 88.
// ============================================================
export function pakrt(c, x, y, S, o = {}) {
  const t = o.t || 0, rupa = o.rupa || 'sinis', OR = '#f79a3e', OR2 = '#d9722a', KR = '#ffe8cc', g = Math.sin(t * 1.8); c.save(); c.translate(x, y); c.scale(S * (o.balik ? -1 : 1), S);
  anggota(c, [26, -14, 52, -10 + g * 2, 46 + g * 4, -44], 13, OR); c.save(); for (let i = 0; i < 3; i++) { const k = 0.35 + i * 0.25, q = 1 - k, X = q * q * 26 + 2 * q * k * 52 + k * k * (46 + g * 4), Y = q * q * -14 + 2 * q * k * (-10 + g * 2) + k * k * -44; c.save(); c.translate(X, Y); c.rotate(-0.4 - k * 0.9); c.fillStyle = OR2; c.beginPath(); c.roundRect(-6.4, -2.4, 12.8, 4.8, 2); c.fill(); c.restore(); } c.restore();
  c.beginPath(); c.moveTo(-16, -48); c.bezierCurveTo(-34, -36, -38, -12, -32, -3); c.bezierCurveTo(-28, 2, 28, 2, 32, -3); c.bezierCurveTo(38, -12, 34, -36, 16, -48); c.closePath(); isi(c, OR, 3.2);
  c.save(); c.clip(); c.fillStyle = OR2; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(s * 38, -34 + i * 11); c.quadraticCurveTo(s * 26, -33 + i * 11, s * 21, -27 + i * 11); c.quadraticCurveTo(s * 30, -26 + i * 11, s * 38, -26 + i * 11); c.fill(); } c.fillStyle = KR; c.beginPath(); c.ellipse(0, -20, 15, 24, 0, 0, TAU); c.fill(); c.restore();
  for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * 13, -2, 9.5, 6.5, 0, 0, TAU); isi(c, KR, 2.8); garis(c, [s * 13 - 2.5, -1, s * 13 - 2.5, 3], 1.8, G); garis(c, [s * 13 + 2.5, -1, s * 13 + 2.5, 3], 1.8, G); }
  const kp = Math.sin(t * 0.9) * 0.03 + (rupa === 'geleng' ? Math.sin(t * 5) * 0.12 : 0); c.save(); c.translate(0, -52); c.rotate(kp);
  for (const s of [-1, 1]) { const tw = (t % 5) < 0.25 && s > 0 ? 0.15 : 0; c.save(); c.rotate(s * tw); poli(c, [s * 12, -22, s * 27, -36, s * 32, -8], OR, 3); poli(c, [s * 18, -21, s * 25.5, -29, s * 28, -14], '#ff9b96', 0); c.restore(); }
  c.beginPath(); c.ellipse(0, -5, 34, 26, 0, 0, TAU); isi(c, OR, 3.2); c.save(); c.clip(); c.fillStyle = KR; c.beginPath(); c.ellipse(0, 12, 21, 15, 0, 0, TAU); c.fill(); c.fillStyle = OR2; poli(c, [-13, -34, -8, -20, -4, -33], OR2, 0); poli(c, [-3, -34, 1, -17, 5, -34], OR2, 0); poli(c, [7, -33, 11, -20, 15, -32], OR2, 0); for (const s of [-1, 1]) { poli(c, [s * 38, -6, s * 23, -3, s * 38, 1], OR2, 0); poli(c, [s * 38, 5, s * 25, 6, s * 38, 11], OR2, 0); } c.restore();
  const kd = (t % 4.3) < 0.14;
  if (rupa === 'kaget') { mata(c, -14, -5, 9, 10, 0, 0, { pr: 0.35 }); mata(c, 14, -5, 9, 10, 0, 0, { pr: 0.35 }); }
  else if (rupa === 'senang' || kd) { mata(c, -14, -5, 9, 8, 0, 0, { pejam: true, senang: rupa === 'senang' }); mata(c, 14, -5, 9, 8, 0, 0, { pejam: true, senang: rupa === 'senang' }); }
  else { const lx = o.lx === undefined ? 0.3 : o.lx, ly = o.ly === undefined ? 0 : o.ly; mata(c, -14, -5, 9.5, 8.5, lx, ly, { kelopak: 0.42, kulit: '#e78634', pr: 0.62 }); mata(c, 14, -5, 9.5, 8.5, lx, ly, { kelopak: 0.42, kulit: '#e78634', pr: 0.62 }); garis(c, [-21, -18, -9, -16.5], 3.6, G); garis(c, [21, -20, 9, -17], 3.6, G); }
  poli(c, [-3.6, 2, 3.6, 2, 0, 6], G, 1.6);
  if (rupa === 'kaget') bulat(c, 0, 12, 4, 4.6, '#7a1f33', 2.4); else { c.beginPath(); c.moveTo(-8, 8); c.quadraticCurveTo(-5, 12.5, 0, 8); c.quadraticCurveTo(5, 12.5, 8, 8); isi(c, null, 2.6); }
  garis(c, [-27, 2, -40, -1], 1.8, G); garis(c, [-27, 7, -39, 9], 1.8, G); garis(c, [27, 2, 40, -1], 1.8, G); garis(c, [27, 7, 39, 9], 1.8, G);
  c.restore(); c.restore();
}
// peci kecil dan ID card tidak dipakai: Pak RT memang hanya kucing.

// ============================================================
//  BARANG DI MEJA (sekitar 46 x 40, alas di y = 0)
// ============================================================
const piringSaji = (c, w = 24) => { c.beginPath(); c.ellipse(0, -3, w, 7, 0, 0, TAU); isi(c, '#ffffff', 2.8); c.beginPath(); c.ellipse(0, -4.4, w - 6, 4, 0, 0, TAU); isi(c, '#dfe9f5', 0); };
const toples = (c, tutup) => { kotak(c, -18, -34, 36, 34, 8, 'rgba(226,246,255,.92)', 2.8); };
const tutupT = (c, w) => { kotak(c, -20, -42, 40, 11, 5, w, 2.8); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.roundRect(-13, -29, 5, 20, 2.5); c.fill(); };
export const BARANG = {
  ayam(c) { piringSaji(c); c.save(); c.translate(1, -15); c.rotate(-0.5); garis(c, [12, 0, 25, 0], 10, G); garis(c, [12, 0, 25, 0], 4.6, '#fff3dc'); bulat(c, 26, -3.4, 4, 3.6, '#fff3dc', 2.2); bulat(c, 26, 3.4, 4, 3.6, '#fff3dc', 2.2); garis(c, [14, 0, 24, 0], 4.6, '#fff3dc'); c.beginPath(); c.moveTo(16, -4); c.bezierCurveTo(8, -17, -16, -16, -18, 0); c.bezierCurveTo(-16, 15, 8, 13, 16, 4); c.closePath(); isi(c, '#e07a1f', 2.8); c.fillStyle = '#ffae4d'; c.beginPath(); c.ellipse(-5, -6, 8, 3.4, -0.2, 0, TAU); c.fill(); c.restore(); },
  tempe(c) { piringSaji(c); for (const [x, y, r] of [[-9, -9, -0.2], [9, -9, 0.15], [0, -18, -0.05]]) { c.save(); c.translate(x, y); c.rotate(r); kotak(c, -11, -6, 22, 11, 3, '#e9a63a', 2.5); c.fillStyle = '#fff0c4'; for (const q of [-6, 0, 6]) { c.beginPath(); c.ellipse(q, -1, 2.2, 1.6, 0, 0, TAU); c.fill(); } c.restore(); } },
  sayur(c) { c.beginPath(); c.moveTo(-24, -20); c.quadraticCurveTo(-22, 0, 0, 0); c.quadraticCurveTo(22, 0, 24, -20); c.closePath(); isi(c, '#ff5d73', 2.8); c.beginPath(); c.moveTo(-23, -14); c.quadraticCurveTo(0, -8, 23, -14); c.lineWidth = 3; c.strokeStyle = '#ffd9df'; c.stroke(); c.beginPath(); c.ellipse(0, -20, 24, 7.5, 0, 0, TAU); isi(c, '#f7c948', 2.8); bulat(c, -9, -22, 7, 5, '#5cb85c', 2.2); bulat(c, 6, -24, 8, 5.6, '#ffe066', 2.2); for (let i = 0; i < 3; i++) garis(c, [2 + i * 4, -26, 2 + i * 4, -22], 1.4, '#c98a00'); bulat(c, 15, -20, 4, 3.4, '#ff7b39', 2); },
  ikan(c) { piringSaji(c, 26); c.save(); c.translate(0, -13); poli(c, [14, 0, 27, -9, 24, 0, 27, 9], '#4d8fd1', 2.6); c.beginPath(); c.moveTo(-23, 1); c.quadraticCurveTo(-6, -16, 17, 0); c.quadraticCurveTo(-6, 14, -23, 1); isi(c, '#6fb3ec', 2.8); c.strokeStyle = '#2f6aa5'; c.lineWidth = 2; for (const q of [-3, 3, 9]) { c.beginPath(); c.arc(q - 5, 0, 6, -0.8, 0.8); c.stroke(); } garis(c, [-15, -5, -12, -2], 2, G); garis(c, [-12, -5, -15, -2], 2, G); c.restore(); },
  nastar(c) { toples(c); for (const [x, y] of [[-9, -6], [0, -6], [9, -6], [-5, -14], [5, -14], [0, -22]]) { bulat(c, x, y, 5.4, 5, '#ffc145', 1.8); c.fillStyle = '#7a3b12'; c.beginPath(); c.arc(x, y - 2, 1.4, 0, TAU); c.fill(); } tutupT(c, '#ff4d6d'); },
  kastengel(c) { toples(c); for (const [x, y, r] of [[-7, -6, 0.1], [7, -7, -0.1], [-5, -14, -0.15], [7, -15, 0.12], [0, -22, 0]]) { c.save(); c.translate(x, y); c.rotate(r); kotak(c, -7, -3.4, 14, 6.8, 2, '#f3b04a', 1.8); c.restore(); } tutupT(c, '#2ec4b6'); },
  kacang(c) { toples(c); for (let i = 0; i < 14; i++) { const x = -12 + (i % 5) * 6, y = -5 - Math.floor(i / 5) * 7; bulat(c, x, y, 3.8, 2.8, i % 3 ? '#d99a5b' : '#f0bd80', 1.6, i); } tutupT(c, '#8e5cf7'); },
  sirup(c) { kotak(c, -11, -34, 22, 34, 6, '#e01e5a', 2.8); kotak(c, -5, -47, 10, 14, 3, '#e01e5a', 2.6); kotak(c, -6.5, -51, 13, 7, 3, '#ffd23f', 2.4); kotak(c, -11, -25, 22, 14, 1, '#fff3d6', 2.2); bulat(c, 0, -18, 4.4, 4.4, '#ff7ba5', 1.8); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(-7.5, -32, 3.4, 5); },
  sabun(c) { kotak(c, -23, -8, 46, 9, 4.5, '#5ec8f2', 2.8); kotak(c, -17, -21, 34, 16, 7, '#ff9ecb', 2.8); c.fillStyle = '#ffd0e6'; c.beginPath(); c.roundRect(-12, -18, 18, 4, 2); c.fill(); bulat(c, 14, -25, 5, 5, 'rgba(255,255,255,.9)', 1.8); bulat(c, 4, -28, 3.4, 3.4, 'rgba(255,255,255,.9)', 1.6); },
  sikat(c) { c.save(); c.translate(3, -26); c.rotate(-0.28); kotak(c, -3, -22, 6, 36, 3, '#2ec4b6', 2.4); kotak(c, 2, -22, 7, 12, 1.5, '#fff', 2); c.restore(); c.save(); c.translate(-7, -24); c.rotate(0.24); kotak(c, -3, -18, 6, 32, 3, '#ff5d8f', 2.4); kotak(c, -9, -18, 7, 11, 1.5, '#fff', 2); c.restore(); c.beginPath(); c.moveTo(-15, -22); c.lineTo(15, -22); c.lineTo(12, 0); c.lineTo(-12, 0); c.closePath(); isi(c, '#ffd23f', 2.8); },
  sampo(c) { kotak(c, -13, -32, 26, 32, 7, '#7ac943', 2.8); kotak(c, -6, -43, 12, 12, 3, '#fff', 2.4); garis(c, [0, -43, 0, -47, -9, -47], 4.4, G); kotak(c, -13, -23, 26, 13, 1, '#f3ffe6', 2); bulat(c, 0, -16.5, 4, 3.4, '#7ac943', 1.6); },
  bebek(c) { c.beginPath(); c.moveTo(-22, -16); c.quadraticCurveTo(-24, 0, -4, 0); c.quadraticCurveTo(20, 1, 20, -14); c.quadraticCurveTo(6, -20, -6, -13); c.quadraticCurveTo(-16, -10, -22, -16); isi(c, '#ffd23f', 2.8); bulat(c, 9, -26, 12, 11.5, '#ffd23f', 2.8); poli(c, [18, -28, 30, -24, 18, -20], '#ff8c1a', 2.4); mata(c, 11, -28, 4.4, 5, 0.5, 0, { lw: 1.8 }); c.beginPath(); c.arc(-3, -9, 7, 0.3, 2.6); isi(c, '#f5b800', 2.2); },
  kolor(c) { c.beginPath(); c.moveTo(-23, -34); c.lineTo(23, -34); c.lineTo(26, -4); c.lineTo(5, -1); c.lineTo(0, -15); c.lineTo(-5, -1); c.lineTo(-26, -4); c.closePath(); isi(c, '#4d9de0', 2.8); c.save(); c.clip(); c.fillStyle = '#fff'; for (const [x, y] of [[-15, -22], [-3, -26], [11, -21], [-17, -10], [16, -9]]) { c.beginPath(); c.arc(x, y, 2.6, 0, TAU); c.fill(); } c.restore(); kotak(c, -24, -38, 48, 8, 3, '#ffd23f', 2.6); },
  kaoskaki(c) { for (const [x, w] of [[7, '#ffb3c8'], [-7, '#ff5d73']]) { c.save(); c.translate(x, 0); c.beginPath(); c.moveTo(-7, -38); c.lineTo(8, -38); c.lineTo(8, -14); c.quadraticCurveTo(8, 0, -6, 0); c.lineTo(-13, 0); c.quadraticCurveTo(-18, -10, -7, -13); c.closePath(); isi(c, w, 2.6); garis(c, [-6, -32, 7, -32], 3, '#fff'); garis(c, [-6, -25, 7, -25], 3, '#fff'); c.restore(); } },
  daster(c) { c.beginPath(); c.moveTo(-10, -44); c.quadraticCurveTo(0, -36, 10, -44); c.lineTo(21, -34); c.lineTo(14, -26); c.lineTo(22, 0); c.lineTo(-22, 0); c.lineTo(-14, -26); c.lineTo(-21, -34); c.closePath(); isi(c, '#ff8fab', 2.8); c.fillStyle = '#fff'; for (const [x, y] of [[-7, -24], [7, -21], [0, -12], [-12, -6], [12, -6]]) { c.beginPath(); c.arc(x, y, 2.6, 0, TAU); c.fill(); } },
  sarung(c) { kotak(c, -24, -28, 48, 28, 6, '#2a9d8f', 2.8); c.save(); c.beginPath(); c.roundRect(-23, -27, 46, 26, 5); c.clip(); c.fillStyle = '#e9c46a'; for (const x of [-14, 0, 14]) c.fillRect(x - 1.5, -28, 3, 28); c.fillRect(-24, -20, 48, 3); c.fillRect(-24, -9, 48, 3); c.fillStyle = 'rgba(38,70,83,.35)'; c.fillRect(-9, -28, 6, 28); c.fillRect(6, -28, 6, 28); c.restore(); garis(c, [-23, -14, 23, -14], 2.4, G); },
};
export function barang(c, j, x, y, S = 1, o = {}) { c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.scale(S * (o.gx || 1), S * (o.gy || 1)); BARANG[j](c); c.restore(); }

// ============================================================
//  BENDA DI LAPANGAN
// ============================================================
export function piring(c, x, y, S = 1) { c.save(); c.translate(x, y); c.scale(S, S); bulat(c, 0, 0, 21, 21, '#ffffff', 3); bulat(c, 0, 0, 16.5, 16.5, '#eaf4ff', 0); c.strokeStyle = '#3a86ff'; c.lineWidth = 2.4; c.beginPath(); c.arc(0, 0, 17, 0, TAU); c.stroke(); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; c.fillStyle = '#3a86ff'; c.beginPath(); c.arc(Math.cos(a) * 6.4, Math.sin(a) * 6.4, 3.4, 0, TAU); c.fill(); } c.fillStyle = '#ffb703'; c.beginPath(); c.arc(0, 0, 3.4, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(-9, -10, 5, 2.6, -0.8, 0, TAU); c.fill(); c.restore(); }
export function tv(c, x, y, q, t) {
  c.save(); c.translate(x, y); garis(c, [-10, -32, -24, -48], 3, G); garis(c, [6, -32, 18, -50], 3, G); bulat(c, -24, -48, 2.6, 2.6, '#ff5d73', 1.6); bulat(c, 18, -50, 2.6, 2.6, '#ff5d73', 1.6);
  kotak(c, -46, -32, 92, 64, 10, '#b5633a', 3.2); kotak(c, -39, -25, 62, 50, 8, q.rusak ? '#26202e' : '#ffd6e8', 2.8); c.save(); c.beginPath(); c.roundRect(-38, -24, 60, 48, 7); c.clip();
  if (q.rusak) { c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 26; i++) c.fillRect(-38 + (i * 37 + Math.floor(t * 20) * 13) % 60, -24 + (i * 23 + Math.floor(t * 20) * 7) % 48, 5, 2); }
  else { // sinetron
    const m = Math.sin(t * 3) > 0; c.fillStyle = '#ff9ec4'; c.fillRect(-38, 6, 60, 20); bulat(c, -18, 2, 10, 11, '#f0b384', 2); c.fillStyle = '#3a1d2b'; c.beginPath(); c.arc(-18, -3, 11, Math.PI, 0); c.fill(); bulat(c, 6, 3, 9.5, 10.5, '#d99a6b', 2); c.beginPath(); c.arc(6, -2, 10.4, Math.PI, 0); c.fillStyle = '#6b3a1e'; c.fill(); c.fillStyle = G; for (const q2 of [-21, -15, 3, 9]) { c.beginPath(); c.arc(q2, 2, 1.4, 0, TAU); c.fill(); } garis(c, m ? [-20, 8, -16, 8] : [-20, 8, -18, 10, -16, 8], 1.8, G); c.fillStyle = '#6ed0ff'; c.beginPath(); c.ellipse(-21, 6 + (t * 6 % 6), 1.4, 2.2, 0, 0, TAU); c.fill();
  } if (q.hp < 2 || q.rusak) { garis(c, [-20, -24, -10, -6, -22, 4, -8, 24], 2, '#fff'); garis(c, [-10, -6, 8, -10], 2, '#fff'); } c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.moveTo(-38, -24); c.lineTo(-20, -24); c.lineTo(-34, 6); c.lineTo(-38, 6); c.fill(); c.restore();
  bulat(c, 34, -14, 5.4, 5.4, '#ffe1b8', 2.4); bulat(c, 34, 2, 5.4, 5.4, '#ffe1b8', 2.4); garis(c, [30, 14, 38, 14], 2, G); garis(c, [30, 19, 38, 19], 2, G); c.restore();
}
export function bapak(c, x, y, q, t) { // tidur di sofa. (x,y) = tengah kotak 122 x 58
  const bangun = q.bangun > 0, n = Math.sin(t * 1.6) * 2; c.save(); c.translate(x, y);
  kotak(c, -70, -34, 140, 58, 14, '#5f6fd8', 3.2); kotak(c, -74, -12, 24, 44, 11, '#7384ea', 3.2); kotak(c, 50, -12, 24, 44, 11, '#7384ea', 3.2); kotak(c, -52, 8, 104, 22, 9, '#8494f5', 3.2);
  if (bangun) {
    kotak(c, -20, -12, 40, 32, 12, '#fff', 3); bulat(c, 0, -30, 20, 20, '#c98d5f', 3.2); mata(c, -7, -32, 6.4, 7.4, 0, 0, { pr: 0.32 }); mata(c, 7, -32, 6.4, 7.4, 0, 0, { pr: 0.32 }); bulat(c, 0, -20, 5, 5.5, '#7a1f33', 2.4); garis(c, [-10, -25, 10, -25], 5, G); c.fillStyle = '#4b4650'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * 17, -38, 5, 8, s * 0.3, 0, TAU); c.fill(); } garis(c, [-13, -44, -4, -42], 3.4, G); garis(c, [13, -44, 4, -42], 3.4, G);
  } else {
    // badan berbaring: singlet, sarung, perut naik turun
    c.beginPath(); c.moveTo(-24, 10); c.quadraticCurveTo(-18, -16 - n * 1.5, 10, -14 - n * 2); c.quadraticCurveTo(46, -10, 56, 2); c.lineTo(56, 12); c.closePath(); isi(c, '#ffffff', 3); c.beginPath(); c.moveTo(12, 11); c.lineTo(14, -14 - n * 1.6); c.quadraticCurveTo(44, -12, 60, 0); c.lineTo(60, 12); c.closePath(); isi(c, '#2f9e6e', 3); c.save(); c.clip(); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(24, -20, 5, 34); c.fillRect(40, -20, 5, 34); c.fillRect(0, -3, 70, 4); c.restore();
    bulat(c, -36, -6, 18, 16.5, '#c98d5f', 3.2); c.fillStyle = '#4b4650'; c.beginPath(); c.ellipse(-50, -8, 5, 9, 0.2, 0, TAU); c.fill(); mata(c, -40, -8, 5, 5, 0, 0, { pejam: true }); mata(c, -27, -8, 5, 5, 0, 0, { pejam: true }); garis(c, [-41, 1.5, -26, 1.5], 5, G); bulat(c, -33, 6, 3.4 + n * 0.5, 3 + n * 0.8, '#7a1f33', 2); anggota(c, [-20, 4, -4, 10, 6, 0 - n * 2], 8, '#c98d5f', 2.6);
  } c.restore();
}
export function cermin(c, x, y, q) { c.save(); c.translate(x, y); kotak(c, -31, -39, 62, 78, 26, '#ffd23f', 3.2); kotak(c, -25, -33, 50, 66, 21, '#c9f0ff', 2.6); c.save(); c.beginPath(); c.roundRect(-24, -32, 48, 64, 20); c.clip(); c.fillStyle = 'rgba(255,255,255,.65)'; c.beginPath(); c.moveTo(-24, 6); c.lineTo(6, -34); c.lineTo(16, -34); c.lineTo(-24, 20); c.fill(); c.beginPath(); c.moveTo(-14, 32); c.lineTo(24, -18); c.lineTo(24, -10); c.lineTo(-7, 32); c.fill(); c.restore(); if (q.hp < 2) { garis(c, [0, -32, 5, -10, -8, 2, 4, 14, -4, 32], 2.4, G); garis(c, [5, -10, 22, -16], 2.2, G); garis(c, [-8, 2, -23, 8], 2.2, G); garis(c, [4, 14, 20, 20], 2.2, G); } c.restore(); }
export function kain(c, x, y, q, t, angin = 0) {
  const g = Math.sin(t * 2 + q.ph) * 0.03 + angin * 0.0007 + (q.goy > 0 ? Math.sin(t * 40) * q.goy * 0.22 : 0), w = q.w / 2, h = q.h; c.save(); c.translate(x, y - h / 2); c.transform(1, 0, -g * 1.6, 1, 0, 0); const om = (k) => Math.sin(t * 3 + k) * 2.4;
  if (q.rupa === 'kaos') { c.beginPath(); c.moveTo(-12, 0); c.quadraticCurveTo(0, 9, 12, 0); c.lineTo(w + 4, 9); c.lineTo(w - 4, 22); c.lineTo(17, 18); c.lineTo(18, h + om(0)); c.lineTo(-18, h + om(1)); c.lineTo(-17, 18); c.lineTo(-w + 4, 22); c.lineTo(-w - 4, 9); c.closePath(); isi(c, '#ff6b6b', 3); c.fillStyle = '#fff'; c.font = '900 17px "Baloo 2",sans-serif'; c.textAlign = 'center'; c.fillText('KOS', 0, 34); }
  else {
    c.beginPath(); c.moveTo(-w, 0); c.lineTo(w, 0); c.lineTo(w, h + om(0)); c.quadraticCurveTo(w * 0.5, h + 6 + om(1), 0, h + om(2)); c.quadraticCurveTo(-w * 0.5, h - 5 + om(3), -w, h + om(4)); c.closePath(); const sr = q.rupa === 'sarung'; isi(c, sr ? '#7b4bd6' : '#fff6e0', 3); c.save(); c.clip();
    if (sr) { c.fillStyle = '#ffd23f'; for (let i = -2; i <= 2; i++) c.fillRect(i * 16 - 2, 0, 4, h + 8); c.fillRect(-w, 12, w * 2, 4); c.fillRect(-w, 34, w * 2, 4); c.fillStyle = 'rgba(40,10,80,.28)'; for (let i = -2; i <= 2; i++) c.fillRect(i * 16 + 5, 0, 5, h + 8); }
    else { c.fillStyle = '#ffb3c8'; for (let i = 0; i < 9; i++) { const X = -w + 14 + (i % 3) * 32, Y = 13 + Math.floor(i / 3) * 21; for (let j = 0; j < 5; j++) { const a = j * TAU / 5; c.beginPath(); c.arc(X + Math.cos(a) * 4, Y + Math.sin(a) * 4, 3, 0, TAU); c.fill(); } } c.fillStyle = '#7fd8be'; c.fillRect(-w, 0, w * 2, 5); }
    c.fillStyle = 'rgba(60,20,50,.10)'; c.fillRect(w * 0.35, 0, w, h + 9); c.restore();
  } for (const s of [-1, 1]) kotak(c, s * (w - 11) - 3, -8, 6, 15, 2, '#ffb703', 2); c.restore();
}

// ============================================================
//  IKON JURUS (kotak 64 x 64, pusat di 0,0)
// ============================================================
export function ikonJurus(c, id, t = 0) {
  const s = (x, y, r, S, o) => sandal(c, x, y, r, S, o);
  switch (id) {
    case 'beranak': s(-6, -4, -0.4, 1.0); s(15, 12, 0.5, 0.56); s(18, -12, 0.9, 0.5); s(-20, 18, -0.9, 0.5); break;
    case 'bumerang': c.beginPath(); c.arc(0, 2, 21, 0.4, 4.6); c.lineWidth = 9; c.strokeStyle = G; c.stroke(); c.lineWidth = 4; c.strokeStyle = '#ffb703'; c.stroke(); poli(c, [-10, -26, 8, -19, -7, -9], '#ffb703', 2.8); s(4, 2, 0.7, 0.85); break;
    case 'jumbo': s(0, 0, -0.25, 1.42); break;
    case 'karet': { c.beginPath(); c.moveTo(-26, 22); c.bezierCurveTo(-8, 26, -22, 0, -4, 2); c.bezierCurveTo(8, 4, 2, -8, 10, -10); c.lineWidth = 16; c.strokeStyle = G; c.lineCap = 'round'; c.stroke(); c.lineWidth = 10; c.strokeStyle = KULIT; c.stroke(); for (const a of [-1.9, -1.3, -0.7, -0.1]) { const p = [12, -12, 12 + Math.cos(a) * 15, -12 + Math.sin(a) * 15]; garis(c, p, 9, G); garis(c, p, 4.6, KULIT); } bulat(c, 12, -11, 8, 8, KULIT, 0); break; }
    case 'panas': lengkung(c, 'M0 -30C6 -18 22 -14 22 6C22 22 10 28 0 28C-12 28 -22 20 -22 6C-22 -4 -14 -8 -12 -18C-6 -14 -4 -20 0 -30Z', '#ff7a1a', 3); lengkung(c, 'M1 -10C5 -2 13 0 13 11C13 20 7 24 0 24C-8 24 -13 19 -13 11C-13 4 -4 0 1 -10Z', '#ffd23f', 0); s(0, 8, 0.3, 0.66, { api: true }); break;
    case 'setrum': c.save(); c.rotate(0.5); garis(c, [0, 14, 0, 30], 11, G); garis(c, [0, 14, 0, 30], 5.6, '#ffd23f'); bulat(c, 0, -7, 17, 21, '#e8f4ff', 3.2); c.save(); c.beginPath(); c.ellipse(0, -7, 16, 20, 0, 0, TAU); c.clip(); for (let i = -3; i <= 3; i++) { garis(c, [i * 6, -30, i * 6, 16], 1.5, '#8bb7e8'); garis(c, [-20, -7 + i * 6, 20, -7 + i * 6], 1.5, '#8bb7e8'); } c.restore(); c.restore(); poli(c, [6, -24, -7, -3, 1, -3, -5, 15, 12, -9, 3, -9], '#ffd23f', 2.6); break;
    case 'teriak': c.save(); c.translate(-8, 4); bulat(c, 0, 0, 17, 17, KULIT, 3); mata(c, -5, -5, 4, 4, 0, 0, { pejam: true }); mata(c, 8, -5, 4, 4, 0, 0, { pejam: true }); bulat(c, 3, 6, 7, 6, '#7a1f33', 2.6); c.beginPath(); c.arc(0, -2, 17.5, 3.3, 6.1); c.closePath(); isi(c, RAMBUT, 2.4); c.restore(); for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-4, 8, 20 + i * 8, -0.75, 0.35); c.lineWidth = 4.4; c.strokeStyle = ['#ff3d81', '#ff7ba5', '#ffb3cc'][i]; c.lineCap = 'round'; c.stroke(); } break;
    case 'mata': bulat(c, 0, 0, 27, 18, '#fff', 3.2); bulat(c, 0, 0, 13, 13, '#06a77d', 3); bulat(c, 0, 0, 6, 6, G, 0); c.fillStyle = '#fff'; c.beginPath(); c.arc(-4, -5, 3.6, 0, TAU); c.fill(); for (const x of [-18, 0, 18]) garis(c, [x, -20 + Math.abs(x) * 0.3, x * 1.2, -28 + Math.abs(x) * 0.3], 3, G); break;
    case 'kapur': garis(c, [-26, 20, -10, 17, 6, 21, 26, 18], 9, '#fff'); garis(c, [-26, 20, -10, 17, 6, 21, 26, 18], 3, '#dbe6ff'); c.save(); c.translate(6, -4); c.rotate(-0.7); kotak(c, -22, -7, 42, 14, 4, '#f5f8ff', 3); kotak(c, -8, -8, 28, 16, 3, '#5b7fff', 3); c.fillStyle = '#fff'; c.fillRect(-2, -2, 16, 4); c.restore(); break;
    case 'bapak': s(-10, 2, -0.25, 1.02); s(12, -2, 0.2, 1.12, { bapak: true }); break;
    case 'jinjit': garis(c, [-6, 12, -10, 24, -16, 25], 5, G); garis(c, [7, 12, 12, 21, 19, 21], 5, G); s(0, -5, 0.15, 1.08, { wajah: true }); for (const y of [-12, -2, 8]) garis(c, [-29, y, -20, y], 3.4, '#f2b705'); break;
    case 'pantul': garis(c, [-26, -24, -4, 18, 14, -10], 4, '#ffd23f'); garis(c, [-28, 24, 28, 24], 6, G); bintangP(c, -4, 18, 14, 6, 8); isi(c, '#ff5d5d', 2.4); s(16, -13, 0.7, 0.82); break;
  }
}
