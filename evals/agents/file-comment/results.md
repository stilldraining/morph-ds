# Agent tests: file-comment

Run 2026-11-05 22:53, scored again 2026-11-06 10:34 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## haiku (claude-haiku-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 9 | 100% | 78% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 67% | 0% | 78% | – | $0.01 | 20s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| editconfirm × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 0% | 0% | 100% | – | $0.01 | 21s |
| editbusy × guide | 3 | 100% | 33% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | 33% | – | $0.01 | 17s |
| fieldedit × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | 100% | – | $0.01 | 22s |

## opus (claude-opus-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 9 | 100% | 89% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 78% | 100% | 89% | – | $0.22 | 28s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| editconfirm × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 33% | 100% | 67% | – | $0.19 | 26s |
| editbusy × guide | 3 | 100% | 67% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | 100% | – | $0.21 | 31s |
| fieldedit × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | 100% | – | $0.25 | 26s |

## sonnet (claude-sonnet-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 9 | 100% | 67% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 89% | 0% | 44% | – | $0.11 | 27s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| editconfirm × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 67% | 0% | 67% | – | $0.12 | 45s |
| editbusy × guide | 3 | 100% | 0% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | 0% | – | $0.10 | 16s |
| fieldedit × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | 67% | – | $0.12 | 20s |

## Every run

- **editbusy-guide-haiku-1**: right. 5 tool calls (Read 3, Edit 2).
- **editbusy-guide-haiku-2**: right. 6 tool calls (Read 1, Bash 3, Edit 2).
- **editbusy-guide-haiku-3**: right. 4 tool calls (Read 3, Edit 1).
- **editbusy-guide-opus-1**: right. 5 tool calls (Read 1, Bash 3, Edit 1).
- **editbusy-guide-opus-2**: right. 4 tool calls (Read 1, Bash 3).
- **editbusy-guide-opus-3**: right. 8 tool calls (Bash 4, Read 1, Edit 3).
- **editbusy-guide-sonnet-1**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-guide-sonnet-2**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-guide-sonnet-3**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editconfirm-guide-haiku-1**: right. 9 tool calls (Glob 2, Read 2, Grep 2, Write 1, Edit 1, Bash 1).
- **editconfirm-guide-haiku-2**: right. 8 tool calls (Read 2, Glob 1, Grep 2, Write 1, Bash 2).
- **editconfirm-guide-haiku-3**: right. 6 tool calls (Read 2, Grep 1, Glob 1, Write 1, Bash 1).
- **editconfirm-guide-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **editconfirm-guide-opus-2**: right. 7 tool calls (Read 2, Glob 1, Grep 2, Write 1, Bash 1).
- **editconfirm-guide-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **editconfirm-guide-sonnet-1**: right. 6 tool calls (Read 3, Glob 2, Write 1).
- **editconfirm-guide-sonnet-2**: right. 9 tool calls (Read 5, Glob 2, Write 1, PowerShell 1).
- **editconfirm-guide-sonnet-3**: right. 9 tool calls (Read 4, Glob 1, Grep 2, Write 1, Bash 1).
- **fieldedit-guide-haiku-1**: right. 9 tool calls (Read 5, Glob 1, Grep 1, Write 1, Bash 1).
- **fieldedit-guide-haiku-2**: right. 8 tool calls (Read 5, Glob 1, Write 1, Bash 1).
- **fieldedit-guide-haiku-3**: right. 9 tool calls (Read 5, Glob 1, Write 1, Grep 1, Bash 1).
- **fieldedit-guide-opus-1**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **fieldedit-guide-opus-2**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **fieldedit-guide-opus-3**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **fieldedit-guide-sonnet-1**: right. 7 tool calls (Read 5, Grep 1, Write 1).
- **fieldedit-guide-sonnet-2**: right. 8 tool calls (Read 5, Glob 1, Write 1, Bash 1).
- **fieldedit-guide-sonnet-3**: right. 8 tool calls (Read 5, Grep 1, Write 1, Bash 1).
