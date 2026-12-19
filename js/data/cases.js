export const CLINICAL_CASES = [
  {
    id: 'case-1',
    title: 'Long aPTT before surgery',
    summary: 'Isolated aPTT of 92 s, no bleeding history',
    physiologyStep: 6,
    setting: 'Surgical Consult · Urgent Laparoscopic Cholecystectomy',
    difficulty: 'Core',
    conceptTags: ['factor-xii-nonbleeder', 'mixing-study-2hr'],
    vignette: 'A 56-year-old man with acute calculous cholecystitis is booked for morning laparoscopic cholecystectomy. He takes no medications and previously underwent open inguinal hernia repair and wisdom-tooth extractions without abnormal bleeding. Labs drawn via fresh peripheral venipuncture return at 01:30:',
    labs: [
      { test: 'PT / INR', value: '11.6 s / 1.0', ref: '11–13.5 s', flag: 'normal' },
      { test: 'aPTT', value: '92.4 s', ref: '25–35 s', flag: 'high' },
      { test: 'Platelets', value: '265 ×10³/µL', ref: '150–400', flag: 'normal' },
      { test: 'Hemoglobin', value: '14.6 g/dL', ref: '13.5–17.5', flag: 'normal' }
    ],
    stages: [
      {
        prompt: 'Stage 1/3 — The surgical resident wants to order 4 units of FFP before wheeling to the OR. What is your immediate diagnostic step?',
        options: [
          'Approve 4 units FFP now so the morning OR slot is not delayed',
          'Order a 1:1 mixing study (immediate & 2-hour 37°C incubated) and verify Thrombin Time to exclude occult heparin',
          'Administer IV Vitamin K 10 mg stat',
          'Order a platelet function analyzer (PFA-100)'
        ],
        correct: 1,
        conceptTag: 'mixing-study-2hr',
        feedback: 'Correct. Never transfuse FFP blindly into an unexplained isolated aPTT elevation. Once peripheral draw/heparin contamination is ruled out, a 1:1 mixing study differentiates factor deficiency from an inhibitor.'
      },
      {
        prompt: 'Stage 2/3 — Thrombin time is normal (no heparin). The 1:1 mixing study corrects the aPTT to 30.2s immediately and remains 31.0s after 2 hours at 37°C. Given his negative surgical bleeding history, which factor is almost certainly deficient?',
        options: [
          'Factor VIII (<1% activity)',
          'Factor IX (<1% activity)',
          'Factor XII (or contact factor Prekallikrein / HMWK)',
          'Factor VII'
        ],
        correct: 2,
        conceptTag: 'factor-xii-nonbleeder',
        feedback: 'Spot on. Correction at both 0h and 2h proves a factor deficiency in the Intrinsic pathway (XII, XI, IX, VIII). Marked aPTT prolongation (>80–90s) in an adult who tolerated prior surgeries/extractions without bleeding is classic for Factor XII deficiency.'
      },
      {
        prompt: 'Stage 3/3 — Factor XII activity returns at <2%. What is your final perioperative recommendation to Surgery and Anesthesiology?',
        options: [
          'Proceed to surgery without FFP, Cryoprecipitate, or DDAVP; document benign contact-factor deficiency',
          'Give FFP 15 mL/kg to target aPTT <45s during pneumoperitoneum',
          'Give recombinant Factor VIIa prophylactically at induction',
          'Cancel cholecystectomy and manage non-operatively for life'
        ],
        correct: 0,
        conceptTag: 'factor-xii-nonbleeder',
        feedback: 'Exactly right. Factor XII is required only for glass/silica contact activation inside the analyzer tube; in vivo hemostasis is initiated by Tissue Factor–VIIa and thrombin activation of Factor XI. Transfusing FFP only exposes the patient to TACO/TRALI risk.'
      }
    ]
  },
  {
    id: 'case-2',
    title: 'Sudden flank hematoma',
    summary: 'Older adult, long aPTT that fails to correct at 2 h',
    physiologyStep: 7,
    setting: 'Medicine Ward · 78-Year-Old Rapid Response',
    difficulty: 'High-Yield Trap',
    conceptTags: ['acquired-f8-inhibitor', 'mixing-study-2hr'],
    vignette: 'A 78-year-old woman with rheumatoid arthritis (no anticoagulants, no personal/family bleeding history) is admitted for massive spontaneous ecchymoses across her left flank and thigh with new left femoral nerve paresthesias. CT abdomen/pelvis shows a large iliopsoas/retroperitoneal hematoma.',
    labs: [
      { test: 'Hemoglobin', value: '6.8 g/dL (was 11.9)', ref: '12.0–15.5', flag: 'low' },
      { test: 'Platelets', value: '310 ×10³/µL', ref: '150–400', flag: 'normal' },
      { test: 'PT / INR', value: '12.0 s / 1.0', ref: '11–13.5 s', flag: 'normal' },
      { test: 'aPTT', value: '74.8 s', ref: '25–35 s', flag: 'high' },
      { test: '1:1 Mix (0h Immediate)', value: '36.2 s', ref: '25–35 s', flag: 'high' },
      { test: '1:1 Mix (2h @ 37°C)', value: '68.5 s', ref: '25–35 s', flag: 'high' }
    ],
    stages: [
      {
        prompt: 'Stage 1/3 — Look closely at the 0-hour vs. 2-hour incubated 1:1 mixing study. Why did the aPTT nearly normalize at 0 hours (36.2s) and re-prolong to 68.5s at 2 hours?',
        options: [
          'Normal pooled plasma degraded on the bench',
          'Autoantibodies against Factor VIII are time- and temperature-dependent inhibitors',
          'Lupus anticoagulants only bind phospholipid after 2 hours of warming',
          'Congenital Hemophilia C (Factor XI deficiency)'
        ],
        correct: 1,
        conceptTag: 'mixing-study-2hr',
        feedback: 'Crucial catch. Acquired Factor VIII autoantibodies exhibit slow, time- and temperature-dependent kinetics. Reading only the immediate 0-hour mix misleads clinicians into diagnosing a simple factor deficiency.'
      },
      {
        prompt: 'Stage 2/3 — Factor VIII activity returns <1% and Bethesda assay confirms a Factor VIII inhibitor at 34 Bethesda Units (BU). Her hematoma is expanding. What do you order first to stop the bleeding?',
        options: [
          'Standard human recombinant Factor VIII (40 IU/kg IV)',
          'Bypassing agent: rFVIIa (NovoSeven 90 mcg/kg) or aPCC (FEIBA 50–100 U/kg) — or recombinant porcine FVIII',
          'DDAVP 0.3 mcg/kg IV',
          'Fresh Frozen Plasma 6 units'
        ],
        correct: 1,
        conceptTag: 'acquired-f8-inhibitor',
        feedback: 'Lifesaving choice. At >5 BU (here 34 BU), standard human FVIII, DDAVP, Cryo, and FFP are neutralized almost immediately by the autoantibody. Bypassing agents (rFVIIa or FEIBA) generate thrombin downstream of Factor VIII.'
      },
      {
        prompt: 'Stage 3/3 — Hemostasis stabilizes on rFVIIa. How do you eliminate the underlying autoantibody so she stops having life-threatening relapses?',
        options: [
          'No further therapy; autoantibodies clear spontaneously within 48 hours',
          'Start immunosuppressive eradication immediately (prednisone 1 mg/kg/d ± rituximab or cyclophosphamide) and screen for occult malignancy',
          'Lifelong daily Vitamin K supplementation',
          'Urgent splenectomy tonight'
        ],
        correct: 1,
        conceptTag: 'acquired-f8-inhibitor',
        feedback: 'Correct. Acquired Hemophilia A has two mandatory pillars: (1) Acute hemostasis with bypassing agents/rpFVIII, and (2) Immediate inhibitor eradication with corticosteroids + rituximab or cyclophosphamide (plus evaluating autoimmune/malignancy triggers).'
      }
    ]
  },
  {
    id: 'case-3',
    title: 'Variceal bleed in cirrhosis',
    summary: 'Should you chase the INR?',
    physiologyStep: 9,
    setting: 'MICU · Decompensated Child-Pugh C Cirrhosis',
    difficulty: 'Core',
    conceptTags: ['cirrhosis-vs-dic', 'pcc-vs-ffp-cryo'],
    vignette: 'A 52-year-old man with alcohol-associated cirrhosis arrives with brisk hematemesis. BP 96/58, HR 112. You start vasoactive octreotide, IV ceftriaxone, PPI, and call GI for emergent EGD. Labs return:',
    labs: [
      { test: 'Hemoglobin', value: '6.6 g/dL', ref: '13.5–17.5', flag: 'low' },
      { test: 'Platelets', value: '56 ×10³/µL', ref: '150–400', flag: 'low' },
      { test: 'PT / INR', value: '22.8 s / 2.1', ref: '0.9–1.1', flag: 'high' },
      { test: 'Fibrinogen', value: '158 mg/dL', ref: '200–400', flag: 'low' },
      { test: 'Factor V / Factor VIII', value: 'FV: 29% / FVIII: 210%', ref: '50–150%', flag: 'high' }
    ],
    stages: [
      {
        prompt: 'Stage 1/3 — Notice Factor V is 29% while Factor VIII is 210% and Fibrinogen is 158 mg/dL. What does this pattern confirm?',
        options: [
          'Fulminant septic DIC',
          'Cirrhosis-related synthetic coagulopathy ("rebalanced hemostasis") without acute consumptive DIC',
          'Congenital Hemophilia A',
          'Supratherapeutic dabigatran'
        ],
        correct: 1,
        conceptTag: 'cirrhosis-vs-dic',
        feedback: 'Right. Hepatocyte-derived Factor V is low, while endothelial-derived Factor VIII is markedly elevated (210%), helping compensate alongside low hepatic Protein C/S.'
      },
      {
        prompt: 'Stage 2/3 — The night intern orders 4 units of FFP to "correct the INR of 2.1 before EGD" and 2 units PRBCs to target Hb 10 g/dL. How do you modify this transfusion order?',
        options: [
          'Cancel the FFP and use a restrictive PRBC target (Hb 7–8 g/dL); large-volume FFP spikes portal pressure and worsens variceal rebleeding',
          'Double FFP to 8 units so INR reaches 1.1',
          'Add DDAVP + 4-Factor PCC routinely for all variceal bleeds',
          'Transfuse PRBCs to Hb 11 g/dL'
        ],
        correct: 0,
        conceptTag: 'pcc-vs-ffp-cryo',
        feedback: 'High-yield inpatient pearl. Variceal hemorrhage is driven by portal hypertension, not factor deficiency. Giving 1–1.5 L of FFP expands splanchnic volume, raises portal pressure, barely moves an INR of 2.1, and increases mortality.'
      },
      {
        prompt: 'Stage 3/3 — Four hours post-banding, persistent oozing develops and repeat Fibrinogen drops to 78 mg/dL with Platelets 34k. Which targeted hemostatic transfusion is now appropriate?',
        options: [
          'Cryoprecipitate (target Fibrinogen >100–120 mg/dL) and 1 unit apheresis Platelets (target >50k for active major bleeding)',
          '6 units of FFP alone',
          'Oral Vitamin K 5 mg',
          'Protamine sulfate'
        ],
        correct: 0,
        conceptTag: 'pcc-vs-ffp-cryo',
        feedback: 'Exactly. When active bleeding persists in cirrhosis with severe hypofibrinogenemia (<100–120 mg/dL) or platelets <50k, low-volume Cryoprecipitate and Platelets address real hemostatic substrates without massive portal volume overload.'
      }
    ]
  },
  {
    id: 'case-4',
    title: 'Oozing in septic shock',
    summary: 'Low platelets, low fibrinogen, high D-dimer',
    physiologyStep: 5,
    setting: 'ICU · Ascending Cholangitis',
    difficulty: 'Core',
    conceptTags: ['cirrhosis-vs-dic', 'pcc-vs-ffp-cryo'],
    vignette: 'A 67-year-old man intubated for septic shock from ascending cholangitis awaiting ERCP begins oozing continuously from his IJ central line, arterial line, and endotracheal tube. Smear shows 4+ schistocytes.',
    labs: [
      { test: 'Platelets', value: '21 ×10³/µL (was 145k)', ref: '150–400', flag: 'low' },
      { test: 'PT / INR', value: '27.4 s / 2.6', ref: '0.9–1.1', flag: 'high' },
      { test: 'aPTT', value: '64.0 s', ref: '25–35 s', flag: 'high' },
      { test: 'Fibrinogen', value: '58 mg/dL (was 310)', ref: '200–400', flag: 'low' },
      { test: 'D-Dimer', value: '>20.0 µg/mL', ref: '<0.50', flag: 'high' }
    ],
    stages: [
      {
        prompt: 'Stage 1/3 — If you sent Factor V and Factor VIII levels right now, what pattern would you expect in this acute septic process?',
        options: [
          'Low Factor V, Elevated Factor VIII',
          'Both Factor V and Factor VIII low due to widespread intravascular consumption and plasmin proteolysis',
          'Isolated low Factor VII only',
          'Normal Factor V and Normal Factor VIII'
        ],
        correct: 1,
        conceptTag: 'cirrhosis-vs-dic',
        feedback: 'Correct. Acute overt DIC generates unregulated intravascular thrombin and plasmin, consuming platelets, fibrinogen, Factor V, and Factor VIII simultaneously.'
      },
      {
        prompt: 'Stage 2/3 — Alongside urgent biliary decompression (ERCP) and antibiotics, what immediate blood product combination addresses his active bleeding and ERCP prep?',
        options: [
          'Tranexamic acid (TXA) high-dose infusion + therapeutic heparin',
          'Platelet transfusion (target >50k) + Cryoprecipitate (target Fibrinogen >100–150 mg/dL) + FFP (15 mL/kg for global factor depletion)',
          '4-Factor PCC alone',
          'Hold all blood products because transfusing "adds fuel to the fire" in bleeding DIC'
        ],
        correct: 1,
        conceptTag: 'pcc-vs-ffp-cryo',
        feedback: 'Spot on. "Fueling the fire" is an outdated myth in actively bleeding DIC patients. Replace Platelets (>50k), Fibrinogen via Cryoprecipitate (>100–150 mg/dL), and global factors via FFP — whileavoiding routine TXA or PCC (which lacks FV/Fibrinogen and carries thrombotic risk in DIC).'
      },
      {
        prompt: 'Stage 3/3 — Suppose another septic patient had identical labs except NO bleeding and developed symmetric blue-black acral ischemia ("purpura fulminans"). When is anticoagulation ever used in DIC?',
        options: [
          'Never under any circumstance',
          'Cautious low-dose unfractionated heparin when thrombosis/purpura fulminans/acral ischemia predominates without active major bleeding',
          'Oral dabigatran in all ICU sepsis patients',
          'Aspirin + clopidogrel dual therapy'
        ],
        correct: 1,
        conceptTag: 'cirrhosis-vs-dic',
        feedback: 'Nuanced mastery. While bleeding DIC gets supportive replacement, the rare thrombotic-predominant DIC phenotype (purpura fulminans, acral ischemia, Trousseau migratory thromboembolism) may warrant cautious UFH alongside source control.'
      }
    ]
  },
  {
    id: 'case-5',
    title: 'Post-op hematoma, normal labs',
    summary: 'Delayed bleeding with perfect PT, aPTT and platelets',
    physiologyStep: 8,
    setting: 'Neurosurgery Step-Down · Delayed Post-Op Bleed',
    difficulty: 'High-Yield Trap',
    conceptTags: ['factor-xiii-stealth', 'pcc-vs-ffp-cryo'],
    vignette: 'A 29-year-old man underwent uncomplicated lumbar microdiscectomy with dry intraoperative hemostasis. Twenty-four hours post-op, he develops acute cauda equina compression from a large epidural hematoma. On close questioning, his mother recalls he bled from his umbilical cord stump as a newborn and had delayed scalp hematomas as a child.',
    labs: [
      { test: 'PT / INR', value: '11.4 s / 1.0', ref: '11–13.5 s', flag: 'normal' },
      { test: 'aPTT', value: '28.6 s', ref: '25–35 s', flag: 'normal' },
      { test: 'Platelets', value: '245 ×10³/µL', ref: '150–400', flag: 'normal' },
      { test: 'Fibrinogen', value: '310 mg/dL', ref: '200–400', flag: 'normal' },
      { test: 'vWF:Ag & Ristocetin Cofactor', value: '108% & 102%', ref: '50–150%', flag: 'normal' }
    ],
    stages: [
      {
        prompt: 'Stage 1/3 — Normal PT, normal aPTT, normal platelets, normal fibrinogen, normal vWD panel, umbilical stump history, and delayed 24-hour surgical re-bleeding. What is the diagnosis?',
        options: [
          'Factor XII deficiency',
          'Factor XIII (Fibrin-Stabilizing Factor) deficiency',
          'Hemophilia B',
          'Lupus anticoagulant'
        ],
        correct: 1,
        conceptTag: 'factor-xiii-stealth',
        feedback: 'Bullseye. Umbilical stump bleeding + delayed 12–36h post-op bleeding + 100% normal routine coags (PT, aPTT, fibrinogen, vWF) is the classic triad of Factor XIII deficiency.'
      },
      {
        prompt: 'Stage 2/3 — Why do both PT and aPTT completely miss severe (<1%) Factor XIII deficiency?',
        options: [
          'PT and aPTT optical/mechanical endpoints trigger as soon as soluble fibrin monomers polymerize — before Factor XIII cross-links them',
          'Calcium in the assay tube replaces Factor XIII',
          'Factor XIII is part of the Extrinsic pathway only',
          'Platelets supply enough Factor XIII in citrated plasma'
        ],
        correct: 0,
        conceptTag: 'factor-xiii-stealth',
        feedback: 'Exactly. The lab timer stops the instant the initial fibrin gel forms. Without FXIIIa covalent cross-linking, endogenous plasmin lyses the weak clot hours later in vivo. Confirm with a quantitative Factor XIII activity assay.'
      },
      {
        prompt: 'Stage 3/3 — Neurosurgery is taking him emergently back to the OR now, and your hospital pharmacy does not stock recombinant/plasma-derived Factor XIII concentrate on site. Which blood bank product contains Factor XIII?',
        options: [
          '4-Factor PCC (Kcentra)',
          'Cryoprecipitate (or FFP if Cryo is thawing)',
          'Packed Red Blood Cells',
          'Albumin 25%'
        ],
        correct: 1,
        conceptTag: 'pcc-vs-ffp-cryo',
        feedback: 'Right. Remember CRYO-5: Fibrinogen (I), Factor VIII, vWF, Factor XIII, and Fibronectin. And because Factor XIII has the longest half-life of all factors (9–12 days), replacement lasts remarkably long.'
      }
    ]
  },
  {
    id: 'case-6',
    title: 'Severe epistaxis and DDAVP',
    summary: 'Tachyphylaxis and the type 2B trap',
    physiologyStep: 2,
    setting: 'ENT / Medicine Co-Management · Mucocutaneous Bleed',
    difficulty: 'High-Yield Trap',
    conceptTags: ['vwd-ddavp'],
    vignette: 'A 34-year-old woman with known Type 1 von Willebrand disease (baseline vWF:RCo 24%, FVIII 38%) is admitted after posterior nasal packing for severe epistaxis and requires endoscopic sphenopalatine artery ligation. She received DDAVP 0.3 mcg/kg IV at admission, at 12h, and at 24h, along with 2.5 L of 0.45% normal saline.',
    labs: [
      { test: 'Serum Sodium', value: '124 mEq/L (was 139)', ref: '135–145', flag: 'low' },
      { test: 'aPTT (36h)', value: '46.2 s (re-prolonged)', ref: '25–35 s', flag: 'high' },
      { test: 'Platelets', value: '215 ×10³/µL', ref: '150–400', flag: 'normal' }
    ],
    stages: [
      {
        prompt: 'Stage 1/3 — At hour 36, nasal oozing resumes and she complains of headache and nausea (Na 124 mEq/L). Why did DDAVP stop working and drop her sodium?',
        options: [
          'Endothelial Weibel-Palade vWF stores are depleted (tachyphylaxis after 2–3 doses) and DDAVP is a potent V2 antidiuretic agonist causing free-water retention',
          'She developed an immediate IgE allergy to DDAVP',
          'DDAVP destroys circulating fibrinogen',
          '0.45% saline chelates Factor VIII'
        ],
        correct: 0,
        conceptTag: 'vwd-ddavp',
        feedback: 'Essential inpatient stewardship. DDAVP causes tachyphylaxis after 2–3 doses (endothelial stores need days to replenish) and exerts V2-receptor antidiuretic activity — hypotonic IV fluids + unrestricted water intake rapidly cause dangerous hyponatremia/seizures.'
      },
      {
        prompt: 'Stage 2/3 — She goes to the OR in 2 hours for endoscopic ligation and endothelial stores are exhausted. What hemostatic therapy do you give now?',
        options: [
          'Double the dose of DDAVP to 0.6 mcg/kg',
          'vWF-containing concentrate (e.g., Humate-P or recombinant vWF [Vonvendi]) + Tranexamic acid (TXA) + free-water restriction',
          'Recombinant Factor IX',
          '4-Factor PCC'
        ],
        correct: 1,
        conceptTag: 'vwd-ddavp',
        feedback: 'Spot on. Once tachyphylaxis occurs (or for major surgery / Type 3 / severe vWD), give exogenous vWF concentrate (Humate-P provides both vWF + FVIII) plus antifibrinolytic TXA for mucosal hemostasis, while restricting free water.'
      },
      {
        prompt: 'Stage 3/3 — Bonus Twist: What if a different vWD patient received a test dose of DDAVP and their platelet count plummeted from 165k to 32k within 1 hour?',
        options: [
          'Type 1 vWD',
          'Type 2B vWD (gain-of-function GPIb binding → mutant vWF multimers clump platelets in vivo)',
          'Factor XII deficiency',
          'Vitamin K deficiency'
        ],
        correct: 1,
        conceptTag: 'vwd-ddavp',
        feedback: 'Classic board and ward pearl. Type 2B vWD involves a gain-of-function mutation in the vWF A1 domain with heightened affinity for platelet GPIb; DDAVP-released mutant multimers aggregate circulating platelets, worsening thrombocytopenia and bleeding.'
      }
    ]
  },
  {
    id: 'case-7',
    title: 'Subdural on warfarin',
    summary: 'Reversal and the INR rebound',
    physiologyStep: 5,
    setting: 'ED / Neuro-ICU · Acute Intracranial Hemorrhage',
    difficulty: 'Core',
    conceptTags: ['pcc-vs-ffp-cryo', 'half-lives-vitk'],
    vignette: 'A 71-year-old man with a mechanical mitral valve on warfarin (plus amiodarone started 10 days ago for AFib) presents with acute confusion and right hemiparesis after a minor bump. Head CT reveals a 1.4 cm acute subdural hematoma with 6 mm midline shift.',
    labs: [
      { test: 'PT / INR', value: '64.2 s / 6.8', ref: 'Target 2.5–3.5', flag: 'high' },
      { test: 'aPTT', value: '52.0 s', ref: '25–35 s', flag: 'high' },
      { test: 'Platelets', value: '198 ×10³/µL', ref: '150–400', flag: 'normal' },
      { test: 'Weight', value: '82 kg', ref: '—', flag: 'normal' }
    ],
    stages: [
      {
        prompt: 'Stage 1/3 — Neurosurgery needs rapid reversal to INR <1.4 within 20 minutes. What is your immediate reversal regimen (assuming no history of HIT)?',
        options: [
          'FFP 6 units IV + oral Vitamin K 5 mg',
          '4-Factor PCC (50 units/kg IV for INR >6) plus Vitamin K 10 mg slow IV infusion',
          'Recombinant Factor VIIa alone without Vitamin K',
          'Cryoprecipitate 10 units + DDAVP'
        ],
        correct: 1,
        conceptTag: 'pcc-vs-ffp-cryo',
        feedback: 'Text-book neuro-emergency care. 4F-PCC replaces II, VII, IX, and X in <100 mL within 10–15 minutes (dosed by INR & weight: 25 U/kg for INR 2–4, 35 U/kg for INR 4–6, 50 U/kg for INR >6).'
      },
      {
        prompt: 'Stage 2/3 — Suppose 4F-PCC was infused at 02:00, normalizing the 02:30 INR to 1.2, before pharmacy sent up the IV Vitamin K — and Vitamin K was accidentally forgotten. What happens by 10:00–14:00?',
        options: [
          'INR stays permanently 1.2 because PCC cures warfarin toxicity',
          'INR rebounds steeply (>3.0) with hematoma expansion as infused Factor VII (t½ 4–6h) clears while warfarin still blocks liver synthesis',
          'Platelets drop to zero',
          'Fibrinogen rises to 900 mg/dL'
        ],
        correct: 1,
        conceptTag: 'half-lives-vitk',
        feedback: 'Deadly bedside trap. Exogenous Factor VII inside 4F-PCC only lasts 4–6 hours. IV Vitamin K1 takes ~6–12 hours to restore endogenous hepatic γ-carboxylation — they must be given together so endogenous production catches the baton.'
      },
      {
        prompt: 'Stage 3/3 — Twist: What if his chart flagged confirmed Heparin-Induced Thrombocytopenia (HIT) 3 weeks ago during cardiac surgery?',
        options: [
          'Give standard 4F-PCC (Kcentra) anyway; heparin content is mythical',
          'Avoid heparin-containing 4F-PCC (Kcentra); use heparin-free factor strategy (e.g., 3F-PCC + low-dose rFVIIa / FFP per institutional HIT protocol) + IV Vitamin K',
          'Give unfractionated heparin bolus',
          'Give Idarucizumab'
        ],
        correct: 1,
        conceptTag: 'pcc-vs-ffp-cryo',
        feedback: 'Sharp safety catch. Kcentra contains heparin to inhibit in-vial factor activation and is contraindicated in patients with recent HIT.'
      }
    ]
  },
  {
    id: 'case-8',
    title: 'PE with a baseline long aPTT',
    summary: 'Monitoring heparin with a lupus anticoagulant',
    physiologyStep: 6,
    setting: 'Step-Down Unit · Thrombosis vs. Bleeding Paradox',
    difficulty: 'Core',
    conceptTags: ['lupus-anticoagulant', 'mixing-study-2hr'],
    vignette: 'A 38-year-old woman with history of two second-trimester pregnancy losses presents with acute dyspnea and right heart strain from a submassive pulmonary embolism. Before any heparin is given, admission baseline labs return:',
    labs: [
      { test: 'PT / INR', value: '12.1 s / 1.0', ref: '11–13.5 s', flag: 'normal' },
      { test: 'Baseline aPTT', value: '67.4 s', ref: '25–35 s', flag: 'high' },
      { test: 'Platelets', value: '132 ×10³/µL', ref: '150–400', flag: 'low' },
      { test: '1:1 Mix (0h & 2h)', value: '61.2 s & 62.0 s (No correction)', ref: '25–35 s', flag: 'high' }
    ],
    stages: [
      {
        prompt: 'Stage 1/3 — Baseline aPTT is 67.4s, fails to correct at 0h and 2h, and she has an acute PE + recurrent pregnancy loss without any bleeding. What is the culprit?',
        options: [
          'Acquired Factor VIII inhibitor (Acquired Hemophilia A)',
          'Lupus Anticoagulant (antiphospholipid syndrome)',
          'Factor XII deficiency',
          'Severe Type 3 von Willebrand disease'
        ],
        correct: 1,
        conceptTag: 'lupus-anticoagulant',
        feedback: 'Spot on. Non-correcting aPTT + thrombotic / obstetric morbidity (zero bleeding) = Lupus Anticoagulant. Antiphospholipid antibodies bind phospholipid reagents in the aPTT tube (prolonging clot time in vitro) while activating endothelium/platelets in vivo.'
      },
      {
        prompt: 'Stage 2/3 — Which confirmatory lab test proves a Lupus Anticoagulant?',
        options: [
          'Dilute Russell Viper Venom Time (DRVVT) prolonged on screen and corrected by adding excess hexagonal-phase phospholipid',
          '5M Urea clot solubility test',
          'Ristocetin cofactor activity',
          'D-dimer alone'
        ],
        correct: 0,
        conceptTag: 'lupus-anticoagulant',
        feedback: 'Correct. Russell viper venom directly activates Factor X; limiting phospholipid makes DRVVT sensitive to lupus anticoagulant, and neutralizing the prolongation with excess phospholipid confirms phospholipid dependence.'
      },
      {
        prompt: 'Stage 3/3 — You start IV unfractionated heparin now (and plan long-term anticoagulation). How do you monitor UFH today, and what long-term oral agent is preferred if triple-positive APS is confirmed?',
        options: [
          'Hold anticoagulation because aPTT is already 67s ("auto-anticoagulated")',
          'Monitor UFH via chromogenic anti-Factor Xa levels (0.3–0.7 IU/mL); bridge to long-term warfarin (preferred over DOACs in high-risk/triple-positive APS)',
          'Monitor UFH with standard aPTT nomogram targeting 120s',
          'Aspirin monotherapy'
        ],
        correct: 1,
        conceptTag: 'lupus-anticoagulant',
        feedback: 'Gold-standard hospitalist management. Never withhold anticoagulation for a lupus anticoagulant, monitor UFH with chromogenic anti-Xa (unaffected by baseline aPTT artifact), and remember warfarin outperforms DOACs in high-risk/triple-positive APS.'
      }
    ]
  },
  {
    id: 'case-9',
    title: 'Purpura, proteinuria, coagulopathy',
    summary: 'Refractory bleeding with a hidden cause',
    physiologyStep: 7,
    setting: 'Inpatient Medicine · Diagnostic Zebra Consult',
    difficulty: 'Advanced',
    conceptTags: ['amyloid-factor-x', 'heparin-at3'],
    vignette: 'A 65-year-old man admitted for worsening anasarca (24h urine protein 9.4 g), preserved-EF heart failure with thickened ventricular walls but low-voltage ECG, and striking bilateral periorbital ecchymoses ("raccoon eyes") after coughing develops brisk lower GI bleeding.',
    labs: [
      { test: 'PT / INR', value: '31.5 s / 2.9', ref: '11–13.5 s', flag: 'high' },
      { test: 'aPTT', value: '56.4 s', ref: '25–35 s', flag: 'high' },
      { test: '1:1 Mix (0h & 2h)', value: '12.4 s / 31.0 s (Corrects)', ref: 'Normal', flag: 'normal' },
      { test: 'AST / ALT / Bilirubin', value: '22 / 19 / 0.7', ref: 'Normal', flag: 'normal' },
      { test: 'Response to IV Vit K 10 mg ×3d', value: 'Zero improvement in INR/aPTT', ref: '—', flag: 'high' }
    ],
    stages: [
      {
        prompt: 'Stage 1/3 — Combined PT & aPTT prolongation that CORRECTS on 1:1 mixing, normal liver function, refractory to IV Vitamin K, plus nephrotic syndrome + low-voltage thick myocardium + periorbital purpura. Which factor is selectively missing?',
        options: [
          'Factor VIII',
          'Factor X (adsorbed onto systemic AL amyloid fibrils)',
          'Factor XII',
          'Factor XIII'
        ],
        correct: 1,
        conceptTag: 'amyloid-factor-x',
        feedback: 'Brilliant diagnosis. Systemic AL Amyloidosis fibrils in the spleen and liver avidly bind circulating Factor X, sweeping it out of plasma and prolonging both PT and aPTT (Common Pathway).'
      },
      {
        prompt: 'Stage 2/3 — Why is simple FFP infusion often disappointing when managing severe bleeding in amyloid-associated Factor X deficiency?',
        options: [
          'FFP contains zero Factor X',
          'Infused Factor X in FFP is rapidly adsorbed out of circulation by the massive tissue burden of amyloid fibrils within minutes',
          'Amyloid converts Factor X into heparin',
          'FFP chelates serum albumin'
        ],
        correct: 1,
        conceptTag: 'amyloid-factor-x',
        feedback: 'Exactly. Infused FX gets soaked up like a sponge by splenic/hepatic amyloid deposits. Acute severe bleeds require concentrated FX/4F-PCC, rFVIIa, or plasma exchange, alongside clone-directed anti-plasma-cell therapy (daratumumab-CyBorD).'
      },
      {
        prompt: 'Stage 3/3 — Related Nephrotic Pearl: If this patient with 9.4 g/day nephrotic proteinuria later develops a renal vein thrombosis and requires >40,000 U/day of UFH without budging his anti-Xa level, which anticoagulant protein was lost in his urine?',
        options: [
          'Protein C',
          'Antithrombin III (AT-III)',
          'Factor V',
          'vWF'
        ],
        correct: 1,
        conceptTag: 'heparin-at3',
        feedback: 'Great connection. Antithrombin III (~58 kDa, similar size to albumin) spills heavily into nephrotic urine, both predisposing to renal vein thrombosis and causing clinical heparin resistance.'
      }
    ]
  },
  {
    id: 'case-10',
    title: 'Melena after missed dialysis',
    summary: 'Bleeding with normal coagulation tests',
    physiologyStep: 2,
    setting: 'Telemetry Ward · Renal Failure Bleeding',
    difficulty: 'Core',
    conceptTags: ['uremic-platelets', 'vwd-ddavp'],
    vignette: 'A 61-year-old man with ESRD who missed three hemodialysis sessions while traveling presents with lethargy, BUN 128 mg/dL, Cr 11.4 mg/dL, and ongoing melena from gastric angiodysplasias. He takes no antiplatelets or anticoagulants.',
    labs: [
      { test: 'Hemoglobin', value: '6.9 g/dL', ref: '13.5–17.5', flag: 'low' },
      { test: 'Platelets', value: '204 ×10³/µL', ref: '150–400', flag: 'normal' },
      { test: 'PT / INR', value: '11.9 s / 1.0', ref: '11–13.5 s', flag: 'normal' },
      { test: 'aPTT', value: '29.8 s', ref: '25–35 s', flag: 'normal' },
      { test: 'Fibrinogen', value: '365 mg/dL', ref: '200–400', flag: 'normal' }
    ],
    stages: [
      {
        prompt: 'Stage 1/3 — PT, aPTT, fibrinogen, and platelet COUNT (204k) are all normal. What is the primary hemostatic defect driving his persistent mucosal bleeding?',
        options: [
          'Qualitative uremic platelet dysfunction (impaired GPIIb/IIIa activation, GPIb–vWF adhesion, and endothelial NO/prostacyclin excess)',
          'Factor XIII deficiency',
          'Disseminated intravascular coagulation',
          'Factor IX deficiency'
        ],
        correct: 0,
        conceptTag: 'uremic-platelets',
        feedback: 'Correct. Uremic guanidinosuccinic acid and phenolic toxins poison platelet aggregation, granule release, and vWF–GPIb/GPIIb-IIIa interaction despite a completely normal platelet count and normal PT/aPTT.'
      },
      {
        prompt: 'Stage 2/3 — Urgent heparin-free hemodialysis is being set up, and GI is coming to scope in 60 minutes. What single medication improves hemostasis fastest right now?',
        options: [
          'Platelet transfusion 2 apheresis packs (infused platelets will not become uremic)',
          'DDAVP (desmopressin) 0.3 mcg/kg IV over 20–30 minutes (onset 30–60 min, lasts 4–8h)',
          '4-Factor PCC',
          'Vitamin K 10 mg IV'
        ],
        correct: 1,
        conceptTag: 'uremic-platelets',
        feedback: 'Spot on. Transfused platelets rapidly acquire the same uremic defect in uremic plasma, whereas DDAVP releases ultra-large endothelial vWF multimers within 30–60 minutes to bridge impaired platelet adhesion.'
      },
      {
        prompt: 'Stage 3/3 — Alongside heparin-free dialysis and PRBC transfusion (raising Hct toward 26–30% pushes platelets radially toward vessel walls via rheological margination), what subacute option lasts 10–14 days if recurrent uremic GI oozing persists?',
        options: [
          'Conjugated estrogens (0.6 mg/kg/day IV/PO × 5 days — onset ~24h, duration 10–14 days)',
          'Daily DDAVP for 14 consecutive days',
          'Warfarin low-dose',
          'Argatroban'
        ],
        correct: 0,
        conceptTag: 'uremic-platelets',
        feedback: 'Great hospitalist toolkit pearl. DDAVP works fast (30 min) for acute rescue, dialysis clears toxins, PRBCs restore axial RBC flow that pushes platelets to the endothelium, and conjugated estrogens provide sustained 1–2 week mucosal hemostasis without tachyphylaxis.'
      }
    ]
  },
  {
    id: 'case-11',
    title: 'DOAC bleeding in AKI',
    summary: 'Apixaban vs. dabigatran reversal',
    physiologyStep: 7,
    setting: 'ED / ICU · Anticoagulant Reversal Showdown',
    difficulty: 'Core',
    conceptTags: ['doac-reversal', 'pcc-vs-ffp-cryo'],
    vignette: 'Two bleeding patients arrive simultaneously in your ICU:\n• Patient A: 76M on Dabigatran 150 mg BID (took dose 5h ago), new oliguric AKI (Cr 4.6 mg/dL), massive lower GI bleed + hypotension. PT 18s, aPTT 78s, Thrombin Time >120s.\n• Patient B: 69F on Apixaban 5 mg BID (took dose 3h ago), expanding cerebellar hemorrhage. PT 12.6s (normal), aPTT 30.4s (normal).',
    labs: [
      { test: 'Patient A (Dabigatran)', value: 'aPTT 78s · TT >120s · Cr 4.6', ref: 'Renally cleared (~80%)', flag: 'high' },
      { test: 'Patient B (Apixaban)', value: 'PT 12.6s · aPTT 30.4s · ICH', ref: 'Normal routine coags.', flag: 'normal' }
    ],
    stages: [
      {
        prompt: 'Stage 1/3 — What is the definitive reversal strategy for Patient A (Dabigatran + AKI + hemorrhagic shock)?',
        options: [
          'Andexanet alfa bolus + infusion',
          'Idarucizumab (Praxbind) 5 g IV (two 2.5 g vials) — plus hemodialysis can remove rebound/excess dabigatran in severe AKI if needed',
          'FFP 6 units + Vitamin K',
          'Protamine sulfate'
        ],
        correct: 1,
        conceptTag: 'doac-reversal',
        feedback: 'Exact match. Idarucizumab is a humanized monoclonal Fab fragment that binds dabigatran with 350× greater affinity than thrombin. Bonus renal pearl: Dabigatran has low protein binding (~35%), making it the only DOAC meaningfully cleared by hemodialysis.'
      },
      {
        prompt: 'Stage 2/3 — In Patient B (took Apixaban 3 hours ago, expanding cerebellar hemorrhage), the ED resident notes PT 12.6s and aPTT 30.4s are completely normal and asks if reversal is unnecessary. Your response?',
        options: [
          'Agree — normal PT and aPTT prove zero apixaban is in her blood',
          'Disagree — routine PT/aPTT are insensitive to apixaban. Reverse immediately with Andexanet alfa (or high-dose 4F-PCC 50 U/kg if unavailable) and send a calibrated anti-Xa level without delaying treatment',
          'Order emergent hemodialysis to clear apixaban',
          'Give Idarucizumab 5 g IV'
        ],
        correct: 1,
        conceptTag: 'doac-reversal',
        feedback: 'Critical catch. Up to half of patients with therapeutic apixaban levels have a completely normal PT and normal aPTT. Never withhold reversal in ICH within 18–24h of a known Xa-inhibitor dose.'
      },
      {
        prompt: 'Stage 3/3 — Why does hemodialysis fail to clear apixaban or rivaroxaban even in anuric renal failure?',
        options: [
          'Apixaban (~87%) and rivaroxaban (~95%) are tightly protein-bound in plasma',
          'Their molecular weight is larger than IgM',
          'Dialyzer membranes activate Factor X',
          'They are stored inside red blood cells'
        ],
        correct: 0,
        conceptTag: 'doac-reversal',
        feedback: 'Spot on. High plasma protein binding prevents dialysis clearance of apixaban and rivaroxaban, in stark contrast to dabigatran (~35% protein-bound, ~80% renally excreted).'
      }
    ]
  },
  {
    id: 'case-12',
    title: 'INR above 10 that rebounds',
    summary: 'Recurs 48 hours after correction',
    physiologyStep: 5,
    setting: 'Medicine Ward · Toxicological Coagulopathy',
    difficulty: 'Advanced',
    conceptTags: ['half-lives-vitk', 'pcc-vs-ffp-cryo'],
    vignette: 'A 26-year-old man with no prescribed medications presents with gross hematuria and gingival bleeding. Labs show PT >90s (INR >10), aPTT 84s, Platelets 280k, Fibrinogen 340 mg/dL, normal LFTs. 1:1 mixing study completely corrects both PT and aPTT. Factor V is 98%, while Factors II, VII, IX, and X are all <5%.',
    labs: [
      { test: 'PT / INR', value: '>90 s / >10.0', ref: '11–13.5 s', flag: 'high' },
      { test: 'aPTT', value: '84.0 s', ref: '25–35 s', flag: 'high' },
      { test: 'Factor V (Non-Vit K)', value: '98%', ref: '50–150%', flag: 'normal' },
      { test: 'Factors II, VII, IX, X', value: '<5% each', ref: '50–150%', flag: 'low' }
    ],
    stages: [
      {
        prompt: 'Stage 1/3 — Preserved Factor V (98%) with isolated severe depletion of Factors II, VII, IX, and X (<5%) proves selective failure of which enzymatic step?',
        options: [
          'Hepatic Vitamin K epoxide reductase (VKORC1) / γ-glutamyl carboxylase',
          'Endothelial Weibel-Palade exocytosis',
          'Fibrinogen cleavage',
          'Megakaryocyte maturation'
        ],
        correct: 0,
        conceptTag: 'half-lives-vitk',
        feedback: 'Clean biochemical deduction. Normal Factor V proves intact hepatocyte protein synthesis and excludes DIC/liver failure, pinpointing pure Vitamin K antagonism/deficiency ("1972": X, IX, VII, II).'
      },
      {
        prompt: 'Stage 2/3 — You give IV Vitamin K 10 mg, normalizing his INR to 1.3 the next morning. Thirty-six hours later, his INR rockets back up to 9.4. He admits smoking street "synthetic cannabinoids" (K2/Spice). What is the culprit?',
        options: [
          'Long-acting "superwarfarin" rodenticide (brodifacoum — tissue half-life 20–60 DAYS, 100× potency of warfarin)',
          'Short-acting unfractionated heparin',
          'Dietary spinach deficiency',
          'Congenital Hemophilia A'
        ],
        correct: 0,
        conceptTag: 'half-lives-vitk',
        feedback: 'Classic modern inpatient tox-heme outbreak. Brodifacoum (used in rodenticides and notorious for contaminating synthetic cannabinoids) concentrates in hepatic lipid stores with a terminal half-life of weeks to months, outlasting a single 10 mg dose of Vitamin K.'
      },
      {
        prompt: 'Stage 3/3 — What discharge regimen prevents fatal fatal ICH after initial acute bleeding settles?',
        options: [
          'Single IM injection of Vitamin K3 (menadione) and discharge without labs',
          'Prolonged high-dose oral Vitamin K1 (phytonadione, often 50–100+ mg/day divided) for weeks to months, guided by serial INR monitoring + serum brodifacoum level',
          'Weekly 4-Factor PCC outpatient infusions',
          'Daily Cryoprecipitate'
        ],
        correct: 1,
        conceptTag: 'half-lives-vitk',
        feedback: 'Nailed it. Superwarfarin poisoning requires massive daily oral Vitamin K1 (phytonadione — never ineffective/hemolytic Vitamin K3 menadione) often for months, with close outpatient INR checks to prevent sudden fatal rebound hemorrhage.'
      }
    ]
  },
  {
    id: 'case-13',
    title: 'INR rising on its own',
    summary: 'Post-op, NPO, on antibiotics, no anticoagulants',
    physiologyStep: 5,
    setting: 'Surgery Co-Management · Post-Op Day 4',
    difficulty: 'Core',
    conceptTags: ['half-lives-vitk'],
    vignette: 'A 68-year-old man is on post-op day 4 after a colectomy. He has been NPO and on piperacillin–tazobactam. He takes no anticoagulants. His INR has risen from 1.0 to 1.9.',
    labs: [
      { test: 'PT / INR', value: '21.8 s / 1.9', ref: '11–13.5 s', flag: 'high' },
      { test: 'aPTT', value: '33 s', ref: '25–35 s', flag: 'normal' },
      { test: 'Platelets', value: '228 ×10³/µL', ref: '150–400', flag: 'normal' },
      { test: 'AST / ALT / bilirubin', value: 'Normal', ref: '—', flag: 'normal' }
    ],
    stages: [
      {
        prompt: 'Stage 1/2 — What is the most likely mechanism?',
        options: [
          'Vitamin K deficiency, with factor VII falling first',
          'Early DIC from an anastomotic leak',
          'Lupus anticoagulant',
          'Hepatic synthetic failure from shock liver'
        ],
        correct: 0,
        conceptTag: 'half-lives-vitk',
        feedback: 'No dietary vitamin K plus antibiotics that reduce gut menaquinone. Vitamin K-dependent factors fall in order of half-life, and VII (4–6 h) falls first. VII sits in the PT pathway only, so the INR rises before the aPTT. DIC would also affect platelets, fibrinogen and D-dimer; lupus anticoagulant prolongs the aPTT.'
      },
      {
        prompt: 'Stage 2/2 — How do you confirm it and treat?',
        options: [
          'Give FFP 2 units and recheck the INR',
          'Give vitamin K 10 mg; a normal factor V supports vitamin K deficiency over liver failure',
          'Start 4-factor PCC now',
          'Send a lupus anticoagulant panel and hold treatment'
        ],
        correct: 1,
        conceptTag: 'half-lives-vitk',
        feedback: 'Vitamin K corrects the INR in about 6–12 h IV or about 24 h orally. Factor V is not vitamin K dependent: it stays normal in vitamin K deficiency and falls in liver failure. He is not bleeding, so FFP or PCC is not needed.'
      }
    ]
  },
  {
    id: 'case-14',
    title: 'Platelets falling on heparin',
    summary: 'Day 7 of a heparin drip with a newly swollen arm',
    physiologyStep: 3,
    setting: 'Medicine Ward · Pulmonary Embolism',
    difficulty: 'High-Yield Trap',
    conceptTags: ['hit-management'],
    vignette: 'A 74-year-old woman admitted with a PE is on day 7 of an unfractionated heparin infusion. Her platelets have fallen from 240 to 98. Her left arm is newly swollen. No other cause is evident.',
    labs: [
      { test: 'Platelets', value: '98 ×10³/µL (was 240)', ref: '150–400', flag: 'low' },
      { test: 'aPTT', value: '68 s (on UFH)', ref: '25–35 s', flag: 'high' },
      { test: 'PT / INR', value: '12.4 s / 1.1', ref: '11–13.5 s', flag: 'normal' }
    ],
    stages: [
      {
        prompt: 'Stage 1/2 — What is the best next step?',
        options: [
          'Switch to enoxaparin',
          'Stop all heparin, start a non-heparin anticoagulant (e.g., argatroban) and send a PF4 antibody test',
          'Transfuse platelets before starting argatroban',
          'Start warfarin today'
        ],
        correct: 1,
        conceptTag: 'hit-management',
        feedback: 'The 4Ts score is high (timing, fall >50%, new thrombosis, no other cause), so treat before the result returns. Remove heparin flushes and coated catheters too. LMWH cross-reacts with HIT antibodies, and prophylactic platelets are avoided in a thrombotic disorder.'
      },
      {
        prompt: 'Stage 2/2 — The PF4 antibody is strongly positive. When can warfarin start?',
        options: [
          'Today, overlapping with argatroban',
          'After platelets recover (usually ≥150), overlapping for at least 5 days',
          'Never; HIT is a lifelong contraindication to warfarin',
          'Only after 3 months of argatroban'
        ],
        correct: 1,
        conceptTag: 'hit-management',
        feedback: 'Warfarin drops protein C quickly while thrombin generation is high, which can cause venous limb gangrene. Start it only once platelets have recovered, and overlap with the non-heparin anticoagulant for at least 5 days. Argatroban raises the INR, so follow your protocol for the transition.'
      }
    ]
  }
];
