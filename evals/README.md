# AI tests

How well do AI agents build UI with this system? These tests measure it, so decisions about the system's API rest on evidence rather than on what we expect agents to do.

Each test is one brief in `tests/`: a self-contained `.md` you give to a fresh agent. It describes an ordinary job (build this component, in this app, with this design system) and includes the system's reference for AI tools, `public/llms.txt`. It never says it's a test, because being told so can change how a model behaves.

## Running a test

1. Start a new conversation with the model you're testing: nothing else in it, no other files, and no access to this repository (the stand-ins and reference answers in it would give the game away).
2. Paste the whole of the brief, for example `tests/menu-a.md`, as the first message.
3. Save the model's whole reply, unedited, as `runs/<test>/<model>-<n>.md`, for example `runs/menu-a/sonnet-5.5-1.md`. Use the same model name each time; `<n>` counts the runs.
4. Run `npm run evals:score`. The results are in `results.md`.

Run each brief a few times per model: one reply shows what a model *can* do, three start to show what it *usually* does.

## What gets scored

The scorer takes the longest code block from the reply and checks it four ways:

- **Types**: does it type-check against the system? For an API that isn't built yet, a typed stand-in in `stubs/` takes its place. Inventing a part or a prop shows up here. A stand-in also freezes an API a finished test was run against: the Menu tests check Button against `stubs/button-icon-component.tsx`, the Button as it was then (`icon={Ellipsis}`; it now takes `icon={<Ellipsis />}`), so the models' answers keep the conditions they were written in.
- **Rules**: the system's own rule check (`scripts/check-rules.mjs`), run on the answer as product code: raw colours, arbitrary sizes, icons outside `<Icon>` and the rest.
- **Task**: the test's checks in `tests.mjs`: did it build what was asked (the submenu, the disabled item, the shortcut)?
- **Remembered**: details from other libraries that this system doesn't have, such as `asChild` or `variant="destructive"`. They're counted rather than failed: they answer whether agents carry other libraries' habits into ours.

`npm run evals:score -- --reference` also scores `reference/`, a known-good answer for each test. Every reference must compile, pass the rules and pass every check. That proves a test is fair and that the scorer passes correct work.

## The tests

| Brief | What it asks |
| --- | --- |
| `menu-a`, `menu-b`, `menu-c` | The same menu, written three ways: shadcn's part names, one component with a list of items, short part names. Which do agents get right most often? |
| `menu-recall` | The same menu with no documentation: what shape of API do agents reach for on their own? |
| `toast` | Do agents use `toast()` as documented? |
| `tooltip` | Do agents use our one-part `Tooltip`, or write shadcn's three parts? |
| `breadcrumb` | Do agents use our `items` API, or write shadcn's parts? |
| `table` | Do agents build tables from the documented parts, and name them (rule 19)? |
| `segmented` | Do agents use `SegmentedControl`, or reach for a toggle group or tabs? |
| `foundations` | Do agents write the system's own names for type, spacing and colour without breaking the rules? |
| `button-submit`, `-confirm`, `-shadcn`, `-list` (each `-guide` and `-none`) | Does the Button guide (`public/guides/button.md`) get agents to right, idiomatic code first time, on jobs its examples don't show? Each job runs three times per model given the guide alone, and once given no docs. |

## Which models

- **Claude Opus 5.5, Sonnet 5.5 and Haiku 5.5.** One family at three sizes. A smaller model trips over anything in the docs that is unclear, so it shows where the docs need work.
- **OpenAI's current flagship model**, the one in ChatGPT and Codex.
- **Google's current Gemini Pro.**
- Optionally, **an open-weights coding model** you use, such as a Qwen or DeepSeek coder.

Use the newest version of each you can reach, and name it exactly in the reply's file name.

## Agent tests

The briefs above hand an agent its docs. Agent tests don't: `npm run evals:agents` gives an ordinary job to Claude Code working in a real project that uses the system, and nothing about the system or the test. So they measure whether the system *reaches* the agent, not only whether its docs are clear. `evals/agents.mjs` says which jobs and which set-ups ("arms").

- Jobs: the Button's held-out jobs and the other components' briefs above, with the same checks; and edit jobs, which change a file the project already has (its starting copy is in `start/`). The Code block's split has four jobs of its own (`codecommand`, `codeinstall`, `codeinline`, `codefile`): the project has CodeBlock, CommandLine, InstallCommand and Code, and each job needs one of them, so they show whether agents reach for the right one by its name.
- Set-ups: the components alone; the guides beside them; the guides and morph-ds's note in `AGENTS.md`; and each of the last two with shadcn's own skill (pinned in `hostile/`) and MCP server installed, as shadcn's docs tell people to, to see whether the system holds when shadcn is pulling the other way.

- Each run gets its own copy of one project (React, TypeScript, Tailwind; every component a job is about installed by `npx morph-ds add` from this registry, served locally). The agent can read, write, run `tsc` and add components; it has no web, and none of this machine's settings, MCP servers, skills or memory (Claude Code's built-in skills stay on).
- Scored from the files on disk, the first draft and the final file: types (the project's own TypeScript), rules, the job's checks and habits from other libraries. From the transcript: whether it read the job's component guide or source before writing, ran `tsc`, used shadcn's skill, MCP or CLI, and what the run cost. An edit job's first draft is the file after its first change.
- `npm run evals:agents -- --reference` puts the reference answers where an agent would write them. Every one must come out right; that proves the harness.
- `npm run evals:agents -- --round base --models haiku,sonnet,opus --runs 5`. Results go to `agents/<round>/results.md`, with every run's files and score; its full transcript stays on this machine (git ignores it).
- `npm run evals:agents -- --round <round> --recheck` scores a round's saved files again against the checks as they are now, keeping each run's type results: for a check found wrong after a round.

The command-line `claude` must be signed in (`claude auth login`). Runs count against that account's usage.

## Adding a test

Add it to `tests.mjs`: the task, which docs it gets, and its checks. Write a known-good answer in `reference/<id>.tsx`. Then run `npm run evals:build` to write its brief, and `npm run evals:score -- --reference` to prove it. Run `evals:build` again whenever `public/llms.txt` changes, so the briefs carry the current reference.

## Limits

- An agent gets the brief only, not a whole codebase. That measures the docs and the API, not how well an agent explores a project.
- A few runs per model show tendencies, not certainties.
- The checks are written by us. A check can be wrong; reading the "what went wrong" list for a few replies keeps them honest.
