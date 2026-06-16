# Symbolic Structure of Icelandic Magical Staves and Galdrastafir

**Document purpose:** Provide a structured analytical framework for examining as-yet unseen magical staves, especially Icelandic **galdrastafir**, in order to generate testable predictions about their likely broad function.

**Current scope:** This document now focuses primarily on **diagrammatic galdrastafir**: staves whose main form is a visual diagram rather than a row of writing or pseudo-writing.

**Status:** Working technical model for experiment design, human analysis, AI-assisted analysis, and future code-based classifiers. It is not a final historical authority and should not be used as a substitute for manuscript transcription, philology, or source criticism.

**Intended users:** Human researchers, AI models, and future code-based classifiers.

---

## 1. Basic Definitions

### 1.1 Stave

A **stave** is a written or drawn magical sign.

For this project, a stave might be:

- a simple mark;
- a runic-looking symbol;
- a row of signs;
- a geometric diagram;
- a seal;
- or a mixed image containing letters, symbols, and shapes.

The word **stave** is the broad English working term. It does not by itself say whether the sign is textual, pictorial, geometric, runic, symbolic, or magical in exactly what way.

**Working definition:**

> A stave is a drawn or written sign used as part of a charm, spell, protection mark, curse, instruction, or other magical working.

### 1.2 Galdrastafir

**Galdrastafir** is the Icelandic plural usually translated as **magical staves**.

- Singular: **galdrastafur** = one magical stave.
- Plural: **galdrastafir** = magical staves.

**Working definition:**

> Galdrastafir are Icelandic magical staves: signs, symbols, or diagrams used in Icelandic magical manuscripts and related traditions.

They may include runes or rune-like marks, but they are not simply runes. Many are later manuscript signs, seals, diagrams, charm marks, or hybrid symbols.

For this project:

> All galdrastafir are staves, but not every stave is necessarily an Icelandic galdrastafur.

### 1.3 Textual Stave

A **textual stave** is a stave whose main structure behaves like writing.

This does not mean it is easy to read. It may contain ordinary letters, runes, pseudo-runes, cipher-like marks, sacred names, abbreviations, or formula signs. The key point is that the main structure is arranged like a string or inscription.

**Working definition:**

> A textual stave is a magical sign whose main form is a sequence of letters, runes, pseudo-runes, names, or formula marks.

Textual staves can still be magical staves and can still be galdrastafir. However, their meaning is probably carried mostly by written formula, sound, name, code, or manuscript instruction rather than by geometry.

### 1.4 Diagrammatic Stave

A **diagrammatic stave** is a stave whose main structure behaves like a diagram.

It has visible shape-logic: center, boundary, direction, enclosure, symmetry, hooks, branches, repeated arms, gates, grids, loops, or other spatial features.

**Working definition:**

> A diagrammatic stave is a magical sign whose main form is a visual arrangement of lines, shapes, axes, boundaries, and repeated parts, rather than a line of writing.

The goal is not to decode a diagrammatic stave like an alphabet. The goal is to ask whether its shape gives evidence about what kind of magical job it was supposed to do.

### 1.5 Textual vs. Diagrammatic Galdrastafir

A **textual galdrastafur** is an Icelandic magical stave whose function appears to depend mainly on written signs, names, runes, pseudo-runes, or formula strings.

A **diagrammatic galdrastafur** is an Icelandic magical stave whose function appears to be partly encoded in its visual structure: shape, symmetry, center, boundary, direction, repetition, and relation between parts.

These are not always mutually exclusive. Some staves are hybrid. For hybrids, record which layer seems to carry the main evidence:

- geometry primarily;
- text primarily;
- geometry and text together;
- unclear.

---

## 2. Scope and Caveats

This document focuses on **diagrammatic galdrastafir**.

The broad claim is **not**:

> All galdrastafir can be decoded visually.

That is too strong and probably false.

The refined claim is:

> Some diagrammatic galdrastafir encode functional clues in their visual structure. Their geometry may help predict broad magical function, especially when the stave uses clear features such as radial layout, enclosure, symmetry, centrality, hooks, forks, tines, loops, repetition, or boundary-making.

This framework is designed for **prediction and hypothesis generation**, especially when a stave is unseen or unlabeled. It should not be treated as final authority on historical meaning. When possible, predictions should be checked against manuscript names, nearby instructions, labels, known grimoire parallels, and philological sources.

Key cautions:

1. A stave's graphic form alone may be insufficient. Many historical charms depend on material, location, ritual action, spoken formula, or accompanying text.
2. Similar visual structures may support different functions in different manuscripts.
3. Text and activation instructions outrank geometry when they are readable.
4. Textual and formulaic staves should be recorded, but they are not the main test set for this model.
5. Modern reproductions may be stylized, corrupted, hybridized, or invented.
6. This document favors structural analysis over folklore certainty.

---

## 3. Core Thesis

A diagrammatic galdrastafur can often be analyzed as a composition of reusable visual features.

Older broad formula:

```text
stave = anchor + skeleton + terminals + repetition + enclosure + activation context
```

Refined formula for diagrammatic staves:

```text
diagrammatic_stave = anchor
                    + spatial_skeleton
                    + operator_terminals
                    + repetition
                    + enclosure_or_boundary
                    + text_layer
                    + activation_context
```

Where:

- **Anchor**: the center, root, seal, cross, eye, name, or point of intention.
- **Spatial skeleton**: the structural axis or directional framework: vertical line, cross, radial compass, grid, ladder, bilateral gate, or other layout.
- **Operator terminals**: the end-shapes of strokes: forks, hooks, crescents, circles, tines, barbs, cups, loops, arrows, stops.
- **Repetition**: repeated bars, ticks, branches, dots, arms, terminals, or mirrored elements.
- **Enclosure or boundary**: circle, rectangle, box, diamond, boundary line, containing frame, partial ring, or grid.
- **Text layer**: labels, instructions, names, runes, pseudo-runes, formula strings, or surrounding writing.
- **Activation context**: material, placement, bodily contact, carving medium, spoken formula, blood, breath, timing, or other ritual procedure.

Plain-language thesis:

> In diagrammatic staves, the shape may be part of the spell logic. A stave may show what it is supposed to do: protect a field, hold something in, keep something out, catch or draw something, bind a relation, mark a center, or send force in a direction.

---

## 4. Analysis Pipeline for an Unseen Stave

Use this pipeline before making a prediction.

### 4.1 First Triage: What Kind of Object Is This?

Classify the item before interpreting it.

```text
Input: image of unknown stave
Output: primary_type classification

1. Is the main form diagrammatic?
   - Yes: lines, axes, symmetry, enclosure, repeated shape features.
   - No: mostly a row or block of signs.
   - Mixed: diagram plus substantial writing or formula signs.
   - Unclear: poor image or ambiguous form.

2. Assign primary_type:
   - diagrammatic
   - textual_formulaic
   - hybrid
   - unclear
```

### 4.2 Visual Inventory

Record observable features before interpreting meaning.

```text
Input: image of unknown stave
Output: feature inventory

1. Count primary axes.
2. Determine symmetry type.
3. Identify central anchor or lack of anchor.
4. Identify terminal shapes at line endings.
5. Identify enclosures or boundaries.
6. Identify repeated marks, counts, or grouped strokes.
7. Identify writing, pseudo-writing, runes, names, or alphabetic fragments.
8. Identify the medium or placement context, if visible.
9. Identify neighboring diagrams or labels, if present.
10. Record image quality and whether the case is testable.
```

### 4.3 Diagrammatic Structural Classification

For diagrammatic or hybrid staves, classify the visual family.

| Diagrammatic class | Visual signature | Initial functional hypothesis |
|---|---|---|
| Radial field | Center with arms radiating outward | Protection, warding, all-direction coverage, fear projection, navigation |
| Enclosed seal/table | Circle, box, grid, diamond, or compartmental frame | Sealing, containment, formal operation, ritual space |
| Bilateral gate | Vertical axis with mirrored side elements | Binding, lock, threshold control, agreement, opposition |
| Hook/crescent form | Hook, crescent, cup, or curved arm catching/holding space | Catching, retrieval, trapping, attraction, drawing inward |
| Relational loop/pair | Paired loops, mirrored signs, linked circular forms | Agreement, reconciliation, identity, return, relational binding |
| Grid/protocol diagram | Multiple cells, compartments, text plus diagram | Multi-step operation, formal spell construction, invocation plus binding |
| Object-carved token | Symbol on wood, bone, lead, skin, stone, horn, tool, etc. | Amulet, carried charm, materialized spell, object-specific effect |
| Hybrid manuscript plate | Diagram plus text, instructions, names, or surrounding marks | Ritual protocol; analyze diagram and text separately |

### 4.4 Textual / Formulaic Classification

For textual or formulaic staves, do not force a diagrammatic interpretation.

| Textual class | Visual signature | Analysis focus |
|---|---|---|
| Linear formula row | Horizontal sequence of letters, runes, pseudo-runes, or repeated signs | Transcription, formula pattern, command structure, repeated signs |
| Name/formula block | Names, sacred words, cipher-like strings, or pseudo-writing in a compact block | Names, invocations, target words, manuscript context |
| Mixed formula plus diagram | A diagram with substantial adjacent or embedded writing | Separate text evidence from geometry evidence |

Prediction rule:

> A linear stave row is more likely a command, string, name, formula, or procedural charm than a standalone spatial diagram.

### 4.5 Functional Hypothesis

Infer likely function using feature weights. Avoid assigning one meaning too early. Generate ranked hypotheses.

```text
Observed:
- eightfold radial symmetry
- central circle
- forked terminals
- repeated short bars on arms
- no readable text

Hypothesis ranking:
1. Protection / warding / hostile-force deflection
2. Area influence or field generation
3. Navigation or directional coverage
4. Binding of hostile force

Confidence: medium unless text or context confirms function.
```

### 4.6 Prediction Basis

Every prediction should record what evidence it used.

Allowed values:

```text
prediction_basis:
  - geometry_alone
  - geometry_plus_title
  - geometry_plus_instruction
  - text_primarily
  - not_testable
```

This prevents overcounting cases where the text gives away the function.

---

## 5. Primitive Graphic Operators

This section defines recurring graphical components and their proposed tendencies. These are **feature tendencies**, not fixed translations.

### 5.1 Central Anchor

A central anchor is any feature that visually establishes a root, eye, seal, or point of origin.

Common forms:

```text
  +       o       ◎       ⊕       x       •
 cross  circle  ring   circled   cross   dot
                       cross
```

Likely functions:

- Grounds the stave.
- Marks the point where intention is concentrated.
- Serves as a seal or eye.
- Establishes the origin from which power radiates or around which force is bound.

Interpretive notes:

- Strong center plus radial arms often suggests field-like protection.
- Central circle inside a gate-like structure may suggest controlled passage or binding around a target.
- A named word or sacred name at center shifts interpretation toward invocation, command, or target binding.

### 5.2 Spatial Skeleton

The skeleton is the basic geometry on which the stave is built.

Common skeletons:

```text
Vertical axis:       |
Horizontal axis:     ---
Cross axis:          +
Radial axis:         * / compass-like spokes
Grid/lattice:        #
Diamond frame:       <>
Ladder:              |-| -|-
Bilateral gate:      )---|---(
```

Directional tendencies:

| Skeleton | Likely tendency |
|---|---|
| Vertical axis | Hierarchy, channel, command, body-like orientation, up/down relation |
| Horizontal axis | Boundary, passage, exchange, opposition, crossing |
| Cross | Stabilization, fourfold field, intersection, warding |
| Radial compass | Omnidirectional coverage, navigation, area warding |
| Grid | Containment, systematization, repeated binding, ritual table |
| Diamond | Oriented containment, formal seal, crossing, transformation |
| Ladder or stacked bars | Escalation, strengthening, sequence, procedural action |
| Bilateral gate | Locking, binding, passage control, agreement/opposition |

### 5.3 Terminal Operators

Terminals are the end-shapes of strokes. In this framework, they are treated as possible active operators: the part of the stave that catches, blocks, points, seals, splits, or receives.

Common terminal types:

```text
Fork / trident:      Y, Ψ, ┬ with split ends
Hook:                J, ?, curved barb
Crescent / cup:      (, ), U, ∪, ∩
Circle / loop:       o, O
Tine / comb:         ||| or repeated short teeth
Bar / stop:          ┤, ├, ┴, ┬
Arrow / point:       <, >, ^, v
```

Proposed operator tendencies:

| Terminal type | Suggested tendency | Typical functional hypotheses |
|---|---|---|
| Fork / trident | Split, repel, threaten, branch, project | Protection, fear, warding, aggressive deterrence |
| Hook | Catch, pull, snag, hold, redirect | Binding, trapping, attraction, theft recovery, control |
| Crescent / cup | Receive, hold, turn, shield | Containment, healing, blessing, warding, safe passage, retrieval |
| Circle / loop | Seal, close, watch, return | Completion, protection, containment, oath, identity, return |
| Comb / tines | Intensify, filter, rake, bar passage | Locking, strengthening, preventing entry, repeated force |
| Crossbar / stop | Block, fix, stabilize | Restraint, threshold, command, boundary |
| Arrow / point | Direct, pierce, send | Attack, command, projection, directional action |

### 5.4 Repetition and Counting

Repeated strokes are common and may carry structural or numerological significance.

Examples:

```text
|||       ////      --- --- ---      o o o      repeated branches on each arm
```

Likely functions:

- Intensification.
- Binding through repeated action.
- Counting or enumeration.
- Rhythmic activation.
- Visual reinforcement of a command.
- Stabilization when repeated symmetrically.

Interpretive rule:

> If a symbol repeats the same terminal or bar pattern symmetrically, treat repetition as strengthening or stabilizing. If repetition appears in a sequence, treat it as procedural or formulaic.

### 5.5 Enclosure and Boundary

Enclosures define a bounded magical or ritual space.

Common forms:

```text
Circle:       O
Double ring:  ◎
Box:          [ ] or rectangle
Grid:         #
Diamond:      <>
Boundary arc: partial circle or crescent frame
```

Likely functions:

- Contain the working.
- Seal the effect.
- Prevent leakage or interference.
- Mark inside versus outside.
- Establish a protected zone.
- Define a target field.

Functional distinction:

| Enclosure type | Tendency |
|---|---|
| Complete circle | Field, continuity, whole-person or whole-area protection |
| Partial circle | Directional shield, open gate, selective passage, receiving space |
| Box or rectangle | Formal containment, contract-like structure, ritual table |
| Grid | Compartmentalized operation, multi-step working, formulaic magic |
| Diamond | Oriented containment, crossing, transformation, formal seal |

---

## 6. Symmetry and Diagrammatic Classes

Symmetry is one of the strongest predictors of broad function.

### 6.1 Radial Field

Visual signature:

```text
       |
   \   |   /
     \ | /
--- ---+--- ---
     / | \
   /   |   \
       |
```

Common features:

- Center point or circle.
- Four, six, eight, or more arms.
- Repeated terminals on each arm.
- Often resembles a compass, wheel, sunburst, snowflake, or shield.

Likely functions:

1. Protection.
2. Area warding.
3. Directional coverage.
4. Fear projection or intimidation.
5. Navigation or wayfinding.
6. Stabilizing a person or place.

Prediction rule:

> Radial symmetry plus forked terminals strongly favors protection, warding, fear, or hostile-force deflection.

### 6.2 Enclosed Seal / Table

Visual signature:

```text
+----------------+
|                |
|       +        |
|      /|\       |
|     / | \      |
|                |
+----------------+
```

Common features:

- Circle, box, rectangle, diamond, or grid.
- Central mark or internal seal.
- Boundary clearly separates inside from outside.
- May include text bands, names, or smaller signs.

Likely functions:

1. Sealing.
2. Containment.
3. Protection within a bounded field.
4. Formal ritual operation.
5. Invocation plus binding.

Prediction rule:

> Enclosure around a central sign favors sealing, containment, formal operation, or protection.

### 6.3 Bilateral Gate

Visual signature:

```text
   )-----|-----(
   ]-----|-----[
         |
```

Common features:

- Strong vertical spine.
- Mirrored side arms.
- Hooks or brackets facing inward or outward.
- Crossbars resembling gates, locks, fences, latches, or hinges.

Likely functions:

1. Threshold protection.
2. Binding or restraint.
3. Locking in or locking out.
4. Controlling passage.
5. Establishing agreement, opposition, or balance.

Prediction rule:

> Bilateral symmetry plus hooks or crossbars favors gate, lock, binding, or threshold interpretations.

### 6.4 Hook / Crescent Retrieval Form

Visual signature:

```text
      ___
    /    )
   |   o
    \___)
       |
```

Common features:

- Hook, crescent, cup, or curved enclosing arm.
- Partial enclosure rather than complete seal.
- May include small eye, loop, or target mark.
- Often asymmetrical or directionally biased.

Likely functions:

1. Catching.
2. Pulling.
3. Theft recovery.
4. Drawing out or exposing.
5. Trapping.
6. Attraction.

Prediction rule:

> Hook or crescent geometry favors catching, drawing, retrieval, trapping, or attraction. If the frame is closed, binding/trapping becomes more likely. If the frame is open, attraction/retrieval becomes more likely.

### 6.5 Relational Loop / Pair

Visual signature:

```text
o---|---o      ()   ()      o=o
```

Common features:

- Paired loops or circles.
- Mirrored signs.
- Linked or balanced forms.
- Repeated small signs that appear as a set.

Likely functions:

1. Agreement.
2. Reconciliation.
3. Relational influence.
4. Attraction or return.
5. Identity, oath, or bond.

Prediction rule:

> Paired loops, mirrored signs, and balanced bilateral forms favor relational interpretations when the text context involves people, agreement, love, peace, oath, or social influence.

### 6.6 Linear or Sequential Structure

Visual signature:

```text
|--|--|---|||---|--|--|
```

Common features:

- Row of rune-like marks or repeated short strokes.
- Less emphasis on center.
- May appear near text or as part of a charm formula.

Likely functions:

1. Inscriptional command.
2. Formulaic magic.
3. Counting, naming, or procedural action.
4. Binding through sequence.

Prediction rule:

> A linear stave row is more likely a command, string, formula, or inscription than a standalone spatial field. Treat it as textual/formulaic unless there is strong diagrammatic structure.

---

## 7. Functional Categories

The following categories are useful when predicting broad meaning. Do not expect exact identification from geometry alone.

### 7.1 Protection / Warding

Strong indicators:

- Radial symmetry.
- Forked or trident terminals.
- Outer circle or partial ring.
- Central seal.
- Repetition on all arms.
- Aggressive outward-facing terminals.
- Enclosed central field.

Likely phrases:

- “to protect”
- “to ward off harm”
- “against witchcraft”
- “against evil spirits”
- “against fear or enemies”
- “to shield a person/place/animal”

### 7.2 Navigation / Directional Aid

Strong indicators:

- Compass-like radial structure.
- Distinct arms with different terminal forms.
- Central point with directional coverage.
- Less overtly aggressive than fear/protection staves.
- Travel, ship, storm, weather, or landscape context.

Likely phrases:

- “to find the way”
- “to avoid becoming lost”
- “for travel”
- “for sea journeys”

### 7.3 Binding / Restraint / Locking

Strong indicators:

- Bilateral symmetry.
- Hooks facing inward.
- Crossbars, tines, and comb-like marks.
- Closed loops at ends.
- Rectangular or fence-like structure.
- Closed frame rather than open radial field.

Likely phrases:

- “to bind”
- “to restrain”
- “to lock”
- “to prevent entry or exit”
- “to hold a thief / sickness / enemy”

### 7.4 Attraction / Drawing / Retrieval

Strong indicators:

- Hooks or crescents facing inward.
- Funnel-like or cup-like geometry.
- Open enclosure that receives rather than seals completely.
- Eye/loop/target mark inside a hook or crescent.
- Theft, lost object, love, money, fishing, help, or return context.

Likely phrases:

- “to draw toward oneself”
- “to recover stolen things”
- “to find a thief”
- “to bring luck, goods, fish, love, money, or help”

### 7.5 Reconciliation / Relational Influence

Strong indicators:

- Paired loops.
- Bilateral or mirrored figures.
- Balanced opposition.
- Linked signs.
- Circular terminals suggesting return or bond.
- Context involving agreement, hatred, peace, love, oath, or social relation.

Likely phrases:

- “to reconcile”
- “to make peace”
- “to make someone favorable”
- “against hatred”
- “to bind affection or agreement”

### 7.6 Prosperity / Fertility / Livestock / Food Production

Strong indicators:

- Cup, horn, vessel, or branching forms.
- Soft containment rather than aggressive forks.
- Repetition suggesting abundance.
- Association with animal, dairy, fishing, harvest, or domestic tools.
- Carved medium or placement on practical objects.

Likely phrases:

- “for milk/butter/cows/sheep”
- “for fishing success”
- “for increase”
- “for household luck”

### 7.7 Healing / Relief / Restoration

Strong indicators:

- Circular seals.
- Balanced symmetry.
- Cup/crescent forms.
- Less aggressive terminal language.
- Enclosure around central calm point.
- Textual or ritual instructions may dominate.

Likely phrases:

- “to relieve illness”
- “to restore”
- “to calm pain”
- “to protect the sick”

### 7.8 Hostile / Coercive / Malefic Use

Strong indicators:

- Sharp points, arrows, barbs, aggressive forks.
- Asymmetrical attack direction.
- Piercing geometry.
- Strong command-like axis.
- Names or targets embedded in text.
- Enclosure used like a trap.

Likely phrases:

- “to harm”
- “to frighten”
- “to overpower”
- “to cause sickness, confusion, or defeat”

---

## 8. Feature-to-Function Heuristic Table

The following table can be used for manual scoring or future code-based analysis.

| Feature | Protection | Binding | Navigation | Attraction / Retrieval | Reconciliation | Healing | Harm |
|---|---:|---:|---:|---:|---:|---:|---:|
| Radial symmetry | +3 | +1 | +3 | 0 | 0 | +1 | +1 |
| Bilateral symmetry | +1 | +3 | 0 | +1 | +3 | +1 | +1 |
| Strong central circle | +2 | +1 | +2 | +1 | +1 | +2 | 0 |
| Outer complete circle | +3 | +2 | +1 | 0 | +1 | +2 | -1 |
| Grid/box enclosure | +1 | +3 | 0 | 0 | +1 | +1 | +1 |
| Diamond enclosure | +1 | +2 | 0 | 0 | +1 | +1 | +1 |
| Forked/trident terminals | +3 | +1 | +1 | 0 | 0 | 0 | +2 |
| Hooks facing inward | 0 | +3 | 0 | +3 | +1 | 0 | +1 |
| Hooks facing outward | +2 | +1 | 0 | 0 | 0 | +1 | +1 |
| Repeated tines/bars | +1 | +3 | 0 | 0 | +1 | +1 | +1 |
| Arrow/point terminals | +1 | 0 | +1 | 0 | 0 | 0 | +3 |
| Cup/crescent terminals | +1 | +1 | 0 | +2 | +1 | +2 | 0 |
| Paired loops/circles | +1 | +1 | 0 | +2 | +3 | +1 | 0 |
| Text/name at center | +1 | +2 | 0 | +1 | +1 | +1 | +2 |
| Carved object medium | +2 | +1 | +1 | +1 | 0 | +1 | 0 |
| Door/threshold placement | +3 | +3 | 0 | 0 | 0 | 0 | 0 |
| Ship/travel context | +1 | 0 | +3 | 0 | 0 | 0 | 0 |
| Livestock/domestic context | +1 | 0 | 0 | +2 | 0 | +2 | 0 |
| Peace/love/social context | 0 | +1 | 0 | +2 | +3 | 0 | 0 |
| Theft/lost-object context | 0 | +2 | 0 | +3 | 0 | 0 | +1 |

Suggested interpretation method:

```text
For each observed feature:
    add score to each functional category
Rank categories by total score
Return top 2-4 hypotheses with explanation
Flag ambiguous cases
Record prediction_basis
Record confidence
```

Example output format:

```json
{
  "primary_type": "diagrammatic",
  "dominant_structure": "radial_field",
  "observed_features": [
    "central_circle",
    "eightfold_radial_symmetry",
    "forked_terminals",
    "outer_partial_ring",
    "repeated_bars"
  ],
  "function_scores": {
    "protection": 12,
    "navigation": 7,
    "binding": 5,
    "harm": 4,
    "healing": 3,
    "attraction_retrieval": 0,
    "reconciliation": 0
  },
  "top_hypotheses": [
    "protective ward",
    "directional field or wayfinding charm",
    "fear or hostile-force deflection"
  ],
  "prediction_basis": "geometry_alone",
  "confidence": "medium",
  "notes": "Graphic structure alone suggests warding. Need inscription, manuscript label, or ritual context for stronger identification."
}
```

---

## 9. Medium and Activation Context

Historical staves are often inseparable from how they are made and used. The same graphic may shift meaning depending on medium and placement.

### 9.1 Common Media

| Medium | Interpretive tendency |
|---|---|
| Paper/manuscript | Instruction, record, spell formula, ritual knowledge |
| Wood | Portable or domestic charm, threshold/object protection |
| Bone/horn | Durable amulet, animal/body association, old-material authority |
| Lead/metal | Weight, binding, concealment, durability, pressing/contact |
| Skin/parchment | Bodily link, living/dead boundary, ritual seriousness |
| Door/lintel/threshold | Entry control, protection, boundary magic |
| Ship/fishing gear | Travel, weather, fishing, livelihood |
| Clothing/body/forehead | Personal protection, empowerment, fear projection |

### 9.2 Activation Features

Activation may be indicated by:

- Instructions near the stave.
- Material requirements.
- Placement directions.
- Spoken formula or prayer.
- Names of spirits, saints, divine figures, or targets.
- Blood, breath, saliva, carving, pressing, hiding, wearing, or carrying.
- Time or astrological condition.

Prediction rule:

> If activation instructions are visible and readable, they override purely graphic interpretation.

Example:

A symbol with hooks and crossbars might visually suggest binding. If the text says it is to be placed on a fishing hook, attraction/fishing success becomes the better hypothesis.

---

## 10. Distinguishing Text, Runes, Pseudo-Script, and Diagrams

When analyzing a graphic, separate the following layers:

1. **Alphabetic runes**: characters that may encode phonetic text.
2. **Galdrastafir**: magical signs, including diagrammatic signs and textual/formulaic signs.
3. **Pseudo-runes or cipher-like marks**: rune-like marks used visually or cryptically.
4. **Christian/Latin/occult names**: sacred names, divine names, saints, spirits, formula words, or target names.
5. **Decorative manuscript marks**: flourishes, separators, ornamental crosses.
6. **Diagrammatic structure**: axes, centers, boundaries, terminal operators, repetition, relation between parts.

Do not assume every rune-like mark is alphabetic writing. Do not assume every stave is “Viking.” Many known Icelandic magical staves are preserved in early modern and later manuscripts, not ancient Viking Age inscriptions.

For this project, mark the primary type:

```yaml
primary_type: diagrammatic | textual_formulaic | hybrid | unclear
```

---

## 11. Suggested Annotation Schema

Use this schema for future research or code development.

```yaml
id: unknown_stave_001
source:
  manuscript: null
  page_or_folio: null
  image_file: null
  source_url: null
  known_label: null
  nearby_text_transcription: null
  nearby_text_translation: null

classification:
  primary_type: diagrammatic | textual_formulaic | hybrid | unclear
  diagrammatic_class: radial_field | enclosed_seal_table | bilateral_gate | hook_crescent | relational_loop_pair | grid_protocol | object_token | hybrid_diagram | not_diagrammatic | unclear
  structural_family: radial_field | bilateral_gate | linear_formula | enclosed_table | object_token | hybrid | unknown

visual_features:
  symmetry:
    type: radial | bilateral | rotational | mirror_pair | linear | asymmetric | hybrid | none | unclear
    order: 4 | 6 | 8 | null
  central_anchor:
    present: true
    type: circle | cross | dot | name | eye | loop | other | unknown
  skeleton:
    primary_axes: 1
    secondary_axes: 0
    structure: vertical_axis | horizontal_axis | cross | radial_compass | grid | ladder | diamond | bilateral_gate | hybrid | unclear
  terminals:
    forks: 0
    hooks: 0
    crescents: 0
    circles: 0
    loops: 0
    tines: 0
    arrows: 0
    bars: 0
  enclosure:
    present: false
    type: circle | box | grid | diamond | partial_ring | frame | none | unclear
  repetition:
    present: false
    repeated_elements: []
  text_layer:
    present: false
    script_type: runic | latin | pseudo_rune | mixed | unknown | none
    role: none | title | instruction | formula | internal_name | target_name | unclear
  material_context:
    medium: paper | wood | bone | metal | skin | stone | object | unknown
    placement: body | threshold | ship | livestock | tool | manuscript | unknown

interpretation:
  prediction_basis: geometry_alone | geometry_plus_title | geometry_plus_instruction | text_primarily | not_testable
  function_scores:
    protection: 0
    binding: 0
    navigation: 0
    attraction_retrieval: 0
    reconciliation: 0
    prosperity_livestock: 0
    healing: 0
    harm: 0
  top_hypotheses: []
  top_hypothesis: null
  confidence: low | medium | high | not_testable
  rationale: null
  alternate_hypotheses: []
  evidence_needed: []
  contradiction_notes: null
```

---

## 12. Prompt Template for AI Analysis of a New Stave

Use this prompt when asking an AI model to analyze a new galdrastafir image.

```text
Analyze the attached Icelandic magical stave / galdrastafur image using the structural framework below.

First decide the primary type:
- diagrammatic
- textual_formulaic
- hybrid
- unclear

Do not begin by guessing a name. First inventory the visual features:
- symmetry type
- central anchor
- skeleton / axes
- terminal operators
- enclosure or boundary
- repetition
- text layer
- material or placement context
- image quality / testability

If the stave is diagrammatic or hybrid, classify the diagrammatic class:
- radial_field
- enclosed_seal_table
- bilateral_gate
- hook_crescent
- relational_loop_pair
- grid_protocol
- object_token
- hybrid_diagram
- unclear

If the stave is mostly textual/formulaic, say so and do not force a diagrammatic interpretation.

Then generate ranked functional hypotheses using these categories:
- protection / warding
- navigation / wayfinding
- binding / locking / restraint
- attraction / retrieval
- reconciliation / relational influence
- prosperity / livestock / household success
- healing / restoration
- hostile / coercive / harmful use

For each hypothesis, explain which visual features support it and which features argue against it.

Important evidence rule:
- geometry alone can support a tentative prediction;
- title or instruction increases confidence;
- readable activation text outranks geometry;
- if text and geometry conflict, report the conflict and lower confidence.

Record prediction_basis as one of:
- geometry_alone
- geometry_plus_title
- geometry_plus_instruction
- text_primarily
- not_testable

Return the result in both prose and this JSON-like structure:

{
  "primary_type": "...",
  "diagrammatic_class": "...",
  "observed_features": [...],
  "function_scores": {...},
  "top_hypotheses": [...],
  "prediction_basis": "...",
  "confidence": "...",
  "rationale": "...",
  "evidence_needed": [...]
}
```

---

## 13. Worked Examples

These examples are schematic. They are not meant to identify every historical stave of a similar shape.

### 13.1 Example A: Radial Eightfold Stave

Observed features:

- Strong central circle.
- Eightfold radial symmetry.
- Repeated forked or trident-like terminals.
- Repeated bars along arms.
- Partial or complete circular field.

Likely interpretation:

1. Protection / warding.
2. Fear projection or hostile-force deterrence.
3. Directional coverage or navigation.

Rationale:

The eightfold structure covers all directions. Forked terminals behave like deterrent operators. A central anchor and circular field suggest stabilized protection rather than a one-direction attack.

### 13.2 Example B: Bilateral Gate Stave

Observed features:

- Strong vertical axis.
- Mirrored side hooks.
- Crossbars and comb-like marks.
- Box-like or fence-like organization.
- No strong radial field.

Likely interpretation:

1. Binding / restraint.
2. Threshold warding.
3. Locking in or locking out.

Rationale:

The visual structure resembles a gate, latch, or fence. Hooks and crossbars suggest catching and holding rather than radiating protection.

### 13.3 Example C: Enclosed Manuscript Grid

Observed features:

- Rectangular compartments.
- Text and pseudo-runes.
- Several smaller staves inside cells.
- Central named seal or focal diagram.
- Instruction-like layout.

Likely interpretation:

1. Multi-step ritual operation.
2. Sealing or containment.
3. Invocation plus binding.

Rationale:

A grid with text is unlikely to be a single standalone symbol. It should be read as a ritual table or operational protocol.

### 13.4 Example D: Hook / Crescent Retrieval Stave

Observed features:

- Large hook or crescent.
- Small inner loop or eye.
- Partial enclosure.
- Directional curve.
- Short bars or crossing marks.

Likely interpretation:

1. Catching or retrieval.
2. Drawing out or exposing.
3. Trapping or binding if the form is closed.

Rationale:

The hook/crescent form appears to catch, hold, or draw something into a partially enclosed space. This is especially relevant if the text context concerns theft, lost goods, attraction, or return.

### 13.5 Example E: Textual Formula Row

Observed features:

- Horizontal row of rune-like or pseudo-runic signs.
- No central anchor.
- No enclosure.
- No clear spatial field.

Likely interpretation:

1. Formulaic command.
2. Name/string/charm text.
3. Procedural or inscriptional magic.

Rationale:

This is not a good target for diagrammatic prediction. Analyze it as text, pseudo-text, or formula first.

---

## 14. Confidence Levels

Use the following confidence scale.

### Low Confidence

Use when:

- Image is incomplete or blurry.
- No context or label is available.
- Feature set supports multiple unrelated functions.
- The symbol may be decorative or modern.
- The stave is hybrid and the main evidence layer is unclear.

### Medium Confidence

Use when:

- Structural family is clear.
- Features strongly favor one or two functions.
- Text/medium context is absent but geometry is distinctive.
- Geometry and context weakly agree but details remain uncertain.

### High Confidence

Use when:

- A label, manuscript name, or instruction is visible.
- The stave matches a known form.
- Graphic structure and context agree.
- Material/placement instructions confirm function.

### Not Testable

Use when:

- The image is too unclear.
- The function cannot be checked.
- The text is decisive but unreadable.
- The diagram is visible but the historical function is unknown.

---

## 15. Research and Experimental Use

This framework is designed for an experiment:

1. Collect unseen stave images.
2. Classify each item as diagrammatic, textual/formulaic, hybrid, or unclear.
3. For diagrammatic and hybrid cases, hide labels and known meanings when possible.
4. Annotate graphic features using the schema.
5. Generate ranked predictions.
6. Reveal labels or source meanings.
7. Compare predictions to known meanings.
8. Update feature weights.

Metrics to track:

- Top-1 functional accuracy.
- Top-3 functional accuracy.
- Structural-family accuracy.
- Accuracy on diagrammatic staves only.
- Accuracy on hybrid staves separately.
- Confidence calibration.
- Prediction-basis distribution: geometry alone vs. text-aided.
- Error types.

Suggested error taxonomy:

| Error type | Description | Possible fix |
|---|---|---|
| Protection overbias | Many staves look ward-like, causing overprediction of protection | Use medium/context and terminal orientation more heavily |
| Radial ambiguity | Radial forms can mean protection or navigation | Check terminal aggression and travel context |
| Binding/attraction confusion | Inward hooks can bind or draw | Check whether structure is closed/trapping or open/receiving |
| Text ignored | Visual model misses inscriptional evidence | Assign text higher weight when readable |
| Textual row overread | Linear formula is forced into diagrammatic model | Mark primary_type as textual_formulaic |
| Hybrid evidence confusion | Text and geometry point in different directions | Record prediction_basis and contradiction notes |
| Modern stylization | New design mimics old structure without historical function | Mark as modern/unknown when provenance is weak |

Baseline comparisons:

- Naive protection baseline: predict “protection” for every stave.
- Text-only baseline: predict only from title/instruction.
- Geometry-only model: predict from visual features before reading text.
- Hybrid model: combine geometry plus text/activation context.

---

## 16. Compact Ruleset

For fast analysis, use this rule list.

```text
0. First classify primary_type: diagrammatic, textual_formulaic, hybrid, or unclear.
1. Radial + central anchor + forked terminals => protection / warding / fear projection.
2. Radial + compass-like differentiated arms => navigation / directional aid, possibly protection.
3. Enclosure around central sign => sealing / containment / bounded field.
4. Box/grid around symbol => ritual table, containment, formal operation.
5. Bilateral + hooks + crossbars => binding / gate / lock / threshold.
6. Inward hooks + open center => attraction or retrieval.
7. Inward hooks + closed frame => binding or trapping.
8. Hooks/crescents in theft context => catching, exposing, retrieval, or thief-binding.
9. Repeated bars/tines => intensification, locking, strengthening, filtering.
10. Paired loops or mirrored signs => relation, agreement, return, attraction, or bond.
11. Text/name inside symbol => invocation, command, or target binding; text outranks geometry.
12. Carved on object => amulet, practical charm, object-specific function.
13. Door/threshold context => entry control, warding, locking.
14. Ship/weather/travel context => wayfinding or journey protection.
15. Livestock/domestic context => prosperity, fertility, household protection, food production.
16. Sharp points/arrows/barbs + target text => hostile or coercive use.
17. Linear row of signs => textual/formulaic; do not force diagrammatic reading.
18. If evidence conflicts, return multiple hypotheses and lower confidence.
19. If function cannot be checked, mark not_testable rather than supported or contradicted.
```

---

## 17. Suggested Next Step

The next useful artifact is an annotated dataset focused on diagrammatic staves. Each row should represent one stave image and include:

- image id;
- source photo or manuscript page;
- known label, if any;
- primary_type;
- diagrammatic_class;
- symmetry class;
- anchor type;
- terminal counts;
- enclosure type;
- text layer;
- material or activation context;
- geometry-only prediction;
- text-aided prediction;
- known or translated function;
- prediction_basis;
- confidence;
- notes on mismatch.

This dataset would allow the heuristic weights in Section 8 to be tested and refined.

---

## 18. Current Huld Pilot Implication

The Huld / ÍB 383 4to pilot suggests that this framework is most useful for diagrammatic staves.

Preliminary pattern:

- Radial and enclosed-radial protective staves gave the clearest support.
- Bilateral, enclosed, hook, crescent, tine, and loop features were useful in thief-staves and relational staves.
- Linear pseudo-runic rows were historically important but weaker tests of the diagrammatic model.
- Unreadable or poorly legible diagrams should be marked not testable until better images or transcriptions are available.

Working conclusion:

> The Huld pilot does not prove that all galdrastafir have a visual grammar. It suggests that diagrammatic galdrastafir are the right place to look. The strongest cases are staves whose shapes are clearly spatial: radial, enclosed, bilateral, hook-like, looped, or grid-like.
