// SPDX-License-Identifier: MIT
// presets.js
// Stylized approximations of named staves from the poster
// (data/samples/IMG_2130.jpeg), classified in data/poster_staves.csv.
//
// IMPORTANT: these are *structural approximations* built from the tool's own
// primitive grammar — they capture the broad family (radial ward, bilateral
// gate, etc.) and a plausible terminal arrangement, not an exact manuscript
// reproduction. Historical staves vary by manuscript and many details are
// stylized here. Use them as starting points, not authoritative drawings.
//
// Each preset carries the `class` (diagrammatic_class) from the CSV. The
// structural skeleton/enclosure is derived straight from that class, and the
// arm count from the CSV `symmetry`, per this mapping:
//
//   diagrammatic_class      ->  skeleton            (+ enclosure)
//   --------------------------------------------------------------
//   radial_field            ->  radial / cross
//   enclosed_seal_table     ->  radial / cross      + circle/double_ring/box
//   bilateral_gate          ->  bilateral
//   relational_loop_pair    ->  bilateral           (loop/circle terminals)
//   grid_protocol           ->  grid                + box
//
// Terminals, anchor, and repetition are then chosen to match the CSV `notes`
// (e.g. "inward curl terminals" -> hook/in; "loop terminals" -> circle).
//
// Most presets correspond to a real stave on the poster. A few are INVENTED
// generic examples (not on the poster) — these are grouped at the end, marked
// `invented: true`, and have "INVENTED" in their name and note.

export const PRESETS = [
  // ---- radial_field -------------------------------------------------------
  {
    name: 'Ægishjálmur (Helm of Awe)',
    class: 'radial_field',
    note: 'Stylized approximation — the classic eightfold protective ward: radial spokes, forked/​tined arms, central ring. Many manuscript variants exist.',
    spec: {
      skeleton: 'radial', arms: 8, armLength: 158,
      anchor: 'ring', anchorSize: 14,
      terminalMode: 'uniform', terminal: 'fork', terminals: [], terminalSize: 22,
      hookDir: 'out', repeat: 'bars', repeatCount: 3, enclosure: 'none',
    },
  },
  {
    name: 'Vegvísir (Wayfinder)',
    class: 'radial_field',
    note: 'Stylized approximation — eight distinct arms, each a different operator, evoking the compass that keeps a traveller from losing their way.',
    spec: {
      skeleton: 'radial', arms: 8, armLength: 158,
      anchor: 'circle', anchorSize: 12,
      terminalMode: 'varied', terminal: 'fork',
      terminals: ['fork', 'crossbar', 'hook', 'crescent', 'tines', 'fork', 'circle', 'crossbar'],
      terminalSize: 22, hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
    },
  },
  {
    name: 'Veldismagn (strength)',
    class: 'radial_field',
    note: 'Stylized approximation — "Enhances strength." Radial field with forked arms and reinforcing hash bars; central disc.',
    spec: {
      skeleton: 'radial', arms: 8, armLength: 155,
      anchor: 'circle', anchorSize: 12,
      terminalMode: 'uniform', terminal: 'fork', terminals: [], terminalSize: 22,
      hookDir: 'out', repeat: 'bars', repeatCount: 3, enclosure: 'none',
    },
  },
  {
    name: 'Að loka þjóf inni í húsi (lock a thief in)',
    class: 'radial_field',
    note: 'Stylized approximation — "Locks a thief inside a house." Radial spokes with inward-curling hooks, closed inside an outer ring: the geometry of holding something in.',
    spec: {
      skeleton: 'radial', arms: 8, armLength: 150,
      anchor: 'ring', anchorSize: 14,
      terminalMode: 'uniform', terminal: 'hook', terminals: [], terminalSize: 22,
      hookDir: 'in', repeat: 'none', repeatCount: 3, enclosure: 'circle',
    },
  },
  {
    name: 'Dýrbítsstafur (guard livestock)',
    class: 'radial_field',
    note: 'Stylized approximation — "Protects livestock from foxes." A dense sun-disc of curved forked rays around an eye-like centre.',
    spec: {
      skeleton: 'radial', arms: 12, armLength: 150,
      anchor: 'eye', anchorSize: 14,
      terminalMode: 'uniform', terminal: 'fork', terminals: [], terminalSize: 16,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
      armCurve: 22,
    },
  },
  {
    name: 'Að sjá þjóf (reveal a thief)',
    class: 'radial_field',
    note: 'Stylized approximation — "Unveils the face of a thief." A sun-face with alternating forked and cupped rays.',
    spec: {
      skeleton: 'radial', arms: 10, armLength: 150,
      anchor: 'eye', anchorSize: 14,
      terminalMode: 'varied', terminal: 'fork',
      terminals: ['fork', 'crescent', 'fork', 'crescent', 'fork', 'crescent', 'fork', 'crescent', 'fork', 'crescent'],
      terminalSize: 18, hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
      armCurve: 16,
    },
  },
  {
    name: 'Gegn illum sendingum (ward off demons)',
    class: 'radial_field',
    note: 'Stylized approximation — "Wards off demons." A fourfold helm-cross with crossbar arms and reinforcing bars.',
    spec: {
      skeleton: 'cross', arms: 4, armLength: 150,
      anchor: 'ring', anchorSize: 14,
      terminalMode: 'uniform', terminal: 'crossbar', terminals: [], terminalSize: 22,
      hookDir: 'out', repeat: 'bars', repeatCount: 2, enclosure: 'none',
    },
  },
  {
    name: 'Draumstafur (lucid dreaming)',
    class: 'radial_field',
    note: 'Stylized approximation — "Facilitates lucid dreaming." A radial field with crossbar-capped arms around a central disc.',
    spec: {
      skeleton: 'radial', arms: 8, armLength: 150,
      anchor: 'circle', anchorSize: 14,
      terminalMode: 'uniform', terminal: 'crossbar', terminals: [], terminalSize: 20,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
    },
  },
  {
    name: 'Þjófastafur (reveal a thief)',
    class: 'radial_field',
    note: 'Stylized approximation — "Reveals the face of a thief." An eightfold radial with outward hook/​X terminals.',
    spec: {
      skeleton: 'radial', arms: 8, armLength: 152,
      anchor: 'circle', anchorSize: 12,
      terminalMode: 'uniform', terminal: 'hook', terminals: [], terminalSize: 20,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
    },
  },
  {
    name: 'Veiðistafur (luck while fishing)',
    class: 'radial_field',
    note: 'Stylized approximation — "Offers luck while fishing." A radial field with looped/​spiral terminals on each arm.',
    spec: {
      skeleton: 'radial', arms: 6, armLength: 150,
      anchor: 'circle', anchorSize: 12,
      terminalMode: 'uniform', terminal: 'circle', terminals: [], terminalSize: 18,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
    },
  },
  {
    name: 'Að vinna tafl (win at chess)',
    class: 'radial_field',
    note: 'Stylized approximation — "Wins you a game of chess." A fourfold cross with cup/​crescent terminals.',
    spec: {
      skeleton: 'cross', arms: 4, armLength: 150,
      anchor: 'ring', anchorSize: 12,
      terminalMode: 'uniform', terminal: 'crescent', terminals: [], terminalSize: 22,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
    },
  },

  // ---- enclosed_seal_table ------------------------------------------------
  {
    name: 'Þagnarstafur (keep a secret)',
    class: 'enclosed_seal_table',
    note: 'Stylized approximation — "Helps keep a secret safe." A square seal with a cross-hatched interior and curled spokes: a sealed, closed box.',
    spec: {
      skeleton: 'cross', arms: 4, armLength: 110,
      anchor: 'dot', anchorSize: 6,
      terminalMode: 'uniform', terminal: 'spiral', terminals: [], terminalSize: 16,
      hookDir: 'out', repeat: 'none', repeatCount: 2,
      enclosure: 'box', enclosureLayers: 1, enclosurePlace: 'outer', enclosureFill: 'crosshatch',
    },
  },
  {
    name: 'Hulinshjálmur (invisibility)',
    class: 'enclosed_seal_table',
    note: 'Stylized approximation — "Offers the power of invisibility." Concentric squares at the hub with snowflake arms radiating from the edge.',
    spec: {
      skeleton: 'radial', arms: 8, armLength: 162,
      anchor: 'circled_cross', anchorSize: 12,
      terminalMode: 'uniform', terminal: 'fork', terminals: [], terminalSize: 20,
      hookDir: 'out', repeat: 'none', repeatCount: 2,
      enclosure: 'box', enclosureLayers: 3, enclosurePlace: 'inner',
    },
  },
  {
    name: 'Angurgapi (seal against leaks)',
    class: 'enclosed_seal_table',
    note: 'Stylized approximation — "Prevents barrels from leaking." A fourfold seal with an eye at centre, closed inside a ring: containment/sealing.',
    spec: {
      skeleton: 'cross', arms: 4, armLength: 128,
      anchor: 'eye', anchorSize: 20,
      terminalMode: 'uniform', terminal: 'fork', terminals: [], terminalSize: 20,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'circle',
    },
  },
  {
    name: 'Innsigli Salómons (Seal of Solomon)',
    class: 'enclosed_seal_table',
    note: 'Stylized approximation — "Bestows general protection." A dense radial seal enclosed in a double ring.',
    spec: {
      skeleton: 'radial', arms: 12, armLength: 142,
      anchor: 'ring', anchorSize: 16,
      terminalMode: 'uniform', terminal: 'tines', terminals: [], terminalSize: 14,
      hookDir: 'out', repeat: 'bars', repeatCount: 2, enclosure: 'double_ring',
    },
  },
  {
    name: 'Ástarstafur (secure love)',
    class: 'enclosed_seal_table',
    note: 'Stylized approximation — "Secures your love interest." A diamond seal around a circled cross, with looped terminals.',
    spec: {
      skeleton: 'cross', arms: 4, armLength: 120,
      anchor: 'circled_cross', anchorSize: 16,
      terminalMode: 'uniform', terminal: 'circle', terminals: [], terminalSize: 16,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'diamond',
    },
  },

  // ---- bilateral_gate -----------------------------------------------------
  {
    name: 'Þjófastafur (bind a thief)',
    class: 'bilateral_gate',
    note: 'Stylized approximation — a bilateral gate with inward hooks and crossbars: the geometry of catching, holding, and locking.',
    spec: {
      skeleton: 'bilateral', arms: 6, armLength: 150,
      anchor: 'circled_cross', anchorSize: 14,
      terminalMode: 'uniform', terminal: 'hook', terminals: [], terminalSize: 22,
      hookDir: 'in', repeat: 'bars', repeatCount: 3, enclosure: 'none',
    },
  },
  {
    name: 'Hagall hinn minni (against harmful magic)',
    class: 'bilateral_gate',
    note: 'Stylized approximation — "Offers protection against harmful magic." A bilateral spine with mirrored forked arms and crossbars.',
    spec: {
      skeleton: 'bilateral', arms: 6, armLength: 150,
      anchor: 'circled_cross', anchorSize: 12,
      terminalMode: 'uniform', terminal: 'fork', terminals: [], terminalSize: 22,
      hookDir: 'out', repeat: 'bars', repeatCount: 3, enclosure: 'none',
    },
  },
  {
    name: 'Að fá stúlku (win affection)',
    class: 'bilateral_gate',
    note: 'Stylized approximation — "Secure the affections of the one you love." A bilateral axis with mirrored forked branches.',
    spec: {
      skeleton: 'bilateral', arms: 4, armLength: 150,
      anchor: 'dot', anchorSize: 8,
      terminalMode: 'uniform', terminal: 'fork', terminals: [], terminalSize: 22,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
    },
  },
  {
    name: 'Gapaldur (win wrestling)',
    class: 'bilateral_gate',
    note: 'Stylized approximation — "Wins you a wrestling match." A bilateral axis with crescent/​branch ends.',
    spec: {
      skeleton: 'bilateral', arms: 4, armLength: 150,
      anchor: 'dot', anchorSize: 8,
      terminalMode: 'uniform', terminal: 'crescent', terminals: [], terminalSize: 22,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
    },
  },
  {
    name: 'Að fótbrjóta hest (break a horse\'s leg)',
    class: 'bilateral_gate',
    note: 'Stylized approximation — "Breaks a horse\'s leg." A bilateral axis with stalked rings and reinforcing crossbars.',
    spec: {
      skeleton: 'bilateral', arms: 4, armLength: 150,
      anchor: 'dot', anchorSize: 8,
      terminalMode: 'uniform', terminal: 'circle', terminals: [], terminalSize: 18,
      hookDir: 'out', repeat: 'bars', repeatCount: 3, enclosure: 'none',
    },
  },

  // ---- relational_loop_pair ----------------------------------------------
  {
    name: 'Kaupaloki (prosper in trade)',
    class: 'relational_loop_pair',
    note: 'Stylized approximation — "To prosper in trade and business." A spine whose arms reach out to paired rings: relation and return.',
    spec: {
      skeleton: 'bilateral', arms: 4, armLength: 150,
      anchor: 'circle', anchorSize: 10,
      terminalMode: 'uniform', terminal: 'circle', terminals: [], terminalSize: 20,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
    },
  },
  {
    name: 'Að vinna þrætu (win a quarrel)',
    class: 'relational_loop_pair',
    note: 'Stylized approximation — "Makes you victorious in a quarrel." A central circle with mirrored arms ending in dotted loops.',
    spec: {
      skeleton: 'bilateral', arms: 6, armLength: 150,
      anchor: 'circle', anchorSize: 14,
      terminalMode: 'uniform', terminal: 'circle', terminals: [], terminalSize: 16,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
    },
  },

  // ---- grid_protocol ------------------------------------------------------
  {
    name: 'Lásastafur (break a lock open)',
    class: 'grid_protocol',
    note: 'Stylized approximation — "Breaks a lock open." A boxed lattice with ring terminals: a lock/​containment table.',
    spec: {
      skeleton: 'grid', arms: 8, armLength: 150,
      anchor: 'circled_cross', anchorSize: 14,
      terminalMode: 'uniform', terminal: 'circle', terminals: [], terminalSize: 14,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'box',
    },
  },
  {
    name: 'Brýnslustafur (keep a knife sharp)',
    class: 'grid_protocol',
    note: 'Stylized approximation — "Helps a knife stay sharp." A four-rung ladder with forks down one side and E-hooks down the other.',
    spec: {
      skeleton: 'ladder', arms: 4, armLength: 120,
      anchor: 'none', anchorSize: 10,
      terminalMode: 'varied', terminal: 'fork',
      terminals: ['fork', 'hook', 'fork', 'hook', 'fork', 'hook', 'fork', 'hook'],
      terminalSize: 18, hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
    },
  },
  {
    name: 'Lukkuhringur (ring of luck)',
    class: 'grid_protocol',
    note: 'Stylized approximation — "Ring of luck." A stack of rungs each terminating in rings, left and right.',
    spec: {
      skeleton: 'ladder', arms: 6, armLength: 120,
      anchor: 'none', anchorSize: 10,
      terminalMode: 'uniform', terminal: 'circle', terminals: [], terminalSize: 16,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
    },
  },
  // ---- hybrid / composed (two figures) -----------------------------------
  {
    name: 'Dreprún (kill cattle)',
    class: 'hybrid_diagram',
    note: 'Stylized approximation — "Kills an enemy\'s cattle." A crossed box beside a small bind-rune-like figure.',
    spec: {
      skeleton: 'grid', arms: 8, armLength: 120,
      anchor: 'none', anchorSize: 8,
      terminalMode: 'uniform', terminal: 'crossbar', terminals: [], terminalSize: 14,
      hookDir: 'out', repeat: 'none', repeatCount: 2,
      enclosure: 'box', enclosureLayers: 1, enclosurePlace: 'outer', enclosureFill: 'cross',
      companion: {
        type: 'bindrune',
        side: 'right',
        scale: 0.5,
        spec: {
          skeleton: 'vertical', arms: 2, armLength: 110,
          anchor: 'dot', anchorSize: 6,
          terminalMode: 'uniform', terminal: 'fork', terminals: [], terminalSize: 18,
          hookDir: 'out', repeat: 'bars', repeatCount: 3, enclosure: 'none',
        },
      },
    },
  },
  {
    name: 'Að vinna þrætu (boxed — advantage)',
    class: 'hybrid_diagram',
    note: 'Stylized approximation — "Offers competitive advantage." A curled stave figure beside a small boxed element.',
    spec: {
      skeleton: 'vertical', arms: 2, armLength: 140,
      anchor: 'circle', anchorSize: 10,
      terminalMode: 'uniform', terminal: 'spiral', terminals: [], terminalSize: 18,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
      companion: {
        type: 'box',
        side: 'right',
        scale: 0.4,
        spec: {
          skeleton: 'cross', arms: 4, armLength: 70,
          anchor: 'dot', anchorSize: 5,
          terminalMode: 'uniform', terminal: 'none', terminals: [], terminalSize: 12,
          hookDir: 'out', repeat: 'none', repeatCount: 2,
          enclosure: 'box', enclosureLayers: 1, enclosurePlace: 'outer', enclosureFill: 'cross',
        },
      },
    },
  },
  // ---- textual / formulaic (bind-rune name staves) -----------------------
  // These encode a name, not a spatial diagram (grammar §10). The analyzer
  // reports them as textual_formulaic rather than scoring them geometrically.
  {
    name: 'Freyr (invoke Freyr)',
    class: 'textual_formulaic',
    note: 'Stylized bind-rune (textual) — "Invokes Freyr, god of fertility and hunting." A name-stave: a spine hung with glyphs, not a spatial diagram.',
    spec: {
      skeleton: 'bindrune', armLength: 150, arms: 2,
      anchor: 'none', anchorSize: 6,
      terminal: 'fork', terminalMode: 'uniform', terminals: [], terminalSize: 16,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
      runeCount: 4,
      runes: [
        { side: 'both', glyph: 'branch' },
        { side: 'right', glyph: 'ring' },
        { side: 'left', glyph: 'fork' },
        { side: 'cross', glyph: 'arm' },
      ],
    },
  },
  {
    name: 'Fjölnir (invoke Fjölnir)',
    class: 'textual_formulaic',
    note: 'Stylized bind-rune (textual) — "Invokes Fjölnir, a god of poetry and wisdom." A vertical name-stave.',
    spec: {
      skeleton: 'bindrune', armLength: 150, arms: 2,
      anchor: 'none', anchorSize: 6,
      terminal: 'fork', terminalMode: 'uniform', terminals: [], terminalSize: 16,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
      runeCount: 4,
      runes: [
        { side: 'right', glyph: 'curl' },
        { side: 'left', glyph: 'branch' },
        { side: 'right', glyph: 'branch' },
        { side: 'left', glyph: 'curl' },
      ],
    },
  },
  {
    name: 'Fengur (increase wealth)',
    class: 'textual_formulaic',
    note: 'Stylized bind-rune (textual) — "Increases wealth." A vertical name-stave.',
    spec: {
      skeleton: 'bindrune', armLength: 150, arms: 2,
      anchor: 'none', anchorSize: 6,
      terminal: 'fork', terminalMode: 'uniform', terminals: [], terminalSize: 16,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
      runeCount: 3,
      runes: [
        { side: 'both', glyph: 'fork' },
        { side: 'right', glyph: 'ring' },
        { side: 'left', glyph: 'ring' },
      ],
    },
  },
  {
    name: 'Þundur (against darkness)',
    class: 'textual_formulaic',
    note: 'Stylized bind-rune (textual) — "Protects against darkness." A vertical name-stave.',
    spec: {
      skeleton: 'bindrune', armLength: 150, arms: 2,
      anchor: 'none', anchorSize: 6,
      terminal: 'fork', terminalMode: 'uniform', terminals: [], terminalSize: 16,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
      runeCount: 4,
      runes: [
        { side: 'cross', glyph: 'arm' },
        { side: 'both', glyph: 'fork' },
        { side: 'cross', glyph: 'arm' },
        { side: 'both', glyph: 'fork' },
      ],
    },
  },
  {
    name: 'Þekkur (form friendships)',
    class: 'textual_formulaic',
    note: 'Stylized bind-rune (textual) — "Helps one form friendships." A vertical name-stave.',
    spec: {
      skeleton: 'bindrune', armLength: 150, arms: 2,
      anchor: 'none', anchorSize: 6,
      terminal: 'fork', terminalMode: 'uniform', terminals: [], terminalSize: 16,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
      runeCount: 4,
      runes: [
        { side: 'right', glyph: 'branch' },
        { side: 'left', glyph: 'branch' },
        { side: 'right', glyph: 'curl' },
        { side: 'both', glyph: 'ring' },
      ],
    },
  },
  {
    name: 'Þrumur (against vermin)',
    class: 'textual_formulaic',
    note: 'Stylized bind-rune (textual) — "Affords protection against vermin." A vertical name-stave.',
    spec: {
      skeleton: 'bindrune', armLength: 150, arms: 2,
      anchor: 'none', anchorSize: 6,
      terminal: 'fork', terminalMode: 'uniform', terminals: [], terminalSize: 16,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'none',
      runeCount: 3,
      runes: [
        { side: 'right', glyph: 'hook' },
        { side: 'left', glyph: 'hook' },
        { side: 'both', glyph: 'fork' },
      ],
    },
  },
  // ---- INVENTED (NOT from the poster) ------------------------------------
  // Generic examples built to demonstrate a class. They are NOT named staves
  // on the GALDRASTAFIR poster — flagged with `invented: true`.
  {
    name: '⚠ Varnarstafur (INVENTED — sealed cross ward)',
    class: 'enclosed_seal_table',
    invented: true,
    note: 'INVENTED — not a poster stave. A generic sealed cross ward: fourfold skeleton, circled-cross centre, enclosed in a protective ring.',
    spec: {
      skeleton: 'cross', arms: 4, armLength: 140,
      anchor: 'circled_cross', anchorSize: 18,
      terminalMode: 'uniform', terminal: 'fork', terminals: [], terminalSize: 22,
      hookDir: 'out', repeat: 'bars', repeatCount: 2, enclosure: 'circle',
    },
  },
  {
    name: '⚠ Lásabrjótur (INVENTED — lattice working)',
    class: 'grid_protocol',
    invented: true,
    note: 'INVENTED — not a poster stave. A generic grid/​lattice with comb-like tines, in the family of containment and lattice working.',
    spec: {
      skeleton: 'grid', arms: 8, armLength: 150,
      anchor: 'circled_cross', anchorSize: 16,
      terminalMode: 'uniform', terminal: 'tines', terminals: [], terminalSize: 18,
      hookDir: 'out', repeat: 'none', repeatCount: 2, enclosure: 'box',
    },
  },
];
