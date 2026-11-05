# Component guides for AI

Each component has a guide: one Markdown file, `public/guides/button.md`, written for AI coding tools. The component page's "View as Markdown" opens the file itself in a new tab, as shadcn's does; Copy prompt, `llms.txt`, MCP and the registry install hand it to AI tools. This page says what a guide is for and how we know it works. Reviews of the guides against it are in `evals/reviews/`.

## Who reads it

An AI coding agent (Claude Code, Codex, Cursor and the like) building product UI in a project that has the system installed. It never sees the component page.

It has read a great deal of shadcn/ui, Radix, MUI and Chakra code, and it reaches for what it remembers. Studies of code generation against changed APIs found models fall back on their training even when handed current docs (CodeUpdateArena, arXiv 2407.06249; Wang et al., arXiv 2406.09834). Base UI's own guides open with a note telling agents to trust the guide over their memory.

A person can open it too, from the component page's View as Markdown.

## How it reaches the agent

| Channel | What the agent gets |
| --- | --- |
| Copy prompt | A short instruction to install and use it, then the guide, pasted into a chat: often all the agent has. "Copy as Markdown" in its menu copies the guide alone. |
| MCP | The guide, fetched by name. Planned: it comes with the hosted registry. |
| `AGENTS.md` | A note morph-ds adds when it sets a project up (asked first): the project uses morph-ds, each component's guide sits beside it, to read before using it, and `npx morph-ds check` checks the code before finishing. AI coding tools read `AGENTS.md` when they start; Claude Code does so by itself (checked). It's what gets the guide read: in the agent tests, 60 right in 60 with it, 54 with the guides alone. |
| Registry install | The guide, on disk beside the component: `components/ui/button.md`, or wherever the project keeps its components, its imports written through the project's aliases; in a JavaScript project, its examples are JavaScript. |
| `llms.txt` | Every guide's name and address (its "Component guides" list, generated), with the system-wide reference. |

So a guide must work alone: whatever the task needs around the component (a heading, a gap, a panel), the guide's "The system around it" section, generated from the tokens, covers.

## Its job

An agent that reads only the task and the guide writes code that, the first time:

1. **Compiles** against the real component: no invented props, parts or imports, and the current forms (`icon={<Download />}`, not `icon={Download}`).
2. **Chooses well**: the right variant, size and props for the situation, or a different component when this one is wrong for the job.
3. **Keeps the system's rules**: one primary per view, a label on an icon-only button, `href` for navigation, `className` for placement only. The system's rule check passes.
4. **Doesn't import other libraries' habits**: `variant="destructive"` or `"outline"`, `asChild`, `isLoading`, `size="icon"`, `leftIcon`.
5. **Gets states and accessibility right**: loading, disabled with a reason given nearby, toggles named for screen readers, errors leaving it ready again.
6. **Means the right thing in context**: a form's submit button submits, a link is a link, a group of controls is named.
7. **Leaves motion to the component**: it adds no animation of its own.

## What it must be

- **Generated.** Built from the component's code, types and docs by `npm run guides:build`, never written by hand. `npm run check` fails when a guide is stale. (Round 5's hand-written draft had drifted within days: it showed `icon={Download}`, which no longer compiles.)
- **True.** Every code example compiles against the real component and passes the rule check; both are checked. Nothing in it claims what the component doesn't do.
- **Explicit where it differs.** Any default that differs from HTML or from what agents remember is stated (Button's `type` is `"button"`). A prop that would do nothing in some case is a type error, or the guide says so.
- **Resolvable.** Every component it names resolves to a real import and guide, or the build fails. Something planned says what to use until then.
- **Concise.** Every line is something an agent can act on, except one short "Built in; don't rebuild" list, which tells the agent (and the person reading) what it needn't build. Base UI's Button guide is about 1,400 words and shadcn's about 1,300; a longer guide needs a reason.
- **Examples that teach.** Examples handle errors, stay consistent with `llms.txt`, and share no distinctive strings with the AI tests, so the tests measure understanding rather than copying.

## How we know it works

- **Tests.** Fresh agents of three sizes (Haiku, Sonnet, Opus) get a realistic task and the guide, nothing else, and their answers are scored by the AI tests in `evals/`: does it type-check, does it pass the rules, did it build what was asked, and which other libraries' habits did it bring. The tasks are held out (none repeats an example), each runs several times per model, and a no-docs arm shows what agents do from memory. A smaller model trips over anything unclear, so it shows where a guide needs work. Agents' "Decided:" comments show where they had to guess.
- **An independent evaluator.** A separate Opus agent, which didn't write the guide, judges it against this page and the test results, and says what to change. The author doesn't grade their own work.
- **Known limit.** The checks read the answer's source, not the rendered page, so they can't yet test behaviour (a double click, a rejected save, a form that submits). Rendering answers and checking the DOM is the next step for the tests.
