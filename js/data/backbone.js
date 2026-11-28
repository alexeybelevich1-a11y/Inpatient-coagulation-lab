// Structured digital twin of the one-page "TENET of Hematology" Backbone Study Sheet

export const BACKBONE_VIDEOS = [
  {
    id: 'vid-strong',
    videoId: 'WtbZubxyuWw',
    url: 'https://www.youtube.com/watch?v=WtbZubxyuWw',
    tag: 'Top Half · Cascade & Thrombin Burst',
    badgeClass: 'badge-intrinsic',
    title: 'Coagulation Cascade & Fibrinolysis',
    channel: 'Strong Medicine (Dr. Eric Strong)',
    duration: '~15 min',
    overlay: 'burst',
    summary: 'Hospitalist walkthrough connecting PTT/PT arms to crossed-out FXII, the IIa Thrombin Burst (XI, VIII, V, Platelets), and FXIII cross-linking.'
  },
  {
    id: 'vid-dirty',
    videoId: 'kGkjB8UtfMg',
    url: 'https://www.youtube.com/watch?v=kGkjB8UtfMg',
    tag: 'Rapid Mnemonics · Factors & Warfarin',
    badgeClass: 'badge-extrinsic',
    title: 'Coagulation Cascade High-Yield Mnemonics',
    channel: 'Dirty Medicine',
    duration: '~12 min',
    overlay: 'vitk',
    summary: 'Fast memory hooks for factor numbers, Hemophilia A/B/C, and PT (Warfarin: 2, 7, 9, 10 + C & S) vs. PTT before Blank-Sheet self-testing.'
  },
  {
    id: 'vid-products',
    videoId: 'C4J-fNd5hFs',
    url: 'https://www.youtube.com/watch?v=C4J-fNd5hFs',
    tag: 'Bottom Half · Blood Products & Cutoffs',
    badgeClass: 'badge-common',
    title: 'PRBCs, Platelets, FFP, PCC & Cryoprecipitate',
    channel: 'WBM Emergency & Critical Care',
    duration: 'Masterclass',
    overlay: 'cryo',
    summary: 'Breaks down what is inside each bag (Cryo = Fib, FXIII, FVIII, vWF; PCC = 2, 7, 9, 10) plus inpatient PRBC (<7 / <8) & Platelet triggers.'
  }
];

export const BACKBONE_SVG_NODES = [
  // Intrinsic (PTT) Diagonal Arm: XII (crossed out) -> XI (C) -> IX (B) -> VIII (A)
  {
    id: 'bb-f12',
    x: 92,
    y: 96,
    r: 25,
    label: 'XII',
    sub: 'No Bleed',
    crossedOut: true,
    pathway: 'ptt',
    conceptTag: 'factor-xii-nonbleeder',
    blankPrompt: 'PTT #1 (Crossed Out)',
    title: 'Factor XII — Crossed Out (Lab Artifact, Zero Bleeding)',
    detail: 'Initiates glass/silica contact activation in the PTT tube (PTT >80–100s), yet deficiency causes ZERO clinical bleeding in vivo (historically linked to thrombosis, "T"). Never delay surgery or give FFP.'
  },
  {
    id: 'bb-f11',
    x: 162,
    y: 142,
    r: 24,
    label: 'XI',
    sub: 'Hem C',
    pathway: 'ptt',
    burstTarget: true,
    conceptTag: 'hemophilia-abc',
    blankPrompt: 'PTT #2 (Subscript?)',
    title: 'Factor XI — Hemophilia C (Amplified by Thrombin Burst)',
    detail: 'Autosomal deficiency (enriched in Ashkenazi Jewish ancestry). Notice the Thrombin Burst arrow from IIa → XI: in vivo, thrombin directly activates FXI, bypassing Factor XII entirely! Treat mucosal bleeds with TXA; major surgery with FFP.'
  },
  {
    id: 'bb-f9',
    x: 232,
    y: 186,
    r: 24,
    label: 'IX',
    sub: 'Hem B',
    pathway: 'ptt',
    vitk: true,
    pcc: true,
    conceptTag: 'hemophilia-abc',
    blankPrompt: 'PTT #3 (Subscript?)',
    title: 'Factor IX — Hemophilia B (X-Linked, Vitamin K–Dependent)',
    detail: 'Part of "2 + 7 = 9, 10". Forms Intrinsic Tenase with cofactor VIIIa. Deep joint/muscle bleeds. Treat congenital with recombinant FIX (never DDAVP or Cryo!).'
  },
  {
    id: 'bb-f8',
    x: 302,
    y: 222,
    r: 24,
    label: 'VIII',
    sub: 'Hem A',
    pathway: 'ptt',
    burstTarget: true,
    cryo: true,
    conceptTag: 'acquired-f8-inhibitor',
    blankPrompt: 'PTT Cofactor (Subscript?)',
    title: 'Factor VIII — Hemophilia A (Endothelial + vWF Carrier)',
    detail: 'Activated by Thrombin Burst (IIa → VIIIa). Synthesized in endothelium (spared/high in cirrhosis, consumed in DIC). Carried by vWF. Congenital: DDAVP/rFVIII; Acquired inhibitor (>5 BU): rFVIIa or FEIBA + immunosuppression.'
  },

  // Extrinsic (PT) Diagonal Arm: TF + VII
  {
    id: 'bb-tf',
    x: 568,
    y: 96,
    r: 22,
    label: 'TF',
    sub: 'Factor III',
    pathway: 'pt',
    conceptTag: 'cascade-architecture',
    blankPrompt: 'Subendothelial Trigger',
    title: 'Tissue Factor (Factor III) — Physiological Spark',
    detail: 'Exposed when vessel injury disrupts endothelium; binds circulating Factor VIIa to ignite the initial spark of Factor Xa generation.'
  },
  {
    id: 'bb-f7',
    x: 492,
    y: 156,
    r: 25,
    label: 'VII',
    sub: 't½ 4–6h',
    pathway: 'pt',
    vitk: true,
    pcc: true,
    conceptTag: 'half-lives-vitk',
    blankPrompt: 'PT Factor (Shortest t½)',
    title: 'Factor VII — Extrinsic Arm (Shortest Half-Life: 4–6h)',
    detail: 'Measured exclusively by PT/INR. Part of "2 + 7 = 9, 10". Drops first in warfarin initiation, early Vit K deficiency, or acute liver injury.'
  },

  // Common Pathway Trunk ("Small Bills: 1, 2, 5, 10")
  {
    id: 'bb-f5',
    x: 392,
    y: 192,
    r: 21,
    label: 'V',
    sub: '$5 Cofactor',
    pathway: 'common',
    burstTarget: true,
    conceptTag: 'cirrhosis-vs-dic',
    blankPrompt: 'Cofactor Over X ($?)',
    title: 'Factor V — Common Cofactor Perched on Factor X ($5 Bill)',
    detail: 'Activated by Thrombin Burst (IIa → Va). Made in hepatocytes + stored in platelet α-granules (NOT Vit K–dependent; NOT in PCC or Cryo — use FFP!). Low in both cirrhosis & DIC.'
  },
  {
    id: 'bb-f10',
    x: 392,
    y: 244,
    r: 26,
    label: 'X',
    sub: '$10 Center',
    pathway: 'common',
    vitk: true,
    pcc: true,
    conceptTag: 'amyloid-factor-x',
    blankPrompt: 'TENET Junction ($?)',
    title: 'Factor X — The "TENET" Center ($10 Bill)',
    detail: 'Where PTT and PT arms converge! Part of "2 + 7 = 9, 10". Target of apixaban/rivaroxaban/LMWH; selectively adsorbed onto fibrils in systemic AL Amyloidosis.'
  },
  {
    id: 'bb-f2',
    x: 332,
    y: 322,
    r: 24,
    label: 'II',
    sub: 'Prothrombin',
    pathway: 'common',
    vitk: true,
    pcc: true,
    conceptTag: 'half-lives-vitk',
    blankPrompt: '$2 Precursor',
    title: 'Factor II (Prothrombin) — Longest Vit K Half-Life (60–72h)',
    detail: 'Part of "2 + 7 = 9, 10" ($2 Bill). Its slow 60–72h clearance explains why patients starting warfarin remain prothrombotic for ~5 days even after INR exceeds 2.0!'
  },
  {
    id: 'bb-f2a',
    x: 458,
    y: 322,
    r: 26,
    label: 'IIa',
    sub: 'Thrombin!',
    pathway: 'common',
    burstOrigin: true,
    conceptTag: 'thrombin-burst',
    blankPrompt: 'Active Burst Driver',
    title: 'Factor IIa (Thrombin) — Master Engine of the Thrombin Burst',
    detail: 'Cleaves Fibrinogen (I → Ia), activates FXIII, AND fires massive positive-feedback loops back onto Factors V, VIII, XI, and Platelets ("Thrombin Burst")! Inhibited by dabigatran, argatroban, and heparin–ATIII.'
  },
  {
    id: 'bb-f1',
    x: 332,
    y: 400,
    r: 24,
    label: 'I',
    sub: 'Fibrinogen',
    pathway: 'common',
    cryo: true,
    conceptTag: 'pcc-vs-ffp-cryo',
    blankPrompt: '$1 Precursor',
    title: 'Factor I (Fibrinogen) — Primary Substrate ($1 Bill)',
    detail: 'Primary component of Cryoprecipitate! Acute-phase reactant consumed rapidly in overt DIC, hyperfibrinolysis, or tPA. Replete with Cryo when <100–150 mg/dL (<200 in OB hemorrhage).'
  },
  {
    id: 'bb-f1a',
    x: 458,
    y: 400,
    r: 24,
    label: 'Ia',
    sub: 'Fibrin Mesh',
    pathway: 'common',
    conceptTag: 'cascade-architecture',
    blankPrompt: 'Cleaved Strand',
    title: 'Factor Ia (Soluble Fibrin Monomers/Polymers)',
    detail: 'PT and PTT lab timers STOP right here as soon as initial fibrin strands gel — BEFORE Factor XIII cross-links them!'
  },
  {
    id: 'bb-f13',
    x: 576,
    y: 428,
    r: 23,
    label: 'XIII',
    sub: 'Cross-Links',
    pathway: 'crosslink',
    cryo: true,
    conceptTag: 'factor-xiii-stealth',
    blankPrompt: 'Clot Cross-Linker',
    title: 'Factor XIII — Covalent Fibrin Cross-Linker (Normal PT/PTT!)',
    detail: 'Activated by Thrombin (IIa); staples loose fibrin chains together (o-o-o rungs). Deficiency causes delayed 12–36h surgical/umbilical/ICH bleeding with 100% NORMAL PT & PTT! Present in Cryoprecipitate & FXIII concentrate.'
  },
  {
    id: 'bb-plt',
    x: 122,
    y: 392,
    r: 26,
    label: 'Plt',
    sub: 'Burst Surface',
    pathway: 'burst',
    burstTarget: true,
    conceptTag: 'thrombin-burst',
    blankPrompt: 'Cellular Surface',
    title: 'Activated Platelets — Phospholipid Assembly Stage',
    detail: 'Thrombin (IIa) potently activates platelets via PAR-1/PAR-4 receptors, exposing negatively charged phosphatidylserine surfaces where Tenase (IXa-VIIIa) and Prothrombinase (Xa-Va) assemble!'
  }
];

// The exact sections on the bottom half of the handwritten Backbone Sheet (22 active-recall checkpoints)
export const BACKBONE_SHEET_ITEMS = [
  {
    section: 'Cascade & Mechanism Anchors',
    items: [
      {
        id: 'bs-bills',
        label: 'Common Pathway ("Small Bills")',
        cue: 'Which 4 factor numbers form the Common Pathway trunk?',
        answer: '1, 2, 5, 10  →  X (+ Cofactor V) → II (Prothrombin → IIa Thrombin) → I (Fibrinogen → Ia Fibrin)',
        note: 'Prolongs BOTH PT and PTT.',
        conceptTag: 'cascade-architecture'
      },
      {
        id: 'bs-ptt-arm',
        label: 'PTT (Intrinsic) Diagonal & Subscripts',
        cue: 'List the 4 PTT factors top-to-bottom, which one is crossed out, and the A/B/C subscripts:',
        answer: '⊗ XII (crossed out: ZERO bleeding!) → XI (Hemophilia C) → IX (Hemophilia B) → VIII (Hemophilia A)',
        note: 'Skip 10 because X is already the Common junction.',
        conceptTag: 'hemophilia-abc'
      },
      {
        id: 'bs-burst',
        label: 'Thrombin Burst (IIa Positive Feedback)',
        cue: 'Which 4 targets receive curved feedback arrows from Thrombin (IIa)?',
        answer: 'Factor XI, Factor VIII, Factor V, and Platelets (plus activates FXIII!)',
        note: 'Explains why Hemophilia A/B/C bleed severely: TF + VIIa only sparks a tiny trickle before TFPI shuts it off — IIa feedback drives 95% of thrombin generation!',
        conceptTag: 'thrombin-burst'
      },
      {
        id: 'bs-f13',
        label: 'Factor XIII Cross-Linking',
        cue: 'What does Factor XIII do, and what do PT / PTT look like in FXIII deficiency?',
        answer: 'Covalently cross-links Fibrin (Ia) chains into a stable clot; PT and PTT are 100% NORMAL!',
        note: 'Suspect in delayed 12–36h post-op bleeding, spontaneous ICH, or umbilical stump bleeding.',
        conceptTag: 'factor-xiii-stealth'
      },
      {
        id: 'bs-warfarin',
        label: 'Warfarin & Vitamin K Equation',
        cue: 'Mechanism of Warfarin + your addition mnemonic for Vitamin K–dependent proteins:',
        answer: 'Inhibits (−) Vit K γ-carboxylation (VKORC1)  |  "2 + 7 = 9, 10 ; + Protein C & S"',
        note: 'Shortest t½: Factor VII (4–6h) & Protein C (6–8h). Longest Vit K t½: Factor II (60–72h → 5d heparin bridge).',
        conceptTag: 'half-lives-vitk'
      }
    ]
  },
  {
    section: 'Blood Product Recipes (What Is In The Bag?)',
    items: [
      {
        id: 'bs-ffp',
        overlay: 'ffp',
        label: 'FFP (Fresh Frozen Plasma)',
        cue: 'What factors are inside FFP, and when is FFP uniquely required over PCC/Cryo?',
        answer: 'ALL clotting factors + Proteins C, S, AT-III at physiologic ~1 IU/mL (requires 15–20 mL/kg = 4–6 units)',
        note: 'ONLY plasma source of Factor V & Factor XI; also used in 1:1:1 MTP and TTP plasma exchange. Avoid prophylactic FFP in cirrhosis (TACO/portal pressure)!',
        conceptTag: 'pcc-vs-ffp-cryo'
      },
      {
        id: 'bs-cryo',
        overlay: 'cryo',
        label: 'Cryoprecipitate',
        cue: 'Name the 4 key hemostatic proteins on your sheet inside Cryoprecipitate (+ primary lab cutoff):',
        answer: 'Fibrinogen (primary!) + FXIII + FVIII + vWF (+ Fibronectin)',
        note: 'Give when Fibrinogen <100–150 mg/dL in active bleed/DIC (<200 mg/dL in OB hemorrhage). Zero Factor V or IX!',
        conceptTag: 'pcc-vs-ffp-cryo'
      },
      {
        id: 'bs-pcc',
        overlay: 'pcc',
        label: 'PCC (Prothrombin Complex Concentrate)',
        cue: 'What factors are inside PCC, what must you co-administer for warfarin bleeds, and what is the HIT caveat?',
        answer: 'Factors 2, 7, 9, 10  ±  Protein C & S (4F-PCC has all 4 + C & S; 3F-PCC has little VII)',
        note: '25–50 U/kg reverses warfarin in 10–15 min (<100 mL). ALWAYS give IV Vitamin K 10 mg (prevents 6h FVII rebound). Kcentra contains heparin → avoid in recent HIT!',
        conceptTag: 'pcc-vs-ffp-cryo'
      },
      {
        id: 'bs-wb',
        overlay: 'wb',
        label: 'Whole Blood (Low-Titer Group O)',
        cue: 'What does Whole Blood provide and what is its primary acute inpatient/ED indication?',
        answer: 'PRBCs + Plasma (all factors) + Cold-stored Platelets in one physiological 1:1:1 unit (~500 mL)',
        note: 'Life-threatening traumatic or massive hemorrhagic shock resuscitation with minimal crystalloid/anticoagulant dilution.',
        conceptTag: 'transfusion-thresholds'
      }
    ]
  },
  {
    section: 'Transfusion Thresholds & Deadly Exceptions',
    items: [
      {
        id: 'bs-plt-10',
        label: 'Platelets: Spontaneous Bleed Prophylaxis & The 4 "UNLESS" Exceptions',
        cue: 'Standard prophylactic platelet count threshold — AND the 4 disorders where prophylactic platelets are CONTRAINDICATED / harmful:',
        answer: '< 10 ×10³/µL  —  UNLESS: TTP, aHUS, ITP, or HIT!',
        note: 'In TTP & HIT, platelets fuel catastrophic arterial/microvascular thrombosis; in ITP, transfused platelets are destroyed immediately (give steroids/IVIG; transfuse ONLY for life-threatening hemorrhage).',
        conceptTag: 'transfusion-thresholds'
      },
      {
        id: 'bs-plt-proc',
        label: 'Platelets: Invasive Procedure Ladder (Line / LP / Major OR / Epidural / Neuro)',
        cue: 'Recall the platelet cutoffs for Central Line, Lumbar Puncture (LP), Major Surgery/Active Bleed, Epidural, and Neurosurgery:',
        answer: 'Central Line < 20k  |  LP < 50k  |  Major OR / GI Bleed < 50k  |  Epidural < 70–80k  |  Neuro / Ocular < 100k',
        note: 'AABB guidelines support <20k for compressible central lines and <50k for diagnostic lumbar puncture & major non-neuraxial surgery.',
        conceptTag: 'transfusion-thresholds'
      },
      {
        id: 'bs-prbc',
        label: 'PRBC: Hemoglobin Thresholds (General vs. Ischemia vs. Massive Bleed)',
        cue: 'Recall the Hb cutoffs for stable hospitalized patients, active cardiac ischemia, neuro/stroke nuances, and acute hemorrhagic shock:',
        answer: 'Hb < 7 g/dL (restrictive default & GI bleed)  |  Hb < 8 g/dL (active ACS / cardiac ischemia, ortho/cardiac OR)  |  Life-threatening bleed: transfuse empirically!',
        note: 'Select neurocritical/acute brain injury protocols target Hb <8–9 g/dL. In acute massive hemorrhage, NEVER wait for Hb <7 — acute whole-blood loss has a normal Hb before fluid shift!',
        conceptTag: 'transfusion-thresholds'
      }
    ]
  }
];

// 7-Step Progressive Builder walking through the entire handwritten sheet in logical order
export const GUIDED_BACKBONE_STEPS = [
  {
    step: 1,
    title: 'Anchor the Center: Common Pathway ("Small Bills")',
    focusIds: ['bb-f5', 'bb-f10', 'bb-f2', 'bb-f2a', 'bb-f1', 'bb-f1a'],
    summary: 'Everything in coagulation funnels into Factor X ("TENET" palindrome). Below X sit the US Small Bills: 10, 5, 2, 1.',
    question: 'In your Common Pathway ("Small Bills"), which factor sits directly on top of Factor X as its non-enzymatic cofactor, and which conversions follow below?',
    options: [
      'Factor VIII on X → IX → IXa → XII',
      'Factor V on X → II (Prothrombin) to IIa (Thrombin) → I (Fibrinogen) to Ia (Fibrin)',
      'Factor VII on X → XIII → I',
      'Factor XI on X → II → VII'
    ],
    correct: 1,
    conceptTag: 'cascade-architecture',
    takeaway: 'Locked in! V + X ($5 + $10) convert II → IIa ($2), which cleaves I → Ia ($1). Any defect here prolongs BOTH PT and PTT.'
  },
  {
    step: 2,
    title: 'Build Both Upper Arms: PTT Diagonal (XII–XI–IX–VIII) & PT Arm (TF–VII)',
    focusIds: ['bb-f12', 'bb-f11', 'bb-f9', 'bb-f8', 'bb-tf', 'bb-f7'],
    summary: 'Left diagonal (PTT): XII → XI → IX → VIII (skip 10!). Right diagonal (PT): TF + VII → X.',
    question: 'On the PTT diagonal of your sheet, why is Factor XII circled and crossed out, and how do subscripts C, B, and A map to the remaining three factors?',
    options: [
      'XII causes fatal ICH; VIII=C, IX=B, XI=A',
      'XII deficiency prolongs PTT >80s in vitro but causes ZERO bleeding in vivo; XI = Hemophilia C, IX = Hemophilia B, VIII = Hemophilia A',
      'XII is measured by PT/INR; XI = A, IX = B, VIII = C',
      'XII is destroyed by warfarin'
    ],
    correct: 1,
    conceptTag: 'hemophilia-abc',
    takeaway: 'Exact match! Cross out XII as a non-bleeder, then read down the diagonal: XI (C) → IX (B) → VIII (A).'
  },
  {
    step: 3,
    title: 'Ignite the Thrombin Burst (IIa Loops) & Factor XIII Cross-Links',
    focusIds: ['bb-f2a', 'bb-f11', 'bb-f8', 'bb-f5', 'bb-plt', 'bb-f13', 'bb-f1a'],
    overlay: 'burst',
    summary: 'TF + VIIa only creates a tiny spark of thrombin before TFPI shuts it off. Sustained clotting requires IIa curving back to supercharge the cascade + XIII stapling fibrin.',
    question: 'Look at the curved feedback arrows leaving IIa (Thrombin): which targets do they activate for the "Thrombin Burst", and why is Factor XIII deficiency missed by PT/PTT?',
    options: [
      'IIa activates XII and VII; FXIII prolongs PT only',
      'IIa feeds back on XI, VIII, V, and Platelets (plus XIII); PT/PTT stop timing at Ia (loose fibrin) BEFORE FXIII cross-links the clot!',
      'IIa inhibits Platelets and Factor V; FXIII is measured by PTT',
      'IIa only activates Tissue Factor'
    ],
    correct: 1,
    conceptTag: 'thrombin-burst',
    takeaway: 'That is the physiological core of your diagram! Without VIII or IX (Hemophilia A/B), the Thrombin Burst fails even though PT is normal; without XIII, loose clots form on time in the lab and dissolve hours later in the patient.'
  },
  {
    step: 4,
    title: 'Layer On Warfarin & Vitamin K ("2 + 7 = 9, 10 ; Protein C & S")',
    focusIds: ['bb-f2', 'bb-f7', 'bb-f9', 'bb-f10'],
    overlay: 'vitk',
    summary: 'Warfarin blocks VKORC1, preventing γ-carboxylation of glutamate residues so Vitamin K factors cannot bind Ca²⁺ and platelet phospholipid.',
    question: 'Using your equation "2 + 7 = 9, 10 ; Protein C & S", which two vanish FIRST (4–8h) vs. which procoagulant clears LAST (60–72h)?',
    options: [
      'Factor II & X vanish first; Factor VII clears last',
      'Factor VII (4–6h) & Protein C (6–8h) vanish first (early INR rise + transient hypercoagulability), while Factor II (60–72h) clears last!',
      'Protein S vanishes in 1 hour; Factor IX lasts 14 days',
      'All six have an identical 24-hour half-life'
    ],
    correct: 1,
    conceptTag: 'half-lives-vitk',
    takeaway: 'Spot on! That single kinetic split explains both the 5-day heparin bridge when starting warfarin AND the 6–12h INR rebound if you give 4F-PCC without IV Vitamin K.'
  },
  {
    step: 5,
    title: 'Map the 4 Blood Products (FFP · Cryoprecipitate · PCC · Whole Blood)',
    focusIds: ['bb-f1', 'bb-f13', 'bb-f8', 'bb-f2', 'bb-f7', 'bb-f9', 'bb-f10'],
    overlay: 'cryo',
    summary: 'Connect the cascade directly to what hangs on the IV pole: Cryo = Fibrinogen + FXIII + FVIII + vWF; PCC = 2, 7, 9, 10 ± C,S; FFP = Everything (only source of FV & FXI).',
    question: 'A septic DIC patient is oozing from lines with Fibrinogen 58 mg/dL, while across the hall a warfarin ICH patient has INR 6.2. Match each to the rapid low-volume concentrate:',
    options: [
      'DIC low fibrinogen → 4F-PCC; Warfarin ICH → Cryoprecipitate',
      'DIC low fibrinogen → Cryoprecipitate (Fibrinogen, FXIII, FVIII, vWF); Warfarin ICH → 4F-PCC (2, 7, 9, 10 + C,S) + IV Vitamin K',
      'FFP 1 unit for both',
      'DDAVP for both'
    ],
    correct: 1,
    conceptTag: 'pcc-vs-ffp-cryo',
    takeaway: 'Clean separation! PCC has zero fibrinogen/FV; Cryoprecipitate has zero Vit K factors (II, VII, IX, X).'
  },
  {
    step: 6,
    title: 'Drill Platelet Thresholds & The 4 "UNLESS" Contraindications',
    focusIds: ['bb-plt'],
    summary: 'Bottom of your sheet: <10k prophylaxis (UNLESS TTP, aHUS, ITP, HIT!) | Central line <20k | LP <50k | Major OR/Bleed <50k | Epidural <70–80k | Neuro/Ocular <100k.',
    question: 'You are about to perform a diagnostic Lumbar Puncture (LP) on a febrile leukemia patient, while another patient has TTP with platelets of 8k and NO active bleeding. Who gets platelets?',
    options: [
      'Transfuse both patients to >100k',
      'Transfuse the LP patient if Platelets < 50k; DO NOT transfuse the non-bleeding TTP patient at 8k (fuels microvascular arterial thrombosis!)',
      'LP only requires platelets >10k; TTP requires 2 units of platelets',
      'Withhold platelets for LP unless <5k'
    ],
    correct: 1,
    conceptTag: 'transfusion-thresholds',
    takeaway: 'Nailed your sheet’s exact pearls: LP < 50k, Epidural < 70–80k, and NEVER reflex-transfuse platelets for <10k in TTP, HIT, aHUS, or non-bleeding ITP!'
  },
  {
    step: 7,
    title: 'Finish the Sheet: PRBC Thresholds (Hb < 7 vs. < 8 vs. Life-Threatening Bleed)',
    focusIds: [],
    summary: 'Final line of your sheet: Restrictive Hb < 7 g/dL default | Hb < 8 g/dL in active cardiac ischemia / ACS (or ortho/cardiac surgery) | Empirical resuscitation in life-threatening bleed.',
    question: 'Which hospitalized patient SHOULD receive PRBC transfusion when Hemoglobin is 7.6 g/dL?',
    options: [
      'Hemodynamically stable patient with community-acquired pneumonia',
      'Stable Child-Pugh B cirrhosis patient after variceal banding (target 7–8 g/dL)',
      'Patient with chest pain, dynamic ST depressions, and NSTEMI (active myocardial ischemia → threshold Hb < 8 g/dL) — OR a patient in acute hemorrhagic shock!',
      'Asymptomatic iron-deficiency anemia outpatient'
    ],
    correct: 2,
    conceptTag: 'transfusion-thresholds',
    takeaway: 'Backbone Sheet 100% complete! You just rebuilt every pathway, feedback arc, drug equation, blood product, and transfusion threshold from top to bottom.'
  }
];
