# Generator roadmap

A case-driven feature roadmap for the Galdrastafur builder. Each item is
motivated by real staves from the poster (catalogued in
[`data/poster_staves.csv`](../data/poster_staves.csv)) that the generator
currently cannot render faithfully. Several of these are primitives the grammar
document already names in §5 but the tool does not yet implement — so closing
these gaps brings the generator in line with its own grammar.

## How to read this

The generator is the *implemented* subset of the grammar. The staves it draws
poorly tell us which primitives are missing. The goal is for the generator to
approximate **every diagrammatic family** in the CSV, which would also turn the
CSV into a coverage test set ("can the tool render each diagrammatic stave?").

## Gap analysis

| Capability | Motivating staves | Unlocks | Effort | Status |
|---|---|---|---|---|
| **Ladder skeleton** — N parallel rungs on a spine (not a 2×2 `#` grid) | Lukkuhringur, Brýnslustafur | Faithful versions of 2 currently-faked presets | Low | **Done (M1)** |
| **Spiral / curl terminal** | Veiðistafur, big-curl staves | A curved terminal vocabulary; better fishing/luck staves | Low | **Done (M1)** |
| **Per-arm length variation** (organic asymmetry) | Brýnslustafur, hand-made look generally | Less mechanical output across all skeletons | Low | **Done (M1)** |
| **Concentric enclosures** (nested rings/squares) + **boundary-anchored arms** (arms from a ring edge, not the centre) | Hulinshjálmur; better Angurgapi, Innsigli Salómons | 1 hard stave + higher fidelity on seals | Medium | **Done (M2)** |
| **Curved / wavy arm paths** (vs. straight lines) | Dýrbítsstafur droop-rays, "sun" staves | Quality lift across ~half the radials | Medium | **Done (M2b)** |
| **Angled-leg / triangular skeleton** (arbitrary arm angles) | Dúnfaxi | New A-frame structural family | Low | Planned |
| **Enclosure interior** (internal diagonals, hatch fill) | Þagnarstafur | Boxed seal staves | Medium | **Done (M3)** |
| **Multi-figure composition** (a secondary figure beside the primary motif) | Dreprún, Að vinna þrætu #2 | ~2 staves | Medium-High | **Done (M3b)** |
| **Freeform asymmetric spine attachments** (bind-rune mode): glyphs at arbitrary heights/sides, not mirrored | Freyr, Fjölnir, Fengur, Þundur, Þekkur, Þrumur, Ginfaxi | **~7 staves** — the whole textual/bind-rune column | High | **Done (M4)** |

## Milestones

### M1 — Low-effort fidelity ✅ done
Ladder skeleton, spiral/curl terminal, per-arm length variation. Cheap wins that
raise fidelity on existing presets and add a grammar-sanctioned skeleton (§5.2
lists "Ladder").

### M2 — Concentric enclosures ✅ done
Nested enclosures (`enclosureLayers`) and an inner "hub" placement
(`enclosurePlace`) that boundary-anchors the arms. Unlocks Hulinshjálmur and lets
any seal stave gain concentric rings/squares.

### M2b — Curved arm paths ✅ done
An "Arm curve" control (`armCurve`) bows radial/cross spokes into curved sun/swirl
rays. Improves the sun staves (Dýrbítsstafur, Að sjá þjóf) and adds an organic
option across all radials.

### M3 — Enclosure interiors ✅ done
Interior fill for enclosures (`enclosureFill`: cross / hatch / cross-hatch),
clipped to the enclosure shape. Unlocks Þagnarstafur and enriches any boxed seal.

### M3b — Multi-figure composition ✅ done
A `companion` sub-spec draws a smaller secondary figure beside the primary motif
(side: right/left/bottom). Unlocks Dreprún and the boxed "Að vinna þrætu" variant.

### M4 — Bind-rune mode (textual/formulaic) ✅ done
A `bindrune` skeleton: a vertical spine hung with glyphs (branch/fork/hook/ring/
curl/arm) on a chosen side, edited via a glyph-count slider and per-glyph rows.
The analyzer reports these as `textual_formulaic` (name/invocation) rather than
scoring them geometrically (§10). Presets: Freyr, Fjölnir, Fengur, Þundur,
Þekkur, Þrumur.

## Coverage note

With M1–M4 done, the generator now represents **every family in the poster
catalogue** — all diagrammatic classes (radial, enclosed seal, bilateral,
grid/ladder, relational, hybrid) plus the textual/formulaic bind-rune column.
The `poster_staves.csv` catalogue can now serve as a regression/coverage
checklist for the generator.
