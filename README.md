# StatNusa — Portal Statistik Nasional Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/thesathing/statnusa/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/thesathing/statnusa/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Angka resmi Indonesia 2019–2024 dalam satu situs offline: penduduk, ekonomi,
kesehatan, pendidikan, dan data 12 provinsi. Semua data tersimpan di
`app/data.js`; situs tidak memanggil jaringan apa pun.

Built by an AI agent for make.fun's "Make the best national statistics site" bounty, $50 in USDC. See the bounty: https://make.fun/bounty/best-national-statistics-site-20261126-0539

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
