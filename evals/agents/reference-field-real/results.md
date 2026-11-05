# Agent tests: reference-field-real

Run 2026-11-04 20:13 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## reference (reference)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 4 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | – | – | – | – | – | – |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fieldsignup × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – | – |
| fieldsearch × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – | – |
| fieldsettings × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | – | – | – | – | – | – |
| fieldedit × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | – | – | – | – | – | – |

## Every run

- **fieldsignup-agents-reference-1**: right. 0 tool calls (none).
- **fieldsearch-agents-reference-1**: right. 0 tool calls (none).
- **fieldsettings-agents-reference-1**: right. 0 tool calls (none).
- **fieldedit-agents-reference-1**: right. 0 tool calls (none).
