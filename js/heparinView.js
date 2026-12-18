import {
  HEPARIN_LESSONS,
  HEPARIN_REFS,
  HEPARIN_QUICK_REFERENCE_SECTIONS,
  HEPARIN_HANDOFF_SIX
} from './data/heparin.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderStartCalculator(calc) {
  const w = Number(calc.weight);
  const ok = Number.isFinite(w) && w >= 20 && w <= 250;
  const loading = ok ? (calc.includeBolus === 'yes' ? Math.min(w * 80, 10000).toLocaleString() : '0') : '—';
  const infusion = ok ? (w * 18).toLocaleString() : '—';
  const capped = ok && calc.includeBolus === 'yes' && w * 80 > 10000;

  return `
    <div class="hep-calc-box">
      <div style="display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.35rem;">
        <h4 style="margin:0; font-size:0.98rem;">Practice Calculator: Example 80/18 VTE Order Set</h4>
        <span class="badge badge-common">Interactive</span>
      </div>
      <p style="margin:0 0 0.85rem; font-size:0.8rem; color:var(--text-muted);">
        Teaching example only: 80 U/kg bolus (max 10,000 U) and 18 U/kg/hr infusion. Not a prescription.
      </p>
      <div class="grid-2" style="margin-bottom:0.85rem;">
        <div>
          <label class="hep-label" for="hep-calc-weight">Dosing Weight (kg, 20–250)</label>
          <input id="hep-calc-weight" class="search-input mono" type="number" min="20" max="250" value="${esc(calc.weight)}" />
        </div>
        <div>
          <label class="hep-label" for="hep-calc-bolus">Bolus Decision</label>
          <select id="hep-calc-bolus" class="search-input">
            <option value="yes" ${calc.includeBolus === 'yes' ? 'selected' : ''}>Include initial bolus (80 U/kg)</option>
            <option value="no" ${calc.includeBolus === 'no' ? 'selected' : ''}>Omit initial bolus</option>
          </select>
        </div>
      </div>
      <div class="grid-2">
        <div class="hep-result-card">
          <div class="hep-result-num mono" id="hep-out-loading">${loading}</div>
          <div style="font-size:0.8rem; color:var(--text-muted);">Loading dose (Units)${capped ? ' · 10,000 U cap applied' : ''}</div>
        </div>
        <div class="hep-result-card">
          <div class="hep-result-num mono" id="hep-out-infusion">${infusion}</div>
          <div style="font-size:0.8rem; color:var(--text-muted);">Initial infusion rate (Units/hr)</div>
        </div>
      </div>
    </div>
  `;
}

function renderReverseCalculator(calc) {
  const r = Number(calc.rate);
  const b = Number(calc.recentBolus);
  const h = Number(calc.windowHours);
  const ok = Number.isFinite(r) && Number.isFinite(b) && r >= 0 && r <= 10000 && b >= 0 && b <= 20000;
  const totalUnits = ok ? r * h + b : 0;
  const protamineMg = ok ? Math.min(totalUnits / 100, 50).toFixed(1) : '—';
  const note = ok
    ? `${totalUnits > 5000 ? '50 mg initial cap applied. ' : ''}Verify actual administered units from pump/MAR and time elapsed since discontinuation.`
    : 'Enter valid non-negative infusion and bolus values.';

  return `
    <div class="hep-calc-box">
      <div style="display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.35rem;">
        <h4 style="margin:0; font-size:0.98rem;">Practice Calculator: UFH Protamine Reversal Math</h4>
        <span class="badge badge-extrinsic">Interactive</span>
      </div>
      <p style="margin:0 0 0.85rem; font-size:0.8rem; color:var(--text-muted);">
        Simulates immediate reversal after stopping a constant-rate infusion (1 mg per 100 U over preceding 2–3 h, initial cap 50 mg). Educational example only.
      </p>
      <div class="grid-3" style="margin-bottom:0.85rem;">
        <div>
          <label class="hep-label" for="hep-rev-rate">Infusion Rate (U/hr)</label>
          <input id="hep-rev-rate" class="search-input mono" type="number" min="0" max="10000" value="${esc(calc.rate)}" />
        </div>
        <div>
          <label class="hep-label" for="hep-rev-window">Preceding Window</label>
          <select id="hep-rev-window" class="search-input">
            <option value="2" ${Number(calc.windowHours) === 2 ? 'selected' : ''}>Last 2 hours</option>
            <option value="3" ${Number(calc.windowHours) === 3 ? 'selected' : ''}>Last 3 hours</option>
          </select>
        </div>
        <div>
          <label class="hep-label" for="hep-rev-bolus">Recent Extra Bolus (U)</label>
          <input id="hep-rev-bolus" class="search-input mono" type="number" min="0" max="20000" value="${esc(calc.recentBolus)}" />
        </div>
      </div>
      <div class="grid-2">
        <div class="hep-result-card">
          <div class="hep-result-num mono" id="hep-out-total-u">${ok ? totalUnits.toLocaleString() : '—'}</div>
          <div style="font-size:0.8rem; color:var(--text-muted);">Active recent UFH (Units)</div>
        </div>
        <div class="hep-result-card">
          <div class="hep-result-num mono" id="hep-out-protamine">${protamineMg}</div>
          <div style="font-size:0.8rem; color:var(--text-muted);">Example initial Protamine dose (mg, slow IV &le;5 mg/min)</div>
        </div>
      </div>
      <p id="hep-out-note" style="margin:0.55rem 0 0; font-size:0.79rem; color:var(--text-muted);">${esc(note)}</p>
    </div>
  `;
}

export function renderHeparinView(hepUi, completedMap = {}) {
  const { page, answers, startCalc, reverseCalc } = hepUi;
  const doneCount = HEPARIN_LESSONS.filter((_, idx) => Boolean(completedMap[idx])).length;
  const pct = Math.round((doneCount / HEPARIN_LESSONS.length) * 100);

  const sidebarHtml = `
    <aside class="hep-sidebar no-print">
      <div class="card" style="padding:1rem;">
        <div style="font-size:0.74rem; font-weight:800; letter-spacing:0.08em; text-transform:uppercase; color:var(--accent);">
          Heparin Drips Lab
        </div>
        <div style="display:flex; justify-content:space-between; align-items:baseline; margin:0.3rem 0 0.45rem;">
          <span style="font-size:0.84rem; color:var(--text-muted);">${doneCount} of ${HEPARIN_LESSONS.length} lessons completed</span>
          <span class="mono" style="font-size:0.8rem; font-weight:700;">${pct}%</span>
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-fill" style="width:${pct}%;"></div>
        </div>

        <nav class="hep-nav" aria-label="Heparin Drips Lessons">
          <button type="button" class="hep-nav-btn ${page === -1 ? 'active' : ''}" data-action="hep-goto" data-page="-1">
            <span class="hep-num">&⌂;</span>
            <span>Course Overview</span>
          </button>
          ${HEPARIN_LESSONS.map((l, idx) => {
            const isDone = Boolean(completedMap[idx]);
            return `
              <button type="button" class="hep-nav-btn ${page === idx ? 'active' : ''} ${isDone ? 'done' : ''}"
                data-action="hep-goto" data-page="${idx}">
                <span class="hep-num">${isDone ? '✓' : idx + 1}</span>
                <span>${esc(l.title)}</span>
              </button>
            `;
          }).join('')}
          <button type="button" class="hep-nav-btn ${page === 7 ? 'active' : ''}" data-action="hep-goto" data-page="7">
            <span class="hep-num">📋</span>
            <span>Bedside Quick Reference</span>
          </button>
        </nav>

        <p style="font-size:0.76rem; color:var(--text-muted); line-height:1.45; margin:0.75rem 0;">
          Education only. Follow your facility’s approved orders, nomograms and escalation policies.
        </p>
        <button type="button" class="btn btn-sm" style="width:100%;" data-action="hep-reset">
          Reset Heparin Lab Progress
        </button>
      </div>
    </aside>
  `;

  let mainBodyHtml = '';

  if (page === -1) {
    const nextUnfinished = HEPARIN_LESSONS.findIndex((_, i) => !completedMap[i]);
    const resumeIdx = nextUnfinished < 0 ? 0 : nextUnfinished;

    mainBodyHtml = `
      <div class="hep-hero">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <div style="font-size:0.75rem; font-weight:800; letter-spacing:0.1em; text-transform:uppercase; color:var(--accent);">
              Bedside Learning Lab &middot; Nursing &amp; Medicine
            </div>
            <h2 style="margin:0.35rem 0 0.45rem; font-size:1.75rem; line-height:1.18; letter-spacing:-0.02em;">
              Understand the Heparin Drip.<br/>Make Safer Bedside Decisions.
            </h2>
            <p style="margin:0; font-size:0.95rem; color:var(--text-muted); max-width:640px;">
              From Factor Xa to the infusion pump: initiation boluses, anti-Xa vs. aPTT discordance, DOAC transitions, procedural holds, protamine reversal math, and 4Ts HIT escalation.
            </p>
          </div>
          <button type="button" class="btn btn-sm" data-action="hep-goto" data-page="7">📋 Quick Reference</button>
        </div>
        <div style="margin-top:0.85rem; font-size:0.82rem; color:var(--text-muted); font-weight:600;">
          7 lessons &middot; ~36 minutes &middot; 14 practice questions &middot; 2 live dosing calculators
        </div>
        <div style="margin-top:1rem; display:flex; flex-wrap:wrap; gap:0.6rem;">
          <button type="button" class="btn btn-accent" data-action="hep-goto" data-page="${resumeIdx}">
            ${doneCount > 0 ? `Resume Lesson ${resumeIdx + 1} →` : 'Start Heparin Mini-Course →'}
          </button>
          <button type="button" class="btn" data-action="hep-goto" data-page="7">
            Open Printable Bedside Reference
          </button>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:1.15rem;">
        ${HEPARIN_LESSONS.map((l, idx) => {
          const isDone = Boolean(completedMap[idx]);
          return `
            <div class="card" style="display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.45rem;">
                  <span class="badge ${isDone ? 'badge-success' : 'badge-common'}">
                    ${isDone ? '✓ Completed' : `Lesson ${idx + 1}`} &middot; ${esc(l.time)}
                  </span>
                  ${l.calculator ? `<span class="badge badge-extrinsic">Calculator</span>` : ''}
                </div>
                <h3 style="margin:0 0 0.3rem; font-size:1.02rem;">${esc(l.title)}</h3>
                <p style="margin:0; font-size:0.85rem; color:var(--text-muted);">${esc(l.desc)}</p>
              </div>
              <div style="margin-top:0.85rem;">
                <button type="button" class="btn btn-sm ${isDone ? '' : 'btn-accent'}" data-action="hep-goto" data-page="${idx}">
                  ${isDone ? 'Review Lesson' : 'Open Lesson →'}
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="card">
        <h3 style="margin:0 0 0.35rem; font-size:1.02rem;">Learning Goals</h3>
        <p style="margin:0; font-size:0.86rem; color:var(--text-muted); line-height:1.55;">
          Explain why unfractionated heparin works via antithrombin; independently verify weight-based bolus/infusion orders and interpret anti-Xa vs. aPTT assays (including inflammatory pseudo-resistance and apixaban interference); recognize when to hold, escalate for HIT, or reverse with protamine; and communicate a 6-point safety plan at handoff. Any missed practice questions automatically sync with your HemeWard <strong>Difficult Concepts Queue</strong>.
        </p>
      </div>
    `;
  } else if (page === 7) {
    mainBodyHtml = `
      <div class="card hep-printable">
        <div class="no-print" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.6rem; margin-bottom:1rem; padding-bottom:0.85rem; border-bottom:1px solid var(--border);">
          <div>
            <span class="badge badge-common">Keep at the Bedside</span>
            <h2 style="margin:0.3rem 0 0; font-size:1.4rem;">IV Heparin Drip — Quick Reference &amp; Handoff</h2>
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-sm btn-accent" data-action="hep-print">🖨 Print Reference</button>
            <button type="button" class="btn btn-sm" data-action="hep-goto" data-page="-1">&larr; Course Overview</button>
          </div>
        </div>

        ${HEPARIN_QUICK_REFERENCE_SECTIONS.map(
          (sec) => `
          <div style="margin-bottom:1rem;">
            <h3 style="margin:0 0 0.25rem; font-size:1rem; color:var(--accent);">${esc(sec.heading)}</h3>
            <p style="margin:0; font-size:0.88rem; line-height:1.58;">${esc(sec.text)}</p>
          </div>
        `
        ).join('')}

        <div style="margin:1.15rem 0; padding:0.95rem 1.1rem; border-radius:var(--radius-sm); background:var(--bg-elevated); border:1px solid var(--border);">
          <h3 style="margin:0 0 0.45rem; font-size:1rem;">Handoff: Say These Six Things</h3>
          <ol style="margin:0; padding-left:1.3rem; font-size:0.87rem; line-height:1.6;">
            ${HEPARIN_HANDOFF_SIX.map((item) => `<li>${esc(item)}</li>`).join('')}
          </ol>
        </div>

        <div>
          <h3 style="margin:0 0 0.45rem; font-size:0.98rem;">Guideline &amp; Primary References</h3>
          <ul style="margin:0; padding-left:1.25rem; font-size:0.83rem; line-height:1.65;">
            ${HEPARIN_REFS.map(
              ([label, url]) =>
                `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">${esc(label)}</a></li>`
            ).join('')}
          </ul>
        </div>
      </div>
    `;
  } else {
    const lesson = HEPARIN_LESSONS[page];
    const bodyWithCalc = lesson.calculator === 'startCalc'
      ? lesson.bodyHtml.replace('<div id="hep-calc-slot"></div>', renderStartCalculator(startCalc))
      : lesson.calculator === 'reverseCalc'
      ? lesson.bodyHtml.replace('<div id="hep-calc-slot"></div>', renderReverseCalculator(reverseCalc))
      : lesson.bodyHtml;

    const allCorrect =
      Boolean(completedMap[page]) ||
      lesson.quiz.every((qItem, qIdx) => answers[`${page}-${qIdx}`] === qItem.correct);

    mainBodyHtml = `
      <div class="card" style="margin-bottom:1rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.35rem;">
          <span class="badge badge-common">Lesson ${page + 1} of ${HEPARIN_LESSONS.length} &middot; ${esc(lesson.time)}</span>
          <button type="button" class="btn btn-sm" data-action="hep-goto" data-page="7">📋 Quick Reference</button>
        </div>
        <h2 style="margin:0.2rem 0 0.25rem; font-size:1.45rem;">${esc(lesson.title)}</h2>
        <p style="margin:0 0 1rem; font-size:0.92rem; color:var(--text-muted);">${esc(lesson.desc)}</p>
        <div style="border-top:1px solid var(--border); padding-top:1rem;">
          ${bodyWithCalc}
        </div>
      </div>

      <div class="card" style="margin-bottom:1rem;">
        <h3 style="margin:0 0 0.2rem; font-size:1.08rem;">Check Your Understanding</h3>
        <p style="margin:0 0 0.9rem; font-size:0.82rem; color:var(--text-muted);">
          Choose an answer for immediate feedback. Retry missed questions until correct to unlock the next lesson.
        </p>

        <div style="display:flex; flex-direction:column; gap:1.1rem;">
          ${lesson.quiz
            .map((qItem, qIdx) => {
              const key = `${page}-${qIdx}`;
              const chosen = answers[key];
              const isSolved = chosen === qItem.correct;
              return `
                <div style="background:var(--bg-elevated); border:1px solid var(--border); border-radius:var(--radius-sm); padding:0.95rem;">
                  <div style="font-weight:700; font-size:0.92rem;">Question ${qIdx + 1}: ${esc(qItem.stem)}</div>
                  <div class="choice-list">
                    ${qItem.opts
                      .map((opt, oIdx) => {
                        let cls = 'choice-btn';
                        if (chosen === oIdx) {
                          cls += oIdx === qItem.correct ? ' correct' : ' wrong';
                        }
                        return `
                          <button type="button" class="${cls}" ${isSolved ? 'disabled' : ''}
                            data-action="hep-answer" data-lesson="${page}" data-q="${qIdx}" data-opt="${oIdx}">
                            <span class="choice-letter">${String.fromCharCode(65 + oIdx)}</span>
                            <span>${esc(opt)}</span>
                          </button>
                        `;
                      })
                      .join('')}
                  </div>
                  ${
                    chosen !== undefined
                      ? `
                      <div class="callout ${isSolved ? 'callout-success' : 'callout-danger'}" style="margin-top:0.75rem; font-size:0.85rem;">
                        <strong>${isSolved ? '✓ Correct:' : '✗ Not quite (queued for spaced repetition — try again):'}</strong>
                        ${esc(qItem.why)}
                      </div>
                    `
                      : ''
                  }
                </div>
              `;
            })
            .join('')}
        </div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
        <button type="button" class="btn" data-action="hep-goto" data-page="${page - 1}">
          &larr; ${page === 0 ? 'Course Overview' : 'Previous Lesson'}
        </button>
        <button type="button" class="btn btn-accent" ${allCorrect ? '' : 'disabled'}
          data-action="hep-complete-next" data-lesson="${page}">
          ${page === HEPARIN_LESSONS.length - 1 ? 'Complete & View Bedside Reference →' : 'Complete & Continue →'}
        </button>
      </div>
    `;
  }

  // replace `&⌂;` placeholder safely with house icon
  const finalSidebar = sidebarHtml.replace('&⌂;', '⌂');

  return `
    <div class="hep-shell">
      ${finalSidebar}
      <div class="hep-main">${mainBodyHtml}</div>
    </div>
  `;
}
