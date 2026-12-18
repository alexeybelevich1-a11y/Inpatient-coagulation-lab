import { CASCADE_FACTORS, AUXILIARY_FACTORS, MNEMONICS, CONCEPT_LABELS } from './data/factors.js';
import { BACKBONE_SVG_NODES, BACKBONE_SHEET_ITEMS, GUIDED_BACKBONE_STEPS } from './data/backbone.js';
import { HEPARIN_LESSONS } from './data/heparin.js';
import { MODULES } from './data/modules.js';
import { CLINICAL_CASES } from './data/cases.js';
import { FLASHCARDS } from './data/flashcards.js';
import { DISORDER_MATRIX, REVERSAL_AGENTS, RANDOM_LAB_CHALLENGES } from './data/reference.js';
import { CourseState } from './state.js';
import { renderBackboneView } from './backboneView.js';
import { renderHeparinView } from './heparinView.js';
import { renderHemostasisView, wireHemostasisFrame } from './hemostasisView.js';

const state = new CourseState();

// Ephemeral UI View State
const ui = {
  tab: 'backbone',
  expandedModuleId: 'mod-1',

  // Backbone Study Sheet
  backbone: {
    mode: 'blueprint', // 'blueprint' | 'blank' | 'guided' | 'kinetics'
    overlay: 'all',
    selectedNodeId: 'bb-f2a',
    blankRevealed: new Set(),
    blankGrades: {},
    guidedIdx: 0,
    guidedChosen: null,
    activeVideoId: null,
    videosCollapsed: false
  },

  // Heparin Drips Bedside Learning Lab
  heparin: {
    page: -1,
    answers: {},
    startCalc: { weight: 80, includeBolus: 'yes' },
    reverseCalc: { rate: 1500, windowHours: 2, recentBolus: 0 }
  },

  // Cascade Trainer
  cascadeMode: 'map', // 'map' | 'quiz' | 'kinetics'
  cascadeFilter: 'all',
  selectedFactorId: null,
  revealedSet: new Set(),
  cascadeQuizQueue: [],
  cascadeQuizIndex: 0,
  cascadeQuizScore: 0,
  cascadeQuizFeedback: null,

  // Clinical Cases
  caseFilter: 'all',
  activeCaseId: 'case-1',

  // Active Recall Flashcards
  recallFilter: 'due', // 'due' | 'weak' | 'all' | category string
  recallQueue: [],
  recallCurrentId: null,
  recallRevealed: false,
  sessionReviewed: 0,

  // Lab & Reversal
  labMode: 'quiz', // 'quiz' | 'decoder' | 'matrix'
  labQuizIdx: 0,
  labQuizChosen: null,
  decoder: {
    pt: 'normal',
    aptt: 'high',
    mix: 'prolongs_2h',
    phenotype: 'bleeding'
  },
  matrixSearch: '',
  matrixMaskTx: false,
  unmaskedMatrixRows: new Set()
};

let deferredInstallPrompt = null;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(message) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  root.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3200);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.getElementById('meta-theme-color');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#ffffff' : '#0b1220');
  const icon = document.getElementById('theme-icon');
  if (icon) icon.textContent = theme === 'light' ? '🌙' : '☀';
}

function syncHeaderBadges() {
  const summary = state.getMasterySummary();
  const weakEntries = state.getWeakConceptEntries();
  const dueCount = state.getDueCardsCount();

  const masteryEl = document.getElementById('mastery-pill-text');
  if (masteryEl) masteryEl.textContent = `${summary.pct}% Mastered`;

  const weakPill = document.getElementById('weak-spot-pill');
  const weakText = document.getElementById('weak-spot-text');
  if (weakPill && weakText) {
    if (weakEntries.length > 0) {
      weakPill.className = 'status-pill pill-alert';
      weakText.textContent = `${weakEntries.length} Weak Spot${weakEntries.length === 1 ? '' : 's'} — Drill`;
    } else {
      weakPill.className = 'status-pill pill-neutral';
      weakText.textContent = '0 Weak Spots';
    }
  }

  const casesBadge = document.getElementById('cases-nav-badge');
  if (casesBadge) casesBadge.textContent = `${summary.completedCases}/${summary.totalCases}`;

  const hepBadge = document.getElementById('heparin-nav-badge');
  if (hepBadge) hepBadge.textContent = `${summary.completedHeparin}/${summary.totalHeparin}`;

  const recallBadge = document.getElementById('recall-nav-badge');
  if (recallBadge) {
    recallBadge.textContent = weakEntries.length > 0
      ? `${weakEntries.length} Weak`
      : `${dueCount} Due`;
  }

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === ui.tab);
  });
}

function setTab(tab, opts = {}) {
  const valid = ['backbone', 'hemostasis', 'course', 'heparin', 'cascade', 'cases', 'recall', 'lab'];
  ui.tab = valid.includes(tab) ? tab : 'backbone';
  if (opts.recallFilter) {
    ui.recallFilter = opts.recallFilter;
    buildRecallQueue();
  }
  if (opts.cascadeMode) {
    ui.cascadeMode = opts.cascadeMode;
    if (ui.cascadeMode === 'quiz' && ui.cascadeQuizQueue.length === 0) startCascadeQuiz();
  }
  if (opts.backboneMode) {
    ui.backbone.mode = opts.backboneMode;
  }
  if (location.hash !== `#${ui.tab}`) {
    history.replaceState(null, '', `#${ui.tab}`);
  }
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* =========================================================================
   VIEW 1: COURSE & ADAPTIVE WEAK-SPOT RADAR
   ========================================================================= */
function renderCourseView() {
  const summary = state.getMasterySummary();
  const weakEntries = state.getWeakConceptEntries();

  const weakSectionHtml = weakEntries.length > 0
    ? `
      <div class="callout callout-danger" style="margin-bottom: 1.25rem;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem;">
          <div>
            <strong>Targeted Repetition Queue (${weakEntries.length} Difficult Concept${weakEntries.length === 1 ? '' : 's'} Detected)</strong>
            <div style="color:var(--text-muted); font-size:0.84rem; margin-top:0.2rem;">
              Any concept missed in clinical scenarios, lab quizzes, or flashcards is automatically queued here until you nail it cold:
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-top:0.55rem;">
              ${weakEntries
                .map(
                  ([tag, w]) =>
                    `<span class="badge badge-danger">${escapeHtml(CONCEPT_LABELS[tag] || tag)} &middot; Priority ${w}</span>`
                )
                .join('')}
            </div>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-danger-soft" data-action="drill-weak-spots">
              ⚡ Drill Difficult Concepts Now
            </button>
          </div>
        </div>
      </div>
    `
    : `
      <div class="callout" style="margin-bottom: 1.25rem;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem;">
          <div>
            <strong>Adaptive Hospitalist Learning Loop Active</strong>
            <div style="color:var(--text-muted); font-size:0.84rem; margin-top:0.15rem;">
              Test yourself first in the <strong>Cascade Slot Sprint</strong>, <strong>Clinical Cases</strong>, or <strong>Active Recall Deck</strong>. Anything that trips you up will automatically populate your Difficult Concepts Queue for spaced repetition.
            </div>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-accent btn-sm" data-action="go-cascade-quiz">Start Cascade Quiz</button>
            <button type="button" class="btn btn-sm" data-action="go-cases">Open Clinical Cases</button>
          </div>
        </div>
      </div>
    `;

  const statsHtml = `
    <div class="grid-4" style="margin-bottom: 1.4rem;">
      <div class="card">
        <div style="font-size:0.76rem; color:var(--text-muted); font-weight:600;">OVERALL MASTERY</div>
        <div class="mono" style="font-size:1.55rem; font-weight:800; margin:0.2rem 0 0.45rem;">${summary.pct}%</div>
        <div class="progress-track"><div class="progress-fill" style="width:${summary.pct}%"></div></div>
      </div>
      <div class="card card-interactive" data-action="go-cases" role="button" tabindex="0">
        <div style="font-size:0.76rem; color:var(--text-muted); font-weight:600;">CLINICAL CASES SOLVED</div>
        <div class="mono" style="font-size:1.55rem; font-weight:800; margin:0.2rem 0 0.2rem;">${summary.completedCases} / ${summary.totalCases}</div>
        <div style="font-size:0.78rem; color:var(--accent);">36 progressive bedside stages &rarr;</div>
      </div>
      <div class="card card-interactive" data-action="go-recall" role="button" tabindex="0">
        <div style="font-size:0.76rem; color:var(--text-muted); font-weight:600;">ACTIVE RECALL CARDS</div>
        <div class="mono" style="font-size:1.55rem; font-weight:800; margin:0.2rem 0 0.2rem;">${summary.masteredCards} / ${summary.totalCards}</div>
        <div style="font-size:0.78rem; color:var(--accent);">${state.getDueCardsCount()} cards due for review &rarr;</div>
      </div>
      <div class="card card-interactive" data-action="go-heparin" role="button" tabindex="0">
        <div style="font-size:0.76rem; color:var(--text-muted); font-weight:600;">HEPARIN DRIPS LAB</div>
        <div class="mono" style="font-size:1.55rem; font-weight:800; margin:0.2rem 0 0.2rem;">${summary.completedHeparin} / ${summary.totalHeparin}</div>
        <div style="font-size:0.78rem; color:var(--accent);">7 lessons &amp; 2 calculators &rarr;</div>
      </div>
    </div>
  `;

  const modulesHtml = MODULES.map((mod) => {
    const isExpanded = ui.expandedModuleId === mod.id;
    const mState = state.data.moduleScores[mod.id] || { answered: {}, completed: false, score: 0 };

    const bodyHtml = isExpanded
      ? `
        <div style="margin-top:1rem; padding-top:1rem; border-top:1px solid var(--border);">
          <div class="grid-3" style="margin-bottom:1.15rem;">
            ${mod.pearls
              .map(
                (p) => `
              <div style="background:var(--bg-elevated); border:1px solid var(--border); border-radius:var(--radius-sm); padding:0.85rem;">
                <div style="font-weight:700; font-size:0.9rem; margin-bottom:0.35rem; color:var(--accent);">${escapeHtml(p.heading)}</div>
                <div style="font-size:0.84rem; color:var(--text-muted); line-height:1.55;">${escapeHtml(p.text)}</div>
              </div>
            `
              )
              .join('')}
          </div>

          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.65rem;">
            <strong style="font-size:0.92rem;">Active-Recall Checkpoint (${mState.score}/${mod.checkpoint.length} Correct)</strong>
            ${
              Object.keys(mState.answered).length > 0
                ? `<button type="button" class="btn btn-sm" data-action="reset-module" data-mod="${mod.id}">Re-Test Checkpoint</button>`
                : ''
            }
          </div>

          <div style="display:flex; flex-direction:column; gap:0.85rem;">
            ${mod.checkpoint
              .map((item, qIdx) => {
                const chosen = mState.answered[qIdx];
                const answered = chosen !== undefined;
                return `
                <div style="background:var(--bg-elevated); border:1px solid var(--border); border-radius:var(--radius-sm); padding:0.9rem;">
                  <div style="font-weight:600; font-size:0.9rem;">Q${qIdx + 1}. ${escapeHtml(item.q)}</div>
                  <div class="choice-list">
                    ${item.options
                      .map((opt, oIdx) => {
                        let cls = 'choice-btn';
                        if (answered) {
                          if (oIdx === item.correct) cls += ' correct';
                          else if (oIdx === chosen) cls += ' wrong';
                        }
                        return `
                        <button type="button" class="${cls}" ${answered ? 'disabled' : ''}
                          data-action="answer-module-q" data-mod="${mod.id}" data-q="${qIdx}" data-opt="${oIdx}">
                          <span class="choice-letter">${String.fromCharCode(65 + oIdx)}</span>
                          <span>${escapeHtml(opt)}</span>
                        </button>
                      `;
                      })
                      .join('')}
                  </div>
                  ${
                    answered
                      ? `<div class="callout ${chosen === item.correct ? 'callout-success' : 'callout-danger'}" style="margin-top:0.7rem; font-size:0.83rem;">
                           <strong>${chosen === item.correct ? '✓ Correct:' : '✗ Added to Spaced-Repetition Queue:'}</strong> ${escapeHtml(item.explanation)}
                         </div>`
                      : ''
                  }
                </div>
              `;
              })
              .join('')}
          </div>
        </div>
      `
      : '';

    return `
      <div class="card" style="margin-bottom:0.8rem;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; cursor:pointer;"
             data-action="toggle-module" data-mod="${mod.id}">
          <div>
            <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <span class="badge badge-common">Module ${mod.number}</span>
              ${
                mState.completed
                  ? `<span class="badge badge-success">✓ ${mState.score}/${mod.checkpoint.length} Checkpoint</span>`
                  : `<span style="font-size:0.76rem; color:var(--text-muted);">${mod.estimatedMinutes} min</span>`
              }
            </div>
            <h3 style="margin:0.3rem 0 0.1rem; font-size:1.05rem;">${escapeHtml(mod.title)}</h3>
            <div style="font-size:0.83rem; color:var(--text-muted);">${escapeHtml(mod.subtitle)}</div>
          </div>
          <span class="btn btn-sm">${isExpanded ? 'Collapse ▲' : 'Open ▼'}</span>
        </div>
        ${bodyHtml}
      </div>
    `;
  }).join('');

  const mnemonicsHtml = MNEMONICS.map(
    (m) => `
    <div class="card">
      <span class="badge badge-extrinsic" style="margin-bottom:0.45rem;">${escapeHtml(m.tag)}</span>
      <div style="font-weight:700; font-size:0.94rem; margin-bottom:0.3rem;">${escapeHtml(m.title)}</div>
      <div style="font-size:0.84rem; color:var(--text-muted); line-height:1.55;">${escapeHtml(m.body)}</div>
    </div>
  `
  ).join('');

  return `
    ${weakSectionHtml}
    ${statsHtml}

    <div class="section-header">
      <div>
        <h2 class="section-title">Structured Hospitalist Curriculum</h2>
        <p class="section-subtitle">5 concise inpatient modules — read the bedside pearls, then test yourself immediately on the 3-question checkpoint</p>
      </div>
    </div>
    ${modulesHtml}

    <div class="section-header" style="margin-top:2rem;">
      <div>
        <h2 class="section-title">Rapid Memory Hooks (Zero Rote Roman-Numeral Soup)</h2>
        <p class="section-subtitle">Six mental anchors engineered for acute inpatient consults</p>
      </div>
    </div>
    <div class="grid-3">${mnemonicsHtml}</div>
  `;
}

/* =========================================================================
   VIEW 2: INTERACTIVE CASCADE TRAINER (MAP + SLOT SPRINT + KINETICS)
   ========================================================================= */
function startCascadeQuiz() {
  const shuffled = [...CASCADE_FACTORS].sort(() => Math.random() - 0.5);
  ui.cascadeQuizQueue = shuffled.map((f) => f.id);
  ui.cascadeQuizIndex = 0;
  ui.cascadeQuizScore = 0;
  ui.cascadeQuizFeedback = null;
}

function renderCascadeView() {
  const modeTabs = `
    <div class="section-header">
      <div>
        <h2 class="section-title">Interactive Coagulation Cascade Trainer</h2>
        <p class="section-subtitle">Flip masked factors from memory, run a 10-slot active-recall sprint, or compare factor half-lives</p>
      </div>
      <div class="segmented">
        <button type="button" class="seg-btn ${ui.cascadeMode === 'map' ? 'active' : ''}" data-action="set-cascade-mode" data-mode="map">Masked Recall Map</button>
        <button type="button" class="seg-btn ${ui.cascadeMode === 'quiz' ? 'active' : ''}" data-action="set-cascade-mode" data-mode="quiz">Slot-Match Quiz</button>
        <button type="button" class="seg-btn ${ui.cascadeMode === 'kinetics' ? 'active' : ''}" data-action="set-cascade-mode" data-mode="kinetics">Half-Lives &amp; Cofactors</button>
      </div>
    </div>
  `;

  if (ui.cascadeMode === 'kinetics') {
    const sorted = [...CASCADE_FACTORS].sort((a, b) => a.halfLifeHours - b.halfLifeHours);
    const maxLog = Math.log10(260);
    return `
      ${modeTabs}
      <div class="card" style="margin-bottom:1.2rem;">
        <h3 style="margin:0 0 0.25rem; font-size:1.05rem;">Clotting Factor Half-Life Comparison (Shortest &rarr; Longest)</h3>
        <p style="margin:0 0 0.9rem; font-size:0.84rem; color:var(--text-muted);">
          Notice why <strong>Factor VII (4–6h)</strong> spikes the INR first while <strong>Factor II (60–72h)</strong> dictates the 5-day heparin bridge, and why <strong>Factor XIII (9–12d)</strong> requires infrequent dosing.
        </p>
        <div>
          ${sorted
            .map((f) => {
              const pct = Math.max(10, Math.round((Math.log10(f.halfLifeHours + 1) / maxLog) * 100));
              const color = f.tags.includes('vitk')
                ? 'var(--extrinsic)'
                : f.pathway === 'intrinsic'
                ? 'var(--intrinsic)'
                : f.pathway === 'crosslink'
                ? 'var(--cross)'
                : 'var(--common)';
              return `
              <div class="hl-row">
                <div><strong>Factor ${f.roman}</strong> <span style="color:var(--text-muted); font-size:0.75rem;">${f.tags.includes('vitk') ? '(Vit K)' : ''}</span></div>
                <div class="hl-bar-bg"><div class="hl-bar-fill" style="width:${pct}%; background:${color};"></div></div>
                <div class="mono" style="text-align:right; color:var(--text-muted);">${escapeHtml(f.halfLifeLabel.split(' ')[0])} ${escapeHtml(f.halfLifeLabel.split(' ')[1] || '')}</div>
              </div>
            `;
            })
            .join('')}
        </div>
      </div>

      <h3 style="margin:1.2rem 0 0.7rem; font-size:1.05rem;">Essential Non-Numeral Coagulation Proteins</h3>
      <div class="grid-3">
        ${AUXILIARY_FACTORS.map(
          (a) => `
          <div class="card">
            <div style="font-weight:800; font-size:0.98rem; margin-bottom:0.25rem;">${escapeHtml(a.name)}</div>
            <div style="font-size:0.78rem; color:var(--accent); font-weight:600; margin-bottom:0.4rem;">${escapeHtml(a.role)}</div>
            <div class="mono" style="font-size:0.76rem; color:var(--text-muted); margin-bottom:0.5rem;">t&frac12;: ${escapeHtml(a.halfLifeLabel)} &middot; ${escapeHtml(a.synthesis)}</div>
            <div style="font-size:0.84rem; color:var(--text-muted); line-height:1.5;">${escapeHtml(a.pearl)}</div>
          </div>
        `
        ).join('')}
      </div>
    `;
  }

  if (ui.cascadeMode === 'quiz') {
    if (ui.cascadeQuizQueue.length === 0) startCascadeQuiz();
    const done = ui.cascadeQuizIndex >= ui.cascadeQuizQueue.length;
    const targetId = done ? null : ui.cascadeQuizQueue[ui.cascadeQuizIndex];
    const targetFactor = CASCADE_FACTORS.find((f) => f.id === targetId);

    const renderQuizSlot = (f) => {
      const isTarget = f.id === targetId;
      const alreadyPassed = ui.cascadeQuizQueue.indexOf(f.id) < ui.cascadeQuizIndex && ui.cascadeQuizQueue.indexOf(f.id) !== -1;
      return `
        <div class="factor-node ${isTarget ? 'quiz-target' : ''}" style="min-height:66px;">
          <div style="font-weight:800; font-size:0.92rem;">
            ${alreadyPassed ? `Factor ${f.roman}` : isTarget ? '🎯 WHICH FACTOR?' : '?'}
          </div>
          <div style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(f.slotHint)}</div>
        </div>
      `;
    };

    return `
      ${modeTabs}
      <div class="card" style="margin-bottom:1rem;">
        ${
          done
            ? `
            <div style="text-align:center; padding:0.75rem 0;">
              <span class="badge badge-success" style="margin-bottom:0.5rem;">Sprint Complete</span>
              <h3 style="margin:0.2rem 0; font-size:1.3rem;">First-Try Score: ${ui.cascadeQuizScore} / 10</h3>
              <p style="color:var(--text-muted); font-size:0.88rem; max-width:520px; margin:0.4rem auto 1rem;">
                Any factor you missed was automatically added to your Difficult Concepts Queue so you will see it again in clinical vignettes and flashcards.
              </p>
              <div style="display:flex; justify-content:center; gap:0.6rem; flex-wrap:wrap;">
                <button type="button" class="btn btn-accent" data-action="restart-cascade-quiz">Run Another 10-Factor Sprint</button>
                <button type="button" class="btn" data-action="set-cascade-mode" data-mode="map">Back to Recall Map</button>
              </div>
            </div>
          `
            : `
            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.75rem;">
              <div>
                <span class="badge badge-extrinsic">Prompt ${ui.cascadeQuizIndex + 1} of ${ui.cascadeQuizQueue.length}</span>
                <span class="mono" style="font-size:0.82rem; color:var(--text-muted); margin-left:0.5rem;">Score: ${ui.cascadeQuizScore}/10</span>
              </div>
              <button type="button" class="btn btn-sm" data-action="restart-cascade-quiz">Restart Sprint</button>
            </div>
            <div style="font-weight:700; font-size:1rem; margin-bottom:0.35rem;">
              Identify the highlighted 🎯 slot: <span style="color:var(--accent);">${escapeHtml(targetFactor.slotHint)}</span>
            </div>
            <div style="font-size:0.86rem; color:var(--text-muted); margin-bottom:0.85rem;">
              <strong>Clinical Clue:</strong> t&frac12; ${escapeHtml(targetFactor.halfLifeLabel)} &middot; ${escapeHtml(targetFactor.synthesis)} &mdash; ${escapeHtml(targetFactor.disorder)}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
              ${['I', 'II', 'V', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII']
                .map(
                  (rom) => `
                  <button type="button" class="btn mono" style="min-width:68px; font-weight:800;"
                    data-action="guess-cascade-slot" data-roman="${rom}">
                    F-${rom}
                  </button>
                `
                )
                .join('')}
            </div>
            ${
              ui.cascadeQuizFeedback
                ? `<div class="callout ${ui.cascadeQuizFeedback.ok ? 'callout-success' : 'callout-danger'}" style="margin-top:0.8rem; font-size:0.85rem;">
                     ${escapeHtml(ui.cascadeQuizFeedback.msg)}
                   </div>`
                : ''
            }
          `
        }
      </div>

      <div class="cascade-board">
        <div class="cascade-arms">
          <div class="pathway-box pathway-intrinsic">
            <strong style="font-size:0.86rem;">Intrinsic Pathway (aPTT)</strong>
            <div class="factor-grid-4">
              ${CASCADE_FACTORS.filter((f) => f.pathway === 'intrinsic').map(renderQuizSlot).join('')}
            </div>
          </div>
          <div class="pathway-box pathway-extrinsic">
            <strong style="font-size:0.86rem;">Extrinsic Pathway (PT/INR)</strong>
            <div style="margin-top:0.65rem;">
              ${CASCADE_FACTORS.filter((f) => f.pathway === 'extrinsic').map(renderQuizSlot).join('')}
            </div>
          </div>
        </div>
        <div class="cascade-arms">
          <div class="pathway-box pathway-common">
            <strong style="font-size:0.86rem;">&searr; Common Pathway &swarr; (Prolongs BOTH PT &amp; aPTT)</strong>
            <div class="factor-grid-4">
              ${CASCADE_FACTORS.filter((f) => f.pathway === 'common').map(renderQuizSlot).join('')}
            </div>
          </div>
          <div class="pathway-box pathway-cross">
            <strong style="font-size:0.86rem;">Fibrin Cross-Linker (Normal PT/aPTT!)</strong>
            <div style="margin-top:0.65rem;">
              ${CASCADE_FACTORS.filter((f) => f.pathway === 'crosslink').map(renderQuizSlot).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Default Sub-mode: Masked Recall Map
  const filterDefs = [
    { id: 'all', label: 'All Factors' },
    { id: 'pt', label: 'PT / INR' },
    { id: 'aptt', label: 'aPTT' },
    { id: 'vitk', label: 'Vit K / 4F-PCC' },
    { id: 'cryo', label: 'Cryoprecipitate' },
    { id: 'endothelial', label: 'Endothelial (Non-Liver)' },
    { id: 'normallabs', label: 'Normal-Lab Bleeder' }
  ];

  const filterBannerText = {
    pt: 'PT / INR evaluates Extrinsic (Factor VII) + Common Pathway (Factors X, V, II, I).',
    aptt: 'aPTT evaluates Intrinsic (Factors XII, XI, IX, VIII) + Common Pathway (Factors X, V, II, I).',
    vitk: 'Vitamin K & 4-Factor PCC ("1972"): Factors X, IX, VII, II (plus endogenous anticoagulants Protein C & S).',
    cryo: 'Cryoprecipitate ("CRYO-5"): Fibrinogen (I), Factor VIII, vWF, Factor XIII, and Fibronectin.',
    endothelial: 'Endothelial synthesis: Factor VIII (+ vWF carrier) — stays NORMAL or ELEVATED in cirrhosis!',
    normallabs: 'Factor XIII cross-links fibrin AFTER clot-time endpoints — severe deficiency bleeds with 100% normal PT & aPTT!'
  }[ui.cascadeFilter];

  const renderMapNode = (f) => {
    const isRevealed = ui.revealedSet.has(f.id);
    const isSelected = ui.selectedFactorId === f.id;
    const matches = ui.cascadeFilter === 'all' || f.tags.includes(ui.cascadeFilter);
    const cls = [
      'factor-node',
      isSelected ? 'selected' : '',
      !matches ? 'dimmed' : ui.cascadeFilter !== 'all' ? 'highlighted' : ''
    ].join(' ');

    return `
      <button type="button" class="${cls}" data-action="click-factor" data-id="${f.id}">
        ${
          isRevealed
            ? `
            <div style="display:flex; justify-content:space-between; align-items:baseline; width:100%; gap:0.35rem;">
              <span class="factor-roman">F-${f.roman}</span>
              <span class="mono" style="font-size:0.72rem; color:var(--text-muted);">${escapeHtml(f.halfLifeLabel.split(' ')[0])}</span>
            </div>
            <div style="font-size:0.76rem; color:var(--text-muted); margin-top:0.25rem;">${escapeHtml(f.name)}</div>
          `
            : `
            <div style="display:flex; justify-content:space-between; align-items:baseline; width:100%;">
              <span class="factor-roman mono" style="color:var(--accent);">?</span>
              <span style="font-size:0.72rem; color:var(--text-muted);">Recall</span>
            </div>
            <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;">${escapeHtml(f.slotHint)}</div>
          `
        }
      </button>
    `;
  };

  const selected = CASCADE_FACTORS.find((f) => f.id === ui.selectedFactorId);
  const isWeak = selected ? Boolean(state.data.weakConcepts[selected.conceptTag]) : false;

  return `
    ${modeTabs}

    <div class="card" style="margin-bottom:1rem; padding:0.85rem 1rem;">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.65rem;">
        <div style="display:flex; flex-wrap:wrap; gap:0.35rem;">
          ${filterDefs
            .map(
              (fd) => `
              <button type="button" class="btn btn-sm ${ui.cascadeFilter === fd.id ? 'btn-accent' : ''}"
                data-action="set-cascade-filter" data-filter="${fd.id}">
                ${escapeHtml(fd.label)}
              </button>
            `
            )
            .join('')}
        </div>
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <span class="mono" style="font-size:0.78rem; color:var(--text-muted);">${ui.revealedSet.size}/10 unmasked</span>
          <button type="button" class="btn btn-sm" data-action="toggle-reveal-all">
            ${ui.revealedSet.size === CASCADE_FACTORS.length ? 'Mask All (Active Recall)' : 'Reveal All'}
          </button>
        </div>
      </div>
      ${filterBannerText ? `<div class="callout" style="margin-top:0.7rem; padding:0.55rem 0.85rem; font-size:0.82rem;">${escapeHtml(filterBannerText)}</div>` : ''}
    </div>

    <div class="cascade-board">
      <div class="cascade-arms">
        <div class="pathway-box pathway-intrinsic">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-size:0.9rem;">Intrinsic Pathway <span class="badge badge-intrinsic">aPTT</span></strong>
            <span style="font-size:0.76rem; color:var(--text-muted);">12 &rarr; 11 &rarr; 9 (+ 8)</span>
          </div>
          <div class="factor-grid-4">
            ${CASCADE_FACTORS.filter((f) => f.pathway === 'intrinsic').map(renderMapNode).join('')}
          </div>
        </div>

        <div class="pathway-box pathway-extrinsic">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-size:0.9rem;">Extrinsic <span class="badge badge-extrinsic">PT / INR</span></strong>
            <span style="font-size:0.76rem; color:var(--text-muted);">TF + 7</span>
          </div>
          <div style="margin-top:0.65rem;">
            ${CASCADE_FACTORS.filter((f) => f.pathway === 'extrinsic').map(renderMapNode).join('')}
          </div>
        </div>
      </div>

      <div class="cascade-arms">
        <div class="pathway-box pathway-common">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-size:0.9rem;">&searr; Common Pathway &swarr; <span class="badge badge-common">PT &amp; aPTT</span></strong>
            <span style="font-size:0.76rem; color:var(--text-muted);">$10 &middot; $5 &middot; $2 &middot; $1</span>
          </div>
          <div class="factor-grid-4">
            ${CASCADE_FACTORS.filter((f) => f.pathway === 'common').map(renderMapNode).join('')}
          </div>
        </div>

        <div class="pathway-box pathway-cross">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-size:0.9rem;">Cross-Linker <span class="badge badge-cross">Normal Labs!</span></strong>
          </div>
          <div style="margin-top:0.65rem;">
            ${CASCADE_FACTORS.filter((f) => f.pathway === 'crosslink').map(renderMapNode).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- Factor Clinical Inspector -->
    <div class="card" style="margin-top:1rem;">
      ${
        selected
          ? `
          <div style="display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:0.75rem; margin-bottom:0.65rem;">
            <div>
              <h3 style="margin:0; font-size:1.15rem;">Factor ${selected.roman} — ${escapeHtml(selected.name)}</h3>
              <div class="mono" style="font-size:0.8rem; color:var(--text-muted); margin-top:0.15rem;">
                Half-life: <strong>${escapeHtml(selected.halfLifeLabel)}</strong> &middot; Synthesis: <strong>${escapeHtml(selected.synthesis)}</strong>
              </div>
            </div>
            <button type="button" class="btn btn-sm ${isWeak ? 'btn-danger-soft' : ''}" data-action="bookmark-concept" data-concept="${selected.conceptTag}">
              ${isWeak ? '🔥 Flagged as Difficult (Click to Clear)' : '📌 Flag Concept as Difficult'}
            </button>
          </div>
          <div class="callout" style="margin-bottom:0.75rem; font-size:0.85rem;">
            <strong>Memory Hook:</strong> ${escapeHtml(selected.mnemonic)}
          </div>
          <div class="grid-3">
            <div>
              <div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Associated Disorders</div>
              <div style="font-size:0.86rem; margin-top:0.2rem;">${escapeHtml(selected.disorder)}</div>
            </div>
            <div>
              <div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Bedside Phenotype</div>
              <div style="font-size:0.86rem; margin-top:0.2rem;">${escapeHtml(selected.bleedingPattern)}</div>
            </div>
            <div>
              <div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Acute Inpatient Treatment</div>
              <div style="font-size:0.86rem; margin-top:0.2rem;">${escapeHtml(selected.treatment)}</div>
            </div>
          </div>
        `
          : `
          <div style="color:var(--text-muted); font-size:0.9rem;">
            <strong>Active Recall Tip:</strong> Mentally name the Roman numeral, half-life, and bleeding disorder for a slot above, then click its <span class="mono">?</span> card to check yourself!
          </div>
        `
      }
    </div>
  `;
}

/* =========================================================================
   VIEW 3: PROGRESSIVE 2:00 AM CLINICAL SCENARIOS
   ========================================================================= */
function renderCasesView() {
  const weakSet = new Set(Object.keys(state.data.weakConcepts));
  const filteredCases = CLINICAL_CASES.filter((c) => {
    if (ui.caseFilter === 'all') return true;
    if (ui.caseFilter === 'weak') return c.conceptTags.some((t) => weakSet.has(t));
    if (ui.caseFilter === 'unsolved') return !state.data.caseProgress[c.id]?.completed;
    return c.difficulty === ui.caseFilter;
  });

  const activeCase = CLINICAL_CASES.find((c) => c.id === ui.activeCaseId) || filteredCases[0] || CLINICAL_CASES[0];
  const cProg = state.data.caseProgress[activeCase.id] || { stageAnswers: {}, completed: false };

  // Determine how many stages are unlocked (progressive unfolding!)
  let unlockedCount = 1;
  for (let i = 0; i < activeCase.stages.length; i++) {
    if (cProg.stageAnswers[i] !== undefined) {
      unlockedCount = Math.min(activeCase.stages.length, i + 2);
    } else {
      break;
    }
  }

  return `
    <div class="section-header">
      <div>
        <h2 class="section-title">Clinical Cases</h2>
        <p class="section-subtitle">Multi-stage progressive inpatient scenarios — interpret labs, choose confirmatory tests, and manage acute complications</p>
      </div>
      <div class="segmented">
        <button type="button" class="seg-btn ${ui.caseFilter === 'all' ? 'active' : ''}" data-action="set-case-filter" data-filter="all">All (12)</button>
        <button type="button" class="seg-btn ${ui.caseFilter === 'unsolved' ? 'active' : ''}" data-action="set-case-filter" data-filter="unsolved">Unsolved</button>
        <button type="button" class="seg-btn ${ui.caseFilter === 'High-Yield Trap' ? 'active' : ''}" data-action="set-case-filter" data-filter="High-Yield Trap">Traps</button>
        <button type="button" class="seg-btn ${ui.caseFilter === 'weak' ? 'active' : ''}" data-action="set-case-filter" data-filter="weak">Weak Spots</button>
      </div>
    </div>

    <div style="display:grid; grid-template-columns: 300px minmax(0, 1fr); gap:1.1rem;" class="cases-layout">
      <style>
        @media (max-width: 860px) { .cases-layout { grid-template-columns: 1fr !important; } }
      </style>

      <!-- Case List Sidebar -->
      <div style="display:flex; flex-direction:column; gap:0.5rem;">
        ${
          filteredCases.length === 0
            ? `<div class="card" style="font-size:0.85rem; color:var(--text-muted);">No cases match this filter right now.</div>`
            : filteredCases
                .map((c, idx) => {
                  const done = state.data.caseProgress[c.id]?.completed;
                  const hasWeak = c.conceptTags.some((t) => weakSet.has(t));
                  const isCurrent = c.id === activeCase.id;
                  return `
                  <button type="button" class="card card-interactive"
                    style="text-align:left; padding:0.75rem 0.85rem; border-color:${isCurrent ? 'var(--accent)' : 'var(--border)'};"
                    data-action="select-case" data-case="${c.id}">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.35rem; margin-bottom:0.2rem;">
                      <span style="font-size:0.72rem; color:var(--text-muted); font-weight:700;">CASE ${CLINICAL_CASES.indexOf(c) + 1}</span>
                      <div style="display:flex; gap:0.25rem;">
                        ${hasWeak ? `<span class="badge badge-danger">Review</span>` : ''}
                        ${done ? `<span class="badge badge-success">✓ Solved</span>` : `<span class="badge badge-common">${escapeHtml(c.difficulty)}</span>`}
                      </div>
                    </div>
                    <div style="font-weight:700; font-size:0.87rem; line-height:1.3;">${escapeHtml(c.title)}</div>
                  </button>
                `;
                })
                .join('')
        }
      </div>

      <!-- Active Unfolding Case -->
      <div class="card">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:0.6rem; margin-bottom:0.75rem;">
          <div>
            <span class="badge badge-extrinsic">${escapeHtml(activeCase.setting)}</span>
            <h3 style="margin:0.35rem 0 0; font-size:1.2rem;">${escapeHtml(activeCase.title)}</h3>
          </div>
          <button type="button" class="btn btn-sm" data-action="reset-case" data-case="${activeCase.id}">Reset Case</button>
        </div>

        <p style="font-size:0.92rem; line-height:1.6; white-space:pre-line; margin:0 0 0.9rem;">${escapeHtml(activeCase.vignette)}</p>

        <!-- EHR Lab Panel -->
        <table class="ehr-labs" style="margin-bottom:1.15rem;">
          <thead>
            <tr><th>Assay</th><th>Patient Result</th><th>Reference</th></tr>
          </thead>
          <tbody>
            ${activeCase.labs
              .map(
                (l) => `
              <tr>
                <td><strong>${escapeHtml(l.test)}</strong></td>
                <td class="mono ${l.flag === 'high' ? 'lab-high' : l.flag === 'low' ? 'lab-low' : 'lab-normal'}">
                  ${escapeHtml(l.value)} ${l.flag === 'high' ? '▲' : l.flag === 'low' ? '▼' : ''}
                </td>
                <td class="mono" style="color:var(--text-muted);">${escapeHtml(l.ref)}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>

        <!-- Unfolding Stages -->
        <div style="display:flex; flex-direction:column; gap:1rem;">
          ${activeCase.stages
            .slice(0, unlockedCount)
            .map((st, sIdx) => {
              const chosen = cProg.stageAnswers[sIdx];
              const answered = chosen !== undefined;
              const isRight = chosen === st.correct;
              return `
              <div style="background:var(--bg-elevated); border:1px solid var(--border); border-radius:var(--radius-md); padding:1rem;">
                <div style="font-weight:700; font-size:0.94rem;">${escapeHtml(st.prompt)}</div>
                <div class="choice-list">
                  ${st.options
                    .map((opt, oIdx) => {
                      let cls = 'choice-btn';
                      if (answered) {
                        if (oIdx === st.correct) cls += ' correct';
                        else if (oIdx === chosen) cls += ' wrong';
                      }
                      return `
                      <button type="button" class="${cls}"
                        data-action="answer-case-stage" data-case="${activeCase.id}" data-stage="${sIdx}" data-opt="${oIdx}">
                        <span class="choice-letter">${String.fromCharCode(65 + oIdx)}</span>
                        <span>${escapeHtml(opt)}</span>
                      </button>
                    `;
                    })
                    .join('')}
                </div>
                ${
                  answered
                    ? `<div class="callout ${isRight ? 'callout-success' : 'callout-danger'}" style="margin-top:0.8rem; font-size:0.86rem;">
                         <strong>${isRight ? '✓ Clinical Reasoning:' : '✗ Missed (Concept Queued for Spaced Repetition — Try Selecting Correct Option if Needed):'}</strong>
                         ${escapeHtml(st.feedback)}
                       </div>`
                    : ''
                }
              </div>
            `;
            })
            .join('')}
        </div>

        ${
          cProg.completed
            ? `
            <div style="margin-top:1.1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
              <span class="badge badge-success" style="font-size:0.82rem; padding:0.35rem 0.75rem;">✓ All 3 Stages Completed</span>
              <button type="button" class="btn btn-accent" data-action="next-case" data-case="${activeCase.id}">Next Clinical Consult &rarr;</button>
            </div>
          `
            : ''
        }
      </div>
    </div>
  `;
}

/* =========================================================================
   VIEW 4: SPACED-REPETITION ACTIVE RECALL & WEAK-SPOT DRILL
   ========================================================================= */
function buildRecallQueue() {
  const now = Date.now();
  const weakSet = new Set(Object.keys(state.data.weakConcepts));

  let pool = FLASHCARDS;
  if (ui.recallFilter === 'due') {
    pool = FLASHCARDS.filter((fc) => {
      const st = state.data.cards[fc.id];
      return weakSet.has(fc.conceptTag) || !st || !st.dueAt || st.dueAt <= now;
    });
  } else if (ui.recallFilter === 'weak') {
    pool = FLASHCARDS.filter((fc) => weakSet.has(fc.conceptTag) || state.data.cards[fc.id]?.lastGrade === 'hard');
  } else if (ui.recallFilter !== 'all') {
    pool = FLASHCARDS.filter((fc) => fc.category === ui.recallFilter);
  }

  // Prioritize weak-spot cards first, then unseen/overdue
  pool = [...pool].sort((a, b) => {
    const wA = state.data.weakConcepts[a.conceptTag] || 0;
    const wB = state.data.weakConcepts[b.conceptTag] || 0;
    if (wB !== wA) return wB - wA;
    const dA = state.data.cards[a.id]?.dueAt || 0;
    const dB = state.data.cards[b.id]?.dueAt || 0;
    return dA - dB;
  });

  ui.recallQueue = pool.map((c) => c.id);
  ui.recallCurrentId = ui.recallQueue[0] || null;
  ui.recallRevealed = false;
}

function advanceRecallCard(grade) {
  if (!ui.recallCurrentId) return;
  const currentId = ui.recallCurrentId;
  state.gradeCard(currentId, grade);
  ui.sessionReviewed += 1;

  ui.recallQueue.shift();
  // If marked Hard (1), re-insert 3 positions back in this exact session for immediate active repetition!
  if (grade === 1) {
    const insertIdx = Math.min(3, ui.recallQueue.length);
    ui.recallQueue.splice(insertIdx, 0, currentId);
    showToast('Marked Difficult — card will resurface in 3 prompts!');
  }

  ui.recallCurrentId = ui.recallQueue[0] || null;
  ui.recallRevealed = false;
  render();
}

function renderRecallView() {
  if (!ui.recallCurrentId && ui.recallQueue.length === 0) {
    buildRecallQueue();
  }

  const categories = [...new Set(FLASHCARDS.map((c) => c.category))];
  const card = FLASHCARDS.find((c) => c.id === ui.recallCurrentId);
  const weakCount = state.getWeakConceptEntries().length;

  return `
    <div class="section-header">
      <div>
        <h2 class="section-title">Spaced-Repetition Active Recall</h2>
        <p class="section-subtitle">Retrieve from memory before flipping. Cards graded <em>Difficult</em> automatically re-appear 3 prompts later.</p>
      </div>
      <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
        <button type="button" class="btn btn-sm ${ui.recallFilter === 'due' ? 'btn-accent' : ''}" data-action="set-recall-filter" data-filter="due">
          Due Now (${state.getDueCardsCount()})
        </button>
        <button type="button" class="btn btn-sm ${ui.recallFilter === 'weak' ? 'btn-danger-soft' : ''}" data-action="set-recall-filter" data-filter="weak">
          🔥 Difficult Only (${weakCount})
        </button>
        <button type="button" class="btn btn-sm ${ui.recallFilter === 'all' ? 'btn-accent' : ''}" data-action="set-recall-filter" data-filter="all">
          All (${FLASHCARDS.length})
        </button>
        <select class="btn btn-sm" data-action="select-recall-category" aria-label="Filter by topic category">
          <option value="">Topic Filter&hellip;</option>
          ${categories
            .map(
              (cat) => `<option value="${escapeHtml(cat)}" ${ui.recallFilter === cat ? 'selected' : ''}>${escapeHtml(cat)}</option>`
            )
            .join('')}
        </select>
      </div>
    </div>

    <div class="flashcard-stage">
      ${
        card
          ? `
          <div class="flashcard-box">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                <div style="display:flex; gap:0.4rem; align-items:center;">
                  <span class="badge badge-common">${escapeHtml(card.category)}</span>
                  ${
                    state.data.weakConcepts[card.conceptTag]
                      ? `<span class="badge badge-danger">🔥 Difficult Concept</span>`
                      : ''
                  }
                </div>
                <span class="mono" style="font-size:0.78rem; color:var(--text-muted);">
                  Queue remaining: ${ui.recallQueue.length} &middot; Session reps: ${ui.sessionReviewed}
                </span>
              </div>

              <div class="flashcard-prompt">${escapeHtml(card.q)}</div>

              ${
                ui.recallRevealed
                  ? `<div class="flashcard-answer">${card.a}</div>`
                  : `<div style="margin-top:1.5rem; color:var(--text-muted); font-size:0.84rem;">
                       Formulate your exact factor numbers, lab cutoffs, and reversal drug before revealing&hellip;
                     </div>`
              }
            </div>

            <div style="margin-top:1.4rem;">
              ${
                !ui.recallRevealed
                  ? `
                  <button type="button" class="btn btn-accent" style="width:100%; padding:0.75rem;" data-action="reveal-card">
                    Reveal Answer <kbd>Space</kbd>
                  </button>
                `
                  : `
                  <div style="font-size:0.78rem; color:var(--text-muted); text-align:center; margin-bottom:0.5rem;">
                    How effortlessly did you recall this?
                  </div>
                  <div class="grid-3">
                    <button type="button" class="btn btn-danger-soft" data-action="grade-card" data-grade="1">
                      🔴 Difficult / Missed <kbd>1</kbd>
                    </button>
                    <button type="button" class="btn btn-warning-soft" data-action="grade-card" data-grade="2">
                      🟡 Hesitated <kbd>2</kbd>
                    </button>
                    <button type="button" class="btn btn-success-soft" data-action="grade-card" data-grade="3">
                      🟢 Cold / Mastered <kbd>3</kbd>
                    </button>
                  </div>
                `
              }
            </div>
          </div>
        `
          : `
          <div class="card" style="text-align:center; padding:2.2rem 1.2rem;">
            <span class="badge badge-success" style="margin-bottom:0.5rem;">Queue Cleared!</span>
            <h3 style="margin:0.25rem 0;">No cards left in "${escapeHtml(ui.recallFilter)}" right now</h3>
            <p style="color:var(--text-muted); font-size:0.88rem; max-width:460px; margin:0.4rem auto 1.1rem;">
              Great work! Jump into a clinical case or drill the full ${FLASHCARDS.length}-card deck anytime.
            </p>
            <div style="display:flex; justify-content:center; gap:0.6rem; flex-wrap:wrap;">
              <button type="button" class="btn btn-accent" data-action="set-recall-filter" data-filter="all">Practice All ${FLASHCARDS.length} Cards</button>
              <button type="button" class="btn" data-action="go-cases">Open Clinical Cases</button>
            </div>
          </div>
        `
      }
    </div>
  `;
}

/* =========================================================================
   VIEW 5: COAG LAB DECODER, RANDOM LAB QUIZZER & REVERSAL MATRIX
   ========================================================================= */
function computeDecoderDiagnosis(d) {
  if (d.pt === 'high' && d.aptt === 'normal') {
    return {
      title: 'Isolated Prolonged PT / INR (Extrinsic Pathway — Factor VII)',
      causes: [
        'Early warfarin initiation (first 24–48h) or mild Vitamin K deficiency (NPO + broad-spectrum antibiotics)',
        'Early acute hepatic synthetic dysfunction (Factor VII has shortest t½ of 4–6 hours!)',
        'Congenital Factor VII deficiency (rare) or recombinant VIIa artifact (shortens PT)'
      ],
      workup: 'Medication review, LFTs, 1:1 PT mixing study if unexplained, therapeutic Vitamin K trial.',
      tx: 'Life-threatening warfarin bleed: 4-Factor PCC + IV Vitamin K 10 mg. Nutritional Vit K deficiency: IV/PO Vitamin K1.'
    };
  }

  if (d.pt === 'normal' && d.aptt === 'high') {
    if (d.mix === 'corrects') {
      return {
        title: 'Isolated Prolonged aPTT — Corrects at 0h & 2h (Intrinsic Factor Deficiency)',
        causes: [
          'If ACTIVE / PRIOR SURGICAL BLEEDING: Factor VIII (Hemophilia A or vWD!), Factor IX (Hemophilia B), or Factor XI (Hemophilia C)',
          'If ZERO BLEEDING HISTORY despite extreme aPTT (>80s): Factor XII, Prekallikrein, or HMWK contact-factor deficiency!'
        ],
        workup: 'Confirm fresh peripheral stick (exclude heparin line!); send Factor VIII, IX, XI, XII activities + vWF:Ag & vWF:RCo.',
        tx: 'FXII deficiency: Reassure & proceed to OR without FFP! Hemophilia A: rFVIII (or DDAVP if mild). Hemophilia B: rFIX. vWD: DDAVP or Humate-P.'
      };
    }
    if (d.mix === 'prolongs_2h') {
      return {
        title: 'MEDICAL EMERGENCY: Time/Temp-Dependent Inhibitor — Acquired Hemophilia A!',
        causes: [
          'Acquired Factor VIII Autoantibody (elderly, postpartum, rheumatoid arthritis/SLE, solid or lymphoid malignancy)'
        ],
        workup: 'STAT Factor VIII activity (<5–10%) + Bethesda Inhibitor Titer (BU); check Hemoglobin serially & CT if flank/thigh pain.',
        tx: 'If bleeding & titer >5 BU: Bypassing agent — rFVIIa (NovoSeven) or aPCC (FEIBA) or rpFVIII (human FVIII fails!) + Prednisone ± Rituximab/Cyclophosphamide.'
      };
    }
    // fails_0h
    if (d.phenotype === 'clotting') {
      return {
        title: 'Immediate Non-Correcting aPTT Without Bleeding — Lupus Anticoagulant (or Heparin Artifact)',
        causes: [
          'Lupus Anticoagulant / Antiphospholipid Syndrome (in vitro phospholipid binding; causes DVT/PE/stroke & fetal loss in vivo!)',
          'Always exclude unfractionated heparin contamination or dabigatran via Thrombin Time!'
        ],
        workup: 'Thrombin Time (rules out heparin/DTI); Dilute Russell Viper Venom Time (DRVVT) with hexagonal-phase phospholipid neutralization; anticardiolipin & anti-β2GPI.',
        tx: 'NEVER withhold needed anticoagulation! Monitor UFH with chromogenic anti-Xa (not aPTT); prefer warfarin over DOACs in triple-positive APS.'
      };
    }
    return {
      title: 'Immediate Non-Correcting aPTT With Active Bleeding',
      causes: [
        'Supratherapeutic Unfractionated Heparin or Direct Thrombin Inhibitor (dabigatran, argatroban)',
        'Very high-titer Factor VIII inhibitor capable of immediate neutralization'
      ],
      workup: 'STAT Thrombin Time & Heparin anti-Xa level; Factor VIII activity + Bethesda assay.',
      tx: 'UFH bleed: Protamine 1 mg per 100 U UFH (max 50 mg). Dabigatran: Idarucizumab 5 g IV. High-titer FVIII inhibitor: rFVIIa or FEIBA.'
    };
  }

  if (d.pt === 'high' && d.aptt === 'high') {
    return {
      title: 'Combined Prolonged PT/INR + Prolonged aPTT (Common Pathway or Multi-Factor)',
      causes: [
        'Acute Overt DIC (both Factor V & Factor VIII LOW; crashing Fibrinogen <100; schistocytes; thrombocytopenia)',
        'Decompensated Cirrhosis (Factor V LOW, Factor VIII NORMAL/HIGH; rebalanced hemostasis)',
        'Supratherapeutic Warfarin / Superwarfarin (brodifacoum) / Severe Vitamin K deficiency (Factor V NORMAL; II, VII, IX, X LOW)',
        'Direct Xa / Thrombin Inhibitors, Fibrinogen (<100 mg/dL) deficiency, or AL Amyloidosis (Factor X adsorption!)'
      ],
      workup: 'CBC + Smear, Fibrinogen, D-dimer, Thrombin Time, LFTs, 1:1 mixing study, and Factor V + Factor VIII + Factor X levels.',
      tx: 'Match etiology: Bleeding DIC → Cryo + Plt + FFP + source control; Warfarin → 4F-PCC + IV Vit K; Cirrhosis → avoid routine FFP, use Cryo if Fib <100–120.'
    };
  }

  // Both PT and aPTT normal!
  return {
    title: 'Normal PT/INR & Normal aPTT in an Actively Bleeding Patient ("Stealth Bleeders")',
    causes: [
      'von Willebrand Disease (Type 1 or Type 2 where FVIII stays >30–40%)',
      'Qualitative Platelet Dysfunction (Uremia/ESRD, aspirin/P2Y12 inhibitors, cardiopulmonary bypass)',
      'Factor XIII Deficiency (delayed post-op / ICH / umbilical stump bleeding — clot forms on time then lyses!)',
      'Hyperfibrinolysis (α2-antiplasmin deficiency) or vascular/collagen disorder (scurvy, Ehlers-Danlos, amyloid purpura)'
    ],
    workup: 'vWF:Ag, vWF:RCo (or GPIbM), Factor VIII; BUN/Cr & medication review; Quantitative Factor XIII activity assay!',
    tx: 'Uremia: DDAVP 0.3 mcg/kg + Dialysis. Type 1 vWD: DDAVP + TXA (Humate-P for 2B/3/major OR). Factor XIII: FXIII concentrate or Cryoprecipitate.'
  };
}

function renderLabView() {
  const header = `
    <div class="section-header">
      <div>
        <h2 class="section-title">Bedside Coag Decoder &amp; Acute Reversal</h2>
        <p class="section-subtitle">Quiz yourself on random hospital lab panels, simulate mixing studies, or look up reversal dosing</p>
      </div>
      <div class="segmented">
        <button type="button" class="seg-btn ${ui.labMode === 'quiz' ? 'active' : ''}" data-action="set-lab-mode" data-mode="quiz">Random Lab Quizzer</button>
        <button type="button" class="seg-btn ${ui.labMode === 'decoder' ? 'active' : ''}" data-action="set-lab-mode" data-mode="decoder">Interactive Lab Decoder</button>
        <button type="button" class="seg-btn ${ui.labMode === 'matrix' ? 'active' : ''}" data-action="set-lab-mode" data-mode="matrix">Disorder &amp; Rx Matrix</button>
      </div>
    </div>
  `;

  if (ui.labMode === 'quiz') {
    const ch = RANDOM_LAB_CHALLENGES[ui.labQuizIdx % RANDOM_LAB_CHALLENGES.length];
    const answered = ui.labQuizChosen !== null;
    const isRight = ui.labQuizChosen === ch.correct;

    return `
      ${header}
      <div class="card" style="max-width:820px; margin:0 auto;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
          <span class="badge badge-common">Lab Panel ${ui.labQuizIdx + 1} of ${RANDOM_LAB_CHALLENGES.length}</span>
          <span class="mono" style="font-size:0.8rem; color:var(--text-muted);">
            Lifetime Accuracy: ${state.data.labQuizStats.correct}/${state.data.labQuizStats.attempted}
          </span>
        </div>

        <div style="font-weight:700; font-size:0.98rem; margin-bottom:0.75rem;">
          📟 Bedside One-Liner: ${escapeHtml(ch.clue)}
        </div>

        <table class="ehr-labs" style="margin-bottom:1rem;">
          <thead>
            <tr><th>PT / INR</th><th>aPTT</th><th>Platelets</th><th>Fibrinogen</th><th>Mixing / Special</th></tr>
          </thead>
          <tbody>
            <tr class="mono">
              <td>${escapeHtml(ch.labs.pt)}</td>
              <td><strong>${escapeHtml(ch.labs.aptt)}</strong></td>
              <td>${escapeHtml(ch.labs.plt)}</td>
              <td>${escapeHtml(ch.labs.fib)}</td>
              <td><strong>${escapeHtml(ch.labs.mix)}</strong></td>
            </tr>
          </tbody>
        </table>

        <div style="font-weight:600; font-size:0.9rem;">Select the most accurate diagnosis AND immediate management:</div>
        <div class="choice-list">
          ${ch.options
            .map((opt, oIdx) => {
              let cls = 'choice-btn';
              if (answered) {
                if (oIdx === ch.correct) cls += ' correct';
                else if (oIdx === ui.labQuizChosen) cls += ' wrong';
              }
              return `
              <button type="button" class="${cls}" ${answered ? 'disabled' : ''}
                data-action="answer-lab-quiz" data-opt="${oIdx}">
                <span class="choice-letter">${String.fromCharCode(65 + oIdx)}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
            })
            .join('')}
        </div>

        ${
          answered
            ? `
            <div class="callout ${isRight ? 'callout-success' : 'callout-danger'}" style="margin-top:0.85rem;">
              <strong>${isRight ? '✓ Spot On:' : '✗ Added to Difficult Concepts Queue:'}</strong> ${escapeHtml(ch.why)}
            </div>
            <div style="margin-top:0.85rem; display:flex; justify-content:flex-end;">
              <button type="button" class="btn btn-accent" data-action="next-lab-quiz">Next Random Lab Panel &rarr;</button>
            </div>
          `
            : ''
        }
      </div>
    `;
  }

  if (ui.labMode === 'decoder') {
    const d = ui.decoder;
    const result = computeDecoderDiagnosis(d);
    const showMix = d.pt === 'normal' && d.aptt === 'high';

    return `
      ${header}
      <div class="grid-2">
        <div class="card">
          <h3 style="margin:0 0 0.8rem; font-size:1.05rem;">1. Set Patient Coagulation Pattern</h3>

          <div style="margin-bottom:0.85rem;">
            <div style="font-size:0.8rem; font-weight:700; color:var(--text-muted); margin-bottom:0.35rem;">PT / INR (Extrinsic + Common)</div>
            <div class="segmented">
              <button type="button" class="seg-btn ${d.pt === 'normal' ? 'active' : ''}" data-action="set-decoder" data-key="pt" data-val="normal">Normal PT/INR</button>
              <button type="button" class="seg-btn ${d.pt === 'high' ? 'active' : ''}" data-action="set-decoder" data-key="pt" data-val="high">↑ Prolonged PT/INR</button>
            </div>
          </div>

          <div style="margin-bottom:0.85rem;">
            <div style="font-size:0.8rem; font-weight:700; color:var(--text-muted); margin-bottom:0.35rem;">aPTT (Intrinsic + Common)</div>
            <div class="segmented">
              <button type="button" class="seg-btn ${d.aptt === 'normal' ? 'active' : ''}" data-action="set-decoder" data-key="aptt" data-val="normal">Normal aPTT</button>
              <button type="button" class="seg-btn ${d.aptt === 'high' ? 'active' : ''}" data-action="set-decoder" data-key="aptt" data-val="high">↑ Prolonged aPTT</button>
            </div>
          </div>

          ${
            showMix
              ? `
              <div style="margin-bottom:0.85rem;">
                <div style="font-size:0.8rem; font-weight:700; color:var(--text-muted); margin-bottom:0.35rem;">1:1 Mixing Study (0-Hour Immediate &amp; 2-Hour @ 37&deg;C)</div>
                <div style="display:flex; flex-direction:column; gap:0.35rem;">
                  <button type="button" class="btn btn-sm ${d.mix === 'corrects' ? 'btn-accent' : ''}" style="justify-content:flex-start;"
                    data-action="set-decoder" data-key="mix" data-val="corrects">
                    ✓ Corrects at BOTH 0h and 2h (37&deg;C)
                  </button>
                  <button type="button" class="btn btn-sm ${d.mix === 'prolongs_2h' ? 'btn-accent' : ''}" style="justify-content:flex-start;"
                    data-action="set-decoder" data-key="mix" data-val="prolongs_2h">
                    ⚠ Corrects/Near-Normal at 0h &rarr; Re-Prolongs at 2h (37&deg;C)!
                  </button>
                  <button type="button" class="btn btn-sm ${d.mix === 'fails_0h' ? 'btn-accent' : ''}" style="justify-content:flex-start;"
                    data-action="set-decoder" data-key="mix" data-val="fails_0h">
                    ✗ Fails to Correct Immediately at 0h &amp; 2h
                  </button>
                </div>
              </div>

              ${
                d.mix === 'fails_0h'
                  ? `
                  <div>
                    <div style="font-size:0.8rem; font-weight:700; color:var(--text-muted); margin-bottom:0.35rem;">Bedside Clinical Phenotype</div>
                    <div class="segmented">
                      <button type="button" class="seg-btn ${d.phenotype === 'bleeding' ? 'active' : ''}" data-action="set-decoder" data-key="phenotype" data-val="bleeding">Active Bleeding</button>
                      <button type="button" class="seg-btn ${d.phenotype === 'clotting' ? 'active' : ''}" data-action="set-decoder" data-key="phenotype" data-val="clotting">Thrombosis / Asymptomatic</button>
                    </div>
                  </div>
                `
                  : ''
              }
            `
              : `<div class="callout" style="font-size:0.82rem;">Tip: Select <strong>Normal PT/INR + ↑ Prolonged aPTT</strong> to unlock the interactive 0-hour vs. 2-hour 37&deg;C Mixing Study tree!</div>`
          }
        </div>

        <div class="card">
          <span class="badge badge-common" style="margin-bottom:0.4rem;">2. Diagnostic Interpretation</span>
          <h3 style="margin:0 0 0.65rem; font-size:1.08rem;">${escapeHtml(result.title)}</h3>
          <div style="font-size:0.8rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Leading Differential</div>
          <ul style="margin:0.35rem 0 0.85rem; padding-left:1.2rem; font-size:0.86rem; line-height:1.55;">
            ${result.causes.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
          </ul>
          <div style="font-size:0.8rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Confirmatory Workup</div>
          <p style="margin:0.25rem 0 0.85rem; font-size:0.86rem;">${escapeHtml(result.workup)}</p>
          <div class="callout callout-success" style="font-size:0.85rem;">
            <strong>Acute Inpatient Management:</strong> ${escapeHtml(result.tx)}
          </div>
        </div>
      </div>
    `;
  }

  // Sub-mode: Disorder & Reversal Matrix
  const q = ui.matrixSearch.trim().toLowerCase();
  const disorders = DISORDER_MATRIX.filter(
    (d) =>
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.factor.toLowerCase().includes(q) ||
      d.pattern.toLowerCase().includes(q) ||
      d.acuteTx.toLowerCase().includes(q)
  );
  const agents = REVERSAL_AGENTS.filter(
    (r) =>
      !q ||
      r.agent.toLowerCase().includes(q) ||
      r.contains.toLowerCase().includes(q) ||
      r.indication.toLowerCase().includes(q) ||
      r.pitfall.toLowerCase().includes(q)
  );

  return `
    ${header}
    <div style="display:flex; flex-wrap:wrap; gap:0.65rem; align-items:center; justify-content:space-between; margin-bottom:1rem;">
      <input type="search" id="matrix-search-input" class="search-input" style="max-width:420px;"
        placeholder="Search factor, disorder, reversal agent, HIT, Type 2B..." value="${escapeHtml(ui.matrixSearch)}" />
      <button type="button" class="btn btn-sm ${ui.matrixMaskTx ? 'btn-accent' : ''}" data-action="toggle-matrix-mask">
        ${ui.matrixMaskTx ? '👁 Self-Test Mask ON (Click Cells to Reveal)' : '🙈 Mask Treatments for Self-Testing'}
      </button>
    </div>

    <h3 style="margin:0.5rem 0 0.6rem; font-size:1.05rem;">Bleeding Disorders &amp; Mimics — Inpatient Comparison</h3>
    <div style="overflow-x:auto; margin-bottom:1.6rem;">
      <table class="ehr-labs">
        <thead>
          <tr>
            <th>Disorder</th>
            <th>Defect</th>
            <th>PT</th>
            <th>aPTT</th>
            <th>1:1 Mix</th>
            <th>Clinical Signature</th>
            <th>First-Line Inpatient Tx</th>
          </tr>
        </thead>
        <tbody>
          ${disorders
            .map((d, idx) => {
              const key = `d-${idx}`;
              const masked = ui.matrixMaskTx && !ui.unmaskedMatrixRows.has(key);
              return `
              <tr>
                <td><strong>${escapeHtml(d.name)}</strong></td>
                <td>${escapeHtml(d.factor)}</td>
                <td class="mono">${escapeHtml(d.pt)}</td>
                <td class="mono"><strong>${escapeHtml(d.aptt)}</strong></td>
                <td>${escapeHtml(d.mix)}</td>
                <td>${escapeHtml(d.pattern)}</td>
                <td>
                  ${
                    masked
                      ? `<button type="button" class="btn btn-sm btn-accent" data-action="unmask-row" data-row="${key}">Reveal Tx</button>`
                      : escapeHtml(d.acuteTx)
                  }
                </td>
              </tr>
            `;
            })
            .join('')}
        </tbody>
      </table>
    </div>

    <h3 style="margin:0.5rem 0 0.6rem; font-size:1.05rem;">Acute Reversal Agents &amp; Blood Products — Dosing &amp; Traps</h3>
    <div class="grid-2">
      ${agents
        .map((r, idx) => {
          const key = `r-${idx}`;
          const masked = ui.matrixMaskTx && !ui.unmaskedMatrixRows.has(key);
          return `
          <div class="card">
            <div style="font-weight:800; font-size:1rem; color:var(--accent); margin-bottom:0.25rem;">${escapeHtml(r.agent)}</div>
            <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.55rem;"><strong>Contains / Mechanism:</strong> ${escapeHtml(r.contains)}</div>
            ${
              masked
                ? `<button type="button" class="btn btn-sm btn-accent" data-action="unmask-row" data-row="${key}">Click to Reveal Dosing &amp; Pitfalls</button>`
                : `
                <div style="font-size:0.84rem; margin-bottom:0.4rem;"><strong>Indication:</strong> ${escapeHtml(r.indication)}</div>
                <div style="font-size:0.84rem; margin-bottom:0.55rem;"><strong>Inpatient Dose:</strong> ${escapeHtml(r.dosing)}</div>
                <div class="callout callout-danger" style="padding:0.55rem 0.75rem; font-size:0.8rem;">
                  <strong>Ward Trap:</strong> ${escapeHtml(r.pitfall)}
                </div>
              `
            }
          </div>
        `;
        })
        .join('')}
    </div>
  `;
}

/* =========================================================================
   SETTINGS / INSTALL / BACKUP MODAL
   ========================================================================= */
function openSettingsModal() {
  const modal = document.getElementById('modal-root');
  if (!modal) return;
  modal.hidden = false;
  modal.innerHTML = `
    <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem;">
        <h3 id="modal-title" style="margin:0; font-size:1.15rem;">Install Offline App &amp; Manage Progress</h3>
        <button type="button" class="btn btn-sm" data-action="close-modal">Close ✕</button>
      </div>

      <div class="callout" style="margin-bottom:1rem; font-size:0.85rem;">
        <strong>📱 Install as a Standalone Hospital App (Works 100% Offline in Basements/Elevators):</strong>
        <ul style="margin:0.4rem 0 0; padding-left:1.2rem;">
          <li><strong>iPhone / iPad (Safari):</strong> Tap <strong>Share</strong> &rarr; <strong>Add to Home Screen</strong>.</li>
          <li><strong>Android / Desktop Chrome or Edge:</strong> Click the <strong>Install App</strong> icon in the address bar (or header button when available).</li>
        </ul>
      </div>

      <div style="margin-bottom:1rem;">
        <strong style="font-size:0.9rem;">Backup or Restore Spaced-Repetition Progress</strong>
        <p style="font-size:0.82rem; color:var(--text-muted); margin:0.2rem 0 0.6rem;">
          Your flashcard intervals, Difficult Concepts Queue, and solved cases are saved locally on this device.
        </p>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-sm btn-accent" data-action="export-progress">⬇ Download Backup (.json)</button>
          <label class="btn btn-sm" style="cursor:pointer;">
            ⬆ Import Backup
            <input type="file" id="import-json-input" accept="application/json" hidden />
          </label>
          <button type="button" class="btn btn-sm btn-danger-soft" data-action="reset-all-progress">Reset All Progress</button>
        </div>
      </div>
    </div>
  `;
}

/* =========================================================================
   MAIN RENDER & EVENT DELEGATION
   ========================================================================= */
function render() {
  syncHeaderBadges();
  const main = document.getElementById('app-main');
  if (!main) return;

  if (ui.tab === 'backbone') main.innerHTML = renderBackboneView(ui.backbone, state.data.weakConcepts, state.data.watchedVideos);
  else if (ui.tab === 'hemostasis') {
    // Keep the tutor iframe mounted across re-renders so it doesn't reload
    if (!document.getElementById('hemo-frame')) main.innerHTML = renderHemostasisView();
  }
  else if (ui.tab === 'course') main.innerHTML = renderCourseView();
  else if (ui.tab === 'heparin') main.innerHTML = renderHeparinView(ui.heparin, state.data.heparinLessons);
  else if (ui.tab === 'cascade') main.innerHTML = renderCascadeView();
  else if (ui.tab === 'cases') main.innerHTML = renderCasesView();
  else if (ui.tab === 'recall') main.innerHTML = renderRecallView();
  else if (ui.tab === 'lab') main.innerHTML = renderLabView();

  if (ui.tab === 'hemostasis') wireHemostasisFrame();

  // Wire live Heparin Drips Calculators without losing focus on keystroke
  const hepWeight = document.getElementById('hep-calc-weight');
  const hepBolus = document.getElementById('hep-calc-bolus');
  if (hepWeight && hepBolus) {
    const syncStart = () => {
      ui.heparin.startCalc.weight = hepWeight.value;
      ui.heparin.startCalc.includeBolus = hepBolus.value;
      const w = Number(hepWeight.value);
      const ok = Number.isFinite(w) && w >= 20 && w <= 250;
      const outL = document.getElementById('hep-out-loading');
      const outI = document.getElementById('hep-out-infusion');
      if (outL) outL.textContent = ok ? (hepBolus.value === 'yes' ? Math.min(w * 80, 10000).toLocaleString() : '0') : '—';
      if (outI) outI.textContent = ok ? (w * 18).toLocaleString() : '—';
    };
    hepWeight.addEventListener('input', syncStart);
    hepBolus.addEventListener('change', syncStart);
  }

  const hepRate = document.getElementById('hep-rev-rate');
  const hepWin = document.getElementById('hep-rev-window');
  const hepExtra = document.getElementById('hep-rev-bolus');
  if (hepRate && hepWin && hepExtra) {
    const syncRev = () => {
      ui.heparin.reverseCalc.rate = hepRate.value;
      ui.heparin.reverseCalc.windowHours = Number(hepWin.value);
      ui.heparin.reverseCalc.recentBolus = hepExtra.value;
      const r = Number(hepRate.value);
      const b = Number(hepExtra.value);
      const h = Number(hepWin.value);
      const ok = Number.isFinite(r) && Number.isFinite(b) && r >= 0 && r <= 10000 && b >= 0 && b <= 20000;
      const u = ok ? r * h + b : 0;
      const outU = document.getElementById('hep-out-total-u');
      const outP = document.getElementById('hep-out-protamine');
      const outN = document.getElementById('hep-out-note');
      if (outU) outU.textContent = ok ? u.toLocaleString() : '—';
      if (outP) outP.textContent = ok ? Math.min(u / 100, 50).toFixed(1) : '—';
      if (outN) {
        outN.textContent = ok
          ? `${u > 5000 ? '50 mg initial cap applied. ' : ''}Verify actual administered units from pump/MAR and time elapsed since discontinuation.`
          : 'Enter valid non-negative infusion and bolus values.';
      }
    };
    hepRate.addEventListener('input', syncRev);
    hepWin.addEventListener('change', syncRev);
    hepExtra.addEventListener('input', syncRev);
  }

  const searchInput = document.getElementById('matrix-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      ui.matrixSearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const nextInput = document.getElementById('matrix-search-input');
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(pos, pos);
      }
    });
  }
}

document.addEventListener('click', (e) => {
  const tabBtn = e.target.closest('[data-tab]');
  if (tabBtn) {
    setTab(tabBtn.dataset.tab);
    return;
  }

  const actionEl = e.target.closest('[data-action]');
  if (!actionEl) {
    if (e.target.id === 'modal-root') {
      e.target.hidden = true;
    }
    return;
  }

  const action = actionEl.dataset.action;

  switch (action) {
    // Backbone Study Sheet Actions
    case 'bb-play-video': {
      const vid = actionEl.dataset.vid;
      if (ui.backbone.activeVideoId === vid) {
        ui.backbone.activeVideoId = null;
      } else {
        ui.backbone.activeVideoId = vid;
        if (actionEl.dataset.overlay) {
          ui.backbone.overlay = actionEl.dataset.overlay;
        }
      }
      render();
      break;
    }
    case 'bb-close-video':
      ui.backbone.activeVideoId = null;
      render();
      break;
    case 'bb-toggle-watched':
      state.toggleVideoWatched(actionEl.dataset.vid);
      render();
      break;
    case 'bb-toggle-videos-panel':
      ui.backbone.videosCollapsed = !ui.backbone.videosCollapsed;
      render();
      break;
    case 'bb-set-mode':
      ui.backbone.mode = actionEl.dataset.mode;
      render();
      break;
    case 'bb-set-overlay':
      ui.backbone.overlay = ui.backbone.overlay === actionEl.dataset.overlay && actionEl.dataset.overlay !== 'all'
        ? 'all'
        : actionEl.dataset.overlay;
      render();
      break;
    case 'bb-click-node':
      ui.backbone.selectedNodeId = actionEl.dataset.node;
      if (ui.backbone.mode === 'blank') {
        ui.backbone.blankRevealed.add(actionEl.dataset.node);
      }
      render();
      break;
    case 'bb-reveal-item':
      ui.backbone.blankRevealed.add(actionEl.dataset.id);
      render();
      break;
    case 'bb-grade-item': {
      const itemId = actionEl.dataset.id;
      const concept = actionEl.dataset.concept;
      const ok = actionEl.dataset.ok === '1';
      ui.backbone.blankRevealed.add(itemId);
      ui.backbone.blankGrades[itemId] = ok ? 'ok' : 'miss';
      if (ok) {
        state.reinforceConcept(concept, 1);
      } else {
        state.flagDifficultConcept(concept, 2);
        showToast(`Queued for repetition: ${CONCEPT_LABELS[concept] || concept}`);
      }
      render();
      break;
    }
    case 'bb-reset-blank':
      ui.backbone.blankRevealed.clear();
      ui.backbone.blankGrades = {};
      ui.backbone.selectedNodeId = null;
      render();
      break;
    case 'bb-reveal-all-blank':
      BACKBONE_SVG_NODES.forEach((n) => ui.backbone.blankRevealed.add(n.id));
      BACKBONE_SHEET_ITEMS.forEach((sec) => sec.items.forEach((it) => ui.backbone.blankRevealed.add(it.id)));
      render();
      break;
    case 'bb-guided-answer': {
      const stepObj = GUIDED_BACKBONE_STEPS[ui.backbone.guidedIdx];
      const chosen = Number(actionEl.dataset.opt);
      ui.backbone.guidedChosen = chosen;
      if (stepObj) {
        if (chosen === stepObj.correct) {
          state.reinforceConcept(stepObj.conceptTag, 1);
          state.recordCascadeQuizScore(Math.max(state.data.cascadeQuizBest || 0, Math.round(((ui.backbone.guidedIdx + 1) / GUIDED_BACKBONE_STEPS.length) * 10)));
        } else {
          state.flagDifficultConcept(stepObj.conceptTag, 2);
          showToast(`Added to Difficult Queue: ${CONCEPT_LABELS[stepObj.conceptTag] || stepObj.conceptTag}`);
        }
      }
      render();
      break;
    }
    case 'bb-guided-prev':
      ui.backbone.guidedIdx = Math.max(0, ui.backbone.guidedIdx - 1);
      ui.backbone.guidedChosen = null;
      render();
      break;
    case 'bb-guided-next':
      ui.backbone.guidedIdx = Math.min(GUIDED_BACKBONE_STEPS.length - 1, ui.backbone.guidedIdx + 1);
      ui.backbone.guidedChosen = null;
      render();
      break;

    case 'drill-weak-spots':
      setTab('recall', { recallFilter: 'weak' });
      break;
    case 'go-heparin':
      setTab('heparin');
      break;
    case 'go-hemostasis':
      setTab('hemostasis');
      break;
    case 'hep-goto':
      ui.heparin.page = Number(actionEl.dataset.page);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    case 'hep-answer': {
      const lIdx = Number(actionEl.dataset.lesson);
      const qIdx = Number(actionEl.dataset.q);
      const oIdx = Number(actionEl.dataset.opt);
      ui.heparin.answers[`${lIdx}-${qIdx}`] = oIdx;
      const lesson = HEPARIN_LESSONS[lIdx];
      const qItem = lesson?.quiz?.[qIdx];
      if (qItem) {
        if (oIdx === qItem.correct) {
          state.reinforceConcept(qItem.conceptTag, 1);
        } else {
          state.flagDifficultConcept(qItem.conceptTag, 2);
          showToast(`Added to Difficult Queue: ${CONCEPT_LABELS[qItem.conceptTag] || qItem.conceptTag}`);
        }
      }
      render();
      break;
    }
    case 'hep-complete-next': {
      const lIdx = Number(actionEl.dataset.lesson);
      state.completeHeparinLesson(lIdx);
      ui.heparin.page = lIdx === HEPARIN_LESSONS.length - 1 ? 7 : lIdx + 1;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }
    case 'hep-print':
      window.print();
      break;
    case 'hep-reset':
      if (window.confirm('Reset Heparin Drips Lab lesson progress and quiz answers?')) {
        state.resetHeparinLessons();
        ui.heparin.answers = {};
        ui.heparin.page = -1;
        showToast('Heparin Drips Lab progress reset');
        render();
      }
      break;
    case 'go-cascade-quiz':
      startCascadeQuiz();
      setTab('cascade', { cascadeMode: 'quiz' });
      break;
    case 'go-cases':
      setTab('cases');
      break;
    case 'go-recall':
      setTab('recall', { recallFilter: 'due' });
      break;
    case 'toggle-module':
      ui.expandedModuleId = ui.expandedModuleId === actionEl.dataset.mod ? null : actionEl.dataset.mod;
      render();
      break;
    case 'answer-module-q': {
      const mod = MODULES.find((m) => m.id === actionEl.dataset.mod);
      const qIdx = Number(actionEl.dataset.q);
      const optIdx = Number(actionEl.dataset.opt);
      if (mod && mod.checkpoint[qIdx]) {
        const item = mod.checkpoint[qIdx];
        const ok = optIdx === item.correct;
        state.recordModuleCheckpoint(mod.id, qIdx, optIdx, ok, item.conceptTag);
        if (!ok) showToast(`Queued for repetition: ${CONCEPT_LABELS[item.conceptTag] || item.conceptTag}`);
        render();
      }
      break;
    }
    case 'reset-module':
      state.resetModuleCheckpoint(actionEl.dataset.mod);
      render();
      break;

    // Cascade Actions
    case 'set-cascade-mode':
      ui.cascadeMode = actionEl.dataset.mode;
      if (ui.cascadeMode === 'quiz' && ui.cascadeQuizQueue.length === 0) startCascadeQuiz();
      render();
      break;
    case 'set-cascade-filter':
      ui.cascadeFilter = actionEl.dataset.filter;
      render();
      break;
    case 'click-factor':
      ui.revealedSet.add(actionEl.dataset.id);
      ui.selectedFactorId = actionEl.dataset.id;
      render();
      break;
    case 'toggle-reveal-all':
      if (ui.revealedSet.size === CASCADE_FACTORS.length) {
        ui.revealedSet.clear();
        ui.selectedFactorId = null;
      } else {
        CASCADE_FACTORS.forEach((f) => ui.revealedSet.add(f.id));
      }
      render();
      break;
    case 'bookmark-concept': {
      const added = state.toggleConceptBookmark(actionEl.dataset.concept);
      showToast(added ? 'Concept added to Difficult Queue!' : 'Removed from Difficult Queue');
      render();
      break;
    }
    case 'restart-cascade-quiz':
      startCascadeQuiz();
      render();
      break;
    case 'guess-cascade-slot': {
      const targetId = ui.cascadeQuizQueue[ui.cascadeQuizIndex];
      const target = CASCADE_FACTORS.find((f) => f.id === targetId);
      if (!target) break;
      const chosenRoman = actionEl.dataset.roman;
      if (chosenRoman === target.roman) {
        if (!ui.cascadeQuizFeedback || ui.cascadeQuizFeedback.ok) {
          ui.cascadeQuizScore += 1;
        }
        state.reinforceConcept(target.conceptTag, 1);
        ui.cascadeQuizIndex += 1;
        ui.cascadeQuizFeedback = {
          ok: true,
          msg: `✓ Correct! Factor ${target.roman} (${target.name}) — ${target.mnemonic}`
        };
        if (ui.cascadeQuizIndex >= ui.cascadeQuizQueue.length) {
          state.recordCascadeQuizScore(ui.cascadeQuizScore);
        }
      } else {
        state.flagDifficultConcept(target.conceptTag, 2);
        ui.cascadeQuizFeedback = {
          ok: false,
          msg: `✗ Not Factor ${chosenRoman}. Think about ${target.slotHint} (${target.halfLifeLabel}) — try again! (Queued for review)`
        };
      }
      render();
      break;
    }

    // Clinical Cases Actions
    case 'set-case-filter':
      ui.caseFilter = actionEl.dataset.filter;
      render();
      break;
    case 'select-case':
      ui.activeCaseId = actionEl.dataset.case;
      render();
      break;
    case 'answer-case-stage': {
      const c = CLINICAL_CASES.find((x) => x.id === actionEl.dataset.case);
      const sIdx = Number(actionEl.dataset.stage);
      const oIdx = Number(actionEl.dataset.opt);
      if (c && c.stages[sIdx]) {
        const st = c.stages[sIdx];
        const ok = oIdx === st.correct;
        state.recordCaseStage(c.id, sIdx, oIdx, ok, st.conceptTag);
        if (!ok) showToast(`Added to Difficult Queue: ${CONCEPT_LABELS[st.conceptTag] || st.conceptTag}`);
        render();
      }
      break;
    }
    case 'reset-case':
      state.resetCase(actionEl.dataset.case);
      render();
      break;
    case 'next-case': {
      const idx = CLINICAL_CASES.findIndex((x) => x.id === actionEl.dataset.case);
      const next = CLINICAL_CASES[(idx + 1) % CLINICAL_CASES.length];
      ui.activeCaseId = next.id;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }

    // Active Recall Actions
    case 'set-recall-filter':
      ui.recallFilter = actionEl.dataset.filter;
      buildRecallQueue();
      render();
      break;
    case 'reveal-card':
      ui.recallRevealed = true;
      render();
      break;
    case 'grade-card':
      advanceRecallCard(Number(actionEl.dataset.grade));
      break;

    // Lab & Reversal Actions
    case 'set-lab-mode':
      ui.labMode = actionEl.dataset.mode;
      render();
      break;
    case 'answer-lab-quiz': {
      const ch = RANDOM_LAB_CHALLENGES[ui.labQuizIdx % RANDOM_LAB_CHALLENGES.length];
      const oIdx = Number(actionEl.dataset.opt);
      ui.labQuizChosen = oIdx;
      const ok = oIdx === ch.correct;
      state.recordLabQuizAttempt(ok, ch.conceptTag);
      if (!ok) showToast(`Added to Difficult Queue: ${CONCEPT_LABELS[ch.conceptTag] || ch.conceptTag}`);
      render();
      break;
    }
    case 'next-lab-quiz':
      ui.labQuizIdx = (ui.labQuizIdx + 1) % RANDOM_LAB_CHALLENGES.length;
      ui.labQuizChosen = null;
      render();
      break;
    case 'set-decoder':
      ui.decoder[actionEl.dataset.key] = actionEl.dataset.val;
      render();
      break;
    case 'toggle-matrix-mask':
      ui.matrixMaskTx = !ui.matrixMaskTx;
      ui.unmaskedMatrixRows.clear();
      render();
      break;
    case 'unmask-row':
      ui.unmaskedMatrixRows.add(actionEl.dataset.row);
      render();
      break;

    // Modal Actions
    case 'close-modal':
      document.getElementById('modal-root').hidden = true;
      break;
    case 'export-progress': {
      const blob = new Blob([state.exportJSON()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `hemeward-progress-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Progress backup downloaded');
      break;
    }
    case 'reset-all-progress':
      if (window.confirm('Reset all mastery stats, solved cases, and spaced-repetition intervals?')) {
        state.resetAll();
        buildRecallQueue();
        document.getElementById('modal-root').hidden = true;
        showToast('All course progress reset');
        render();
      }
      break;
  }
});

document.addEventListener('change', (e) => {
  if (e.target.matches('[data-action="select-recall-category"]')) {
    if (e.target.value) {
      ui.recallFilter = e.target.value;
      buildRecallQueue();
      render();
    }
  }
  if (e.target.id === 'import-json-input' && e.target.files?.[0]) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        state.importJSON(String(reader.result));
        buildRecallQueue();
        document.getElementById('modal-root').hidden = true;
        showToast('Progress restored successfully!');
        render();
      } catch {
        showToast('Invalid backup JSON file');
      }
    };
    reader.readAsText(e.target.files[0]);
  }
});

// Keyboard shortcuts for rapid active recall
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (ui.tab !== 'recall' || !ui.recallCurrentId) return;

  if (e.code === 'Space' && !ui.recallRevealed) {
    e.preventDefault();
    ui.recallRevealed = true;
    render();
  } else if (ui.recallRevealed && ['1', '2', '3'].includes(e.key)) {
    e.preventDefault();
    advanceRecallCard(Number(e.key));
  }
});

// Header Controls & PWA Lifecycle
document.getElementById('brand-home')?.addEventListener('click', () => setTab('backbone'));
document.getElementById('weak-spot-pill')?.addEventListener('click', () => {
  const hasWeak = state.getWeakConceptEntries().length > 0;
  setTab('recall', { recallFilter: hasWeak ? 'weak' : 'due' });
});
document.getElementById('how-to-install-btn')?.addEventListener('click', openSettingsModal);
document.getElementById('theme-toggle')?.addEventListener('click', () => {
  const next = state.data.theme === 'dark' ? 'light' : 'dark';
  state.setTheme(next);
  applyTheme(next);
});

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const btn = document.getElementById('install-btn');
  if (btn) btn.hidden = false;
});

document.getElementById('install-btn')?.addEventListener('click', async () => {
  if (!deferredInstallPrompt) {
    openSettingsModal();
    return;
  }
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  document.getElementById('install-btn').hidden = true;
});

if ('serviceWorker' in navigator) {
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Boot
applyTheme(state.data.theme);
const initialHash = location.hash.replace('#', '');
if (['backbone', 'hemostasis', 'course', 'heparin', 'cascade', 'cases', 'recall', 'lab'].includes(initialHash)) {
  ui.tab = initialHash;
}
buildRecallQueue();
render();
