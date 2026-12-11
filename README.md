# Rimba Biru — CPNS Kemenhut Prep

Website statis untuk menghimpun materi dan tautan persiapan CPNS Kementerian Kehutanan, dengan fokus:
- Pengendali Ekosistem Hutan (PEH) Ahli Pertama
- Penyuluh Kehutanan Ahli Pertama

## Cara menjalankan
1. Ekstrak seluruh file ZIP.
2. Buat repository baru di GitHub, misalnya `rimba-biru-cpns`.
3. Upload `index.html`, `style.css`, `script.js`, `README.md`, dan folder `docs/`.
4. Buka **Settings → Pages**.
5. Pada **Build and deployment**, pilih `Deploy from a branch`.
6. Pilih branch `main` dan folder `/ (root)`, lalu Save.
7. Tunggu proses deployment; GitHub akan menampilkan URL website.

## Menambahkan tautan soal dan materi
Buka `script.js`, lalu isi URL di objek `resourceLinks`:
```js
const resourceLinks = {
  tiu: "https://contoh-link-tiu.id",
  twk: "https://contoh-link-twk.id",
  tkp: "https://contoh-link-tkp.id",
  tryout: "https://contoh-link-tryout.id",
  kehutanan: "https://contoh-materi-kehutanan.id",
  penyuluhan: "https://contoh-materi-penyuluhan.id",
  regulasi: "https://contoh-regulasi.id",
  video: "https://youtube.com/"
};
```
Satu kartu saat ini mengarah ke satu URL. Jika ingin banyak tautan per kategori, buat halaman Markdown tersendiri atau ubah `resourceLinks` menjadi array.

## Dokumen sumber
Simpan dokumen PDF asli di folder `docs/`:
- Pengumuman Pengadaan CPNS Kementerian Kehutanan TA 2026
- Lampiran rincian formasi dan kualifikasi pendidikan
- Analisis Prioritas Formasi CPNS Kemenhut 2026

## Struktur
```text
rimba-biru-cpns/
├── index.html
├── style.css
├── script.js
├── README.md
└── docs/
    └── (letakkan PDF resmi dan analisis di sini)
```

## Catatan akurasi
- Lima prioritas formasi pada website berasal dari dokumen analisis shortlist pribadi, bukan rekomendasi resmi instansi.
- Angka kuota shortlist tidak menunjukkan jumlah pesaing atau probabilitas lolos.
- Rentang penghasilan yang dicantumkan dalam pengumuman bukan jaminan gaji pokok atau take-home pay CPNS.
- Estimasi biaya hidup adalah asumsi perencanaan, bukan survei harga resmi.
- Periksa ulang jadwal, kualifikasi program studi, IPK, akreditasi, dan dokumen pada portal resmi sebelum mendaftar.

## Sumber resmi yang ditautkan
- https://sscasn.bkn.go.id/
- https://www.menlhk.go.id/
- https://jdih.menlhk.go.id/
- https://www.bkn.go.id/


## Menambahkan banyak tautan dalam satu kategori

Buka `script.js`, lalu cari bagian `const resourceLinks`. Setiap kategori berisi daftar objek dengan tiga properti: `title`, `description`, dan `url`. Kamu dapat menambahkan sumber sebanyak yang diperlukan dengan menyalin pola berikut ke dalam array kategori yang sesuai:

```js
{
  title: "Nama platform atau materi",
  description: "Keterangan singkat tentang sumber ini.",
  url: "https://alamat-sumber.com"
}
```

Pisahkan setiap objek dengan koma. Contohnya, kategori `tryout` dapat berisi banyak website tryout sekaligus. Setelah mengedit, klik **Commit changes** di GitHub. Halaman kategori akan menampilkan daftar tautan, kolom pencarian, dan penanda untuk tautan yang belum diisi.
