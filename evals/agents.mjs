// The agent tests: ordinary jobs given to an AI agent working in a real project that uses
// morph-ds, with nothing said about the system. Unlike the briefs in tests/, the agent gets a
// whole project and finds what it needs itself, so these measure whether the system reaches
// it, not only whether its docs are clear. Run with npm run evals:agents (scripts/eval-agents.mjs).
//
// Each arm sets the project up one way; the jobs are the Button's held-out jobs from tests.mjs,
// with their checks, so the two kinds of test can be read side by side.

/** The jobs: a test in tests.mjs, whose task, file, checks and remembered details are used as they are. */
export const jobs = ["submit", "confirm", "shadcn", "list"].map((key) => ({ key, test: `button-${key}-guide` }));

/** The ways the project is set up. Each adds one thing to the one before. */
export const arms = {
  none: { title: "The components alone, with their guides removed", guides: false, agentsMd: false },
  guide: { title: "As morph-ds installs it today: each guide beside its component", guides: true, agentsMd: false },
  agents: { title: "The guides, and a morph-ds block in AGENTS.md", guides: true, agentsMd: true },
};

/** What the agent is asked: the job, and where to put it. Nothing about the system or a test. */
export const prompt = (test) => `${test.task}\n\nWrite it in \`${test.file}\`.`;

/** The note morph-ds writes into AGENTS.md, as it writes it for this project (cli/agents-md.mjs), so the test measures what ships. */
export { agentsBlock as agentsNote } from "../cli/agents-md.mjs";
