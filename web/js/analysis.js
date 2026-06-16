// SPDX-License-Identifier: MIT
// analysis.js
// Score a stave spec against the feature -> function heuristic table in
// Section 8 of data/instructions/galdrastafir_symbolic_structure_analysis.md,
// and produce ranked functional hypotheses plus the JSON-like output from §12.
//
// This is the link between the *drawing* tool and the *grammar*: as the geometry
// changes, the predicted broad function changes with it.

// Functional categories = the seven scored columns of the Section 8 table.
export const CATEGORIES = [
  'protection',
  'binding',
  'navigation',
  'attraction_retrieval',
  'reconciliation',
  'healing',
  'harm',
];

const LABELS = {
  protection: 'Protection / warding',
  binding: 'Binding / locking / restraint',
  navigation: 'Navigation / wayfinding',
  attraction_retrieval: 'Attraction / retrieval',
  reconciliation: 'Reconciliation / relational',
  healing: 'Healing / restoration',
  harm: 'Hostile / coercive',
};

// Each weight row mirrors a line of the Section 8 table. Order is the CATEGORIES
// array above: [protection, binding, navigation, attraction, reconciliation, healing, harm].
const WEIGHTS = {
  radial_symmetry: [3, 1, 3, 0, 0, 1, 1],
  bilateral_symmetry: [1, 3, 0, 1, 3, 1, 1],
  strong_central_circle: [2, 1, 2, 1, 1, 2, 0],
  outer_complete_circle: [3, 2, 1, 0, 1, 2, -1],
  grid_box_enclosure: [1, 3, 0, 0, 1, 1, 1],
  diamond_enclosure: [1, 2, 0, 0, 1, 1, 1],
  forked_terminals: [3, 1, 1, 0, 0, 0, 2],
  hooks_inward: [0, 3, 0, 3, 1, 0, 1],
  hooks_outward: [2, 1, 0, 0, 0, 1, 1],
  repeated_tines_bars: [1, 3, 0, 0, 1, 1, 1],
  arrow_terminals: [1, 0, 1, 0, 0, 0, 3],
  cup_crescent_terminals: [1, 1, 0, 2, 1, 2, 0],
  paired_loops_circles: [1, 1, 0, 2, 3, 1, 0],
  // Generator extension (not in the §8 doc): concentric/nested enclosures
  // emphasise sealing and containment.
  nested_enclosure: [2, 2, 0, 0, 1, 1, -1],
};

// Where the active weights came from — updated by loadWeightsFromDoc().
let WEIGHTS_SOURCE = 'built-in defaults';

// Maps the §8 table row labels (left column) to the internal WEIGHTS keys.
// Only geometry-relevant rows the analyzer actually uses are listed; contextual
// rows (door/threshold, ship/travel, etc.) are intentionally ignored.
const LABEL_TO_KEY = {
  'Radial symmetry': 'radial_symmetry',
  'Bilateral symmetry': 'bilateral_symmetry',
  'Strong central circle': 'strong_central_circle',
  'Outer complete circle': 'outer_complete_circle',
  'Grid/box enclosure': 'grid_box_enclosure',
  'Diamond enclosure': 'diamond_enclosure',
  'Forked/trident terminals': 'forked_terminals',
  'Hooks facing inward': 'hooks_inward',
  'Hooks facing outward': 'hooks_outward',
  'Repeated tines/bars': 'repeated_tines_bars',
  'Arrow/point terminals': 'arrow_terminals',
  'Cup/crescent terminals': 'cup_crescent_terminals',
  'Paired loops/circles': 'paired_loops_circles',
};

// Fetch the grammar document and overwrite the in-memory WEIGHTS with the §8
// table so edits to the doc flow into the analyzer. Falls back to the built-in
// defaults (leaving WEIGHTS untouched) if the fetch or parse fails — so the app
// still works from file:// or offline.
export async function loadWeightsFromDoc(
  url = '/data/instructions/galdrastafir_symbolic_structure_analysis.md'
) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const parsed = parseWeightTable(await res.text());
    const keys = Object.keys(parsed || {});
    if (!keys.length) throw new Error('no §8 rows parsed');
    for (const [k, v] of Object.entries(parsed)) WEIGHTS[k] = v;
    WEIGHTS_SOURCE = 'grammar doc §8';
    return { loaded: true, source: WEIGHTS_SOURCE, count: keys.length };
  } catch (e) {
    WEIGHTS_SOURCE = 'built-in defaults';
    return { loaded: false, source: WEIGHTS_SOURCE, error: String(e) };
  }
}

// Parse the "| Feature | Protection | … | Harm |" table into { key: [7 ints] }.
function parseWeightTable(md) {
  const lines = md.split(/\r?\n/);
  let i = lines.findIndex(
    (l) => /^\|\s*Feature\s*\|/.test(l) && /Protection/.test(l) && /Harm/.test(l)
  );
  if (i < 0) return null;
  i += 2; // skip the header row and the |---| separator
  const out = {};
  for (; i < lines.length; i++) {
    if (!lines[i].trim().startsWith('|')) break; // end of table
    const cells = lines[i].split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length < 8) continue;
    const key = LABEL_TO_KEY[cells[0]];
    if (!key) continue;
    const nums = cells.slice(1, 8).map((c) => parseInt(c, 10));
    if (nums.some((n) => Number.isNaN(n))) continue;
    out[key] = nums;
  }
  return out;
}

// Translate a spec into the set of active heuristic features, then sum weights.
export function analyze(spec) {
  // Bind-runes are textual/formulaic, not diagrammatic — per grammar §10 they
  // encode a name or formula, so geometric function scoring does not apply.
  if (spec.skeleton === 'bindrune') return analyzeBindrune(spec);

  const features = [];
  const observed = [];
  const scores = Object.fromEntries(CATEGORIES.map((c) => [c, 0]));

  const add = (key, label) => {
    features.push(key);
    if (label) observed.push(label);
  };

  // --- Skeleton / symmetry ---
  if (spec.skeleton === 'radial' || spec.skeleton === 'cross') {
    add('radial_symmetry', `${spec.skeleton === 'cross' ? 'fourfold' : armWord(spec.arms)} radial symmetry`);
  }
  if (spec.skeleton === 'bilateral' || spec.skeleton === 'vertical') {
    add('bilateral_symmetry', 'bilateral / axial symmetry');
  }
  if (spec.skeleton === 'grid') {
    add('grid_box_enclosure', 'grid / lattice skeleton');
  }
  if (spec.skeleton === 'ladder') {
    // Stacked bars: strengthening / sequence / binding (grammar §5.2, §5.4).
    add('repeated_tines_bars', 'ladder / stacked-bar skeleton');
  }
  // Curved spokes are aesthetic (no weight change), but worth noting.
  if (spec.armCurve && (spec.skeleton === 'radial' || spec.skeleton === 'cross')) {
    observed.push('curved arms');
  }

  // --- Central anchor ---
  if (['circle', 'ring', 'circled_cross', 'eye'].includes(spec.anchor)) {
    add('strong_central_circle', `central ${spec.anchor.replace('_', ' ')} anchor`);
  }

  // --- Enclosure ---
  if (spec.enclosure === 'circle' || spec.enclosure === 'double_ring') {
    add('outer_complete_circle', 'outer complete circle');
  } else if (spec.enclosure === 'partial_ring') {
    add('strong_central_circle', 'outer partial ring');
  } else if (spec.enclosure === 'box') {
    add('grid_box_enclosure', 'box enclosure');
  } else if (spec.enclosure === 'diamond') {
    add('diamond_enclosure', 'diamond enclosure');
  }
  // Concentric / nested enclosures emphasise sealing & containment.
  if (spec.enclosure && spec.enclosure !== 'none' && (spec.enclosureLayers || 1) > 1) {
    add('nested_enclosure', `concentric enclosure (${spec.enclosureLayers} layers)`);
  }
  // Boundary-anchored arms (inner hub) — a structural note, no extra weight.
  if (spec.enclosurePlace === 'inner' && spec.enclosure && spec.enclosure !== 'none') {
    observed.push('boundary-anchored arms');
  }
  // Interior decoration: hatching reads as containment/filling; a bare cross is
  // just a structural note.
  if (spec.enclosureFill && spec.enclosureFill !== 'none' &&
      spec.enclosure && !['none', 'partial_ring'].includes(spec.enclosure)) {
    if (spec.enclosureFill === 'cross') observed.push('crossed interior');
    else add('grid_box_enclosure', `hatched interior (${spec.enclosureFill})`);
  }
  // A secondary companion figure beside the primary motif (composition).
  if (spec.companion) {
    observed.push(`companion figure (${spec.companion.side || 'right'})`);
  }

  // --- Terminal operators ---
  // Score over the *distinct* terminal types actually in use, so a varied stave
  // (e.g. Vegvísir) stacks the contributions of each different operator while a
  // uniform stave counts its single terminal once.
  for (const t of distinctTerminals(spec)) {
    switch (t) {
      case 'fork':
        add('forked_terminals', 'forked / trident terminals');
        break;
      case 'hook':
        if (spec.hookDir === 'in') add('hooks_inward', 'hooks facing inward');
        else add('hooks_outward', 'hooks facing outward');
        break;
      case 'crescent':
        add('cup_crescent_terminals', `cup / crescent terminals (${spec.hookDir})`);
        break;
      case 'circle':
        add('paired_loops_circles', 'looped / circle terminals');
        break;
      case 'spiral':
        add('paired_loops_circles', 'spiral / curl terminals');
        break;
      case 'tines':
        add('repeated_tines_bars', 'tine / comb terminals');
        break;
      case 'arrow':
        add('arrow_terminals', 'arrow / point terminals');
        break;
      case 'crossbar':
        add('repeated_tines_bars', 'crossbar / stop terminals');
        break;
    }
  }

  // --- Repetition ---
  if (spec.repeat === 'bars' && spec.repeatCount > 0) {
    add('repeated_tines_bars', `repeated bars (${spec.repeatCount})`);
  }

  // Sum the weights, counting each distinct feature once.
  for (const key of new Set(features)) {
    const row = WEIGHTS[key];
    if (!row) continue;
    CATEGORIES.forEach((c, i) => {
      scores[c] += row[i];
    });
  }

  // Rank.
  const ranked = CATEGORIES.map((c) => ({ key: c, label: LABELS[c], score: scores[c] }))
    .sort((a, b) => b.score - a.score)
    .filter((r) => r.score > 0);

  const top = ranked.slice(0, 3);
  const confidence = computeConfidence(ranked);

  return {
    primary_type: 'diagrammatic',
    dominant_structure: dominantStructure(spec),
    observed_features: observed,
    function_scores: scores,
    top_hypotheses: top.map((t) => t.label),
    ranked,
    prediction_basis: 'geometry_alone',
    weights_source: WEIGHTS_SOURCE,
    confidence,
    notes:
      'Generated geometrically from the building tool. Geometry alone supports a tentative prediction; a manuscript label, instruction, or material context would raise confidence.',
  };
}

// The set of terminal types actually drawn: the per-arm list in varied mode,
// otherwise the single uniform terminal.
function distinctTerminals(spec) {
  if (spec.terminalMode === 'varied' && Array.isArray(spec.terminals)) {
    return [...new Set(spec.terminals.filter((t) => t && t !== 'none'))];
  }
  return spec.terminal && spec.terminal !== 'none' ? [spec.terminal] : [];
}

// Textual/formulaic analysis for bind-rune name staves. We do not score them
// against the diagrammatic §8 table; we report what they are.
function analyzeBindrune(spec) {
  const glyphs = [...new Set((spec.runes || []).map((r) => r.glyph))];
  const scores = Object.fromEntries(CATEGORIES.map((c) => [c, 0]));
  const observed = ['bind-rune spine (vertical)'];
  if (glyphs.length) observed.push(`glyphs: ${glyphs.join(', ')}`);
  return {
    primary_type: 'textual_formulaic',
    dominant_structure: 'bind_rune_column',
    observed_features: observed,
    function_scores: scores,
    ranked: [],
    top_hypotheses: ['Name / invocation (textual)'],
    prediction_basis: 'text_primarily',
    weights_source: WEIGHTS_SOURCE,
    confidence: 'low',
    notes:
      'Textual / formulaic bind-rune (grammar §10). The meaning is carried by the encoded name or formula, not by spatial geometry, so diagrammatic function scoring does not apply.',
  };
}

function dominantStructure(spec) {
  switch (spec.skeleton) {
    case 'radial':
    case 'cross':
      return 'radial_field';
    case 'bilateral':
      return 'bilateral_gate';
    case 'vertical':
      return 'vertical_axis';
    case 'grid':
    case 'ladder':
      return 'grid_protocol';
    default:
      return 'unclear';
  }
}

function computeConfidence(ranked) {
  if (ranked.length === 0) return 'low';
  if (ranked.length === 1) return 'medium';
  const lead = ranked[0].score - ranked[1].score;
  // A clear leader on distinctive geometry reads as medium; a near-tie is low.
  return lead >= 3 ? 'medium' : 'low';
}

function armWord(n) {
  const map = { 4: 'fourfold', 5: 'fivefold', 6: 'sixfold', 8: 'eightfold', 12: 'twelvefold' };
  return map[n] || `${n}-fold`;
}
