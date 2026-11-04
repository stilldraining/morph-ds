# Button guide, round 1: independent evaluation

Evaluator: Claude Opus 5.5, a separate agent that didn't write the guide. Date: 2026-10-26. It judged `public/guides/button.md` against `docs/ai-guides.md`, the component's code, and 18 test runs (Haiku, Sonnet and Opus; three tasks; the guide alone against llms.txt alone; scores in `evals/results.md`).

## Verdict

Partly. Every guide-arm answer compiled, kept the Button rules and showed no other library's habits, but the evidence is weak: the tasks closely follow the guide's own examples, and llms.txt alone scored almost as well (40/42 against 42/42, both lost points judgement calls). The guide omits that the button never submits a form without `type="submit"`, makes one false accessibility claim that its own example shows, and, given alone (as Copy prompt does), leaves agents unable to style anything around the button. About a third is repetition or text an agent can't act on.

## Findings, most important first

1. **Missing: `type` defaults to "button".** `button.tsx` says so; the guide doesn't. An agent writing a form with `<Button variant="primary">Save</Button>` gets a form that never submits. Add it to notLike, make example 1 a real `<form onSubmit>` with `type="submit"`, and have the generator include the component's own JSDoc.
2. **False claim: a disabled `href` button stays focusable and navigable** (middle-click, open in new tab), though the guide says disabled leaves the tab order, and example 2 is exactly that case. Fix the component (drop `href`, `tabIndex={-1}`, keep `aria-disabled`) or the text.
3. **The guide alone can't style what's around the button.** Guide-arm agents left a heading unstyled, or used `text-xl` (failing rule 12); llms-arm agents used the system's roles. The `public/llms.txt` pointer doesn't resolve in a consumer project. Have Copy prompt and MCP send the guide plus a generated foundations digest, or the guide plus llms.txt, and make the pointer resolve.
4. **Silent no-ops.** `pressed` on primary or danger does nothing; `label` on a button with text is ignored. Make them type errors, or say so.
5. **Destructive actions point to a Dialog that doesn't exist.** Agents improvised three patterns. The owner decides the pattern; then say which control carries danger and name a part that exists.
6. **Example 3 conflicts with llms.txt** (`gap-1` where llms.txt says `gap-related` for toolbars) and taught `role="toolbar"` without arrow keys. Explain `"mod"` (⌘ on a Mac, Ctrl elsewhere).
7. **className's purpose is unstated.** Say it's for placement only, and enforce it in the rule check, with one primary per view and href over router.push.
8. **`IconElement` is never explained**; the only type error came from typing an icon list as `React.ReactElement`.
9. **Example 1 doesn't model failure**: a rejected `onSave` leaves it busy forever. Use try/finally, and say (after testing) whether `loading` alone blocks a double click.
10. **Related and "Use something else" don't resolve**: "Menu" isn't an export, Button group is missing, "a switch (planned)" and "a link" give nothing to use today. Resolve every entry to a real import, or fail the build.
11. **Reduced motion needs `<MotionRoot>`**, which the registry doesn't install with the button.
12. **Minor**: "both themes" (both are dark), `aria-busy` is rarely announced, the install assumes the `@ai-native` namespace is configured.
13. **Waste and order**: variant and size explained three times, icons-as-elements four, the spinner timing three. Merge Choosing into notLike and Props; collapse States, Keyboard, contrast and Motion into one "Built in; don't rebuild" list; put Rules after notLike; move Install to the end. About 1,000 words.

## The generator (recurs for every component)

The hard-coded header and llms.txt path; component JSDoc ignored; multi-part components (Menu) get no import, no usage and only the root's props; boilerplate States, contrast and install; repetition by construction; no warning for guides without examples or notLike (12 of 13); nothing checks examples behave, or stay apart from the test tasks.

## The tests

Contaminated (tasks reuse the examples' strings) and at ceiling. One run per model can't separate 42/42 from 40/42. Add held-out tasks, three or more runs, a no-docs arm and a guide-plus-llms.txt arm. The loosened toolbar checks were fair in intent but too loose in code; check the rendered DOM instead of the source's shape. "Clear list is danger" penalised two reasonable designs. Add tasks for a real form, a toggle, a menu trigger, a button group, a confirmed destructive action, icons in data, a server page with href, a brief worded in shadcn's terms, and converting a shadcn file. Add behaviour checks. Tally agents' "Decided:" comments.

## The spec

Define what each channel delivers; require a resolvable llms.txt pointer or a foundations digest. Allow one short "Built in" section for reassurance. Require: defaults that differ from HTML or memory, silent no-ops made type errors or listed, every named component resolving to an import, examples that model errors and stay apart from the tests. Add an outcome: correct semantics in context. Under "How we know it works": held-out tasks, three or more runs, a no-docs baseline, behaviour and DOM checks, tests that can tell a better guide from a worse one.
