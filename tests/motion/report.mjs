// Turns a motion audit (audit.mjs's findings.json and shots) into a review page: for each change
// that broke a rule, a looping clip at full and quarter speed, the frames, what the check saw in
// plain words, and a chart of each named part's visibility and position over time.
//
//   node tests/motion/report.mjs <audit out dir> <report dir> [--title "Motion audit"]
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [from, to] = process.argv.slice(2);
const title = process.argv.includes("--title") ? process.argv[process.argv.indexOf("--title") + 1] : "Motion audit";
const { findings, at } = JSON.parse(readFileSync(join(from, "findings.json"), "utf8"));
mkdirSync(join(to, "shots"), { recursive: true });

const words = {
  flash: "Shows on the way, though it's hidden before and after.",
  vanish: "Disappears on the way, though it's there before and after.",
  beyond: "Goes past where it starts and ends.",
  reshape: "Changes shape while it arrives or leaves.",
  slides: "Slides in, instead of appearing where it belongs once its container has arrived.",
  gap: "Travels across empty space.",
  pop: "Appears or disappears in one frame, with no fade.",
  early: "Fades out before the container closing over it has moved.",
  late: "Starts after everything else has settled.",
  snap: "Changes colour in one frame.",
  chrome: "The stage's own controls move.",
  reduced: "Moves or grows under reduced motion.",
  script: "The audit couldn't play this change.",
  dropped: "Frames came too far apart to judge.",
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const stages = [...new Set(findings.map((f) => f.stage))];

/** A small chart: each named part's visibility (solid) and left edge (dashed), over the same time axis. */
function chart(f) {
  if (!f.series || !f.t) return "";
  const named = new Set(f.found.flatMap((x) => x.what.split("; ")));
  const parts = f.series.filter((s) => named.has(s.d)).slice(0, 3);
  if (!parts.length) return "";
  const W = 560,
    H = 120,
    T = Math.max(...f.t, 1);
  const px = (t) => (t / T) * W;
  const colours = ["var(--a)", "var(--b)", "var(--c)"];
  const xs = parts.flatMap((p) => p.x.filter((v) => v !== null));
  const lo = Math.min(...xs),
    hi = Math.max(...xs, lo + 1);
  const lines = parts
    .map((p, k) => {
      const vis = p.v.map((v, i) => `${px(f.t[i]).toFixed(1)},${(H - v * (H - 8) - 4).toFixed(1)}`).join(" ");
      const edge = p.x
        .map((x, i) => (x === null ? null : `${px(f.t[i]).toFixed(1)},${(H - ((x - lo) / (hi - lo)) * (H - 8) - 4).toFixed(1)}`))
        .filter(Boolean)
        .join(" ");
      return `<polyline points="${vis}" fill="none" stroke="${colours[k]}" stroke-width="2"/><polyline points="${edge}" fill="none" stroke="${colours[k]}" stroke-width="1" stroke-dasharray="3 3"/>`;
    })
    .join("");
  const legend = parts.map((p, k) => `<span><i style="background:${colours[k]}"></i>${esc(p.d)}</span>`).join("");
  return `<figure class="chart"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Visibility and position over time">${lines}</svg><figcaption><span class="axis">0 → ${Math.round(T)}ms · solid: how visible · dashed: where its left edge is</span>${legend}</figcaption></figure>`;
}

let n = 0;
const cards = findings.map((f) => {
  const id = `f${++n}`;
  const shots = (f.shots ?? []).filter((s) => existsSync(join(from, "shots", s.file)));
  for (const s of shots) copyFileSync(join(from, "shots", s.file), join(to, "shots", s.file));
  const frames = shots.map((s) => `<figure><img src="shots/${s.file}" alt="" loading="lazy"><figcaption>${s.t}ms</figcaption></figure>`).join("");
  const loop = shots.length
    ? `<div class="loop" data-frames='${esc(JSON.stringify(shots.map((s) => `shots/${s.file}`)))}'><img src="shots/${shots[0].file}" alt="The change, looping"><div class="speed" role="group" aria-label="Speed"><button aria-pressed="true" data-ms="64">1×</button><button aria-pressed="false" data-ms="256">¼×</button></div></div>`
    : "";
  const saw = f.found
    .map((x) => `<li><b>${esc(words[x.rule] ?? x.rule)}</b> <span>${esc(x.what)}${x.detail ? ` — ${esc(x.detail)}` : ""}</span></li>`)
    .join("");
  return `<article id="${id}" data-stage="${esc(f.stage)}"><h3><span class="stage">${esc(f.stage)}</span> ${esc(f.change)}</h3>${loop}<ul class="saw">${saw}</ul>${chart(f)}${frames ? `<div class="strip">${frames}</div>` : ""}</article>`;
});

const counts = stages.map((s) => `<a href="#${esc(s)}">${esc(s)} <span>${findings.filter((f) => f.stage === s).length}</span></a>`).join("");
const html = `<title>${esc(title)}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>
:root { --bg:#0b0b0d; --panel:#141417; --line:#26262b; --fg:#ededf0; --dim:#9a9aa3; --a:#8b7cf6; --b:#f2a65a; --c:#5ac8a8; color-scheme: dark; }
body { background:var(--bg); color:var(--fg); font:14px/1.5 ui-sans-serif, system-ui, sans-serif; padding-block:32px 64px; padding-left:max(16px, env(safe-area-inset-left, 0px)); padding-right:max(16px, env(safe-area-inset-right, 0px)); }
main { max-width:1120px; margin:0 auto; display:flex; flex-direction:column; gap:24px; }
h1 { font-size:24px; margin:0; } h2 { font-size:16px; margin:16px 0 0; scroll-margin-top:16px; } h3 { font-size:14px; font-weight:500; margin:0; }
.stage { color:var(--dim); margin-right:6px; }
.lede { color:var(--dim); margin:0; max-width:65ch; }
nav { display:flex; flex-wrap:wrap; gap:8px; }
nav a { color:var(--fg); text-decoration:none; border:1px solid var(--line); border-radius:8px; padding:4px 10px; } nav a span { color:var(--dim); }
article { background:var(--panel); border:1px solid var(--line); border-radius:12px; padding:16px; display:flex; flex-direction:column; gap:12px; min-width:0; }
.loop { position:relative; align-self:flex-start; max-width:100%; } .loop img { display:block; max-width:100%; border-radius:8px; border:1px solid var(--line); }
.speed { position:absolute; top:8px; right:8px; display:flex; gap:4px; }
.speed button { background:#000a; color:var(--fg); border:1px solid var(--line); border-radius:6px; padding:2px 8px; font:inherit; cursor:pointer; } .speed button[aria-pressed=true] { background:var(--fg); color:var(--bg); }
.saw { margin:0; padding-left:18px; display:flex; flex-direction:column; gap:4px; } .saw span { color:var(--dim); }
.chart { margin:0; } .chart svg { width:100%; max-width:560px; height:120px; background:#0f0f12; border:1px solid var(--line); border-radius:8px; display:block; }
.chart figcaption { display:flex; flex-wrap:wrap; gap:4px 14px; color:var(--dim); font-size:12px; margin-top:6px; } .chart i { display:inline-block; width:10px; height:2px; margin-right:6px; vertical-align:middle; }
.strip { display:flex; gap:6px; overflow-x:auto; padding-bottom:4px; } .strip figure { margin:0; flex:none; } .strip img { height:120px; border-radius:6px; border:1px solid var(--line); display:block; }
.strip figcaption { color:var(--dim); font-size:11px; }
</style>
<main>
<h1>${esc(title)}</h1>
<p class="lede">Every change each stage can make, played frame by frame on a frozen clock, and checked against the motion rules. ${findings.length} changes broke a rule. Watch each clip before reading what the check saw. Run ${esc(at.slice(0, 16).replace("T", " "))}.</p>
<nav>${counts}</nav>
${stages.map((s) => `<h2 id="${esc(s)}">${esc(s)}</h2>${cards.filter((c) => c.includes(`data-stage="${esc(s)}"`)).join("")}`).join("")}
</main>
<script>
for (const loop of document.querySelectorAll(".loop")) {
  const frames = JSON.parse(loop.dataset.frames), img = loop.querySelector("img");
  let ms = 64, i = 0, timer;
  const play = () => { clearInterval(timer); timer = setInterval(() => { i = (i + 1) % (frames.length + 4); img.src = frames[Math.min(i, frames.length - 1)]; }, ms); };
  for (const b of loop.querySelectorAll("button")) b.addEventListener("click", () => { ms = Number(b.dataset.ms); for (const o of loop.querySelectorAll("button")) o.setAttribute("aria-pressed", String(o === b)); play(); });
  play();
}
</script>
`;
writeFileSync(join(to, "index.html"), html);
console.log(`Wrote ${join(to, "index.html")}: ${findings.length} changes across ${stages.length} stages.`);
