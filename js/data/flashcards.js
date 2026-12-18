export const FLASHCARDS = [
  // Cascade Architecture
  {
    id: 'fc-01',
    category: 'Cascade & Factors',
    conceptTag: 'cascade-architecture',
    q: 'Name the 4 clotting factors in the Common Pathway in order of activation (and the paper-bill mnemonic).',
    a: '<strong>Factor X (+ Cofactor Va) &rarr; Factor II (Prothrombin) &rarr; Factor I (Fibrinogen)</strong>.<br>Mnemonic: <strong>$10 &middot; $5 &middot; $2 &middot; $1 bills</strong>. Deficiencies or inhibitors here prolong <strong>BOTH PT/INR and aPTT</strong>.'
  },
  {
    id: 'fc-02',
    category: 'Cascade & Factors',
    conceptTag: 'cascade-architecture',
    q: 'Name the 4 clotting factors in the Intrinsic Pathway (measured exclusively by aPTT, not PT).',
    a: '<strong>Factor XII &rarr; Factor XI &rarr; Factor IX (+ Cofactor VIIIa)</strong>.<br>Mnemonic: Count down from 12 and <strong>skip 10</strong> (since X is the Common junction): <strong>12, 11, 9, 8</strong>.'
  },
  {
    id: 'fc-03',
    category: 'Cascade & Factors',
    conceptTag: 'cascade-architecture',
    q: 'Which clotting factor makes up the plasma component of the Extrinsic Pathway, and which lab assay isolates it?',
    a: '<strong>Factor VII</strong> (+ subendothelial Tissue Factor / Factor III).<br>Isolated defect causes an <strong>isolated prolonged PT/INR</strong> with a normal aPTT (3 + 7 = 10).'
  },
  {
    id: 'fc-04',
    category: 'Cascade & Factors',
    conceptTag: 'cascade-architecture',
    q: 'Which two coagulation cofactors act as non-enzymatic accelerators ("5 and 8"), and which endogenous anticoagulant inactivates BOTH?',
    a: '<strong>Factor Va</strong> (Common pathway) and <strong>Factor VIIIa</strong> (Intrinsic pathway).<br>Both are proteolytically inactivated by <strong>Activated Protein C (+ Protein S cofactor)</strong> — which is why Factor V Leiden (APC resistance) causes venous thrombosis!'
  },

  // Vitamin K & Half-Lives
  {
    id: 'fc-05',
    category: 'Kinetics & Vitamin K',
    conceptTag: 'half-lives-vitk',
    q: 'List ALL 6 Vitamin K–dependent coagulation proteins synthesized in the liver.',
    a: 'Procoagulants: <strong>Factors II, VII, IX, X</strong> ("1972" &rarr; 10, 9, 7, 2).<br>Endogenous anticoagulants: <strong>Protein C and Protein S</strong> (plus Protein Z).'
  },
  {
    id: 'fc-06',
    category: 'Kinetics & Vitamin K',
    conceptTag: 'half-lives-vitk',
    q: 'Which clotting factor has the SHORTEST half-life (~4–6 hours), and what are two major bedside consequences?',
    a: '<strong>Factor VII (t&frac12; 4–6 hours)</strong>.<br>1. PT/INR rises first in early warfarin, mild Vitamin K deficiency, or acute liver injury.<br>2. If you reverse warfarin with 4F-PCC <em>without</em> IV Vitamin K, INR rebounds in 6–12h as infused Factor VII clears!'
  },
  {
    id: 'fc-07',
    category: 'Kinetics & Vitamin K',
    conceptTag: 'half-lives-vitk',
    q: 'Which Vitamin K–dependent factor has the LONGEST half-life (~60–72 hours), and why does that matter when bridging warfarin?',
    a: '<strong>Factor II / Prothrombin (t&frac12; 60–72 hours)</strong>.<br>Even if INR hits 2.3 on day 2 (from Factor VII drop), prothrombotic Factor II takes ~5 days to fall &lt;30%, while short-lived Protein C (6–8h) is already depleted!'
  },
  {
    id: 'fc-08',
    category: 'Kinetics & Vitamin K',
    conceptTag: 'half-lives-vitk',
    q: 'Which clotting factor has the LONGEST half-life of ALL coagulation factors (~9–12 days)?',
    a: '<strong>Factor XIII (Fibrin-Stabilizing Factor, t&frac12; 9–12 days)</strong> — followed by Fibrinogen (Factor I, 3–5 days) and Prothrombin (Factor II, ~3 days).'
  },
  {
    id: 'fc-09',
    category: 'Kinetics & Vitamin K',
    conceptTag: 'half-lives-vitk',
    q: 'Unexplained INR >9 + prolonged aPTT that corrects on mixing, normal Factor V, responds overnight to IV Vit K1, then rebounds to INR >8 two days later. Diagnosis & treatment?',
    a: '<strong>Long-acting "superwarfarin" toxicity (brodifacoum)</strong> (rat poison / tainted synthetic cannabinoids).<br>Treat acute major bleed with <strong>4F-PCC</strong> + <strong>prolonged high-dose oral Vitamin K1 (50–100+ mg/day) for weeks to months</strong>.'
  },

  // Factor XII & XIII Extremes
  {
    id: 'fc-10',
    category: 'Lab Traps',
    conceptTag: 'factor-xii-nonbleeder',
    q: 'Which 3 Intrinsic contact-pathway deficiencies cause extreme aPTT prolongation (>80–100s) that corrects on 1:1 mixing, yet cause ZERO clinical bleeding?',
    a: '<strong>Factor XII (Hageman factor)</strong>, <strong>Prekallikrein (Fletcher factor)</strong>, and <strong>High-Molecular-Weight Kininogen (HMWK)</strong>.<br>Never delay urgent surgery or transfuse FFP!'
  },
  {
    id: 'fc-11',
    category: 'Lab Traps',
    conceptTag: 'factor-xiii-stealth',
    q: 'A patient has delayed surgical or intracranial bleeding 24h after hemostasis, history of umbilical stump bleeding, and 100% NORMAL PT, aPTT, fibrinogen, and platelets. Diagnosis, test, and treatment?',
    a: '<strong>Factor XIII deficiency</strong>.<br>&bull; <strong>Test:</strong> Quantitative Factor XIII functional activity assay (more sensitive than 5M urea clot solubility).<br>&bull; <strong>Tx:</strong> Factor XIII concentrate (Corifact/Tretten) or <strong>Cryoprecipitate</strong> in an acute emergency.'
  },
  {
    id: 'fc-12',
    category: 'Lab Traps',
    conceptTag: 'factor-xiii-stealth',
    q: 'List the 4 major causes of active pathological bleeding despite BOTH a normal PT/INR and a normal aPTT (and normal platelet count).',
    a: '1. <strong>von Willebrand Disease</strong> (mild/moderate where FVIII stays &gt;30–40%)<br>2. <strong>Qualitative Platelet Dysfunction</strong> (uremia, aspirin/P2Y12, bypass)<br>3. <strong>Factor XIII Deficiency</strong><br>4. <strong>Hyperfibrinolysis / Vascular-collagen disorders</strong> (α2-antiplasmin deficiency, Ehlers-Danlos, scurvy)'
  },

  // Mixing Studies, Acquired FVIII & Lupus Anticoagulant
  {
    id: 'fc-13',
    category: 'Mixing Studies & Inhibitors',
    conceptTag: 'mixing-study-2hr',
    q: 'Why MUST every 1:1 aPTT mixing study include a 2-hour incubation at 37°C even if the immediate (0-hour) mix corrects?',
    a: 'Because <strong>Acquired Factor VIII autoantibodies (Acquired Hemophilia A)</strong> are <strong>time- and temperature-dependent</strong>! The 0h mix often normalizes, then re-prolongs after 1–2h at 37°C.'
  },
  {
    id: 'fc-14',
    category: 'Mixing Studies & Inhibitors',
    conceptTag: 'mixing-study-2hr',
    q: 'Why does severe polycythemia (Hematocrit >55%) cause spurious PT and aPTT prolongation in the lab?',
    a: 'Blue-top tubes contain a fixed volume of liquid citrate anticoagulant. High RBC mass leaves <strong>less plasma volume</strong> &rarr; <strong>excess citrate-to-plasma ratio</strong> chelates too much assay calcium &rarr; falsely prolonged PT/aPTT!'
  },
  {
    id: 'fc-15',
    category: 'Mixing Studies & Inhibitors',
    conceptTag: 'acquired-f8-inhibitor',
    q: 'What are the classic patient populations and bleeding pattern of Acquired Hemophilia A (Factor VIII autoantibody)?',
    a: '<strong>Populations:</strong> Older adults (&gt;65y), postpartum women, autoimmune disease (RA, SLE), solid/lymphoid malignancies.<br><strong>Pattern:</strong> Massive spontaneous <strong>subcutaneous ecchymoses, retroperitoneal/iliopsoas hematomas, GI/mucosal bleeds</strong> (unlike congenital hemophilia, hemarthroses are uncommon!).'
  },
  {
    id: 'fc-16',
    category: 'Mixing Studies & Inhibitors',
    conceptTag: 'acquired-f8-inhibitor',
    q: 'What are the TWO mandatory treatment pillars for an actively bleeding patient with Acquired Hemophilia A and inhibitor titer >5 Bethesda Units (BU)?',
    a: '1. <strong>Stop acute bleeding (Bypass FVIII):</strong> <strong>rFVIIa (NovoSeven)</strong>, <strong>aPCC (FEIBA)</strong>, or recombinant porcine FVIII (standard human FVIII fails!).<br>2. <strong>Eradicate the inhibitor:</strong> Prednisone (1 mg/kg/d) &plusmn; <strong>rituximab or cyclophosphamide</strong>.'
  },
  {
    id: 'fc-17',
    category: 'Mixing Studies & Inhibitors',
    conceptTag: 'lupus-anticoagulant',
    q: 'How do you distinguish a Lupus Anticoagulant from an Acquired Factor VIII Inhibitor when an isolated prolonged aPTT fails to correct on mixing?',
    a: '&bull; <strong>Lupus Anticoagulant:</strong> Asymptomatic or <strong>THROMBOSIS / pregnancy loss</strong>; fails at 0h &amp; 2h; confirmed by <strong>DRVVT + phospholipid neutralization</strong>.<br>&bull; <strong>FVIII Inhibitor:</strong> Severe new <strong>BLEEDING</strong>; 0h mix may partially correct then prolongs at 2h (37&deg;C); confirmed by low FVIII + <strong>Bethesda titer</strong>.'
  },
  {
    id: 'fc-18',
    category: 'Mixing Studies & Inhibitors',
    conceptTag: 'lupus-anticoagulant',
    q: 'How should you monitor unfractionated heparin (UFH) in a patient with a baseline prolonged aPTT from a Lupus Anticoagulant?',
    a: 'Use a <strong>chromogenic anti-Factor Xa assay</strong> (therapeutic range 0.3–0.7 IU/mL) rather than the institutional aPTT nomogram.'
  },

  // Congenital Hemophilias
  {
    id: 'fc-19',
    category: 'Bleeding Disorders',
    conceptTag: 'hemophilia-abc',
    q: 'Match Hemophilia A, B, and C to their deficient clotting factor and inheritance pattern.',
    a: '&bull; <strong>Hemophilia A:</strong> Factor <strong>VIII</strong> — X-linked recessive<br>&bull; <strong>Hemophilia B (Christmas):</strong> Factor <strong>IX</strong> — X-linked recessive<br>&bull; <strong>Hemophilia C:</strong> Factor <strong>XI</strong> — Autosomal (high prevalence in Ashkenazi Jewish ancestry)'
  },
  {
    id: 'fc-20',
    category: 'Bleeding Disorders',
    conceptTag: 'hemophilia-abc',
    q: 'Why does DDAVP work in mild Hemophilia A (Factor VIII) yet completely FAIL in mild Hemophilia B (Factor IX)?',
    a: 'DDAVP stimulates V2 receptors on endothelial cells to exocytose stored <strong>vWF + Factor VIII</strong> from Weibel-Palade bodies. <strong>Factor IX is synthesized in hepatocytes</strong> and has no endothelial storage pool!'
  },
  {
    id: 'fc-21',
    category: 'Bleeding Disorders',
    conceptTag: 'hemophilia-abc',
    q: 'What factor activity cutoffs define Mild, Moderate, and Severe congenital Hemophilia A or B — and what target level is required for major surgery or ICH?',
    a: '&bull; <strong>Severe:</strong> &lt;1% (spontaneous joint/ICH bleeds)<br>&bull; <strong>Moderate:</strong> 1–5%<br>&bull; <strong>Mild:</strong> 5–40%<br>&bull; <strong>Major surgery / ICH target:</strong> Raise factor activity to <strong>80–100%</strong>!'
  },

  // von Willebrand Disease & DDAVP
  {
    id: 'fc-22',
    category: 'Bleeding Disorders',
    conceptTag: 'vwd-ddavp',
    q: 'Why can von Willebrand Disease — primarily a platelet adhesion disorder — ALSO prolong the aPTT?',
    a: 'Because circulating <strong>vWF serves as the protective carrier protein for Factor VIII</strong>. Without vWF, Factor VIII half-life drops from ~12h to ~2h; once FVIII falls below ~30–40%, the aPTT prolongs!'
  },
  {
    id: 'fc-23',
    category: 'Bleeding Disorders',
    conceptTag: 'vwd-ddavp',
    q: 'What is the initial 3-test screening triad to diagnose von Willebrand Disease?',
    a: '1. <strong>vWF Antigen (vWF:Ag)</strong> — measures vWF quantity<br>2. <strong>vWF Functional Activity</strong> (Ristocetin Cofactor [vWF:RCo] or vWF:GPIbM) — measures platelet binding<br>3. <strong>Factor VIII coagulant activity</strong>'
  },
  {
    id: 'fc-24',
    category: 'Bleeding Disorders',
    conceptTag: 'vwd-ddavp',
    q: 'Distinguish Type 1, Type 2A, Type 2B, Type 2N, and Type 3 von Willebrand Disease in one line each.',
    a: '&bull; <strong>Type 1 (75%):</strong> Partial quantitative deficiency (vWF:RCo/Ag ratio &gt;0.7)<br>&bull; <strong>Type 2A:</strong> Loss of high-MW multimers (ratio &lt;0.7)<br>&bull; <strong>Type 2B:</strong> Gain-of-function GPIb binding &rarr; clears platelets + multimers (<strong>avoid DDAVP!</strong>)<br>&bull; <strong>Type 2N:</strong> Defective FVIII binding &rarr; mimics autosomal Hemophilia A<br>&bull; <strong>Type 3:</strong> Near-complete absence of vWF + very low FVIII (severe bleeds)'
  },
  {
    id: 'fc-25',
    category: 'Bleeding Disorders',
    conceptTag: 'vwd-ddavp',
    q: 'Name the 3 major inpatient pitfalls of repeated DDAVP (desmopressin) administration.',
    a: '1. <strong>Free-water retention &rarr; severe hyponatremia &amp; seizures</strong> (must restrict free water &amp; check Na!)<br>2. <strong>Tachyphylaxis after 2–3 doses</strong> (Weibel-Palade stores depleted)<br>3. <strong>Worsens thrombocytopenia in Type 2B vWD</strong> (and ineffective in Type 3 vWD)'
  },

  // Cirrhosis vs DIC
  {
    id: 'fc-26',
    category: 'Cirrhosis & DIC',
    conceptTag: 'cirrhosis-vs-dic',
    q: 'How do Factor V and Factor VIII levels distinguish Decompensated Cirrhosis from Acute DIC?',
    a: '&bull; <strong>Cirrhosis:</strong> Factor V is <strong>LOW</strong> (hepatocyte failure), Factor VIII is <strong>NORMAL or HIGH</strong> (endothelial synthesis + elevated vWF).<br>&bull; <strong>Acute DIC:</strong> <strong>BOTH Factor V and Factor VIII are LOW</strong> (consumed by thrombin/plasmin).'
  },
  {
    id: 'fc-27',
    category: 'Cirrhosis & DIC',
    conceptTag: 'cirrhosis-vs-dic',
    q: 'Why is prophylactic FFP transfusion CONTRAINDICATED for an INR of 2.2 prior to paracentesis or variceal EGD in cirrhosis?',
    a: '1. Cirrhosis has <strong>rebalanced hemostasis</strong> (low Protein C/S + high vWF/FVIII offset low procoagulants).<br>2. FFP rarely reduces INR below ~1.7.<br>3. <strong>1–1.5 L of FFP expands portal pressure</strong>, increasing variceal rebleeding and TACO!'
  },
  {
    id: 'fc-28',
    category: 'Cirrhosis & DIC',
    conceptTag: 'cirrhosis-vs-dic',
    q: 'Why can a Fibrinogen of 190 mg/dL ("within normal 200–400 range") still represent dangerous early consumption in septic DIC?',
    a: 'Because <strong>Fibrinogen is an acute-phase reactant</strong> that normally rises to 450–700 mg/dL in severe sepsis! A falling trend (e.g., 520 &rarr; 190 mg/dL) signals brisk DIC consumption even before crossing &lt;100 mg/dL.'
  },
  {
    id: 'fc-29',
    category: 'Cirrhosis & DIC',
    conceptTag: 'cirrhosis-vs-dic',
    q: 'What are the key transfusion thresholds in an ACTIVELY BLEEDING patient with acute overt DIC?',
    a: '&bull; <strong>Platelets:</strong> Transfuse to keep <strong>&gt;50 &times;10&sup3;/&micro;L</strong> (&gt;10–20k if NOT bleeding)<br>&bull; <strong>Cryoprecipitate:</strong> Keep Fibrinogen <strong>&gt;100–150 mg/dL</strong> (&gt;200 in OB hemorrhage)<br>&bull; <strong>FFP (15 mL/kg):</strong> For significant PT/aPTT prolongation with active bleed<br>&bull; Plus aggressive <strong>source control</strong> of sepsis/trauma/OB trigger!'
  },

  // Blood Products & Reversal (PCC / FFP / Cryo)
  {
    id: 'fc-30',
    category: 'Reversal & Products',
    conceptTag: 'pcc-vs-ffp-cryo',
    q: 'Name all 5 components enriched inside Cryoprecipitate ("CRYO-5").',
    a: '1. <strong>Fibrinogen (Factor I)</strong><br>2. <strong>Factor VIII</strong><br>3. <strong>von Willebrand Factor (vWF)</strong><br>4. <strong>Factor XIII</strong><br>5. <strong>Fibronectin</strong><br><em>(Contains virtually NO Factor V and NO Factor IX!)</em>'
  },
  {
    id: 'fc-31',
    category: 'Reversal & Products',
    conceptTag: 'pcc-vs-ffp-cryo',
    q: 'For which isolated factor deficiencies is Fresh Frozen Plasma (FFP) STILL required in the US because neither Cryoprecipitate nor 4F-PCC contains them?',
    a: '<strong>Factor V deficiency</strong> (plus platelet transfusion for platelet α-granule FV) and <strong>Factor XI deficiency</strong> (Hemophilia C, alongside TXA).'
  },
  {
    id: 'fc-32',
    category: 'Reversal & Products',
    conceptTag: 'pcc-vs-ffp-cryo',
    q: 'What is the exact emergency reversal regimen for life-threatening warfarin bleeding (e.g., ICH), and what is its one strict hematologic contraindication?',
    a: '&bull; <strong>Regimen:</strong> <strong>4-Factor PCC (25–50 U/kg IV based on INR)</strong> + <strong>Vitamin K1 10 mg slow IV</strong>.<br>&bull; <strong>Contraindication:</strong> Recent <strong>Heparin-Induced Thrombocytopenia (HIT)</strong> — Kcentra contains heparin!'
  },
  {
    id: 'fc-33',
    category: 'Reversal & Products',
    conceptTag: 'pcc-vs-ffp-cryo',
    q: 'By roughly how much does one 10-unit pool of Cryoprecipitate raise plasma Fibrinogen in a 70 kg adult?',
    a: 'Approximately <strong>50 to 70 mg/dL</strong> per 10-unit pool (in only ~100–150 mL total fluid volume).'
  },

  // DOACs & Heparin / Uremia / Amyloid
  {
    id: 'fc-34',
    category: 'Anticoagulant Reversal',
    conceptTag: 'doac-reversal',
    q: 'Match Dabigatran vs. Apixaban/Rivaroxaban to: (1) Specific reversal agent, and (2) Dialyzability in renal failure.',
    a: '&bull; <strong>Dabigatran (IIa):</strong> <strong>Idarucizumab (Praxbind) 5 g IV</strong>; <strong>YES, ~60% dialyzable</strong> (low protein binding).<br>&bull; <strong>Apixaban / Rivaroxaban (Xa):</strong> <strong>Andexanet alfa</strong> (or <strong>4F-PCC 50 U/kg</strong>); <strong>NOT dialyzable</strong> (&gt;85–95% protein-bound).'
  },
  {
    id: 'fc-35',
    category: 'Anticoagulant Reversal',
    conceptTag: 'doac-reversal',
    q: 'Which common coagulation test is exquisitely sensitive to Dabigatran (such that a normal result essentially rules out clinically relevant drug levels)?',
    a: '<strong>Thrombin Time (TT)</strong>! Even tiny concentrations of dabigatran prolong TT; a normal TT rules out significant dabigatran activity. (For apixaban/rivaroxaban, you need a <strong>calibrated anti-Xa level</strong>, NOT normal PT/aPTT!)'
  },
  {
    id: 'fc-36',
    category: 'Anticoagulant Reversal',
    conceptTag: 'heparin-at3',
    q: 'How is Unfractionated Heparin (UFH) vs. Low-Molecular-Weight Heparin (Enoxaparin) reversed with Protamine, and what is the max single dose?',
    a: '&bull; <strong>UFH:</strong> <strong>1 mg Protamine per 100 units UFH</strong> given in the past 2–3h (100% reversal; max single dose <strong>50 mg</strong> slow IV to avoid hypotension/anaphylaxis).<br>&bull; <strong>Enoxaparin:</strong> 1 mg Protamine per 1 mg enoxaparin (&lt;8h), achieving only <strong>~60% partial anti-Xa reversal</strong>.'
  },
  {
    id: 'fc-37',
    category: 'Anticoagulant Reversal',
    conceptTag: 'heparin-at3',
    q: 'A patient on UFH infusion requires >38,000 units/day without reaching a therapeutic anti-Xa level. What is the mechanism and name 3 inpatient causes?',
    a: '<strong>Antithrombin III (AT-III) deficiency ("Heparin Resistance")</strong>.<br><strong>Causes:</strong> (1) <strong>Nephrotic syndrome</strong> (urinary AT-III loss), (2) Prolonged high-dose heparin / <strong>ECMO / cardiopulmonary bypass</strong>, (3) <strong>L-asparaginase</strong> therapy or acute thrombosis/DIC.'
  },
  {
    id: 'fc-38',
    category: 'Systemic & Renal Bleeds',
    conceptTag: 'uremic-platelets',
    q: 'List the 4 evidence-based interventions for acute bleeding from Uremic Qualitative Platelet Dysfunction (normal PT, aPTT, and platelet count).',
    a: '1. <strong>DDAVP 0.3 mcg/kg IV</strong> (fastest — works in 30–60 min)<br>2. <strong>Urgent heparin-free hemodialysis</strong> (clears guanidinosuccinic/phenolic toxins)<br>3. <strong>Optimize Hematocrit to ~26–30%</strong> (RBC axial flow pushes platelets to vessel wall)<br>4. <strong>Conjugated estrogens</strong> (onset 24h, lasts 10–14d) or Cryoprecipitate rescue'
  },
  {
    id: 'fc-39',
    category: 'Systemic & Renal Bleeds',
    conceptTag: 'amyloid-factor-x',
    q: 'Periorbital purpura ("raccoon eyes") + nephrotic proteinuria + restrictive cardiomyopathy + prolonged PT and aPTT unresponsive to Vitamin K. Which specific factor is deficient and why?',
    a: '<strong>Acquired Factor X deficiency in AL Amyloidosis</strong>.<br>Circulating Factor X adsorbs directly onto amyloid fibrils in the spleen and liver.'
  },
  {
    id: 'fc-40',
    category: 'Anticoagulant Reversal',
    conceptTag: 'half-lives-vitk',
    q: 'In non-bleeding hospitalized patients on warfarin with asymptomatic INR 5.0–9.0, what do guidelines recommend instead of IV Vitamin K or PCC?',
    a: '<strong>Hold 1–2 doses of warfarin</strong> and optionally give low-dose <strong>oral Vitamin K1 (1–2.5 mg PO)</strong> only if high bleeding risk — aggressive 10 mg IV Vitamin K causes days of warfarin resistance!'
  },
  {
    id: 'fc-41',
    category: 'Cascade & Factors',
    conceptTag: 'thrombin-burst',
    q: 'What are the 4 positive-feedback targets of Thrombin (IIa) in the "Thrombin Burst", and why does this explain severe bleeding in Hemophilia A & B?',
    a: 'Thrombin (IIa) feeds back to activate <strong>Factor XI, Factor VIII, Factor V, and Platelets</strong> (plus FXIII).<br>Because TFPI rapidly shuts down the initial <code>TF–VIIa</code> spark, sustained fibrin formation requires the <strong>Thrombin Burst</strong> through Intrinsic Tenase (<code>IXa + VIIIa</code>)!'
  },
  {
    id: 'fc-42',
    category: 'Kinetics & Vitamin K',
    conceptTag: 'half-lives-vitk',
    q: 'Use the addition mnemonic from your Backbone Sheet to name all Vitamin K–dependent factors inhibited by Warfarin.',
    a: '<strong><code>2 + 7 = 9, 10 ; + Protein C &amp; S</code></strong>.<br>Warfarin blocks VKORC1, preventing <strong>&gamma;-carboxylation</strong> so these proteins cannot bind Ca&sup2;&plus; on platelet membranes.'
  },
  {
    id: 'fc-43',
    category: 'Reversal & Products',
    conceptTag: 'transfusion-thresholds',
    q: 'Prophylactic platelet transfusion is indicated at <10 ×10³/µL — UNLESS the patient has one of which 4 conditions?',
    a: '<strong>TTP, aHUS, ITP, or HIT!</strong><br>In <strong>TTP &amp; HIT</strong>, platelet transfusions precipitate arterial/microvascular thrombosis; in <strong>ITP</strong>, transfused platelets are rapidly destroyed (reserve ONLY for life-threatening CNS/GI hemorrhage).'
  },
  {
    id: 'fc-44',
    category: 'Reversal & Products',
    conceptTag: 'transfusion-thresholds',
    q: 'State the inpatient platelet transfusion thresholds for: (1) Central Line, (2) Lumbar Puncture (LP), (3) Major Surgery/Active Bleed, (4) Epidural, and (5) Neurosurgery.',
    a: '&bull; <strong>Central venous line:</strong> &lt; 20k<br>&bull; <strong>Lumbar puncture (LP):</strong> &lt; 50k<br>&bull; <strong>Major non-neuraxial OR / GI bleed:</strong> &lt; 50k<br>&bull; <strong>Epidural catheter:</strong> &lt; 70–80k<br>&bull; <strong>Neurosurgery / Ocular:</strong> &lt; 100k'
  },
  {
    id: 'fc-45',
    category: 'Reversal & Products',
    conceptTag: 'transfusion-thresholds',
    q: 'State the hospitalist PRBC transfusion thresholds for stable inpatients, active myocardial ischemia (ACS), and acute life-threatening hemorrhage.',
    a: '&bull; <strong>Hb &lt; 7 g/dL:</strong> Default restrictive threshold (including upper GI / variceal bleed)<br>&bull; <strong>Hb &lt; 8 g/dL:</strong> Active cardiac ischemia / ACS, cardiac or orthopedic surgery<br>&bull; <strong>Life-threatening bleed:</strong> Transfuse empirically (1:1:1 MTP or <strong>Low-Titer Group O Whole Blood</strong>) — never wait for Hb to equilibrate!'
  },
  {
    id: 'fc-46',
    category: 'Heparin Drips',
    conceptTag: 'heparin-dosing',
    q: 'What is the standard weight-based IV UFH VTE initiation regimen (bolus + infusion), and name 3 clinical situations where you consider OMITTING the initial bolus?',
    a: '&bull; <strong>Standard VTE order set:</strong> <strong>80 units/kg bolus</strong> (typical cap 10,000 U) then <strong>18 units/kg/hr</strong> infusion (check anti-Xa/aPTT at ~6h).<br>&bull; <strong>Consider omitting bolus:</strong> (1) Recent therapeutic DOAC or LMWH exposure, (2) Recent controlled major bleeding / high bleed-risk post-op, (3) Specific stroke / neuro protocols.'
  },
  {
    id: 'fc-47',
    category: 'Heparin Drips',
    conceptTag: 'heparin-monitoring',
    q: 'Distinguish UFH "Pseudo-Resistance" from "True Heparin Resistance" when comparing aPTT and heparin-calibrated anti-Xa.',
    a: '&bull; <strong>Pseudo-resistance:</strong> <strong>Low aPTT + Therapeutic anti-Xa (0.3–0.7 IU/mL)</strong> — caused by acute-phase high <strong>Factor VIII or Fibrinogen</strong> shortening the aPTT; <em>maintain dose via anti-Xa (do NOT escalate!)</em>.<br>&bull; <strong>True resistance:</strong> <strong>Both aPTT and anti-Xa LOW</strong> despite high doses — check pump/delivery, binding proteins, or <strong>Antithrombin deficiency</strong>.'
  },
  {
    id: 'fc-48',
    category: 'Heparin Drips',
    conceptTag: 'doac-reversal',
    q: 'Why can a patient transitioning from Apixaban or Rivaroxaban to IV UFH have an anti-Xa of 1.15 IU/mL BEFORE or shortly after starting heparin (especially in AKI)?',
    a: 'Residual oral Factor Xa inhibitors directly inhibit Xa in the lab reagent, <strong>artificially elevating the heparin-calibrated anti-Xa assay</strong>! Follow your DOAC-to-UFH transition protocol (often omit bolus, verify last DOAC dose/CrCl, and use aPTT initially).'
  },
  {
    id: 'fc-49',
    category: 'Heparin Drips',
    conceptTag: 'heparin-dosing',
    q: 'How many hours prior to an elective invasive procedure (e.g., therapeutic EGD) is IV unfractionated heparin typically held — and is routine protamine used?',
    a: 'Hold IV UFH <strong>4–6 hours before the procedure</strong> (never use routine protamine as a scheduling shortcut!). Resume only after confirming hemostasis and agreeing on bolus/rate with the proceduralist.'
  },
  {
    id: 'fc-50',
    category: 'Heparin Drips',
    conceptTag: 'hit-management',
    q: 'Day 7 of UFH: platelets fall >50% from peak (e.g., 260k → 85k) with a new DVT/PE. What score stratifies risk, and what are your immediate steps if 4Ts ≥ 4?',
    a: 'Calculate the <strong>4Ts Score</strong> (Low 0–3, Intermediate 4–5, High 6–8).<br>If <strong>Intermediate/High (&ge;4)</strong>: (1) <strong>Stop ALL heparin immediately (including line flushes &amp; never substitute LMWH!)</strong>, (2) Start non-heparin anticoagulation (<strong>argatroban</strong> [hepatic] or <strong>bivalirudin</strong>), (3) Send PF4–heparin ELISA (&plusmn; SRA confirmation).'
  }
];
