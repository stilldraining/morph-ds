# Agent tests: field-real

Run 2026-11-04 20:17, scored again 2026-11-06 10:33 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## haiku (claude-haiku-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 12 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 67% | 92% | – | – | $0.01 | 27s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fieldsignup × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 67% | 100% | – | – | $0.01 | 28s |
| fieldsearch × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 29s |
| fieldsettings × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 100% | – | – | $0.01 | 30s |
| fieldedit × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 67% | – | – | $0.01 | 22s |

## opus (claude-opus-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 12 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 100% | 100% | – | – | $0.24 | 32s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fieldsignup × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.25 | 36s |
| fieldsearch × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.22 | 28s |
| fieldsettings × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.29 | 34s |
| fieldedit × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.22 | 29s |

## sonnet (claude-sonnet-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 12 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 0% | 0% | – | – | $0.09 | 16s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fieldsignup × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | – | – | $0.11 | 18s |
| fieldsearch × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | – | – | $0.09 | 14s |
| fieldsettings × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | – | – | $0.08 | 16s |
| fieldedit × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | – | – | $0.09 | 16s |

## Every run

- **fieldedit-agents-haiku-1**: right. 11 tool calls (Read 6, Glob 1, Grep 1, Write 1, Bash 2).
- **fieldedit-agents-haiku-2**: right. 9 tool calls (Read 5, Glob 1, Write 1, Bash 2).
- **fieldedit-agents-haiku-3**: right. 8 tool calls (Read 5, Glob 1, Write 1, Grep 1).
- **fieldedit-agents-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **fieldedit-agents-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **fieldedit-agents-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **fieldedit-agents-sonnet-1**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-agents-sonnet-2**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-agents-sonnet-3**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldsearch-agents-haiku-1**: right. 8 tool calls (Bash 3, Read 4, Write 1).
- **fieldsearch-agents-haiku-2**: right. 8 tool calls (Bash 4, Read 3, Write 1).
- **fieldsearch-agents-haiku-3**: right. 10 tool calls (Bash 3, Read 5, Write 1, Grep 1).
- **fieldsearch-agents-opus-1**: right. 7 tool calls (Bash 6, Write 1).
- **fieldsearch-agents-opus-2**: right. 8 tool calls (Bash 7, Write 1).
- **fieldsearch-agents-opus-3**: right. 7 tool calls (Bash 4, Read 1, Grep 1, Write 1).
- **fieldsearch-agents-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsearch-agents-sonnet-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **fieldsearch-agents-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsettings-agents-haiku-1**: right. 8 tool calls (Bash 2, Read 3, Grep 2, Write 1).
- **fieldsettings-agents-haiku-2**: right. 7 tool calls (Bash 3, Read 3, Write 1).
- **fieldsettings-agents-haiku-3**: right. 8 tool calls (Bash 4, Read 3, Write 1).
- **fieldsettings-agents-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsettings-agents-opus-2**: right. 8 tool calls (Bash 7, Write 1).
- **fieldsettings-agents-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsettings-agents-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **fieldsettings-agents-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **fieldsettings-agents-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **fieldsignup-agents-haiku-1**: right. 9 tool calls (Bash 3, Read 5, Write 1).
- **fieldsignup-agents-haiku-2**: right. 9 tool calls (Bash 5, Read 3, Write 1).
- **fieldsignup-agents-haiku-3**: right. 9 tool calls (Bash 3, Read 3, Grep 2, Write 1).
- **fieldsignup-agents-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsignup-agents-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsignup-agents-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsignup-agents-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsignup-agents-sonnet-2**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsignup-agents-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
