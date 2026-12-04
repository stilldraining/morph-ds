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
- **`main` on GitHub changes only by merging a pull request:** `gh pr ready`, then `gh pr merge --merge`. Never auto-merge. Then bring local `main` up with `git switch main && git merge --ff-only origin/main`.
- **Drop one:** close its pull request. Delete the branch only with the owner's yes, after saying what goes with it.
- **Other Claude sessions** save onto whichever branch the main folder has checked out. Only the main session starts, switches or merges branches. Before it does, it checks that no session is mid-save, then tells the other sessions.

## Principles

- **Two tiers everywhere: a box and a menu.** Primitives hold every raw value; semantic tokens and roles are the named choices. The system's components use the menu only; product UI may also use the box; nobody uses made-up values.
- **Use names AI tools already know** (Tailwind's spacing numbers and weight names); invent names only for concepts Tailwind lacks.
- **Every decision is a token or a rule, and every rule is a check.** If it is not enforced by a script, assume it will drift.
- **Tokens are edited in one place,** `app/globals.css`. The registry's theme is generated from it.

## Before finishing any change

```bash
npm run check              # typecheck, lint, rules, tokens, and the docs data and guides
npx next build             # then:
npm run classes:check      # token classes exist in the built CSS
npm run docs:build         # regenerate the component pages' data (props, install, contrast)
npm run guides:build       # regenerate the components' AI guides (public/guides) and their list in llms.txt
npm run registry:build     # regenerate the theme and registry files, with JavaScript copies (after the guides: the registry ships them)
npm run registry:test      # install every component with morph-ds (plain, T3, own folders, monorepo, JavaScript) and shadcn, and prove each works
npm run behaviour:test     # every component's behaviour in a real browser, on its bench in app/test
npm run library:build      # regenerate the library page (public/library.html)
```

When morph-ds (`cli/`), its JavaScript converter (`scripts/lib/javascript.mjs`) or `registry:test` change, also run `npm run registry:faults` (about half an hour). It breaks them 64 ways, one at a time, and proves the checks still catch every fault, each for the right reason.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
