// The page side of the motion audit (tests/motion/audit.mjs): finds a stage's parts and samples
// every element that draws, every frame, while one change plays. Injected into the stages page.
(() => {
  const ids = new WeakMap();
  let next = 0;
  const id = (el) => {
    if (!ids.has(el)) ids.set(el, ++next);
    return ids.get(el);
  };
  const clear = (c) => c === "transparent" || /rgba\(0, 0, 0, 0\)/.test(c) || c.endsWith(" / 0)");

  let stage = null;
  const audit = {
    /** Picks the stage to audit by its component's slug: on the stages page, or the component page's own. */
    use(slug) {
      const heading = document.querySelector(`#stage-${slug}`);
      // On a page of stages, a slug it doesn't have is skipped, not stood in for by the first stage.
      if (!heading && document.querySelector('[id^="stage-"]')) return false;
      stage = heading ? heading.parentElement.querySelector("#preview") : document.querySelector("#preview");
      if (!stage) return false;
      stage.scrollIntoView({ block: "center" });
      return true;
    },

    /** Finds an element: within the dock, the rail, the component, a layer it opened, or the page. Returns its centre. */
    find({ within = "component", sel = "*", text, label, nth = 0, visible = true }) {
      const roots = {
        dock: () => [...stage.querySelectorAll('[role=toolbar][aria-label^="Configure"]')].filter((d) => d.getBoundingClientRect().width > 0),
        rail: () => [stage.querySelector('[role=toolbar][aria-label="Preview tools"]')].filter(Boolean),
        component: () => [stage.querySelector("[data-stage-component]")],
        layer: () => [...document.querySelectorAll("[role=dialog], [role=menu], [role=tooltip], [data-toast]")].filter((e) => !e.closest("#preview")),
        page: () => [document.body],
      }[within]();
      // A layer itself can be what's wanted (a toast, by [data-toast]), as well as what's in it.
      let found = roots.flatMap((r) => [...(within === "layer" && r.matches(sel) ? [r] : []), ...r.querySelectorAll(sel)]);
      if (text !== undefined)
        found = found.filter(
          (e) => e.textContent.trim().replace(/\s+/g, " ") === text || (text.endsWith("*") && e.textContent.trim().startsWith(text.slice(0, -1))),
        );
      if (label !== undefined) found = found.filter((e) => e.getAttribute("aria-label") === label);
      if (visible) found = found.filter((e) => e.getBoundingClientRect().width > 0 && !e.closest("[inert]"));
      const el = found.at(nth);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: r.left + r.width / 2,
        y: r.top + r.height / 2,
        checked: el.getAttribute("aria-checked"),
        pressed: el.getAttribute("aria-pressed"),
        disabled: el.getAttribute("aria-disabled") === "true" || el.disabled === true,
      };
    },

    /** Every option of every dock control, by control name, with which is chosen. */
    controls() {
      const dock = [...stage.querySelectorAll('[role=toolbar][aria-label^="Configure"]')].find((d) => d.getBoundingClientRect().width > 0);
      if (!dock) return [];
      const out = [];
      for (const g of dock.querySelectorAll("[role=radiogroup]")) {
        const radios = [...g.querySelectorAll("[role=radio]")];
        out.push({
          kind: "radio",
          name: g.getAttribute("aria-label"),
          options: radios.map((r) => r.getAttribute("aria-label") || r.textContent.trim()),
          chosen: radios.findIndex((r) => r.getAttribute("aria-checked") === "true"),
        });
      }
      for (const g of dock.querySelectorAll("[role=group]")) {
        if (!g.querySelector('button[aria-label^="Next"]')) continue;
        const name = g.getAttribute("aria-label");
        // The state's name as shown: its button also holds every name, hidden, to keep its width.
        const btn = [...g.querySelectorAll("button")].find((b) => !b.getAttribute("aria-label"));
        const current = btn?.innerText.trim().split(/\s*\n\s*/)[0];
        out.push({ kind: "stepper", name, current });
      }
      for (const sw of dock.querySelectorAll("[role=switch]"))
        if (!sw.closest("[inert]"))
          out.push({ kind: "switch", name: sw.textContent.trim(), toggle: sw.getAttribute("data-toggle"), on: sw.getAttribute("aria-checked") === "true" });
      return out;
    },

    /** The stage's own controls, which must stay put while the component changes. */
    chrome() {
      const parts = [...stage.querySelectorAll("[role=toolbar]")].filter((d) => d.getBoundingClientRect().width > 0);
      return parts.map((p) => {
        const r = p.getBoundingClientRect();
        return [p.getAttribute("aria-label"), Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)].join(" ");
      });
    },

    /** Where the stage and anything it opened sits, for screenshots. */
    box() {
      const rs = [stage, ...document.querySelectorAll("[role=dialog], [role=menu], [role=tooltip], [data-toast]")]
        .filter((e) => e === stage || !e.closest("#preview"))
        .map((e) => e.getBoundingClientRect())
        .filter((r) => r.width > 0);
      const x = Math.max(0, Math.min(...rs.map((r) => r.left))),
        y = Math.max(0, Math.min(...rs.map((r) => r.top)));
      // In page coordinates, as screenshots take them, not the window's.
      return {
        x: x + scrollX,
        y: y + scrollY,
        width: Math.min(innerWidth, Math.max(...rs.map((r) => r.right))) - x,
        height: Math.min(innerHeight, Math.max(...rs.map((r) => r.bottom))) - y,
      };
    },

    /** One frame: every element of the component (or a layer it opened) that draws something. */
    sample() {
      const comp = stage.querySelector("[data-stage-component]");
      // Layers the component opened: sheets and toasts, and a menu or tooltip only while the
      // component has one open (the dock's own tooltips and menus are the stage's, not its).
      const opened = !!comp.querySelector("[data-popup-open]") || audit.keepLayers;
      const layers = [...document.querySelectorAll(opened ? "[role=dialog], [data-toast], [role=menu], [role=tooltip]" : "[role=dialog], [data-toast]")].filter(
        (e) => !e.closest("#preview") && !e.closest('[aria-label^="Notifications"]:not(:has([data-toast]))'),
      );
      const els = new Set([...comp.querySelectorAll("*")]);
      for (const l of layers) for (const e of [l, ...l.querySelectorAll("*")]) els.add(e);
      const out = [];
      for (const el of els) {
        if (el.closest("svg") && el.tagName !== "svg") continue;
        const s = getComputedStyle(el);
        const text = el.children.length === 0 && el.textContent.trim().length > 0;
        const bg = !clear(s.backgroundColor);
        const edge = s.borderTopWidth !== "0px" && !clear(s.borderTopColor);
        // Controls are always followed, so a hover or press fill is judged as a colour change, not an arrival.
        // An outline alone (a focus ring) doesn't count as drawing: rings appear at once by design.
        const control = el.matches("button, a, input, [role=radio], [role=menuitem], [role=option], [role=tab], [role=switch]");
        if (!(text || el.tagName === "svg" || bg || edge || control || s.boxShadow !== "none")) continue;
        const r = el.getBoundingClientRect();
        // Text for screen readers only (1px, clipped) isn't seen.
        if (r.width < 2 || r.height < 2) continue;
        // Opacity through every ancestor, and the box every clipping ancestor leaves showing.
        let o = 1,
          cl = 0,
          ct = 0,
          cr = innerWidth,
          cb = innerHeight,
          hidden = false;
        const clips = [];
        for (let p = el; p && p !== document.documentElement; p = p.parentElement) {
          const ps = p === el ? s : getComputedStyle(p);
          o *= +ps.opacity;
          if (ps.visibility === "hidden" || ps.display === "none") hidden = true;
          if (p !== el && (ps.overflowX !== "visible" || ps.overflowY !== "visible")) {
            const pr = p.getBoundingClientRect();
            cl = Math.max(cl, pr.left);
            ct = Math.max(ct, pr.top);
            cr = Math.min(cr, pr.right);
            cb = Math.min(cb, pr.bottom);
            if (clips.length < 4) clips.push({ id: id(p), x: pr.left, y: pr.top, w: pr.width, h: pr.height });
          }
        }
        if (hidden) o = 0;
        const iw = Math.max(0, Math.min(r.right, cr) - Math.max(r.left, cl)),
          ih = Math.max(0, Math.min(r.bottom, cb) - Math.max(r.top, ct));
        const shown = (iw * ih) / (r.width * r.height);
        const words = (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 28);
        // Named by what it is and what holds it: `fill in menuitem "Rename"`.
        const host = el.parentElement?.closest("[role], a, button, input, label, nav, h1, h2, h3");
        const hostName = host
          ? `${host.getAttribute("role") || host.tagName.toLowerCase()} "${(host.getAttribute("aria-label") || host.textContent || "").trim().replace(/\s+/g, " ").slice(0, 20)}"`
          : "";
        const kind =
          bg && !text && el.getAttribute("aria-hidden") === "true" ? "fill" : text ? "text" : el.tagName === "svg" ? "icon" : el.tagName.toLowerCase();
        out.push({
          id: id(el),
          d: `${kind}${el.getAttribute("role") ? `[${el.getAttribute("role")}]` : ""}${text && words ? ` "${words}"` : ""}${hostName ? ` in ${hostName}` : ""}`,
          fill: bg && !text && el.getAttribute("aria-hidden") === "true",
          mark: text || el.tagName === "svg",
          x: r.left,
          y: r.top,
          w: r.width,
          h: r.height,
          o,
          v: o * shown,
          // What clips it (the screen included), and how much a transform scales it across.
          box: { l: cl, t: ct, r: cr, b: cb },
          sx: el.offsetWidth ? r.width / el.offsetWidth : 1,
          c: `${s.backgroundColor}|${s.color}|${s.borderTopColor}|${s.outlineColor}|${s.outlineStyle}`,
          clips,
        });
      }
      return out;
    },

    /** Samples every frame until stop(); returns the frames with their times. */
    start() {
      audit.frames = [];
      audit.running = true;
      const t0 = performance.now();
      const loop = () => {
        if (!audit.running) return;
        audit.frames.push({ t: performance.now() - t0, els: audit.sample(), chrome: audit.chrome() });
        requestAnimationFrame(loop);
      };
      loop();
    },
    stop() {
      audit.running = false;
      return audit.frames;
    },
  };
  window.__audit = audit;
})();
