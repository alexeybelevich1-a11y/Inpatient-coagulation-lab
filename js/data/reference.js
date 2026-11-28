export const DISORDER_MATRIX = [
  {
    name: 'Hemophilia A (Congenital)',
    factor: 'Factor VIII (X-linked)',
    pt: 'Normal',
    aptt: '↑↑',
    plt: 'Normal',
    mix: 'Corrects (0h & 2h)',
    pattern: 'Hemarthroses, deep muscle (iliopsoas) hematomas, ICH',
    acuteTx: 'Mild: DDAVP (0.3 mcg/kg) if prior responder. Mod/Severe: Recombinant Factor VIII (target 80–100% for ICH/major surgery).'
  },
  {
    name: 'Hemophilia B (Christmas Disease)',
    factor: 'Factor IX (X-linked, Vit K)',
    pt: 'Normal',
    aptt: '↑↑',
    plt: 'Normal',
    mix: 'Corrects (0h & 2h)',
    pattern: 'Identical to Hemophilia A (deep joint/muscle bleeds)',
    acuteTx: 'Recombinant Factor IX concentrate. (NEVER DDAVP; NEVER Cryoprecipitate — neither contains FIX!)'
  },
  {
    name: 'Hemophilia C',
    factor: 'Factor XI (Autosomal)',
    pt: 'Normal',
    aptt: '↑',
    plt: 'Normal',
    mix: 'Corrects (0h & 2h)',
    pattern: 'Oral/ENT/GU mucosal post-op oozing; bleeding correlates poorly with FXI %',
    acuteTx: 'Tranexamic acid (TXA) for mucosal sites; FFP (15–20 mL/kg) for major high-risk surgery.'
  },
  {
    name: 'Factor XII Deficiency',
    factor: 'Factor XII (Contact)',
    pt: 'Normal',
    aptt: '↑↑↑ (>80s)',
    plt: 'Normal',
    mix: 'Corrects (0h & 2h)',
    pattern: 'ZERO clinical bleeding (in vitro glass/silica artifact)',
    acuteTx: 'Reassurance ONLY. Proceed to surgery; NEVER transfuse FFP.'
  },
  {
    name: 'Acquired Hemophilia A (FVIII Inhibitor)',
    factor: 'Auto-Ab vs Factor VIII',
    pt: 'Normal',
    aptt: '↑↑',
    plt: 'Normal',
    mix: '0h near-corrects → 2h @ 37°C PROLONGS!',
    pattern: 'Elderly/postpartum/RA/cancer: massive flank ecchymoses, retroperitoneal bleeds',
    acuteTx: 'Titer >5 BU: rFVIIa (NovoSeven) or aPCC (FEIBA) or rpFVIII + Steroids ± Rituximab/Cyclophosphamide.'
  },
  {
    name: 'Lupus Anticoagulant (APS)',
    factor: 'Antiphospholipid Ab',
    pt: 'Normal (rarely ↑)',
    aptt: '↑↑',
    plt: 'Normal / Mild ↓',
    mix: 'Fails at BOTH 0h & 2h',
    pattern: 'PARADOXICAL THROMBOSIS (DVT/PE/stroke) & recurrent fetal loss — NOT bleeding!',
    acuteTx: 'Anticoagulate if thrombosis! Monitor UFH with chromogenic anti-Xa (not aPTT); warfarin preferred over DOACs in triple-positive APS.'
  },
  {
    name: 'von Willebrand Disease (Types 1 / 2 / 3)',
    factor: 'vWF (+ secondary ↓ FVIII)',
    pt: 'Normal',
    aptt: 'Normal or ↑',
    plt: 'Normal (↓ in 2B)',
    mix: 'Corrects if ↑ aPTT',
    pattern: 'Epistaxis, menorrhagia, gingival/GI oozing, post-extraction bleeding',
    acuteTx: 'Type 1: DDAVP (watch Na & tachyphylaxis!) + TXA. Type 2B / Type 3 / Major Surgery: vWF concentrate (Humate-P / Vonvendi).'
  },
  {
    name: 'Factor XIII Deficiency',
    factor: 'Factor XIII (Cross-linker)',
    pt: 'Normal!',
    aptt: 'Normal!',
    plt: 'Normal!',
    mix: 'N/A (Normal coags)',
    pattern: 'DELAYED bleeding 12–36h post-op, spontaneous ICH, newborn umbilical stump bleed',
    acuteTx: 'Factor XIII concentrate (preferred) or Cryoprecipitate in acute emergency.'
  },
  {
    name: 'Uremic Platelet Dysfunction',
    factor: 'Qualitative GPIIb/IIIa–vWF defect',
    pt: 'Normal!',
    aptt: 'Normal!',
    plt: 'Normal count!',
    mix: 'N/A (Normal coags)',
    pattern: 'ESRD mucosal/GI angiodysplasia/pericardial/access-site oozing',
    acuteTx: 'DDAVP 0.3 mcg/kg IV (30 min onset) + Urgent heparin-free dialysis + PRBCs to Hct 26–30% ± Conjugated estrogens.'
  },
  {
    name: 'Decompensated Cirrhosis',
    factor: '↓ Hepatic factors (FV low); ↑ FVIII & vWF',
    pt: '↑↑',
    aptt: 'Normal or ↑',
    plt: '↓ (Splenic)',
    mix: 'Corrects',
    pattern: 'Portal-hypertensive variceal GI bleed ("rebalanced hemostasis")',
    acuteTx: 'Restrictive PRBCs (Hb 7–8), octreotide + ceftriaxone; AVOID routine FFP! Cryo ONLY if active bleed + Fibrinogen <100–120.'
  },
  {
    name: 'Acute Overt DIC',
    factor: 'Global consumption (BOTH FV & FVIII low)',
    pt: '↑↑',
    aptt: '↑↑',
    plt: '↓↓ + Schistocytes',
    mix: 'Corrects / Partial',
    pattern: 'Sepsis/OB/trauma oozing from lines, ETT, mucosa; crashing fibrinogen <100',
    acuteTx: 'Treat underlying cause + Cryo (Fibrinogen >100–150) + Platelets (>50k if bleeding) + FFP (15 mL/kg).'
  },
  {
    name: 'AL Amyloidosis Coagulopathy',
    factor: 'Factor X adsorbed to fibrils',
    pt: '↑↑',
    aptt: '↑↑',
    plt: 'Normal',
    mix: 'Corrects',
    pattern: 'Periorbital purpura ("raccoon eyes"), nephrotic syndrome, GI/mucosal bleeds refractory to Vit K',
    acuteTx: '4F-PCC / Factor X concentrate or rFVIIa for acute bleed + anti-plasma-cell therapy.'
  }
];

export const REVERSAL_AGENTS = [
  {
    agent: '4-Factor PCC (Kcentra)',
    contains: 'Factors II, VII, IX, X + Protein C & S (+ trace Heparin)',
    indication: '1st-line for life-threatening Warfarin bleed; off-label/alternative for Apixaban/Rivaroxaban life-threatening bleed',
    dosing: 'Warfarin: 25 U/kg (INR 2–4), 35 U/kg (INR 4–6), 50 U/kg (INR >6) + ALWAYS give Vitamin K 10 mg slow IV! Xa-DOAC: 50 U/kg (or 2,000 U fixed).',
    pitfall: 'CONTRAINDICATED in recent HIT (contains heparin). Without IV Vitamin K, warfarin INR rebounds at 6–12h when Factor VII wears off!'
  },
  {
    agent: 'Cryoprecipitate',
    contains: 'Fibrinogen (I), Factor VIII, vWF, Factor XIII, Fibronectin ("CRYO-5")',
    indication: 'Hypofibrinogenemia (<100–150 mg/dL in DIC/trauma; <200 mg/dL in OB hemorrhage), acute tPA bleed, or emergency FXIII deficiency',
    dosing: '10-unit pool (~100–150 mL) raises Fibrinogen by ~50–70 mg/dL in an adult.',
    pitfall: 'Contains ZERO Factor V and ZERO Factor IX. Not preferred for congenital Hemophilia A or vWD when viral-inactivated concentrates are available.'
  },
  {
    agent: 'Fresh Frozen Plasma (FFP)',
    contains: 'All soluble clotting factors & anticoagulants at ~1 IU/mL physiologic dilution',
    indication: '1:1:1 Massive Transfusion Protocol, TTP plasmapheresis, Bleeding DIC (with Cryo/Plt), isolated Factor V or XI surgical bleeding',
    dosing: '15–20 mL/kg (~4–6 units in a 70 kg adult) needed to raise factor levels by ~20–30%.',
    pitfall: 'High risk of TACO/portal hypertension overload; intrinsic INR of FFP is ~1.3–1.6, so it NEVER normalizes mildly elevated INRs (1.3–1.8)!'
  },
  {
    agent: 'DDAVP (Desmopressin)',
    contains: 'Synthetic V2 agonist — triggers release of endogenous endothelial vWF + Factor VIII',
    indication: 'Type 1 vWD, Mild Hemophilia A (proven responder), Acute Uremic Platelet Dysfunction',
    dosing: '0.3 mcg/kg IV in 50 mL NS over 20–30 min (or 300 mcg intranasal); peaks in 30–60 min.',
    pitfall: 'Free-water retention → severe hyponatremia/seizures (restrict fluids!); tachyphylaxis after 2–3 doses; CONTRAINDICATED in Type 2B vWD; useless in Hemophilia B & Type 3 vWD.'
  },
  {
    agent: 'Bypassing Agents: rFVIIa / aPCC (FEIBA)',
    contains: 'NovoSeven (recombinant VIIa) or FEIBA (activated II, VIIa, IX, X)',
    indication: 'Acquired Hemophilia A (FVIII autoantibody) or Congenital Hemophilia A/B with high-titer inhibitor (>5 BU)',
    dosing: 'rFVIIa: 70–90 mcg/kg IV q2–3h. FEIBA: 50–100 U/kg IV q8–12h (max 200 U/kg/day).',
    pitfall: 'Thrombotic risk (avoid combining FEIBA + emicizumab due to TMA/thrombosis risk!). Must pair with immunosuppression in Acquired Hemophilia A.'
  },
  {
    agent: 'Idarucizumab (Praxbind)',
    contains: 'Humanized monoclonal Fab fragment binding Dabigatran (350× affinity vs thrombin)',
    indication: 'Life-threatening bleeding or emergent surgery on Dabigatran',
    dosing: '5 g IV total (given as two consecutive 2.5 g vials).',
    pitfall: 'Works ONLY for dabigatran (zero effect on apixaban/rivaroxaban). In severe AKI, extravascular dabigatran can redistribute at 12–24h (check TT; dabigatran is also dialyzable).'
  },
  {
    agent: 'Andexanet alfa (Andexxa)',
    contains: 'Recombinant catalytically inactive Factor Xa decoy protein',
    indication: 'Life-threatening intracranial or GI bleeding on Apixaban or Rivaroxaban (taken within 18h)',
    dosing: 'Low-dose (400 mg bolus + 4 mg/min × 2h) vs High-dose (800 mg bolus + 8 mg/min × 2h) based on agent, dose & timing.',
    pitfall: ' ~10% arterial/venous thrombotic rebound rate; causes transient heparin resistance (binds UFH-ATIII — avoid before cardiopulmonary bypass!).'
  },
  {
    agent: 'Tranexamic Acid (TXA)',
    contains: 'Lysine analog blocking plasminogen binding to fibrin (antifibrinolytic)',
    indication: 'Trauma (<3h), Postpartum hemorrhage, Mucosal bleeding in vWD / Hemophilia C / Thrombocytopenia, Hyperfibrinolysis',
    dosing: '1 g IV over 10 min (trauma/PPH: + 1 g over 8h) or 1,000–1,300 mg PO TID / mouthwash for oral oozing.',
    pitfall: 'RELATIVE CONTRAINDICATION in gross upper-tract hematuria (ureteral clot colic/obstruction!) and non-hyperfibrinolytic thrombotic DIC.'
  }
];

export const RANDOM_LAB_CHALLENGES = [
  {
    id: 'rl-1',
    clue: '62F pre-op laparoscopic colectomy; peripheral draw; 3 prior uncomplicated childbirths; no meds.',
    labs: { pt: '11.5 s (INR 1.0)', aptt: '96.0 s (H)', plt: '270 k', fib: '320 mg/dL', mix: '0h: 30s · 2h: 31s (Corrects)' },
    answer: 'Factor XII Deficiency — Reassure & proceed to surgery without FFP',
    options: [
      'Factor XII Deficiency — Reassure & proceed to surgery without FFP',
      'Hemophilia A — Give Recombinant Factor VIII',
      'Acquired FVIII Inhibitor — Give rFVIIa',
      'Lupus Anticoagulant — Start Heparin'
    ],
    correct: 0,
    conceptTag: 'factor-xii-nonbleeder',
    why: 'Extreme isolated aPTT that corrects on mixing + zero bleeding across 3 deliveries = benign contact-factor (FXII) deficiency.'
  },
  {
    id: 'rl-2',
    clue: '76M spontaneous massive arm/flank bruising & Hb 6.9 g/dL; no prior bleeding history; no blood thinners.',
    labs: { pt: '12.2 s (INR 1.0)', aptt: '79.4 s (H)', plt: '295 k', fib: '390 mg/dL', mix: '0h: 35.8s · 2h @ 37°C: 71.2s' },
    answer: 'Acquired Hemophilia A (FVIII Autoantibody) — rFVIIa or FEIBA + Prednisone/Rituximab',
    options: [
      'Factor XI Deficiency — Give FFP',
      'Acquired Hemophilia A (FVIII Autoantibody) — rFVIIa or FEIBA + Prednisone/Rituximab',
      'Lupus Anticoagulant — Therapeutic Enoxaparin',
      'Type 1 vWD — Give DDAVP'
    ],
    correct: 1,
    conceptTag: 'acquired-f8-inhibitor',
    why: '2-hour 37°C incubated re-prolongation + severe soft-tissue bleeding in an older adult = time/temp-dependent Factor VIII autoantibody.'
  },
  {
    id: 'rl-3',
    clue: '31F with acute DVT/PE and prior 2nd-trimester fetal loss; labs drawn BEFORE starting anticoagulation.',
    labs: { pt: '12.0 s (INR 1.0)', aptt: '65.2 s (H)', plt: '138 k', fib: '340 mg/dL', mix: '0h: 59s · 2h: 60s (Fails)' },
    answer: 'Lupus Anticoagulant (APS) — Anticoagulate & monitor UFH via Chromogenic Anti-Xa',
    options: [
      'Acquired Hemophilia A — Give FEIBA',
      'Hold anticoagulation due to elevated bleeding risk',
      'Lupus Anticoagulant (APS) — Anticoagulate & monitor UFH via Chromogenic Anti-Xa',
      'Hemophilia B — Give Factor IX'
    ],
    correct: 2,
    conceptTag: 'lupus-anticoagulant',
    why: 'Non-correcting aPTT at 0h and 2h in a thrombotic patient = in vitro phospholipid inhibition (Lupus Anticoagulant).'
  },
  {
    id: 'rl-4',
    clue: '24F scheduled for wisdom tooth removal; lifelong heavy menses & epistaxis; mother has similar history.',
    labs: { pt: '11.7 s (INR 1.0)', aptt: '41.5 s (Mild H)', plt: '230 k', fib: '290 mg/dL', mix: '0h & 2h: 29s (Corrects)' },
    answer: 'von Willebrand Disease (Type 1 likely) — Check vWF:Ag, vWF:RCo, FVIII; DDAVP trial + TXA',
    options: [
      'Factor XII Deficiency — No workup needed',
      'von Willebrand Disease (Type 1 likely) — Check vWF:Ag, vWF:RCo, FVIII; DDAVP trial + TXA',
      'Hemophilia B — Give Recombinant Factor IX',
      'Acute DIC — Give Cryoprecipitate'
    ],
    correct: 1,
    conceptTag: 'vwd-ddavp',
    why: 'Autosomal mucocutaneous bleeding + mild secondary FVIII reduction prolonging aPTT = von Willebrand Disease.'
  },
  {
    id: 'rl-5',
    clue: '59M septic shock from perforated viscus; oozing from IJ line, Foley, and surgical drain; 3+ schistocytes.',
    labs: { pt: '26.8 s (INR 2.5)', aptt: '63.0 s (H)', plt: '22 k (L)', fib: '64 mg/dL (LL)', mix: 'Factor V 24% · Factor VIII 26%' },
    answer: 'Acute Overt DIC — Source control + Cryoprecipitate + Platelets + FFP',
    options: [
      'Stable Cirrhosis — Restrictive observation only',
      'Acute Overt DIC — Source control + Cryoprecipitate + Platelets + FFP',
      'Warfarin Toxicity — 4F-PCC + IV Vitamin K',
      'Uremic Bleeding — DDAVP alone'
    ],
    correct: 1,
    conceptTag: 'cirrhosis-vs-dic',
    why: 'Crashing fibrinogen (<100), severe thrombocytopenia, schistocytes, and consumption of BOTH Factor V and Factor VIII confirm acute DIC.'
  },
  {
    id: 'rl-6',
    clue: '54F alcoholic cirrhosis admitted for tense ascites paracentesis; hemodynamically stable, no bleeding.',
    labs: { pt: '21.9 s (INR 2.0)', aptt: '38.2 s (H)', plt: '61 k (L)', fib: '175 mg/dL', mix: 'Factor V 32% · Factor VIII 195%' },
    answer: 'Rebalanced Cirrhosis Coagulopathy — Proceed with paracentesis WITHOUT prophylactic FFP',
    options: [
      'Transfuse 4 units FFP before paracentesis',
      'Give 4-Factor PCC 35 U/kg before paracentesis',
      'Rebalanced Cirrhosis Coagulopathy — Proceed with paracentesis WITHOUT prophylactic FFP',
      'Acute DIC — Transfuse 10 units Cryoprecipitate'
    ],
    correct: 2,
    conceptTag: 'cirrhosis-vs-dic',
    why: 'Low FV + High FVIII (195%) + preserved fibrinogen in cirrhosis = rebalanced hemostasis; prophylactic FFP is ineffective and harmful.'
  },
  {
    id: 'rl-7',
    clue: '19M emergency ICH 18 hours after minor head trauma; childhood history of umbilical cord stump bleeding.',
    labs: { pt: '11.6 s (INR 1.0)', aptt: '28.9 s', plt: '260 k', fib: '295 mg/dL', mix: 'vWF panel normal' },
    answer: 'Factor XIII Deficiency — Check FXIII activity & give FXIII Concentrate or Cryoprecipitate stat',
    options: [
      'Factor XIII Deficiency — Check FXIII activity & give FXIII Concentrate or Cryoprecipitate stat',
      'Non-accidental warfarin ingestion — Give 4F-PCC',
      'Hemophilia A — Give rFVIII',
      'Factor XII Deficiency — Observe'
    ],
    correct: 0,
    conceptTag: 'factor-xiii-stealth',
    why: 'Delayed severe hemorrhage / ICH + umbilical stump bleed history + completely normal PT/aPTT/fibrinogen/platelets = Factor XIII deficiency.'
  },
  {
    id: 'rl-8',
    clue: '68M ESRD (BUN 118, Cr 10.6) with brisk duodenal angiodysplasia oozing; takes no blood thinners.',
    labs: { pt: '12.0 s (INR 1.0)', aptt: '30.5 s', plt: '192 k', fib: '380 mg/dL', mix: 'Normal routine coags' },
    answer: 'Uremic Platelet Dysfunction — DDAVP 0.3 mcg/kg IV + Urgent Heparin-Free Dialysis',
    options: [
      'Transfuse 4 units FFP',
      'Uremic Platelet Dysfunction — DDAVP 0.3 mcg/kg IV + Urgent Heparin-Free Dialysis',
      'Give Vitamin K 10 mg IV',
      'Give Protamine 50 mg IV'
    ],
    correct: 1,
    conceptTag: 'uremic-platelets',
    why: 'Normal platelet count + normal PT/aPTT in severe uremia = qualitative GPIIb/IIIa–vWF dysfunction; DDAVP acts in 30–60 min.'
  },
  {
    id: 'rl-9',
    clue: '73F on Apixaban 5 mg BID (last dose 4h ago) with acute basal ganglia intracerebral hemorrhage.',
    labs: { pt: '12.3 s (INR 1.1)', aptt: '29.8 s', plt: '215 k', fib: '330 mg/dL', mix: 'Routine PT/aPTT normal!' },
    answer: 'Active Apixaban ICH — Reverse immediately with Andexanet alfa or 4F-PCC (50 U/kg)',
    options: [
      'Withhold reversal because PT and aPTT are normal',
      'Active Apixaban ICH — Reverse immediately with Andexanet alfa or 4F-PCC (50 U/kg)',
      'Give Idarucizumab 5 g IV',
      'Emergent hemodialysis to clear apixaban'
    ],
    correct: 1,
    conceptTag: 'doac-reversal',
    why: 'Normal PT/aPTT NEVER rules out apixaban! Reverse immediately and remember apixaban is protein-bound (not dialyzable).'
  },
  {
    id: 'rl-10',
    clue: '79M on Warfarin for AFib presenting with hemorrhagic shock from gastric ulcer (no history of HIT).',
    labs: { pt: '58.0 s (INR 5.9)', aptt: '49.2 s (H)', plt: '240 k', fib: '310 mg/dL', mix: 'Corrects' },
    answer: 'Supratherapeutic Warfarin Bleed — 4-Factor PCC (35 U/kg) + Vitamin K 10 mg slow IV',
    options: [
      'Oral Vitamin K 2.5 mg alone',
      'Supratherapeutic Warfarin Bleed — 4-Factor PCC (35 U/kg) + Vitamin K 10 mg slow IV',
      '4-Factor PCC alone WITHOUT Vitamin K',
      'Cryoprecipitate 10 units'
    ],
    correct: 1,
    conceptTag: 'pcc-vs-ffp-cryo',
    why: 'Rapid low-volume reversal with 4F-PCC PLUS mandatory IV Vitamin K1 to prevent 6–12h Factor VII rebound.'
  }
];
