#!/usr/bin/env python3
"""SANDAL EMAK — pembuat semua suara dan musik (numpy + scipy, tanpa rekaman).
Hasil: audio/efek.mp3 (satu berkas berisi semua efek), audio/m-*.mp3 (musik berulang), js/suara-peta.js
Jalankan: python3 tools/buat_suara.py [efek|musik]"""
import numpy as np, subprocess, json, sys, os, wave
from scipy.signal import butter, sosfilt, lfilter
SR = 44100; rng = np.random.default_rng(7); R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); AK = os.path.join(R, 'audio')
T = lambda d: np.arange(int(SR * d)) / SR
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, min(hi, SR * .45)], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def ns(d): return rng.standard_normal(int(SR * d)) * .33
def env(n, a, tau): t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / tau)
def sapu(f0, f1, d, k=1.0): t = T(d); u = (t / d) ** k; return 2 * np.pi * np.cumsum(f0 * (f1 / f0) ** u) / SR
def jumlah(d, *bag):
    out = np.zeros(int(SR * d) + 1)
    for at, x, g in bag:
        i = int(at * SR); n = min(len(x), len(out) - i)
        if n > 0: out[i:i + n] += x[:n] * g
    return out
def pudar(x, a=.002, b=.012): n = len(x); na, nb = int(a * SR), int(b * SR); x = x.copy(); x[:na] *= np.linspace(0, 1, na); x[-nb:] *= np.linspace(1, 0, nb); return x
def jadi(x, p=.8, sat=1.0): x = np.tanh(x * sat) if sat > 1 else x; x = x - np.mean(x); return pudar(x / (np.max(np.abs(x)) + 1e-9) * p)
mid = lambda m: 440 * 2 ** ((m - 69) / 12)

# ---------- suara mulut (penyaring formant), bahasa ocehan tanpa kata ----------
VOK = {'a': (850, 1350, 2800), 'i': (330, 2500, 3200), 'u': (380, 950, 2650), 'e': (600, 2050, 2900), 'o': (560, 950, 2700), 'x': (520, 1500, 2650)}
def mulut(suku, skala=1.0, serak=.06, getar=5.5):
    """suku: daftar (konsonan, vokal, vokal akhir, lama, f0 awal, f0 akhir, keras)"""
    out = []; zi = [np.zeros(2) for _ in range(3)]; fase = 0.0
    for kon, v0, v1, d, f0, f1, g in suku:
        n = int(d * SR); t = np.arange(n) / SR; u = t / d
        f = (f0 + (f1 - f0) * u) * (1 + .018 * np.sin(2 * np.pi * getar * t) * np.minimum(1, t / .12)); ph = fase + np.cumsum(f) / SR; fase = ph[-1] % 1
        q = ph % 1; src = (1 - 2 * q) + .5 * np.sin(2 * np.pi * ph); src = lp(src, 3600) + rng.standard_normal(n) * serak
        y = np.zeros(n); H = int(.008 * SR)
        for b in range(0, n, H):
            k = min(1, b / n * 1.3); seg = src[b:b + H]; s = 0
            for i in range(3):
                fr = (VOK[v0][i] * (1 - k) + VOK[v1][i] * k) * skala; bw = (85, 120, 190)[i]; r = np.exp(-np.pi * bw / SR); th = 2 * np.pi * fr / SR
                o, zi[i] = lfilter([(1 - r) * (1.0, .62, .3)[i] * 6], [1, -2 * r * np.cos(th), r * r], seg, zi=zi[i]); s = s + o
            y[b:b + H] = s
        a = .018 if kon else .03; e = np.minimum(1, t / a) * np.minimum(1, (d - t) / .035); y *= e * g
        if kon == 'h': out.append(bp(ns(.055), 900 * skala, 3600) * np.hanning(int(SR * .055)) * .5 * g)
        elif kon in ('p', 't', 'k', 'b', 'd', 'g'): out.append(np.zeros(int(SR * .028))); fr = {'p': 700, 'b': 500, 't': 3400, 'd': 2400, 'k': 1900, 'g': 1400}[kon]; b = bp(ns(.016), fr * .6, fr * 1.5); out.append(b * env(len(b), .001, .005) * g * (1.2 if kon in 'ptk' else .6))
        elif kon in ('s', 'c'): b = bp(ns(.07), 4200, 8000); out.append(b * np.hanning(len(b)) * .5 * g)
        elif kon in ('m', 'n', 'l', 'w', 'y'): m = int(.045 * SR); tt = np.arange(m) / SR; out.append(lp(np.sin(2 * np.pi * f0 * tt) + .4 * np.sin(4 * np.pi * f0 * tt), 900) * np.minimum(1, tt / .01) * .22 * g)
        out.append(y)
    x = np.concatenate(out); return hp(x, 130)

def pelat(fs, taus, gs, d): t = T(d); return sum(g * np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * np.exp(-t / ta) for f, ta, g in zip(fs, taus, gs))
def marimba(f, d=.5): t = T(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t / .16) + .32 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t / .04) + .1 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t / .015)) * np.minimum(1, t / .002)

def efek():
    E = {}
    # ---- lemparan dan tamparan: bintang utamanya ----
    for i, f in enumerate((1.0, 1.12, .92)):
        d = .22; n = ns(d); t = T(d); w = np.sin(np.pi * np.minimum(1, t / d)) ** 1.6; a = bp(n, 380 * f, 1100 * f) * (1 - t / d) + bp(n, 900 * f, 2600 * f) * (t / d); E[f'lempar{i}'] = jadi(a * w, .34)
    for i, f in enumerate((1.0, 1.1, .9, 1.2)):
        d = .24; t = T(d); th = np.sin(sapu(260 * f, 92 * f, d, .35)) * env(len(t), .001, .05); kar = np.sin(sapu(620 * f, 380 * f, d, .5)) * env(len(t), .001, .028)
        s1 = bp(ns(d), 900 * f, 3400 * f) * env(len(t), .0008, .013); s2 = bp(ns(d), 1300 * f, 5200) * env(len(t), .0008, .02)
        E[f'plak{i}'] = jadi(jumlah(d, (0, s1, 2.6), (.009, s2, 4.6), (.009, th[:-int(.01 * SR)], .5), (.009, kar[:-int(.01 * SR)], .5)), .86, 1.25)  # tamparan harus terdengar di pengeras suara HP yang lemah nada rendahnya
    for i in range(3):  # bunyi renyah kecil setelah tamparan
        d = .13; b = [(rng.uniform(0, .07), bp(ns(.02), 1200 + 500 * i, 4200) * env(int(SR * .02), .0008, .004), rng.uniform(.4, 1)) for _ in range(9)]; E[f'kres{i}'] = jadi(jumlah(d, *b), .3)
    for i, f in enumerate((1, 1.12, 1.26, 1.41)):
        d = .16; t = T(d); E[f'pantul{i}'] = jadi(np.sin(sapu(420 * f, 250 * f, d, .4)) * env(len(t), .001, .03) + .4 * np.sin(2 * np.pi * 980 * f * t) * env(len(t), .0008, .01) + bp(ns(d), 700, 2400) * env(len(t), .0008, .006) * .8, .5)
    d = .22; t = T(d); E['kain'] = jadi(lp(ns(d), 900) * env(len(t), .006, .05) * 1.3 + np.sin(sapu(150, 80, d)) * env(len(t), .004, .05), .5)
    d = .2; t = T(d); E['cetak'] = jadi(np.sin(sapu(330, 200, d, .5)) * env(len(t), .001, .035) + bp(ns(d), 500, 1500) * env(len(t), .001, .015), .4)
    d = .2; t = T(d); E['tahan'] = jadi(pelat([1050, 1590, 2480, 3300], [.05, .035, .025, .02], [1, .7, .5, .3], d) + np.sin(sapu(300, 160, d)) * env(len(t), .001, .04) * 1.4, .6)
    # ---- tangkapan: nadanya naik kalau beruntun ----
    for i, m in enumerate((72, 74, 76, 79, 81, 84, 86, 88)):
        tep = bp(ns(.06), 700, 2600) * env(int(SR * .06), .001, .012); E[f'hap{i}'] = jadi(jumlah(.5, (0, tep, 1.6), (.02, marimba(mid(m)), .62), (.085, marimba(mid(m + 7)), .55)), .62)
    # ---- barang ----
    d = .46; t = T(d); E['curi'] = jadi(np.sin(sapu(880, 330, d, 1.4) + 1.6 * np.sin(2 * np.pi * 13 * t)) * np.sin(np.pi * t / d) ** .5, .4)
    E['selamat'] = jadi(jumlah(.6, *[(.06 * i, marimba(mid(m), .4), .7) for i, m in enumerate((76, 79, 84, 88))]), .5)
    def brass(m0, m1, d): f = sapu(mid(m0), mid(m1), d, 2.2); x = sum(np.sin(f * k) / k for k in range(1, 9)); return lp(x, 1500) * np.minimum(1, T(d) / .03) * np.minimum(1, (d - T(d)) / .06)
    E['hilang'] = jadi(jumlah(.95, (0, brass(58, 58, .24), .8), (.27, brass(57, 53, .62), .9)), .5)
    def pecah(d, lo, hi, n, ds): return jumlah(d, (0, bp(ns(.05), 1500, 7000) * env(int(SR * .05), .0008, .012), 1.6), *[(rng.exponential(ds), pelat([rng.uniform(lo, hi), rng.uniform(lo, hi) * 1.5], [rng.uniform(.02, .09)] * 2, [1, .5], .25), rng.uniform(.15, .5)) for _ in range(n)])
    E['piring'] = jadi(pecah(.8, 1500, 4600, 26, .09), .68, 1.3); E['kaca'] = jadi(pecah(.9, 2600, 6800, 30, .12), .55, 1.2)
    d = .5; t = T(d); E['tv'] = jadi(jumlah(d, (0, pecah(.4, 1800, 4200, 9, .05), .8), (.03, np.sign(np.sin(2 * np.pi * 118 * t)) * bp(ns(d), 1200, 5000) * env(len(t), .003, .1), 1.6)), .52)
    d = .3; t = T(d); E['jatuh'] = jadi(jumlah(d, (0, lp(ns(.1), 1500) * env(int(SR * .1), .001, .02), 1.4), (0, np.sin(sapu(190, 90, .1)) * env(int(SR * .1), .001, .03), 1.2), (.1, lp(ns(.08), 1400) * env(int(SR * .08), .001, .013), .7)), .42)
    E['pulang'] = jadi(jumlah(.2, (0, np.sin(sapu(520, 700, .05)) * env(int(SR * .05), .002, .015), .8), (.07, np.sin(sapu(620, 860, .05)) * env(int(SR * .05), .002, .015), .8)), .28)
    d = .45; t = T(d); E['ledak'] = jadi(lp(ns(d), 1100) * env(len(t), .003, .09) * 2.6 + np.sin(sapu(170, 44, d, .5)) * env(len(t), .002, .13) * .9 + bp(ns(d), 500, 2400) * env(len(t), .002, .06) * 1.6, .75, 1.2)
    d = .26; t = T(d); z = bp(ns(d), 2200, 7000) * (np.sin(2 * np.pi * 62 * t) > .1); E['setrum'] = jadi((z * 1.3 + .35 * np.sin(sapu(1900, 500, d) + 4 * np.sin(2 * np.pi * 130 * t))) * env(len(t), .001, .08), .36)
    E['beranak'] = jadi(jumlah(.3, *[(.045 * i, np.sin(sapu(380 + 130 * i, 900 + 200 * i, .07)) * env(int(SR * .07), .003, .02), .8) for i in range(4)]), .42)
    d = .35; E['kapur'] = jadi(bp(ns(d), 600, 3000) * env(int(SR * d), .01, .07), .35)
    d = .55; t = T(d); E['gatal'] = jadi(lp(np.sin(2 * np.pi * np.cumsum(610 + 60 * np.sin(2 * np.pi * 7 * t)) / SR) + .4 * np.sin(4 * np.pi * np.cumsum(610 + 60 * np.sin(2 * np.pi * 7 * t)) / SR), 2600) * np.sin(np.pi * t / d), .22)
    # ---- antarmuka ----
    d = .09; E['klik'] = jadi(np.sin(sapu(620, 420, d)) * env(int(SR * d), .001, .02) + bp(ns(d), 1500, 3500) * env(int(SR * d), .0008, .005), .4)
    E['pilih'] = jadi(jumlah(.8, *[(.05 * i, marimba(mid(m), .5), .6) for i, m in enumerate((67, 71, 74, 79, 83))], (.24, bp(ns(.4), 5000, 9000) * env(int(SR * .4), .05, .1), .3)), .5)
    E['kartu'] = jadi(bp(ns(.12), 1500, 6000) * np.hanning(int(SR * .12)), .22)
    kt = lambda f: np.sin(sapu(f * 1.05, f, .16, .3)) * env(int(SR * .16), .001, .035) + .5 * np.sin(sapu(f * 2.7, f * 2.6, .16)) * env(int(SR * .16), .0008, .012)
    def gong(f, d=1.4): return pelat([f, f * 2.02, f * 2.74, f * 3.76, f * 5.1], [.5, .3, .22, .12, .07], [1, .5, .4, .25, .15], d) * np.minimum(1, T(d) / .004)
    E['gelombang'] = jadi(jumlah(1.5, (0, kt(720), .7), (.11, kt(720), .7), (.22, kt(860), .8), (.36, gong(196), .75)), .55)
    for i, m in enumerate((79, 83, 88)): E[f'bintang{i}'] = jadi(jumlah(.9, (0, gong(mid(m), .9), .8), (0, marimba(mid(m + 12), .5), .5)), .52)
    def teng(m, d): f = mid(m); t = T(d); x = sum(np.sin(2 * np.pi * f * k * t) * (.8 ** k) for k in range(1, 8)); return lp(x, 2600) * np.minimum(1, t / .015) * np.minimum(1, (d - t) / .05) * (.6 + .4 * np.exp(-t / .15))
    E['menang'] = jadi(jumlah(2.3, (0, teng(67, .15), .6), (.16, teng(67, .15), .6), (.32, teng(72, .17), .65), (.5, teng(76, .32), .7), (.86, teng(74, .15), .6), (1.02, teng(79, .9), .75), (1.02, teng(76, .9), .5), (1.02, teng(72, .9), .5), (1.02, gong(130.8, 1.2), .8), *[(.5 + .09 * i, kt(760 + 60 * (i % 3)), .3) for i in range(6)]), .62)
    E['kalah'] = jadi(jumlah(2.0, (0, brass(60, 60, .28), .7), (.32, brass(59, 59, .28), .7), (.64, brass(58, 58, .28), .7), (.96, brass(57, 51, .95), .9), (.96, gong(98, 1), .4)), .5)
    d = 2.6; t = T(d); E['guruh'] = jadi(lp(ns(d), 210) * (env(len(t), .03, .5) + .6 * np.exp(-((t - .7) / .25) ** 2) + .35 * np.exp(-((t - 1.4) / .3) ** 2)), .5)
    d = 1.3; t = T(d); w = np.sin(np.pi * t / d) ** 2; n = ns(d); E['angin'] = jadi((bp(n, 260, 700) * (1 - t / d) + bp(n, 420, 1100) * (t / d)) * w, .3)
    # ---- suara tokoh ----
    E['e_hup0'] = jadi(mulut([('h', 'u', 'o', .13, 300, 380, 1)], 1.08), .3); E['e_hup1'] = jadi(mulut([('h', 'x', 'a', .14, 320, 280, 1)], 1.08), .3); E['e_hup2'] = jadi(mulut([('h', 'i', 'a', .17, 340, 420, 1)], 1.08), .3)
    E['e_teriak'] = jadi(mulut([('h', 'e', 'e', .75, 390, 520, 1.1), ('', 'e', 'x', .32, 520, 330, 1)], 1.06, .10, 7), .72)
    E['e_kaget'] = jadi(mulut([('', 'a', 'a', .5, 620, 470, 1.1), ('', 'a', 'x', .15, 470, 380, .7)], 1.08, .07, 8), .6)
    E['e_aduh'] = jadi(mulut([('', 'a', 'a', .13, 330, 360, 1), ('d', 'u', 'u', .28, 390, 270, 1)], 1.08), .45)
    E['e_hore'] = jadi(mulut([('h', 'a', 'a', .09, 380, 400, 1), ('h', 'a', 'a', .09, 420, 440, 1), ('h', 'a', 'a', .1, 470, 480, 1), ('h', 'a', 'a', .26, 520, 400, 1.1)], 1.08), .5)
    E['e_sedih'] = jadi(mulut([('y', 'a', 'a', .3, 330, 300, .9), ('', 'a', 'x', .4, 300, 215, .8)], 1.05), .42)
    for i, (pola, dasar) in enumerate([(('t', 'a', 'k', 'i', 'd', 'o', 'b', 'a'), 300), (('m', 'a', 'n', 'x', 'k', 'o', 'l', 'a'), 330), (('p', 'i', 'r', 'e', 'k', 'a', 'd', 'u'), 310), (('h', 'e', 'k', 'x', 'm', 'a', 't', 'i'), 345)]):
        s = [(pola[j] if pola[j] != 'r' else 'l', pola[j + 1], pola[j + 1], rng.uniform(.07, .12), dasar * rng.uniform(.9, 1.25), dasar * rng.uniform(.85, 1.2), 1) for j in range(0, 8, 2)]; E[f'e_oceh{i}'] = jadi(mulut(s, 1.07), .4)
    E['b_heh'] = jadi(mulut([('h', 'x', 'e', .3, 130, 210, 1.1)], .84, .1), .6); d = 1.5; t = T(d); E['ngorok'] = jadi(bp(ns(d), 90, 620) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 27 * t))) * np.sin(np.pi * t / d) ** 2, .16)
    def meong(f, d, k): t = T(d); u = t / d; fr = f * (1 + .28 * np.sin(np.pi * u ** .7)); return mulut([('m', 'i', 'a', d * .45, f, f * 1.28, .9), ('', 'a', 'u', d * .55, f * 1.28, f * .8, .9)], 1.2, .05)
    E['meong0'] = jadi(meong(480, .55, 1), .4); E['meong1'] = jadi(meong(390, .75, 1), .4)
    E['r_tawa'] = jadi(mulut([('h', 'i', 'i', .1, 640, 700, 1), ('h', 'i', 'i', .1, 700, 760, 1), ('h', 'i', 'i', .1, 640, 690, 1), ('h', 'i', 'a', .3, 820, 560, 1)], 1.25, .1), .5)
    E['r_marah'] = jadi(mulut([('', 'i', 'a', .7, 520, 900, 1.2)], 1.2, .14, 16), .6); d = 1.0; t = T(d); E['r_ancang'] = jadi(lp(np.sign(np.sin(sapu(70, 240, d))) * .5 + np.sin(sapu(140, 480, d)), 1400) * (t / d) ** 1.2, .45); E['r_aduh'] = jadi(mulut([('', 'a', 'u', .3, 760, 430, 1)], 1.25, .12, 10), .5)
    x = jumlah(1.5, (0, E['plak0'], 1.2), (.05, E['ledak'], 1), (.12, lp(ns(.5), 900) * env(int(SR * .5), .01, .12), 1.5), (.3, mulut([('', 'i', 'a', .3, 900, 700, 1), ('', 'a', 'u', .7, 700, 200, .9)], 1.25, .15, 9), .28)); E['r_mati'] = jadi(x, .8)
    # ---- bunyi berulang (sambungannya mulus) ----
    def putar(f, d): n = int(SR * d); m = int(SR * .15); x = f(d + .15)[:n + m]; y = x[:n].copy(); k = np.linspace(0, 1, m); y[:m] = x[:m] * np.sqrt(k) + x[n:n + m] * np.sqrt(1 - k); return y
    def deng(d): t = T(d); f = 2 * np.pi * np.cumsum(105 + 5 * np.sin(2 * np.pi * 3 * t) + 3 * np.sin(2 * np.pi * 7.3 * t)) / SR; x = sum(np.sin(f * k) / k for k in range(1, 9)); return lp(x, 750) * (.75 + .25 * np.sin(2 * np.pi * 21 * t))
    def nging(d): t = T(d); f = 2 * np.pi * np.cumsum(540 + 24 * np.sin(2 * np.pi * 2 * t) + 9 * np.sin(2 * np.pi * 9 * t)) / SR; return lp(np.sin(f) + .3 * np.sin(2 * f), 1800)
    L = {'~dengung': putar(deng, 2.0), '~nging': putar(nging, 2.0)}
    for k, v in L.items(): E[k] = v / np.max(np.abs(v)) * .5
    # susun jadi satu berkas; nada penanda di awal dipakai game untuk meluruskan jeda dari penyandi mp3
    pen = np.sin(2 * np.pi * 1000 * T(.004)) * .9; awal = np.zeros(int(SR * .25)); awal[int(SR * .1):int(SR * .1) + len(pen)] = pen; bag = [awal]; pos = len(awal); peta = {}
    for k, v in E.items():
        lingkar = k[0] == '~'; pad = int(SR * .06)
        if lingkar: v2 = np.concatenate([v[-pad:], v, v[:pad]]); peta[k[1:]] = [round((pos + pad) / SR, 5), round(len(v) / SR, 5), 1]
        else: v2 = v; peta[k] = [round(pos / SR, 5), round(len(v) / SR, 5)]
        bag += [v2, np.zeros(int(SR * .05))]; pos += len(v2) + int(SR * .05)
    x = np.concatenate(bag); simpan('efek', x, '80k'); print('efek', len(E), 'bunyi', round(len(x) / SR, 1), 'dtk')
    return peta

def simpan(nama, x, br):
    if x.ndim == 1: x = x[:, None]
    p = f'/tmp/{nama}.wav'; w = wave.open(p, 'wb'); w.setnchannels(x.shape[1]); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-c:a', 'libmp3lame', '-b:a', br, '-map_metadata', '-1', f'{AK}/{nama}.mp3'], check=True)

# ============================================================
#  MUSIK: koplo ringan, gubahan sendiri
# ============================================================
def petik(f, d, cer=.5):  # senar petik (Karplus-Strong)
    n = int(SR * d); p = int(SR / f); b = lp(rng.standard_normal(p) * .5, 5200); b -= b.mean(); x = np.zeros(n); x[:p] = b; return lfilter([1], np.concatenate([[1], np.zeros(p - 1), [-.497 * (1 + cer * .004), -.497 * (1 + cer * .004)]]) if p > 2 else [1], x) * np.minimum(1, (d - T(d)[:n]) / .03)
def suling(f, d, prev=None):
    t = T(d); g = f * (1 - .03 * np.exp(-t / .025)); vib = 1 + .009 * np.sin(2 * np.pi * 5.6 * t) * np.clip((t - .14) / .2, 0, 1); ph = 2 * np.pi * np.cumsum(g * vib) / SR; e = np.minimum(1, t / .025) * np.minimum(1, (d - t) / .04)
    return (np.sin(ph) + .22 * np.sin(2 * ph) + .07 * np.sin(3 * ph) + bp(rng.standard_normal(len(t)), f * .9, f * 2.4) * .05) * e
def organ(f, d): t = T(d); return sum(np.sin(2 * np.pi * f * k * t) * a for k, a in ((1, 1), (2, .6), (3, .35), (4, .22), (6, .1))) * np.minimum(1, t / .006) * np.minimum(1, (d - t) / .03)
def bas(f, d): t = T(d); return lp(np.sin(2 * np.pi * f * t) + .45 * np.sin(4 * np.pi * f * t) + .16 * np.sin(6 * np.pi * f * t), 900) * np.minimum(1, t / .006) * np.minimum(1, (d - t) / .03) * (.55 + .45 * np.exp(-t / .22))
def dut(naik=True): d = .3; t = T(d); f = sapu(*(74, 128) if naik else (120, 70), d, .7 if naik else .4); return (np.sin(f) + .5 * np.sin(2 * f) + .34 * np.sin(3 * f) + .16 * np.sin(5 * f)) * env(len(t), .003, .1)
def tung(f=235): d = .16; return np.sin(sapu(f * 1.12, f, d, .3)) * env(int(SR * d), .001, .045)
def tak(): d = .08; return bp(ns(d), 900, 3800) * env(int(SR * d), .0008, .014) * 1.6 + np.sin(2 * np.pi * 760 * T(d)) * env(int(SR * d), .0008, .012) * .5
def icik(): d = .07; return hp(ns(d), 5200) * env(int(SR * d), .003, .018)
def tepuk(): d = .14; n = int(SR * d); return bp(ns(d), 900, 2600) * (env(n, .001, .03) + np.roll(env(n, .001, .01), int(.012 * SR)) * .6)
def marim(f, d): return marimba(f, max(d, .35))

def musik(nama, bpm, bar, akor, lagu, lead, pola, pengiring, trans=0, gema=.16):
    b = 60 / bpm; L = bar * 4 * b; n = int(round(L * SR)); kiri = np.zeros(n); kanan = np.zeros(n); kirim = np.zeros(n)
    def taruh(at, x, g, pan=0.0, rv=0.0):
        i = int(round(at * SR)) % n; m = len(x); idx = (i + np.arange(m)) % n; np.add.at(kiri, idx, x * g * (1 - max(0, pan))); np.add.at(kanan, idx, x * g * (1 + min(0, pan)))
        if rv: np.add.at(kirim, idx, x * g * rv)
    for q in range(bar):
        t0 = q * 4 * b; ak = akor[q % len(akor)]; root, jenis = ak; tri = {'m': (0, 3, 7), 'M': (0, 4, 7), '7': (0, 4, 10)}[jenis]
        P = pola[q % len(pola)]
        for i, ch in enumerate(P['k']):  # kendang 16 langkah
            at = t0 + i * b / 4 + (b * .03 if i % 2 else 0)
            if ch == 'D': taruh(at, dut(), .62)
            elif ch == 'd': taruh(at, dut(False), .5)
            elif ch == 't': taruh(at, tung(), .3, -.15)
            elif ch == 'T': taruh(at, tung(310), .3, .15)
            elif ch == 'x': taruh(at, tak(), .26, .1)
            elif ch == 'c': taruh(at, tepuk(), .3, 0, .3)
        for i, ch in enumerate(P['i']):
            if ch != '.': taruh(t0 + i * b / 4 + (b * .03 if i % 2 else 0), icik(), .16 if ch == 'x' else .08, .35)
        r = root + trans
        for at, dv, du in P['b']: taruh(t0 + at * b, bas(mid(r - 24 + dv), du * b), .36)
        for at, du in P['a']:
            for j, iv in enumerate(tri): x = mid(r + iv + (-12 if r + iv > 66 else 0)); taruh(t0 + at * b, (organ if pengiring == 'organ' else petik)(x, du * b if pengiring == 'organ' else .5), .042 if pengiring == 'organ' else .15, -.4 + .15 * j, .35)
    at = 0
    for m, du in lagu:
        if m is not None: x = lead(mid(m + trans), du * b * .94); taruh(at * b, x, .2 if lead is suling else .3, .08, .6)
        at += du
    assert abs(at - bar * 4) < 1e-6, (nama, at)
    # gema ruang sederhana, ikut berputar
    ir = np.zeros(int(SR * 1.1)); m = len(ir); ir[:] = rng.standard_normal(m) * np.exp(-np.arange(m) / SR / .26); ir = lp(ir, 3400); F = np.fft.rfft; k = np.fft.irfft(F(kirim, n) * F(ir, n), n); k *= gema / (np.std(k) + 1e-9) * .28; kiri += k; kanan += np.roll(k, int(.011 * SR))
    x = np.stack([kiri, kanan], 1); x = np.tanh(x * 1.15); x *= .7 / np.max(np.abs(x)); a, z = int(SR * .35), int(SR * .7); y = np.concatenate([x[-a:], x, x[:z]]); simpan('m-' + nama, y, '112k'); print(nama, round(L, 2), 'dtk', 'rms', round(float(np.sqrt(np.mean(x ** 2))), 3)); return [.35, round(n / SR, 6)]

KOPLO = {'k': 'D.xtx.tDx.Dtx.Tt', 'i': 'x.oxx.oxx.oxx.ox', 'b': [(0, 0, .45), (.75, 0, .25), (1.5, 7, .45), (2, 0, .45), (3, 7, .45), (3.5, 12, .4)], 'a': [(.5, .22), (1.5, .22), (2.5, .22), (3.25, .15), (3.5, .22)]}
KOPLO2 = {'k': 'D.xtx.tDxD.txtTt', 'i': 'x.oxx.oxx.oxxoox', 'b': [(0, 0, .45), (.75, 0, .25), (1.5, 7, .45), (2, 12, .45), (2.75, 7, .25), (3, 5, .4), (3.5, 4, .4)], 'a': [(.5, .22), (1.5, .22), (2.5, .22), (3.5, .22)]}
ISIAN = {'k': 'D.xtDtx.TTttxxcc', 'i': 'x.oxx.ox........', 'b': [(0, 0, .45), (1, 0, .45), (2, 0, .3), (2.5, 2, .3), (3, 3, .3), (3.5, 5, .3)], 'a': [(.5, .22), (1.5, .22)]}
SANTAI = {'k': 'D...x..tD.t.x...', 'i': 'o.x.o.x.o.x.o.xo', 'b': [(0, 0, .9), (1.5, 7, .4), (2, 0, .9), (3, 7, .8)], 'a': [(.5, .4), (1, .3), (1.5, .4), (2.5, .4), (3, .3), (3.5, .4)]}
SANTAI2 = {'k': 'D...x..tD.tTx.tt', 'i': 'o.x.o.x.o.x.o.xo', 'b': [(0, 0, .9), (1.5, 7, .4), (2, 12, .6), (3, 7, .45), (3.5, 5, .4)], 'a': [(.5, .4), (1, .3), (1.5, .4), (2.5, .4), (3, .3), (3.5, .4)]}
BOS = {'k': 'D.DtxtDtD.DtxtTT', 'i': 'xoxoxoxoxoxoxoxo', 'b': [(0, 0, .3), (.5, 0, .3), (1, 1, .3), (1.5, 0, .3), (2, 0, .3), (2.5, 0, .3), (3, 4, .3), (3.5, 1, .3)], 'a': [(0, .15), (.75, .15), (1.5, .15), (2.5, .15), (3, .15)]}
def semua_musik():
    M = {}; _ = None
    # beranda: santai, mayor, senar petik + marimba
    lag = [(67, 1), (72, .5), (74, .5), (76, 1.5), (74, .5), (72, 1), (69, .5), (72, .5), (67, 2), (65, 1), (69, .5), (72, .5), (74, 1.5), (72, .5), (74, .5), (71, .5), (67, .5), (71, .5), (74, 1), (_, 1),
           (67, 1), (72, .5), (74, .5), (76, 1.5), (79, .5), (81, 1), (79, .5), (76, .5), (72, 2), (74, .5), (76, .5), (77, .5), (76, .5), (74, 1), (69, 1), (72, .5), (71, .5), (69, .5), (71, .5), (72, 1), (_, 1)]
    M['beranda'] = musik('beranda', 106, 8, [(60, 'M'), (57, 'm'), (65, 'M'), (67, '7'), (60, 'M'), (57, 'm'), (62, 'm'), (67, '7')], lag, marim, [SANTAI, SANTAI2], 'petik')
    # main A: koplo minor, suling jahil
    f1 = [(69, .5), (72, .25), (71, .25), (69, .5), (76, 1), (_, .25), (74, .25), (72, .5), (71, .5)]; f2 = [(71, .5), (74, .25), (72, .25), (71, .5), (67, 1), (_, .5), (71, .5), (74, .5)]; f3 = [(72, .5), (77, .5), (76, .25), (74, .25), (72, .5), (74, .5), (72, .25), (71, .25), (69, 1)]; f4 = [(71, .5), (68, .5), (71, .5), (74, .5), (76, 1), (_, 1)]
    g1 = [(81, .75), (79, .25), (76, .5), (79, .5), (81, 1), (_, .5), (76, .5)]; g2 = [(79, .75), (77, .25), (74, .5), (77, .5), (79, 1), (_, .5), (74, .5)]; g3 = [(77, .5), (76, .5), (74, .5), (72, .5), (76, .5), (74, .5), (72, .5), (71, .5)]; g4 = [(69, .5), (71, .25), (72, .25), (71, .5), (68, .5), (69, 1), (_, 1)]
    M['main'] = musik('main', 138, 16, [(57, 'm'), (55, 'M'), (53, 'M'), (52, '7')] * 2 + [(57, 'm'), (55, 'M'), (53, 'M'), (52, '7')] + [(57, 'm'), (55, 'M'), (53, 'M'), (57, 'm')], f1 + f2 + f3 + f4 + f1 + f2 + f3 + f4 + g1 + g2 + g3 + f4 + g1 + g2 + g3 + g4, suling, [KOPLO, KOPLO2, KOPLO, ISIAN], 'organ')
    # main B: lebih ceria, marimba, nada dasar lain
    h1 = [(74, .5), (74, .25), (77, .25), (81, .5), (79, .5), (77, .5), (76, .5), (74, 1)]; h2 = [(72, .5), (72, .25), (76, .25), (79, .5), (77, .5), (76, .5), (74, .5), (72, 1)]; h3 = [(70, .5), (74, .5), (77, .5), (74, .5), (76, .25), (77, .25), (76, .5), (74, .5), (70, .5)]; h4 = [(69, .5), (73, .5), (76, .5), (79, .5), (81, 1), (_, 1)]
    j1 = [(81, .5), (82, .25), (81, .25), (79, .5), (77, .5), (79, 1), (77, .5), (76, .5)]; j2 = [(77, .5), (79, .25), (77, .25), (76, .5), (74, .5), (76, 1), (74, .5), (72, .5)]; j3 = [(74, .5), (70, .5), (74, .5), (77, .5), (76, .5), (73, .5), (69, 1)]; j4 = [(74, .5), (77, .25), (76, .25), (74, .5), (73, .5), (74, 1), (_, 1)]
    M['main2'] = musik('main2', 144, 16, [(62, 'm'), (60, 'M'), (58, 'M'), (57, '7')] * 2 + [(62, 'm'), (60, 'M'), (58, 'M'), (57, '7')] + [(62, 'm'), (60, 'M'), (58, 'M'), (62, 'm')], h1 + h2 + h3 + h4 + h1 + h2 + h3 + h4 + j1 + j2 + j3 + h4 + j1 + j2 + j3 + j4, marim, [KOPLO2, KOPLO, KOPLO2, ISIAN], 'organ')
    # bos: tegang, tangga nada hijaz
    k1 = [(64, .5), (65, .25), (68, .25), (69, .5), (68, .5), (65, .5), (68, .5), (64, 1)]; k2 = [(71, .5), (72, .25), (71, .25), (69, .5), (68, .5), (69, .5), (68, .5), (65, 1)]; k3 = [(76, .75), (77, .25), (76, .5), (74, .5), (72, .5), (74, .5), (71, 1)]; k4 = [(72, .5), (71, .5), (69, .5), (68, .5), (65, .5), (68, .5), (64, 1)]
    M['bos'] = musik('bos', 152, 16, [(52, 'M'), (53, 'M'), (52, 'M'), (50, 'm')] * 4, k1 + k2 + k1 + k4 + k3 + k2 + k3 + k4 + k1 + k2 + k1 + k4 + k3 + k3 + k2 + k4, suling, [BOS, BOS, BOS, ISIAN], 'organ', 0)
    return M

if __name__ == '__main__':
    peta = os.path.join(R, 'js/suara-peta.js'); apa = sys.argv[1] if len(sys.argv) > 1 else 'semua'; P = {'efek': {}, 'musik': {}}
    if os.path.exists(peta): P = json.loads(open(peta).read().split('export const PETA = ')[1].rstrip().rstrip(';'))
    if apa in ('semua', 'efek'): P['efek'] = efek()
    if apa in ('semua', 'musik'): P['musik'] = semua_musik()
    open(peta, 'w').write('// Dibuat otomatis oleh tools/buat_suara.py. efek: nama -> [mulai, lama, berulang?], musik: nama -> [mulai putaran, lama putaran]\nexport const PETA = ' + json.dumps(P, separators=(',', ':')) + ';\n')
