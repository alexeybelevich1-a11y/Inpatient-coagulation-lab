// Structured Heparin Drips | Bedside Learning Lab integrated into HemeWard

export const HEPARIN_REFS = [
  ['UW Medicine · Heparin protocols', 'https://sites.uw.edu/anticoag/drugs/heparin/'],
  ['ASH · Troubleshooting heparin resistance (2024)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11665620/'],
  ['Thrombosis Canada · UFH, LMWH and fondaparinux', 'https://thrombosiscanada.ca/hcp/practice/clinical_guides?guideID=UNFRACTIONATEDHEPARINANDLOWMOL&language=en-ca'],
  ['ASH · HIT guideline', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6258919/'],
  ['ASGE · Antithrombotics and GI endoscopy', 'https://www.asge.org/docs/default-source/education/practice_guidelines/doc-antithrombotics.pdf'],
  ['ISTH · Oral Xa inhibitor interference (2025)', 'https://www.sciencedirect.com/science/article/pii/S1538783625001254'],
  ['UW Medicine · DOAC transition guideline', 'https://bpb-us-e1.wpmucdn.com/sites.uw.edu/dist/8/9473/files/2025/12/DOAC-TO-HEPARIN-TRANSITION-GUIDELINES-11.2025.pdf'],
  ['Ochsner · Adult anticoagulation reversal', 'https://professional.heart.org/-/media/files/professional/quality-improvement/hemorrhagic--stroke/hemorrhagic-stroke-toolkit-page/5_18_2021/anticoagulation-reversal-guideline-for-adults-5182021.pdf'],
  ['FDA · Heparin labeling', 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/018916s083lbl.pdf'],
  ['DailyMed · Enoxaparin labeling', 'https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=5017a927-2a24-4f27-89f9-27c805bf7d59&type=display'],
  ['Practical management of heparin anticoagulants', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4715846/']
];

const tile = (h, p) => `<div class="hep-tile"><h4>${h}</h4><p>${p}</p></div>`;
const key = (t) => `<div class="callout callout-success" style="margin:0.95rem 0;"><strong>Remember:</strong> ${t}</div>`;
const alertBox = (t) => `<div class="callout callout-warning" style="margin:0.95rem 0;"><strong>Safety:</strong> ${t}</div>`;
const refs = (ids) =>
  `<p class="hep-refs">Read more: ${ids
    .map((i) => `<a href="${HEPARIN_REFS[i][1]}" target="_blank" rel="noopener noreferrer">${HEPARIN_REFS[i][0]}</a>`)
    .join(' &middot; ')}</p>`;

export const HEPARIN_LESSONS = [
  {
    id: 'hep-1',
    title: 'What heparin actually does',
    time: '4 min',
    desc: 'Understand why the drip prevents clot growth and where it acts.',
    bodyHtml: `
      <h3 class="hep-h3">Coagulation in one minute</h3>
      <div class="hep-steps">
        <span>Intrinsic / extrinsic pathways</span><b>&rarr;</b>
        <span>Factor Xa + Va</span><b>&rarr;</b>
        <span>II &rarr; IIa (thrombin)</span><b>&rarr;</b>
        <span>Fibrin clot</span>
      </div>
      <p class="hep-p">Factor X is an inactive precursor. Xa is its activated form. Xa helps convert prothrombin into thrombin; thrombin converts fibrinogen into fibrin.</p>
      <div class="grid-2">
        ${tile('UFH + antithrombin', 'Heparin boosts a natural anticoagulant, antithrombin, to inhibit Xa and thrombin. It does not dissolve an existing clot.')}
        ${tile('Apixaban / argatroban', 'Apixaban directly blocks Xa. Argatroban directly blocks thrombin. Neither needs antithrombin.')}
      </div>
      ${key('Heparin prevents propagation and new clots while endogenous mechanisms handle clot breakdown. A drip needs monitoring because the response varies.')}
      ${refs([0, 1])}
    `,
    quiz: [
      {
        stem: 'Which step does factor Xa help catalyze?',
        opts: ['Fibrin → fibrinogen', 'Prothrombin → thrombin', 'Activation of antithrombin', 'Platelet production'],
        correct: 1,
        conceptTag: 'cascade-architecture',
        why: 'Xa with Va forms the prothrombinase complex, upstream of fibrin.'
      },
      {
        stem: 'What happens if antithrombin activity is very low?',
        opts: ['Heparin may work less effectively', 'Apixaban stops working', 'Heparin dissolves clots faster', 'INR always increases'],
        correct: 0,
        conceptTag: 'heparin-at3',
        why: 'UFH needs antithrombin. Direct inhibitors do not.'
      }
    ]
  },
  {
    id: 'hep-2',
    title: 'Starting the drip',
    time: '5 min',
    desc: 'The indication, the bolus and the bedside safety check.',
    calculator: 'startCalc',
    bodyHtml: `
      <h3 class="hep-h3">Before the first dose</h3>
      <div class="grid-2">
        ${tile('Prescriber', 'Confirm indication, weight, bleeding risk, recent anticoagulants, baseline CBC/platelets and coagulation tests. Select institution-specific order set, intensity, monitoring assay and bolus instructions.')}
        ${tile('Nurse & pharmacist', 'Verify indication, dosing weight, concentration, pump units, orders, IV access, baseline labs and next lab time. Check for duplicate anticoagulation and clarify unclear orders.')}
      </div>
      <h3 class="hep-h3" style="margin-top:1.15rem;">Bolus or no bolus?</h3>
      <div style="overflow-x:auto;">
        <table class="ehr-labs">
          <thead><tr><th>Typical situation</th><th>Approach</th></tr></thead>
          <tbody>
            <tr><td><strong>Acute DVT/PE, acceptable bleeding risk, no residual anticoagulant</strong></td><td>Example VTE regimen: 80 units/kg bolus then 18 units/kg/hr.</td></tr>
            <tr><td><strong>Recent therapeutic DOAC/LMWH, recent controlled bleeding or selected postoperative patients</strong></td><td>Consider omitting bolus; verify whether initiation itself should be delayed.</td></tr>
            <tr><td><strong>AF/valve bridging or ACS</strong></td><td>Different indications use different protocols; bridging is not routinely needed for most AF interruptions.</td></tr>
            <tr><td><strong>Active major bleeding</strong></td><td>Therapeutic anticoagulation may be contraindicated; urgent escalation.</td></tr>
          </tbody>
        </table>
      </div>
      ${key('Bolus achieves therapeutic effect faster. Infusion sustains it. No bolus does not mean no bleeding risk.')}
      <div id="hep-calc-slot"></div>
      ${refs([0, 6, 10])}
    `,
    quiz: [
      {
        stem: '80 kg patient with acute PE, no prior anticoagulant and low bleeding risk. Under the example 80/18 VTE order set, what is the starting regimen?',
        opts: ['6400 units then 1440 units/hr', '800 units then 180 units/hr', '1440 units then 6400 units/hr', 'No bolus, 500 units/hr'],
        correct: 0,
        conceptTag: 'heparin-dosing',
        why: '80 × 80 = 6400 units; 18 × 80 = 1440 units/hr. Check local caps and orders.'
      },
      {
        stem: 'Recent controlled major GI bleed; team decides therapeutic UFH is necessary. What should you clarify?',
        opts: [
          'Automatically give extra bolus',
          'Whether to omit initial and re-boluses and select appropriate protocol',
          'Use prophylaxis as equivalent treatment',
          'Ignore recent bleeding'
        ],
        correct: 1,
        conceptTag: 'heparin-dosing',
        why: 'The team should explicitly address bolus and intensity based on bleeding and thrombosis risks.'
      }
    ]
  },
  {
    id: 'hep-3',
    title: 'Monitoring: anti-Xa and aPTT',
    time: '6 min',
    desc: 'Know what the lab measures, when to draw it and how to respond.',
    bodyHtml: `
      <div class="grid-2">
        ${tile('aPTT', 'Clotting time in seconds. Influenced by UFH as well as other coagulation factors, lupus anticoagulant, inflammation and reagent differences. Use the local therapeutic range.')}
        ${tile('Heparin-calibrated anti-Xa', 'Lab estimates inhibition of added Xa by the anticoagulant in the sample. Common full-intensity UFH target: 0.3–0.7 IU/mL; it is not a percentage or a direct measurement of the patient’s factor X level.')}
      </div>
      <h3 class="hep-h3" style="margin-top:1.15rem;">Every adjustment follows a cycle</h3>
      <div class="hep-steps">
        <span>Start / change dose</span><b>&rarr;</b>
        <span>Check at ~6 hours</span><b>&rarr;</b>
        <span>Compare with ordered target</span><b>&rarr;</b>
        <span>Act per nomogram &amp; repeat</span>
      </div>
      <div style="overflow-x:auto;">
        <table class="ehr-labs">
          <thead><tr><th>Result (example full intensity)</th><th>Action</th></tr></thead>
          <tbody>
            <tr><td class="mono lab-low">0.18 IU/mL</td><td>Check infusion and sample; increase per ordered nomogram, re-bolus only if authorized.</td></tr>
            <tr><td class="mono lab-normal">0.52 IU/mL</td><td>Within range: maintain rate if clinical situation stable.</td></tr>
            <tr><td class="mono lab-high">1.05 IU/mL</td><td>Follow critical/high result protocol (often hold/reduce); assess bleeding and contact team as required.</td></tr>
          </tbody>
        </table>
      </div>
      <p class="hep-p">Once stable at the ordered goal, many protocols move to daily checks. Draw from an appropriate uncontaminated site, avoiding a heparin-infusing lumen; follow local collection policy. Document sample time, rate changes, pauses and pump history.</p>
      ${alertBox('Never titrate to an unverified lab, invent a target, adjust from the wrong assay or give a catch-up bolus for an interrupted drip without the order set.')}
      ${refs([0, 10])}
    `,
    quiz: [
      {
        stem: 'Anti-Xa is 0.52 IU/mL, goal 0.3–0.7, no bleeding. Next step?',
        opts: ['Increase', 'Hold indefinitely', 'Maintain ordered rate', 'Give protamine'],
        correct: 2,
        conceptTag: 'heparin-monitoring',
        why: 'The value is therapeutic for this ordered range; follow monitoring schedule.'
      },
      {
        stem: 'Blood was drawn from the line delivering heparin and anti-Xa is unexpectedly high. What is important?',
        opts: [
          'Ignore result',
          'Assess patient, follow high-result safety protocol, obtain uncontaminated repeat sample',
          'Give a bolus',
          'Switch to warfarin immediately'
        ],
        correct: 1,
        conceptTag: 'heparin-monitoring',
        why: 'Line contamination can cause misleading results. Address safety first and verify the sample.'
      }
    ]
  },
  {
    id: 'hep-4',
    title: 'Discordant labs & DOAC transitions',
    time: '6 min',
    desc: 'When the numbers disagree, know which assumptions to question.',
    bodyHtml: `
      <h3 class="hep-h3">Two different forms of resistance</h3>
      <div style="overflow-x:auto;">
        <table class="ehr-labs">
          <thead><tr><th>Feature</th><th>Pseudo-resistance</th><th>Possible true resistance</th></tr></thead>
          <tbody>
            <tr><td><strong>aPTT</strong></td><td class="mono lab-low">Low</td><td class="mono lab-low">Low</td></tr>
            <tr><td><strong>Anti-Xa</strong></td><td class="mono lab-normal">Therapeutic</td><td class="mono lab-low">Low despite increasing dose</td></tr>
            <tr><td><strong>Why?</strong></td><td>High factor VIII or fibrinogen during inflammation can shorten aPTT</td><td>Delivery/dose problems, binding proteins or reduced antithrombin</td></tr>
            <tr><td><strong>What to do?</strong></td><td>In appropriate context, use anti-Xa without escalating based on aPTT alone</td><td>Verify weight, pump, sampling; consult pharmacy/hematology if persistent</td></tr>
          </tbody>
        </table>
      </div>
      <p class="hep-p">Factor VIII and antithrombin activity are <strong>not routine heparin labs</strong>. Antithrombin testing may help in persistent true resistance; results depend on illness and whether the anti-Xa assay adds antithrombin.</p>
      <h3 class="hep-h3" style="margin-top:1.1rem;">Apixaban to UFH: a special pitfall</h3>
      <p class="hep-p">Recent apixaban or rivaroxaban can elevate the heparin-calibrated anti-Xa even before any heparin is given. Kidney injury may prolong residual exposure. Confirm last dose and renal function; use your transition protocol (often aPTT initially, no loading bolus and timing based on clearance and bleeding risk). A normal aPTT does not rule out residual apixaban. A drug-specific level may help if available.</p>
      ${key('Do not treat a falsely high heparin anti-Xa as proof of excess UFH. Do not chase a falsely low aPTT. Verify the cause first.')}
      ${refs([1, 5, 6, 10])}
    `,
    quiz: [
      {
        stem: 'Sepsis, UFH, aPTT 38 sec, anti-Xa 0.52 IU/mL, ordered goal 0.3–0.7; no DOAC exposure. Appropriate next step?',
        opts: [
          'Increase infusion to reach aPTT target',
          'Use anti-Xa and maintain dose after validating the result',
          'Give antithrombin automatically',
          'Reverse immediately'
        ],
        correct: 1,
        conceptTag: 'heparin-monitoring',
        why: 'Inflammation may shorten aPTT (high FVIII/fibrinogen pseudo-resistance). A reliable therapeutic anti-Xa supports maintaining the dose.'
      },
      {
        stem: 'AKI, last apixaban 12 hours ago, anti-Xa 1.15 before UFH. Most likely reason?',
        opts: ['Factor VIII deficiency', 'Residual apixaban', 'Heparin overdose', 'HIT'],
        correct: 1,
        conceptTag: 'doac-reversal',
        why: 'Apixaban inhibits Xa directly and interferes with the heparin-calibrated anti-Xa assay; use a DOAC-to-UFH transition protocol.'
      }
    ]
  },
  {
    id: 'hep-5',
    title: 'Holding for procedures',
    time: '4 min',
    desc: 'Endoscopy, timing, communication and safe resumption.',
    bodyHtml: `
      <h3 class="hep-h3">Scheduled versus urgent</h3>
      <div class="grid-2">
        ${tile('Elective procedure', 'When interruption is needed, therapeutic IV UFH is commonly stopped 4–6 hours beforehand. Some low-risk diagnostic procedures may not require interruption; confirm with proceduralist.')}
        ${tile('Emergency procedure', 'If delay is unsafe and anticoagulation must be neutralized, discuss protamine. With life-threatening bleeding, stop UFH, resuscitate, reverse when indicated and arrange source control.')}
      </div>
      <h3 class="hep-h3" style="margin-top:1.15rem;">Example: EGD at 10 AM</h3>
      <div class="hep-steps">
        <span>6 AM: hold if ordered</span><b>&rarr;</b>
        <span>Confirm clearance / labs if indicated</span><b>&rarr;</b>
        <span>EGD</span><b>&rarr;</b>
        <span>Confirm restart plan</span>
      </div>
      <p class="hep-p">Communicate the exact stop time, indication, last assay, any bolus, planned procedure and bleeding risk. After the procedure, restart timing depends on hemostasis, procedural risk and clot risk. The proceduralist and primary team should agree on timing and whether a bolus is appropriate. Do not automatically restart at full rate after high-risk interventions.</p>
      ${key('Protamine is not a routine scheduling shortcut. Avoid prolonging interruption unnecessarily in high thrombotic risk patients.')}
      ${refs([2, 4])}
    `,
    quiz: [
      {
        stem: 'Stable patient on IV UFH needs planned EGD with intervention tomorrow. Most appropriate approach?',
        opts: [
          'Give protamine routinely',
          'Coordinate a 4–6 hour hold if required and confirm procedural plan',
          'Stop for 3 days',
          'Continue infusion regardless of procedure'
        ],
        correct: 1,
        conceptTag: 'heparin-dosing',
        why: 'UFH clears relatively quickly (half-life ~60–90 min). Routine reversal adds risk without benefit when a 4–6h interruption is sufficient.'
      },
      {
        stem: 'After high-risk polypectomy, when should UFH restart?',
        opts: [
          'Always immediately',
          'Always after exactly six hours',
          'After team confirms hemostasis and balances bleeding/clot risk',
          'Never restart'
        ],
        correct: 2,
        conceptTag: 'heparin-dosing',
        why: 'Resumption depends on endoscopic findings, thrombotic indication and procedure-specific plan.'
      }
    ]
  },
  {
    id: 'hep-6',
    title: 'Bleeding & protamine',
    time: '6 min',
    desc: 'Emergency management and the correct reversal calculation.',
    calculator: 'reverseCalc',
    bodyHtml: `
      <h3 class="hep-h3">Major bleeding is a clinical emergency</h3>
      <p class="hep-p">Stop UFH; call the provider/rapid response, assess airway and perfusion, obtain CBC/coagulation tests and type and cross as indicated, and initiate resuscitation and definitive bleeding control. Therapeutic anti-Xa does not exclude serious bleeding. Minor bleeding or an isolated high level generally does not require protamine.</p>
      <h3 class="hep-h3">How much protamine?</h3>
      <div class="callout callout-success" style="margin:0.85rem 0;">
        <strong>Example immediate reversal formula:</strong> 1 mg protamine per 100 units of UFH delivered in the preceding 2–3 hours, including any relevant bolus. Use local policy (some use time-weighted dosing). Usual maximum initial dose 50 mg. Reduce for time already elapsed.
      </div>
      <div id="hep-calc-slot"></div>
      <p class="hep-p">Slow IV administration, no more than 5 mg/min; monitor for severe hypotension, hypersensitivity and paradoxical anticoagulation from excess protamine. Recheck coagulation and bleeding after reversal per protocol; avoid automatic redosing.</p>
      <div style="overflow-x:auto;">
        <table class="ehr-labs">
          <thead><tr><th>Drug</th><th>Protamine effect</th></tr></thead>
          <tbody>
            <tr><td><strong>UFH</strong></td><td>Effective neutralization</td></tr>
            <tr><td><strong>Enoxaparin</strong></td><td>Partial reversal of anti-Xa activity (~60% maximum); dose depends on mg given &amp; time since injection</td></tr>
            <tr><td><strong>Fondaparinux / DOAC</strong></td><td>Not reversed by protamine</td></tr>
          </tbody>
        </table>
      </div>
      ${alertBox('Do not count the full six hours of heparin. Verify actual administered units from the MAR and pump, elapsed time, and pharmacist-approved dose.')}
      ${refs([2, 7, 8, 9])}
    `,
    quiz: [
      {
        stem: 'UFH 1500 units/hr for many hours, stopped just now for life-threatening bleeding. Local protocol uses previous 2 hours and 1 mg per 100 U. No recent bolus. Dose?',
        opts: ['15 mg', '30 mg', '90 mg', '150 mg'],
        correct: 1,
        conceptTag: 'heparin-at3',
        why: '1500 × 2 = 3000 units; 3000 / 100 = 30 mg. Verify clinical dose with institutional policy.'
      },
      {
        stem: 'Patient has hemorrhagic shock despite therapeutic anti-Xa. Does the therapeutic result exclude reversal?',
        opts: ['Yes', 'No, clinical severity governs reversal', 'Only if INR >2', 'Only if platelets <50,000'],
        correct: 1,
        conceptTag: 'heparin-at3',
        why: 'Life-threatening bleeding can occur at therapeutic levels. Stop UFH, resuscitate, consider indicated reversal and control the source.'
      }
    ]
  },
  {
    id: 'hep-7',
    title: 'HIT & escalation',
    time: '5 min',
    desc: 'Spot the red flags and learn when to stop heparin.',
    bodyHtml: `
      <h3 class="hep-h3">Heparin-induced thrombocytopenia (HIT)</h3>
      <p class="hep-p">Immune HIT occurs when antibodies against PF4–heparin complexes activate platelets. Despite falling platelets, thrombosis is the major concern.</p>
      <div class="grid-2">
        ${tile('Think HIT', 'Platelets drop >50% from the peak (even if above 150,000), often days 5–10; new thrombosis or injection-site necrosis.')}
        ${tile('Do not wait blindly', 'Use the 4Ts score: thrombocytopenia, timing, thrombosis and other explanations. Low 0–3; intermediate 4–5; high 6–8.')}
      </div>
      <p class="hep-p" style="margin-top:0.9rem;">Intermediate/high suspicion: stop all heparin, including flushes; urgently notify team, assess indication and bleeding risk, order PF4–heparin immunoassay and initiate appropriate non-heparin anticoagulation. Confirm with functional assay (e.g., SRA) as indicated. Avoid substituting LMWH. Low 4Ts usually does not warrant HIT testing or empiric therapy.</p>
      <p class="hep-p">Argatroban (hepatic clearance) and bivalirudin are IV alternatives; selected stable patients may use other non-heparin drugs under specialist guidance. Intensity depends on thrombosis and bleeding risk.</p>
      ${key('New clot + platelet fall on heparin is not simply a reason to increase the drip.')}
      ${refs([3])}
    `,
    quiz: [
      {
        stem: 'Day 7 of heparin: platelets fall 260k → 85k, new PE, no alternative explanation. Immediate priority?',
        opts: [
          'Increase heparin',
          'Switch to enoxaparin',
          'Stop all heparin, urgently start suitable non-heparin treatment and send HIT testing',
          'Wait for antibody test while continuing heparin'
        ],
        correct: 2,
        conceptTag: 'hit-management',
        why: 'High clinical suspicion: stop all heparin exposure (including flushes!) and start non-heparin anticoagulation pending testing.'
      },
      {
        stem: 'Which factor is especially useful for distinguishing immune HIT from other causes?',
        opts: ['A single platelet count alone', 'The 4Ts clinical probability score', 'INR only', 'Hemoglobin alone'],
        correct: 1,
        conceptTag: 'hit-management',
        why: 'The timing, magnitude (>50% drop), thrombosis and alternative explanations matter together.'
      }
    ]
  }
];

export const HEPARIN_QUICK_REFERENCE_SECTIONS = [
  {
    heading: 'Before starting',
    text: 'Indication, actual dosing weight, bleeding/thrombotic risk, recent anticoagulant/last dose, CBC, coagulation baseline, infusion concentration, ordered assay/target, bolus and re-bolus instructions.'
  },
  {
    heading: 'During the drip',
    text: 'Typical full-intensity anti-Xa goal 0.3–0.7 IU/mL; ordered goal governs. Check about six hours after start or rate change unless protocol says otherwise. Check CBC/platelets at ordered intervals; assess bleeding, new thrombosis and interruptions. Use clean samples. Never independently mix nomograms or assays.'
  },
  {
    heading: 'If the result is unexpected',
    text: 'Assess patient first. Verify pump, dosing weight, line, draw site, bolus, timing, and anticoagulant history. Low aPTT + therapeutic anti-Xa during inflammation may be pseudo-resistance. High anti-Xa before UFH may reflect residual apixaban. Escalate persistent discrepancies to pharmacy/provider.'
  },
  {
    heading: 'Procedures & reversal',
    text: 'When required, stop IV UFH 4–6 h before a procedure; coordinate restart. For major bleeding, stop UFH, urgently escalate and consider protamine: 1 mg per 100 U in previous 2–3 h (local policy and elapsed time govern; usual initial max 50 mg, slow IV ≤5 mg/min). Do not count six hours. Reassess clinical bleeding and coagulation.'
  },
  {
    heading: 'HIT red flags',
    text: 'Platelets drop >50%, usually days 5–10; new thrombosis. Calculate 4Ts; if intermediate/high suspicion, stop all heparin including flushes and urgently coordinate testing and appropriate non-heparin anticoagulant.'
  }
];

export const HEPARIN_HANDOFF_SIX = [
  'Indication and clot/bleeding risk.',
  'Current rate (units/kg/hr and units/hr), dosing weight and concentration.',
  'Last bolus or pause; reason and time.',
  'Last valid assay, target, result and time.',
  'Next lab draw and authorized titration plan.',
  'Bleeding, platelet change, procedure plan and who has been notified.'
];
