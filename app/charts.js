// Hand-written SVG charts. No library, no network: every chart is built from
// the data in data.js and drawn as inline SVG.

const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function niceMax(values) {
  const max = Math.max(...values);
  if (max <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const norm = max / pow;
  const step = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  return step * pow;
}

function axisLabels(svg, width, height, pad, min, max, unit) {
  for (let i = 0; i <= 4; i++) {
    const v = min + ((max - min) / 4) * i;
    const y = height - pad.bottom - ((height - pad.top - pad.bottom) * i) / 4;
    const line = svgEl('line', {
      x1: pad.left, y1: y, x2: width - pad.right, y2: y,
      class: 'grid-line',
    });
    svg.appendChild(line);
    const label = svgEl('text', {
      x: pad.left - 8, y: y + 4, class: 'axis-label', 'text-anchor': 'end',
    });
    label.textContent = v >= 1000 ? (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + 'k' : String(Math.round(v * 10) / 10);    svg.appendChild(label);
  }
  if (unit) {
    const u = svgEl('text', { x: pad.left, y: pad.top - 8, class: 'axis-label' });
    u.textContent = unit;
    svg.appendChild(u);
  }
}

// Vertical bar chart. labels: string[], values: number[].
export function barChart(labels, values, opts = {}) {
  const width = opts.width || 640;
  const height = opts.height || 300;
  const pad = { top: 26, right: 12, bottom: 34, left: 52 };
  const max = niceMax(values);
  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`, role: 'img',
    'aria-label': opts.label || 'Bar chart',
  });
  axisLabels(svg, width, height, pad, 0, max, opts.unit);
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const slot = plotW / values.length;
  const barW = Math.min(44, slot * 0.62);
  values.forEach((v, i) => {
    const h = (v / max) * plotH;
    const x = pad.left + slot * i + (slot - barW) / 2;
    const y = height - pad.bottom - h;
    const bar = svgEl('rect', {
      x: x.toFixed(1), y: y.toFixed(1), width: barW.toFixed(1), height: Math.max(h, 1).toFixed(1),
      rx: 3, class: i === values.length - 1 ? 'bar bar-last' : 'bar',
    });
    const title = svgEl('title', {});
    title.textContent = `${labels[i]}: ${v.toLocaleString('en-US')}${opts.unit ? ' ' + opts.unit : ''}`;
    bar.appendChild(title);
    svg.appendChild(bar);
    const val = svgEl('text', {
      x: (x + barW / 2).toFixed(1), y: (y - 6).toFixed(1),
      class: 'bar-value', 'text-anchor': 'middle',
    });
    val.textContent = v >= 1000 ? (v / 1000).toFixed(1) + 'k' : String(v);
    svg.appendChild(val);
    const lab = svgEl('text', {
      x: (x + barW / 2).toFixed(1), y: height - 12,
      class: 'axis-label', 'text-anchor': 'middle',
    });
    lab.textContent = labels[i];
    svg.appendChild(lab);
  });
  return svg;
}

// Line chart with area fill and dots. labels: string[], values: number[].
export function lineChart(labels, values, opts = {}) {
  const width = opts.width || 640;
  const height = opts.height || 300;
  const pad = { top: 26, right: 16, bottom: 34, left: 52 };
  const min = opts.floorZero === false ? Math.min(...values) * 0.98 : 0;
  const max = niceMax(values);
  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`, role: 'img',
    'aria-label': opts.label || 'Line chart',
  });
  axisLabels(svg, width, height, pad, min, max, opts.unit);
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const xAt = (i) => pad.left + (plotW * i) / (values.length - 1);
  const yAt = (v) => height - pad.bottom - ((v - min) / (max - min)) * plotH;
  const points = values.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(' ');
  const area = svgEl('polygon', {
    points: `${pad.left},${height - pad.bottom} ${points} ${xAt(values.length - 1)},${height - pad.bottom}`,
    class: 'area-fill',
  });
  svg.appendChild(area);
  const line = svgEl('polyline', { points, class: 'line-path' });
  svg.appendChild(line);
  values.forEach((v, i) => {
    const dot = svgEl('circle', {
      cx: xAt(i).toFixed(1), cy: yAt(v).toFixed(1), r: 4, class: 'line-dot',
    });
    const title = svgEl('title', {});
    title.textContent = `${labels[i]}: ${v.toLocaleString('en-US')}${opts.unit ? ' ' + opts.unit : ''}`;
    dot.appendChild(title);
    svg.appendChild(dot);
  });
  const last = svgEl('text', {
    x: xAt(values.length - 1) - 4, y: yAt(values[values.length - 1]) - 12,
    class: 'bar-value', 'text-anchor': 'end',
  });
  last.textContent = String(values[values.length - 1]);
  svg.appendChild(last);
  labels.forEach((lab, i) => {
    if (i % 2 === 1 && labels.length > 6) return;
    const t = svgEl('text', {
      x: xAt(i).toFixed(1), y: height - 12, class: 'axis-label', 'text-anchor': 'middle',
    });
    t.textContent = lab;
    svg.appendChild(t);
  });
  return svg;
}

// Horizontal bar chart for ranked lists. rows: {label, value}[].
export function hbarChart(rows, opts = {}) {
  const rowH = 34;
  const height = Math.max(120, rows.length * rowH + 30);
  const width = opts.width || 640;
  const pad = { left: 150, right: 70, top: 8, bottom: 8 };
  const max = niceMax(rows.map((r) => r.value));
  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`, role: 'img',
    'aria-label': opts.label || 'Horizontal bar chart',
  });
  rows.forEach((row, i) => {
    const y = pad.top + i * rowH;
    const w = ((width - pad.left - pad.right) * row.value) / max;
    const lab = svgEl('text', { x: pad.left - 10, y: y + 19, class: 'hbar-label', 'text-anchor': 'end' });
    lab.textContent = row.label;
    svg.appendChild(lab);
    const bar = svgEl('rect', {
      x: pad.left, y: y + 5, width: Math.max(w, 2), height: 18, rx: 3, class: 'bar',
    });
    const title = svgEl('title', {});
    title.textContent = `${row.label}: ${row.value.toLocaleString('en-US')}`;
    bar.appendChild(title);
    svg.appendChild(bar);
    const val = svgEl('text', { x: pad.left + w + 8, y: y + 19, class: 'bar-value' });
    val.textContent = row.value.toLocaleString('en-US');
    svg.appendChild(val);
  });
  return svg;
}

// Donut chart with a centre label. slices: {label, value, color}[].
export function donutChart(slices, opts = {}) {
  const size = opts.size || 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  const total = slices.reduce((s, x) => s + x.value, 0);
  const svg = svgEl('svg', {
    viewBox: `0 0 ${size} ${size}`, role: 'img', 'aria-label': opts.label || 'Donut chart',
    class: 'donut',
  });
  let angle = -Math.PI / 2;
  slices.forEach((s) => {
    const frac = s.value / total;
    const a2 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(angle);
    const y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const ix1 = cx + inner * Math.cos(angle);
    const iy1 = cy + inner * Math.sin(angle);
    const ix2 = cx + inner * Math.cos(a2);
    const iy2 = cy + inner * Math.sin(a2);
    const path = svgEl('path', {
      d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${ix2.toFixed(1)} ${iy2.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${ix1.toFixed(1)} ${iy1.toFixed(1)} Z`,
      fill: s.color,
    });
    const title = svgEl('title', {});
    title.textContent = `${s.label}: ${s.value}%`;
    path.appendChild(title);
    svg.appendChild(path);
    angle = a2;
  });
  const centre = svgEl('text', {
    x: cx, y: cy - 4, class: 'donut-centre', 'text-anchor': 'middle',
  });
  centre.textContent = opts.centre || '';
  svg.appendChild(centre);
  const sub = svgEl('text', { x: cx, y: cy + 18, class: 'donut-sub', 'text-anchor': 'middle' });
  sub.textContent = opts.centreSub || '';
  svg.appendChild(sub);
  return svg;
}
