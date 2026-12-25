# Sandal Emak

Game lempar sandal untuk HP. Kecoa mengincar barang di meja Emak, dan sandalnya cuma sepasang.
Gratis, dimainkan di peramban, dan menjadi pintu ke channel [Kos Tanggal Tua](https://www.youtube.com/@kostanggaltua).

**Versi 1.0.0, lima level.**

## Cara main

1. Tarik jari ke bawah, bidik, lalu lepas. Menggeser jari ke atas juga bisa.
2. Kalau pantulannya pulang ke tangan (HAP!), sandal bisa langsung dilempar lagi. Kalau jatuh, tunggu.
3. Empat barang di meja adalah nyawa. Maling yang kabur masih bisa kena, dan barangnya balik.
4. Di antara gelombang, pilih satu dari tiga jurus acak. Jurus bisa digabung.

| Level | Hal baru |
|---|---|
| 1. Dapur | Belajar melempar dan menangkap kembali |
| 2. Ruang Tamu | Piring, TV, dan Bapak tidur tidak boleh kena, kecoa berhelm |
| 3. Kamar Mandi | Pantulan licin, nyamuk yang menghindar |
| 4. Jemuran | Angin, cucian yang bergerak, tikus |
| 5. Dapur Mati Lampu | Gelap, bos Ratu Kecoa |

## Menerbitkan

Settings → Pages → Deploy from a branch → `main` / `(root)` → Save. Tidak ada proses build.

Semua tautan platform dan ID Google Analytics ada di `CONFIG` pada `js/data.js`.

Tantangan teman memakai tautan `?l=LEVEL&s=SKOR`. Level itu bisa langsung dimainkan, tetapi tidak membuka level bagi yang belum sampai ke sana.

## Susunan berkas

- `js/data.js`: semua angka, level, jurus, dan kalimat. **Level baru cukup ditambah di sini** (ruangannya di `js/latar.js`, barangnya di `js/art.js`).
- `js/core.js`: aturan main, tanpa gambar dan suara. Keadaan permainan berupa JSON dengan angka acak ber-seed, jadi tantangan yang sama untuk semua orang tinggal memakai seed yang sama.
- `js/render.js`, `js/art.js`, `js/latar.js`, `js/beranda.js`: gambar, semuanya digambar dengan kode.
- `js/audio.js`, `audio/`: suara. Dibuat oleh `tools/buat_suara.py`, tanpa rekaman.
- `js/ui.js`, `js/main.js`, `js/simpan.js`, `js/analytics.js`, `js/kartu.js`: menu, sentuhan, simpanan, pencatat, kartu tantangan.
- `tools/sim.mjs`: bot penguji keseimbangan. Jalankan `node tools/sim.mjs 12`.

Naik versi: ubah `VERSION` di `js/data.js` dan `CACHE` di `sw.js`.

## Roadmap (disetujui 24 Desember 2026, belum dikerjakan)

1. **Game lengkap:** mode tanpa batas, Tantangan Harian, koleksi sandal, dan kode dari Short.
   Dibuka kalau pencoba memainkannya 3 ronde atau lebih dalam sehari.
2. **Level 6 sampai 10, Kos:** Dodo dan warga lain muncul sebagai yang tidak boleh kena. Bos: Tikus Got.
   Dibuka kalau sekitar 20% pemain kembali keesokan harinya.
3. **Level 11 sampai 15, Pasar:** orang lewat dan barang dagangan jadi pantulan bergerak. Bos: Kucing Garong, diusir dan bukan disakiti.
4. **Level 16 sampai 20, Kampung Hajatan:** hidangan prasmanan melawan serbuan lalat. Bos: Raja Lalat.
   Tahap 3 dan 4 mengikuti data level yang paling sering diulang atau ditinggalkan.

## Lisensi aset

Gambar, musik, dan suara dibuat dengan kode untuk game ini. Huruf Lilita One dan Baloo 2 berlisensi SIL Open Font License (lihat `fonts/`).
