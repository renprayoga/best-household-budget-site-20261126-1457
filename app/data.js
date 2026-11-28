// RumahKas — seed data for the Anggara household (fictional, original).
// All figures are in Indonesian rupiah (IDR). Three months of history so
// the month switcher, trend chart and reports always have real data behind
// them; every total the site shows is computed from these rows, never typed
// in by hand, so the dashboard can never disagree with the ledger.

export const HOUSEHOLD = {
  name: 'Keluarga Anggara',
  home: 'Jakarta Selatan',
  month: '2026-11',
  members: [
    { name: 'Budi Anggara', role: 'Ayah', incomeShare: 0.65 },
    { name: 'Sari Anggara', role: 'Ibu', incomeShare: 0.35 },
    { name: 'Alia Anggara', role: 'Anak · 12 thn', incomeShare: 0 },
    { name: 'Bimo Anggara', role: 'Anak · 8 thn', incomeShare: 0 },
  ],
};

export const CATEGORIES = [
  { id: 'belanja', label: 'Belanja Harian', color: '#2e7d5b', icon: '🛒' },
  { id: 'makan', label: 'Makan & Jajan', color: '#c96f3b', icon: '🍜' },
  { id: 'transport', label: 'Transportasi', color: '#3b6ea5', icon: '🚌' },
  { id: 'tagihan', label: 'Tagihan & Utilitas', color: '#7a5fb0', icon: '💡' },
  { id: 'pendidikan', label: 'Pendidikan', color: '#b08a2e', icon: '📚' },
  { id: 'kesehatan', label: 'Kesehatan', color: '#b0405e', icon: '🩺' },
  { id: 'hiburan', label: 'Hiburan', color: '#4a8a8a', icon: '🎬' },
  { id: 'lainnya', label: 'Lainnya', color: '#8a8a7a', icon: '📦' },
];

export const BUDGETS = [
  { category: 'belanja', amount: 3500000 },
  { category: 'makan', amount: 1800000 },
  { category: 'transport', amount: 1500000 },
  { category: 'tagihan', amount: 2100000 },
  { category: 'pendidikan', amount: 2500000 },
  { category: 'kesehatan', amount: 800000 },
  { category: 'hiburan', amount: 900000 },
];

export const SAVINGS_TARGET = 3000000;

export const BILLS = [
  { id: 'b1', name: 'Sekolah Alia — SPP', amount: 1250000, dueDay: 1, category: 'pendidikan', autopay: true },
  { id: 'b2', name: 'BPJS Kesehatan keluarga', amount: 420000, dueDay: 5, category: 'kesehatan', autopay: true },
  { id: 'b3', name: 'Les piano Bimo', amount: 450000, dueDay: 7, category: 'pendidikan', autopay: false },
  { id: 'b4', name: 'Internet rumah 100 Mbps', amount: 349000, dueDay: 10, category: 'tagihan', autopay: true },
  { id: 'b5', name: 'Iuran RT & keamanan', amount: 75000, dueDay: 10, category: 'tagihan', autopay: false },
  { id: 'b6', name: 'Langganan streaming', amount: 149000, dueDay: 12, category: 'hiburan', autopay: true },
  { id: 'b7', name: 'Air PAM', amount: 210000, dueDay: 15, category: 'tagihan', autopay: false },
  { id: 'b8', name: 'Listrik PLN', amount: 685000, dueDay: 20, category: 'tagihan', autopay: false },
];

export const GOALS = [
  { id: 'g1', name: 'Dana Darurat', target: 30000000, saved: 18750000, note: '6× pengeluaran pokok' },
  { id: 'g2', name: 'Liburan Keluarga — Yogyakarta', target: 12000000, saved: 7400000, note: 'Berangkat Juni 2027' },
  { id: 'g3', name: 'DP Motor Baru', target: 8000000, saved: 5200000, note: 'Ganti motor 2019' },
  { id: 'g4', name: 'Pendidikan Anak', target: 50000000, saved: 22000000, note: 'Tabungan jangka panjang' },
];

// Transactions: id, date (YYYY-MM-DD), description, category, amount (>0
// expense, <0 income is stored as type:'income'), type, member.
export const TRANSACTIONS = [
  // ---- November 2026 ----
  { id: 't101', date: '2026-11-01', desc: 'Gaji Budi — PT Nusantara Jaya', category: 'lainnya', amount: 12500000, type: 'income', member: 'Budi' },
  { id: 't102', date: '2026-11-01', desc: 'Gaji Sari — Studio Desain Rupa', category: 'lainnya', amount: 6000000, type: 'income', member: 'Sari' },
  { id: 't103', date: '2026-11-01', desc: 'SPP Alia — November', category: 'pendidikan', amount: 1250000, type: 'expense', member: 'Budi' },
  { id: 't104', date: '2026-11-02', desc: 'Belanja mingguan — Super Indo', category: 'belanja', amount: 486000, type: 'expense', member: 'Sari' },
  { id: 't105', date: '2026-11-03', desc: 'Bensin motor — Pertamina', category: 'transport', amount: 150000, type: 'expense', member: 'Budi' },
  { id: 't106', date: '2026-11-04', desc: 'Makan siang keluarga — Warteg Bahari', category: 'makan', amount: 87000, type: 'expense', member: 'Sari' },
  { id: 't107', date: '2026-11-05', desc: 'BPJS Kesehatan — November', category: 'kesehatan', amount: 420000, type: 'expense', member: 'Budi' },
  { id: 't108', date: '2026-11-06', desc: 'Ojek online — antar Alia les', category: 'transport', amount: 64000, type: 'expense', member: 'Sari' },
  { id: 't109', date: '2026-11-07', desc: 'Les piano Bimo', category: 'pendidikan', amount: 450000, type: 'expense', member: 'Sari' },
  { id: 't110', date: '2026-11-08', desc: 'Belanja mingguan — Pasar Minggu', category: 'belanja', amount: 512000, type: 'expense', member: 'Sari' },
  { id: 't111', date: '2026-11-09', desc: 'Freelance desain — logo kafe', category: 'lainnya', amount: 750000, type: 'income', member: 'Sari' },
  { id: 't112', date: '2026-11-10', desc: 'Internet rumah — November', category: 'tagihan', amount: 349000, type: 'expense', member: 'Budi' },
  { id: 't113', date: '2026-11-10', desc: 'Iuran RT & keamanan', category: 'tagihan', amount: 75000, type: 'expense', member: 'Budi' },
  { id: 't114', date: '2026-11-11', desc: 'Buku & alat tulis Alia', category: 'pendidikan', amount: 186000, type: 'expense', member: 'Sari' },
  { id: 't115', date: '2026-11-12', desc: 'Langganan streaming keluarga', category: 'hiburan', amount: 149000, type: 'expense', member: 'Budi' },
  { id: 't116', date: '2026-11-13', desc: 'Makan malam — Soto Betawi H. Ma\'ruf', category: 'makan', amount: 214000, type: 'expense', member: 'Budi' },
  { id: 't117', date: '2026-11-14', desc: 'Belanja bulanan — kebutuhan dapur', category: 'belanja', amount: 638000, type: 'expense', member: 'Sari' },
  { id: 't118', date: '2026-11-15', desc: 'Air PAM — November', category: 'tagihan', amount: 210000, type: 'expense', member: 'Budi' },
  { id: 't119', date: '2026-11-16', desc: 'Bensin mobil — Pertamina', category: 'transport', amount: 320000, type: 'expense', member: 'Budi' },
  { id: 't120', date: '2026-11-17', desc: 'Jajan sekolah Alia & Bimo', category: 'makan', amount: 95000, type: 'expense', member: 'Sari' },
  { id: 't121', date: '2026-11-18', desc: 'Periksa gigi Bimo — klinik', category: 'kesehatan', amount: 275000, type: 'expense', member: 'Sari' },
  { id: 't122', date: '2026-11-19', desc: 'Belanja mingguan — Super Indo', category: 'belanja', amount: 445000, type: 'expense', member: 'Sari' },
  { id: 't123', date: '2026-11-20', desc: 'Listrik PLN — November', category: 'tagihan', amount: 685000, type: 'expense', member: 'Budi' },
  { id: 't124', date: '2026-11-21', desc: 'Nonton bioskop — keluarga', category: 'hiburan', amount: 320000, type: 'expense', member: 'Budi' },
  { id: 't125', date: '2026-11-22', desc: 'Ojek online — pulang kantor', category: 'transport', amount: 58000, type: 'expense', member: 'Budi' },
  { id: 't126', date: '2026-11-23', desc: 'Makan siang — Nasi Padang Sederhana', category: 'makan', amount: 132000, type: 'expense', member: 'Budi' },
  { id: 't127', date: '2026-11-24', desc: 'Belanja mingguan — Pasar Minggu', category: 'belanja', amount: 398000, type: 'expense', member: 'Sari' },
  { id: 't128', date: '2026-11-25', desc: 'Vitamin & obat flu Alia', category: 'kesehatan', amount: 94000, type: 'expense', member: 'Sari' },
  { id: 't129', date: '2026-11-26', desc: 'Parkir & tol — minggu ini', category: 'transport', amount: 112000, type: 'expense', member: 'Budi' },
  { id: 't130', date: '2026-11-27', desc: 'Jajan sore — es krim & martabak', category: 'makan', amount: 76000, type: 'expense', member: 'Sari' },
  { id: 't131', date: '2026-11-06', desc: 'Service mobil — ganti oli & tune up', category: 'transport', amount: 685000, type: 'expense', member: 'Budi' },
  { id: 't132', date: '2026-11-09', desc: 'Buku cerita Bimo — 3 judul', category: 'pendidikan', amount: 210000, type: 'expense', member: 'Sari' },
  { id: 't133', date: '2026-11-14', desc: 'Beli rice cooker baru — ganti yang rusak', category: 'belanja', amount: 899000, type: 'expense', member: 'Sari' },
  { id: 't134', date: '2026-11-21', desc: 'Berenang & makan — akhir pekan keluarga', category: 'hiburan', amount: 425000, type: 'expense', member: 'Budi' },
  { id: 't135', date: '2026-11-22', desc: 'Cuci mobil & salon interior', category: 'transport', amount: 180000, type: 'expense', member: 'Budi' },
  { id: 't136', date: '2026-11-24', desc: 'Kursus renang Bimo — bulan pertama', category: 'pendidikan', amount: 600000, type: 'expense', member: 'Sari' },
  { id: 't137', date: '2026-11-25', desc: 'Perawatan AC — cuci 2 unit', category: 'tagihan', amount: 300000, type: 'expense', member: 'Budi' },
  { id: 't138', date: '2026-11-26', desc: 'Makan malam — ulang tahun Sari', category: 'makan', amount: 580000, type: 'expense', member: 'Budi' },
  // ---- Oktober 2026 (ringkas, untuk tren & laporan) ----
  { id: 't201', date: '2026-10-01', desc: 'Gaji Budi — PT Nusantara Jaya', category: 'lainnya', amount: 12500000, type: 'income', member: 'Budi' },
  { id: 't202', date: '2026-10-01', desc: 'Gaji Sari — Studio Desain Rupa', category: 'lainnya', amount: 6000000, type: 'income', member: 'Sari' },
  { id: 't203', date: '2026-10-03', desc: 'Belanja mingguan — Super Indo', category: 'belanja', amount: 502000, type: 'expense', member: 'Sari' },
  { id: 't204', date: '2026-10-05', desc: 'BPJS Kesehatan — Oktober', category: 'kesehatan', amount: 420000, type: 'expense', member: 'Budi' },
  { id: 't205', date: '2026-10-07', desc: 'Les piano Bimo', category: 'pendidikan', amount: 450000, type: 'expense', member: 'Sari' },
  { id: 't206', date: '2026-10-10', desc: 'Internet rumah — Oktober', category: 'tagihan', amount: 349000, type: 'expense', member: 'Budi' },
  { id: 't207', date: '2026-10-12', desc: 'Belanja bulanan — kebutuhan dapur', category: 'belanja', amount: 689000, type: 'expense', member: 'Sari' },
  { id: 't208', date: '2026-10-15', desc: 'Air PAM — Oktober', category: 'tagihan', amount: 210000, type: 'expense', member: 'Budi' },
  { id: 't209', date: '2026-10-18', desc: 'Makan malam keluarga — resto', category: 'makan', amount: 246000, type: 'expense', member: 'Budi' },
  { id: 't210', date: '2026-10-20', desc: 'Listrik PLN — Oktober', category: 'tagihan', amount: 712000, type: 'expense', member: 'Budi' },
  { id: 't211', date: '2026-10-22', desc: 'Bensin mobil + motor', category: 'transport', amount: 468000, type: 'expense', member: 'Budi' },
  { id: 't212', date: '2026-10-25', desc: 'Belanja mingguan — Pasar Minggu', category: 'belanja', amount: 471000, type: 'expense', member: 'Sari' },
  { id: 't213', date: '2026-10-27', desc: 'SPP Alia — Oktober', category: 'pendidikan', amount: 1250000, type: 'expense', member: 'Budi' },
  { id: 't214', date: '2026-10-28', desc: 'Nonton & jajan — akhir pekan', category: 'hiburan', amount: 287000, type: 'expense', member: 'Budi' },
  { id: 't215', date: '2026-10-02', desc: 'Belanja mingguan — Super Indo', category: 'belanja', amount: 488000, type: 'expense', member: 'Sari' },
  { id: 't216', date: '2026-10-06', desc: 'Bensin motor — Pertamina', category: 'transport', amount: 150000, type: 'expense', member: 'Budi' },
  { id: 't217', date: '2026-10-08', desc: 'Makan siang — Nasi Padang Sederhana', category: 'makan', amount: 154000, type: 'expense', member: 'Budi' },
  { id: 't218', date: '2026-10-11', desc: 'Beli kipas angin baru — kamar anak', category: 'belanja', amount: 650000, type: 'expense', member: 'Sari' },
  { id: 't219', date: '2026-10-14', desc: 'Ojek online & parkir', category: 'transport', amount: 110000, type: 'expense', member: 'Budi' },
  { id: 't220', date: '2026-10-16', desc: 'Kursus renang Bimo — bulan pertama', category: 'pendidikan', amount: 600000, type: 'expense', member: 'Sari' },
  { id: 't221', date: '2026-10-19', desc: 'Makan malam — Soto Betawi H. Ma\'ruf', category: 'makan', amount: 268000, type: 'expense', member: 'Budi' },
  { id: 't222', date: '2026-10-21', desc: 'Belanja mingguan — Pasar Minggu', category: 'belanja', amount: 495000, type: 'expense', member: 'Sari' },
  { id: 't223', date: '2026-10-24', desc: 'Nonton bioskop — akhir pekan', category: 'hiburan', amount: 310000, type: 'expense', member: 'Budi' },
  { id: 't224', date: '2026-10-26', desc: 'Check-up kesehatan Sari — klinik', category: 'kesehatan', amount: 550000, type: 'expense', member: 'Sari' },
  { id: 't225', date: '2026-10-29', desc: 'Beli tas sekolah Bimo', category: 'pendidikan', amount: 275000, type: 'expense', member: 'Sari' },
  { id: 't226', date: '2026-10-30', desc: 'Makan malam — traktiran teman kantor', category: 'makan', amount: 420000, type: 'expense', member: 'Budi' },
  // ---- September 2026 (ringkas) ----
  { id: 't301', date: '2026-09-01', desc: 'Gaji Budi — PT Nusantara Jaya', category: 'lainnya', amount: 12500000, type: 'income', member: 'Budi' },
  { id: 't302', date: '2026-09-01', desc: 'Gaji Sari — Studio Desain Rupa', category: 'lainnya', amount: 6000000, type: 'income', member: 'Sari' },
  { id: 't303', date: '2026-09-04', desc: 'Belanja mingguan — Super Indo', category: 'belanja', amount: 478000, type: 'expense', member: 'Sari' },
  { id: 't304', date: '2026-09-06', desc: 'BPJS Kesehatan — September', category: 'kesehatan', amount: 420000, type: 'expense', member: 'Budi' },
  { id: 't305', date: '2026-09-09', desc: 'Les piano Bimo', category: 'pendidikan', amount: 450000, type: 'expense', member: 'Sari' },
  { id: 't306', date: '2026-09-11', desc: 'Internet rumah — September', category: 'tagihan', amount: 349000, type: 'expense', member: 'Budi' },
  { id: 't307', date: '2026-09-14', desc: 'Belanja bulanan — kebutuhan dapur', category: 'belanja', amount: 655000, type: 'expense', member: 'Sari' },
  { id: 't308', date: '2026-09-16', desc: 'Air PAM — September', category: 'tagihan', amount: 210000, type: 'expense', member: 'Budi' },
  { id: 't309', date: '2026-09-19', desc: 'Makan malam keluarga — resto', category: 'makan', amount: 198000, type: 'expense', member: 'Budi' },
  { id: 't310', date: '2026-09-21', desc: 'Listrik PLN — September', category: 'tagihan', amount: 668000, type: 'expense', member: 'Budi' },
  { id: 't311', date: '2026-09-24', desc: 'Bensin mobil + motor', category: 'transport', amount: 442000, type: 'expense', member: 'Budi' },
  { id: 't312', date: '2026-09-26', desc: 'Belanja mingguan — Pasar Minggu', category: 'belanja', amount: 489000, type: 'expense', member: 'Sari' },
  { id: 't313', date: '2026-09-28', desc: 'SPP Alia — September', category: 'pendidikan', amount: 1250000, type: 'expense', member: 'Budi' },
  { id: 't314', date: '2026-09-30', desc: 'Buku pelajaran Alia — semester baru', category: 'pendidikan', amount: 324000, type: 'expense', member: 'Sari' },
  { id: 't315', date: '2026-09-02', desc: 'Belanja mingguan — Super Indo', category: 'belanja', amount: 465000, type: 'expense', member: 'Sari' },
  { id: 't316', date: '2026-09-08', desc: 'Bensin motor — Pertamina', category: 'transport', amount: 145000, type: 'expense', member: 'Budi' },
  { id: 't317', date: '2026-09-10', desc: 'Makan siang keluarga — Warteg Bahari', category: 'makan', amount: 168000, type: 'expense', member: 'Sari' },
  { id: 't318', date: '2026-09-13', desc: 'Beli dispenser baru — dapur', category: 'belanja', amount: 720000, type: 'expense', member: 'Sari' },
  { id: 't319', date: '2026-09-15', desc: 'Makan malam — ulang tahun Budi', category: 'makan', amount: 640000, type: 'expense', member: 'Budi' },
  { id: 't320', date: '2026-09-17', desc: 'Ojek online & parkir', category: 'transport', amount: 96000, type: 'expense', member: 'Budi' },
  { id: 't321', date: '2026-09-18', desc: 'Bensin mobil — Pertamina', category: 'transport', amount: 310000, type: 'expense', member: 'Budi' },
  { id: 't322', date: '2026-09-20', desc: 'Nonton bioskop — akhir pekan', category: 'hiburan', amount: 285000, type: 'expense', member: 'Budi' },
  { id: 't323', date: '2026-09-23', desc: 'Makan malam — Nasi Padang Sederhana', category: 'makan', amount: 231000, type: 'expense', member: 'Budi' },
  { id: 't324', date: '2026-09-24', desc: 'Kursus renang Bimo — bulan pertama', category: 'pendidikan', amount: 600000, type: 'expense', member: 'Sari' },
  { id: 't325', date: '2026-09-25', desc: 'Belanja mingguan — Pasar Minggu', category: 'belanja', amount: 512000, type: 'expense', member: 'Sari' },
  { id: 't326', date: '2026-09-27', desc: 'Jajan sekolah Alia & Bimo', category: 'makan', amount: 88000, type: 'expense', member: 'Sari' },
  { id: 't327', date: '2026-09-29', desc: 'Perawatan AC — cuci 2 unit', category: 'tagihan', amount: 300000, type: 'expense', member: 'Budi' },
  { id: 't328', date: '2026-09-30', desc: 'Seragam olahraga Alia', category: 'pendidikan', amount: 350000, type: 'expense', member: 'Sari' },
];

// Which bills were already paid in a given month (by bill id). November's
// paid set matches the November transactions above; October/September are
// fully settled, which is why the Bills page can show a clean history.
export const PAID_BILLS = {
  '2026-09': ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'],
  '2026-10': ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'],
  '2026-11': ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'],
};

export const MONTHS = [
  { id: '2026-09', label: 'September 2026' },
  { id: '2026-10', label: 'Oktober 2026' },
  { id: '2026-11', label: 'November 2026' },
];
