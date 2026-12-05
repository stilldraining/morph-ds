# Design system: how we work

This repository is a design system that lives in code. It produces user interfaces for the web, mobile web, desktop apps and native apps. The codebase is the source of truth; it is built and maintained with AI coding tools.

## Read first

- [`docs/how-it-works.md`](docs/how-it-works.md): how the system is built and why, in depth.
- [`public/llms.txt`](public/llms.txt): the token reference, the roles and the twenty-four rules.

## Working agreements

- **The owner leads; the AI proposes.** Decisions about direction are the owner's. Propose with reasoning and alternatives in plain English, then build what is agreed.
- **Build slowly and properly.** Foundations first, then the most basic components, each with every state, on every color, in layout, with its motion and icons, before moving on.
- **Show work as artifacts.** The owner reviews through generated pages, not through code. Keep them low on noise: specimen grids, few words.
- **Public on GitHub at `stilldraining/morph-ds`.** Commit and push only when asked; nothing is published to npm or hosted unless the owner asks. Every push runs the push guard (`scripts/push-guard.mjs`), which blocks secrets, private strings and commits not under the owner's no-reply address; never bypass it with `--no-verify`. A new checkout switches it on once with `git config core.hooksPath .githooks`.
- **Motion is part of the system's DNA.** Every component is designed with its motion: alone, and in relation to what is around it. Motion is never an afterthought: decide what moves, with which role, and what reduced motion leaves while the component is being designed, before it is built. A component without its motion decided is not done.
- **Prove, don't assume.** Run the checks, build it, look at it, and say plainly what was and was not verified.

## Working in branches

`main` is the version the owner is happy with. Work happens on a branch made from it: if the owner likes the result, it is merged; if not, it is dropped and `main` stays. Several branches can exist side by side.

- **Names:** asteroids in order of discovery, never reused: ceres, pallas, juno, vesta, astraea, hebe, iris, flora, metis, hygiea, parthenope, victoria, egeria, irene, eunomia… Check `git branch -a` and use the next unused one.
- **Start one:** `git switch -c <name> main`. After its first commit, `git push -u origin <name>` and open a draft pull request with `gh pr create --base main --head <name> --draft`. Bind it with the app's PR tools so its status shows in the session.
- **Push a branch's new work only when the owner asks.**
- **`main` on GitHub changes only by merging a pull request:** push, run the full `npm run motion:test` so the pushed commit is marked, then `gh pr ready` and `gh pr merge --merge` once both required checks pass. Never auto-merge. Then bring local `main` up with `git switch main && git merge --ff-only origin/main`.
- **Drop one:** close its pull request. Delete the branch only with the owner's yes, after saying what goes with it.
- **Other Claude sessions** save onto whichever branch the main folder has checked out. Only the main session starts, switches or merges branches. Before it does, it checks that no session is mid-save, then tells the other sessions.

## Principles

- **Two tiers everywhere: a box and a menu.** Primitives hold every raw value; semantic tokens and roles are the named choices. The system's components use the menu only; product UI may also use the box; nobody uses made-up values.
- **Use names AI tools already know** (Tailwind's spacing numbers and weight names); invent names only for concepts Tailwind lacks.
- **Every decision is a token or a rule, and every rule is a check.** If it is not enforced by a script, assume it will drift.
- **Tokens are edited in one place,** `app/globals.css`. The registry's theme is generated from it.

## Motion: how components move

Never hand-build motion. The tools already exist; pick the one that fits:

- **Popups** (tooltip, menu, sheet, and later popover, select, dialog): the CSS roles `motion-reveal`, `motion-sheet` (with `data-side`), `motion-drawer` and `motion-scrim` on the Base UI parts. Base UI switches them and waits for the exit. Add no animation code.
- **Inside a component**, Motion's declarative tools with a role from `@/lib/motion`:
  - `animate` and `transition` props;
  - `<AnimatePresence>` for anything that leaves (crossfade in place by stacking both in one grid cell);
  - `layoutId` for a highlight moving between options;
  - `height: "auto"` for something that grows;
  - motion values with `useTransform` for values that move together (`animate()` on a motion value is fine).
- **Banned:** `animate()` on an element, `useAnimate`, `requestAnimationFrame`, starting things after an animation ends (`.then`, `onComplete`), holding Base UI's unmount, writing styles by hand, timers off `timing.*`, and setting state when an animation completes. `npm run motion:check` enforces this. An exception goes in `tests/motion/exceptions.mjs` and needs the owner's approval.
- **Every move a component declares** (`motion.moves` in its `.docs.ts`) names the audit step that plays it, in `tests/motion/live.mjs`. `npm run motion:test -- <component>` plays every change frame by frame and fails on any break of the motion rules. Run it in the background and read only its result line; on a failure, watch its review page before fixing.
- **A new component, or a new move,** gets an independent evaluator that compares its code with its stage and its `motion.moves`, asking what moves that isn't declared or played. The owner then watches the stage before its first merge: what moves, how fast, and what reduced motion leaves.
- **Every slip the owner catches** becomes a judge rule (`tests/motion/judge.mjs`) or an audit step, so it can't come back.
- **The full audit is the gate into `main`, and it runs on the owner's machine,** never on GitHub: GitHub's small machines took over two hours and stopped (2026-12-05). `npm run motion:test` with no components builds fresh, plays everything (about 40 minutes), and when the commit is the branch's head on GitHub with nothing uncommitted, marks it with the `motion-audit` status. `main` requires that status and GitHub's own `test` job (`.github/workflows/test.yml`: the checks, the build and the behaviour tests), so every new commit needs a new full run before it can merge. Run it in the background, once, just before merging. While working, test only the components a change touches.

## Before finishing any change

```bash
npm run check              # typecheck, lint, rules, motion (no hand-built motion; every move has its audit step), tokens, and the docs data and guides
npx next build             # then:
npm run classes:check      # token classes exist in the built CSS
npm run docs:build         # regenerate the component pages' data (props, install, contrast)
npm run guides:build       # regenerate the components' AI guides (public/guides) and their list in llms.txt
npm run registry:build     # regenerate the theme and registry files, with JavaScript copies (after the guides: the registry ships them)
npm run registry:test      # install every component with morph-ds (plain, T3, own folders, monorepo, JavaScript) and shadcn, and prove each works
npm run behaviour:test     # every component's behaviour in a real browser, on its bench in app/test
npm run motion:test -- <changed components>   # their motion, frame by frame (tests/motion), in the background; before merging, the full run (no components) marks the pushed commit for main
npm run library:build      # regenerate the library page (public/library.html)
```

When morph-ds (`cli/`), its JavaScript converter (`scripts/lib/javascript.mjs`) or `registry:test` change, also run `npm run registry:faults` (about half an hour). It breaks them 64 ways, one at a time, and proves the checks still catch every fault, each for the right reason.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
