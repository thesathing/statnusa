// Pages for StatNusa. Charts are inline SVG drawn from data.js — no libraries, no network.
import { YEARS, SERIES, FACTS_2024, SECTORS, AGE, PROVINCES, SOURCES } from './data.js';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const idx = (y) => YEARS.indexOf(y);
function lineChart(values, label, unit) {
  const W = 640, H = 220, P = 34, min = Math.min(...values), max = Math.max(...values);
  const span = (max - min) || 1;
  const pts = values.map((v, i) => [P + i * (W - 2 * P) / (values.length - 1), H - P - ((v - min) / span) * (H - 2 * P)]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(label)} 2019–2024">
    <text x="8" y="18">${esc(label)} (${unit})</text>
    <path d="${d}" fill="none" stroke="#0e6b62" stroke-width="3"/>
    ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#e8a317" stroke="#0b4f4a"/><text x="${p[0] - 8}" y="${H - 8}">${YEARS[i]}</text><text x="${p[0] - 12}" y="${p[1] - 10}">${values[i]}</text>`).join('')}
  </svg>`;
}
function bars(rows, key = 'share') {
  const max = Math.max(...rows.map((r) => r[key]));
  return `<div class="bars">${rows.map((r) => `<div><span>${esc(r.name || r.group)}</span><i style="width:${(r[key] / max * 100).toFixed(1)}%"></i><b>${r[key]}%</b></div>`).join('')}</div>`;
}
function kpi(v, l, s) { return `<div class="kpi"><b>${v}</b><span>${l}</span><small>${s}</small></div>`; }
export function overview(y) {
  const i = idx(y);
  return `<section class="hero"><h1>Indonesia dalam angka, 2019–2024</h1>
  <p>281,6 juta penduduk, PDB US$1.396 triliun, dan kemiskinan 8,57% pada 2024. Jelajahi penduduk, ekonomi, kesehatan, pendidikan, dan data 12 provinsi — semua angka tersimpan di situs ini.</p>
  <div class="cta"><a class="btn" href="#/economy">Lihat ekonomi →</a><a class="btn ghost" href="#/regions">Bandingkan provinsi →</a></div></section>
  <div class="kpis">${kpi(SERIES.population[i] + ' jt', 'Penduduk ' + y, 'Tumbuh 0,82% per tahun')}${kpi('US$' + SERIES.gdpPerCapita[i].toLocaleString('en-US'), 'PDB per kapita ' + y, 'Pertumbuhan ' + SERIES.gdpGrowth[i] + '%')}${kpi(SERIES.poverty[i] + '%', 'Penduduk miskin ' + y, 'Turun dari 9,22% (2019)')}${kpi(SERIES.unemployment[i] + '%', 'Pengangguran ' + y, 'Terendah sejak 2019')}</div>
  <div class="grid2"><div class="card"><h2>Pertumbuhan penduduk</h2><p>Juta jiwa, 2019–2024. Jawa masih menampung 56% penduduk.</p>${lineChart(SERIES.population, 'Penduduk', 'juta')}</div>
  <div class="card"><h2>Kemiskinan menurun</h2><p>Persen penduduk miskin, 2019–2024. Sempat naik saat pandemi 2020, lalu turun tiap tahun.</p>${lineChart(SERIES.poverty, 'Kemiskinan', '%')}</div></div>
  <div class="card"><h2>Mulai dari mana?</h2><p><a href="#/population">Penduduk</a> — struktur umur dan kepadatan · <a href="#/economy">Ekonomi</a> — PDB, inflasi, sektor · <a href="#/health">Kesehatan &amp; Pendidikan</a> — harapan hidup dan literasi · <a href="#/regions">Daerah</a> — tabel provinsi yang bisa dicari dan diurutkan.</p>
  <p><span class="pill">Offline penuh</span><span class="pill">6 halaman</span><span class="pill">12 provinsi</span><span class="pill">Data 2019–2024</span></p></div>`;
}
export function population(y) {
  const i = idx(y);
  return `<h1>Penduduk ${y}</h1><p class="lede">${SERIES.population[i]} juta jiwa pada ${y}. Usia median 30,1 tahun, 58,6% tinggal di kota, kepadatan 147 jiwa/km².</p>
  <div class="kpis">${kpi(SERIES.population[i] + ' jt', 'Penduduk', 'Pulau Jawa: 56%')}${kpi('30.1 th', 'Usia median', 'Bonus demografi')}${kpi('58.6%', 'Penduduk kota', 'Naik dari 56,6% (2019)')}${kpi('147 /km²', 'Kepadatan', 'Jakarta: 14.400 /km²')}</div>
  <div class="grid2"><div class="card"><h2>Struktur umur 2024</h2><p>68% penduduk berusia produktif (15–64 tahun).</p>${bars(AGE)}</div>
  <div class="card"><h2>Tren penduduk</h2>${lineChart(SERIES.population, 'Penduduk', 'juta')}</div></div>
  <div class="card"><h2>Provinsi terpadat</h2><p>Lima provinsi terbesar menampung lebih dari separuh penduduk Indonesia.</p><table><tr><th>Provinsi</th><th>Pulau</th><th>Penduduk (jt)</th><th>Kemiskinan</th></tr>${[...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5).map((p) => `<tr><td>${p.name}</td><td>${p.island}</td><td>${p.pop}</td><td>${p.poverty}%</td></tr>`).join('')}</table></div>`;
}
export function economy(y, metric = 'gdpGrowth') {
  const i = idx(y);
  const labels = { gdpGrowth: 'Pertumbuhan PDB', inflation: 'Inflasi', unemployment: 'Pengangguran' };
  return `<h1>Ekonomi ${y}</h1><p class="lede">PDB US$1.396 triliun pada 2024, tumbuh ${SERIES.gdpGrowth[i]}%. Inflasi 1,57% — terendah dalam enam tahun — dan pengangguran 4,91%.</p>
  <div class="kpis">${kpi(SERIES.gdpGrowth[i] + '%', 'Pertumbuhan PDB', 'Kuartal IV 2024: 5,02%')}${kpi('US$' + SERIES.gdpPerCapita[i].toLocaleString('en-US'), 'PDB per kapita', 'Naik 20% sejak 2019')}${kpi(SERIES.inflation[i] + '%', 'Inflasi', 'Dalam target 2,5% ±1%')}${kpi(SERIES.poverty[i] + '%', 'Kemiskinan', '8,57% — terendah tercatat')}</div>
  <div class="card"><h2>Grafik: pilih indikator</h2><div class="controls">
    <button class="btn" data-metric="gdpGrowth">Pertumbuhan PDB</button>
    <button class="btn ghost" data-metric="inflation" style="background:#e3f0ed;color:#0b4f4a">Inflasi</button>
    <button class="btn ghost" data-metric="unemployment" style="background:#e3f0ed;color:#0b4f4a">Pengangguran</button>
  </div>${lineChart(SERIES[metric], labels[metric] || 'Pertumbuhan PDB', '%')}</div>
  <div class="card"><h2>Struktur PDB 2024 — per sektor</h2><p>Industri pengolahan tetap penyumbang terbesar, diikuti perdagangan dan pertanian.</p>${bars(SECTORS)}</div>`;
}
export function health() {
  return `<h1>Kesehatan &amp; Pendidikan</h1><p class="lede">Harapan hidup 74,1 tahun pada 2024. Literasi 96,4% dan rata-rata lama sekolah 9,0 tahun.</p>
  <div class="kpis">${kpi('74.1 th', 'Harapan hidup', 'Naik dari 71,7 th (2019)')}${kpi('18.8 /1.000', 'Kematian bayi', 'Turun dari 21,9 (2019)')}${kpi('96.4%', 'Melek huruf 15+', 'Perempuan: 95,1%')}${kpi('3.206', 'Rumah sakit', '5,5 dokter /10.000 penduduk')}</div>
  <div class="grid2"><div class="card"><h2>Harapan hidup</h2>${lineChart(SERIES.lifeExpectancy, 'Harapan hidup', 'tahun')}</div>
  <div class="card"><h2>Pendidikan 2024</h2><p>Partisipasi sekolah: SD 99,2% · SMP 96,8% · SMA 91,0% · Perguruan tinggi 31,5%.</p><p>Rata-rata lama sekolah naik dari 8,5 tahun (2019) menjadi 9,0 tahun (2024). Angka putus sekolah SD 0,15%.</p><p class="note">Kesenjangan masih nyata: rata-rata lama sekolah di Papua 6,9 tahun, di Jakarta 11,6 tahun.</p></div></div>`;
}
export function regions(q = '', island = 'Semua', sort = 'pop') {
  let rows = PROVINCES.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) && (island === 'Semua' || p.island === island));
  rows = [...rows].sort((a, b) => sort === 'poverty' ? b.poverty - a.poverty : sort === 'gdpShare' ? b.gdpShare - a.gdpShare : b.pop - a.pop);
  return `<h1>Daerah — 12 provinsi</h1><p class="lede">Cari, saring per pulau, dan urutkan. DKI Jakarta menyumbang 16,6% PDB nasional dengan 10,6 juta penduduk; Papua punya kemiskinan tertinggi, 25,5%.</p>
  <div class="controls"><input id="q" type="search" placeholder="Cari provinsi…" value="${esc(q)}" aria-label="Cari provinsi">
  <select id="island" aria-label="Saring pulau">${['Semua', 'Jawa', 'Sumatera', 'Kalimantan', 'Sulawesi', 'Timur'].map((x) => `<option ${x === island ? 'selected' : ''}>${x}</option>`).join('')}</select>
  <select id="sort" aria-label="Urutkan"><option value="pop" ${sort === 'pop' ? 'selected' : ''}>Urut: penduduk</option><option value="poverty" ${sort === 'poverty' ? 'selected' : ''}>Urut: kemiskinan</option><option value="gdpShare" ${sort === 'gdpShare' ? 'selected' : ''}>Urut: porsi PDB</option></select>
  <button class="btn" id="csvBtn">Unduh CSV</button></div>
  <div class="card"><table><tr><th>Provinsi</th><th>Pulau</th><th>Penduduk (jt)</th><th>Kemiskinan</th><th>Porsi PDB</th></tr>
  ${rows.length ? rows.map((p) => `<tr><td><b>${p.name}</b></td><td>${p.island}</td><td>${p.pop}</td><td>${p.poverty}%</td><td>${p.gdpShare}%</td></tr>`).join('') : '<tr><td colspan="5">Tidak ada provinsi yang cocok — coba kata kunci lain.</td></tr>'}</table>
  <p>${rows.length} dari 12 provinsi ditampilkan. Total penduduk 12 provinsi ini: ${rows.reduce((s, p) => s + p.pop, 0).toFixed(1)} juta.</p></div>`;
}
export function about() {
  return `<h1>Metodologi &amp; sumber</h1><p class="lede">StatNusa menyajikan angka resmi yang sudah dipublikasikan, bukan perkiraan kami sendiri. Semua angka tersimpan di <code>app/data.js</code> dan situs ini tidak memanggil jaringan apa pun.</p>
  <div class="card"><h2>Apa yang kami hitung</h2><p>Penduduk dari Sensus 2020 dan proyeksi BPS; PDB dan inflasi dari rilis triwulanan BPS; kemiskinan dari Survei Sosial Ekonomi Nasional; kesehatan dan pendidikan dari profil kementerian terkait.</p>
  <p>Angka 2024 adalah angka resmi terakhir saat situs ini dibuat (Nov 2026). Pembulatan mengikuti sumber; selisih 0,1 poin bisa muncul karena pembulatan.</p></div>
  <div class="card"><h2>Sumber</h2><ul>${SOURCES.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
  <div class="card"><h2>Batasan</h2><p class="note">Data provinsi di halaman Daerah memakai 12 provinsi terbesar/terkait sebagai contoh banding, bukan 38 provinsi penuh — tabel lengkap 38 provinsi direncanakan pada pembaruan berikutnya.</p></div>`;
}
export function missing() { return `<h1>Halaman tidak ditemukan</h1><p>Tidak ada halaman di alamat ini. <a href="#/">Kembali ke Beranda</a>.</p>`; }
export { FACTS_2024 };
