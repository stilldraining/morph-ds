# Agent tests: reference-code

Run 2026-11-19 10:31 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## reference (reference)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 4 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | – | – | – | – | – | – | – | – | – |
| none: The components alone, with their guides removed | 4 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | – | – | – | – | – | – | – | – | – |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| codecommand × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | – | – | – | – | – | – | – | – | – |
| codecommand × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | – | – | – | – | – | – | – | – | – |
| codeinstall × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | – | – | – | – | – | – | – | – | – |
| codeinstall × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | – | – | – | – | – | – | – | – | – |
| codeinline × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | – | – | – | – | – | – | – | – | – |
| codeinline × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | – | – | – | – | – | – | – | – | – |
| codefile × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | – | – | – | – | – | – | – | – | – |
| codefile × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | – | – | – | – | – | – | – | – | – |

## Every run

- **codecommand-agents-reference-1**: right. 0 tool calls (none).
- **codecommand-none-reference-1**: right. 0 tool calls (none).
- **codeinstall-agents-reference-1**: right. 0 tool calls (none).
- **codeinstall-none-reference-1**: right. 0 tool calls (none).
- **codeinline-agents-reference-1**: right. 0 tool calls (none).
- **codeinline-none-reference-1**: right. 0 tool calls (none).
- **codefile-agents-reference-1**: right. 0 tool calls (none).
- **codefile-none-reference-1**: right. 0 tool calls (none).
