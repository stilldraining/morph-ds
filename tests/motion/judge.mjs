// The motion rules, judged on the frames of one change (tests/motion/sampler.js). Each rule is
// about what a person sees: an element against its own start and end, against the container
// that clips it, and against what else is moving. Times are page time; `slow` is how much slow
// motion stretched them (4 under the stage's Slow motion), so thresholds are in real time.
//
//   flash      something hidden at both ends shows on the way
//   vanish     something shown at both ends disappears on the way
//   beyond     something shown at both ends goes outside the range between them (allowing a little overshoot)
//   reshape    something arriving or leaving changes its size (a fill stretching)
//   slides     a highlight arriving or leaving travels instead of fading where it is
//   gap        a highlight travelling between places crosses empty space (over no label or icon)
//   pop        something arrives or leaves in one frame, with no fade (only for changes that happen in use)
//   early      something leaving fades out before the container closing over it has moved halfway
//   late       something starts changing after everything else has settled
//   snap       a colour changes in one frame (only for changes that happen in use)
//   chrome     the stage's own controls move
//   reduced    something moves or grows under reduced motion
//   dropped    frames came too far apart to judge (the change is run again)

const near = (a, b, tol) => Math.abs(a - b) <= tol;
const shown = (s) => !!s && s.v > 0.1;

/** Whether live.mjs allows this finding for this change (a declared move or an owner's call). */
export const isAllowed = (allow, { rule, what, change, reduced, amount }) =>
  allow.some(
    (a) =>
      a.rule === rule &&
      (!a.what || a.what.test(what)) &&
      (!a.change || a.change.test(change)) &&
      (a.reduced === undefined || a.reduced === reduced) &&
      // How much, for a change of size: an allowance with upTo covers no more than that share.
      (a.upTo === undefined || (amount !== undefined && amount <= a.upTo)),
  );

export function judge(frames, { slow = 1, inUse = false, reduced = false, instant = [], path = "direct", allow = [], change = "" } = {}) {
  // A change that passes through other states on the way (a pointer sweeping across the dock,
  // a change reversed halfway, several arrivals in a row) isn't judged against its two ends.
  const reversed = path !== "direct";
  const only =
    path === "sweep"
      ? new Set(["chrome", "reduced", "dropped"])
      : path === "reversed"
        ? new Set(["pop", "snap", "chrome", "reduced", "dropped", "gap", "slides", "beyond"])
        : path === "sequence"
          ? new Set(["pop", "snap", "chrome", "reduced", "dropped", "gap", "slides", "beyond", "flash"])
          : null;
  const found = [];
  const add = (rule, what, detail = "", amount) => {
    if (only && !only.has(rule)) return;
    // What the docs declare for this component (a stack's words fading as it steps back, a spinner turning).
    if (isAllowed(allow, { rule, what, change, reduced, amount })) return;
    found.push({ rule, what, detail });
  };
  if (frames.length < 4) return [{ rule: "dropped", what: "too few frames", detail: String(frames.length) }];
  const gaps = frames.slice(1).map((f, i) => f.t - frames[i].t);
  if (Math.max(...gaps.slice(2)) > 50) add("dropped", "frames too far apart", `${Math.round(Math.max(...gaps.slice(2)))}ms gap`);

  // Each element's samples, frame by frame.
  const tracks = new Map();
  frames.forEach((f, i) => {
    for (const s of f.els) {
      if (!tracks.has(s.id)) tracks.set(s.id, { d: s.d, fill: s.fill, mark: s.mark, seq: new Array(frames.length).fill(null) });
      tracks.get(s.id).seq[i] = s;
    }
  });
  const isInstant = (d) => instant.some((re) => re.test(d));
  const last = frames.length - 1;

  // A highlight handed from one element to another (a shared layout): follow it as one.
  // A reversed change hands it on more than once (A to B, then back to a new A): followed as one chain.
  const fills = [...tracks.values()].filter((t) => t.fill);
  const merged = new Set();
  const handoffs = [];
  const chainOf = new Map();
  const arrivals = fills.filter((a) => a.seq.findIndex(shown) > 0 && !shown(a.seq[0])).sort((x, y) => x.seq.findIndex(shown) - y.seq.findIndex(shown));
  for (const a of arrivals) {
    const first = a.seq.findIndex(shown);
    for (const b of fills) {
      if (b === a) continue;
      const chain = chainOf.get(b);
      // Only a chain's latest element hands on; a fill already handed on elsewhere doesn't again.
      if (chain ? chain.tail !== b : merged.has(b)) continue;
      const before = b.seq[first - 1];
      if (shown(before) && !shown(b.seq[last]) && near(before.w, a.seq[first].w, 6) && near(before.h, a.seq[first].h, 6)) {
        const into = chain ?? { d: a.d, fill: true, seq: b.seq.slice(), tail: b };
        if (!chain) {
          handoffs.push(into);
          merged.add(b);
          chainOf.set(b, into);
        }
        for (let i = first; i < frames.length; i++) into.seq[i] = a.seq[i];
        into.tail = a;
        into.d = a.d;
        merged.add(a);
        chainOf.set(a, into);
        break;
      }
    }
  }
  // Rebuilt in place (a toast moving from a closing sheet's layer back to the page): the same part
  // gone in one frame and back in the next, where it was, is followed as one.
  for (const a of tracks.values()) {
    if (merged.has(a) || a.fill) continue;
    const goneAt = a.seq.findIndex((s, i) => i > 0 && !s && a.seq[i - 1]);
    if (goneAt < 0 || a.seq.slice(goneAt).some(Boolean)) continue;
    const was = a.seq[goneAt - 1];
    for (const b of tracks.values()) {
      if (b === a || merged.has(b) || b.d !== a.d) continue;
      const from = b.seq.findIndex(Boolean);
      if ((from !== goneAt && from !== goneAt - 1) || !near(b.seq[from].x, was.x, 3) || !near(b.seq[from].y, was.y, 3) || !near(b.seq[from].w, was.w, 3))
        continue;
      for (let i = from; i < frames.length; i++) if (b.seq[i]) a.seq[i] = b.seq[i];
      merged.add(b);
      break;
    }
  }
  const all = [...[...tracks.values()].filter((t) => !merged.has(t)), ...handoffs];
  const marks = (i) => frames[i].els.filter((s) => s.mark && s.v > 0.1);

  // When everything visible has settled: the latest time any element is still more than 2% from where it ends.
  const settledBy = (except) => {
    let t = 0;
    for (const tr of all) {
      if (tr === except) continue;
      const end = tr.seq[last];
      if (!end) continue;
      const start = tr.seq.find(Boolean);
      const span = Math.max(Math.abs(end.x - start.x), Math.abs(end.y - start.y), Math.abs(end.w - start.w), Math.abs(end.h - start.h), 1);
      tr.seq.forEach((s, i) => {
        if (!s || !shown(s)) return;
        const off = Math.max(Math.abs(s.x - end.x), Math.abs(s.y - end.y), Math.abs(s.w - end.w), Math.abs(s.h - end.h));
        if (off > Math.max(0.02 * span, 1) || Math.abs(s.o - end.o) > 0.05) t = Math.max(t, frames[i].t);
      });
    }
    return t;
  };

  for (const tr of all) {
    const { seq, d } = tr;
    const s0 = seq[0],
      sN = seq[last];
    const atStart = shown(s0),
      atEnd = shown(sN);
    const mid = seq.slice(1, last);
    if (!atStart && !atEnd) {
      const peak = Math.max(0, ...mid.filter(Boolean).map((s) => s.v));
      if (peak > 0.3 && !isInstant(d)) add("flash", d, `shows at ${Math.round(peak * 100)}% though hidden before and after`);
      continue;
    }
    if (atStart && atEnd) {
      const low = Math.min(...mid.map((s) => (s ? s.v : 0)));
      // A change reversed halfway passes through places that are neither its start nor its end.
      if (low < 0.05 && !isInstant(d) && !reversed) add("vanish", d, "disappears on the way");
      for (const k of reversed ? [] : ["x", "y", "w", "h"]) {
        const lo = Math.min(s0[k], sN[k]),
          hi = Math.max(s0[k], sN[k]),
          tol = 2 + 0.06 * (hi - lo);
        const out = mid.filter((s) => shown(s) && (s[k] < lo - tol || s[k] > hi + tol));
        if (out.length) {
          add("beyond", d, `${k} goes to ${Math.round(out[0][k])}, outside ${Math.round(lo)}–${Math.round(hi)}`);
          break;
        }
      }
      // A highlight travelling between places: it must pass over labels or icons all the way.
      if (tr.fill && Math.hypot(sN.x - s0.x, sN.y - s0.y) > 24) {
        const bare = seq.findIndex((s, i) => {
          if (!shown(s) || i === 0 || i === last) return false;
          return !marks(i).some((m) => m.x < s.x + s.w && m.x + m.w > s.x && m.y < s.y + s.h && m.y + m.h > s.y);
        });
        if (bare > 0 && inUse) add("gap", d, `crosses empty space at ${Math.round(frames[bare].t / slow)}ms`);
      }
      // Disabled and read-only are set by the app, not reached by a hand, so they may change at once.
      if (inUse && s0.c !== sN.c && !isInstant(d) && !/Disabled|Read-only/.test(change)) {
        const colour = (c) => c.split("|").slice(0, 3).join("|");
        if (colour(s0.c) !== colour(sN.c) && !mid.some((s) => s && colour(s.c) !== colour(s0.c) && colour(s.c) !== colour(sN.c)))
          add("snap", d, "its colour changes in one frame");
      }
    } else {
      // Arriving or leaving: it keeps the shape it has where it's seen.
      const ref = atEnd ? sN : s0;
      // Judged on what a person reads as a thing (a highlight, text, an icon), not on plain boxes that size with their container.
      // A line of text in a box that narrows reads the same until it's cut, so text is judged on height
      // only, unless a transform is squashing it across (then the words themselves change shape).
      const text = /^text\b/.test(d);
      const squashed = (s) => Math.abs((s.sx ?? 1) - (ref.sx ?? 1)) > 0.02;
      const odd =
        (tr.fill || tr.mark) &&
        mid.find((s) => shown(s) && (((!text || squashed(s)) && !near(s.w, ref.w, Math.max(2, 0.06 * ref.w))) || !near(s.h, ref.h, Math.max(2, 0.06 * ref.h))));
      if (odd)
        add(
          "reshape",
          d,
          `${Math.round(odd.w)}×${Math.round(odd.h)} on the way, ${Math.round(ref.w)}×${Math.round(ref.h)} where it's seen`,
          1 - Math.min(odd.w / ref.w, odd.h / ref.h),
        );
      // A highlight arrives where it belongs, once its container is there; leaving, it may go with its container.
      // Measured within what clips it: one riding in on a sheet that slides up hasn't moved within it.
      if (tr.fill && atEnd) {
        const seen = seq.filter(shown);
        const within = (s) => (s.clips?.[0] && ref.clips?.[0]?.id === s.clips[0].id ? { x: s.x - s.clips[0].x, y: s.y - s.clips[0].y } : { x: s.x, y: s.y });
        const end = within(ref);
        const moved = Math.max(...seen.map((s) => Math.hypot(within(s).x - end.x, within(s).y - end.y)));
        if (moved > 4) add("slides", d, `travels ${Math.round(moved)}px while ${atEnd ? "arriving" : "leaving"}, rather than fading where it is`);
      }
      // A pop is opacity jumping between none and full in one frame while it's in view. Something
      // covered or uncovered by a moving edge isn't a pop: it slides.
      if (inUse && !isInstant(d)) {
        const o = seq.map((s) => (s ? s.o : 0));
        const inView = (s) => !!s && s.v > 0.5 * s.o;
        // Gone while sliding off the edge of what clips it (a sheet leaving the screen) is leaving by
        // sliding, not popping: at its last speed, its next frame would have been out of sight.
        const slidOff = (i) => {
          const a = seq[i - 1];
          const b = seq[i - 2];
          if (!a || !b || !a.box) return false;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (Math.hypot(dx, dy) < 8) return false;
          const x = a.x + dx;
          const y = a.y + dy;
          return x >= a.box.r || x + a.w <= a.box.l || y >= a.box.b || y + a.h <= a.box.t;
        };
        const jump = o.findIndex(
          (x, i) => i > 0 && ((o[i - 1] < 0.15 && x > 0.85 && inView(seq[i])) || (o[i - 1] > 0.85 && x < 0.15 && inView(seq[i - 1]) && !(i > 1 && slidOff(i)))),
        );
        const partial = o.filter((x) => x > 0.15 && x < 0.85).length;
        if (jump > 0 && partial === 0) add("pop", d, `${atEnd ? "appears" : "disappears"} in one frame`);
      }
      // Leaving under a container that closes over it: it mustn't be gone before the container has moved halfway.
      if (atStart && !atEnd && s0.clips && !reversed) {
        for (const c of s0.clips) {
          const endC = sN?.clips?.find((x) => x.id === c.id) ?? frames[last].clipsById?.[c.id];
          const series = seq.map((s) => s?.clips?.find((x) => x.id === c.id) ?? null);
          const lastC = [...series].reverse().find(Boolean) ?? endC;
          if (!lastC) continue;
          const dim = Math.abs(lastC.w - c.w) >= Math.abs(lastC.h - c.h) ? "w" : "h";
          const total = Math.abs(lastC[dim] - c[dim]);
          if (total < 16) continue;
          const goneAt = seq.findIndex((s, i) => i > 0 && s && s.o < 0.1);
          if (goneAt > 0 && series[goneAt]) {
            const progress = Math.abs(series[goneAt][dim] - c[dim]) / total;
            if (progress < 0.4) add("early", d, `faded out with its container only ${Math.round(progress * 100)}% closed`);
          }
          break;
        }
      }
    }
    // Starting late: after everything else has settled.
    const firstChange = seq.findIndex(
      (s, i) => i > 0 && seq[i - 1] && s && (Math.abs(s.o - seq[i - 1].o) > 0.02 || Math.abs(s.x - seq[i - 1].x) > 0.5 || Math.abs(s.y - seq[i - 1].y) > 0.5),
    );
    if (firstChange > 0) {
      const others = settledBy(tr);
      if (others > 0 && frames[firstChange].t > others + 100 * slow)
        add("late", d, `starts ${Math.round((frames[firstChange].t - others) / slow)}ms after everything else has settled`);
    }
    // Under reduced motion nothing travels or grows: a jump in one frame is fine, movement over frames isn't.
    if (reduced) {
      let run = 0;
      for (let i = 1; i <= last; i++) {
        const a = seq[i - 1],
          b = seq[i];
        const moving = shown(a) && shown(b) && (Math.abs(b.x - a.x) > 0.5 || Math.abs(b.y - a.y) > 0.5 || Math.abs(b.w - a.w) > 0.5);
        run = moving ? run + 1 : 0;
        if (run >= 3) {
          add("reduced", d, "moves over several frames under reduced motion");
          break;
        }
      }
    }
  }
  // The stage's own controls stay put.
  const chrome0 = frames[0].chrome.join(";");
  const movedAt = frames.findIndex((f) => f.chrome.join(";") !== chrome0);
  if (movedAt > 0) add("chrome", "the stage's controls", `move at ${Math.round(frames[movedAt].t / slow)}ms`);

  // One finding per rule, naming up to three elements.
  const byRule = new Map();
  for (const f of found) {
    if (!byRule.has(f.rule)) byRule.set(f.rule, []);
    byRule.get(f.rule).push(f);
  }
  return [...byRule.entries()].map(([rule, fs]) => ({
    rule,
    what: [...new Set(fs.map((f) => f.what))].slice(0, 3).join("; "),
    detail: fs[0].detail,
    count: fs.length,
  }));
}
