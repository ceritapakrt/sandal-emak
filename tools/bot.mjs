// Bot penguji keseimbangan. ahli: 0 (asal lempar) sampai 1 (jago)
import * as C from '../js/core.js';
import * as D from '../js/data.js';
export function putuskan(w, ahli, rnd) {
  if (!C.bisaLempar(w) || !w.foes.length) return null;
  const T = C.tangan(w); let best = null, bs = -1e9; const kabur = Math.pow(1 - ahli, 1.5) * 16;
  const N = 46;
  for (let i = 0; i <= N; i++) {
    const a = D.SUDUT_MIN + (Math.PI - 2 * D.SUDUT_MIN) * i / N; const simW = { ...w, jurus: { ...w.jurus, mata: 1 } }; const R = C.ramal(simW, a);
    let sk = 0, len = 0; const kena = new Set();
    for (let j = 1; j < R.pts.length; j++) {
      len += Math.hypot(R.pts[j][0] - R.pts[j - 1][0], R.pts[j][1] - R.pts[j - 1][1]); const t = len / D.V_SANDAL; if (len > 480 + 700 * ahli * ahli) break;
      for (const f of w.foes) { if (kena.has(f.id) || f.y < D.TOP - 10) continue; const v = f.st === 'ambil' || f.puyeng > 0 ? 0 : f.st === 'kabur' ? -Math.max(50, f.v) : f.v; const fx = f.x + (f.st === 'kabur' ? 0 : Math.cos(f.arah) * v * t * ahli), fy = f.y + (f.st === 'kabur' ? v : Math.sin(f.arah) * v) * t * ahli; if (Math.hypot(R.pts[j][0] - fx, R.pts[j][1] - fy) < C.jariSandal(w) + f.r * 0.8) { kena.add(f.id); sk += 10 + Math.max(0, f.y - 200) * 0.03 + (f.bawa >= 0 ? 10 : 0); } }
      if (R.pts[j][2]) for (const q of w.rint) if (q.hp > 0 && q.hp < 9 && Math.abs(R.pts[j][0] - q.x) < q.w / 2 + 24 && Math.abs(R.pts[j][1] - q.y) < q.h / 2 + 24) sk -= 14 * ahli;
    }
    if (R.hap) sk += 5 * ahli; sk += (rnd() - 0.5) * kabur; if (!kena.size) sk -= 20; if (sk > bs) { bs = sk; best = a; }
  }
  if (bs < -5) return null;
  const g = Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.283 * rnd()); return best + g * (0.20 * (1 - ahli) + 0.025);
}
// pemain awam: membidik langsung ke serangga yang paling dekat meja, tanpa menghitung pantulan
export function awam(w, rnd) {
  if (!C.bisaLempar(w)) return null; const T = C.tangan(w), q = w.foes.filter((f) => f.y > D.TOP + 4 && f.y < T.y - 14); if (!q.length) return null;
  q.sort((a, b) => (b.y + (b.bawa >= 0 ? 60 : 0)) - (a.y + (a.bawa >= 0 ? 60 : 0))); const f = q[rnd() < 0.7 ? 0 : Math.floor(rnd() * q.length)];
  const d = Math.hypot(f.x - T.x, f.y - T.y) / D.V_SANDAL, v = f.st === 'kabur' ? 0 : f.v * 0.5, a = Math.atan2(T.y - (f.y + v * d), f.x - T.x); const g = Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.283 * rnd()); return a + g * 0.075;
}
export function main(level, seed, ahli, H = 711, maks = 600) {
  let z = seed * 7919 + 13; const rnd = () => (z = (z * 16807) % 2147483647) / 2147483647;
  const w = C.buatDunia({ level, seed, H }); let jeda = 0.8, ra = 0, rn = 0, rm = 0; const dt = 1 / 120, cat = {};
  while (w.t < maks) {
    if (w.fase === 'pilih') C.pilihJurus(w, w.tawar[Math.floor(rnd() * w.tawar.length)]);
    if (w.fase === 'menang' || w.fase === 'kalah') break;
    jeda -= dt; if (jeda <= 0 && w.fase === 'main') { const a = ahli === 0 ? awam(w, rnd) : putuskan(w, ahli, rnd); if (a !== null) { C.lempar(w, a); jeda = ahli === 0 ? 0.95 + rnd() * 0.75 : 0.55 + 1.0 * (1 - ahli) + rnd() * 0.4; } else jeda = 0.15; }
    C.langkah(w, dt); if (w.fase === 'main') { rn++; ra += w.foes.length; rm = Math.max(rm, w.foes.length); } for (const e of w.ev) cat[e.e] = (cat[e.e] || 0) + 1; w.ev.length = 0;
  }
  return { w, cat, rata: ra / rn, ramai: rm };
}
