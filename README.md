# HemeWard — Inpatient Coagulation & Bleeding Disorders Course (PWA)

An offline-ready **Progressive Web Application** tailored for **practicing hospitalists** to master clotting factors, coagulation lab interpretation, acute inpatient bleeding disorders, and emergency reversal regimens.

## How It's Organized

Five tabs, from learning to practice to lookup:

- **Learn** — a "start here" path that also shows your progress:
  1. **Hemostasis:** an animated vessel walks through 11 steps from healthy endothelium to fibrinolysis. Each step comes with its bedside correlate, the drugs and diseases that act on it, and a self-check question. Also covers primary vs. secondary bleeding patterns, a drug map and pearls. Also available full screen at `hemostasis/index.html`.
  2. **Backbone:** the one-page cascade sheet, with highlights (thrombin burst, warfarin, cryo, PCC, FFP) and lenses for tests, drugs and diseases (PT/INR, aPTT, heparin, LMWH/fondaparinux, DOACs, thrombin inhibitors, cirrhosis, DIC). Collapsible sections cover blood products, transfusion thresholds and memory hooks. Modes: blank-sheet recall, a 7-step builder and half-lives.
  3. **Modules:** five short modules, each with pearls and a 3-question checkpoint.
- **Heparin Drips** — a 7-lesson course on UFH: dosing, monitoring, DOAC transitions, procedural holds, protamine, HIT. Includes two practice calculators and a printable bedside reference.
- **Cases** — 14 inpatient cases that unfold in stages. Each links to the matching step of the Hemostasis walkthrough.
- **Recall** — spaced-repetition flashcards, a 10-factor cascade sprint and lab-panel questions.
- **Reference** — a PT/aPTT/mixing-study decoder and a searchable table of disorders and reversal agents.

Anything you miss in a checkpoint, case or recall drill is added to a weak-spot queue for spaced repetition. The app works fully offline (Service Worker plus Web App Manifest) and can be installed on iOS, Android, macOS and Windows.

## Run Locally

Serve the repository root with any static HTTP server:

```bash
npx serve .
# or: python -m http.server 8080
```
