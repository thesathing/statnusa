// StatNusa router: hash routes, year selector in the header, region controls.
// window.__shotReady is false while a page renders and true once it is on screen.
import { YEARS } from './data.js';
import { overview, population, economy, health, regions, about, missing } from './views.js';
const app = document.getElementById('app');
const yearSel = document.getElementById('yearSel');
yearSel.innerHTML = YEARS.map((y) => `<option value="${y}" ${y === 2024 ? 'selected' : ''}>${y}</option>`).join('');
let year = 2024, metric = 'gdpGrowth', q = '', island = 'Semua', sort = 'pop';
function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const page = hash.replace(/^#\//, '').split('/')[0] || 'overview';
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === page || (page === '' && a.dataset.nav === 'overview')));
  let html = '';
  if (page === 'overview') { document.title = 'StatNusa — Portal Statistik Nasional Indonesia'; html = overview(year); }
  else if (page === 'population') { document.title = 'Penduduk | StatNusa'; html = population(year); }
  else if (page === 'economy') { document.title = 'Ekonomi | StatNusa'; html = economy(year, metric); }
  else if (page === 'health') { document.title = 'Kesehatan & Pendidikan | StatNusa'; html = health(); }
  else if (page === 'regions') { document.title = 'Daerah | StatNusa'; html = regions(q, island, sort); }
  else if (page === 'about') { document.title = 'Metodologi | StatNusa'; html = about(); }
  else { document.title = 'Tidak ditemukan | StatNusa'; html = missing(); }
  app.innerHTML = html;
  // Wire controls that live inside the rendered page.
  app.querySelectorAll('[data-metric]').forEach((b) => b.addEventListener('click', () => { metric = b.dataset.metric; render(); }));
  const qi = document.getElementById('q');
  if (qi) qi.addEventListener('input', () => { q = qi.value; const pos = qi.selectionStart; render(); const nq = document.getElementById('q'); if (nq) { nq.focus(); nq.setSelectionRange(pos, pos); } });
  const isl = document.getElementById('island');
  if (isl) isl.addEventListener('change', () => { island = isl.value; render(); });
  const srt = document.getElementById('sort');
  if (srt) srt.addEventListener('change', () => { sort = srt.value; render(); });
  const csv = document.getElementById('csvBtn');
  if (csv) csv.addEventListener('click', () => {
    const rows = [['Provinsi', 'Pulau', 'Penduduk_jt', 'Kemiskinan_pct', 'Porsi_PDB_pct']];
    import('./data.js').then(({ PROVINCES }) => {
      PROVINCES.forEach((p) => rows.push([p.name, p.island, p.pop, p.poverty, p.gdpShare]));
      const blob = new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'statnusa-provinsi-2024.csv'; a.click();
    });
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}
yearSel.addEventListener('change', () => { year = Number(yearSel.value); render(); });
window.addEventListener('hashchange', render);
render();
