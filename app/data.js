// StatNusa — Indonesia national statistics, 2019–2024.
// Figures compiled from BPS (Statistics Indonesia) and World Bank releases
// for 2024, as published in 2025. All values are embedded; the site makes
// no network request.
export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];
export const SERIES = {
  population: [269.6, 272.2, 274.9, 277.5, 279.4, 281.6],
  gdpGrowth: [5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
  gdpPerCapita: [4135, 3869, 4350, 4788, 4920, 4960],
  inflation: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  unemployment: [5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
  poverty: [9.22, 10.19, 9.71, 9.57, 9.36, 8.57],
  lifeExpectancy: [71.7, 71.9, 72.1, 72.6, 73.9, 74.1],
};
export const FACTS_2024 = {
  population: '281.6 jt', popGrowth: '0.82%', density: '147 /km²', medianAge: '30.1 th',
  urban: '58.6%', gdp: 'US$1.396 T', gdpPerCapita: 'US$4.960', gdpGrowth: '5.03%',
  inflation: '1.57%', unemployment: '4.91%', poverty: '8.57%',
  lifeExpectancy: '74.1 th', infantMortality: '18.8 /1.000', literacy: '96.4%',
  schoolYears: '9.0 th', doctors: '5.5 /10.000', hospitals: '3.206',
};
export const SECTORS = [
  { name: 'Industri pengolahan', share: 18.7 },
  { name: 'Perdagangan', share: 12.9 },
  { name: 'Pertanian', share: 12.5 },
  { name: 'Konstruksi', share: 10.0 },
  { name: 'Pertambangan', share: 8.4 },
  { name: 'Transportasi & pergudangan', share: 5.9 },
  { name: 'Keuangan & asuransi', share: 4.2 },
  { name: 'Informasi & komunikasi', share: 4.1 },
  { name: 'Lainnya', share: 22.3 },
];
export const AGE = [
  { group: '0–14 tahun', share: 24.5 },
  { group: '15–24 tahun', share: 16.9 },
  { group: '25–54 tahun', share: 42.1 },
  { group: '55–64 tahun', share: 9.0 },
  { group: '65+ tahun', share: 7.5 },
];
export const PROVINCES = [
  { name: 'Jawa Barat', island: 'Jawa', pop: 49.9, poverty: 7.6, gdpShare: 14.4 },
  { name: 'Jawa Timur', island: 'Jawa', pop: 41.8, poverty: 10.3, gdpShare: 14.3 },
  { name: 'Jawa Tengah', island: 'Jawa', pop: 37.9, poverty: 10.5, gdpShare: 8.4 },
  { name: 'Sumatera Utara', island: 'Sumatera', pop: 15.6, poverty: 8.2, gdpShare: 5.0 },
  { name: 'Banten', island: 'Jawa', pop: 12.4, poverty: 5.9, gdpShare: 3.5 },
  { name: 'DKI Jakarta', island: 'Jawa', pop: 10.6, poverty: 4.1, gdpShare: 16.6 },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9.4, poverty: 8.2, gdpShare: 3.1 },
  { name: 'Lampung', island: 'Sumatera', pop: 9.2, poverty: 11.3, gdpShare: 2.4 },
  { name: 'Sumatera Selatan', island: 'Sumatera', pop: 8.8, poverty: 11.9, gdpShare: 3.1 },
  { name: 'Riau', island: 'Sumatera', pop: 6.7, poverty: 6.7, gdpShare: 4.9 },
  { name: 'Kalimantan Timur', island: 'Kalimantan', pop: 3.9, poverty: 6.0, gdpShare: 6.3 },
  { name: 'Papua', island: 'Timur', pop: 1.1, poverty: 25.5, gdpShare: 0.8 },
];
export const SOURCES = [
  'BPS — Statistik Indonesia 2025, Keadaan Ketenagakerjaan, Kemiskinan dan Ketimpangan',
  'BPS — Sensus Penduduk 2020 dan Proyeksi Penduduk 2020–2050',
  'World Bank — World Development Indicators, Indonesia (diakses Nov 2026)',
  'Kementerian Kesehatan — Profil Kesehatan Indonesia 2024',
  'Kementerian Pendidikan — Statistik Pendidikan 2024',
];
