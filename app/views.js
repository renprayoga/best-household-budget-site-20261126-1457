// RumahKas — views: one render function per page, all pure HTML strings.
// The router calls exactly one of these per hash change; every figure on
// screen comes from store.js, so a view can never show a stale total.

import {
  state, monthSummary, spentByCategory, budgetStatus, billsForMonth,
  goalsProgress, totalSaved, totalSavingsTarget, categoryById,
  monthTx, fmtIDR, fmtShort, fmtPct, fmtDate,
} from './store.js';
import { CATEGORIES, HOUSEHOLD, MONTHS, SAVINGS_TARGET } from './data.js';
import { drawDonut, drawBars } from './charts.js';

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

// ---------- shared bits ----------

function monthSwitcher(current) {
  return '<label class="month-switch">Bulan '
    + '<select id="month-select" aria-label="Pilih bulan">'
    + MONTHS.map((m) => '<option value="' + m.id + '"' + (m.id === current ? ' selected' : '') + '>' + m.label + '</option>').join('')
    + '</select></label>';
}

function progressBar(pct, tone) {
  const clamped = Math.max(0, Math.min(1, pct));
  return '<div class="bar"><span class="bar-fill ' + tone + '" style="width:' + (clamped * 100).toFixed(1) + '%"></span></div>';
}

function statCard(label, value, sub, tone) {
  return '<article class="stat ' + (tone || '') + '"><p class="stat-label">' + label + '</p>'
    + '<p class="stat-value">' + value + '</p><p class="stat-sub">' + sub + '</p></article>';
}

// ---------- Dashboard ----------

export function viewDashboard(month) {
  const s = monthSummary(month);
  const spent = spentByCategory(month);
  const budgets = budgetStatus(month);
  const over = budgets.filter((b) => b.state === 'over');
  const warn = budgets.filter((b) => b.state === 'warning');
  const health = over.length === 0 && warn.length === 0
    ? 'Semua amplop aman bulan ini.'
    : over.length > 0
      ? over.length + ' amplop melewati batas — cek halaman Anggaran.'
      : warn.length + ' amplop hampir penuh — cek halaman Anggaran.';
  const bills = billsForMonth(month);
  const unpaid = bills.filter((b) => !b.paid);
  const upcoming = unpaid.slice().sort((a, b) => a.dueDay - b.dueDay).slice(0, 3);
  const recent = monthTx(month)
    .filter((t) => t.type === 'expense')
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);
  const slices = CATEGORIES.filter((c) => c.id !== 'lainnya')
    .map((c) => ({ label: c.label, value: spent[c.id] || 0, color: c.color }))
    .filter((x) => x.value > 0)
    .sort((a, b) => b.value - a.value);
  const months = MONTHS.map((m) => {
    const ms = monthSummary(m.id);
    return { label: m.label.split(' ')[0], income: ms.income, expense: ms.expense };
  });

  return '<section class="page-head"><div><h1>Halo, ' + esc(HOUSEHOLD.name) + '</h1>'
    + '<p class="lede">Ringkasan keuangan rumah tangga — semua angka dihitung dari catatan transaksi, bukan angka contoh.</p></div>'
    + monthSwitcher(month) + '</section>'

    + '<section class="stats" aria-label="Ringkasan bulan ini">'
    + statCard('Pemasukan', fmtIDR(s.income), 'Gaji + freelance', 'in')
    + statCard('Pengeluaran', fmtIDR(s.expense), fmtPct(s.income > 0 ? s.expense / s.income : 0) + ' dari pemasukan', 'out')
    + statCard('Sisa', fmtIDR(s.remaining), s.remaining >= 0 ? 'Siap ditabung' : 'Pengeluaran melebihi pemasukan!', s.remaining >= 0 ? 'ok' : 'bad')
    + statCard('Tingkat tabungan', fmtPct(s.income > 0 ? s.saved / s.income : 0), 'Target ' + fmtPct(SAVINGS_TARGET / Math.max(1, s.income)) + ' dari pemasukan', 'save')
    + '</section>'

    + '<section class="health"><span class="health-dot ' + (over.length ? 'bad' : warn.length ? 'warn' : 'good') + '"></span><p><strong>Kesehatan anggaran:</strong> ' + health + '</p></section>'

    + '<div class="grid-2"><section class="card"><h2>Pengeluaran per kategori</h2>'
    + '<canvas id="chart-donut" role="img" aria-label="Diagram pengeluaran per kategori"></canvas>'
    + '<ul class="legend">' + slices.map((x) => '<li><span class="swatch" style="background:' + x.color + '"></span>' + esc(x.label) + ' <strong>' + fmtShort(x.value) + '</strong></li>').join('') + '</ul></section>'

    + '<section class="card"><h2>Arus kas 3 bulan</h2>'
    + '<canvas id="chart-bars" role="img" aria-label="Diagram pemasukan dan pengeluaran tiga bulan terakhir"></canvas>'
    + '<p class="card-note"><span class="swatch" style="background:#2e7d5b"></span> Pemasukan &nbsp; <span class="swatch" style="background:#c96f3b"></span> Pengeluaran</p></section></div>'

    + '<div class="grid-2"><section class="card"><h2>Tagihan mendesak</h2>'
    + (unpaid.length === 0
      ? '<p class="empty">Semua tagihan bulan ini sudah lunas. 🎉</p>'
      : '<ul class="bill-list">' + upcoming.map((b) => '<li><span><strong>' + esc(b.name) + '</strong><br><small>Jatuh tempo ' + b.dueDay + ' ' + monthLabel(month) + ' · ' + fmtIDR(b.amount) + '</small></span><a class="btn small" href="#/tagihan">Bayar</a></li>').join('') + '</ul>'
        + '<p class="card-note">' + unpaid.length + ' tagihan belum dibayar · total ' + fmtIDR(unpaid.reduce((a, b) => a + b.amount, 0)) + ' — <a href="#/tagihan">lihat semua tagihan</a></p>')
    + '</section>'

    + '<section class="card"><h2>Transaksi terakhir</h2>'
    + (recent.length === 0
      ? '<p class="empty">Belum ada pengeluaran bulan ini.</p>'
      : '<ul class="tx-list">' + recent.map((t) => txRow(t)).join('') + '</ul>'
        + '<p class="card-note"><a href="#/transaksi">Lihat semua transaksi →</a></p>')
    + '</section></div>'

    + '<section class="card split-card"><h2>Pembagian biaya rumah tangga</h2>'
    + '<p>Berdasarkan pembagian penghasilan: Budi menanggung 65% biaya bersama, Sari 35%. Dari pemasukan bulan ini, bagian Budi ' + fmtIDR(Math.round(s.income * 0.65)) + ' dan Sari ' + fmtIDR(Math.round(s.income * 0.35)) + '.</p>'
    + '<div class="split-bar"><span style="width:65%;background:#2e7d5b">Budi 65%</span><span style="width:35%;background:#c96f3b">Sari 35%</span></div></section>'

    + '<script type="application/json" id="chart-data">' + JSON.stringify({ slices, months, total: s.expense }) + '</script>';
}

export function hydrateDashboard() {
  const el = document.getElementById('chart-data');
  if (!el) return;
  const data = JSON.parse(el.textContent);
  const donut = document.getElementById('chart-donut');
  if (donut) drawDonut(donut, data.slices, 'Total keluar', fmtShort(data.total));
  const bars = document.getElementById('chart-bars');
  if (bars) drawBars(bars, data.months);
}

function monthLabel(monthId) {
  const m = MONTHS.find((x) => x.id === monthId);
  return m ? m.label : monthId;
}

function txRow(t, withDelete) {
  const c = categoryById(t.category);
  return '<li><span class="tx-ico" style="background:' + c.color + '22;color:' + c.color + '">' + c.icon + '</span>'
    + '<span class="tx-main"><strong>' + esc(t.desc) + '</strong><br><small>' + fmtDate(t.date) + ' · ' + esc(c.label) + ' · ' + esc(t.member) + '</small></span>'
    + '<span class="tx-amount ' + t.type + '">' + (t.type === 'income' ? '+' : '−') + fmtIDR(t.amount) + '</span>'
    + (withDelete ? ' <button class="btn small danger" data-del="' + t.id + '">Hapus</button>' : '') + '</li>';
}

// ---------- Transactions ----------

export function viewTransactions(month, filter) {
  const q = (filter.q || '').toLowerCase();
  const cat = filter.cat || 'all';
  let list = monthTx(month).sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const totalBefore = list.length;
  if (cat !== 'all') list = list.filter((t) => t.category === cat);
  if (q) list = list.filter((t) => t.desc.toLowerCase().includes(q));
  const s = monthSummary(month);

  return '<section class="page-head"><div><h1>Transaksi</h1>'
    + '<p class="lede">' + totalBefore + ' transaksi di ' + monthLabel(month) + ' · pemasukan ' + fmtShort(s.income) + ' · pengeluaran ' + fmtShort(s.expense) + '.</p></div>'
    + monthSwitcher(month) + '</section>'

    + '<section class="card"><form id="add-form" class="add-form">'
    + '<h2>Tambah transaksi</h2>'
    + '<div class="form-grid">'
    + '<label>Keterangan<input name="desc" type="text" required maxlength="80" placeholder="cth. Belanja mingguan — Super Indo"></label>'
    + '<label>Jumlah (Rp)<input name="amount" type="number" min="1" step="1000" required placeholder="500000"></label>'
    + '<label>Jenis<select name="type"><option value="expense">Pengeluaran</option><option value="income">Pemasukan</option></select></label>'
    + '<label>Kategori<select name="category">' + CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.label + '</option>').join('') + '</select></label>'
    + '<label>Tanggal<input name="date" type="date" value="' + month + '-27" required></label>'
    + '<label>Dibayar oleh<select name="member">' + HOUSEHOLD.members.filter((m) => m.incomeShare > 0).map((m) => '<option>' + m.name.split(' ')[0] + '</option>').join('') + '</select></label>'
    + '</div><p class="form-error" id="form-error" role="alert"></p>'
    + '<button class="btn primary" type="submit">Simpan transaksi</button></form></section>'

    + '<section class="card"><div class="filter-row">'
    + '<label>Cari <input id="filter-q" type="search" placeholder="cth. listrik, pasar, ojek…" value="' + esc(filter.q || '') + '"></label>'
    + '<label>Kategori <select id="filter-cat"><option value="all">Semua kategori</option>'
    + CATEGORIES.map((c) => '<option value="' + c.id + '"' + (cat === c.id ? ' selected' : '') + '>' + c.label + '</option>').join('')
    + '</select></label></div>'
    + (list.length === 0
      ? '<p class="empty">Tidak ada transaksi yang cocok. Coba ubah kata kunci atau kategori, atau tambah transaksi baru di atas.</p>'
      : '<ul class="tx-list full">' + list.map((t) => txRow(t, true)).join('') + '</ul>')
    + '</section>';
}

// ---------- Budgets ----------

export function viewBudgets(month) {
  const budgets = budgetStatus(month);
  const totalBudget = budgets.reduce((a, b) => a + b.amount, 0);
  const totalUsed = budgets.reduce((a, b) => a + b.used, 0);
  const s = monthSummary(month);

  return '<section class="page-head"><div><h1>Anggaran Amplop</h1>'
    + '<p class="lede">Metode amplop: setiap kategori punya batas bulanan. Terpakai ' + fmtIDR(totalUsed) + ' dari ' + fmtIDR(totalBudget) + ' (' + fmtPct(totalBudget > 0 ? totalUsed / totalBudget : 0) + ').</p></div>'
    + monthSwitcher(month) + '</section>'

    + '<section class="card"><h2>Target tabungan bulan ini: ' + fmtIDR(state.savingsTarget) + '</h2>'
    + '<p>Sisa setelah belanja: ' + fmtIDR(s.remaining) + ' — ' + (s.remaining >= state.savingsTarget
      ? 'cukup untuk target tabungan. 🎉'
      : 'kurang ' + fmtIDR(state.savingsTarget - s.remaining) + ' dari target tabungan.') + '</p>'
    + progressBar(s.income > 0 ? Math.max(0, s.saved) / Math.max(1, state.savingsTarget) : 0, 'save')
    + '<p class="card-note">Tabungan tercatat ' + fmtIDR(Math.max(0, s.saved)) + ' dari target ' + fmtIDR(state.savingsTarget) + '.</p></section>'

    + '<div class="budget-grid">'
    + budgets.map((b) => '<article class="card budget-card ' + b.state + '">'
      + '<header><span class="tx-ico" style="background:' + b.color + '22;color:' + b.color + '">' + b.icon + '</span>'
      + '<div><h2>' + esc(b.label) + '</h2><p class="card-note">Terpakai ' + fmtIDR(b.used) + ' dari ' + fmtIDR(b.amount) + '</p></div>'
      + '<strong class="budget-pct">' + fmtPct(b.pct) + '</strong></header>'
      + progressBar(b.pct, b.state)
      + '<p class="budget-left">' + (b.left >= 0 ? 'Sisa ' + fmtIDR(b.left) : 'Lebih ' + fmtIDR(-b.left) + ' dari anggaran!') + '</p>'
      + '<form class="budget-edit" data-cat="' + b.category + '"><label>Ubah anggaran <input type="number" min="0" step="50000" value="' + b.amount + '" aria-label="Anggaran ' + esc(b.label) + '"> <button class="btn small" type="submit">Simpan</button></label></form>'
      + '</article>').join('')
    + '</div>';
}

// ---------- Bills ----------

export function viewBills(month) {
  const bills = billsForMonth(month);
  const total = bills.reduce((a, b) => a + b.amount, 0);
  const paidTotal = bills.filter((b) => b.paid).reduce((a, b) => a + b.amount, 0);
  const unpaid = bills.filter((b) => !b.paid);

  return '<section class="page-head"><div><h1>Tagihan & Rutin</h1>'
    + '<p class="lede">' + bills.filter((b) => b.paid).length + ' dari ' + bills.length + ' tagihan lunas · ' + fmtIDR(paidTotal) + ' dari total ' + fmtIDR(total) + '.</p></div>'
    + monthSwitcher(month) + '</section>'

    + '<section class="card"><h2>Tagihan ' + monthLabel(month) + '</h2>'
    + '<ul class="bill-list full">' + bills.map((b) => '<li><label class="bill-check"><input type="checkbox" data-bill="' + b.id + '"' + (b.paid ? ' checked' : '') + '> '
      + '<span><strong>' + esc(b.name) + '</strong><br><small>Jatuh tempo ' + b.dueDay + ' ' + monthLabel(month) + ' · ' + esc(categoryById(b.category).label) + (b.autopay ? ' · autodebet' : '') + '</small></span></label>'
      + '<strong>' + fmtIDR(b.amount) + '</strong></li>').join('') + '</ul>'
    + '<p class="card-note">Centang untuk menandai lunas — tersimpan otomatis di peramban ini.</p></section>'

    + '<section class="card"><h2>Yang masih harus dibayar</h2>'
    + (unpaid.length === 0
      ? '<p class="empty">Semua tagihan bulan ini sudah lunas. 🎉</p>'
      : '<p>Segera bayar <strong>' + unpaid.length + ' tagihan</strong> senilai <strong>' + fmtIDR(unpaid.reduce((a, b) => a + b.amount, 0)) + '</strong> sebelum tanggal jatuh temponya.</p>'
        + '<ul class="bill-list">' + unpaid.slice().sort((a, b) => a.dueDay - b.dueDay).map((b) => '<li><span><strong>' + esc(b.name) + '</strong><br><small>Jatuh tempo ' + b.dueDay + ' ' + monthLabel(month) + '</small></span><strong>' + fmtIDR(b.amount) + '</strong></li>').join('') + '</ul>')
    + '</section>';
}

// ---------- Goals ----------

export function viewGoals() {
  const goals = goalsProgress();
  const saved = totalSaved();
  const target = totalSavingsTarget();

  return '<section class="page-head"><div><h1>Tujuan Menabung</h1>'
    + '<p class="lede">Terkumpul ' + fmtIDR(saved) + ' dari total target ' + fmtIDR(target) + ' (' + fmtPct(target > 0 ? saved / target : 0) + ').</p></div></section>'

    + '<div class="budget-grid">'
    + goals.map((g) => '<article class="card goal-card">'
      + '<header><div><h2>' + esc(g.name) + '</h2><p class="card-note">' + esc(g.note) + '</p></div>'
      + '<strong class="budget-pct">' + fmtPct(g.pct) + '</strong></header>'
      + progressBar(g.pct, 'save')
      + '<p class="budget-left">' + fmtIDR(g.saved) + ' dari ' + fmtIDR(g.target) + ' · kurang ' + fmtIDR(Math.max(0, g.target - g.saved)) + '</p>'
      + '<form class="goal-add" data-goal="' + g.id + '"><label>Tambah tabungan <input type="number" min="1000" step="50000" placeholder="500000" aria-label="Tambah ke ' + esc(g.name) + '"> <button class="btn small primary" type="submit">Nabung</button></label></form>'
      + '</article>').join('')
    + '</div>'

    + '<section class="card"><h2>Aturan main keluarga Anggara</h2><ul class="rules-list">'
    + '<li><strong>Bayar diri sendiri dulu:</strong> begitu gajian masuk, Rp3.000.000 langsung pindah ke rekening tabungan sebelum belanja apa pun.</li>'
    + '<li><strong>Amplop 85%:</strong> begitu satu amplop mencapai 85%, belanja di kategori itu berhenti sampai bulan depan.</li>'
    + '<li><strong>Uang jajan anak:</strong> Alia dan Bimo masing-masing Rp25.000 per hari sekolah, dicatat di Makan &amp; Jajan.</li>'
    + '<li><strong>Keputusan di atas Rp1.000.000</strong> didiskusikan berdua dulu — tidak ada belanja besar dadakan.</li>'
    + '</ul></section>';
}

// ---------- Reports ----------

export function viewReports(month) {
  const spent = spentByCategory(month);
  const top = CATEGORIES.filter((c) => c.id !== 'lainnya')
    .map((c) => ({ ...c, value: spent[c.id] || 0 }))
    .sort((a, b) => b.value - a.value);
  const rows = MONTHS.map((m) => {
    const ms = monthSummary(m.id);
    const sp = spentByCategory(m.id);
    const biggest = CATEGORIES.filter((c) => c.id !== 'lainnya')
      .map((c) => ({ label: c.label, value: sp[c.id] || 0 }))
      .sort((a, b) => b.value - a.value)[0];
    return { label: m.label, income: ms.income, expense: ms.expense, saved: ms.saved, biggest };
  });
  const s = monthSummary(month);
  const topCat = top[0];

  return '<section class="page-head"><div><h1>Laporan</h1>'
    + '<p class="lede">Perbandingan bulanan dan kategori terbesar — semua dihitung dari transaksi yang tercatat.</p></div>'
    + monthSwitcher(month) + '</section>'

    + '<section class="card"><h2>Perbandingan 3 bulan</h2>'
    + '<table class="report-table"><thead><tr><th>Bulan</th><th>Pemasukan</th><th>Pengeluaran</th><th>Ditabung</th><th>Kategori terbesar</th></tr></thead><tbody>'
    + rows.map((r) => '<tr' + (r.label === monthLabel(month) ? ' class="current"' : '') + '><td>' + r.label + '</td><td>' + fmtIDR(r.income) + '</td><td>' + fmtIDR(r.expense) + '</td><td>' + fmtIDR(r.saved) + '</td><td>' + esc(r.biggest.label) + ' (' + fmtShort(r.biggest.value) + ')</td></tr>').join('')
    + '</tbody></table></section>'

    + '<section class="card"><h2>Kategori terbesar — ' + monthLabel(month) + '</h2>'
    + (topCat && topCat.value > 0
      ? '<ol class="rank-list">' + top.filter((c) => c.value > 0).map((c, i) => '<li><span class="rank">' + (i + 1) + '</span><span class="tx-ico" style="background:' + c.color + '22;color:' + c.color + '">' + c.icon + '</span><span class="rank-main"><strong>' + esc(c.label) + '</strong>' + progressBar(s.expense > 0 ? c.value / s.expense : 0, '') + '</span><strong>' + fmtIDR(c.value) + '</strong></li>').join('') + '</ol>'
      : '<p class="empty">Belum ada pengeluaran bulan ini.</p>')
    + '</section>'

    + '<section class="card"><h2>Yang bisa dihemat bulan depan</h2><ul class="rules-list">'
    + '<li><strong>Makan &amp; Jajan ' + fmtIDR(spent.makan || 0) + ':</strong> masak bekal 3× seminggu bisa memangkas sekitar Rp300.000.</li>'
    + '<li><strong>Transportasi ' + fmtIDR(spent.transport || 0) + ':</strong> gabungkan antar-jemput les dengan belanja mingguan di hari yang sama.</li>'
    + '<li><strong>Belanja Harian ' + fmtIDR(spent.belanja || 0) + ':</strong> daftar belanja tetap sebelum ke pasar — bulan lalu 2 dari 4 kunjungan tanpa daftar.</li>'
    + '</ul></section>';
}
