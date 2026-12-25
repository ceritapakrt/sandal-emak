// ============================================================
//  SANDAL EMAK — DATA & SETELAN
//  Semua angka keseimbangan, level, jurus, dan kalimat ada di sini.
// ============================================================
export const VERSION = '1.0.1';

export const CONFIG = {
  gaId: 'G-26SXQ1FQ6Y',                       // ID Google Analytics 4
  youtube: 'https://www.youtube.com/@kostanggaltua',
  instagram: 'https://www.instagram.com/littlefindsbylia/',
  tiktok: 'https://www.tiktok.com/@littlefindsbyliaa',
  facebook: 'https://www.facebook.com/ceritapakrt',
  laman: 'https://littlefindsbylia.my.id/?utm_source=sandal_emak&utm_medium=game',
  mampir: 'https://warkop.littlefindsbylia.my.id/?utm_source=sandal_emak&utm_medium=game',
  traktir: 'https://trakteer.id/littlefindsbylia',  // tombol "Traktir Pak RT" di layar hasil. Kosong = tidak tampil
  alamat: 'https://sandal.littlefindsbylia.my.id/',
  shortTerbaru: '',                           // opsional: alamat satu Short tertentu. Kosong = ke channel
  tantanganHarian: false,                     // disiapkan untuk versi lengkap
  koleksiSandal: false,
};

export const W = 400;                          // lebar logis lapangan
export const TOP = 58;                         // batas atas (di bawah papan skor)
export const MEJA = 104;                       // tinggi meja dari dasar layar
export const R_SANDAL = 17;
export const R_HAP = 44;                       // jarak tangkap di tangan Emak
export const V_SANDAL = 840;                   // kecepatan sandal (satuan/detik)
export const UMUR = 3.1;                       // lama terbang sebelum sandal lelah dan jatuh
export const SUDUT_MIN = 0.30;                 // rad dari garis datar
export const XBARANG = [48, 112, 288, 352];

// ---------- serangga ----------
export const FOE = {
  jalan:   { nama: 'Kecoa',           hp: 1, r: 20, v: 34,  poin: 10 },
  terbang: { nama: 'Kecoa Terbang',   hp: 1, r: 22, v: 62,  poin: 15 },
  helm:    { nama: 'Kecoa Berhelm',   hp: 2, r: 22, v: 28,  poin: 25 },
  nyamuk:  { nama: 'Nyamuk',          hp: 1, r: 17, v: 80,  poin: 25 },
  tikus:   { nama: 'Tikus',           hp: 2, r: 26, v: 74, poin: 35 },
  anak:    { nama: 'Anak Kecoa',      hp: 1, r: 14, v: 52,  poin: 5 },
  ratu:    { nama: 'Ratu Kecoa',      hp: 58, r: 46, v: 60, poin: 500 },
};

// ---------- level ----------
// g: daftar gelombang. n = jumlah serangga, jeda = [min, maks] detik antar kedatangan,
// isi = bobot jenis, baris = peluang datang berbaris, cepat = pengali kecepatan
export const LEVEL = [
  {
    id: 'dapur', no: 1, nama: 'Dapur', baru: 'Lempar, lalu tangkap lagi',
    ket: 'Kecoa mengincar lauk makan siang.',
    barang: ['ayam', 'tempe', 'sayur', 'ikan'], sebut: 'lauk',
    bintang3: { jenis: 'hap', n: 12, teks: 'Tangkap sandal (HAP!) 12 kali' },
    g: [
      { n: 8, jeda: [2.0, 2.8], isi: { jalan: 1 }, cepat: 1.0 },
      { n: 24, jeda: [1.1, 1.7], isi: { jalan: 1 }, baris: 0.3, cepat: 1.45 },
      { n: 42, jeda: [0.75, 1.2], isi: { jalan: 5, terbang: 2 }, baris: 0.3, cepat: 1.75 },
      { n: 60, jeda: [0.5, 0.95], isi: { jalan: 5, terbang: 3 }, baris: 0.35, cepat: 2.0 },
    ],
  },
  {
    id: 'tamu', no: 2, nama: 'Ruang Tamu', baru: 'Ada yang tidak boleh kena',
    ket: 'Tamu belum datang, kecoa sudah.',
    barang: ['nastar', 'kastengel', 'kacang', 'sirup'], sebut: 'suguhan',
    bintang3: { jenis: 'utuh', n: 2, teks: 'Barang terlarang kena paling banyak 2 kali' },
    rintangan: 'tamu',
    g: [
      { n: 18, jeda: [1.3, 1.9], isi: { jalan: 5, terbang: 1 }, baris: 0.2, cepat: 1.45 },
      { n: 34, jeda: [0.85, 1.35], isi: { jalan: 4, terbang: 2, helm: 1 }, baris: 0.25, cepat: 1.7 },
      { n: 48, jeda: [0.65, 1.08], isi: { jalan: 4, terbang: 3, helm: 2 }, baris: 0.3, cepat: 1.95 },
      { n: 62, jeda: [0.5, 0.88], isi: { jalan: 4, terbang: 4, helm: 3 }, baris: 0.35, cepat: 2.15 },
    ],
  },
  {
    id: 'mandi', no: 3, nama: 'Kamar Mandi', baru: 'Pantulan licin dan nyamuk',
    ket: 'Yang diincar bukan makanan. Lebih parah.',
    barang: ['sabun', 'sikat', 'sampo', 'bebek'], sebut: 'alat mandi',
    bintang3: { jenis: 'beruntun', n: 3, teks: 'Kena 3 sekaligus dalam satu lemparan' },
    rintangan: 'mandi', licin: true,
    g: [
      { n: 20, jeda: [1.2, 1.8], isi: { jalan: 4, nyamuk: 2 }, baris: 0.25, cepat: 1.55 },
      { n: 40, jeda: [0.72, 1.2], isi: { jalan: 4, terbang: 2, nyamuk: 3 }, baris: 0.3, cepat: 1.85 },
      { n: 58, jeda: [0.52, 0.92], isi: { jalan: 3, terbang: 3, nyamuk: 3, helm: 1 }, baris: 0.3, cepat: 2.15 },
      { n: 76, jeda: [0.4, 0.74], isi: { jalan: 3, terbang: 3, nyamuk: 4, helm: 2 }, baris: 0.35, cepat: 2.4 },
    ],
  },
  {
    id: 'jemuran', no: 4, nama: 'Jemuran', baru: 'Angin, cucian, dan tikus',
    ket: 'Kolor Bapak dalam bahaya.',
    barang: ['kolor', 'kaoskaki', 'daster', 'sarung'], sebut: 'cucian',
    bintang3: { jenis: 'hap', n: 14, teks: 'Tangkap sandal (HAP!) 14 kali' },
    rintangan: 'jemuran', angin: true,
    g: [
      { n: 18, jeda: [1.25, 1.9], isi: { jalan: 3, terbang: 2, tikus: 1 }, baris: 0.25, cepat: 1.45 },
      { n: 34, jeda: [0.85, 1.35], isi: { jalan: 4, terbang: 3, tikus: 2 }, baris: 0.3, cepat: 1.65 },
      { n: 48, jeda: [0.66, 1.08], isi: { jalan: 3, terbang: 3, tikus: 2, nyamuk: 2 }, baris: 0.3, cepat: 1.85 },
      { n: 62, jeda: [0.52, 0.9], isi: { jalan: 3, terbang: 4, tikus: 2, nyamuk: 2, helm: 1 }, baris: 0.35, cepat: 2.05 },
    ],
  },
  {
    id: 'gelap', no: 5, nama: 'Dapur Mati Lampu', baru: 'Bos: Ratu Kecoa',
    ket: 'Lampu mati. Ada yang bermahkota di pojok sana.',
    barang: ['ayam', 'tempe', 'sayur', 'ikan'], sebut: 'lauk',
    bintang3: { jenis: 'barang', n: 4, teks: 'Menang dengan semua lauk utuh' },
    rintangan: 'gelap', gelap: true,
    g: [
      { n: 26, jeda: [1.0, 1.5], isi: { jalan: 4, terbang: 2 }, baris: 0.3, cepat: 1.75 },
      { n: 46, jeda: [0.65, 1.05], isi: { jalan: 3, terbang: 3, helm: 2 }, baris: 0.3, cepat: 2.05 },
      { n: 64, jeda: [0.48, 0.84], isi: { jalan: 3, terbang: 3, helm: 2, nyamuk: 3 }, baris: 0.35, cepat: 2.35 },
      { bos: true, n: 1, jeda: [1, 1], isi: { jalan: 1 }, cepat: 2.1 },
    ],
  },
];

// ---------- jurus ----------
// maks = berapa kali bisa diambil. lv[i] = keterangan pada tingkat ke-(i+1)
export const JURUS = {
  beranak:  { nama: 'Sandal Beranak',  warna: '#ff5d8f', maks: 3, lv: ['Pantulan pertama melahirkan 2 sandal kecil', 'Jadi 3 sandal kecil', 'Jadi 5 sandal kecil'] },
  bumerang: { nama: 'Sandal Bumerang', warna: '#ff9f1c', maks: 2, lv: ['Sandal berbelok pulang ke tangan Emak', 'Belokannya jauh lebih kuat'] },
  jumbo:    { nama: 'Sandal Jumbo',    warna: '#8e5cf7', maks: 2, lv: ['Sandal membesar dan lebih sakit', 'Makin besar, makin sakit'] },
  karet:    { nama: 'Tangan Karet',    warna: '#2ec4b6', maks: 2, lv: ['Emak menangkap dari lebih jauh', 'Lebih jauh lagi'] },
  panas:    { nama: 'Sandal Panas',    warna: '#f4422f', maks: 2, lv: ['Habis HAP!, lemparan berikutnya meledak', 'Ledakannya lebih luas'] },
  setrum:   { nama: 'Raket Nyamuk',    warna: '#3a86ff', maks: 3, lv: ['Kena satu, menyetrum 1 di dekatnya', 'Menyetrum 2 di dekatnya', 'Menyetrum 4 di dekatnya'] },
  teriak:   { nama: 'Teriakan Emak',   warna: '#e0218a', maks: 2, lv: ['Tiap 4 kali HAP!, semua serangga pusing', 'Cukup 3 kali HAP!, dan ikut terluka'] },
  mata:     { nama: 'Mata Elang',      warna: '#06a77d', maks: 1, lv: ['Garis bidik menunjukkan jalur sampai pulang'] },
  kapur:    { nama: 'Kapur Ajaib',     warna: '#5b7fff', maks: 2, lv: ['Garis kapur menghentikan 2 maling per gelombang', 'Menghentikan 4 maling per gelombang'] },
  bapak:    { nama: 'Sandal Bapak',    warna: '#7a5230', maks: 1, lv: ['Pinjam satu sandal lagi. Bapak tidak tahu'] },
  jinjit:   { nama: 'Sandal Jinjit',   warna: '#f2b705', maks: 2, lv: ['Sandal yang jatuh pulang jauh lebih cepat', 'Hampir langsung sampai'] },
  pantul:   { nama: 'Pantulan Maut',   warna: '#d62828', maks: 2, lv: ['Tiap pantulan menambah sakit dan skor', 'Tambahannya dua kali lipat'] },
};
export const URUT_JURUS = Object.keys(JURUS);

// ---------- kalimat ----------
export const KATA = {
  mulai: {
    dapur: 'Eh, kecoa! Mana sandal Emak?', tamu: 'Tamu mau datang! Awas piring Emak!',
    mandi: 'Siapa yang tidak menguras bak?!', jemuran: 'Itu kolor Bapak! Lepaskan!', gelap: 'PLN! Eh... itu apa bermahkota?',
  },
  gelombang: ['Masih ada lagi rupanya!', 'Kalian bayar kos tidak?!', 'Ini yang terakhir ya!'],
  hap: ['Sini, pulang!', 'Emak dilawan!', 'Hap! Belum tua ini tangan.', 'Pas!'],
  kena: ['Rasakan!', 'Nah!', 'Satu lagi!', 'Kena kamu!'],
  banyak: ['Sekali lempar, beres!', 'Borongan!', 'Diskon akhir tahun!'],
  curi: ['Hei! Itu punya Emak!', 'Kembalikan!', 'Maling!'],
  selamat: ['Balik lagi ke meja!', 'Nah, selamat!'],
  hilang: ['Ya Allah, hilang satu...', 'Emak masak dari subuh itu!'],
  piring: ['PIRING KESAYANGAN EMAK!', 'Itu piring hadiah nikahan!'],
  tv: ['TV-NYA! Sinetron Emak!', 'Cicilannya belum lunas!'],
  bapak: ['Bapak: "HEH?! Siapa?!"', 'Bapak: "Gempa?!"'],
  cermin: ['Tujuh tahun sial, Mak!', 'Cerminnya!'],
  gatal: ['Aduh, gatal!', 'Digigit nyamuk!'],
  teriak: ['HEEEEEH!!!'],
  angin: ['Anginnya pindah!'],
  ratu: ['Ratu: "Dapur ini milikku."', 'Ratu: "Rakyatku, serbu!"'],
  ratuMarah: ['Ratu: "MAHKOTAKU!"'],
};
export const KOMENTAR_KALAH = {
  dapur: ['Empat piring lauk. Kecoanya makan lebih enak daripada saya.', 'Kecoanya jalan kaki, Mak. Jalan kaki.', 'Saya mau bantu, tapi sedang duduk.'],
  tamu: ['Tamunya datang. Suguhannya sudah pergi duluan.', 'Nastar habis sebelum Lebaran. Tradisi tetap terjaga.', 'Bapak masih tidur. Itu bakat.'],
  mandi: ['Sekarang kecoanya lebih wangi daripada penghuni kos.', 'Bebek karetnya diculik. Saya kenal bebek itu.', 'Nyamuknya kenyang. Setidaknya ada yang bahagia.'],
  jemuran: ['Kolor Bapak terbang ke RT sebelah. Saya pura-pura tidak kenal.', 'Kaus kakinya hilang sebelah. Memang biasanya begitu.', 'Tikusnya pakai daster sekarang. Pas, lagi.'],
  gelap: ['Ratunya menang. Mulai besok uang kos dibayar ke dia.', 'Gelap, Mak. Saya bisa lihat, tapi tidak ditanya.', 'Dia punya mahkota. Emak punya sandal. Coba lagi.'],
};
export const KOMENTAR_MENANG = {
  3: ['Tiga bintang. Saya hampir berdiri untuk tepuk tangan.', 'Bersih. Saya jadi takut lewat depan Emak.'],
  2: ['Lumayan. Saya sudah melihat yang lebih buruk, tadi pagi.', 'Menang, tapi jangan sombong dulu.'],
  1: ['Menang tipis. Tetap menang, sih.', 'Dapurnya selamat. Harga dirinya nyaris.'],
};
export const KOMENTAR_TAMAT = 'Ratunya kabur tanpa mahkota. Gang ini aman, sampai ada yang lupa menutup tudung saji.';
export const TIPS = [
  'Tembakan lurus selalu pulang ke tangan.',
  'Cari sudut yang memantul pulang. Titik hijau berarti HAP!',
  'Maling yang kabur masih bisa kena. Barangnya balik ke meja.',
  'Dua sandal, dua lemparan. Jangan habiskan sekaligus.',
];
