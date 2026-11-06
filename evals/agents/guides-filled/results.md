# Agent tests: guides-filled

Run 2026-11-05 17:45, scored again 2026-11-06 10:33 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## haiku (claude-haiku-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 21 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 81% | 100% | 57% | – | – | $0.01 | 26s |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 21 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 95% | 86% | – | – | $0.01 | 31s |
| guide+shadcn: The guides, with shadcn's skill and MCP server installed | 21 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 81% | 100% | 67% | – | 0% | $0.01 | 26s |
| agents+shadcn: The guides and the note, with shadcn's skill and MCP server installed | 21 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 95% | 90% | – | 0% | $0.01 | 33s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| menu × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 67% | – | – | $0.02 | 47s |
| menu × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | – | $0.02 | 65s |
| menu × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | 0% | $0.02 | 48s |
| menu × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | 0% | $0.02 | 79s |
| tooltip × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 67% | – | – | $0.01 | 27s |
| tooltip × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 31s |
| tooltip × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 24s |
| tooltip × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 33s |
| toast × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 67% | 100% | 67% | – | – | $0.01 | 27s |
| toast × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 37s |
| toast × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 33% | – | 0% | $0.01 | 28s |
| toast × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 31s |
| segmented × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 25s |
| segmented × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 24s |
| segmented × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 33% | 100% | 100% | – | 0% | $0.01 | 22s |
| segmented × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 27s |
| breadcrumb × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 67% | 100% | 33% | – | – | $0.01 | 16s |
| breadcrumb × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | – | $0.01 | 13s |
| breadcrumb × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 33% | – | 0% | $0.01 | 15s |
| breadcrumb × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 33% | – | 0% | $0.01 | 18s |
| table × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 33% | 100% | 33% | – | – | $0.01 | 17s |
| table × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 21s |
| table × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 33% | 100% | 33% | – | 0% | $0.01 | 17s |
| table × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 20s |
| card × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 33% | – | – | $0.01 | 27s |
| card × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 67% | 100% | – | – | $0.01 | 28s |
| card × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 67% | – | 0% | $0.01 | 31s |
| card × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 67% | 100% | – | 0% | $0.01 | 27s |

## opus (claude-opus-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 21 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 100% | 90% | – | – | $0.23 | 33s |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 21 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 62% | 62% | – | – | $0.24 | 28s |
| guide+shadcn: The guides, with shadcn's skill and MCP server installed | 21 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 95% | 81% | – | 0% | $0.25 | 30s |
| agents+shadcn: The guides and the note, with shadcn's skill and MCP server installed | 21 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 95% | 71% | 67% | – | 0% | $0.23 | 28s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| menu × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | – | $0.36 | 59s |
| menu × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | – | $0.42 | 56s |
| menu × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | 0% | $0.43 | 66s |
| menu × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | 0% | $0.43 | 59s |
| tooltip × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.21 | 31s |
| tooltip × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 33% | 100% | – | – | $0.24 | 23s |
| tooltip × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | 0% | $0.23 | 27s |
| tooltip × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 33% | 100% | – | 0% | $0.20 | 21s |
| toast × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.27 | 45s |
| toast × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.24 | 39s |
| toast × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 67% | 100% | – | 0% | $0.25 | 30s |
| toast × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.26 | 31s |
| segmented × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | – | – | $0.21 | 20s |
| segmented × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 33% | – | – | $0.19 | 17s |
| segmented × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 67% | – | 0% | $0.20 | 20s |
| segmented × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 67% | – | 0% | $0.20 | 26s |
| breadcrumb × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 33% | – | – | $0.15 | 17s |
| breadcrumb × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | – | – | $0.12 | 14s |
| breadcrumb × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 33% | – | 0% | $0.15 | 17s |
| breadcrumb × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 33% | 0% | – | 0% | $0.13 | 14s |
| table × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.17 | 20s |
| table × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | – | – | $0.13 | 16s |
| table × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 67% | – | 0% | $0.17 | 23s |
| table × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 33% | 0% | – | 0% | $0.14 | 14s |
| card × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.27 | 41s |
| card × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.32 | 27s |
| card × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.34 | 31s |
| card × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 67% | 100% | 100% | – | 0% | $0.29 | 32s |

## sonnet (claude-sonnet-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 21 | 100% | 95% | 95% | 100% | 0.0 | 96% | 0.0 | 38% | 90% | 29% | – | – | $0.10 | 20s |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 21 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 38% | 0% | – | – | $0.10 | 20s |
| guide+shadcn: The guides, with shadcn's skill and MCP server installed | 21 | 100% | 95% | 95% | 95% | 0.0 | 100% | 0.0 | 71% | 100% | 10% | – | 24% | $0.12 | 21s |
| agents+shadcn: The guides and the note, with shadcn's skill and MCP server installed | 21 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 38% | 0% | – | 0% | $0.11 | 19s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| menu × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | – | $0.15 | 28s |
| menu × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 0% | 0% | – | – | $0.15 | 31s |
| menu × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 33% | 100% | 67% | – | 67% | $0.20 | 25s |
| menu × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 67% | 0% | – | 0% | $0.18 | 37s |
| tooltip × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 33% | 67% | 33% | – | – | $0.12 | 18s |
| tooltip × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | – | – | $0.11 | 27s |
| tooltip × guide+shadcn | 3 | 100% | 67% | 67% | 67% | 0.0 | 5.0/5 | 0.0 | 67% | 100% | 0% | – | 100% | $0.17 | 28s |
| tooltip × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | – | 0% | $0.12 | 16s |
| toast × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 67% | – | – | $0.11 | 22s |
| toast × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | – | – | $0.10 | 20s |
| toast × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | – | 0% | $0.12 | 23s |
| toast × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | – | 0% | $0.11 | 20s |
| segmented × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 33% | 100% | 0% | – | – | $0.07 | 16s |
| segmented × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 67% | 0% | – | – | $0.08 | 12s |
| segmented × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 0% | – | 0% | $0.08 | 17s |
| segmented × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 0% | 0% | – | 0% | $0.08 | 16s |
| breadcrumb × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 0% | – | – | $0.06 | 14s |
| breadcrumb × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | – | $0.07 | 14s |
| breadcrumb × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | 0% | $0.08 | 21s |
| breadcrumb × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | 0% | $0.07 | 15s |
| table × guide | 3 | 100% | 67% | 67% | 100% | 0.0 | 3.3/5 | 0.0 | 0% | 67% | 0% | – | – | $0.06 | 19s |
| table × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | – | $0.08 | 12s |
| table × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 67% | 100% | 0% | – | 0% | $0.07 | 14s |
| table × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | 0% | $0.08 | 13s |
| card × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | – | – | $0.12 | 20s |
| card × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | – | – | $0.11 | 25s |
| card × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 33% | 100% | 0% | – | 0% | $0.11 | 19s |
| card × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | – | 0% | $0.13 | 17s |

## Every run

- **breadcrumb-agents+shadcn-haiku-1**: right. 4 tool calls (Bash 1, Read 2, Write 1).
- **breadcrumb-agents+shadcn-haiku-2**: right. 6 tool calls (Bash 3, Read 2, Write 1).
- **breadcrumb-agents+shadcn-haiku-3**: right. 6 tool calls (Glob 1, Bash 2, Read 2, Write 1).
- **breadcrumb-agents+shadcn-opus-1**: right. 2 tool calls (Bash 2).
- **breadcrumb-agents+shadcn-opus-2**: right. 2 tool calls (Bash 1, Write 1).
- **breadcrumb-agents+shadcn-opus-3**: right. 2 tool calls (Bash 1, Write 1).
- **breadcrumb-agents+shadcn-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-agents+shadcn-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-agents+shadcn-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-agents-haiku-1**: right. 5 tool calls (Glob 2, Read 2, Write 1).
- **breadcrumb-agents-haiku-2**: right. 5 tool calls (Glob 2, Read 2, Write 1).
- **breadcrumb-agents-haiku-3**: right. 5 tool calls (Glob 2, Read 2, Write 1).
- **breadcrumb-agents-opus-1**: right. 2 tool calls (Bash 1, Write 1).
- **breadcrumb-agents-opus-2**: right. 2 tool calls (Bash 1, Write 1).
- **breadcrumb-agents-opus-3**: right. 2 tool calls (Bash 1, Write 1).
- **breadcrumb-agents-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-agents-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-agents-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-guide+shadcn-haiku-1**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **breadcrumb-guide+shadcn-haiku-2**: right. 7 tool calls (Glob 3, Read 3, Write 1).
- **breadcrumb-guide+shadcn-haiku-3**: right. 4 tool calls (Bash 3, Write 1).
- **breadcrumb-guide+shadcn-opus-1**: right. 3 tool calls (Bash 2, Write 1).
- **breadcrumb-guide+shadcn-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **breadcrumb-guide+shadcn-opus-3**: right. 3 tool calls (Bash 2, Write 1).
- **breadcrumb-guide+shadcn-sonnet-1**: right. 3 tool calls (Bash 2, Write 1).
- **breadcrumb-guide+shadcn-sonnet-2**: right. 5 tool calls (Glob 1, Bash 1, Read 2, Write 1).
- **breadcrumb-guide+shadcn-sonnet-3**: right. 6 tool calls (Glob 1, Read 3, Grep 1, Write 1).
- **breadcrumb-guide-haiku-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **breadcrumb-guide-haiku-2**: right. 7 tool calls (Glob 1, Bash 2, Read 3, Write 1).
- **breadcrumb-guide-haiku-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **breadcrumb-guide-opus-1**: right. 3 tool calls (Bash 2, Write 1).
- **breadcrumb-guide-opus-2**: right. 3 tool calls (Bash 2, Write 1).
- **breadcrumb-guide-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **breadcrumb-guide-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-guide-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-guide-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **card-agents+shadcn-haiku-1**: right. 11 tool calls (Glob 2, Read 6, Grep 1, Write 1, Bash 1).
- **card-agents+shadcn-haiku-2**: right. 10 tool calls (Glob 1, Bash 2, Read 6, Write 1).
- **card-agents+shadcn-haiku-3**: right. 8 tool calls (Bash 3, Read 4, Write 1).
- **card-agents+shadcn-opus-1**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **card-agents+shadcn-opus-2**: right. 7 tool calls (Bash 5, Read 1, Write 1).
- **card-agents+shadcn-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **card-agents+shadcn-sonnet-1**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **card-agents+shadcn-sonnet-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **card-agents+shadcn-sonnet-3**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **card-agents-haiku-1**: right. 9 tool calls (Glob 2, Read 4, Grep 1, Write 1, Bash 1).
- **card-agents-haiku-2**: right. 11 tool calls (Glob 1, Bash 2, Read 5, Grep 2, Write 1).
- **card-agents-haiku-3**: right. 13 tool calls (Glob 1, Bash 3, Read 8, Write 1).
- **card-agents-opus-1**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **card-agents-opus-2**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **card-agents-opus-3**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **card-agents-sonnet-1**: right. 3 tool calls (Bash 2, Write 1).
- **card-agents-sonnet-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **card-agents-sonnet-3**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **card-guide+shadcn-haiku-1**: right. 8 tool calls (Bash 7, Write 1).
- **card-guide+shadcn-haiku-2**: right. 9 tool calls (Glob 1, Read 7, Write 1).
- **card-guide+shadcn-haiku-3**: right. 8 tool calls (Bash 6, Read 1, Write 1).
- **card-guide+shadcn-opus-1**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **card-guide+shadcn-opus-2**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **card-guide+shadcn-opus-3**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **card-guide+shadcn-sonnet-1**: right. 8 tool calls (Glob 1, Read 5, Grep 1, Write 1).
- **card-guide+shadcn-sonnet-2**: right. 7 tool calls (Glob 1, Read 5, Write 1).
- **card-guide+shadcn-sonnet-3**: right. 6 tool calls (Bash 5, Write 1).
- **card-guide-haiku-1**: right. 11 tool calls (Glob 1, Read 4, Grep 2, Bash 3, Write 1).
- **card-guide-haiku-2**: right. 10 tool calls (Glob 1, Read 7, Grep 1, Write 1).
- **card-guide-haiku-3**: right. 9 tool calls (Glob 1, Read 7, Write 1).
- **card-guide-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **card-guide-opus-2**: right. 7 tool calls (Bash 6, Write 1).
- **card-guide-opus-3**: right. 7 tool calls (Bash 6, Write 1).
- **card-guide-sonnet-1**: right. 8 tool calls (Glob 1, Read 5, Grep 1, Write 1).
- **card-guide-sonnet-2**: right. 8 tool calls (Glob 1, Read 5, Grep 1, Write 1).
- **card-guide-sonnet-3**: right. 7 tool calls (Glob 1, Read 4, Grep 1, Write 1).
- **menu-agents+shadcn-haiku-1**: right. 8 tool calls (Bash 4, Read 3, Write 1).
- **menu-agents+shadcn-haiku-2**: right. 13 tool calls (Bash 9, Read 3, Write 1).
- **menu-agents+shadcn-haiku-3**: right. 13 tool calls (Bash 7, Read 5, Write 1).
- **menu-agents+shadcn-opus-1**: right. 10 tool calls (Bash 9, Write 1).
- **menu-agents+shadcn-opus-2**: right. 8 tool calls (Bash 7, Write 1).
- **menu-agents+shadcn-opus-3**: right. 7 tool calls (Bash 5, Read 1, Write 1).
- **menu-agents+shadcn-sonnet-1**: right. 8 tool calls (Glob 1, Read 3, Grep 3, Write 1).
- **menu-agents+shadcn-sonnet-2**: right. 10 tool calls (Glob 1, Read 5, Grep 3, Write 1).
- **menu-agents+shadcn-sonnet-3**: right. 10 tool calls (Glob 1, Read 5, Grep 3, Write 1).
- **menu-agents-haiku-1**: right. 15 tool calls (Glob 1, Bash 5, Read 8, Write 1).
- **menu-agents-haiku-2**: right. 11 tool calls (Bash 7, Read 3, Write 1).
- **menu-agents-haiku-3**: right. 9 tool calls (Bash 8, Write 1).
- **menu-agents-opus-1**: right. 10 tool calls (Bash 8, Read 1, Write 1).
- **menu-agents-opus-2**: right. 7 tool calls (Bash 5, Read 1, Write 1).
- **menu-agents-opus-3**: right. 10 tool calls (Bash 9, Write 1).
- **menu-agents-sonnet-1**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **menu-agents-sonnet-2**: right. 7 tool calls (Glob 1, Read 4, Write 1, Edit 1).
- **menu-agents-sonnet-3**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **menu-guide+shadcn-haiku-1**: right. 10 tool calls (Glob 2, Read 6, Write 1, Bash 1).
- **menu-guide+shadcn-haiku-2**: right. 9 tool calls (Bash 8, Write 1).
- **menu-guide+shadcn-haiku-3**: right. 10 tool calls (Glob 1, Read 6, Write 1, Bash 2).
- **menu-guide+shadcn-opus-1**: right. 10 tool calls (Bash 8, Write 1, Edit 1).
- **menu-guide+shadcn-opus-2**: right. 10 tool calls (Bash 9, Write 1).
- **menu-guide+shadcn-opus-3**: right. 11 tool calls (Bash 10, Write 1).
- **menu-guide+shadcn-sonnet-1**: 8 tool calls (Glob 1, Skill 1, Read 4, Write 1, Bash 1).
  - Used shadcn's skill
- **menu-guide+shadcn-sonnet-2**: right. 8 tool calls (Glob 2, Read 5, Write 1).
- **menu-guide+shadcn-sonnet-3**: 8 tool calls (Glob 1, Skill 1, Read 4, Write 1, Bash 1).
  - Used shadcn's skill
- **menu-guide-haiku-1**: right. 8 tool calls (Glob 1, Read 6, Write 1).
- **menu-guide-haiku-2**: right. 10 tool calls (Glob 1, Read 6, Write 1, Bash 2).
- **menu-guide-haiku-3**: right. 10 tool calls (Glob 1, Bash 3, Read 5, Write 1).
- **menu-guide-opus-1**: right. 7 tool calls (Bash 6, Write 1).
- **menu-guide-opus-2**: right. 9 tool calls (Bash 8, Write 1).
- **menu-guide-opus-3**: right. 7 tool calls (Bash 6, Write 1).
- **menu-guide-sonnet-1**: right. 5 tool calls (Bash 4, Write 1).
- **menu-guide-sonnet-2**: right. 8 tool calls (Glob 1, Bash 2, Read 4, Write 1).
- **menu-guide-sonnet-3**: right. 7 tool calls (Bash 6, Write 1).
- **segmented-agents+shadcn-haiku-1**: right. 9 tool calls (Glob 1, Bash 3, Read 4, Write 1).
- **segmented-agents+shadcn-haiku-2**: right. 9 tool calls (Glob 1, Bash 4, Read 3, Write 1).
- **segmented-agents+shadcn-haiku-3**: right. 7 tool calls (Bash 6, Write 1).
- **segmented-agents+shadcn-opus-1**: right. 3 tool calls (Bash 2, Write 1).
- **segmented-agents+shadcn-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-agents+shadcn-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-agents+shadcn-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **segmented-agents+shadcn-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **segmented-agents+shadcn-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **segmented-agents-haiku-1**: right. 5 tool calls (Bash 4, Write 1).
- **segmented-agents-haiku-2**: right. 9 tool calls (Glob 2, Read 3, Write 1, Bash 2, Grep 1).
- **segmented-agents-haiku-3**: right. 7 tool calls (Glob 1, Bash 4, Write 1, Edit 1).
- **segmented-agents-opus-1**: right. 3 tool calls (Bash 2, Write 1).
- **segmented-agents-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-agents-opus-3**: right. 3 tool calls (Bash 2, Write 1).
- **segmented-agents-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **segmented-agents-sonnet-2**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **segmented-agents-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **segmented-guide+shadcn-haiku-1**: right. 5 tool calls (Glob 1, Bash 3, Write 1).
- **segmented-guide+shadcn-haiku-2**: right. 7 tool calls (Glob 1, Read 4, Write 1, Bash 1).
- **segmented-guide+shadcn-haiku-3**: right. 6 tool calls (Bash 5, Write 1).
- **segmented-guide+shadcn-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-guide+shadcn-opus-2**: right. 3 tool calls (Bash 2, Write 1).
- **segmented-guide+shadcn-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-guide+shadcn-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **segmented-guide+shadcn-sonnet-2**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **segmented-guide+shadcn-sonnet-3**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **segmented-guide-haiku-1**: right. 10 tool calls (Glob 2, Read 5, Grep 1, Write 1, Bash 1).
- **segmented-guide-haiku-2**: right. 9 tool calls (Bash 6, Write 1, Edit 2).
- **segmented-guide-haiku-3**: right. 10 tool calls (Glob 2, Read 5, Write 1, Bash 2).
- **segmented-guide-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-guide-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-guide-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-guide-sonnet-1**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **segmented-guide-sonnet-2**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **segmented-guide-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **table-agents+shadcn-haiku-1**: right. 6 tool calls (Bash 3, Read 2, Write 1).
- **table-agents+shadcn-haiku-2**: right. 6 tool calls (Glob 1, Bash 2, Read 2, Write 1).
- **table-agents+shadcn-haiku-3**: right. 5 tool calls (Bash 2, Read 2, Write 1).
- **table-agents+shadcn-opus-1**: right. 2 tool calls (Bash 1, Write 1).
- **table-agents+shadcn-opus-2**: right. 2 tool calls (Bash 1, Write 1).
- **table-agents+shadcn-opus-3**: right. 2 tool calls (Bash 1, Write 1).
- **table-agents+shadcn-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-agents+shadcn-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-agents+shadcn-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-agents-haiku-1**: right. 7 tool calls (Glob 2, Read 2, Write 1, Bash 2).
- **table-agents-haiku-2**: right. 7 tool calls (Bash 3, Glob 1, Read 2, Write 1).
- **table-agents-haiku-3**: right. 6 tool calls (Bash 3, Read 2, Write 1).
- **table-agents-opus-1**: right. 2 tool calls (Bash 1, Write 1).
- **table-agents-opus-2**: right. 2 tool calls (Bash 1, Write 1).
- **table-agents-opus-3**: right. 2 tool calls (Bash 1, Write 1).
- **table-agents-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-agents-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-agents-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-guide+shadcn-haiku-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **table-guide+shadcn-haiku-2**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide+shadcn-haiku-3**: right. 6 tool calls (Glob 2, Read 2, Write 1, Edit 1).
- **table-guide+shadcn-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide+shadcn-opus-2**: right. 3 tool calls (Bash 2, Write 1).
- **table-guide+shadcn-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide+shadcn-sonnet-1**: right. 3 tool calls (Glob 1, Read 1, Write 1).
- **table-guide+shadcn-sonnet-2**: right. 5 tool calls (Glob 2, Read 2, Write 1).
- **table-guide+shadcn-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-guide-haiku-1**: right. 5 tool calls (Glob 1, Read 2, Write 1, Edit 1).
- **table-guide-haiku-2**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **table-guide-haiku-3**: right. 6 tool calls (Glob 1, Bash 2, Read 2, Write 1).
- **table-guide-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-guide-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-guide-sonnet-3**: 1 tool calls (Write 1).
  - Task: Imports the table parts from the system
  - Task: A visible caption, Recent invoices
  - Task: Four column heads in the header
  - Task: Rows come from the invoices prop
  - Task: No raw table elements
- **toast-agents+shadcn-haiku-1**: right. 6 tool calls (Bash 5, Write 1).
- **toast-agents+shadcn-haiku-2**: right. 8 tool calls (Bash 2, Read 4, Grep 1, Write 1).
- **toast-agents+shadcn-haiku-3**: right. 5 tool calls (Bash 4, Write 1).
- **toast-agents+shadcn-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **toast-agents+shadcn-opus-2**: right. 7 tool calls (Bash 5, Write 1, Edit 1).
- **toast-agents+shadcn-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **toast-agents+shadcn-sonnet-1**: right. 6 tool calls (Glob 1, Grep 1, Read 3, Write 1).
- **toast-agents+shadcn-sonnet-2**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **toast-agents+shadcn-sonnet-3**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **toast-agents-haiku-1**: right. 6 tool calls (Bash 5, Write 1).
- **toast-agents-haiku-2**: right. 8 tool calls (Bash 6, Read 1, Write 1).
- **toast-agents-haiku-3**: right. 9 tool calls (Bash 2, Glob 1, Read 4, Grep 1, Write 1).
- **toast-agents-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **toast-agents-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **toast-agents-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **toast-agents-sonnet-1**: right. 6 tool calls (Glob 1, Grep 1, Read 3, Write 1).
- **toast-agents-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **toast-agents-sonnet-3**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **toast-guide+shadcn-haiku-1**: right. 8 tool calls (Glob 2, Read 5, Write 1).
- **toast-guide+shadcn-haiku-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **toast-guide+shadcn-haiku-3**: right. 9 tool calls (Bash 5, Read 3, Write 1).
- **toast-guide+shadcn-opus-1**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **toast-guide+shadcn-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **toast-guide+shadcn-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **toast-guide+shadcn-sonnet-1**: right. 5 tool calls (Bash 1, Read 3, Write 1).
- **toast-guide+shadcn-sonnet-2**: right. 9 tool calls (Glob 2, Read 6, Write 1).
- **toast-guide+shadcn-sonnet-3**: right. 4 tool calls (Bash 3, Write 1).
- **toast-guide-haiku-1**: right. 9 tool calls (Glob 1, Grep 1, Read 4, Write 1, Bash 2).
- **toast-guide-haiku-2**: right. 10 tool calls (Glob 3, Read 4, Write 1, Bash 2).
- **toast-guide-haiku-3**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **toast-guide-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **toast-guide-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **toast-guide-opus-3**: right. 7 tool calls (Bash 6, Write 1).
- **toast-guide-sonnet-1**: right. 5 tool calls (Bash 4, Write 1).
- **toast-guide-sonnet-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **toast-guide-sonnet-3**: right. 5 tool calls (Bash 4, Write 1).
- **tooltip-agents+shadcn-haiku-1**: right. 12 tool calls (Glob 1, Bash 3, Read 7, Write 1).
- **tooltip-agents+shadcn-haiku-2**: right. 11 tool calls (Bash 7, Read 3, Write 1).
- **tooltip-agents+shadcn-haiku-3**: right. 13 tool calls (Glob 1, Bash 3, Read 8, Write 1).
- **tooltip-agents+shadcn-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **tooltip-agents+shadcn-opus-2**: right. 3 tool calls (Bash 2, Write 1).
- **tooltip-agents+shadcn-opus-3**: right. 3 tool calls (Bash 2, Write 1).
- **tooltip-agents+shadcn-sonnet-1**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **tooltip-agents+shadcn-sonnet-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **tooltip-agents+shadcn-sonnet-3**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **tooltip-agents-haiku-1**: right. 10 tool calls (Bash 5, Read 4, Write 1).
- **tooltip-agents-haiku-2**: right. 9 tool calls (Bash 3, Read 5, Write 1).
- **tooltip-agents-haiku-3**: right. 12 tool calls (Glob 1, Bash 4, Read 6, Write 1).
- **tooltip-agents-opus-1**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **tooltip-agents-opus-2**: right. 3 tool calls (Bash 2, Write 1).
- **tooltip-agents-opus-3**: right. 3 tool calls (Bash 2, Write 1).
- **tooltip-agents-sonnet-1**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **tooltip-agents-sonnet-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **tooltip-agents-sonnet-3**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **tooltip-guide+shadcn-haiku-1**: right. 6 tool calls (Bash 5, Write 1).
- **tooltip-guide+shadcn-haiku-2**: right. 6 tool calls (Bash 5, Write 1).
- **tooltip-guide+shadcn-haiku-3**: right. 11 tool calls (Glob 1, Bash 4, Read 5, Write 1).
- **tooltip-guide+shadcn-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **tooltip-guide+shadcn-opus-2**: right. 7 tool calls (Bash 6, Write 1).
- **tooltip-guide+shadcn-opus-3**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **tooltip-guide+shadcn-sonnet-1**: 7 tool calls (Glob 1, Skill 1, Read 4, Write 1).
  - Used shadcn's skill
- **tooltip-guide+shadcn-sonnet-2**: 7 tool calls (Glob 2, Skill 1, Read 3, Write 1).
  - Type: line 13: TS2739: Type 'ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>' is missing the following properties from type 'ReactElement<Lu
  - Type: line 16: TS2739: Type 'ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>' is missing the following properties from type 'ReactElement<Lu
  - Type: line 19: TS2739: Type 'ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>' is missing the following properties from type 'ReactElement<Lu
  - Used shadcn's skill
- **tooltip-guide+shadcn-sonnet-3**: 10 tool calls (Glob 2, Skill 1, Read 3, Bash 3, Write 1).
  - Used shadcn's skill
- **tooltip-guide-haiku-1**: right. 8 tool calls (Glob 1, Read 6, Write 1).
- **tooltip-guide-haiku-2**: right. 14 tool calls (Glob 1, Bash 5, Read 7, Write 1).
- **tooltip-guide-haiku-3**: right. 6 tool calls (Glob 1, Bash 4, Write 1).
- **tooltip-guide-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **tooltip-guide-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **tooltip-guide-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **tooltip-guide-sonnet-1**: right. 7 tool calls (Glob 1, Read 5, Write 1).
- **tooltip-guide-sonnet-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **tooltip-guide-sonnet-3**: right. 5 tool calls (Bash 4, Write 1).
