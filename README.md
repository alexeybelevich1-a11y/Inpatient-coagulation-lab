# HemeWard — Inpatient Coagulation & Bleeding Disorders Course (PWA)

An offline-ready **Progressive Web Application** tailored for **practicing hospitalists** to master clotting factors, coagulation lab interpretation, acute inpatient bleeding disorders, and emergency reversal regimens.

## Key Features

- **Adaptive Difficult-Concepts Engine:** Automatically captures any factor, mixing-study rule, disorder, or reversal drug missed across clinical cases, checkpoints, or lab drills and routes it into a targeted **Spaced-Repetition Queue**.
- **Interactive Coagulation Cascade Trainer:**
  - **Masked Recall Map:** Flip nodes to verify Roman numerals, half-lives, synthesis sites (hepatocyte vs. endothelial), associated bleeding disorders, and inpatient treatments, with pathway/product filters (`PT/INR`, `aPTT`, `Vit K / 4F-PCC`, `Cryoprecipitate`, `Endothelial`, `Normal-Lab Bleeder`).
  - **10-Factor Slot-Match Sprint:** Active-recall quiz matching clues to exact cascade positions.
  - **Kinetics & Auxiliary Proteins:** Visual half-life comparison (`Factor VII` 4–6h vs. `Factor II` 60–72h vs. `Factor XIII` 9–12d) plus `vWF`, `Protein C & S`, and `Antithrombin III`.
- **Hemostasis, Step by Step:** Interactive physiology tutor (tab 2, also standalone at `hemostasis/index.html`). An animated vessel walks through 11 steps (healthy endothelium → injury → vWF adhesion → platelet activation and aggregation → TF/VIIa initiation → amplification → propagation → fibrin → containment → fibrinolysis), each with a bedside correlate, the drugs and diseases that hit that step, and an "ask yourself" question. Also includes primary vs. secondary bleeding patterns, a coagulation cascade with test/drug/disease lenses (`PT/INR`, `aPTT`, warfarin, UFH, LMWH, fondaparinux, DOACs, DTIs, cirrhosis, DIC), a PT/aPTT/platelet pattern decoder, an antithrombotic drug map, 8 one-at-a-time bedside cases, and pearls. Follows the app's light/dark theme and works offline.
- **Heparin Drips Bedside Learning Lab:** 7-lesson mini-course for physicians, nurses, and pharmacists covering UFH mechanism, weight-based initiation (`80/18` VTE calculator), anti-Xa vs. aPTT monitoring, inflammatory pseudo-resistance vs. true AT-III resistance, apixaban-to-UFH transition interference, 4–6h procedural holds, protamine reversal math calculator, 4Ts HIT escalation, and a printable Bedside Quick Reference & 6-point handoff checklist.
- **12 Multi-Stage Clinical Cases (36 Progressive Decisions):** Unfolding hospital consults covering Factor XII pre-op aPTT >90s, Acquired Hemophilia A (0h vs. 2h 37°C mixing study trap), Decompensated Cirrhosis vs. Acute Septic DIC, Factor XIII normal-lab post-op hematoma, vWD DDAVP hyponatremia/tachyphylaxis & Type 2B trap, Warfarin ICH 6-hour rebound & HIT caveats, Lupus Anticoagulant PE monitoring, AL Amyloidosis Factor X adsorption, Uremic bleeding, Apixaban vs. Dabigatran AKI reversal, and Brodifacoum superwarfarin toxicity.
- **SM-2 Active Recall Flashcard Deck:** 40 high-yield hospitalist cards with keyboard shortcuts (`Space` to reveal, `1`/`2`/`3` to self-grade) and immediate 3-card re-queuing for difficult concepts.
- **Bedside Coag Lab Decoder & Reversal Matrix:** Interactive PT/aPTT/Mixing-Study diagnostic simulator, Random Lab Panel Quizzer, and searchable self-testing reference tables.
- **100% Offline Progressive Web App:** Zero external runtime dependencies, installable on iOS, Android, macOS, and Windows via Service Worker (`sw.js`) and Web App Manifest (`manifest.webmanifest`).

## Run Locally

Serve the repository root with any static HTTP server:

```bash
npx serve .
# or: python -m http.server 8080
```
