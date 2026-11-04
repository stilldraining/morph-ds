# Button guide, round 2: independent evaluation

Evaluator: Claude Opus 5.5, a separate agent that didn't write the guide. Date: 2026-10-26. It judged the rewritten guide, Button, the generator, the spec and 48 fresh-agent runs on four held-out tasks (three runs per model given the guide alone; one per model given no docs).

## Verdict

Not ready yet, but close. With the guide, agents passed 215 of 216 task checks across 36 runs, with 0 type errors and 1 rule problem; with no docs, 46 of 72, 7 of 12 answers compiled, and 53 rule problems. Round 1's main faults are fixed. Four things stop it becoming the pattern: the new `pressed` typing breaks any computed `variant`; the tests are at the ceiling and one held-out task is a copy of example 4; the scorer misses icons passed as children; the generator has gaps the other 12 guides will hit. The spec also describes delivery channels (Copy prompt, registry, MCP, llms.txt) that don't deliver the guide yet.

## Round 1 findings

1. `type` defaults to "button": fixed (9/9 answers used `type="submit"`). The generator still ignores component JSDoc.
2. Disabled href: fixed.
3. Styling around it: partly. The digest works (0 rule problems) but lacks control heights and `focus-ring`; "its llms.txt" doesn't resolve; Copy prompt still points at llms.txt.
4. Silent no-ops: fixed, with a regression (finding 1).
5. Destructive actions: fixed in the guide (9/9); llms.txt and the Menu guide disagree.
6. Example 3: fixed.
7. className for placement only: partly; stated, not enforced; nor is one primary per view or href over router.push.
8. IconElement: fixed (9/9, 0 type errors).
9. Example 1 and failure: partly; try/finally without catch or message; whether `loading` blocks a resubmit is untested.
10. Related entries resolve: fixed.
11. MotionRoot: partly; named, but not installed with the button.
12. Minor: partly; the install text's `<registry URL>` can't be filled in.
13. Waste and order: mostly fixed; 1,563 words.

## Remaining findings, most important first

1. **Regression: a computed `variant` doesn't compile** (`variant={v}`, a conditional, a typed list). Key the union on `pressed`, not `variant`, and add a type test that pins what must and mustn't compile.
2. **The scorer can't see icons passed as children** under a renamed variable (`<Button><Icon />…`). Rule 10 only matches imported lucide names. Flag any capitalised JSX child of Button (except Kbd), and mirror it in the test checks.
3. **The confirm task isn't held out**: every guide answer copies example 4 almost line for line. Replace it, and report how much of each answer repeats the examples verbatim.
4. **The spec describes channels that don't exist yet.** Wire up Copy prompt and the llms.txt index, or mark them planned.
5. **The tests can't tell a good guide from a better one.** Some checks too loose ("a failure leaves it ready again", "asks first"), some too strict (`icon={<a.Icon />}`; Subscribe must be primary). Run a deliberately weakened guide through the same tests; add DOM checks for submit, double-submit and Escape; tally "Decided:" comments.
6. **Gaps the agents' "Decided:" comments show**: example 1 needs a catch and an inline error; whether Enter can resubmit while loading needs a browser test, then a line; the digest needs control heights and `focus-ring`; example 4 needs Escape-to-Keep and where focus goes after removal; the in-place swap has no motion decided (the owner's call).
7. **Length and small truths**: about 80 words repeat; "Space: the same as Enter" is false for a link; "colour only (hover, press…)" contradicts the press shrink.
8. **llms.txt, the Menu guide and the Button guide disagree on destructive actions.**

## Before rolling out to the other components

1. Fix finding 1 and add the type test.
2. Fix finding 2, then re-score.
3. In the generator: multi-part components (parts table, import, usage); derive the themes and MotionRoot lines from data; control heights and `focus-ring` in the digest; planned-without-a-stand-in becomes a failure.
4. Make the tests discriminate: replace the confirm task, the weakened-guide ablation, the overlap report, at least the submit DOM check.
5. Wire up Copy prompt and the llms.txt index, or mark them planned in the spec.
6. Then build the Menu guide as the second pattern, since Button doesn't exercise the multi-part path.

## Follow-up: the guide's opening line (2026-10-26)

The guide used to open "…this project's design system, which is not shadcn/ui." It now opens "this guide is the source of truth for this component", and the Copy prompt drops "of other libraries". Untested, the phrase was a guess, and it read oddly beside an install that runs `npx shadcn`. So the guide half was run again, 36 fresh runs on the same four tasks, to see whether anything slipped. The only other changes to the briefs are the round's small truths (the Space key, the press shrink) and the install text (the pinned CLI, the `@morph-ds` name).

| | Runs | Task | Type errors | Rule problems | Old habits |
| --- | --- | --- | --- | --- | --- |
| With the phrase (round 2) | 36 | 215/216 | 0 | 1 | 0 |
| Without it | 36 | 216/216 | 0 | 1 | 0 |

Nothing slipped: the "Not what you may remember" list does the work. The one rule problem is the same in both: an agent drew its own focus outline on the plain input with an `fg` token (finding 6: the digest has no `focus-ring`). Four of the new answers called `onRemove` through a small function of their own (`onClick={commit}`), which the check missed, so the confirm and shadcn checks now follow a handler passed by name; two deliberately wrong variants still fail them. Both rounds are scored with that check. Round 2's answers are kept in `button-guide-round-2-runs/`; `evals/runs` holds the new ones.
