// ============================================================
//  SANDAL EMAK — SUARA
//  Semua bunyi sudah jadi dalam berkas (dibuat tools/buat_suara.py), jadi tidak ada
//  suara yang dirakit saat bermain. Bunyi bersamaan dibatasi supaya tidak pecah.
// ============================================================
import { PETA } from './suara-peta.js';
const MAKS = 12;
export class Suara {
  constructor() { this.ctx = null; this.vol = { musik: 0.6, efek: 0.9 }; this.akhir = {}; this.aktif = 0; this.musikBuf = {}; this.ulang = {}; this.siap = false; this.geser = 0; }
  // dipanggil dari sentuhan pertama (aturan peramban HP)
  mulai() {
    if (this.ctx) { this.lanjut(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { this.ctx = new AC({ latencyHint: 'interactive' }); } catch (e) { try { this.ctx = new AC(); } catch (e2) { return; } }
    const c = this.ctx; this.master = c.createGain(); this.master.gain.value = 0.8;
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -8; lim.knee.value = 6; lim.ratio.value = 14; lim.attack.value = 0.002; lim.release.value = 0.14;
    this.master.connect(lim); lim.connect(c.destination);
    this.gEfek = c.createGain(); this.gEfek.connect(this.master); this.gMusik = c.createGain(); this.gMusik.connect(this.master); this.duck = c.createGain(); this.duck.connect(this.gMusik);
    this.terapkan(); this.lanjut(); this.muat();
  }
  async ambil(u) { const r = await fetch(u); if (!r.ok) throw new Error(u); const a = await r.arrayBuffer(); return new Promise((ok, no) => { const p = this.ctx.decodeAudioData(a, ok, no); if (p && p.then) p.then(ok, no); }); }
  async muat() {
    if (this.memuat) return; this.memuat = true;
    try {
      const b = await this.ambil('audio/efek.mp3'), d = b.getChannelData(0), sr = b.sampleRate; let i = 0; const n = Math.floor(sr * 0.24); while (i < n && Math.abs(d[i]) < 0.25) i++;
      this.geser = i < n ? i / sr - 0.1 : 0; this.efekBuf = b; this.siap = true;   // nada penanda ada di 0,1 detik
    } catch (e) { this.memuat = false; }
    if (this.mauMusik) this.musik(this.mauMusik);
  }
  terapkan() { if (!this.ctx) return; const t = this.ctx.currentTime; this.gEfek.gain.setTargetAtTime(this.vol.efek, t, 0.03); this.gMusik.gain.setTargetAtTime(this.vol.musik * 0.62, t, 0.05); }
  main(nama, o = {}) {
    if (!this.siap || !this.vol.efek || !this.ctx || this.ctx.state !== 'running') return;
    const p = PETA.efek[nama]; if (!p) return; const c = this.ctx, t = c.currentTime, kel = o.kel || nama;
    if (t - (this.akhir[kel] || -9) < (o.jarak || 0.045) || this.aktif >= MAKS) return; this.akhir[kel] = t;
    const s = c.createBufferSource(); s.buffer = this.efekBuf; s.playbackRate.value = o.laju || 1; let ujung = s;
    const g = c.createGain(); g.gain.value = o.v === undefined ? 1 : o.v; ujung.connect(g); ujung = g;
    if (o.pan !== undefined && c.createStereoPanner) { const q = c.createStereoPanner(); q.pan.value = Math.max(-0.7, Math.min(0.7, o.pan)); g.connect(q); ujung = q; }
    ujung.connect(this.gEfek); this.aktif++; s.onended = () => { this.aktif--; g.disconnect(); if (ujung !== g) ujung.disconnect(); }; s.start(t, Math.max(0, p[0] + this.geser), p[1]);
  }
  acak(dasar, n, o) { this.main(dasar + Math.floor(Math.random() * n), { kel: dasar, ...o }); }
  // dengung sayap: satu putaran per jenis, kerasnya mengikuti jumlah serangga
  dengung(nama, v) {
    if (!this.siap) return; let u = this.ulang[nama]; const c = this.ctx;
    if (!u) { if (v <= 0) return; const p = PETA.efek[nama], s = c.createBufferSource(), g = c.createGain(); s.buffer = this.efekBuf; s.loop = true; s.loopStart = p[0] + this.geser; s.loopEnd = s.loopStart + p[1]; g.gain.value = 0; s.connect(g); g.connect(this.gEfek); s.start(0, s.loopStart); u = this.ulang[nama] = { s, g, v: 0 }; }
    if (Math.abs(u.v - v) > 0.004) { u.v = v; u.g.gain.setTargetAtTime(v, c.currentTime, 0.12); }
  }
  async musik(nama) {
    this.mauMusik = nama; if (!this.ctx) return; if (this.kini && this.kini.nama === nama) return;
    if (nama && !this.musikBuf[nama]) { try { this.musikBuf[nama] = await this.ambil(`audio/m-${nama}.mp3`); } catch (e) { return; } if (this.mauMusik !== nama || (this.kini && this.kini.nama === nama)) return; }
    const c = this.ctx, t = c.currentTime; if (this.kini) { const k = this.kini; k.g.gain.setTargetAtTime(0, t, 0.18); k.s.stop(t + 1.2); this.kini = null; }
    if (!nama) return; const p = PETA.musik[nama], s = c.createBufferSource(), g = c.createGain(); s.buffer = this.musikBuf[nama]; s.loop = true; s.loopStart = p[0]; s.loopEnd = p[0] + p[1]; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 0.5); s.connect(g); g.connect(this.duck); s.start(t + 0.02, p[0] + 0.03); this.kini = { nama, s, g };
  }
  redup(k, lama = 0.5) { if (!this.ctx) return; const g = this.duck.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(k, t, 0.05); g.setTargetAtTime(1, t + lama, 0.25); }
  jeda() { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => { }); }
  lanjut() { if (this.ctx && this.ctx.state !== 'running') { const p = this.ctx.resume(); if (p) p.catch(() => { }); } }
}
