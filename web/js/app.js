// SPDX-License-Identifier: MIT
// app.js — UI wiring for the Galdrastafur builder.
import { renderStave, terminalSlots } from './render.js';
import { analyze, CATEGORIES, loadWeightsFromDoc } from './analysis.js';
import { PRESETS } from './presets.js';

// Default spec.
const spec = {
  skeleton: 'radial',
  arms: 8,
  armLength: 150,
  lengthJitter: 0, // per-arm length variation, percent (0..40)
  armCurve: 0, // radial/cross spoke bow, percent (-40..40)
  anchor: 'ring',
  anchorSize: 16,
  terminal: 'fork',
  terminalMode: 'uniform', // 'uniform' | 'varied'
  terminals: [], // per-arm terminal types when terminalMode === 'varied'
  terminalSize: 22,
  hookDir: 'out',
  repeat: 'bars',
  repeatCount: 3,
  enclosure: 'none',
  enclosureLayers: 1, // concentric nested copies (1..4)
  enclosurePlace: 'outer', // 'outer' boundary | 'inner' hub (boundary-anchored arms)
  enclosureFill: 'none', // interior: 'none' | 'cross' | 'hatch' | 'crosshatch'
  companion: null, // optional secondary figure: { spec, side, scale }
  runeCount: 4, // bind-rune mode: number of spine glyphs
  runes: [], // bind-rune glyphs: [ { side, glyph } ]
};

// Bind-rune glyph + side choices for the dynamic editor.
const GLYPH_OPTIONS = [
  ['branch', 'Branch'],
  ['fork', 'Fork'],
  ['hook', 'Hook'],
  ['ring', 'Ring'],
  ['curl', 'Curl'],
  ['arm', 'Arm'],
];
const SIDE_OPTIONS = [
  ['left', 'Left'],
  ['right', 'Right'],
  ['both', 'Both'],
  ['cross', 'Cross'],
];
const pickGlyph = () => GLYPH_OPTIONS[Math.floor(Math.random() * GLYPH_OPTIONS.length)][0];
const pickSide = () => SIDE_OPTIONS[Math.floor(Math.random() * SIDE_OPTIONS.length)][0];

// Seed a runes array of length n, preserving existing entries.
function ensureRunes(n) {
  const cur = spec.runes || [];
  spec.runes = Array.from({ length: n }, (_, i) => cur[i] || { side: i % 2 ? 'left' : 'right', glyph: 'fork' });
}

// Canned companion shapes the UI can attach beside the primary motif. Each is a
// complete sub-spec (no nested companion). 'copy' is special — handled at render
// time as a live, shrunk copy of the current main figure.
const companionBase = {
  lengthJitter: 0,
  armCurve: 0,
  terminalMode: 'uniform',
  terminals: [],
  hookDir: 'out',
  enclosureLayers: 1,
  enclosurePlace: 'outer',
  enclosureFill: 'none',
};
const COMPANION_SHAPES = {
  bindrune: { ...companionBase, skeleton: 'vertical', arms: 2, armLength: 95, anchor: 'dot', anchorSize: 6, terminal: 'fork', terminalSize: 16, repeat: 'bars', repeatCount: 3, enclosure: 'none' },
  radial: { ...companionBase, skeleton: 'radial', arms: 6, armLength: 90, anchor: 'circle', anchorSize: 8, terminal: 'hook', terminalSize: 14, repeat: 'none', repeatCount: 2, enclosure: 'none' },
  box: { ...companionBase, skeleton: 'cross', arms: 4, armLength: 70, anchor: 'dot', anchorSize: 5, terminal: 'none', terminalSize: 12, repeat: 'none', repeatCount: 2, enclosure: 'box', enclosureFill: 'cross' },
  cross: { ...companionBase, skeleton: 'cross', arms: 4, armLength: 85, anchor: 'ring', anchorSize: 8, terminal: 'crescent', terminalSize: 14, repeat: 'none', repeatCount: 2, enclosure: 'none' },
};
const COMPANION_SCALE = { bindrune: 0.42, radial: 0.4, box: 0.45, cross: 0.42, copy: 0.4 };

// Build a companion descriptor for a given type + side. 'copy' carries no spec
// (the renderer mirrors the live main figure); other types clone a canned shape.
function makeCompanionByType(type, side) {
  if (type === 'copy') return { type: 'copy', side, scale: COMPANION_SCALE.copy };
  return { type, side, scale: COMPANION_SCALE[type] || 0.42, spec: structuredClone(COMPANION_SHAPES[type]) };
}

// Use another stave preset's figure as the companion (its own companion is
// stripped to avoid nesting).
function makeCompanionFromPreset(index, side) {
  const sub = structuredClone(PRESETS[index].spec);
  delete sub.companion;
  return { type: 'preset', presetIndex: index, side, scale: 0.4, spec: sub };
}

// Which companionType-select value represents an existing companion.
function companionTypeOf(companion) {
  if (!companion) return 'none';
  if (companion.type === 'preset' && companion.presetIndex != null) return `preset:${companion.presetIndex}`;
  if (companion.type === 'copy' || COMPANION_SHAPES[companion.type]) return companion.type;
  return 'bindrune'; // defensive fallback; presets tag their companions
}

// Terminal choices shared by the uniform select, the per-arm selects, and randomize.
const TERMINAL_OPTIONS = [
  ['none', 'None'],
  ['fork', 'Fork'],
  ['hook', 'Hook'],
  ['crescent', 'Crescent'],
  ['circle', 'Loop'],
  ['spiral', 'Spiral'],
  ['tines', 'Tines'],
  ['crossbar', 'Crossbar'],
  ['arrow', 'Arrow'],
];

const $ = (id) => document.getElementById(id);

// Bind a control element to a spec field, optionally coercing to number.
function bind(id, field, { number = false } = {}) {
  const el = $(id);
  if (!el) return;
  // Initialise control from spec.
  el.value = spec[field];
  el.addEventListener('input', () => {
    spec[field] = number ? Number(el.value) : el.value;
    if (id.endsWith('-range')) {
      const out = $(`${id}-val`);
      if (out) out.textContent = el.value;
    }
    update();
  });
  if (id.endsWith('-range')) {
    const out = $(`${id}-val`);
    if (out) out.textContent = el.value;
  }
}

function update() {
  // Render the stave.
  const svg = renderStave(spec);
  $('stage').innerHTML = svg;

  // Run the grammar analysis and paint the panel.
  const result = analyze(spec);
  renderAnalysis(result);
}

// Show/hide the uniform vs. per-arm terminal controls and, in varied mode,
// (re)build one small <select> per terminal slot for the current skeleton.
function refreshTerminalUI() {
  const varied = spec.terminalMode === 'varied';
  // Toggle display directly: the `hidden` attribute is overridden by the
  // `.controls label { display: block }` / `.per-arm { display: grid }` rules.
  $('terminal-uniform-row').style.display = varied ? 'none' : '';
  const wrap = $('per-arm');
  wrap.style.display = varied ? 'grid' : 'none';
  if (!varied) return;

  const slots = terminalSlots(spec);
  // Resize/seed the per-arm array, preserving existing choices.
  const cur = spec.terminals || [];
  spec.terminals = Array.from({ length: slots }, (_, i) => cur[i] || spec.terminal || 'fork');

  wrap.innerHTML = spec.terminals
    .map(
      (val, i) => `
      <label class="per-arm-item"><span>#${i + 1}</span>
        <select data-arm="${i}">${TERMINAL_OPTIONS.map(
          ([v, l]) => `<option value="${v}"${v === val ? ' selected' : ''}>${l}</option>`
        ).join('')}</select>
      </label>`
    )
    .join('');

  wrap.querySelectorAll('select[data-arm]').forEach((sel) => {
    sel.addEventListener('change', () => {
      spec.terminals[Number(sel.dataset.arm)] = sel.value;
      update();
    });
  });
}

// Show the bind-rune glyph editor only in bind-rune mode, and (re)build one
// row (side + glyph selects) per spine glyph.
function refreshBindruneUI() {
  const on = spec.skeleton === 'bindrune';
  $('bindrune-fieldset').style.display = on ? '' : 'none';
  if (!on) return;
  ensureRunes(spec.runeCount || 4);

  const opts = (list, val) =>
    list.map(([v, l]) => `<option value="${v}"${v === val ? ' selected' : ''}>${l}</option>`).join('');
  $('bindrune-glyphs').innerHTML = spec.runes
    .map(
      (r, i) => `
      <label class="per-arm-item"><span>#${i + 1}</span>
        <select data-rune-side="${i}">${opts(SIDE_OPTIONS, r.side)}</select>
        <select data-rune-glyph="${i}">${opts(GLYPH_OPTIONS, r.glyph)}</select>
      </label>`
    )
    .join('');

  $('bindrune-glyphs').querySelectorAll('select[data-rune-side]').forEach((sel) => {
    sel.addEventListener('change', () => {
      spec.runes[Number(sel.dataset.runeSide)].side = sel.value;
      update();
    });
  });
  $('bindrune-glyphs').querySelectorAll('select[data-rune-glyph]').forEach((sel) => {
    sel.addEventListener('change', () => {
      spec.runes[Number(sel.dataset.runeGlyph)].glyph = sel.value;
      update();
    });
  });
}

function renderAnalysis(r) {
  const maxScore = Math.max(1, ...Object.values(r.function_scores));

  const bars = CATEGORIES.map((c) => {
    const score = r.function_scores[c];
    const pct = Math.max(0, (score / maxScore) * 100);
    const lead = r.ranked[0] && r.ranked[0].key === c && score > 0;
    return `
      <div class="score-row${lead ? ' lead' : ''}">
        <span class="score-label">${c.replace(/_/g, ' ')}</span>
        <span class="score-track"><span class="score-fill" style="width:${pct}%"></span></span>
        <span class="score-num">${score}</span>
      </div>`;
  }).join('');

  const hyps = r.top_hypotheses.length
    ? r.top_hypotheses.map((h, i) => `<li><span class="rank">${i + 1}</span>${h}</li>`).join('')
    : '<li class="muted">No dominant function — add distinctive features.</li>';

  const feats = r.observed_features.length
    ? r.observed_features.map((feat) => `<span class="chip">${feat}</span>`).join('')
    : '<span class="muted">—</span>';

  $('analysis').innerHTML = `
    <div class="a-block">
      <h3>Top hypotheses</h3>
      <ol class="hyps">${hyps}</ol>
      <div class="meta">
        <span><strong>Structure:</strong> ${r.dominant_structure.replace(/_/g, ' ')}</span>
        <span><strong>Confidence:</strong> <span class="conf ${r.confidence}">${r.confidence}</span></span>
        <span><strong>Basis:</strong> ${r.prediction_basis.replace(/_/g, ' ')}</span>
        <span><strong>Weights:</strong> ${r.weights_source}</span>
      </div>
    </div>
    <div class="a-block">
      <h3>Function scores <span class="hint">(§8 heuristic table)</span></h3>
      <div class="scores">${bars}</div>
    </div>
    <div class="a-block">
      <h3>Observed features</h3>
      <div class="chips">${feats}</div>
    </div>
    <details class="a-block">
      <summary>JSON output (§12 schema)</summary>
      <pre>${escapeHtml(JSON.stringify(toJson(r), null, 2))}</pre>
    </details>`;
}

function toJson(r) {
  return {
    primary_type: r.primary_type,
    dominant_structure: r.dominant_structure,
    observed_features: r.observed_features,
    function_scores: r.function_scores,
    top_hypotheses: r.top_hypotheses,
    prediction_basis: r.prediction_basis,
    confidence: r.confidence,
  };
}

function escapeHtml(s) {
  return s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
}

// --- Randomize ---
const CHOICES = {
  skeleton: ['radial', 'cross', 'vertical', 'bilateral', 'grid', 'ladder', 'bindrune'],
  arms: [4, 5, 6, 8, 12],
  anchor: ['none', 'dot', 'circle', 'ring', 'circled_cross', 'cross', 'eye'],
  terminal: ['none', 'fork', 'hook', 'crescent', 'circle', 'spiral', 'tines', 'crossbar', 'arrow'],
  hookDir: ['in', 'out'],
  repeat: ['none', 'bars'],
  enclosure: ['none', 'circle', 'double_ring', 'box', 'diamond', 'partial_ring'],
};
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function randomize() {
  spec.skeleton = pick(CHOICES.skeleton);
  spec.arms = pick(CHOICES.arms);
  spec.anchor = pick(CHOICES.anchor);
  const realTerminals = CHOICES.terminal.filter((t) => t !== 'none');
  spec.terminal = pick(realTerminals);
  spec.hookDir = pick(CHOICES.hookDir);
  spec.repeat = pick(CHOICES.repeat);
  spec.repeatCount = 1 + Math.floor(Math.random() * 4);
  spec.enclosure = pick(CHOICES.enclosure);
  spec.enclosureLayers = spec.enclosure === 'none' ? 1 : pick([1, 1, 2, 3]);
  spec.enclosurePlace = spec.enclosure === 'none' ? 'outer' : pick(['outer', 'outer', 'inner']);
  spec.enclosureFill =
    spec.enclosure === 'none' || spec.enclosurePlace === 'inner'
      ? 'none'
      : pick(['none', 'none', 'cross', 'hatch', 'crosshatch']);
  const ctype = pick(['none', 'none', 'none', 'bindrune', 'radial', 'box', 'cross', 'copy']);
  spec.companion = ctype === 'none' ? null : makeCompanionByType(ctype, pick(['right', 'bottom']));
  spec.lengthJitter = pick([0, 0, 0, 10, 20]); // usually crisp, sometimes organic
  spec.armCurve = ['radial', 'cross'].includes(spec.skeleton) ? pick([0, 0, 0, 15, -15, 25]) : 0;
  // Occasionally produce a varied stave with a different terminal per arm.
  spec.terminalMode = pick(['uniform', 'varied']);
  if (spec.terminalMode === 'varied') {
    spec.terminals = Array.from({ length: terminalSlots(spec) }, () => pick(realTerminals));
  }
  // Bind-rune mode: fresh random glyphs.
  if (spec.skeleton === 'bindrune') {
    spec.companion = null; // keep name-staves clean
    spec.runeCount = 3 + Math.floor(Math.random() * 4);
    spec.runes = Array.from({ length: spec.runeCount }, () => ({ side: pickSide(), glyph: pickGlyph() }));
  }
  clearPreset();
  syncControls();
  update();
}

// Push current spec values back into the form controls.
function syncControls() {
  for (const [id, field] of CONTROL_MAP) {
    const el = $(id);
    if (!el) continue;
    el.value = spec[field];
    if (id.endsWith('-range')) {
      const out = $(`${id}-val`);
      if (out) out.textContent = el.value;
    }
  }
  $('terminalMode').value = spec.terminalMode;
  $('companionType').value = companionTypeOf(spec.companion);
  $('companionSide').value = spec.companion ? spec.companion.side || 'right' : 'right';
  $('runeCount-range').value = spec.runeCount || 4;
  $('runeCount-range-val').textContent = spec.runeCount || 4;
  refreshTerminalUI();
  refreshBindruneUI();
}

const CONTROL_MAP = [
  ['skeleton', 'skeleton'],
  ['arms', 'arms'],
  ['armLength-range', 'armLength'],
  ['lengthJitter-range', 'lengthJitter'],
  ['armCurve-range', 'armCurve'],
  ['anchor', 'anchor'],
  ['anchorSize-range', 'anchorSize'],
  ['terminal', 'terminal'],
  ['terminalSize-range', 'terminalSize'],
  ['hookDir', 'hookDir'],
  ['repeat', 'repeat'],
  ['repeatCount-range', 'repeatCount'],
  ['enclosure', 'enclosure'],
  ['enclosureLayers-range', 'enclosureLayers'],
  ['enclosurePlace', 'enclosurePlace'],
  ['enclosureFill', 'enclosureFill'],
];

// --- Export ---
function currentSvgString() {
  // Re-render without the page background var so exports are transparent-ready,
  // but keep an explicit paper fill for standalone files.
  return renderStave(spec)
    .replace('var(--paper, #f4ecd8)', '#f4ecd8');
}

function download(filename, blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function exportSvg() {
  download('galdrastafur.svg', new Blob([currentSvgString()], { type: 'image/svg+xml' }));
}

function exportPng() {
  const svg = currentSvgString();
  const img = new Image();
  const svgBlob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  img.onload = () => {
    const scale = 3; // ~1260px
    const canvas = document.createElement('canvas');
    canvas.width = 420 * scale;
    canvas.height = 420 * scale;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    canvas.toBlob((b) => download('galdrastafur.png', b), 'image/png');
  };
  img.src = url;
}

// --- Presets ---
function setupPresets() {
  const sel = $('preset');
  PRESETS.forEach((p, i) => {
    const o = document.createElement('option');
    o.value = String(i);
    o.textContent = p.name;
    sel.appendChild(o);
  });

  sel.addEventListener('change', () => {
    if (sel.value === '') {
      $('preset-note').textContent = '';
      return;
    }
    const p = PRESETS[Number(sel.value)];
    // Seed defaults for fields a preset may omit (e.g. lengthJitter), so a
    // preset always looks the same regardless of the prior control state.
    Object.assign(
      spec,
      { lengthJitter: 0, armCurve: 0, enclosureLayers: 1, enclosurePlace: 'outer', enclosureFill: 'none', companion: null },
      structuredClone(p.spec)
    );
    $('preset-note').textContent = p.class
      ? `(${p.class.replace(/_/g, ' ')}) ${p.note}`
      : p.note;
    syncControls(); // sets control values directly (no events fired)
    update();
  });

  // Editing any control by hand reverts the picker to "custom".
  const controls = document.querySelector('.controls');
  const onEdit = (e) => {
    if (e.target.id !== 'preset') clearPreset();
  };
  controls.addEventListener('input', onEdit);
  controls.addEventListener('change', onEdit);
}

function clearPreset() {
  const sel = $('preset');
  if (sel.value !== '') {
    sel.value = '';
    $('preset-note').textContent = '';
  }
}

// --- Init ---
function init() {
  bind('skeleton', 'skeleton');
  bind('arms', 'arms', { number: true });
  bind('armLength-range', 'armLength', { number: true });
  bind('lengthJitter-range', 'lengthJitter', { number: true });
  bind('armCurve-range', 'armCurve', { number: true });
  bind('anchor', 'anchor');
  bind('anchorSize-range', 'anchorSize', { number: true });
  bind('terminal', 'terminal');
  bind('terminalSize-range', 'terminalSize', { number: true });
  bind('hookDir', 'hookDir');
  bind('repeat', 'repeat');
  bind('repeatCount-range', 'repeatCount', { number: true });
  bind('enclosure', 'enclosure');
  bind('enclosureLayers-range', 'enclosureLayers', { number: true });
  bind('enclosurePlace', 'enclosurePlace');
  bind('enclosureFill', 'enclosureFill');

  // Terminal mode toggle (not in CONTROL_MAP — it drives the per-arm UI).
  $('terminalMode').value = spec.terminalMode;
  $('terminalMode').addEventListener('change', () => {
    spec.terminalMode = $('terminalMode').value;
    refreshTerminalUI();
    update();
  });
  // Companion figure (not in CONTROL_MAP — it builds a sub-spec object).
  // Populate the "From a preset" optgroup with every stave preset.
  const group = $('companionPresetGroup');
  PRESETS.forEach((p, i) => {
    const o = document.createElement('option');
    o.value = `preset:${i}`;
    o.textContent = p.name;
    group.appendChild(o);
  });
  $('companionType').value = companionTypeOf(spec.companion);
  $('companionSide').value = spec.companion ? spec.companion.side || 'right' : 'right';
  $('companionType').addEventListener('change', () => {
    const type = $('companionType').value;
    const side = $('companionSide').value;
    if (type === 'none') spec.companion = null;
    else if (type.startsWith('preset:')) spec.companion = makeCompanionFromPreset(Number(type.slice(7)), side);
    else spec.companion = makeCompanionByType(type, side);
    update();
  });
  $('companionSide').addEventListener('change', () => {
    if (spec.companion) {
      spec.companion.side = $('companionSide').value;
      update();
    }
  });
  // Slot count depends on skeleton & arm count, so rebuild per-arm UI on change.
  $('skeleton').addEventListener('change', () => {
    refreshTerminalUI();
    refreshBindruneUI();
    update();
  });
  // Bind-rune glyph count.
  $('runeCount-range').addEventListener('input', () => {
    spec.runeCount = Number($('runeCount-range').value);
    $('runeCount-range-val').textContent = spec.runeCount;
    refreshBindruneUI();
    update();
  });
  $('arms').addEventListener('change', () => {
    refreshTerminalUI();
    update();
  });

  $('randomize').addEventListener('click', randomize);
  $('export-svg').addEventListener('click', exportSvg);
  $('export-png').addEventListener('click', exportPng);

  setupPresets();
  refreshTerminalUI();
  refreshBindruneUI();
  update(); // render immediately with built-in fallback weights

  // Then pull the §8 weights from the grammar doc and re-score (if reachable).
  loadWeightsFromDoc().then((result) => {
    if (result.loaded) update();
  });
}

document.addEventListener('DOMContentLoaded', init);
