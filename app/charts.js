// RumahKas — charts: hand-drawn canvas charts, no library, no network.
// Two chart types only, both drawn from the store's numbers:
//   drawDonut  — share of spending per category, with a centre total.
//   drawBars   — income vs expense per month, with value labels.
// Every chart degrades to a text fallback when its canvas has no data.

function setupCanvas(canvas, heightCss) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const width = canvas.clientWidth || 300;
  const height = heightCss;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

function emptyMessage(ctx, width, height, text) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#8a8578';
  ctx.font = '14px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2);
}

export function drawDonut(canvas, slices, centreLabel, centreValue) {
  const { ctx, width, height } = setupCanvas(canvas, 220);
  const total = slices.reduce((s, x) => s + x.value, 0);
  if (total <= 0) {
    emptyMessage(ctx, width, height, 'Belum ada pengeluaran bulan ini');
    return;
  }
  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) / 2 - 14;
  const inner = radius * 0.62;
  let angle = -Math.PI / 2;
  for (const s of slices) {
    if (s.value <= 0) continue;
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    angle += sweep;
  }
  // Hole + centre text.
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#fffdf8';
  ctx.fill();
  ctx.fillStyle = '#8a8578';
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(centreLabel, cx, cy - 12);
  ctx.fillStyle = '#1e3a2f';
  ctx.font = '700 15px system-ui, sans-serif';
  ctx.fillText(centreValue, cx, cy + 10);
}

export function drawBars(canvas, months) {
  // months: [{ label, income, expense }]
  const { ctx, width, height } = setupCanvas(canvas, 220);
  const max = Math.max(1, ...months.flatMap((m) => [m.income, m.expense]));
  const padTop = 26;
  const padBottom = 26;
  const padLeft = 8;
  const padRight = 8;
  const plotH = height - padTop - padBottom;
  const groupW = (width - padLeft - padRight) / months.length;
  const barW = Math.min(26, (groupW - 18) / 2);
  ctx.clearRect(0, 0, width, height);
  months.forEach((m, i) => {
    const gx = padLeft + i * groupW + groupW / 2;
    const pairs = [
      { value: m.income, color: '#2e7d5b', label: 'Masuk' },
      { value: m.expense, color: '#c96f3b', label: 'Keluar' },
    ];
    pairs.forEach((p, j) => {
      const h = Math.max(2, (p.value / max) * plotH);
      const x = gx + (j === 0 ? -barW - 3 : 3);
      const y = padTop + (plotH - h);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.roundRect(x, y, barW, h, [4, 4, 0, 0]);
      ctx.fill();
      ctx.fillStyle = '#5c574a';
      ctx.font = '11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(shortMoney(p.value), x + barW / 2, y - 8);
    });
    ctx.fillStyle = '#1e3a2f';
    ctx.font = '600 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(m.label, gx, height - 8);
  });
}

function shortMoney(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  return Math.round(n / 1_000) + ' rb';
}
