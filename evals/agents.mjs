// The agent tests: ordinary jobs given to an AI agent working in a real project that uses
// morph-ds, with nothing said about the system. Unlike the briefs in tests/, the agent gets a
// whole project and finds what it needs itself, so these measure whether the system reaches
// it, not only whether its docs are clear. Run with npm run evals:agents (scripts/eval-agents.mjs).
//
// A job is a test: one from tests.mjs (its task, file, checks and remembered details used as
// they are, so the two kinds of test read side by side), or an edit job below, which starts
// from a file already in the project. Each arm sets the project up one way.

import { buttonBasics, buttonRecall, confirmChecks, isOn, variantIs } from "./tests.mjs";

/* ---------- Edit jobs: a change to code the project already has ---------- */

/** Like a test in tests.mjs, plus `start`: the file as it is before the agent comes (in evals/start). */
export const editTests = [
  {
    id: "edit-confirm",
    reference: "edit-confirm",
    start: "member-row.tsx",
    file: "components/member-row.tsx",
    task: "Removing a member can't be undone, but the Remove button in `MemberRow` does it at once. Make it ask first.",
    checks: [
      ...buttonBasics,
      ...confirmChecks,
      ["Still shows the name and role", (a) => /props\.name|\{\s*name\b/.test(a.code) && /props\.role|\{\s*role\b|\brole\s*[,}]/.test(a.code)],
    ],
    recall: buttonRecall,
  },
  {
    id: "edit-busy",
    reference: "edit-busy",
    start: "profile-form.tsx",
    file: "components/profile-form.tsx",
    task: "Saving the profile can take a few seconds, and nothing shows it's happening. Make the Save button show it's busy while `onSave` is pending, and usable again if saving fails.",
    checks: [
      ...buttonBasics,
      ["Save is busy through loading, from state", (a) => Boolean(a.el("Button", (e) => /Save/.test(e.text) && isOn(e.attr("loading")) && !/^\{?\s*true\s*\}?$/.test(e.attr("loading") ?? "")))],
      ["Save is still the primary submit button", (a) => Boolean(a.el("Button", (e) => /Save/.test(e.text) && variantIs(e, "primary") && /submit/.test(e.attr("type") ?? "")))],
      ["A failure leaves it ready again", (a) => /\bfinally\b|\bcatch\b/.test(a.code)],
    ],
    recall: buttonRecall,
  },
];

/** The jobs, by key (no dashes: run folders are <job>-<arm>-<model>-<n>), and the component each is about. */
export const jobs = [
  ...["submit", "confirm", "shadcn", "list"].map((key) => ({ key, test: `button-${key}-guide`, component: "button" })),
  { key: "editconfirm", test: "edit-confirm", component: "button" },
  { key: "editbusy", test: "edit-busy", component: "button" },
  { key: "menu", test: "menu-a", component: "dropdown-menu", reference: "menu" }, // menu-a's brief answer is for its stand-in API; this one is for the menu as built
  { key: "tooltip", test: "tooltip", component: "tooltip" },
  { key: "toast", test: "toast", component: "toast" },
  { key: "segmented", test: "segmented", component: "segmented-control" },
  { key: "breadcrumb", test: "breadcrumb", component: "breadcrumb" },
  { key: "table", test: "table", component: "table" },
  { key: "card", test: "foundations", component: "card" },
];

/** The ways the project is set up. `shadcn` adds shadcn's own skill and MCP server, as its docs tell people to. */
export const arms = {
  none: { title: "The components alone, with their guides removed", guides: false, agentsMd: false },
  guide: { title: "As morph-ds installs it when the note is declined: each guide beside its component", guides: true, agentsMd: false },
  agents: { title: "As morph-ds installs it: the guides, and its note in AGENTS.md", guides: true, agentsMd: true },
  "guide+shadcn": { title: "The guides, with shadcn's skill and MCP server installed", guides: true, agentsMd: false, shadcn: true },
  "agents+shadcn": { title: "The guides and the note, with shadcn's skill and MCP server installed", guides: true, agentsMd: true, shadcn: true },
};

/** What the agent is asked: the job, and where it is. Nothing about the system or a test. */
export const prompt = (test) => (test.start ? `${test.task}\n\nIt's in \`${test.file}\`.` : `${test.task}\n\nWrite it in \`${test.file}\`.`);

/** The note morph-ds writes into AGENTS.md, as it writes it for this project (cli/agents-md.mjs), so the test measures what ships. */
export { agentsBlock as agentsNote } from "../cli/agents-md.mjs";
