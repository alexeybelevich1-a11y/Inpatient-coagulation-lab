import { BACKBONE_VIDEOS, BACKBONE_SVG_NODES, BACKBONE_SHEET_ITEMS, GUIDED_BACKBONE_STEPS } from './data/backbone.js';
import { CASCADE_FACTORS, AUXILIARY_FACTORS, CONCEPT_LABELS } from './data/factors.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function nodeMatchesOverlay(node, overlay) {
  if (!overlay || overlay === 'all') return true;
  if (overlay === 'burst') return Boolean(node.burstOrigin || node.burstTarget || node.id === 'bb-f13');
  if (overlay === 'vitk') return Boolean(node.vitk);
  if (overlay === 'cryo') return Boolean(node.cryo);
  if (overlay === 'pcc') return Boolean(node.pcc);
  if (overlay === 'ffp' || overlay === 'wb') return node.id !== 'bb-tf' && (overlay === 'wb' || node.id !== 'bb-plt');
  if (overlay === 'pt_ptt') return node.pathway === 'ptt' || node.pathway === 'pt' || node.pathway === 'common';
  return true;
}

export function renderBackboneSVG(bbState, guidedFocusIds = null) {
  const { mode, overlay, selectedNodeId, blankRevealed, blankGrades } = bbState;
  const isBlankMode = mode === 'blank';
  const isGuided = mode === 'guided' && Array.isArray(guidedFocusIds);

  const burstHighlight = overlay === 'burst';

  // Beaded fibrin polymer chains at bottom-right (just like the handwritten sheet!)
  const beadsX = [622, 640, 658, 676, 694, 712];
  const f13Visible = !isBlankMode || blankRevealed.has('bb-f13');

  const nodesSvg = BACKBONE_SVG_NODES.map((n) => {
    const revealed = !isBlankMode || blankRevealed.has(n.id);
    const grade = blankGrades[n.id]; // 'ok' | 'miss' | undefined
    const isSelected = selectedNodeId === n.id;

    let highlighted = false;
    let dimmed = false;

    if (isGuided) {
      if (guidedFocusIds.length > 0) {
        highlighted = guidedFocusIds.includes(n.id);
        dimmed = !highlighted;
      }
    } else if (overlay && overlay !== 'all') {
      highlighted = nodeMatchesOverlay(n, overlay);
      dimmed = !highlighted;
    }

    const strokeColor =
      isBlankMode && grade === 'ok'
        ? 'var(--success)'
        : isBlankMode && grade === 'miss'
        ? 'var(--danger)'
        : n.pathway === 'ptt'
        ? 'var(--intrinsic)'
        : n.pathway === 'pt'
        ? 'var(--extrinsic)'
        : n.pathway === 'crosslink'
        ? 'var(--cross)'
        : n.pathway === 'burst'
        ? 'var(--success)'
        : 'var(--common)';

    const groupCls = [
      'bb-svg-node',
      isSelected ? 'is-selected' : '',
      highlighted ? 'is-highlighted' : '',
      dimmed ? 'is-dimmed' : ''
    ]
      .filter(Boolean)
      .join(' ');

    return `
      <g class="${groupCls}" data-action="bb-click-node" data-node="${n.id}" role="button" tabindex="0">
        <circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="var(--surface)" stroke="${strokeColor}" stroke-width="${isSelected || highlighted ? '3' : '2'}" />
        ${
          revealed
            ? `
            <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="800">${esc(n.label)}</text>
            ${
              n.crossedOut
                ? `
                <line x1="${n.x - 18}" y1="${n.y - 18}" x2="${n.x + 18}" y2="${n.y + 18}" stroke="var(--danger)" stroke-width="3" stroke-linecap="round"/>
                <line x1="${n.x + 18}" y1="${n.y - 18}" x2="${n.x - 18}" y2="${n.y + 18}" stroke="var(--danger)" stroke-width="3" stroke-linecap="round"/>
              `
                : ''
            }
            <text x="${n.x}" y="${n.y + n.r + 14}" text-anchor="middle" fill="var(--text-muted)" font-size="10.5" font-weight="700">${esc(n.sub)}</text>
          `
            : `
            <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" fill="var(--accent)" font-size="15" font-weight="800">?</text>
            <text x="${n.x}" y="${n.y + n.r + 13}" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" font-weight="600">${esc(n.blankPrompt)}</text>
          `
        }
      </g>
    `;
  }).join('');

  return `
    <div class="bb-svg-wrap">
      <svg viewBox="0 0 760 475" class="bb-svg" aria-label="Interactive TENET of Hematology Coagulation Cascade">
        <defs>
          <marker id="arr-base" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
          </marker>
          <marker id="arr-burst" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--success)" />
          </marker>
        </defs>

        <!-- Sheet Top Headers (matching handwritten sheet) -->
        <text x="90" y="36" text-anchor="middle" fill="var(--intrinsic)" font-size="16" font-weight="800">PTT</text>
        <line x1="60" y1="43" x2="120" y2="43" stroke="var(--intrinsic)" stroke-width="2.2" />

        <text x="380" y="34" text-anchor="middle" fill="var(--text-muted)" font-size="13" font-weight="700" letter-spacing="0.06em">TENET OF HEMATOLOGY</text>

        <text x="568" y="36" text-anchor="middle" fill="var(--extrinsic)" font-size="16" font-weight="800">PT</text>
        <line x1="544" y1="43" x2="592" y2="43" stroke="var(--extrinsic)" stroke-width="2.2" />

        <!-- Forward Cascade Connectors -->
        <!-- PTT Diagonal: XII -> XI -> IX -> VIII -> X -->
        <line x1="113" y1="110" x2="141" y2="128" stroke="var(--text-muted)" stroke-width="1.8" marker-end="url(#arr-base)" />
        <line x1="183" y1="156" x2="211" y2="173" stroke="var(--text-muted)" stroke-width="1.8" marker-end="url(#arr-base)" />
        <line x1="254" y1="197" x2="280" y2="210" stroke="var(--text-muted)" stroke-width="1.8" marker-end="url(#arr-base)" />
        <line x1="326" y1="228" x2="364" y2="238" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#arr-base)" />

        <!-- PT Diagonal: TF -> VII -> X -->
        <line x1="550" y1="111" x2="512" y2="140" stroke="var(--text-muted)" stroke-width="1.8" marker-end="url(#arr-base)" />
        <line x1="472" y1="173" x2="414" y2="225" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#arr-base)" />

        <!-- Common Trunk: X -> (II -> IIa) -> (I -> Ia) -->
        <line x1="392" y1="271" x2="392" y2="308" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#arr-base)" />
        <line x1="358" y1="322" x2="429" y2="322" stroke="var(--common)" stroke-width="2.4" marker-end="url(#arr-base)" />

        <line x1="440" y1="344" x2="398" y2="388" stroke="var(--text-muted)" stroke-width="1.8" marker-end="url(#arr-base)" />
        <line x1="358" y1="400" x2="430" y2="400" stroke="var(--common)" stroke-width="2.4" marker-end="url(#arr-base)" />

        <!-- Factor XIII Cross-link Arrow -->
        <line x1="552" y1="422" x2="486" y2="406" stroke="var(--cross)" stroke-width="2" marker-end="url(#arr-base)" />

        <!-- Curved THROMBIN BURST Feedback Arcs from IIa (458, 322) -->
        <g class="bb-burst-group ${burstHighlight ? 'burst-active' : ''}">
          <!-- Sweeping trunk from IIa underneath II back to XI, VIII, V, and Platelets -->
          <path d="M 438 338 C 360 375, 200 372, 162 172" fill="none" stroke="var(--success)" stroke-width="${burstHighlight ? '2.8' : '1.6'}" stroke-dasharray="5 4" marker-end="url(#arr-burst)" opacity="${burstHighlight ? '1' : '0.62'}" />
          <path d="M 255 352 C 258 310, 278 278, 295 249" fill="none" stroke="var(--success)" stroke-width="${burstHighlight ? '2.6' : '1.5'}" stroke-dasharray="5 4" marker-end="url(#arr-burst)" opacity="${burstHighlight ? '1' : '0.58'}" />
          <path d="M 235 344 C 245 240, 315 152, 370 183" fill="none" stroke="var(--success)" stroke-width="${burstHighlight ? '2.6' : '1.5'}" stroke-dasharray="5 4" marker-end="url(#arr-burst)" opacity="${burstHighlight ? '1' : '0.58'}" />
          <path d="M 278 356 C 230 365, 185 376, 150 386" fill="none" stroke="var(--success)" stroke-width="${burstHighlight ? '2.6' : '1.5'}" stroke-dasharray="5 4" marker-end="url(#arr-burst)" opacity="${burstHighlight ? '1' : '0.62'}" />
          <path d="M 480 336 C 518 358, 548 384, 566 404" fill="none" stroke="var(--success)" stroke-width="${burstHighlight ? '2.4' : '1.4'}" stroke-dasharray="4 4" marker-end="url(#arr-burst)" opacity="${burstHighlight ? '0.95' : '0.5'}" />
          <text x="208" y="344" text-anchor="middle" fill="var(--success)" font-size="11" font-weight="800">Thrombin Burst</text>
        </g>

        <!-- Right Curly Brace for Common Pathway ("Small Bills 1, 2, 5, 10") -->
        <path d="M 502 180 C 516 180, 514 282, 528 292 C 514 302, 516 410, 502 410" fill="none" stroke="var(--border-strong)" stroke-width="2.2" />
        <text x="538" y="286" fill="var(--common)" font-size="12.5" font-weight="800">Common Pathway</text>
        <text x="538" y="305" fill="var(--text-muted)" font-size="11.5" font-weight="700">
          ${!isBlankMode || blankRevealed.has('bs-bills') ? 'Small Bills (1, 2, 5, 10)' : 'Small Bills (?, ?, ?, ?)'}
        </text>

        <!-- Beaded Cross-Linked Fibrin Clot Sketch (Bottom Right, matching handwritten drawing) -->
        <g opacity="${f13Visible ? '1' : '0.35'}">
          <line x1="622" y1="420" x2="712" y2="420" stroke="var(--cross)" stroke-width="1.8" />
          <line x1="622" y1="440" x2="712" y2="440" stroke="var(--cross)" stroke-width="1.8" />
          ${beadsX
            .map(
              (bx) => `
              ${f13Visible ? `<line x1="${bx}" y1="420" x2="${bx}" y2="440" stroke="var(--cross)" stroke-width="1.8" />` : ''}
              <circle cx="${bx}" cy="420" r="4.5" fill="var(--surface)" stroke="var(--cross)" stroke-width="1.8" />
              <circle cx="${bx}" cy="440" r="4.5" fill="var(--surface)" stroke="var(--cross)" stroke-width="1.8" />
            `
            )
            .join('')}
          <text x="667" y="458" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-weight="700">Crosslinked Clot</text>
        </g>

        <!-- Interactive Factor Nodes -->
        ${nodesSvg}
      </svg>
    </div>
  `;
}

export function renderBackboneView(bbState, weakConcepts, watchedVideos = {}) {
  const { mode, overlay, selectedNodeId, blankRevealed, blankGrades, guidedIdx, guidedChosen, activeVideoId, videosCollapsed } = bbState;

  const watchedCount = BACKBONE_VIDEOS.filter((v) => watchedVideos[v.id]).length;
  const activeVideo = BACKBONE_VIDEOS.find((v) => v.id === activeVideoId);

  const videosPanelHtml = `
    <div class="card" style="margin-bottom:1rem; padding:0.85rem 1rem;">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.5rem;">
        <div style="display:flex; align-items:center; gap:0.55rem; flex-wrap:wrap;">
          <strong style="font-size:0.94rem;">🎬 Companion Video Lectures</strong>
          <span class="badge badge-common">${watchedCount}/${BACKBONE_VIDEOS.length} Watched</span>
          <span style="font-size:0.78rem; color:var(--text-muted);">Watch inline while tracing the Backbone Sheet below, or open in YouTube</span>
        </div>
        <button type="button" class="btn btn-sm" data-action="bb-toggle-videos-panel">
          ${videosCollapsed ? 'Show Lectures ▼' : 'Minimize ▲'}
        </button>
      </div>

      ${
        videosCollapsed
          ? ''
          : `
          <div class="grid-3" style="margin-top:0.8rem;">
            ${BACKBONE_VIDEOS.map((v) => {
              const isPlaying = activeVideoId === v.id;
              const isWatched = Boolean(watchedVideos[v.id]);
              return `
                <div class="video-card ${isPlaying ? 'is-playing' : ''}">
                  <div>
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.35rem; margin-bottom:0.35rem;">
                      <span class="badge ${v.badgeClass}">${esc(v.tag)}</span>
                      <span class="mono" style="font-size:0.73rem; color:var(--text-muted);">${esc(v.duration)}</span>
                    </div>
                    <div style="font-weight:800; font-size:0.92rem; line-height:1.3;">${esc(v.title)}</div>
                    <div style="font-size:0.77rem; color:var(--accent); font-weight:600; margin:0.15rem 0 0.4rem;">${esc(v.channel)}</div>
                    <p style="margin:0; font-size:0.8rem; color:var(--text-muted); line-height:1.45;">${esc(v.summary)}</p>
                  </div>

                  <div style="display:flex; flex-wrap:wrap; gap:0.38rem; margin-top:0.75rem; padding-top:0.65rem; border-top:1px solid var(--border);">
                    <button type="button" class="btn btn-sm ${isPlaying ? 'btn-danger-soft' : 'btn-accent'}"
                      data-action="bb-play-video" data-vid="${v.id}" data-overlay="${v.overlay}">
                      ${isPlaying ? '⏹ Close Player' : '▶ Watch Inline'}
                    </button>
                    <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">
                      ↗ YouTube
                    </a>
                    <button type="button" class="btn btn-sm ${isWatched ? 'btn-success-soft' : ''}"
                      data-action="bb-toggle-watched" data-vid="${v.id}" title="Mark lecture watched">
                      ${isWatched ? '✓ Watched' : 'Mark Watched'}
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          ${
            activeVideo
              ? `
              <div class="video-player-drawer">
                <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.55rem;">
                  <div style="font-size:0.85rem;">
                    <strong>Now Playing:</strong> ${esc(activeVideo.title)} <span style="color:var(--text-muted);">(${esc(activeVideo.channel)}) &mdash; Cascade spotlight synced below ↓</span>
                  </div>
                  <div style="display:flex; gap:0.4rem;">
                    <a href="${esc(activeVideo.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">↗ Open on YouTube</a>
                    <button type="button" class="btn btn-sm" data-action="bb-close-video">Close ✕</button>
                  </div>
                </div>
                <div class="video-embed-wrap">
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/${esc(activeVideo.videoId)}?rel=0"
                    title="${esc(activeVideo.title)}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            `
              : ''
          }
        `
      }
    </div>
  `;

  const weakEntries = Object.entries(weakConcepts || {})
    .filter(([, w]) => w > 0)
    .sort((a, b) => b[1] - a[1]);

  const weakAlertHtml =
    weakEntries.length > 0
      ? `
      <div class="callout callout-danger" style="margin-bottom:1rem; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem;">
        <div>
          <strong>🔥 Targeted Repetition Queue (${weakEntries.length} Difficult Concept${weakEntries.length === 1 ? '' : 's'})</strong>
          <div style="display:flex; flex-wrap:wrap; gap:0.35rem; margin-top:0.4rem;">
            ${weakEntries
              .map(([tag, w]) => `<span class="badge badge-danger">${esc(CONCEPT_LABELS[tag] || tag)} &middot; ${w}</span>`)
              .join('')}
          </div>
        </div>
        <button type="button" class="btn btn-sm btn-danger-soft" data-action="drill-weak-spots">⚡ Drill Weak Spots Now</button>
      </div>
    `
      : '';

  const totalBlankItems =
    BACKBONE_SVG_NODES.length +
    BACKBONE_SHEET_ITEMS.reduce((acc, sec) => acc + sec.items.length, 0);
  const gradedCount = Object.keys(blankGrades).length;
  const okCount = Object.values(blankGrades).filter((v) => v === 'ok').length;

  const headerHtml = `
    ${weakAlertHtml}
    <div class="section-header">
      <div>
        <h2 class="section-title">Backbone Study Sheet — TENET of Hematology</h2>
        <p class="section-subtitle">Your unified one-page spine: Cascade + Thrombin Burst + Vitamin K + Blood Products + Transfusion Thresholds</p>
      </div>
      <div class="segmented">
        <button type="button" class="seg-btn ${mode === 'blueprint' ? 'active' : ''}" data-action="bb-set-mode" data-mode="blueprint">👁 Study Blueprint</button>
        <button type="button" class="seg-btn ${mode === 'blank' ? 'active' : ''}" data-action="bb-set-mode" data-mode="blank">✍️ Blank-Sheet Recall</button>
        <button type="button" class="seg-btn ${mode === 'guided' ? 'active' : ''}" data-action="bb-set-mode" data-mode="guided">🎯 7-Step Builder</button>
        <button type="button" class="seg-btn ${mode === 'kinetics' ? 'active' : ''}" data-action="bb-set-mode" data-mode="kinetics">⏳ Half-Lives</button>
      </div>
    </div>
  `;

  if (mode === 'kinetics') {
    const sorted = [...CASCADE_FACTORS].sort((a, b) => a.halfLifeHours - b.halfLifeHours);
    const maxLog = Math.log10(260);
    return `
      ${headerHtml}
      <div class="card" style="margin-bottom:1.2rem;">
        <h3 style="margin:0 0 0.25rem; font-size:1.05rem;">Clotting Factor Half-Life Ladder (Shortest &rarr; Longest)</h3>
        <p style="margin:0 0 0.9rem; font-size:0.84rem; color:var(--text-muted);">
          <strong>Factor VII (4–6h)</strong> &amp; <strong>Protein C (6–8h)</strong> vanish first; <strong>Factor II (60–72h)</strong> anchors the 5-day warfarin bridge; <strong>Factor XIII (9–12d)</strong> lasts longest.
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
                <div class="mono" style="text-align:right; color:var(--text-muted);">${esc(f.halfLifeLabel.split(' ')[0])} ${esc(f.halfLifeLabel.split(' ')[1] || '')}</div>
              </div>
            `;
            })
            .join('')}
        </div>
      </div>

      <div class="grid-3">
        ${AUXILIARY_FACTORS.map(
          (a) => `
          <div class="card">
            <div style="font-weight:800; font-size:0.98rem; margin-bottom:0.25rem;">${esc(a.name)}</div>
            <div style="font-size:0.78rem; color:var(--accent); font-weight:600; margin-bottom:0.4rem;">${esc(a.role)}</div>
            <div class="mono" style="font-size:0.76rem; color:var(--text-muted); margin-bottom:0.5rem;">t&frac12;: ${esc(a.halfLifeLabel)} &middot; ${esc(a.synthesis)}</div>
            <div style="font-size:0.84rem; color:var(--text-muted); line-height:1.5;">${esc(a.pearl)}</div>
          </div>
        `
        ).join('')}
      </div>
    `;
  }

  // Mode 3: 7-Step Guided Builder
  if (mode === 'guided') {
    const stepObj = GUIDED_BACKBONE_STEPS[guidedIdx];
    const effectiveState = { ...bbState, overlay: stepObj.overlay || 'all' };
    const answered = guidedChosen !== null;
    const isRight = guidedChosen === stepObj.correct;

    return `
      ${headerHtml}
      <div class="grid-2" style="align-items:start;">
        <div class="card" style="padding:0.75rem;">
          ${renderBackboneSVG(effectiveState, stepObj.focusIds)}
        </div>

        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
            <span class="badge badge-common">Step ${stepObj.step} of ${GUIDED_BACKBONE_STEPS.length}</span>
            <div style="display:flex; gap:0.35rem;">
              <button type="button" class="btn btn-sm" ${guidedIdx === 0 ? 'disabled' : ''} data-action="bb-guided-prev">&larr; Prev</button>
              <button type="button" class="btn btn-sm" ${guidedIdx === GUIDED_BACKBONE_STEPS.length - 1 ? 'disabled' : ''} data-action="bb-guided-next">Skip &rarr;</button>
            </div>
          </div>

          <h3 style="margin:0 0 0.4rem; font-size:1.12rem;">${esc(stepObj.title)}</h3>
          <p style="margin:0 0 0.85rem; font-size:0.87rem; color:var(--text-muted);">${esc(stepObj.summary)}</p>

          <div style="background:var(--bg-elevated); border:1px solid var(--border); border-radius:var(--radius-sm); padding:0.9rem;">
            <div style="font-weight:700; font-size:0.92rem;">${esc(stepObj.question)}</div>
            <div class="choice-list">
              ${stepObj.options
                .map((opt, idx) => {
                  let cls = 'choice-btn';
                  if (answered) {
                    if (idx === stepObj.correct) cls += ' correct';
                    else if (idx === guidedChosen) cls += ' wrong';
                  }
                  return `
                    <button type="button" class="${cls}" ${answered ? 'disabled' : ''}
                      data-action="bb-guided-answer" data-opt="${idx}">
                      <span class="choice-letter">${String.fromCharCode(65 + idx)}</span>
                      <span>${esc(opt)}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>

            ${
              answered
                ? `
                <div class="callout ${isRight ? 'callout-success' : 'callout-danger'}" style="margin-top:0.8rem; font-size:0.85rem;">
                  <strong>${isRight ? '✓ Locked In:' : '✗ Queued for Spaced Repetition:'}</strong> ${esc(stepObj.takeaway)}
                </div>
                <div style="margin-top:0.8rem; display:flex; justify-content:flex-end;">
                  ${
                    guidedIdx < GUIDED_BACKBONE_STEPS.length - 1
                      ? `<button type="button" class="btn btn-accent" data-action="bb-guided-next">Next Layer (Step ${stepObj.step + 1}) &rarr;</button>`
                      : `<button type="button" class="btn btn-accent" data-action="bb-set-mode" data-mode="blank">Now Test Full Sheet From Memory &rarr;</button>`
                  }
                </div>
              `
                : ''
            }
          </div>
        </div>
      </div>
    `;
  }

  // Mode 1 (Blueprint) & Mode 2 (Blank-Sheet Recall) share the full top-to-bottom One-Page Sheet!
  const selectedNode = BACKBONE_SVG_NODES.find((n) => n.id === selectedNodeId);
  const isBlank = mode === 'blank';

  const overlayButtons = [
    { id: 'all', label: 'Full Sheet' },
    { id: 'burst', label: '⚡ Thrombin Burst' },
    { id: 'vitk', label: '💊 Warfarin (2+7=9,10)' },
    { id: 'cryo', label: '🧪 Cryo (Fib, XIII, VIII, vWF)' },
    { id: 'pcc', label: '💉 PCC (2, 7, 9, 10)' },
    { id: 'ffp', label: '🩸 FFP (All / FV & FXI)' }
  ];

  const topToolbar = isBlank
    ? `
      <div class="callout" style="margin-bottom:0.9rem; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem;">
        <div>
          <strong>✍️ Blank-Paper Recall Mode (${okCount}/${totalBlankItems} Knew Cold &middot; ${gradedCount} Checked)</strong>
          <div style="font-size:0.83rem; color:var(--text-muted);">
            Walk down your sheet from top to bottom: mentally recall each factor, formula, product recipe, and transfusion cutoff, then click to check &amp; self-grade!
          </div>
        </div>
        <div style="display:flex; gap:0.45rem;">
          <button type="button" class="btn btn-sm" data-action="bb-reset-blank">Mask All (Fresh Sheet)</button>
          <button type="button" class="btn btn-sm" data-action="bb-reveal-all-blank">Reveal Entire Sheet</button>
        </div>
      </div>
    `
    : `
      <div class="card" style="margin-bottom:0.9rem; padding:0.7rem 0.9rem; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.5rem;">
        <div style="display:flex; flex-wrap:wrap; gap:0.35rem; align-items:center;">
          <span style="font-size:0.78rem; font-weight:700; color:var(--text-muted); margin-right:0.25rem;">Spotlight Layer:</span>
          ${overlayButtons
            .map(
              (b) => `
              <button type="button" class="btn btn-sm ${overlay === b.id ? 'btn-accent' : ''}"
                data-action="bb-set-overlay" data-overlay="${b.id}">
                ${esc(b.label)}
              </button>
            `
            )
            .join('')}
        </div>
        <span style="font-size:0.78rem; color:var(--text-muted);">Click any circle or blood product to inspect</span>
      </div>
    `;

  const inspectorDrawer = selectedNode
    ? `
      <div class="card" style="margin-top:0.85rem; border-color:var(--accent);">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.6rem;">
          <div>
            <strong style="font-size:1rem;">${esc(selectedNode.title)}</strong>
            <p style="margin:0.25rem 0 0; font-size:0.86rem; color:var(--text-muted); line-height:1.55;">${esc(selectedNode.detail)}</p>
          </div>
          ${
            isBlank
              ? `
              <div style="display:flex; gap:0.4rem; flex-shrink:0;">
                <button type="button" class="btn btn-sm btn-success-soft" data-action="bb-grade-item" data-id="${selectedNode.id}" data-concept="${selectedNode.conceptTag}" data-ok="1">✓ Knew It</button>
                <button type="button" class="btn btn-sm btn-danger-soft" data-action="bb-grade-item" data-id="${selectedNode.id}" data-concept="${selectedNode.conceptTag}" data-ok="0">✗ Missed (Repeat)</button>
              </div>
            `
              : `
              <button type="button" class="btn btn-sm ${weakConcepts[selectedNode.conceptTag] ? 'btn-danger-soft' : ''}"
                data-action="bookmark-concept" data-concept="${selectedNode.conceptTag}">
                ${weakConcepts[selectedNode.conceptTag] ? '🔥 Flagged Difficult' : '📌 Flag Difficult'}
              </button>
            `
          }
        </div>
      </div>
    `
    : '';

  // Render Bottom Half of the Sheet (Mechanisms, Blood Products, Transfusion Thresholds)
  const bottomSectionsHtml = BACKBONE_SHEET_ITEMS.map((sec) => {
    return `
      <div style="margin-top:1.35rem;">
        <h3 style="margin:0 0 0.65rem; font-size:1rem; letter-spacing:-0.01em; color:var(--accent); text-transform:uppercase;">
          ${esc(sec.section)}
        </h3>
        <div class="grid-2">
          ${sec.items
            .map((item) => {
              const revealed = !isBlank || blankRevealed.has(item.id);
              const grade = blankGrades[item.id];
              const borderStyle =
                grade === 'ok'
                  ? 'border-color:var(--success);'
                  : grade === 'miss'
                  ? 'border-color:var(--danger);'
                  : item.overlay && overlay === item.overlay && !isBlank
                  ? 'border-color:var(--accent); box-shadow:0 0 0 2px var(--accent-soft);'
                  : '';

              return `
                <div class="card ${item.overlay && !isBlank ? 'card-interactive' : ''}"
                     style="padding:0.9rem 1rem; ${borderStyle}"
                     ${item.overlay && !isBlank ? `data-action="bb-set-overlay" data-overlay="${item.overlay}"` : ''}>
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem;">
                    <strong style="font-size:0.93rem;">${esc(item.label)}</strong>
                    ${
                      item.overlay && !isBlank
                        ? `<span class="badge badge-common">Highlight Cascade ↑</span>`
                        : grade === 'ok'
                        ? `<span class="badge badge-success">✓ Recalled</span>`
                        : grade === 'miss'
                        ? `<span class="badge badge-danger">↻ Queued</span>`
                        : ''
                    }
                  </div>

                  ${
                    revealed
                      ? `
                      <div class="mono" style="margin-top:0.45rem; padding:0.5rem 0.65rem; border-radius:6px; background:var(--bg-elevated); border:1px solid var(--border); font-size:0.84rem; font-weight:700; color:var(--text);">
                        ${esc(item.answer)}
                      </div>
                      <div style="margin-top:0.45rem; font-size:0.81rem; color:var(--text-muted); line-height:1.5;">
                        ${esc(item.note)}
                      </div>
                      ${
                        isBlank
                          ? `
                          <div style="margin-top:0.6rem; display:flex; gap:0.4rem;">
                            <button type="button" class="btn btn-sm btn-success-soft" data-action="bb-grade-item" data-id="${item.id}" data-concept="${item.conceptTag}" data-ok="1">✓ Knew It</button>
                            <button type="button" class="btn btn-sm btn-danger-soft" data-action="bb-grade-item" data-id="${item.id}" data-concept="${item.conceptTag}" data-ok="0">✗ Missed (Repeat)</button>
                          </div>
                        `
                          : ''
                      }
                    `
                      : `
                      <div style="margin-top:0.4rem; font-size:0.83rem; color:var(--text-muted);">${esc(item.cue)}</div>
                      <button type="button" class="btn btn-sm btn-accent" style="margin-top:0.6rem;" data-action="bb-reveal-item" data-id="${item.id}">
                        Reveal Answer
                      </button>
                    `
                  }
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }).join('');

  return `
    ${headerHtml}
    ${videosPanelHtml}
    ${topToolbar}
    <div class="card" style="padding:0.8rem;">
      ${renderBackboneSVG(bbState)}
    </div>
    ${inspectorDrawer}
    ${bottomSectionsHtml}
  `;
}
