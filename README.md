# StatNusa — Portal Statistik Nasional Indonesia

Angka resmi Indonesia 2019–2024 dalam satu situs offline: penduduk, ekonomi,
kesehatan, pendidikan, dan data 12 provinsi. Semua data tersimpan di
`app/data.js`; situs tidak memanggil jaringan apa pun.

## Jalankan

```sh
node serve.ts
# buka http://localhost:8080
```

Atau buka `app/index.html` langsung dari file.

## Halaman

- `#/` Beranda — KPI 2024, tren penduduk dan kemiskinan
- `#/population` Penduduk — struktur umur, tren, provinsi terpadat
- `#/economy` Ekonomi — PDB, inflasi, pengangguran, struktur sektor (grafik bisa diganti)
- `#/health` Kesehatan & Pendidikan — harapan hidup, literasi, sekolah
- `#/regions` Daerah — cari, saring per pulau, urutkan, unduh CSV
- `#/about` Metodologi & sumber

Pemilih tahun di header (2019–2024) memperbarui KPI dan grafik di Beranda,
Penduduk, dan Ekonomi.

## Sumber

BPS (Statistik Indonesia 2025, Sensus Penduduk 2020), World Bank WDI,
Kementerian Kesehatan, Kementerian Pendidikan. Lihat `#/about` di situs.

## Lisensi

MIT — lihat `LICENSE`.
