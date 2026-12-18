export const CONCEPT_LABELS = {
  'cascade-architecture': 'Cascade Pathways & Factor Numbers',
  'half-lives-vitk': 'Vitamin K Factors & Half-Life Kinetics',
  'factor-xii-nonbleeder': 'Factor XII (Prolonged aPTT Non-Bleeder)',
  'factor-xiii-stealth': 'Factor XIII (Normal-Lab Delayed Bleeder)',
  'mixing-study-2hr': '1:1 Mixing Study (0h vs 2h Incubated)',
  'acquired-f8-inhibitor': 'Acquired Hemophilia A (FVIII Inhibitor)',
  'lupus-anticoagulant': 'Lupus Anticoagulant (Thrombotic Mimic)',
  'hemophilia-abc': 'Congenital Hemophilia A, B & C',
  'vwd-ddavp': 'von Willebrand Disease & DDAVP Nuances',
  'cirrhosis-vs-dic': 'Cirrhosis vs. Acute DIC Differentiation',
  'pcc-vs-ffp-cryo': '4F-PCC vs. FFP vs. Cryoprecipitate',
  'doac-reversal': 'DOAC Lab Effects & Targeted Reversal',
  'uremic-platelets': 'Uremic Qualitative Platelet Dysfunction',
  'amyloid-factor-x': 'AL Amyloidosis & Acquired Factor X Deficiency',
  'heparin-at3': 'Heparin Reversal, Resistance & Antithrombin III',
  'heparin-dosing': 'UFH Drip Initiation, Bolus & Procedural Holds',
  'heparin-monitoring': 'UFH Monitoring (Anti-Xa vs. aPTT & Pseudo-Resistance)',
  'hit-management': 'Heparin-Induced Thrombocytopenia (4Ts & Non-Heparin Tx)',
  'thrombin-burst': 'Thrombin Burst (IIa → V, VIII, XI & Platelets)',
  'transfusion-thresholds': 'Platelet, PRBC & Whole Blood Thresholds'
};

export const CASCADE_FACTORS = [
  {
    id: 'f12',
    roman: 'XII',
    name: 'Hageman Factor',
    pathway: 'intrinsic',
    slotOrder: 1,
    slotHint: 'Intrinsic #1 (Contact)',
    halfLifeHours: 55,
    halfLifeLabel: '50–60 h',
    synthesis: 'Hepatocyte',
    tags: ['aptt', 'nonbleeder'],
    conceptTag: 'factor-xii-nonbleeder',
    mnemonic: 'Factor 12 = "Twelve-inch Bark, Zero Bite" — sky-high aPTT in silica/glass lab tubes, ZERO clinical bleeding in vivo.',
    disorder: 'Congenital Factor XII deficiency (alongside Prekallikrein & HMWK contact factors).',
    bleedingPattern: 'None! Patients undergo major surgery without abnormal bleeding despite aPTT >80–100s.',
    treatment: 'Reassure surgical team; proceed to OR. NEVER transfuse FFP to "normalize" the aPTT.'
  },
  {
    id: 'f11',
    roman: 'XI',
    name: 'Plasma Thromboplastin Antecedent',
    pathway: 'intrinsic',
    slotOrder: 2,
    slotHint: 'Intrinsic #2',
    halfLifeHours: 60,
    halfLifeLabel: '50–80 h',
    synthesis: 'Hepatocyte',
    tags: ['aptt'],
    conceptTag: 'hemophilia-abc',
    mnemonic: 'Factor 11 = "Hemophilia C (Ashkenazi & Mucosal)" — autosomal inheritance; factor level correlates poorly with bleeding risk.',
    disorder: 'Hemophilia C (Factor XI deficiency; enriched in Ashkenazi Jewish ancestry).',
    bleedingPattern: 'Post-surgical or trauma-provoked oozing, especially in high-fibrinolysis mucosal sites (oral, ENT, GU); rare spontaneous hemarthrosis.',
    treatment: 'Tranexamic acid (TXA) for mucosal/dental procedures; FFP (15–20 mL/kg) for major surgery if personal/family bleeding history.'
  },
  {
    id: 'f9',
    roman: 'IX',
    name: 'Christmas Factor',
    pathway: 'intrinsic',
    slotOrder: 3,
    slotHint: 'Intrinsic #3 (Tenase)',
    halfLifeHours: 21,
    halfLifeLabel: '18–24 h',
    synthesis: 'Hepatocyte (Vitamin K–dependent)',
    tags: ['aptt', 'vitk'],
    conceptTag: 'hemophilia-abc',
    mnemonic: 'Factor 9 = "Hemophilia B & part of 1972 (Vit K)" — X-linked recessive, clinically indistinguishable from Hemophilia A.',
    disorder: 'Hemophilia B (X-linked) or Vitamin K deficiency / warfarin effect.',
    bleedingPattern: 'Deep muscle hematomas (iliopsoas), spontaneous hemarthroses, intracranial/GI bleeding in severe (<1%) deficiency.',
    treatment: 'Recombinant Factor IX concentrate (NEVER DDAVP — endothelial cells do not store Factor IX!); 4F-PCC if warfarin bleed.'
  },
  {
    id: 'f8',
    roman: 'VIII',
    name: 'Antihemophilic Factor (+ vWF)',
    pathway: 'intrinsic',
    slotOrder: 4,
    slotHint: '+ Intrinsic Cofactor',
    halfLifeHours: 10,
    halfLifeLabel: '8–12 h (2h w/o vWF)',
    synthesis: 'Endothelial cells (hepatic sinusoidal & extrahepatic) — NOT hepatocytes!',
    tags: ['aptt', 'cryo', 'endothelial'],
    conceptTag: 'acquired-f8-inhibitor',
    mnemonic: 'Factor 8 = "Endothelial Mate of vWF" — spared/elevated in cirrhosis, consumed in DIC, targeted by acquired autoantibodies.',
    disorder: 'Hemophilia A (X-linked), von Willebrand Disease (carrier loss), or Acquired Hemophilia A (elderly, postpartum, malignancy, autoimmune).',
    bleedingPattern: 'Congenital: hemarthroses/deep muscle bleeds. Acquired inhibitor: massive subcutaneous ecchymoses, retroperitoneal & mucosal hemorrhage.',
    treatment: 'Mild Hemophilia A: DDAVP. Severe: Recombinant FVIII. Acquired inhibitor (>5 BU): rFVIIa or aPCC (FEIBA) + steroids/rituximab.'
  },
  {
    id: 'f7',
    roman: 'VII',
    name: 'Stable Factor (+ Tissue Factor)',
    pathway: 'extrinsic',
    slotOrder: 1,
    slotHint: 'TF + Extrinsic ?',
    halfLifeHours: 5,
    halfLifeLabel: '4–6 h (Shortest!)',
    synthesis: 'Hepatocyte (Vitamin K–dependent)',
    tags: ['pt', 'vitk'],
    conceptTag: 'half-lives-vitk',
    mnemonic: 'Factor 7 = "7-Eleven Express" — shortest half-life (4–6h), so PT/INR rises FIRST in warfarin initiation, Vit K depletion, or acute liver injury.',
    disorder: 'Early warfarin/Vit K deficiency, acute hepatic synthetic injury, or rare congenital Factor VII deficiency.',
    bleedingPattern: 'Isolated PT/INR elevation early on; severe congenital (<1%) causes ICH and mucosal/surgical bleeding.',
    treatment: 'Warfarin bleed: 4F-PCC + IV Vitamin K 10 mg (without Vit K, INR rebounds in 6–12h as FVII wears off!). Congenital: low-dose rFVIIa.'
  },
  {
    id: 'f10',
    roman: 'X',
    name: 'Stuart-Prower Factor',
    pathway: 'common',
    slotOrder: 1,
    slotHint: 'Common #1 ($10 Bill)',
    halfLifeHours: 36,
    halfLifeLabel: '30–40 h',
    synthesis: 'Hepatocyte (Vitamin K–dependent)',
    tags: ['pt', 'aptt', 'vitk'],
    conceptTag: 'amyloid-factor-x',
    mnemonic: 'Factor 10 = "X Marks the Junction ($10 Bill)" — Intrinsic + Extrinsic meet here; adsorbed onto fibrils in AL Amyloidosis!',
    disorder: 'Direct Xa inhibitors (apixaban/rivaroxaban), warfarin/Vit K deficiency, or Acquired Factor X deficiency in AL Amyloidosis.',
    bleedingPattern: 'Prolongs BOTH PT and aPTT; periorbital purpura ("raccoon eyes") + mucosal/GI bleeding in systemic AL amyloidosis.',
    treatment: 'Xa-inhibitor bleed: Andexanet alfa or 4F-PCC. Warfarin: 4F-PCC + IV Vit K. Amyloid FX: 4F-PCC or rFVIIa / plasma exchange.'
  },
  {
    id: 'f5',
    roman: 'V',
    name: 'Labile Factor (Proaccelerin)',
    pathway: 'common',
    slotOrder: 2,
    slotHint: '+ Common Cofactor ($5)',
    halfLifeHours: 24,
    halfLifeLabel: '12–36 h',
    synthesis: 'Hepatocyte + Megakaryocytes (stored in platelet α-granules; NOT Vit K–dependent)',
    tags: ['pt', 'aptt'],
    conceptTag: 'cirrhosis-vs-dic',
    mnemonic: 'Factor 5 = "$5 Cofactor in Liver & Platelets" — low in BOTH cirrhosis and DIC (pair with FVIII to separate them!). Absent from PCC & Cryo!',
    disorder: 'Decompensated liver failure, DIC, rare parahemophilia (congenital FV deficiency), or surgical bovine thrombin inhibitors.',
    bleedingPattern: 'Mucosal bruising, epistaxis, post-op hemorrhage with combined PT & aPTT prolongation. (Note: FV Leiden R506Q causes thrombosis, NOT bleeding!)',
    treatment: 'FFP (only plasma product with Factor V!) + Platelet transfusion in refractory bleeds (delivers platelet α-granule Factor V).'
  },
  {
    id: 'f2',
    roman: 'II',
    name: 'Prothrombin → Thrombin',
    pathway: 'common',
    slotOrder: 3,
    slotHint: 'Common #3 ($2 Bill)',
    halfLifeHours: 66,
    halfLifeLabel: '60–72 h (Longest Vit K)',
    synthesis: 'Hepatocyte (Vitamin K–dependent)',
    tags: ['pt', 'aptt', 'vitk'],
    conceptTag: 'half-lives-vitk',
    mnemonic: 'Factor 2 = "$2 Anchor (60–72h)" — longest Vitamin K half-life; warfarin is NOT therapeutic until Factor II clears (~5 days of bridging!).',
    disorder: 'Direct thrombin inhibitors (dabigatran, argatroban, bivalirudin), warfarin/Vit K deficiency, or lupus anticoagulant–hypoprothrombinemia syndrome.',
    bleedingPattern: 'Systemic mucosal, GI, or intracranial bleeding; markedly prolongs Thrombin Time (TT) when inhibited by dabigatran/DTIs.',
    treatment: 'Dabigatran bleed: Idarucizumab (Praxbind) 5 g IV (+ hemodialysis if needed). Warfarin bleed: 4F-PCC + IV Vitamin K.'
  },
  {
    id: 'f1',
    roman: 'I',
    name: 'Fibrinogen → Fibrin',
    pathway: 'common',
    slotOrder: 4,
    slotHint: 'Common #4 ($1 Clot)',
    halfLifeHours: 96,
    halfLifeLabel: '3–5 days (72–120 h)',
    synthesis: 'Hepatocyte (Acute-phase reactant!)',
    tags: ['pt', 'aptt', 'cryo'],
    conceptTag: 'pcc-vs-ffp-cryo',
    mnemonic: 'Factor 1 = "$1 Final Brick" — acute-phase reactant (so a "normal" 180 mg/dL in septic shock may already reflect brisk consumption in DIC!).',
    disorder: 'Acute DIC, primary hyperfibrinolysis, tPA/thrombolysis, L-asparaginase therapy, massive transfusion, or end-stage cirrhosis.',
    bleedingPattern: 'Diffuse microvascular oozing from catheter sites, surgical beds, and mucosa when <100 mg/dL (<200 mg/dL in postpartum hemorrhage).',
    treatment: 'Cryoprecipitate (10-unit pool raises fibrinogen ~50–70 mg/dL) or human fibrinogen concentrate (RiaSTAP).'
  },
  {
    id: 'f13',
    roman: 'XIII',
    name: 'Fibrin-Stabilizing Factor',
    pathway: 'crosslink',
    slotOrder: 1,
    slotHint: 'Cross-Linker (Stealth)',
    halfLifeHours: 240,
    halfLifeLabel: '9–12 days (Longest!)',
    synthesis: 'Bone marrow megakaryocytes/monocytes (A-subunit) + Hepatocytes (B-subunit)',
    tags: ['cryo', 'normallabs'],
    conceptTag: 'factor-xiii-stealth',
    mnemonic: 'Factor 13 = "Unlucky 13 Stealth Bleeder" — PT and aPTT stop timing as soon as loose fibrin forms, so ALL routine coags look 100% NORMAL!',
    disorder: 'Congenital or acquired Factor XIII deficiency (classic history: umbilical stump bleeding, poor wound healing, recurrent miscarriage, spontaneous ICH).',
    bleedingPattern: 'Signature DELAYED bleeding 12–36 hours after surgery/trauma: clot forms initially, then dissolves via fibrinolysis because fibrin isn’t cross-linked.',
    treatment: 'Quantitative FXIII activity assay (preferred over 5M urea clot solubility); treat acutely with FXIII concentrate or Cryoprecipitate.'
  }
];

export const AUXILIARY_FACTORS = [
  {
    id: 'vwf',
    name: 'von Willebrand Factor (vWF)',
    role: 'Platelet Adhesion Bridge (GPIb) + Plasma Carrier for Factor VIII',
    halfLifeLabel: '12–16 h',
    synthesis: 'Endothelial Weibel-Palade bodies + Megakaryocyte α-granules',
    conceptTag: 'vwd-ddavp',
    pearl: 'Severe vWD drops Factor VIII levels (<30%) because unshielded FVIII degrades in ~2 hours — causing BOTH mucocutaneous bleeding AND a prolonged aPTT!'
  },
  {
    id: 'protcs',
    name: 'Protein C & Protein S',
    role: 'Endogenous Vitamin K–Dependent Anticoagulants (inactivate Factors Va & VIIIa)',
    halfLifeLabel: 'Protein C: ~6–8 h | Protein S: ~30–42 h',
    synthesis: 'Hepatocyte (Vitamin K–dependent)',
    conceptTag: 'half-lives-vitk',
    pearl: 'Protein C crashes alongside Factor VII in the first 24–48h of unbridged warfarin while Factor II (60–72h) & X remain intact → transient hypercoagulable state & warfarin skin necrosis!'
  },
  {
    id: 'at3',
    name: 'Antithrombin III (AT-III)',
    role: 'Endogenous Serine Protease Inhibitor (inactivates IIa & Xa; potentiated 1,000x by Heparin)',
    halfLifeLabel: '48–72 h',
    synthesis: 'Hepatocyte',
    conceptTag: 'heparin-at3',
    pearl: 'Suspect AT-III deficiency when a patient exhibits "Heparin Resistance" (>35,000 U/day UFH without reaching therapeutic aPTT/anti-Xa) — seen in nephrotic syndrome (urinary loss), ECMO, L-asparaginase, or prolonged UFH.'
  }
];

export const MNEMONICS = [
  {
    title: 'The Wallet Trick ($10 · $5 · $2 · $1) — Common Pathway',
    tag: 'Common (PT & aPTT)',
    body: 'Think of US paper bills: $10, $5, $2, $1 → Factors X (+ Va) → II (Prothrombin) → I (Fibrinogen). Any defect here prolongs BOTH PT/INR and aPTT.'
  },
  {
    title: 'Count Down From 12 (Skip 10!) — Intrinsic Pathway',
    tag: 'Intrinsic (aPTT)',
    body: 'Count down 12 → 11 → (skip 10, it’s already the junction!) → 9 (+ 8). Factor XII is a lab-only artifact (never bleeds); XI, IX, and VIII are Hemophilias C, B, and A.'
  },
  {
    title: '7-Eleven Express (3 + 7 = 10) — Extrinsic Pathway',
    tag: 'Extrinsic (PT/INR)',
    body: 'Tissue Factor (III) + Factor VII = Factor X (3 + 7 = 10). Factor VII has the shortest half-life (4–6h), so isolated PT/INR elevation is the earliest sign of Vit K depletion or warfarin.'
  },
  {
    title: 'Year "1972" + C & S — Vitamin K & 4F-PCC Group',
    tag: 'Vitamin K',
    body: '1972 → Factors 10, 9, 7, 2 (plus anticoagulant Proteins C & S). Exactly what 4-Factor PCC (Kcentra) replaces in <15 minutes!'
  },
  {
    title: 'CRYO-5 — What Is Actually Inside Cryoprecipitate?',
    tag: 'Blood Products',
    body: 'Fibrinogen (I), Factor VIII, vWF, Factor XIII, and Fibronectin. Notice: ZERO Factor V and ZERO Factor IX (never give Cryo for Hemophilia B!).'
  },
  {
    title: 'Endothelial 8 vs. Hepatocyte 5 — Cirrhosis vs. DIC',
    tag: 'Inpatient Consult',
    body: 'Hepatocytes make Factor V; endothelial cells make Factor VIII. In cirrhosis, V is LOW and VIII is NORMAL/HIGH. In acute DIC, rampant thrombin/plasmin consumes BOTH (V low, VIII low).'
  }
];
