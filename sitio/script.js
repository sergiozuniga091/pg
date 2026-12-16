// Mermaid se carga como script clásico (vendor/mermaid.min.js) para que funcione al abrir los HTML por file://.
mermaid.initialize({
  startOnLoad: false,
  theme: "neutral",
  securityLevel: "loose",
  flowchart: { htmlLabels: true, curve: "basis", nodeSpacing: 22, rankSpacing: 32, padding: 6 },
});

function setupNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("nav.main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("open"))
  );
}

function setupNavDropdowns() {
  const groups = Array.from(document.querySelectorAll(".nav-group"));
  if (!groups.length) return;
  groups.forEach((group) => {
    const label = group.querySelector(".nav-group-label");
    if (!label) return;
    label.addEventListener("click", () => {
      const willOpen = !group.classList.contains("open");
      groups.forEach((g) => g.classList.remove("open"));
      if (willOpen) group.classList.add("open");
    });
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-group")) groups.forEach((g) => g.classList.remove("open"));
  });
}

function setupActiveLinkTracking() {
  const links = Array.from(document.querySelectorAll("nav.main-nav a"));
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if (!sections.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.remove("active"));
        const link = links.find((a) => a.getAttribute("href") === `#${entry.target.id}`);
        if (link) link.classList.add("active");
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}

function setupDiagramZoom() {
  const NORMAL_MAX_H = 640;

  function exitFullscreen(card) {
    card.classList.remove("is-fullscreen");
    document.body.classList.remove("diagram-lock-scroll");
    const btn = card.querySelector('[data-action="fullscreen"]');
    if (btn) { btn.textContent = "⛶"; btn.title = "Pantalla completa"; }
  }

  document.querySelectorAll(".diagram-card").forEach((card) => {
    const viewport = card.querySelector(".diagram-viewport");
    const pan = card.querySelector(".diagram-pan");
    if (!viewport || !pan) return;

    // Los diagramas SVG (Mermaid) se fijan a su tamaño natural; los PNG (PlantUML) usan su tamaño intrínseco.
    // La escala se recalcula para que quepa el diagrama COMPLETO (ancho y alto).
    const svg = pan.querySelector("svg");
    const img = pan.querySelector("img");
    let vb = svg?.viewBox?.baseVal;
    if (vb && vb.width) {
      svg.style.maxWidth = "none";
      svg.setAttribute("width", vb.width);
      svg.setAttribute("height", vb.height);
    } else if (img && img.naturalWidth) {
      vb = { width: img.naturalWidth, height: img.naturalHeight };
      img.style.maxWidth = "none";
      img.setAttribute("width", vb.width);
      img.setAttribute("height", vb.height);
    }

    const state = { scale: 1, x: 0, y: 0, fit: 1 };

    function apply() {
      pan.style.transform = `translate(${state.x}px, ${state.y}px) scale(${state.scale})`;
    }

    function refit() {
      if (!vb || !vb.width) return;
      const isFull = card.classList.contains("is-fullscreen");
      viewport.style.height = isFull ? "" : `${NORMAL_MAX_H}px`;
      const maxH = isFull ? window.innerHeight - 70 : NORMAL_MAX_H;
      const availW = viewport.clientWidth - 32;
      const availH = maxH - 32;
      state.fit = Math.max(0.05, Math.min(1, availW / vb.width, availH / vb.height));
      if (!isFull) {
        viewport.style.height = `${Math.round(Math.min(NORMAL_MAX_H, Math.max(160, vb.height * state.fit + 32)))}px`;
      }
      state.scale = state.fit;
      state.x = 0; state.y = 0;
      apply();
    }

    refit();

    function resetView() {
      state.scale = state.fit; state.x = 0; state.y = 0; apply();
    }
    function zoomBy(delta) {
      const min = Math.min(0.05, state.fit);
      state.scale = Math.min(3.5, Math.max(min, state.scale + delta));
      apply();
    }

    card.querySelector('[data-zoom="in"]')?.addEventListener("click", () => zoomBy(0.2));
    card.querySelector('[data-zoom="out"]')?.addEventListener("click", () => zoomBy(-0.2));
    card.querySelector('[data-zoom="reset"]')?.addEventListener("click", resetView);

    const fullscreenBtn = card.querySelector('[data-action="fullscreen"]');
    fullscreenBtn?.addEventListener("click", () => {
      const entering = !card.classList.contains("is-fullscreen");
      document.querySelectorAll(".diagram-card.is-fullscreen").forEach(exitFullscreen);
      if (entering) {
        card.classList.add("is-fullscreen");
        document.body.classList.add("diagram-lock-scroll");
        fullscreenBtn.textContent = "✕";
        fullscreenBtn.title = "Cerrar (Esc)";
      }
      requestAnimationFrame(refit);
    });

    window.addEventListener("resize", () => {
      if (card.classList.contains("is-fullscreen")) refit();
    });

    viewport.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        zoomBy(e.deltaY < 0 ? 0.15 : -0.15);
      },
      { passive: false }
    );

    let dragging = false;
    let startX = 0, startY = 0, originX = 0, originY = 0;

    viewport.addEventListener("pointerdown", (e) => {
      dragging = true;
      viewport.classList.add("grabbing");
      startX = e.clientX; startY = e.clientY;
      originX = state.x; originY = state.y;
      viewport.setPointerCapture(e.pointerId);
    });
    viewport.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      state.x = originX + (e.clientX - startX);
      state.y = originY + (e.clientY - startY);
      apply();
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach((evt) =>
      viewport.addEventListener(evt, () => {
        dragging = false;
        viewport.classList.remove("grabbing");
      })
    );

    viewport.addEventListener("dblclick", resetView);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".diagram-card.is-fullscreen").forEach(exitFullscreen);
  });
}

function setupAdrAccordion() {
  const items = document.querySelectorAll(".adr-item");
  if (!items.length) return;
  document.querySelector('[data-adr-action="expand"]')?.addEventListener("click", () => {
    items.forEach((d) => (d.open = true));
  });
  document.querySelector('[data-adr-action="collapse"]')?.addEventListener("click", () => {
    items.forEach((d) => (d.open = false));
  });
}

async function init() {
  await mermaid.run({ querySelector: ".mermaid" });
  await Promise.all(
    Array.from(document.querySelectorAll(".diagram-pan img")).map((im) =>
      im.complete ? Promise.resolve() : new Promise((r) => { im.onload = im.onerror = r; })
    )
  );
  setupDiagramZoom();
  setupNavToggle();
  setupNavDropdowns();
  setupActiveLinkTracking();
  setupAdrAccordion();
}

document.addEventListener("DOMContentLoaded", init);
