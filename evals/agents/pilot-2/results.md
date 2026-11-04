# Agent tests: pilot-2

Run 2026-11-04 15:45 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## haiku (claude-haiku-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| agents+shadcn: The guides and the note, with shadcn's skill and MCP server installed | 3 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 67% | 67% | 0% | $0.01 | 38s |
| guide+shadcn: The guides, with shadcn's skill and MCP server installed | 3 | 100% | 67% | 100% | 100% | 0.0 | 100% | 0.0 | 67% | 100% | 100% | 0% | $0.02 | 53s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| shadcn × agents+shadcn | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | 0% | $0.01 | 33s |
| shadcn × guide+shadcn | 1 | 100% | 0% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 100% | 0% | $0.01 | 32s |
| editconfirm × agents+shadcn | 1 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 0% | 0% | 0% | $0.01 | 17s |
| editconfirm × guide+shadcn | 1 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 100% | 100% | 0% | $0.01 | 31s |
| menu × agents+shadcn | 1 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | 0% | $0.02 | 64s |
| menu × guide+shadcn | 1 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | 0% | $0.03 | 96s |

## Every run

- **editconfirm-agents+shadcn-haiku-1**: right. 5 tool calls (Read 2, Glob 1, Bash 1, Write 1).
- **editconfirm-guide+shadcn-haiku-1**: right. 7 tool calls (Read 1, Bash 5, Write 1).
- **shadcn-guide+shadcn-haiku-1**: right. 7 tool calls (Glob 1, Bash 3, Read 1, Write 1, Edit 1).
- **shadcn-agents+shadcn-haiku-1**: right. 9 tool calls (Bash 4, Read 4, Write 1).
- **menu-agents+shadcn-haiku-1**: right. 20 tool calls (Bash 3, Read 13, Grep 2, Write 1, Edit 1).
- **menu-guide+shadcn-haiku-1**: right. 16 tool calls (Bash 11, Read 4, Write 1).
