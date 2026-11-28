// RumahKas — app: hash router and event wiring. One job: turn a hash into
// a page, then wire the controls on that page to the store.
// Routes: #/ (dashboard), #/transaksi, #/anggaran, #/tagihan,
// #/tujuan, #/laporan. The month lives in the select on each page and in
// ?month= for deep links; the default is November 2026.

import { addTransaction, deleteTransaction, setBudget, setBillPaid, addToGoal } from './store.js';
import { MONTHS, HOUSEHOLD } from './data.js';
import {
  viewDashboard, viewTransactions, viewBudgets, viewBills, viewGoals, viewReports, hydrateDashboard,
} from './views.js';

const root = document.getElementById('app');
const DEFAULT_MONTH = HOUSEHOLD.month;

function currentMonth() {
  const fromQuery = new URLSearchParams(location.search).get('month');
  if (MONTHS.some((m) => m.id === fromQuery)) return fromQuery;
  const saved = sessionStorage.getItem('rumahkas-month');
  if (MONTHS.some((m) => m.id === saved)) return saved;
  return DEFAULT_MONTH;
}

let month = currentMonth();
let txFilter = { q: '', cat: 'all' };

function route() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/transaksi')) return 'transaksi';
  if (hash.startsWith('#/anggaran')) return 'anggaran';
  if (hash.startsWith('#/tagihan')) return 'tagihan';
  if (hash.startsWith('#/tujuan')) return 'tujuan';
  if (hash.startsWith('#/laporan')) return 'laporan';
  return 'dashboard';
}

function render() {
  const page = route();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#/' + (page === 'dashboard' ? '' : page));
    a.setAttribute('aria-current', a.classList.contains('active') ? 'page' : 'false');
  });
  if (page === 'transaksi') root.innerHTML = viewTransactions(month, txFilter);
  else if (page === 'anggaran') root.innerHTML = viewBudgets(month);
  else if (page === 'tagihan') root.innerHTML = viewBills(month);
  else if (page === 'tujuan') root.innerHTML = viewGoals();
  else if (page === 'laporan') root.innerHTML = viewReports(month);
  else root.innerHTML = viewDashboard(month);
  wire(page);
  if (page === 'dashboard') hydrateDashboard();
  window.scrollTo(0, 0);
}

function wire(page) {
  const select = document.getElementById('month-select');
  if (select) {
    select.addEventListener('change', () => {
      month = select.value;
      try { sessionStorage.setItem('rumahkas-month', month); } catch { /* private mode */ }
      render();
    });
  }

  if (page === 'transaksi') {
    const form = document.getElementById('add-form');
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(form);
      const res = addTransaction({
        desc: data.get('desc'),
        amount: data.get('amount'),
        type: data.get('type'),
        category: data.get('category'),
        date: data.get('date'),
        member: data.get('member'),
      });
      const err = document.getElementById('form-error');
      if (!res.ok) {
        err.textContent = res.error;
        return;
      }
      form.reset();
      form.querySelector('[name="date"]').value = month + '-27';
      render();
    });
    const q = document.getElementById('filter-q');
    q.addEventListener('input', () => { txFilter.q = q.value; renderKeepFocus('filter-q'); });
    const cat = document.getElementById('filter-cat');
    cat.addEventListener('change', () => { txFilter.cat = cat.value; render(); });
    root.querySelectorAll('[data-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (deleteTransaction(btn.getAttribute('data-del'))) render();
      });
    });
  }

  if (page === 'anggaran') {
    root.querySelectorAll('.budget-edit').forEach((f) => {
      f.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const input = f.querySelector('input');
        if (setBudget(f.getAttribute('data-cat'), input.value)) render();
      });
    });
  }

  if (page === 'tagihan') {
    root.querySelectorAll('[data-bill]').forEach((box) => {
      box.addEventListener('change', () => {
        setBillPaid(month, box.getAttribute('data-bill'), box.checked);
        render();
      });
    });
  }

  if (page === 'tujuan') {
    root.querySelectorAll('.goal-add').forEach((f) => {
      f.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const input = f.querySelector('input');
        const res = addToGoal(f.getAttribute('data-goal'), input.value);
        if (res.ok) render();
        else input.setCustomValidity(res.error);
      });
    });
  }
}

// Re-render after typing in the search box, then put the caret back where
// it was so the filter feels instant instead of losing focus per keystroke.
function renderKeepFocus(id) {
  const pos = document.getElementById(id);
  const start = pos ? pos.selectionStart : 0;
  render();
  const again = document.getElementById(id);
  if (again) {
    again.focus();
    again.setSelectionRange(start, start);
  }
}

document.getElementById('reset-data').addEventListener('click', () => {
  if (window.confirm('Kembalikan semua data ke contoh awal keluarga Anggara?')) {
    localStorage.removeItem('rumahkas-v1');
    location.reload();
  }
});

window.addEventListener('hashchange', render);
render();
