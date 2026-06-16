# Galdrastafir Generator

A grammar-driven tool for **drawing Icelandic magical staves (galdrastafir)**.

Instead of free-hand painting, you compose a stave from the visual primitives
described in [`data/instructions/galdrastafir_symbolic_structure_analysis.md`](data/instructions/galdrastafir_symbolic_structure_analysis.md):

```
diagrammatic_stave = anchor + spatial_skeleton + operator_terminals
                   + repetition + enclosure
```

As you build, a live **Functional Analysis** panel scores the geometry against
the Section 8 feature → function heuristic table and outputs ranked hypotheses
(protection, binding, navigation, attraction, reconciliation, healing, harm)
plus the JSON schema from Section 12. So the drawing predicts its own likely
magical function. Those weights are read **from the grammar document itself** at
runtime, so editing the §8 table changes the analyzer.

## Run

No dependencies — just Node.

```bash
npm start          # serves web/ at http://localhost:5173
# or
node server.js 8080
```

You can also open `web/index.html` directly in a browser (ES modules work over
`file://` in most modern browsers; the server avoids any CORS edge cases).

## What you can control

| Layer | Options |
|---|---|
| **Presets** | load stylized approximations of named staves (Ægishjálmur, Vegvísir, Þjófastafur, Varnarstafur, Lásabrjótur) |
| **Skeleton** | radial field, cross, vertical axis, bilateral gate, grid/lattice |
| **Arms** | 4 / 5 / 6 / 8 / 12 spokes, adjustable length |
| **Central anchor** | dot, circle, double ring, circled cross, cross, eye |
| **Terminal operators** | fork/trident, hook, crescent/cup, circle/loop, tines/comb, crossbar, arrow (with inward/outward orientation) |
| **Terminal mode** | uniform (all arms the same) or **varied** (a different terminal per arm — e.g. Vegvísir) |
| **Repetition** | hash bars along each arm (count) |
| **Enclosure** | circle, double ring, box, diamond, partial ring |

Buttons: **Randomize** a stave, and **Export SVG / PNG**.

## Project layout

```
server.js              zero-dependency static file server
web/
  index.html           UI
  styles.css           styling
  js/
    primitives.js      SVG geometry + graphic operators (grammar §5)
    render.js          assembles a stave from a spec (the composition formula)
    analysis.js        feature → function scoring; loads §8 weights from the doc
    presets.js         stylized approximations of named staves
    app.js             UI wiring, presets, randomize, export
data/
  instructions/        the structural grammar document (drives the live §8 weights)
  poster_staves.csv    per-stave classification of the GALDRASTAFIR poster
```

## Note

This is a structural / experimental tool, not a historical authority. The
function predictions are hypotheses generated from geometry, exactly as the
source document frames them — useful for exploration, not manuscript truth.

## License

MIT — see [LICENSE](LICENSE).
