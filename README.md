# RumahKas — Anggaran Rumah Tangga Keluarga Anggara

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/renprayoga/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/renprayoga/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**RumahKas** is an original household budget site for a fictional Indonesian family — the Anggaras of South Jakarta — that runs offline in a desktop or phone browser from static files: no network requests, no libraries, no build step, no account. Every figure on screen is computed from the household's own ledger (three months of real transactions), never typed in by hand.

## What it does

- **Dashboard** — month income, spending, remainder and savings rate; spending donut per category; 3-month cash-flow bars; urgent bills; latest transactions; the family's cost split (Budi 65% / Sari 35% by income share).
- **Transactions** — full ledger with search and category filter; add a transaction (validated, saved to localStorage) or delete one; totals update everywhere at once.
- **Budgets (Anggaran Amplop)** — envelope budgets per category with progress bars and over / warning / ok states; edit any budget inline; a monthly savings target with its own progress.
- **Bills (Tagihan)** — eight recurring bills with due dates and autopay flags; tick to mark paid (persisted per month); unpaid total and due-date ordering.
- **Goals (Tujuan)** — four savings goals (emergency fund, family holiday, motorbike deposit, children's education) with progress and one-tap contributions.
- **Reports (Laporan)** — 3-month comparison table, ranked spending categories, and concrete saving suggestions computed from the month's actual numbers.

Switch months (September–November 2026) from any page; every page, chart and total follows the selected month. Corrupt or missing saved data falls back to the seed ledger instead of breaking the page.

## Run it

```sh
node serve.ts   # serves app/ on http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` checks the hand-in (app/index.html exists, 3–4 screenshots), copies `app/` and `screenshots/` to the output directory, and writes `dossier.json` with the vendored make.fun library.

## Layout

```
app/index.html   page shell, navigation, footer
app/style.css    all styling (warm paper, deep green, terracotta)
app/data.js      seed ledger: household, categories, budgets, bills, goals, transactions
app/store.js     state, localStorage persistence, all money math, formatting
app/charts.js    hand-drawn canvas donut + bars, no library
app/views.js     one render function per page
app/app.js       hash router + event wiring
main.ts          hand-in program (copies app/ + screenshots/, writes dossier.json)
serve.ts         tiny static server for local testing
vendor/          make.fun's dossier library, copied from the kit unchanged
screenshots/     real renders of the running site (desktop + phone)
```

Entry for the make.fun bounty [best-household-budget-site-20261126-1457](https://make.fun/bounty/best-household-budget-site-20261126-1457).
