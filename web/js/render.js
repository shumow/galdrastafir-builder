// SPDX-License-Identifier: MIT
// render.js
// Assemble a complete stave SVG from a `spec` object, following the composition
// formula from the grammar document:
//   diagrammatic_stave = anchor + spatial_skeleton + operator_terminals
//                        + repetition + enclosure
//
// A spec looks like:
// {
//   skeleton: 'radial' | 'cross' | 'vertical' | 'bilateral' | 'grid',
//   arms: 8,                 // radial: number of spokes
//   armLength: 150,
//   anchor: 'ring',          // see primitives.anchor()
//   anchorSize: 16,
//   terminal: 'fork',        // see primitives.terminal()
//   terminalSize: 22,
//   hookDir: 'out',          // 'in' | 'out' for hooks & crescents
//   repeat: 'none' | 'bars', // hash marks along each arm
//   repeatCount: 3,
//   enclosure: 'none',       // see primitives.enclosure()
// }

import {
  D2R,
  f,
  pt,
  line,
  curvedLine,
  anchor,
  terminal,
  hashBars,
  enclosure,
} from './primitives.js';

export const SIZE = 420;
export const CENTER = SIZE / 2;

const STROKE = 6; // main stroke width
const THIN = 4; // thinner detail stroke

// When the enclosure is placed "inner" (a central hub), arms emanate from this
// fraction of the arm length instead of from the centre (boundary-anchored).
const HUB_FRAC = 0.42;
const hubRadius = (spec) => spec.armLength * HUB_FRAC;

// Number of terminal slots a given skeleton exposes. Used by the UI to build the
// per-arm terminal selectors and by the renderers to index into spec.terminals.
export function terminalSlots(spec) {
  switch (spec.skeleton) {
    case 'radial':
      return Math.max(1, spec.arms || 8);
    case 'cross':
      return 4;
    case 'vertical':
      return 2;
    case 'grid':
      return 8;
    case 'ladder':
      return Math.max(1, spec.arms || 4) * 2; // left + right end of each rung
    case 'bindrune':
      return 0; // bind-rune glyphs are configured separately, not as arm terminals
    case 'bilateral':
      return bilateralPairs(spec) * 2 + 2; // side arms + two spine caps
    default:
      return Math.max(1, spec.arms || 8);
  }
}

// Terminal type for slot `i`: uniform mode uses spec.terminal for every slot;
// varied mode reads spec.terminals[i] (falling back to 'fork').
function terminalAt(spec, i) {
  if (spec.terminalMode === 'varied') {
    return (spec.terminals && spec.terminals[i]) || 'fork';
  }
  return spec.terminal;
}

function bilateralPairs(spec) {
  return Math.max(1, Math.min(4, Math.round((spec.arms || 4) / 2)));
}

// Per-arm length variation: deterministically nudge `base` by up to
// ±spec.lengthJitter percent using a stable pseudo-random from the slot index,
// so arms differ slightly for an organic, hand-made look. Jitter 0 = no change
// (backward compatible with existing presets, which omit the field).
function armLen(spec, i, base) {
  const j = (spec.lengthJitter || 0) / 100; // slider is 0..40 (percent)
  if (!j) return base;
  const noise = Math.sin((i + 1) * 12.9898) * 43758.5453;
  const signed = (noise - Math.floor(noise)) * 2 - 1; // [-1, 1]
  return base * (1 + signed * j);
}

// Wrap a chunk of primitive markup in a styled group.
function g(content, width = STROKE) {
  return `<g fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${content}</g>`;
}

// Dispatch a skeleton to its drawing routine, centred at (cx, cy).
function skeletonBody(spec, cx, cy) {
  switch (spec.skeleton) {
    case 'radial':
      return radialSkeleton(spec, cx, cy);
    case 'cross':
      return radialSkeleton({ ...spec, arms: 4 }, cx, cy);
    case 'vertical':
      return verticalSkeleton(spec, cx, cy);
    case 'bilateral':
      return bilateralSkeleton(spec, cx, cy);
    case 'grid':
      return gridSkeleton(spec, cx, cy);
    case 'ladder':
      return ladderSkeleton(spec, cx, cy);
    case 'bindrune':
      return bindruneSkeleton(spec, cx, cy);
    default:
      return radialSkeleton(spec, cx, cy);
  }
}

// One complete figure (enclosure + interior + skeleton + anchor) centred at
// (cx, cy). `idSuffix` keeps clip-path ids unique when composing two figures.
function figureGroups(spec, cx, cy, idSuffix = '') {
  const body = skeletonBody(spec, cx, cy);
  const enc = concentricEnclosure(spec, cx, cy);
  const encInner = enclosureInterior(spec, cx, cy, idSuffix);
  const anc = anchor(spec.anchor, cx, cy, spec.anchorSize);
  return (
    (encInner ? g(encInner, THIN) : '') +
    (enc ? g(enc, THIN) : '') +
    g(body) +
    (anc ? g(anc, THIN) : '')
  );
}

// Compose a primary figure with a smaller secondary "companion" beside it.
// spec.companion = { spec: <sub-spec>, side: 'right'|'left'|'bottom', scale }
function composeWithCompanion(spec) {
  const comp = spec.companion;
  const side = comp.side || 'right';
  const cScale = comp.scale || 0.42;
  const pScale = 0.7;
  let p = { x: 165, y: 210 };
  let c = { x: 330, y: 232 };
  if (side === 'left') {
    p = { x: 255, y: 210 };
    c = { x: 92, y: 232 };
  } else if (side === 'bottom') {
    p = { x: 210, y: 150 };
    c = { x: 300, y: 332 };
  }
  // 'copy' mirrors the live main figure (minus its own companion, to avoid
  // recursion); other companions carry an explicit sub-spec.
  const cSpec = comp.type === 'copy' ? stripCompanion(spec) : comp.spec;
  const primary = `<g transform="translate(${f(p.x)} ${f(p.y)}) scale(${pScale})">${figureGroups(spec, 0, 0, 'p')}</g>`;
  const companion = `<g transform="translate(${f(c.x)} ${f(c.y)}) scale(${cScale})">${figureGroups(cSpec, 0, 0, 'c')}</g>`;
  return primary + companion;
}

// A shallow copy of a spec with its companion removed (prevents recursion when
// a figure is used as its own companion).
function stripCompanion(spec) {
  const s = { ...spec };
  delete s.companion;
  return s;
}

export function renderStave(spec, { background = true } = {}) {
  const bg = background
    ? `<rect x="0" y="0" width="${SIZE}" height="${SIZE}" fill="var(--paper, #f4ecd8)"/>`
    : '';
  const content = spec.companion
    ? composeWithCompanion(spec)
    : figureGroups(spec, CENTER, CENTER, '');

  return (
    `<svg viewBox="0 0 ${SIZE} ${SIZE}" xmlns="http://www.w3.org/2000/svg" color="#1b1b1b">` +
    bg +
    content +
    `</svg>`
  );
}

// Radius of the outermost enclosure (outer boundary) or the hub (inner).
function enclosureBaseRadius(spec) {
  return spec.enclosurePlace === 'inner'
    ? hubRadius(spec)
    : spec.armLength + spec.terminalSize + 14;
}

// Draw the enclosure, optionally as several concentric copies and optionally as
// an inner "hub" (small, central) rather than an outer boundary.
//   spec.enclosureLayers : 1..4 nested copies (default 1)
//   spec.enclosurePlace  : 'outer' (default) | 'inner'
function concentricEnclosure(spec, cx, cy) {
  if (!spec.enclosure || spec.enclosure === 'none') return '';
  const layers = Math.max(1, Math.min(4, spec.enclosureLayers || 1));
  const baseR = enclosureBaseRadius(spec);
  const step = spec.enclosurePlace === 'inner' ? 0.24 : 0.14; // gap between copies
  let d = '';
  for (let k = 0; k < layers; k++) {
    const r = baseR * (1 - k * step);
    if (r > 4) d += enclosure(spec.enclosure, cx, cy, r);
  }
  return d;
}

// Interior decoration for a (outer) enclosure: a diagonal cross, hatching, or
// cross-hatching, clipped to the enclosure shape. (Grammar §6.2 enclosed seals.)
//   spec.enclosureFill : 'none' | 'cross' | 'hatch' | 'crosshatch'
function enclosureInterior(spec, cx, cy, idSuffix = '') {
  const fill = spec.enclosureFill || 'none';
  if (fill === 'none') return '';
  const type = spec.enclosure;
  if (!type || type === 'none' || type === 'partial_ring') return '';
  if (spec.enclosurePlace === 'inner') return ''; // interiors only for outer seals
  const r = enclosureBaseRadius(spec);

  // A plain cross/X needs no clipping — the diagonals already fit the shape.
  if (fill === 'cross') return crossDiagonals(type, cx, cy, r);

  // Hatch / cross-hatch: parallel lines clipped to the enclosure outline.
  const { clipShape, bound } = clipForEnclosure(type, cx, cy, r);
  const clipId = `enc-interior${idSuffix}`;
  let inner = '';
  if (fill === 'hatch') inner = hatchLines(cx, cy, bound, 45, 15);
  else if (fill === 'crosshatch') inner = hatchLines(cx, cy, bound, 45, 17) + hatchLines(cx, cy, bound, -45, 17);
  return (
    `<defs><clipPath id="${clipId}">${clipShape}</clipPath></defs>` +
    `<g clip-path="url(#${clipId})">${inner}</g>`
  );
}

// Two diagonals across the enclosure (an X for box/circle, a + for diamond).
function crossDiagonals(type, cx, cy, r) {
  if (type === 'box') {
    const h = r * 0.85;
    return line(cx - h, cy - h, cx + h, cy + h) + line(cx - h, cy + h, cx + h, cy - h);
  }
  if (type === 'diamond') {
    return line(cx, cy - r, cx, cy + r) + line(cx - r, cy, cx + r, cy);
  }
  // circle / double_ring: an X along the 45 degree diameters.
  const a = 45 * D2R;
  const [x1, y1] = pt(cx, cy, r, a);
  const [x2, y2] = pt(cx, cy, r, a + Math.PI);
  const [x3, y3] = pt(cx, cy, r, a + Math.PI / 2);
  const [x4, y4] = pt(cx, cy, r, a + (3 * Math.PI) / 2);
  return line(x1, y1, x2, y2) + line(x3, y3, x4, y4);
}

// A clip-region shape matching the enclosure, plus a half-extent for the hatch.
function clipForEnclosure(type, cx, cy, r) {
  if (type === 'box') {
    const s = r * 1.7;
    return {
      clipShape: `<rect x="${f(cx - s / 2)}" y="${f(cy - s / 2)}" width="${f(s)}" height="${f(s)}"/>`,
      bound: s / 2,
    };
  }
  if (type === 'diamond') {
    const pts = [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]]
      .map((p) => `${f(p[0])},${f(p[1])}`)
      .join(' ');
    return { clipShape: `<polygon points="${pts}"/>`, bound: r };
  }
  return { clipShape: `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/>`, bound: r };
}

// Parallel lines at `angleDeg`, spaced by `gap`, covering a square of half-extent
// `bound`. Meant to be clipped to the enclosure shape.
function hatchLines(cx, cy, bound, angleDeg, gap) {
  const ext = bound * 1.5;
  const a = angleDeg * D2R;
  const dx = Math.cos(a);
  const dy = Math.sin(a);
  const px = -dy; // perpendicular offset direction
  const py = dx;
  let d = '';
  for (let off = -ext; off <= ext + 0.01; off += gap) {
    const mx = cx + px * off;
    const my = cy + py * off;
    d += line(mx - dx * ext, my - dy * ext, mx + dx * ext, my + dy * ext);
  }
  return d;
}

// Radial compass: N spokes from an inner radius to armLength, with a terminal
// operator at each tip and optional hash bars along each spoke.
function radialSkeleton(spec, cx, cy) {
  const arms = Math.max(1, spec.arms || 8);
  // Boundary-anchored arms start at the hub edge when the enclosure is "inner".
  const inner = spec.enclosurePlace === 'inner'
    ? hubRadius(spec) + 8
    : spec.anchorSize + 6;
  let d = '';
  for (let i = 0; i < arms; i++) {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / arms;
    const outer = armLen(spec, i, spec.armLength); // per-arm length variation
    const [ix, iy] = pt(cx, cy, inner, angle);
    const [ox, oy] = pt(cx, cy, outer, angle);
    // Curved spokes bow each arm into a sun/swirl ray; bow 0 stays straight.
    d += curvedLine(ix, iy, ox, oy, (spec.armCurve || 0) / 100);
    d += terminal(terminalAt(spec, i), ox, oy, angle, spec.terminalSize, spec.hookDir);
    if (spec.repeat === 'bars') {
      d += hashBars(cx, cy, angle, inner + 14, outer - 14, spec.repeatCount, spec.terminalSize * 0.8);
    }
  }
  return d;
}

// Single dominant vertical axis with a terminal at top and bottom.
function verticalSkeleton(spec, cx, cy) {
  const len = spec.armLength;
  const inner = spec.anchorSize + 6;
  let d = '';
  // up
  let [ix, iy] = pt(cx, cy, inner, -Math.PI / 2);
  let [ox, oy] = pt(cx, cy, len, -Math.PI / 2);
  d += line(ix, iy, ox, oy);
  d += terminal(terminalAt(spec, 0), ox, oy, -Math.PI / 2, spec.terminalSize, spec.hookDir);
  if (spec.repeat === 'bars') {
    d += hashBars(cx, cy, -Math.PI / 2, inner + 14, len - 14, spec.repeatCount, spec.terminalSize * 0.9);
  }
  // down
  [ix, iy] = pt(cx, cy, inner, Math.PI / 2);
  [ox, oy] = pt(cx, cy, len, Math.PI / 2);
  d += line(ix, iy, ox, oy);
  d += terminal(terminalAt(spec, 1), ox, oy, Math.PI / 2, spec.terminalSize, spec.hookDir);
  if (spec.repeat === 'bars') {
    d += hashBars(cx, cy, Math.PI / 2, inner + 14, len - 14, spec.repeatCount, spec.terminalSize * 0.9);
  }
  return d;
}

// Bilateral gate: a strong vertical spine with mirrored side arms and crossbars,
// terminals facing outward. (Grammar Section 6.3.)
function bilateralSkeleton(spec, cx, cy) {
  const len = spec.armLength;
  const half = len; // spine half-height
  let d = '';
  // Vertical spine.
  d += line(cx, cy - half, cx, cy + half);

  const pairs = bilateralPairs(spec);
  const side = spec.armLength * 0.78;
  let slot = 0;
  for (let i = 0; i < pairs; i++) {
    // Distribute side arms along the spine, biased above centre.
    const t = pairs === 1 ? 0 : (i / (pairs - 1)) * 1.2 - 0.6;
    const yy = cy + t * half * 0.7;
    // right arm (angle 0), left arm (angle PI)
    for (const angle of [0, Math.PI]) {
      const [ox, oy] = pt(cx, yy, side, angle);
      d += line(cx, yy, ox, oy);
      d += terminal(terminalAt(spec, slot++), ox, oy, angle, spec.terminalSize, spec.hookDir);
    }
  }
  // Crossbars across the spine = repetition.
  if (spec.repeat === 'bars' && spec.repeatCount > 0) {
    d += hashBars(cx, cy, Math.PI / 2, -half + 16, half - 16, spec.repeatCount, side * 0.5);
  }
  // Terminals capping the spine (the last two slots).
  d += terminal(terminalAt(spec, slot++), cx, cy - half, -Math.PI / 2, spec.terminalSize, spec.hookDir);
  d += terminal(terminalAt(spec, slot++), cx, cy + half, Math.PI / 2, spec.terminalSize, spec.hookDir);
  return d;
}

// Grid / lattice: a #-style frame, terminals at the four protruding ends.
function gridSkeleton(spec, cx, cy) {
  const s = spec.armLength * 0.95;
  const off = s * 0.42; // distance of the inner lines from centre
  let d = '';
  // Two vertical, two horizontal lines forming a hash.
  d += line(cx - off, cy - s, cx - off, cy + s);
  d += line(cx + off, cy - s, cx + off, cy + s);
  d += line(cx - s, cy - off, cx + s, cy - off);
  d += line(cx - s, cy + off, cx + s, cy + off);
  // Terminals on the eight protruding ends.
  const ends = [
    [cx - off, cy - s, -Math.PI / 2],
    [cx + off, cy - s, -Math.PI / 2],
    [cx - off, cy + s, Math.PI / 2],
    [cx + off, cy + s, Math.PI / 2],
    [cx - s, cy - off, Math.PI],
    [cx - s, cy + off, Math.PI],
    [cx + s, cy - off, 0],
    [cx + s, cy + off, 0],
  ];
  ends.forEach(([x, y, a], i) => {
    d += terminal(terminalAt(spec, i), x, y, a, spec.terminalSize, spec.hookDir);
  });
  return d;
}

// Ladder: a vertical spine crossed by N horizontal rungs, each rung reaching out
// to a terminal on the left and right. A stacked-bar form (grammar Section 5.2),
// the family of Lukkuhringur and Brýnslustafur.
function ladderSkeleton(spec, cx, cy) {
  const rungs = Math.max(1, spec.arms || 4);
  const half = spec.armLength; // spine half-height
  const width = spec.armLength * 0.85; // base rung half-width
  let d = '';
  // Vertical spine.
  d += line(cx, cy - half, cx, cy + half);
  let slot = 0;
  for (let i = 0; i < rungs; i++) {
    const t = rungs === 1 ? 0.5 : i / (rungs - 1);
    const yy = cy - half + t * (2 * half);
    for (const angle of [Math.PI, 0]) {
      // Left ends use even slots, right ends odd, so per-arm terminals alternate
      // sides predictably (e.g. forks one side, hooks the other).
      const w = armLen(spec, slot, width);
      const [ox, oy] = pt(cx, yy, w, angle);
      d += line(cx, yy, ox, oy);
      d += terminal(terminalAt(spec, slot++), ox, oy, angle, spec.terminalSize, spec.hookDir);
    }
  }
  return d;
}

// Bind-rune (textual/formulaic): a vertical spine hung with glyphs at evenly
// distributed heights, each on a chosen side. Not a spatial diagram — this is
// the name-stave family (Freyr, Fjölnir, ...). Grammar Section 10.
//   spec.runes : [ { side: 'left'|'right'|'both'|'cross', glyph } ]
function bindruneSkeleton(spec, cx, cy) {
  const H = spec.armLength;
  let d = line(cx, cy - H, cx, cy + H); // the spine
  const runes = spec.runes || [];
  const n = runes.length;
  const gsize = Math.max(16, Math.min(80, spec.armLength * 0.34));
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : 0.14 + (i / (n - 1)) * 0.72;
    const py = cy - H + t * (2 * H);
    d += drawGlyph(runes[i].glyph, cx, py, runes[i].side || 'right', gsize);
  }
  return d;
}

// One spine glyph, dispatched by side. 'both' mirrors it; 'cross' is a crossbar.
function drawGlyph(glyph, px, py, side, size) {
  if (side === 'cross') {
    return line(px - size, py, px + size, py);
  }
  if (side === 'both') {
    return drawGlyphArm(glyph, px, py, 0, size) + drawGlyphArm(glyph, px, py, Math.PI, size);
  }
  return drawGlyphArm(glyph, px, py, side === 'left' ? Math.PI : 0, size);
}

// A glyph reaching out from the spine along `angle` (0 right, PI left).
function drawGlyphArm(glyph, px, py, angle, size) {
  const [ex, ey] = pt(px, py, size, angle);
  switch (glyph) {
    case 'arm':
      return line(px, py, ex, ey);
    case 'fork':
      return line(px, py, ex, ey) + terminal('fork', ex, ey, angle, size * 0.55, 'out');
    case 'hook':
      return line(px, py, ex, ey) + terminal('hook', ex, ey, angle, size * 0.7, 'out');
    case 'ring':
      return line(px, py, ex, ey) + terminal('circle', ex, ey, angle, size * 0.7, 'out');
    case 'curl':
      return line(px, py, ex, ey) + terminal('spiral', ex, ey, angle, size * 0.85, 'out');
    case 'branch': {
      // An upward-slanting twig (rune-like), tilted toward the outward side.
      const bAngle = -Math.PI / 2 + (angle === 0 ? Math.PI / 4 : -Math.PI / 4);
      const [bx, by] = pt(px, py, size, bAngle);
      return line(px, py, bx, by);
    }
    default:
      return line(px, py, ex, ey);
  }
}
