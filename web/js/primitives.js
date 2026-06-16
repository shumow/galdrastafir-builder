// SPDX-License-Identifier: MIT
// primitives.js
// Low-level SVG geometry helpers and the graphic "operators" described in
// data/instructions/galdrastafir_symbolic_structure_analysis.md (Section 5).
//
// Every operator is a pure function that returns an SVG markup string. They draw
// in a 420x420 coordinate space with the stave centred at (210, 210). Strokes
// are left unstyled here; the parent <g> elements in render.js set stroke/width.

export const D2R = Math.PI / 180;

// Round numbers so the exported SVG stays small and readable.
export const f = (n) => Math.round(n * 100) / 100;

// Point on a circle of radius r around (cx, cy) at the given angle (radians).
export function pt(cx, cy, r, angle) {
  return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
}

export function line(x1, y1, x2, y2) {
  return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;
}

// A line that bows into a quadratic curve. `bow` is a fraction of the segment
// length: the control point sits at the midpoint, offset perpendicular by
// bow*length. bow 0 returns a straight line. Sign sets the curl direction.
export function curvedLine(x1, y1, x2, y2, bow) {
  if (!bow) return line(x1, y1, x2, y2);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const px = -dy / len; // perpendicular unit vector
  const py = dx / len;
  const off = bow * len;
  const cxp = mx + px * off;
  const cyp = my + py * off;
  return `<path d="M ${f(x1)} ${f(y1)} Q ${f(cxp)} ${f(cyp)} ${f(x2)} ${f(y2)}"/>`;
}

export function circle(cx, cy, r, fill) {
  return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"${fill ? ` fill="${fill}"` : ''}/>`;
}

// Generic arc as an SVG path "d" string, from angle a0 to a1 on radius r.
export function arc(cx, cy, r, a0, a1) {
  const [x0, y0] = pt(cx, cy, r, a0);
  const [x1, y1] = pt(cx, cy, r, a1);
  const delta = a1 - a0;
  const large = Math.abs(delta) > Math.PI ? 1 : 0;
  const sweep = delta > 0 ? 1 : 0;
  return `M ${f(x0)} ${f(y0)} A ${f(r)} ${f(r)} 0 ${large} ${sweep} ${f(x1)} ${f(y1)}`;
}

export function pathEl(d) {
  return `<path d="${d}"/>`;
}

// ---------------------------------------------------------------------------
// Central anchors (Section 5.1) — drawn at the centre (cx, cy).
// ---------------------------------------------------------------------------
export function anchor(type, cx, cy, size) {
  const r = size;
  switch (type) {
    case 'dot':
      return circle(cx, cy, r * 0.45, 'currentColor');
    case 'circle':
      return circle(cx, cy, r);
    case 'ring': // double ring ◎
      return circle(cx, cy, r) + circle(cx, cy, r * 0.55);
    case 'circled_cross': // ⊕
      return (
        circle(cx, cy, r) +
        line(cx - r, cy, cx + r, cy) +
        line(cx, cy - r, cx, cy + r)
      );
    case 'cross': // +
      return line(cx - r, cy, cx + r, cy) + line(cx, cy - r, cx, cy + r);
    case 'eye': // ring with a filled pupil
      return circle(cx, cy, r) + circle(cx, cy, r * 0.3, 'currentColor');
    case 'none':
    default:
      return '';
  }
}

// ---------------------------------------------------------------------------
// Terminal operators (Section 5.3) — drawn at an arm endpoint (x, y),
// pointing outward along `angle`. `dir` is "out" (default) or "in" for the
// operators whose orientation carries meaning (hooks, crescents).
// ---------------------------------------------------------------------------
export function terminal(type, x, y, angle, size, dir = 'out') {
  switch (type) {
    case 'fork':
      return termFork(x, y, angle, size);
    case 'hook':
      return termHook(x, y, angle, size, dir);
    case 'crescent':
      return termCrescent(x, y, angle, size, dir);
    case 'circle':
      return termCircle(x, y, angle, size);
    case 'spiral':
      return termSpiral(x, y, angle, size, dir);
    case 'tines':
      return termTines(x, y, angle, size);
    case 'crossbar':
      return termCrossbar(x, y, angle, size);
    case 'arrow':
      return termArrow(x, y, angle, size);
    case 'none':
    default:
      return '';
  }
}

// Fork / trident: a centre prong plus two splayed side prongs.
function termFork(x, y, angle, size) {
  const L = size;
  const spread = 30 * D2R;
  let d = '';
  for (const da of [-spread, 0, spread]) {
    const [ex, ey] = pt(x, y, L, angle + da);
    d += line(x, y, ex, ey);
  }
  return d;
}

// Hook: a curled barb. `dir==='in'` curls back toward the centre.
function termHook(x, y, angle, size, dir) {
  const r = size * 0.55;
  // Centre of the hook circle, one radius further out along the arm.
  const [hcx, hcy] = pt(x, y, r, angle);
  const start = angle + Math.PI; // arc begins exactly at (x, y)
  const span = (dir === 'in' ? -1 : 1) * 250 * D2R;
  return pathEl(arc(hcx, hcy, r, start, start + span));
}

// Crescent / cup: a half-circle whose mouth faces outward ("out") or back
// toward the centre ("in").
function termCrescent(x, y, angle, size, dir) {
  const r = size * 0.7;
  // Centre the arc on the endpoint; the two ends sit perpendicular to the arm.
  const a0 = angle - Math.PI / 2;
  const a1 = angle + Math.PI / 2;
  // For a cup opening outward we want the arc to bulge inward (toward centre),
  // so it sweeps through angle+PI. For "in" we flip it.
  const through = dir === 'out' ? angle + Math.PI : angle;
  // Pick sweep direction that passes through `through`.
  const mid = a0 + Math.PI; // midpoint of the a0->a1 long way
  const d = Math.abs(((mid - through + Math.PI) % (2 * Math.PI)) - Math.PI) < 0.1
    ? arc(x, y, r, a0, a1)
    : arc(x, y, r, a1, a0);
  return pathEl(d);
}

// Circle / loop terminal: a small ring sitting at the tip.
function termCircle(x, y, angle, size) {
  const r = size * 0.5;
  const [cx, cy] = pt(x, y, r, angle);
  return circle(cx, cy, r);
}

// Spiral / curl terminal: an Archimedean spiral that curls in from the tip.
// `dir` flips the winding direction (in/out).
function termSpiral(x, y, angle, size, dir = 'out') {
  const turns = 1.6; // how many revolutions
  const steps = 28;
  const maxR = size * 0.9;
  const wind = dir === 'in' ? -1 : 1;
  // Centre the spiral one max-radius beyond the tip, along the arm.
  const [cx, cy] = pt(x, y, maxR, angle);
  // Start the trace pointing back at the arm tip so it joins the stroke.
  const startA = angle + Math.PI;
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0..1
    const r = maxR * (1 - t); // shrink toward the centre
    const a = startA + wind * t * turns * 2 * Math.PI;
    const [px, py] = pt(cx, cy, r, a);
    d += `${i === 0 ? 'M' : 'L'} ${f(px)} ${f(py)} `;
  }
  return pathEl(d.trim());
}

// Comb / tines: several short perpendicular teeth just inside the tip.
function termTines(x, y, angle, size, count = 3) {
  const teeth = count;
  const len = size * 0.7;
  const gap = size * 0.4;
  const perp = angle + Math.PI / 2;
  let d = '';
  for (let i = 0; i < teeth; i++) {
    // Step back along the arm for each successive tooth.
    const [bx, by] = pt(x, y, -i * gap, angle);
    const [ax, ay] = pt(bx, by, len / 2, perp);
    const [cx, cy] = pt(bx, by, -len / 2, perp);
    d += line(ax, ay, cx, cy);
  }
  return d;
}

// Crossbar / stop: a single perpendicular bar at the tip.
function termCrossbar(x, y, angle, size) {
  const perp = angle + Math.PI / 2;
  const [ax, ay] = pt(x, y, size, perp);
  const [bx, by] = pt(x, y, -size, perp);
  return line(ax, ay, bx, by);
}

// Arrow / point: a chevron head opening back toward the centre.
function termArrow(x, y, angle, size) {
  const back = angle + Math.PI;
  const wing = 32 * D2R;
  const [lx, ly] = pt(x, y, size, back - wing);
  const [rx, ry] = pt(x, y, size, back + wing);
  return line(x, y, lx, ly) + line(x, y, rx, ry);
}

// ---------------------------------------------------------------------------
// Repetition (Section 5.4) — hash bars striped across an arm between an inner
// and outer radius.
// ---------------------------------------------------------------------------
export function hashBars(cx, cy, angle, r0, r1, count, length) {
  if (count <= 0) return '';
  const perp = angle + Math.PI / 2;
  let d = '';
  const span = r1 - r0;
  for (let i = 1; i <= count; i++) {
    const r = r0 + (span * i) / (count + 1);
    const [bx, by] = pt(cx, cy, r, angle);
    const [ax, ay] = pt(bx, by, length / 2, perp);
    const [ex, ey] = pt(bx, by, -length / 2, perp);
    d += line(ax, ay, ex, ey);
  }
  return d;
}

// ---------------------------------------------------------------------------
// Enclosures / boundaries (Section 5.5) — drawn around the whole figure.
// ---------------------------------------------------------------------------
export function enclosure(type, cx, cy, r) {
  switch (type) {
    case 'circle':
      return circle(cx, cy, r);
    case 'double_ring':
      return circle(cx, cy, r) + circle(cx, cy, r * 0.92);
    case 'box': {
      const s = r * 1.7;
      return `<rect x="${f(cx - s / 2)}" y="${f(cy - s / 2)}" width="${f(s)}" height="${f(s)}"/>`;
    }
    case 'diamond': {
      const pts = [
        [cx, cy - r],
        [cx + r, cy],
        [cx, cy + r],
        [cx - r, cy],
      ]
        .map(([px, py]) => `${f(px)},${f(py)}`)
        .join(' ');
      return `<polygon points="${pts}"/>`;
    }
    case 'partial_ring':
      // ~300 degree open ring (gap at the bottom).
      return pathEl(arc(cx, cy, r, -250 * D2R, 70 * D2R));
    case 'none':
    default:
      return '';
  }
}
