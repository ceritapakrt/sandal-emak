// ============================================================
//  SANDAL EMAK — SIMPANAN (localStorage, aman bila penyimpanan diblokir)
// ============================================================
const KUNCI = 'sandalemak.v1';
const BAWAAN = { v: 1, level: {}, tahu: {}, atur: { musik: 0.6, efek: 0.9, getar: true, ringan: false, ringanOto: false, bukaSemua: false }, jalan: null, buka: 0, hariTerakhir: '', koleksi: {}, harian: {} };
export const S = JSON.parse(JSON.stringify(BAWAAN));
export function muat() { try { const j = JSON.parse(localStorage.getItem(KUNCI) || 'null'); if (j && j.v === 1) { Object.assign(S, j); S.atur = { ...BAWAAN.atur, ...j.atur }; } } catch (e) { /* mulai dari awal */ } }
export function simpan() { try { localStorage.setItem(KUNCI, JSON.stringify(S)); } catch (e) { /* abaikan */ } }
export function hapus() { const a = S.atur; Object.assign(S, JSON.parse(JSON.stringify(BAWAAN)), { atur: a }); simpan(); }
export const bintangLevel = (n) => (S.level[n] || {}).bintang || 0;
export const terbuka = (n) => n === 1 || S.atur.bukaSemua || bintangLevel(n - 1) > 0;
