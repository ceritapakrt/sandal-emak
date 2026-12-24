import { main } from './bot.mjs'; import * as C from '../js/core.js';
const pilih = process.argv[4]; const N = +process.argv[2] || 12, H = +process.argv[3] || 711;
for (const [nm, a] of [['awam', 0], ['biasa', 0.5], ['jago', 0.9]].filter((q) => !pilih || q[0] === pilih)) for (let L = 1; L <= 5; L++) {
  let m = 0, t = 0, b = 0, h = 0, l = 0, k = 0, sk = 0, g = 0, mx = 0, rr = 0, rx = 0;
  for (let i = 1; i <= N; i++) { const { w, rata, ramai } = main(L, i * 31, a, H); const ok = w.fase === 'menang'; rr += rata; rx = Math.max(rx, ramai); m += ok; t += w.tg; if (ok) b += C.bintang(w); h += w.hapN; l += w.lemparN; k += C.sisaBarang(w); sk += w.skor; g += w.gel + 1; mx = Math.max(mx, w.beruntun); }
  console.log(nm.padEnd(7), 'L' + L, 'menang', Math.round(m / N * 100) + '%', 'detik', Math.round(t / N), 'bintang', m ? (b / m).toFixed(1) : '-', 'hap', Math.round(h / l * 100) + '%', 'lempar', Math.round(l / N), 'sisa', (k / N).toFixed(1), 'gel', (g / N).toFixed(1), 'skor', Math.round(sk / N), 'maks', mx, 'hidup', (rr / N).toFixed(1), rx);
}
