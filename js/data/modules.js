export const MODULES = [
  {
    id: 'mod-1',
    number: 1,
    title: 'Cascade Architecture, Synthesis & Half-Lives',
    subtitle: 'Build an unbreakable mental map of pathways, half-life traps, and synthesis sites',
    estimatedMinutes: 8,
    pearls: [
      {
        heading: 'The Y-Shaped Inpatient Map',
        text: 'Stop memorizing linear charts. Anchor on Factor X at the center: Extrinsic (TF + VII) enters from the right (measured by PT/INR); Intrinsic (XII → XI → IX + VIII) enters from the left (measured by aPTT); Common (X + V → II → I) forms the trunk (measured by BOTH). Factor XIII cross-links fibrin AFTER the timer stops — so PT and aPTT miss it completely.'
      },
      {
        heading: 'Why Half-Lives Dictate Bedside Decisions',
        text: 'Factor VII (4–6h) and Protein C (6–8h) vanish first; Factor II (60–72h) and Factor XIII (9–12d) linger longest. Starting warfarin drops Factor VII fast (pushing INR >2.0 by day 2), while prothrombotic Factor II is still at ~60% and anticoagulant Protein C is depleted — stopping a heparin bridge early invites thrombosis or skin necrosis.'
      },
      {
        heading: 'The Endothelial Exception (Factor VIII & vWF)',
        text: 'Almost all clotting factors come from hepatocytes EXCEPT Factor VIII (vascular/sinusoidal endothelium) and vWF (endothelial Weibel-Palade bodies + megakaryocytes). That single fact explains why Factor VIII stays normal/elevated in end-stage cirrhosis AND why DDAVP works by squeezing endothelial stores of vWF + FVIII.'
      }
    ],
    checkpoint: [
      {
        q: 'A patient started on warfarin + enoxaparin for acute PE has an INR of 2.5 at 36 hours. Why must enoxaparin be continued?',
        options: [
          'Factor IX takes 10 days to clear from plasma',
          'Early INR reflects Factor VII depletion (t½ 4–6h), while Protein C is low and Factor II (t½ 60–72h) remains active',
          'Warfarin transiently activates Antithrombin III',
          'Enoxaparin is required to activate Vitamin K epoxide reductase'
        ],
        correct: 1,
        conceptTag: 'half-lives-vitk',
        explanation: 'INR is disproportionately sensitive to Factor VII (t½ 4–6h). True antithrombotic protection requires depleting Factor II (prothrombin, t½ 60–72h) and Factor X (t½ 30–40h), which takes ~5 days.'
      },
      {
        q: 'Which clotting factor deficiency causes delayed post-operative or intracranial hemorrhage despite a completely normal PT, normal aPTT, normal platelet count, and normal fibrinogen?',
        options: ['Factor XII', 'Factor XI', 'Factor XIII', 'Factor V'],
        correct: 2,
        conceptTag: 'factor-xiii-stealth',
        explanation: 'PT and aPTT detect initial fibrin strand formation. Factor XIII covalently cross-links fibrin afterward; without it, clots form on time in the analyzer but lyse 12–36 hours later in the patient.'
      },
      {
        q: 'Which clotting factor is synthesized primarily in endothelial cells rather than hepatocytes, remaining normal or elevated in cirrhosis?',
        options: ['Factor V', 'Factor VII', 'Factor VIII', 'Factor IX'],
        correct: 2,
        conceptTag: 'cirrhosis-vs-dic',
        explanation: 'Factor VIII is synthesized in sinusoidal and extrahepatic endothelial cells and stabilized by vWF in plasma, making it normal/high in liver failure.'
      }
    ]
  },
  {
    id: 'mod-2',
    number: 2,
    title: 'The 4-Box Lab Grid & 2-Hour Mixing Studies',
    subtitle: 'Decode isolated PT, isolated aPTT, combined abnormalities, and time-dependent inhibitors',
    estimatedMinutes: 10,
    pearls: [
      {
        heading: 'Always Rule Out Pre-Analytical & Drug Artifacts First',
        text: 'Before ordering $2,000 of factor assays for an isolated aPTT of 95s: (1) Confirm a peripheral venipuncture (not a heparin-flushed PICC/central line), (2) Check Thrombin Time or Heparinase if UFH/dabigatran is suspected, and (3) Remember polycythemia (Hct >55%) underfills citrate Ratio → excess citrate chelates assay calcium → false PT/aPTT prolongation!'
      },
      {
        heading: 'The 1:1 Mixing Study Golden Rule (0h AND 2h at 37°C)',
        text: 'Mixing 50% patient plasma + 50% normal pooled plasma brings any deficient factor to ≥50% — enough to normalize PT/aPTT. CRITICAL TRAP: Acquired Factor VIII autoantibodies are time- and temperature-dependent! The immediate (0h) mix often corrects or nearly corrects, then re-prolongs after 2 hours at 37°C.'
      },
      {
        heading: 'Inhibitor Split: Bleeding vs. Clotting Phenotype',
        text: 'When a mixing study fails to correct (and heparin/DOACs are excluded): ask "Is the patient bleeding or clotting?" Massive soft-tissue/retroperitoneal bleeding = Acquired Factor VIII Inhibitor (medical emergency). Asymptomatic or DVT/PE = Lupus Anticoagulant (in vitro phospholipid artifact; confirm with DRVVT).'
      }
    ],
    checkpoint: [
      {
        q: 'A 74-year-old woman presents with spontaneous thigh ecchymoses and Hb drop from 12.4 to 7.1 g/dL. PT is 12.1s, aPTT is 76s. Immediate 1:1 mix is 35s (near-normal), but 2-hour incubated 37°C mix is 69s. Diagnosis?',
        options: [
          'Factor XII deficiency',
          'Lupus anticoagulant',
          'Acquired Hemophilia A (Factor VIII autoantibody)',
          'Mild Type 1 von Willebrand disease'
        ],
        correct: 2,
        conceptTag: 'mixing-study-2hr',
        explanation: 'Time- and temperature-dependent prolongation at 2 hours (37°C) in a bleeding older adult is the classic signature of an Acquired Factor VIII autoantibody.'
      },
      {
        q: 'Healthy 45-year-old woman has routine pre-op PT 11.4s, aPTT 94s via peripheral stick. Prior C-section and tonsillectomy had zero excess bleeding. 1:1 mix corrects to 29s at both 0h and 2h. Next step?',
        options: [
          'Transfuse 4 units of FFP immediately prior to incision',
          'Check Factor XII activity to confirm benign contact-factor deficiency; clear for surgery without blood products',
          'Administer DDAVP 0.3 mcg/kg IV',
          'Order recombinant Factor VIIa'
        ],
        correct: 1,
        conceptTag: 'factor-xii-nonbleeder',
        explanation: 'Extreme isolated aPTT prolongation that corrects on mixing in a patient who survived tonsillectomy/delivery without bleeding strongly points to Factor XII (or PK/HMWK) deficiency — zero bleeding risk.'
      },
      {
        q: 'A patient admitted with acute saddle PE has baseline PT 12.0s and aPTT 64s that fails to correct at 0h and 2h; DRVVT confirms a lupus anticoagulant. How should unfractionated heparin be monitored?',
        options: [
          'Standard institutional aPTT nomogram',
          'Chromogenic anti-Factor Xa assay',
          'INR target 2.0–3.0',
          'Bleeding time'
        ],
        correct: 1,
        conceptTag: 'lupus-anticoagulant',
        explanation: 'Because lupus anticoagulant artificially prolongs baseline aPTT, aPTT cannot reliably titrate UFH. Use a chromogenic anti-Xa level (0.3–0.7 IU/mL).'
      }
    ]
  },
  {
    id: 'mod-3',
    number: 3,
    title: 'Intrinsic & Mucosal Bleeders on the Wards',
    subtitle: 'Hemophilia A/B/C, Acquired Inhibitors, vWD Subtypes, and Uremic Platelets',
    estimatedMinutes: 10,
    pearls: [
      {
        heading: 'Mucosal (Primary) vs. Deep Tissue/Joint (Secondary) Bleeding',
        text: 'Epistaxis, gingival oozing, menorrhagia, and immediate post-cut bleeding scream Primary Hemostasis (platelets, vWD, uremia). Deep muscle hematomas (iliopsoas femoral neuropathy!), hemarthroses, and delayed surgical re-bleeding scream Secondary Coagulation (Factors VIII, IX, XIII, inhibitors).'
      },
      {
        heading: 'DDAVP (Desmopressin): Indications & Three Deadly Traps',
        text: 'DDAVP (0.3 mcg/kg IV/SC) dumps endothelial vWF + FVIII (3–5x rise in 30–60 min) for Type 1 vWD, mild Hemophilia A, and uremic bleeding. TRAPS: (1) Tachyphylaxis after 2–3 doses (stores depleted), (2) Severe hyponatremia/seizures (restrict free water!), and (3) Contraindicated in Type 2B vWD (hyper-adhesive mutant vWF clumps platelets → worsening thrombocytopenia) and useless in Type 3 vWD / Hemophilia B.'
      },
      {
        heading: 'Managing High-Titer Factor VIII Inhibitors (>5 Bethesda Units)',
        text: 'In Acquired Hemophilia A (or congenital hemophilia with high-titer inhibitor >5 BU), standard FVIII concentrates get neutralized instantly. Stop acute bleeding with bypassing agents — rFVIIa (NovoSeven) or aPCC (FEIBA) — or recombinant porcine FVIII, AND start inhibitor eradication (corticosteroids ± rituximab/cyclophosphamide).'
      }
    ],
    checkpoint: [
      {
        q: 'In which disorder is DDAVP (desmopressin) CONTRAINDICATED or ineffective for acute bleeding?',
        options: [
          'Mild Type 1 von Willebrand disease before dental extraction',
          'Uremic platelet dysfunction with active GI angiodysplasia bleed',
          'Type 2B von Willebrand disease and Hemophilia B (Factor IX deficiency)',
          'Mild Hemophilia A (baseline FVIII 18%) with a Prior positive DDAVP trial'
        ],
        correct: 2,
        conceptTag: 'vwd-ddavp',
        explanation: 'Type 2B vWD is a gain-of-function GPIb mutation where releasing mutant vWF triggers intravascular platelet clumping and thrombocytopenia; Hemophilia B lacks Factor IX, which is hepatocyte-derived and not stored in endothelium.'
      },
      {
        q: 'An 80-year-old man with newly diagnosed Acquired Hemophilia A has a retroperitoneal hematoma and a Factor VIII inhibitor titer of 42 Bethesda Units (BU). Best hemostatic therapy?',
        options: [
          'Standard-dose human recombinant Factor VIII (30 IU/kg)',
          'Fresh Frozen Plasma 15 mL/kg',
          'Bypassing agent: activated PCC (FEIBA) or recombinant Factor VIIa (rFVIIa)',
          'Protamine sulfate'
        ],
        correct: 2,
        conceptTag: 'acquired-f8-inhibitor',
        explanation: 'When inhibitor titers exceed 5 BU, human FVIII is rapidly inactivated. Bypassing agents (rFVIIa or FEIBA) or recombinant porcine FVIII are first-line to achieve hemostasis.'
      },
      {
        q: 'An ESRD patient who missed two dialysis sessions has brisk upper GI oozing: Hb 7.3, Plt 210k, INR 1.0, aPTT 30s. Most rapid temporizing hemostatic medication while arranging urgent dialysis?',
        options: ['Vitamin K 10 mg IV', 'DDAVP (desmopressin) 0.3 mcg/kg IV', '4-Factor PCC', 'Idarucizumab'],
        correct: 1,
        conceptTag: 'uremic-platelets',
        explanation: 'Uremic toxins impair platelet GPIIb/IIIa–vWF interaction despite normal platelet count and normal PT/aPTT. DDAVP releases ultra-large vWF multimers within 30–60 minutes to restore adhesion.'
      }
    ]
  },
  {
    id: 'mod-4',
    number: 4,
    title: 'Systemic Coagulopathies: Cirrhosis, DIC, Vit K & Zebras',
    subtitle: 'Stop chasing cirrhotic INRs with FFP and spot acute DIC or amyloid FX adsorption fast',
    estimatedMinutes: 9,
    pearls: [
      {
        heading: 'Why the INR Lies in Cirrhosis ("Rebalanced Hemostasis")',
        text: 'PT/INR only measures procoagulant loss (VII, X, V, II) and ignores the simultaneous drop in hepatic Protein C, Protein S, and Antithrombin PLUS massive elevation of endothelial vWF and Factor VIII! Stable cirrhotics with INR 2.2 are NOT auto-anticoagulated — prophylactic FFP before paracentesis/EGD fails to normalize INR (<1.7) and spikes portal venous pressure, worsening variceal bleeding!'
      },
      {
        heading: 'Bedside Split: Decompensated Cirrhosis vs. Acute DIC',
        text: 'Both show ↑ PT, ↑ aPTT, ↑ D-dimer, and ↓ Platelets. Look at three tie-breakers: (1) Factor VIII is NORMAL/HIGH in cirrhosis vs LOW in acute DIC; (2) Fibrinogen in stable cirrhosis stays >120–150 mg/dL until end-stage, whereas acute DIC rapidly crashes fibrinogen (<100 mg/dL); (3) Serial labs in DIC change hour-by-hour with schistocytes on smear.'
      },
      {
        heading: 'Two High-Yield Inpatient Zebras: Superwarfarins & AL Amyloidosis',
        text: '(1) Unexplained PT >60s + aPTT >80s correcting on 1:1 mix with low II, VII, IX, X that rebounds days after IV Vit K = Brodifacoum (rat poison / tainted synthetic cannabinoids) → requires weeks/months of high-dose PO Vitamin K1. (2) Nephrotic syndrome + periorbital purpura + combined PT/aPTT prolongation = AL Amyloidosis adsorbing Factor X onto splenic/hepatic amyloid fibrils!'
      }
    ],
    checkpoint: [
      {
        q: 'Which lab profile favors decompensated cirrhosis ALONE rather than superimposed acute septic DIC?',
        options: [
          'Factor V 24%, Factor VIII 22%, Fibrinogen 55 mg/dL',
          'Factor V 31%, Factor VIII 185%, stable Fibrinogen 165 mg/dL',
          'Rapidly falling platelets from 140k to 18k over 12 hours with abundant schistocytes',
          'Normal Factor V with undetectable Factor VIII'
        ],
        correct: 1,
        conceptTag: 'cirrhosis-vs-dic',
        explanation: 'In cirrhosis, hepatocyte-derived Factor V is low, while endothelial-derived Factor VIII is normal or elevated (150–250%). Acute DIC consumes both V and VIII alongside fibrinogen.'
      },
      {
        q: 'A patient with cirrhosis and tense ascites needs a diagnostic/therapeutic paracentesis. Labs: INR 2.3, Platelets 54k, Fibrinogen 170 mg/dL, no active bleeding. Pre-procedure transfusion plan?',
        options: [
          'Transfuse 4 units FFP to target INR <1.5',
          'Give 4-Factor PCC 25 units/kg',
          'Proceed with paracentesis WITHOUT prophylactic FFP or platelet transfusion',
          'Transfuse 10 units Cryoprecipitate'
        ],
        correct: 2,
        conceptTag: 'pcc-vs-ffp-cryo',
        explanation: 'AASLD/AGA guidelines recommend AGAINST prophylactic FFP or platelets prior to paracentesis for elevated INR or platelets >20–50k; bleeding risk is <0.2% and FFP causes volume/portal overload.'
      },
      {
        q: 'A 63-year-old man with nephrotic-range proteinuria, restrictive cardiomyopathy, and periorbital "raccoon-eye" purpura has INR 3.1 and aPTT 58s that correct on 1:1 mixing despite normal liver function and Vitamin K supplementation. Likely mechanism?',
        options: [
          'Factor X adsorption onto systemic AL amyloid fibrils',
          'Factor XII urinary excretion',
          'Lupus anticoagulant',
          'Congenital Hemophilia B'
        ],
        correct: 0,
        conceptTag: 'amyloid-factor-x',
        explanation: 'AL amyloid fibrils selectively bind circulating Factor X in the spleen and liver, producing an acquired Common Pathway bleeding disorder.'
      }
    ]
  },
  {
    id: 'mod-5',
    number: 5,
    title: '2:00 AM Acute Bleed Reversal & Product Selection',
    subtitle: 'Rapidly match life-threatening hemorrhages to PCC, Cryo, FFP, TXA, and DOAC antidotes',
    estimatedMinutes: 10,
    pearls: [
      {
        heading: '4-Factor PCC vs. FFP in Warfarin Emergencies',
        text: 'For life-threatening warfarin bleeding (ICH, massive GI bleed), 4F-PCC (25–50 U/kg based on INR & weight) reverses INR in 10–15 minutes in <100 mL volume vs 1–2 liters of FFP taking hours. ALWAYS co-administer IV Vitamin K 10 mg (over 20–30 min) so hepatic synthesis takes over before exogenous Factor VII wears off at 6h! Caveat: Kcentra contains trace heparin → contraindicated in recent HIT!'
      },
      {
        heading: 'DOAC Reversal Without Guessing',
        text: 'Routine PT and aPTT CANNOT safely "rule out" clinically significant apixaban or rivaroxaban levels! For life-threatening dabigatran (IIa) bleeds: Idarucizumab 5 g IV (plus dabigatran is ~60% dialyzable!). For life-threatening apixaban/rivaroxaban (Xa) bleeds: Andexanet alfa OR high-dose 4F-PCC (50 U/kg or 2,000 U fixed) — apixaban/rivaroxaban are highly protein-bound and NOT dialyzable.'
      },
      {
        heading: 'When FFP & Cryoprecipitate Are Truly First-Line',
        text: 'Use Cryoprecipitate when Fibrinogen <100–150 mg/dL in DIC/massive hemorrhage (<200 mg/dL in obstetric hemorrhage) or acute Factor XIII bleed without FXIII concentrate. Use FFP specifically in balanced 1:1:1 Massive Transfusion Protocols, TTP plasma exchange, or isolated Factor V / Factor XI severe surgical bleeding (where no US concentrate/PCC coverage exists).'
      }
    ],
    checkpoint: [
      {
        q: 'A patient on warfarin presents with an acute intracerebral hemorrhage and INR 4.6. Eight weeks ago, they had confirmed Heparin-Induced Thrombocytopenia (HIT). Why must you check your 4F-PCC product label carefully?',
        options: [
          'Standard 4F-PCC (Kcentra) contains heparin and is contraindicated in recent HIT',
          '4F-PCC depletes fibrinogen',
          '4F-PCC contains dabigatran',
          '4F-PCC takes 12 hours to lower INR'
        ],
        correct: 0,
        conceptTag: 'pcc-vs-ffp-cryo',
        explanation: 'Kcentra contains small amounts of unfractionated heparin to prevent factor activation in the vial and is contraindicated in patients with recent HIT (<100 days / positive HIT antibodies).'
      },
      {
        q: 'A patient taking apixaban (last dose 4 hours ago) arrives with a retroperitoneal bleed. PT is 12.4s (normal) and aPTT is 31s (normal). Which statement is TRUE?',
        options: [
          'Normal PT and aPTT exclude clinically relevant apixaban activity',
          'Hemodialysis will remove >70% of apixaban within 3 hours',
          'Apixaban frequently leaves PT and aPTT normal despite therapeutic/supratherapeutic levels; reverse with Andexanet alfa or 4F-PCC',
          'Give Idarucizumab 5 g IV immediately'
        ],
        correct: 2,
        conceptTag: 'doac-reversal',
        explanation: 'Standard PT and aPTT reagents are notoriously insensitive to apixaban. Only a calibrated anti-Xa level excludes drug presence; treat life-threatening bleeding within 18–24h of intake with Andexanet alfa or 4F-PCC.'
      },
      {
        q: 'In septic DIC with active endotracheal and mucosal hemorrhage, labs show Plt 28k, INR 2.4, Fibrinogen 68 mg/dL. Which product most efficiently restores fibrinogen?',
        options: [
          '4-Factor PCC (contains Factors II, VII, IX, X)',
          'Cryoprecipitate (10-unit pool) to raise fibrinogen >100–150 mg/dL',
          'DDAVP 0.3 mcg/kg IV',
          'Idarucizumab'
        ],
        correct: 1,
        conceptTag: 'pcc-vs-ffp-cryo',
        explanation: 'Cryoprecipitate delivers concentrated fibrinogen in minimal volume (~100–150 mL per 10-unit pool), whereas 4F-PCC contains essentially no fibrinogen.'
      }
    ]
  }
];
