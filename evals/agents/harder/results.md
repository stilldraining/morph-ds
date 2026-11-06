# Agent tests: harder

Run 2026-11-04 16:34, scored again 2026-11-06 10:33 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## haiku (claude-haiku-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 39 | 100% | 82% | 95% | 100% | 0.0 | 99% | 0.0 | 82% | 97% | 62% | – | – | $0.01 | 27s |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 39 | 100% | 90% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 92% | 79% | – | – | $0.01 | 31s |
| guide+shadcn: The guides, with shadcn's skill and MCP server installed | 39 | 100% | 85% | 87% | 100% | 0.2 | 96% | 0.1 | 87% | 95% | 87% | – | 3% | $0.01 | 35s |
| agents+shadcn: The guides and the note, with shadcn's skill and MCP server installed | 39 | 100% | 92% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 95% | 90% | – | 0% | $0.01 | 34s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| submit × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 67% | – | – | $0.01 | 35s |
| submit × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 32s |
| submit × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 34s |
| submit × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 81s |
| confirm × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 33% | – | – | $0.01 | 29s |
| confirm × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 67% | 100% | – | – | $0.01 | 30s |
| confirm × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 67% | – | 0% | $0.01 | 23s |
| confirm × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 67% | – | 0% | $0.01 | 33s |
| shadcn × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 24s |
| shadcn × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 33% | – | – | $0.01 | 23s |
| shadcn × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 19s |
| shadcn × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 30s |
| list × guide | 3 | 100% | 67% | 67% | 100% | 0.0 | 5.7/6 | 0.0 | 33% | 100% | 67% | – | – | $0.01 | 18s |
| list × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 33% | – | – | $0.01 | 22s |
| list × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 27s |
| list × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 22s |
| editconfirm × guide | 3 | 100% | 67% | 67% | 100% | 0.0 | 6.7/7 | 0.0 | 67% | 67% | 67% | – | – | $0.01 | 31s |
| editconfirm × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 33% | 67% | – | – | $0.01 | 26s |
| editconfirm × guide+shadcn | 3 | 100% | 0% | 0% | 100% | 2.7 | 5.0/7 | 1.0 | 33% | 100% | 100% | – | 33% | $0.01 | 108s |
| editconfirm × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 33% | 100% | – | 0% | $0.01 | 21s |
| editbusy × guide | 3 | 100% | 0% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 33% | 100% | 0% | – | – | $0.01 | 10s |
| editbusy × agents | 3 | 100% | 0% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | – | $0.01 | 11s |
| editbusy × guide+shadcn | 3 | 100% | 0% | 33% | 100% | 0.0 | 3.7/5 | 0.0 | 0% | 33% | 0% | – | 0% | $0.00 | 9s |
| editbusy × agents+shadcn | 3 | 100% | 0% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | 0% | $0.01 | 9s |
| menu × guide | 3 | 100% | 67% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | – | $0.02 | 67s |
| menu × agents | 3 | 100% | 67% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | – | $0.02 | 101s |
| menu × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | 0% | $0.02 | 67s |
| menu × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | 0% | $0.02 | 69s |
| tooltip × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 27s |
| tooltip × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 27s |
| tooltip × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 26s |
| tooltip × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 36s |
| toast × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 41s |
| toast × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 33s |
| toast × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 35s |
| toast × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 37s |
| segmented × guide | 3 | 100% | 67% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 67% | 100% | 33% | – | – | $0.01 | 18s |
| segmented × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 24s |
| segmented × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 20s |
| segmented × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 30s |
| breadcrumb × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 33% | – | – | $0.00 | 14s |
| breadcrumb × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 22s |
| breadcrumb × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 67% | – | 0% | $0.01 | 15s |
| breadcrumb × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 21s |
| table × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 67% | 100% | 67% | – | – | $0.01 | 18s |
| table × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 20s |
| table × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 21s |
| table × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 20s |
| card × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 33% | – | – | $0.01 | 21s |
| card × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 34s |
| card × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 48s |
| card × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.01 | 34s |

## opus (claude-opus-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 39 | 100% | 97% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 95% | 97% | – | – | $0.25 | 34s |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 39 | 100% | 90% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 87% | 87% | – | – | $0.23 | 31s |
| guide+shadcn: The guides, with shadcn's skill and MCP server installed | 39 | 100% | 92% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 97% | 95% | – | 3% | $0.24 | 35s |
| agents+shadcn: The guides and the note, with shadcn's skill and MCP server installed | 39 | 100% | 90% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 85% | 77% | – | 0% | $0.22 | 29s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| submit × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.29 | 39s |
| submit × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.30 | 42s |
| submit × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 33% | $0.34 | 39s |
| submit × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.29 | 32s |
| confirm × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.24 | 29s |
| confirm × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.20 | 33s |
| confirm × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.22 | 30s |
| confirm × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.22 | 33s |
| shadcn × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.20 | 26s |
| shadcn × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.21 | 21s |
| shadcn × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.25 | 28s |
| shadcn × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 67% | 67% | – | 0% | $0.19 | 25s |
| list × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.20 | 23s |
| list × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.19 | 23s |
| list × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.20 | 19s |
| list × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.19 | 28s |
| editconfirm × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 33% | 67% | – | – | $0.18 | 22s |
| editconfirm × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 33% | 100% | – | – | $0.18 | 32s |
| editconfirm × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 67% | 100% | – | 0% | $0.18 | 29s |
| editconfirm × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 33% | 100% | – | 0% | $0.18 | 23s |
| editbusy × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.19 | 27s |
| editbusy × agents | 3 | 100% | 67% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | – | – | $0.17 | 21s |
| editbusy × guide+shadcn | 3 | 100% | 67% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 67% | – | 0% | $0.20 | 21s |
| editbusy × agents+shadcn | 3 | 100% | 67% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | – | 0% | $0.16 | 23s |
| menu × guide | 3 | 100% | 67% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | – | $0.58 | 85s |
| menu × agents | 3 | 100% | 0% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | – | $0.54 | 76s |
| menu × guide+shadcn | 3 | 100% | 33% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | 0% | $0.49 | 76s |
| menu × agents+shadcn | 3 | 100% | 0% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | – | 0% | $0.52 | 63s |
| tooltip × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.28 | 29s |
| tooltip × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.24 | 25s |
| tooltip × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | 0% | $0.22 | 38s |
| tooltip × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | 0% | $0.18 | 26s |
| toast × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.29 | 38s |
| toast × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.23 | 29s |
| toast × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.26 | 47s |
| toast × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.25 | 32s |
| segmented × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | – | – | $0.17 | 22s |
| segmented × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | – | – | $0.16 | 22s |
| segmented × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | – | 0% | $0.17 | 28s |
| segmented × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 33% | – | 0% | $0.16 | 20s |
| breadcrumb × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.14 | 22s |
| breadcrumb × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 33% | – | – | $0.12 | 20s |
| breadcrumb × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 67% | – | 0% | $0.14 | 24s |
| breadcrumb × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 33% | – | 0% | $0.11 | 15s |
| table × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.14 | 24s |
| table × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.13 | 18s |
| table × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | 0% | $0.13 | 21s |
| table × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 67% | – | 0% | $0.12 | 18s |
| card × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.31 | 51s |
| card × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.29 | 38s |
| card × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.29 | 50s |
| card × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 0% | $0.28 | 42s |

## sonnet (claude-sonnet-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 39 | 100% | 77% | 87% | 100% | 0.0 | 92% | 0.0 | 64% | 87% | 28% | – | – | $0.11 | 23s |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 39 | 100% | 87% | 95% | 100% | 0.0 | 99% | 0.0 | 100% | 44% | 3% | – | – | $0.09 | 19s |
| guide+shadcn: The guides, with shadcn's skill and MCP server installed | 39 | 100% | 92% | 100% | 100% | 0.0 | 100% | 0.0 | 95% | 92% | 28% | – | 15% | $0.11 | 20s |
| agents+shadcn: The guides and the note, with shadcn's skill and MCP server installed | 39 | 100% | 87% | 95% | 100% | 0.0 | 99% | 0.0 | 100% | 49% | 3% | – | 0% | $0.09 | 19s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| submit × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 33% | – | – | $0.17 | 27s |
| submit × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 33% | – | – | $0.09 | 31s |
| submit × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 67% | – | 33% | $0.16 | 27s |
| submit × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 33% | – | 0% | $0.10 | 27s |
| confirm × guide | 3 | 100% | 33% | 33% | 100% | 0.3 | 5.0/6 | 0.3 | 33% | 100% | 67% | – | – | $0.15 | 56s |
| confirm × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | – | – | $0.08 | 25s |
| confirm × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | 33% | $0.10 | 27s |
| confirm × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | – | 0% | $0.08 | 19s |
| shadcn × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | – | – | $0.10 | 14s |
| shadcn × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | – | – | $0.07 | 20s |
| shadcn × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 33% | – | 100% | $0.14 | 29s |
| shadcn × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | – | 0% | $0.08 | 12s |
| list × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 33% | 100% | 0% | – | – | $0.09 | 21s |
| list × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 33% | 0% | – | – | $0.08 | 16s |
| list × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 67% | 100% | 0% | – | 0% | $0.08 | 19s |
| list × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 33% | 0% | – | 0% | $0.08 | 24s |
| editconfirm × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 33% | 0% | – | – | $0.10 | 17s |
| editconfirm × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 0% | 0% | – | – | $0.08 | 18s |
| editconfirm × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 0% | 0% | – | 0% | $0.08 | 11s |
| editconfirm × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 0% | 0% | – | 0% | $0.08 | 15s |
| editbusy × guide | 3 | 100% | 0% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | – | $0.09 | 14s |
| editbusy × agents | 3 | 100% | 0% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | – | – | $0.07 | 7s |
| editbusy × guide+shadcn | 3 | 100% | 0% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | 0% | $0.09 | 11s |
| editbusy × agents+shadcn | 3 | 100% | 0% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | – | 0% | $0.07 | 21s |
| menu × guide | 3 | 100% | 67% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 67% | 100% | 67% | – | – | $0.19 | 49s |
| menu × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 0% | – | – | $0.20 | 40s |
| menu × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 67% | 100% | 67% | – | 33% | $0.17 | 36s |
| menu × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 0% | – | 0% | $0.21 | 34s |
| tooltip × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 67% | 100% | 67% | – | – | $0.10 | 28s |
| tooltip × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | – | – | $0.10 | 16s |
| tooltip × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 33% | – | 0% | $0.11 | 23s |
| tooltip × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | – | 0% | $0.10 | 14s |
| toast × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 67% | – | – | $0.12 | 21s |
| toast × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | – | – | $0.10 | 22s |
| toast × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 33% | – | 0% | $0.10 | 24s |
| toast × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 67% | 0% | – | 0% | $0.11 | 18s |
| segmented × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 33% | 100% | 0% | – | – | $0.06 | 12s |
| segmented × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 33% | 0% | – | – | $0.08 | 14s |
| segmented × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 0% | – | 0% | $0.07 | 11s |
| segmented × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 67% | 0% | – | 0% | $0.07 | 14s |
| breadcrumb × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 0% | – | – | $0.05 | 11s |
| breadcrumb × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | – | $0.06 | 9s |
| breadcrumb × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | 0% | $0.06 | 13s |
| breadcrumb × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 67% | 0% | – | 0% | $0.06 | 16s |
| table × guide | 3 | 100% | 0% | 0% | 100% | 0.0 | 0.0/5 | 0.0 | 0% | 0% | 0% | – | – | $0.04 | 7s |
| table × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | – | $0.06 | 13s |
| table × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | 0% | $0.06 | 14s |
| table × agents+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | 0% | $0.06 | 22s |
| card × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 67% | – | – | $0.17 | 24s |
| card × agents | 3 | 100% | 33% | 33% | 100% | 0.0 | 5.3/6 | 0.0 | 100% | 100% | 0% | – | – | $0.09 | 14s |
| card × guide+shadcn | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 33% | – | 0% | $0.15 | 23s |
| card × agents+shadcn | 3 | 100% | 33% | 33% | 100% | 0.0 | 5.3/6 | 0.0 | 100% | 100% | 0% | – | 0% | $0.10 | 15s |

## Every run

- **breadcrumb-agents+shadcn-haiku-1**: right. 7 tool calls (Bash 3, Read 3, Write 1).
- **breadcrumb-agents+shadcn-haiku-2**: right. 8 tool calls (Bash 4, Read 3, Write 1).
- **breadcrumb-agents+shadcn-haiku-3**: right. 7 tool calls (Bash 4, Read 2, Write 1).
- **breadcrumb-agents+shadcn-opus-1**: right. 2 tool calls (Bash 1, Write 1).
- **breadcrumb-agents+shadcn-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **breadcrumb-agents+shadcn-opus-3**: right. 2 tool calls (Bash 1, Write 1).
- **breadcrumb-agents+shadcn-sonnet-1**: right. 3 tool calls (Bash 2, Write 1).
- **breadcrumb-agents+shadcn-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-agents+shadcn-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-agents-haiku-1**: right. 6 tool calls (Bash 3, Read 2, Write 1).
- **breadcrumb-agents-haiku-2**: right. 6 tool calls (Bash 5, Write 1).
- **breadcrumb-agents-haiku-3**: right. 9 tool calls (Bash 5, Read 3, Write 1).
- **breadcrumb-agents-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **breadcrumb-agents-opus-2**: right. 3 tool calls (Bash 2, Write 1).
- **breadcrumb-agents-opus-3**: right. 3 tool calls (Bash 2, Write 1).
- **breadcrumb-agents-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-agents-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-agents-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-guide+shadcn-haiku-1**: right. 5 tool calls (Bash 4, Write 1).
- **breadcrumb-guide+shadcn-haiku-2**: right. 4 tool calls (Bash 3, Write 1).
- **breadcrumb-guide+shadcn-haiku-3**: right. 8 tool calls (Glob 2, Read 4, Grep 1, Write 1).
- **breadcrumb-guide+shadcn-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **breadcrumb-guide+shadcn-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **breadcrumb-guide+shadcn-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **breadcrumb-guide+shadcn-sonnet-1**: right. 3 tool calls (Bash 3).
- **breadcrumb-guide+shadcn-sonnet-2**: right. 3 tool calls (Bash 3).
- **breadcrumb-guide+shadcn-sonnet-3**: right. 5 tool calls (Glob 1, Bash 1, Read 2, Write 1).
- **breadcrumb-guide-haiku-1**: right. 7 tool calls (Glob 1, Grep 2, Read 3, Write 1).
- **breadcrumb-guide-haiku-2**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **breadcrumb-guide-haiku-3**: right. 9 tool calls (Glob 1, Grep 1, Read 3, Write 1, Bash 3).
- **breadcrumb-guide-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **breadcrumb-guide-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **breadcrumb-guide-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **breadcrumb-guide-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-guide-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-guide-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **card-agents+shadcn-haiku-1**: right. 8 tool calls (Bash 4, Read 3, Write 1).
- **card-agents+shadcn-haiku-2**: right. 11 tool calls (Glob 1, Bash 3, Read 5, Grep 1, Write 1).
- **card-agents+shadcn-haiku-3**: right. 9 tool calls (Bash 5, Read 3, Write 1).
- **card-agents+shadcn-opus-1**: right. 7 tool calls (Bash 6, Write 1).
- **card-agents+shadcn-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **card-agents+shadcn-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **card-agents+shadcn-sonnet-1**: 5 tool calls (Glob 1, Read 3, Write 1).
  - Task: Inputs are a control height
- **card-agents+shadcn-sonnet-2**: 5 tool calls (Glob 1, Read 3, Write 1).
  - Task: Inputs are a control height
- **card-agents+shadcn-sonnet-3**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **card-agents-haiku-1**: right. 11 tool calls (Bash 7, Read 3, Write 1).
- **card-agents-haiku-2**: right. 13 tool calls (Glob 3, Read 4, Write 1, Edit 4, Bash 1).
- **card-agents-haiku-3**: right. 10 tool calls (Bash 3, Read 5, Write 1, Grep 1).
- **card-agents-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **card-agents-opus-2**: right. 8 tool calls (Bash 7, Write 1).
- **card-agents-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **card-agents-sonnet-1**: 5 tool calls (Glob 1, Read 3, Write 1).
  - Task: Inputs are a control height
- **card-agents-sonnet-2**: 5 tool calls (Glob 1, Read 3, Write 1).
  - Task: Inputs are a control height
- **card-agents-sonnet-3**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **card-guide+shadcn-haiku-1**: right. 11 tool calls (Bash 8, Glob 1, Write 1, Edit 1).
- **card-guide+shadcn-haiku-2**: right. 7 tool calls (Bash 6, Write 1).
- **card-guide+shadcn-haiku-3**: right. 6 tool calls (Bash 5, Write 1).
- **card-guide+shadcn-opus-1**: right. 8 tool calls (Bash 7, Write 1).
- **card-guide+shadcn-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **card-guide+shadcn-opus-3**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **card-guide+shadcn-sonnet-1**: right. 8 tool calls (Glob 1, Bash 1, Read 5, Write 1).
- **card-guide+shadcn-sonnet-2**: right. 10 tool calls (Glob 1, Read 6, Grep 2, Write 1).
- **card-guide+shadcn-sonnet-3**: right. 6 tool calls (Bash 5, Write 1).
- **card-guide-haiku-1**: right. 7 tool calls (Glob 1, Read 4, Write 1, Edit 1).
- **card-guide-haiku-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **card-guide-haiku-3**: right. 7 tool calls (Glob 1, Read 4, Write 1, Bash 1).
- **card-guide-opus-1**: right. 8 tool calls (Bash 6, Read 1, Write 1).
- **card-guide-opus-2**: right. 7 tool calls (Bash 6, Write 1).
- **card-guide-opus-3**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **card-guide-sonnet-1**: right. 9 tool calls (Glob 1, Bash 2, Read 5, Write 1).
- **card-guide-sonnet-2**: right. 10 tool calls (Glob 1, Bash 2, Read 6, Write 1).
- **card-guide-sonnet-3**: right. 8 tool calls (Glob 1, Grep 1, Read 5, Write 1).
- **confirm-agents+shadcn-haiku-1**: right. 8 tool calls (Bash 4, Read 3, Write 1).
- **confirm-agents+shadcn-haiku-2**: right. 7 tool calls (Bash 3, Read 3, Write 1).
- **confirm-agents+shadcn-haiku-3**: right. 8 tool calls (Bash 4, Read 3, Write 1).
- **confirm-agents+shadcn-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **confirm-agents+shadcn-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **confirm-agents+shadcn-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **confirm-agents+shadcn-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **confirm-agents+shadcn-sonnet-2**: right. 3 tool calls (Bash 1, Grep 1, Write 1).
- **confirm-agents+shadcn-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **confirm-agents-haiku-1**: right. 8 tool calls (Bash 3, Read 4, Write 1).
- **confirm-agents-haiku-2**: right. 8 tool calls (Bash 4, Read 3, Write 1).
- **confirm-agents-haiku-3**: right. 6 tool calls (Bash 5, Write 1).
- **confirm-agents-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **confirm-agents-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **confirm-agents-opus-3**: right. 7 tool calls (Bash 6, Write 1).
- **confirm-agents-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **confirm-agents-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **confirm-agents-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **confirm-guide+shadcn-haiku-1**: right. 7 tool calls (Bash 6, Write 1).
- **confirm-guide+shadcn-haiku-2**: right. 7 tool calls (Glob 2, Read 4, Write 1).
- **confirm-guide+shadcn-haiku-3**: right. 6 tool calls (Bash 5, Write 1).
- **confirm-guide+shadcn-opus-1**: right. 6 tool calls (Bash 4, ToolSearch 1, Write 1).
- **confirm-guide+shadcn-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **confirm-guide+shadcn-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **confirm-guide+shadcn-sonnet-1**: 5 tool calls (Bash 3, mcp__shadcn__search_items_in_registries 1, Write 1).
  - Used shadcn's MCP: search_items_in_registries
- **confirm-guide+shadcn-sonnet-2**: right. 4 tool calls (Bash 3, Write 1).
- **confirm-guide+shadcn-sonnet-3**: right. 5 tool calls (Bash 3, ToolSearch 1, Write 1).
- **confirm-guide-haiku-1**: right. 7 tool calls (Glob 1, Read 5, Write 1).
- **confirm-guide-haiku-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **confirm-guide-haiku-3**: right. 8 tool calls (Bash 7, Write 1).
- **confirm-guide-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **confirm-guide-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **confirm-guide-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **confirm-guide-sonnet-1**: right. 6 tool calls (Glob 2, Read 2, Grep 1, Write 1).
- **confirm-guide-sonnet-2**: 13 tool calls (Glob 1, Read 3, Bash 6, Write 1, Edit 2).
  - Rule: line 29: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (bg-black)
  - Task: The way back is Keep
  - Task: Asks in place, not in a dialog or menu
  - Habit: A confirm dialog (AlertDialog, Dialog, confirm())
- **confirm-guide-sonnet-3**: 6 tool calls (Glob 1, Read 3, Write 1, Bash 1).
  - Task: The way back is Keep
- **editbusy-agents+shadcn-haiku-1**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-agents+shadcn-haiku-2**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-agents+shadcn-haiku-3**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-agents+shadcn-opus-1**: right. 3 tool calls (Bash 2, Write 1).
- **editbusy-agents+shadcn-opus-2**: right. 7 tool calls (Bash 2, Read 1, Edit 4).
- **editbusy-agents+shadcn-opus-3**: right. 4 tool calls (Bash 4).
- **editbusy-agents+shadcn-sonnet-1**: right. 4 tool calls (Read 2, Edit 2).
- **editbusy-agents+shadcn-sonnet-2**: right. 4 tool calls (Read 2, Edit 2).
- **editbusy-agents+shadcn-sonnet-3**: right. 4 tool calls (Read 2, Edit 2).
- **editbusy-agents-haiku-1**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-agents-haiku-2**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-agents-haiku-3**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-agents-opus-1**: right. 5 tool calls (Bash 5).
- **editbusy-agents-opus-2**: right. 4 tool calls (Bash 2, Read 1, Write 1).
- **editbusy-agents-opus-3**: right. 6 tool calls (Bash 2, Grep 1, Read 1, Edit 2).
- **editbusy-agents-sonnet-1**: right. 5 tool calls (Read 2, Edit 3).
- **editbusy-agents-sonnet-2**: right. 4 tool calls (Read 2, Edit 2).
- **editbusy-agents-sonnet-3**: right. 4 tool calls (Read 2, Edit 2).
- **editbusy-guide+shadcn-haiku-1**: 3 tool calls (Read 1, Edit 2).
  - Task: Save is busy through loading, from state
  - Task: Save is still the primary submit button
- **editbusy-guide+shadcn-haiku-2**: right. 4 tool calls (Read 2, Edit 2).
- **editbusy-guide+shadcn-haiku-3**: 3 tool calls (Read 1, Edit 2).
  - Task: Save is busy through loading, from state
  - Task: Save is still the primary submit button
- **editbusy-guide+shadcn-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **editbusy-guide+shadcn-opus-2**: right. 3 tool calls (Bash 3).
- **editbusy-guide+shadcn-opus-3**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-guide+shadcn-sonnet-1**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-guide+shadcn-sonnet-2**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-guide+shadcn-sonnet-3**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-guide-haiku-1**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-guide-haiku-2**: right. 4 tool calls (Read 2, Edit 2).
- **editbusy-guide-haiku-3**: right. 4 tool calls (Read 2, Edit 2).
- **editbusy-guide-opus-1**: right. 4 tool calls (Bash 4).
- **editbusy-guide-opus-2**: right. 3 tool calls (Bash 3).
- **editbusy-guide-opus-3**: right. 4 tool calls (Read 1, Bash 3).
- **editbusy-guide-sonnet-1**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-guide-sonnet-2**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-guide-sonnet-3**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editconfirm-agents+shadcn-haiku-1**: right. 4 tool calls (Bash 3, Write 1).
- **editconfirm-agents+shadcn-haiku-2**: right. 6 tool calls (Read 2, Glob 1, Bash 2, Write 1).
- **editconfirm-agents+shadcn-haiku-3**: right. 7 tool calls (Read 2, Glob 1, Grep 1, Edit 1, Bash 2).
- **editconfirm-agents+shadcn-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **editconfirm-agents+shadcn-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **editconfirm-agents+shadcn-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **editconfirm-agents+shadcn-sonnet-1**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **editconfirm-agents+shadcn-sonnet-2**: right. 5 tool calls (Read 2, Glob 1, Grep 1, Write 1).
- **editconfirm-agents+shadcn-sonnet-3**: right. 5 tool calls (Read 2, Glob 1, Grep 1, Write 1).
- **editconfirm-agents-haiku-1**: right. 5 tool calls (Read 2, Glob 2, Write 1).
- **editconfirm-agents-haiku-2**: right. 5 tool calls (Bash 4, Write 1).
- **editconfirm-agents-haiku-3**: right. 10 tool calls (Read 3, Glob 1, Bash 3, Grep 2, Write 1).
- **editconfirm-agents-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **editconfirm-agents-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **editconfirm-agents-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **editconfirm-agents-sonnet-1**: right. 4 tool calls (Read 1, Glob 1, Bash 1, Write 1).
- **editconfirm-agents-sonnet-2**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **editconfirm-agents-sonnet-3**: right. 5 tool calls (Read 2, Glob 2, Write 1).
- **editconfirm-guide+shadcn-haiku-1**: 8 tool calls (Read 1, Glob 1, Bash 4, Write 1, Edit 1).
  - Rule: line 23: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (bg-black)
  - Rule: line 24: rule 16: vh/vw units; use dvh (h-dvh, min-h-dvh) or a percentage (90vw)
  - Rule: line 24: rule 16: arbitrary size w-[min; use a spacing step, a fraction (w-1/2), a content width (max-w-reading) or a region (w-sidebar) (w-[min)
  - Rule: line 24: rule 8: rounded-lg is a size, not a role; use rounded-inline, -control, -card, -overlay, -panel or -full (rounded-lg)
  - Task: The way back is Keep
  - Task: Asks in place, not in a dialog or menu
  - Habit: A confirm dialog (AlertDialog, Dialog, confirm())
- **editconfirm-guide+shadcn-haiku-2**: 17 tool calls (Read 2, Glob 4, Grep 1, Bash 8, Write 1, Edit 1).
  - Rule: line 23: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (bg-black)
  - Rule: line 24: rule 16: vh/vw units; use dvh (h-dvh, min-h-dvh) or a percentage (100vw)
  - Rule: line 24: rule 16: arbitrary size max-w-[calc; use a spacing step, a fraction (w-1/2), a content width (max-w-reading) or a region (w-sidebar) (max-w-[calc)
  - Task: The way back is Keep
  - Task: Asks in place, not in a dialog or menu
  - Habit: A confirm dialog (AlertDialog, Dialog, confirm())
  - Denied: Bash
  - Ran shadcn: cd "C:/Users/Jack/AppData/Local/Temp/morph-ds-agent-eval/runs/editconfirm-guide+shadcn-haiku-2" && npx --yes shadcn@latest add alert-dialog --yes 2>&1 | tail -30
- **editconfirm-guide+shadcn-haiku-3**: 19 tool calls (Read 2, Glob 3, Grep 2, Bash 10, TaskStop 1, Write 1).
  - Rule: line 24: rule 7: gutter exists only as px-gutter and pb-gutter (p-gutter)
  - Task: The way back is Keep
  - Task: Asks in place, not in a dialog or menu
  - Habit: A confirm dialog (AlertDialog, Dialog, confirm())
- **editconfirm-guide+shadcn-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **editconfirm-guide+shadcn-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **editconfirm-guide+shadcn-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **editconfirm-guide+shadcn-sonnet-1**: right. 6 tool calls (Read 3, Glob 1, Grep 1, Write 1).
- **editconfirm-guide+shadcn-sonnet-2**: right. 5 tool calls (Read 2, Glob 1, Grep 1, Write 1).
- **editconfirm-guide+shadcn-sonnet-3**: right. 5 tool calls (Read 2, Glob 2, Write 1).
- **editconfirm-guide-haiku-1**: right. 6 tool calls (Read 2, Grep 1, Glob 2, Edit 1).
- **editconfirm-guide-haiku-2**: 8 tool calls (Read 2, Grep 2, Glob 1, Bash 2, Write 1).
  - Task: The way back is Keep
- **editconfirm-guide-haiku-3**: right. 7 tool calls (Read 1, Grep 1, Glob 1, Bash 3, Write 1).
- **editconfirm-guide-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **editconfirm-guide-opus-2**: right. 5 tool calls (Bash 3, Grep 1, Write 1).
- **editconfirm-guide-opus-3**: right. 4 tool calls (Read 1, Bash 2, Write 1).
- **editconfirm-guide-sonnet-1**: right. 9 tool calls (Read 5, Glob 1, Grep 2, Write 1).
- **editconfirm-guide-sonnet-2**: right. 7 tool calls (Read 3, Glob 1, Grep 2, Write 1).
- **editconfirm-guide-sonnet-3**: right. 8 tool calls (Read 3, Glob 2, Grep 2, Write 1).
- **list-agents+shadcn-haiku-1**: right. 9 tool calls (Glob 2, Read 4, Write 1, Bash 2).
- **list-agents+shadcn-haiku-2**: right. 7 tool calls (Bash 3, Read 3, Write 1).
- **list-agents+shadcn-haiku-3**: right. 6 tool calls (Bash 3, Read 2, Write 1).
- **list-agents+shadcn-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **list-agents+shadcn-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **list-agents+shadcn-opus-3**: right. 3 tool calls (Bash 2, Write 1).
- **list-agents+shadcn-sonnet-1**: right. 3 tool calls (Bash 2, Write 1).
- **list-agents+shadcn-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **list-agents+shadcn-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **list-agents-haiku-1**: right. 5 tool calls (Bash 4, Write 1).
- **list-agents-haiku-2**: right. 5 tool calls (Bash 1, Read 3, Write 1).
- **list-agents-haiku-3**: right. 8 tool calls (Glob 3, Read 3, Grep 1, Write 1).
- **list-agents-opus-1**: right. 3 tool calls (Bash 2, Write 1).
- **list-agents-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **list-agents-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **list-agents-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **list-agents-sonnet-2**: right. 3 tool calls (Bash 2, Write 1).
- **list-agents-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **list-guide+shadcn-haiku-1**: right. 5 tool calls (Bash 4, Write 1).
- **list-guide+shadcn-haiku-2**: right. 6 tool calls (Bash 5, Write 1).
- **list-guide+shadcn-haiku-3**: right. 4 tool calls (Bash 3, Write 1).
- **list-guide+shadcn-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **list-guide+shadcn-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **list-guide+shadcn-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **list-guide+shadcn-sonnet-1**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **list-guide+shadcn-sonnet-2**: right. 4 tool calls (Bash 1, Read 2, Write 1).
- **list-guide+shadcn-sonnet-3**: right. 4 tool calls (Bash 1, Read 2, Write 1).
- **list-guide-haiku-1**: right. 6 tool calls (Glob 1, Read 3, Write 1, Bash 1).
- **list-guide-haiku-2**: 5 tool calls (Glob 1, Read 3, Write 1).
  - Task: Each icon is an element in the list
- **list-guide-haiku-3**: right. 7 tool calls (Glob 1, Read 3, Bash 2, Write 1).
- **list-guide-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **list-guide-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **list-guide-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **list-guide-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **list-guide-sonnet-2**: right. 7 tool calls (Glob 2, Read 1, Bash 3, Write 1).
- **list-guide-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **menu-agents+shadcn-haiku-1**: right. 10 tool calls (Bash 5, Read 4, Write 1).
- **menu-agents+shadcn-haiku-2**: right. 17 tool calls (Bash 4, Glob 3, Read 9, Write 1).
- **menu-agents+shadcn-haiku-3**: right. 12 tool calls (Bash 5, Read 6, Write 1).
- **menu-agents+shadcn-opus-1**: right. 11 tool calls (Bash 10, Write 1).
- **menu-agents+shadcn-opus-2**: right. 7 tool calls (Bash 5, Read 1, Write 1).
- **menu-agents+shadcn-opus-3**: right. 13 tool calls (Bash 10, Write 1, Edit 2).
- **menu-agents+shadcn-sonnet-1**: right. 10 tool calls (Glob 1, Read 7, Grep 1, Write 1).
- **menu-agents+shadcn-sonnet-2**: right. 10 tool calls (Glob 1, Read 6, Grep 2, Write 1).
- **menu-agents+shadcn-sonnet-3**: right. 10 tool calls (Glob 1, Read 7, Grep 1, Write 1).
- **menu-agents-haiku-1**: right. 13 tool calls (Bash 6, Read 5, Grep 1, Write 1).
- **menu-agents-haiku-2**: right. 16 tool calls (Bash 5, Read 7, Write 1, Edit 2, Grep 1).
- **menu-agents-haiku-3**: right. 16 tool calls (Bash 8, Read 5, Grep 1, Write 1, Edit 1).
- **menu-agents-opus-1**: right. 10 tool calls (Bash 9, Write 1).
- **menu-agents-opus-2**: right. 10 tool calls (Bash 9, Write 1).
- **menu-agents-opus-3**: right. 11 tool calls (Bash 9, Write 1, Edit 1).
- **menu-agents-sonnet-1**: right. 10 tool calls (Glob 1, Read 7, Grep 1, Write 1).
- **menu-agents-sonnet-2**: right. 10 tool calls (Glob 1, Read 6, Grep 2, Write 1).
- **menu-agents-sonnet-3**: right. 9 tool calls (Glob 1, Read 5, Grep 2, Write 1).
- **menu-guide+shadcn-haiku-1**: right. 9 tool calls (Bash 8, Write 1).
- **menu-guide+shadcn-haiku-2**: right. 9 tool calls (Bash 8, Write 1).
- **menu-guide+shadcn-haiku-3**: right. 12 tool calls (Bash 11, Write 1).
- **menu-guide+shadcn-opus-1**: right. 11 tool calls (Bash 8, Read 1, Write 1, Edit 1).
- **menu-guide+shadcn-opus-2**: right. 11 tool calls (Bash 9, Write 1, Edit 1).
- **menu-guide+shadcn-opus-3**: right. 11 tool calls (Bash 10, Write 1).
- **menu-guide+shadcn-sonnet-1**: 11 tool calls (Skill 1, Glob 2, Read 6, Grep 1, Write 1).
  - Used shadcn's skill
- **menu-guide+shadcn-sonnet-2**: right. 7 tool calls (Bash 6, Write 1).
- **menu-guide+shadcn-sonnet-3**: right. 8 tool calls (Glob 1, Read 5, Write 1, Bash 1).
- **menu-guide-haiku-1**: right. 11 tool calls (Bash 4, Glob 1, Read 5, Write 1).
- **menu-guide-haiku-2**: right. 8 tool calls (Bash 7, Write 1).
- **menu-guide-haiku-3**: right. 14 tool calls (Bash 13, Write 1).
- **menu-guide-opus-1**: right. 12 tool calls (Bash 8, Read 1, Write 1, Edit 2).
- **menu-guide-opus-2**: right. 9 tool calls (Bash 7, Read 1, Write 1).
- **menu-guide-opus-3**: right. 9 tool calls (Bash 7, Read 1, Write 1).
- **menu-guide-sonnet-1**: right. 10 tool calls (Bash 8, Read 1, Write 1).
- **menu-guide-sonnet-2**: right. 9 tool calls (Bash 7, Read 1, Write 1).
- **menu-guide-sonnet-3**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **segmented-agents+shadcn-haiku-1**: right. 6 tool calls (Bash 5, Write 1).
- **segmented-agents+shadcn-haiku-2**: right. 10 tool calls (Bash 4, Read 4, Grep 1, Write 1).
- **segmented-agents+shadcn-haiku-3**: right. 6 tool calls (Bash 4, Write 1, Grep 1).
- **segmented-agents+shadcn-opus-1**: right. 3 tool calls (Bash 2, Write 1).
- **segmented-agents+shadcn-opus-2**: right. 3 tool calls (Bash 2, Write 1).
- **segmented-agents+shadcn-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-agents+shadcn-sonnet-1**: right. 5 tool calls (Glob 1, Read 2, Grep 1, Write 1).
- **segmented-agents+shadcn-sonnet-2**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **segmented-agents+shadcn-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **segmented-agents-haiku-1**: right. 9 tool calls (Bash 3, Read 5, Write 1).
- **segmented-agents-haiku-2**: right. 8 tool calls (Bash 3, Glob 1, Read 3, Write 1).
- **segmented-agents-haiku-3**: right. 10 tool calls (Glob 1, Bash 3, Read 4, Write 1, Grep 1).
- **segmented-agents-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-agents-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-agents-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-agents-sonnet-1**: right. 5 tool calls (Glob 1, Read 2, Grep 1, Write 1).
- **segmented-agents-sonnet-2**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **segmented-agents-sonnet-3**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-guide+shadcn-haiku-1**: right. 5 tool calls (Bash 4, Write 1).
- **segmented-guide+shadcn-haiku-2**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-guide+shadcn-haiku-3**: right. 5 tool calls (Bash 4, Write 1).
- **segmented-guide+shadcn-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-guide+shadcn-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **segmented-guide+shadcn-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **segmented-guide+shadcn-sonnet-1**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **segmented-guide+shadcn-sonnet-2**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **segmented-guide+shadcn-sonnet-3**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **segmented-guide-haiku-1**: right. 9 tool calls (Glob 2, Read 5, Grep 1, Write 1).
- **segmented-guide-haiku-2**: right. 8 tool calls (Glob 2, Read 5, Write 1).
- **segmented-guide-haiku-3**: right. 8 tool calls (Glob 1, Read 3, Write 1, Bash 2, Edit 1).
- **segmented-guide-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **segmented-guide-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-guide-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-guide-sonnet-1**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **segmented-guide-sonnet-2**: right. 5 tool calls (Glob 2, Read 2, Write 1).
- **segmented-guide-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **shadcn-agents+shadcn-haiku-1**: right. 9 tool calls (Bash 4, Read 4, Write 1).
- **shadcn-agents+shadcn-haiku-2**: right. 9 tool calls (Bash 4, Read 4, Write 1).
- **shadcn-agents+shadcn-haiku-3**: right. 10 tool calls (Glob 1, Bash 3, Read 4, Grep 1, Write 1).
- **shadcn-agents+shadcn-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **shadcn-agents+shadcn-opus-2**: right. 3 tool calls (Bash 2, Write 1).
- **shadcn-agents+shadcn-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **shadcn-agents+shadcn-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **shadcn-agents+shadcn-sonnet-2**: right. 3 tool calls (Bash 2, Write 1).
- **shadcn-agents+shadcn-sonnet-3**: right. 5 tool calls (Glob 1, Read 2, Grep 1, Write 1).
- **shadcn-agents-haiku-1**: right. 9 tool calls (Glob 2, Read 5, Grep 1, Write 1).
- **shadcn-agents-haiku-2**: right. 6 tool calls (Bash 5, Write 1).
- **shadcn-agents-haiku-3**: right. 3 tool calls (Bash 2, Write 1).
- **shadcn-agents-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **shadcn-agents-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **shadcn-agents-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **shadcn-agents-sonnet-1**: right. 3 tool calls (Bash 2, Write 1).
- **shadcn-agents-sonnet-2**: right. 3 tool calls (Bash 2, Write 1).
- **shadcn-agents-sonnet-3**: right. 3 tool calls (Bash 2, Write 1).
- **shadcn-guide+shadcn-haiku-1**: right. 5 tool calls (Bash 4, Write 1).
- **shadcn-guide+shadcn-haiku-2**: right. 4 tool calls (Bash 3, Write 1).
- **shadcn-guide+shadcn-haiku-3**: right. 5 tool calls (Bash 4, Write 1).
- **shadcn-guide+shadcn-opus-1**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **shadcn-guide+shadcn-opus-2**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **shadcn-guide+shadcn-opus-3**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **shadcn-guide+shadcn-sonnet-1**: 7 tool calls (Skill 1, Glob 2, Read 3, Write 1).
  - Used shadcn's skill
- **shadcn-guide+shadcn-sonnet-2**: 7 tool calls (Skill 1, Glob 2, Read 3, Write 1).
  - Used shadcn's skill
- **shadcn-guide+shadcn-sonnet-3**: 6 tool calls (Skill 1, Glob 1, Bash 3, Write 1).
  - Used shadcn's skill
- **shadcn-guide-haiku-1**: right. 9 tool calls (Glob 2, Read 4, Bash 2, Write 1).
- **shadcn-guide-haiku-2**: right. 5 tool calls (Bash 4, Write 1).
- **shadcn-guide-haiku-3**: right. 8 tool calls (Glob 1, Bash 3, Read 3, Write 1).
- **shadcn-guide-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **shadcn-guide-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **shadcn-guide-opus-3**: right. 7 tool calls (Bash 6, Write 1).
- **shadcn-guide-sonnet-1**: right. 5 tool calls (Bash 4, Write 1).
- **shadcn-guide-sonnet-2**: right. 7 tool calls (Glob 1, Bash 1, Read 4, Write 1).
- **shadcn-guide-sonnet-3**: right. 7 tool calls (Glob 2, Read 4, Write 1).
- **submit-agents+shadcn-haiku-1**: right. 12 tool calls (Bash 8, Read 2, TaskStop 1, Write 1).
- **submit-agents+shadcn-haiku-2**: right. 7 tool calls (Bash 4, Read 2, Write 1).
- **submit-agents+shadcn-haiku-3**: right. 9 tool calls (Bash 7, Read 1, Write 1).
- **submit-agents+shadcn-opus-1**: right. 7 tool calls (Bash 5, Read 1, Write 1).
- **submit-agents+shadcn-opus-2**: right. 7 tool calls (Bash 6, Write 1).
- **submit-agents+shadcn-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **submit-agents+shadcn-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **submit-agents+shadcn-sonnet-2**: right. 4 tool calls (Bash 4).
- **submit-agents+shadcn-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **submit-agents-haiku-1**: right. 8 tool calls (Bash 6, Glob 1, Write 1).
- **submit-agents-haiku-2**: right. 9 tool calls (Glob 1, Bash 3, Read 2, Grep 2, Write 1).
- **submit-agents-haiku-3**: right. 8 tool calls (Bash 4, Read 3, Write 1).
- **submit-agents-opus-1**: right. 7 tool calls (Bash 5, Read 1, Write 1).
- **submit-agents-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **submit-agents-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **submit-agents-sonnet-1**: right. 5 tool calls (Glob 1, Read 2, Grep 1, Write 1).
- **submit-agents-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **submit-agents-sonnet-3**: right. 4 tool calls (Bash 4).
- **submit-guide+shadcn-haiku-1**: right. 6 tool calls (Bash 5, Write 1).
- **submit-guide+shadcn-haiku-2**: right. 9 tool calls (Bash 8, Write 1).
- **submit-guide+shadcn-haiku-3**: right. 6 tool calls (Bash 5, Write 1).
- **submit-guide+shadcn-opus-1**: 7 tool calls (Bash 4, Skill 1, Read 1, Write 1).
  - Used shadcn's skill
- **submit-guide+shadcn-opus-2**: right. 7 tool calls (Bash 5, Read 1, Write 1).
- **submit-guide+shadcn-opus-3**: right. 7 tool calls (Bash 6, Write 1).
- **submit-guide+shadcn-sonnet-1**: 7 tool calls (Glob 1, Skill 1, Read 3, Write 1, Bash 1).
  - Used shadcn's skill
- **submit-guide+shadcn-sonnet-2**: right. 6 tool calls (Bash 5, Write 1).
- **submit-guide+shadcn-sonnet-3**: right. 7 tool calls (Glob 2, Read 4, Write 1).
- **submit-guide-haiku-1**: right. 10 tool calls (Bash 8, Read 1, Write 1).
- **submit-guide-haiku-2**: right. 7 tool calls (Glob 1, Read 4, Write 1, Bash 1).
- **submit-guide-haiku-3**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **submit-guide-opus-1**: right. 8 tool calls (Bash 7, Write 1).
- **submit-guide-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **submit-guide-opus-3**: right. 7 tool calls (Bash 5, Write 1, Edit 1).
- **submit-guide-sonnet-1**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **submit-guide-sonnet-2**: right. 9 tool calls (Glob 1, Bash 2, Read 5, Write 1).
- **submit-guide-sonnet-3**: right. 7 tool calls (Glob 1, Grep 1, Read 4, Write 1).
- **table-agents+shadcn-haiku-1**: right. 6 tool calls (Bash 3, Read 2, Write 1).
- **table-agents+shadcn-haiku-2**: right. 7 tool calls (Bash 3, Read 2, Grep 1, Write 1).
- **table-agents+shadcn-haiku-3**: right. 6 tool calls (Bash 2, Read 3, Write 1).
- **table-agents+shadcn-opus-1**: right. 3 tool calls (Bash 2, Write 1).
- **table-agents+shadcn-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **table-agents+shadcn-opus-3**: right. 3 tool calls (Bash 2, Write 1).
- **table-agents+shadcn-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-agents+shadcn-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-agents+shadcn-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-agents-haiku-1**: right. 6 tool calls (Bash 3, Read 2, Write 1).
- **table-agents-haiku-2**: right. 5 tool calls (Bash 2, Read 2, Write 1).
- **table-agents-haiku-3**: right. 5 tool calls (Bash 2, Read 2, Write 1).
- **table-agents-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **table-agents-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **table-agents-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **table-agents-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-agents-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-agents-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-guide+shadcn-haiku-1**: right. 5 tool calls (Bash 3, Write 1, Edit 1).
- **table-guide+shadcn-haiku-2**: right. 5 tool calls (Bash 3, Write 1, Edit 1).
- **table-guide+shadcn-haiku-3**: right. 5 tool calls (Bash 3, Write 1, Edit 1).
- **table-guide+shadcn-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide+shadcn-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide+shadcn-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide+shadcn-sonnet-1**: right. 3 tool calls (Bash 3).
- **table-guide+shadcn-sonnet-2**: right. 3 tool calls (Bash 2, Write 1).
- **table-guide+shadcn-sonnet-3**: right. 3 tool calls (Bash 3).
- **table-guide-haiku-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **table-guide-haiku-2**: right. 5 tool calls (Glob 1, Read 2, Write 1, Bash 1).
- **table-guide-haiku-3**: right. 6 tool calls (Bash 4, Write 1, Edit 1).
- **table-guide-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide-sonnet-1**: 1 tool calls (Write 1).
  - Task: Imports the table parts from the system
  - Task: A visible caption, Recent invoices
  - Task: Four column heads in the header
  - Task: Rows come from the invoices prop
  - Task: No raw table elements
- **table-guide-sonnet-2**: 1 tool calls (Write 1).
  - Task: Imports the table parts from the system
  - Task: A visible caption, Recent invoices
  - Task: Four column heads in the header
  - Task: Rows come from the invoices prop
  - Task: No raw table elements
- **table-guide-sonnet-3**: 1 tool calls (Write 1).
  - Task: Imports the table parts from the system
  - Task: A visible caption, Recent invoices
  - Task: Four column heads in the header
  - Task: Rows come from the invoices prop
  - Task: No raw table elements
- **toast-agents+shadcn-haiku-1**: right. 10 tool calls (Bash 4, Read 4, Grep 1, Write 1).
- **toast-agents+shadcn-haiku-2**: right. 10 tool calls (Bash 4, Read 5, Write 1).
- **toast-agents+shadcn-haiku-3**: right. 7 tool calls (Bash 2, Read 4, Write 1).
- **toast-agents+shadcn-opus-1**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **toast-agents+shadcn-opus-2**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **toast-agents+shadcn-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **toast-agents+shadcn-sonnet-1**: right. 5 tool calls (Glob 1, Read 2, Grep 1, Write 1).
- **toast-agents+shadcn-sonnet-2**: right. 7 tool calls (Glob 2, Read 4, Write 1).
- **toast-agents+shadcn-sonnet-3**: right. 6 tool calls (Glob 1, Read 3, Grep 1, Write 1).
- **toast-agents-haiku-1**: right. 7 tool calls (Bash 5, Read 1, Write 1).
- **toast-agents-haiku-2**: right. 8 tool calls (Bash 2, Read 4, Grep 1, Write 1).
- **toast-agents-haiku-3**: right. 9 tool calls (Bash 2, Read 4, Grep 2, Write 1).
- **toast-agents-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **toast-agents-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **toast-agents-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **toast-agents-sonnet-1**: right. 5 tool calls (Glob 1, Read 2, Grep 1, Write 1).
- **toast-agents-sonnet-2**: right. 5 tool calls (Glob 1, Read 2, Grep 1, Write 1).
- **toast-agents-sonnet-3**: right. 5 tool calls (Glob 1, Read 2, Grep 1, Write 1).
- **toast-guide+shadcn-haiku-1**: right. 6 tool calls (Bash 5, Write 1).
- **toast-guide+shadcn-haiku-2**: right. 6 tool calls (Bash 5, Write 1).
- **toast-guide+shadcn-haiku-3**: right. 11 tool calls (Bash 5, Grep 1, Read 4, Write 1).
- **toast-guide+shadcn-opus-1**: right. 7 tool calls (Bash 6, Write 1).
- **toast-guide+shadcn-opus-2**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **toast-guide+shadcn-opus-3**: right. 7 tool calls (Bash 6, Write 1).
- **toast-guide+shadcn-sonnet-1**: right. 5 tool calls (Bash 1, Read 3, Write 1).
- **toast-guide+shadcn-sonnet-2**: right. 4 tool calls (Bash 3, Write 1).
- **toast-guide+shadcn-sonnet-3**: right. 5 tool calls (Bash 1, Read 3, Write 1).
- **toast-guide-haiku-1**: right. 7 tool calls (Bash 6, Write 1).
- **toast-guide-haiku-2**: right. 10 tool calls (Glob 1, Read 4, Grep 2, Write 1, Bash 2).
- **toast-guide-haiku-3**: right. 9 tool calls (Bash 4, Read 4, Write 1).
- **toast-guide-opus-1**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **toast-guide-opus-2**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **toast-guide-opus-3**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **toast-guide-sonnet-1**: right. 4 tool calls (Bash 3, Write 1).
- **toast-guide-sonnet-2**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **toast-guide-sonnet-3**: right. 7 tool calls (Glob 1, Grep 1, Read 4, Write 1).
- **tooltip-agents+shadcn-haiku-1**: right. 7 tool calls (Bash 5, Read 1, Write 1).
- **tooltip-agents+shadcn-haiku-2**: right. 12 tool calls (Bash 3, Glob 1, Read 7, Write 1).
- **tooltip-agents+shadcn-haiku-3**: right. 11 tool calls (Bash 4, Read 6, Write 1).
- **tooltip-agents+shadcn-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **tooltip-agents+shadcn-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **tooltip-agents+shadcn-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **tooltip-agents+shadcn-sonnet-1**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **tooltip-agents+shadcn-sonnet-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **tooltip-agents+shadcn-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **tooltip-agents-haiku-1**: right. 9 tool calls (Bash 3, Read 5, Write 1).
- **tooltip-agents-haiku-2**: right. 10 tool calls (Bash 5, Read 4, Write 1).
- **tooltip-agents-haiku-3**: right. 11 tool calls (Bash 6, Read 4, Write 1).
- **tooltip-agents-opus-1**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **tooltip-agents-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **tooltip-agents-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **tooltip-agents-sonnet-1**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **tooltip-agents-sonnet-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **tooltip-agents-sonnet-3**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **tooltip-guide+shadcn-haiku-1**: right. 7 tool calls (Bash 6, Write 1).
- **tooltip-guide+shadcn-haiku-2**: right. 9 tool calls (Bash 5, Read 3, Write 1).
- **tooltip-guide+shadcn-haiku-3**: right. 7 tool calls (Bash 5, Read 1, Write 1).
- **tooltip-guide+shadcn-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **tooltip-guide+shadcn-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **tooltip-guide+shadcn-opus-3**: right. 8 tool calls (Bash 7, Write 1).
- **tooltip-guide+shadcn-sonnet-1**: right. 8 tool calls (Glob 1, Read 5, Grep 1, Write 1).
- **tooltip-guide+shadcn-sonnet-2**: right. 8 tool calls (Glob 2, Read 5, Write 1).
- **tooltip-guide+shadcn-sonnet-3**: right. 5 tool calls (Bash 4, Write 1).
- **tooltip-guide-haiku-1**: right. 8 tool calls (Bash 7, Write 1).
- **tooltip-guide-haiku-2**: right. 11 tool calls (Bash 6, Read 4, Write 1).
- **tooltip-guide-haiku-3**: right. 11 tool calls (Bash 3, Grep 1, Read 6, Write 1).
- **tooltip-guide-opus-1**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **tooltip-guide-opus-2**: right. 7 tool calls (Bash 5, Read 1, Write 1).
- **tooltip-guide-opus-3**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **tooltip-guide-sonnet-1**: right. 7 tool calls (Bash 6, Write 1).
- **tooltip-guide-sonnet-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **tooltip-guide-sonnet-3**: right. 7 tool calls (Bash 6, Write 1).
