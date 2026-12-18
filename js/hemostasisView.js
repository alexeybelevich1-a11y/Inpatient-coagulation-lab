/* =========================================================================
   Hemostasis, Step by Step
   Self-contained interactive tutor (hemostasis/index.html) shown inside the
   app in a same-origin iframe. The iframe is sized to its content so the page
   scrolls as one, and the tutor follows the app's light/dark theme.
   Progress is stored by the tutor itself in localStorage ('hemo-v1').
   ========================================================================= */

const SRC = './hemostasis/index.html';

export function renderHemostasisView() {
  return `
    <section class="hemo-view">
      <div class="hemo-intro">
        <div>
          <h2 style="margin:0 0 0.25rem; font-size:1.25rem;">Hemostasis, Step by Step</h2>
          <p style="margin:0; color:var(--text-muted); font-size:0.88rem; max-width:72ch;">
            Animated vessel from injury to platelet plug, fibrin clot, containment and fibrinolysis &mdash;
            plus a cascade map with lab and drug lenses, a PT/aPTT/platelet decoder, an antithrombotic drug map
            and 8 bedside cases that link back to the physiology.
          </p>
        </div>
        <a class="btn btn-sm" href="${SRC}" target="_blank" rel="noopener">Open full screen &#8599;</a>
      </div>
      <div class="hemo-frame-wrap">
        <iframe id="hemo-frame" class="hemo-frame" src="${SRC}" title="Hemostasis, step by step" scrolling="no"></iframe>
      </div>
    </section>
  `;
}

export function wireHemostasisFrame() {
  const frame = document.getElementById('hemo-frame');
  if (!frame || frame.dataset.wired) return;
  frame.dataset.wired = '1';

  const fit = () => {
    try {
      const body = frame.contentDocument && frame.contentDocument.body;
      if (body) frame.style.height = `${Math.ceil(body.getBoundingClientRect().height)}px`;
    } catch (e) {
      /* cross-origin should never happen here; keep the CSS fallback height */
    }
  };

  frame.addEventListener('load', () => {
    fit();
    try {
      const ro = new ResizeObserver(fit);
      ro.observe(frame.contentDocument.body);
    } catch (e) {
      /* ResizeObserver unavailable: fall back to resizing with the window */
    }
  });
  currentFit = fit;
}

// One window listener for whichever frame is currently mounted
let currentFit = null;
window.addEventListener('resize', () => {
  if (currentFit && document.getElementById('hemo-frame')) currentFit();
});
