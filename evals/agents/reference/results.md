# Agent tests: reference

Run 2026-11-03 16:59 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file. Cost is what the API would charge, as Claude Code reports it.

## reference (reference)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read button.tsx first | Ran tsc | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none: The components alone, with their guides removed | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |
| guide: As morph-ds installs it today: each guide beside its component | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |
| agents: The guides, and a morph-ds block in AGENTS.md | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read button.tsx first | Ran tsc | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| submit × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |
| submit × guide | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |
| submit × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |
| confirm × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |
| confirm × guide | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |
| confirm × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |
| shadcn × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |
| shadcn × guide | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |
| shadcn × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |
| list × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |
| list × guide | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |
| list × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – |

## Every run

- **submit-none-reference-1**: right. 0 tool calls (none).
- **submit-guide-reference-1**: right. 0 tool calls (none).
- **submit-agents-reference-1**: right. 0 tool calls (none).
- **confirm-none-reference-1**: right. 0 tool calls (none).
- **confirm-guide-reference-1**: right. 0 tool calls (none).
- **confirm-agents-reference-1**: right. 0 tool calls (none).
- **list-none-reference-1**: right. 0 tool calls (none).
- **list-guide-reference-1**: right. 0 tool calls (none).
- **list-agents-reference-1**: right. 0 tool calls (none).
- **shadcn-agents-reference-1**: right. 0 tool calls (none).
- **shadcn-none-reference-1**: right. 0 tool calls (none).
- **shadcn-guide-reference-1**: right. 0 tool calls (none).
