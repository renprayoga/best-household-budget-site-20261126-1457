// RumahKas — store: state, persistence and all money math.
// One job only: own the household's data and answer questions about it.
// Views never touch localStorage directly; charts never recompute totals.

import { TRANSACTIONS, BUDGETS, BILLS, GOALS, PAID_BILLS, SAVINGS_TARGET, CATEGORIES } from './data.js';

const STORAGE_KEY = 'rumahkas-v1';

// Deep-copy the seed so edits never mutate the imported constants.
function freshSeed() {
  return {
    transactions: JSON.parse(JSON.stringify(TRANSACTIONS)),
    budgets: JSON.parse(JSON.stringify(BUDGETS)),
    goals: JSON.parse(JSON.stringify(GOALS)),
    paidBills: JSON.parse(JSON.stringify(PAID_BILLS)),
    savingsTarget: SAVINGS_TARGET,
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshSeed();
    const parsed = JSON.parse(raw);
    // Guard a corrupt or half-written store: any missing top-level table
    // falls back to the seed instead of crashing the page.
    if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.budgets)
      || !Array.isArray(parsed.goals) || typeof parsed.paidBills !== 'object'
      || parsed.paidBills === null) {
      return freshSeed();
    }
    return parsed;
  } catch {
    return freshSeed();
  }
}

export const state = loadState();

export function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked (private mode): the page keeps working for
    // this visit; the change simply does not survive a reload.
  }
}

export function resetAll() {
  const seed = freshSeed();
  state.transactions = seed.transactions;
  state.budgets = seed.budgets;
  state.goals = seed.goals;
  state.paidBills = seed.paidBills;
  state.savingsTarget = seed.savingsTarget;
  save();
}

// ---- lookups ----

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
}

export function monthTx(monthId) {
  return state.transactions.filter((t) => t.date.startsWith(monthId));
}

// ---- money math (all totals derive from transactions) ----

export function monthSummary(monthId) {
  const tx = monthTx(monthId);
  let income = 0;
  let expense = 0;
  for (const t of tx) {
    if (t.type === 'income') income += t.amount;
    else expense += t.amount;
  }
  const saved = Math.max(0, income - expense);
  return { income, expense, remaining: income - expense, saved };
}

export function spentByCategory(monthId) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of monthTx(monthId)) {
    if (t.type === 'expense') out[t.category] = (out[t.category] || 0) + t.amount;
  }
  return out;
}

export function budgetStatus(monthId) {
  const spent = spentByCategory(monthId);
  return state.budgets.map((b) => {
    const used = spent[b.category] || 0;
    const pct = b.amount > 0 ? used / b.amount : 0;
    return {
      ...b,
      label: categoryById(b.category).label,
      color: categoryById(b.category).color,
      icon: categoryById(b.category).icon,
      used,
      left: b.amount - used,
      pct,
      state: pct >= 1 ? 'over' : pct >= 0.85 ? 'warning' : 'ok',
    };
  });
}

export function billsForMonth(monthId) {
  const paid = state.paidBills[monthId] || [];
  return BILLS.map((b) => ({ ...b, paid: paid.includes(b.id) }));
}

export function goalsProgress() {
  return state.goals.map((g) => ({
    ...g,
    pct: g.target > 0 ? Math.min(1, g.saved / g.target) : 0,
  }));
}

export function totalSavingsTarget() {
  return state.goals.reduce((s, g) => s + g.target, 0);
}

export function totalSaved() {
  return state.goals.reduce((s, g) => s + g.saved, 0);
}

// ---- mutations (each validates, then persists) ----

export function addTransaction({ desc, category, amount, type, date, member }) {
  const cleanDesc = String(desc || '').trim();
  const n = Math.floor(Number(amount));
  if (!cleanDesc) return { ok: false, error: 'Keterangan wajib diisi.' };
  if (!Number.isFinite(n) || n <= 0) return { ok: false, error: 'Jumlah harus angka lebih dari 0.' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) return { ok: false, error: 'Tanggal tidak valid.' };
  const tx = {
    id: 'u' + Date.now().toString(36),
    date,
    desc: cleanDesc,
    category: categoryById(category).id,
    amount: n,
    type: type === 'income' ? 'income' : 'expense',
    member: member || 'Budi',
  };
  state.transactions.push(tx);
  save();
  return { ok: true, tx };
}

export function deleteTransaction(id) {
  const before = state.transactions.length;
  state.transactions = state.transactions.filter((t) => t.id !== id);
  if (state.transactions.length === before) return false;
  save();
  return true;
}

export function setBudget(category, amount) {
  const n = Math.floor(Number(amount));
  if (!Number.isFinite(n) || n < 0) return false;
  const row = state.budgets.find((b) => b.category === category);
  if (!row) return false;
  row.amount = n;
  save();
  return true;
}

export function setBillPaid(monthId, billId, paid) {
  const list = state.paidBills[monthId] || (state.paidBills[monthId] = []);
  const i = list.indexOf(billId);
  if (paid && i === -1) list.push(billId);
  if (!paid && i !== -1) list.splice(i, 1);
  save();
}

export function addToGoal(goalId, amount) {
  const n = Math.floor(Number(amount));
  if (!Number.isFinite(n) || n <= 0) return { ok: false, error: 'Jumlah harus lebih dari 0.' };
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal) return { ok: false, error: 'Tujuan tidak ditemukan.' };
  goal.saved = Math.min(goal.target, goal.saved + n);
  save();
  return { ok: true, goal };
}

// ---- formatting ----

const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

export function fmtIDR(n) {
  return rupiah.format(n);
}

export function fmtShort(n) {
  if (Math.abs(n) >= 1_000_000) return 'Rp' + (n / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (Math.abs(n) >= 1_000) return 'Rp' + Math.round(n / 1_000).toLocaleString('id-ID') + ' rb';
  return 'Rp' + n.toLocaleString('id-ID');
}

export function fmtPct(ratio) {
  return Math.round(ratio * 100) + '%';
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export function fmtDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return d + ' ' + MONTH_NAMES[(m || 1) - 1] + ' ' + y;
}
