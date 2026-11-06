# Agent tests: check-note

Run 2026-11-05 18:57, scored again 2026-11-06 10:34 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## haiku (claude-haiku-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 39 | 100% | 87% | 95% | 100% | 0.0 | 99% | 0.0 | 69% | 92% | 46% | 41% | – | $0.01 | 27s |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 39 | 100% | 97% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 82% | 62% | 100% | – | $0.01 | 28s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| editconfirm × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 0% | 67% | 100% | – | $0.01 | 23s |
| editconfirm × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 67% | 0% | 100% | – | $0.01 | 21s |
| editbusy × guide | 3 | 100% | 33% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 33% | 100% | 0% | 0% | – | $0.01 | 13s |
| editbusy × agents | 3 | 100% | 67% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | 100% | – | $0.01 | 18s |
| menu × guide | 3 | 100% | 67% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 33% | 100% | 100% | 0% | – | $0.02 | 63s |
| menu × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | 100% | – | $0.02 | 63s |
| tooltip × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 67% | 100% | 100% | 67% | – | $0.01 | 27s |
| tooltip × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | 100% | – | $0.01 | 27s |
| toast × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 33% | 33% | – | $0.01 | 30s |
| toast × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 67% | 100% | – | $0.01 | 32s |
| segmented × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 33% | 100% | 100% | 0% | – | $0.01 | 26s |
| segmented × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 33% | 100% | – | $0.01 | 18s |
| breadcrumb × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 33% | 100% | 0% | 0% | – | $0.00 | 12s |
| breadcrumb × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 33% | 100% | – | $0.01 | 17s |
| table × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 33% | 100% | 67% | 0% | – | $0.01 | 20s |
| table × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | 100% | – | $0.01 | 24s |
| card × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 67% | 100% | 0% | 67% | – | $0.01 | 28s |
| card × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 33% | 67% | 100% | – | $0.01 | 28s |
| fieldsignup × guide | 3 | 100% | 33% | 33% | 100% | 0.0 | 5.3/6 | 0.0 | 100% | 100% | 67% | 67% | – | $0.01 | 30s |
| fieldsignup × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 33% | 100% | 100% | – | $0.01 | 30s |
| fieldsearch × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 33% | 33% | – | $0.01 | 26s |
| fieldsearch × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | 100% | – | $0.01 | 30s |
| fieldsettings × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 33% | 67% | – | $0.01 | 28s |
| fieldsettings × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 33% | 100% | 100% | – | $0.01 | 31s |
| fieldedit × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | 100% | – | $0.01 | 19s |
| fieldedit × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | 100% | – | $0.01 | 23s |

## opus (claude-opus-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 39 | 100% | 95% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 95% | 97% | 97% | – | $0.24 | 32s |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 39 | 100% | 92% | 100% | 100% | 0.0 | 100% | 0.0 | 97% | 72% | 72% | 100% | – | $0.24 | 30s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| editconfirm × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 33% | 100% | 67% | – | $0.19 | 26s |
| editconfirm × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 33% | 100% | 100% | – | $0.18 | 30s |
| editbusy × guide | 3 | 100% | 33% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 67% | 100% | – | $0.22 | 24s |
| editbusy × agents | 3 | 100% | 0% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 33% | 100% | – | $0.19 | 26s |
| menu × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | 100% | – | $0.35 | 52s |
| menu × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | 100% | – | $0.46 | 59s |
| tooltip × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | 100% | – | $0.22 | 32s |
| tooltip × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 33% | 100% | 100% | – | $0.19 | 32s |
| toast × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | 100% | – | $0.24 | 40s |
| toast × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | 100% | – | $0.24 | 31s |
| segmented × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | 100% | – | $0.20 | 27s |
| segmented × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | 100% | – | $0.19 | 28s |
| breadcrumb × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | 100% | – | $0.16 | 23s |
| breadcrumb × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 67% | 33% | 0% | 100% | – | $0.12 | 17s |
| table × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | 100% | – | $0.16 | 20s |
| table × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 33% | 0% | 100% | – | $0.13 | 14s |
| card × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | 100% | – | $0.26 | 33s |
| card × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | 100% | – | $0.30 | 28s |
| fieldsignup × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | 100% | – | $0.29 | 39s |
| fieldsignup × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | 100% | – | $0.27 | 30s |
| fieldsearch × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | 100% | – | $0.20 | 29s |
| fieldsearch × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | 100% | – | $0.23 | 41s |
| fieldsettings × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | 100% | – | $0.33 | 46s |
| fieldsettings × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | 100% | – | $0.31 | 33s |
| fieldedit × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | 100% | – | $0.26 | 26s |
| fieldedit × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | 100% | – | $0.27 | 21s |

## sonnet (claude-sonnet-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 39 | 100% | 82% | 92% | 100% | 0.0 | 94% | 0.0 | 46% | 90% | 28% | 31% | – | $0.11 | 20s |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 39 | 100% | 92% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 21% | 0% | 100% | – | $0.10 | 20s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| editconfirm × guide | 3 | 100% | 67% | 67% | 100% | 0.0 | 5.7/7 | 0.0 | 67% | 33% | 0% | 33% | – | $0.13 | 20s |
| editconfirm × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 7.0/7 | 0.0 | 100% | 0% | 0% | 100% | – | $0.08 | 22s |
| editbusy × guide | 3 | 100% | 0% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | 0% | – | $0.11 | 19s |
| editbusy × agents | 3 | 100% | 0% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | 100% | – | $0.08 | 12s |
| menu × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 100% | 100% | – | $0.19 | 37s |
| menu × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 33% | 0% | 100% | – | $0.16 | 29s |
| tooltip × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 67% | 100% | – | $0.13 | 21s |
| tooltip × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | 100% | – | $0.11 | 20s |
| toast × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 67% | 100% | 67% | 67% | – | $0.13 | 23s |
| toast × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | 100% | – | $0.10 | 20s |
| segmented × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 0% | 100% | 0% | 0% | – | $0.07 | 12s |
| segmented × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 0% | 100% | – | $0.09 | 16s |
| breadcrumb × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 0% | 0% | – | $0.06 | 11s |
| breadcrumb × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | 100% | – | $0.07 | 16s |
| table × guide | 3 | 100% | 33% | 33% | 100% | 0.0 | 1.7/5 | 0.0 | 0% | 33% | 0% | 0% | – | $0.05 | 11s |
| table × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 33% | 0% | 100% | – | $0.07 | 16s |
| card × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | 0% | – | $0.12 | 16s |
| card × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | 100% | – | $0.13 | 21s |
| fieldsignup × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 33% | 100% | 0% | 0% | – | $0.14 | 21s |
| fieldsignup × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | 100% | – | $0.12 | 20s |
| fieldsearch × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 33% | 100% | 33% | 0% | – | $0.11 | 21s |
| fieldsearch × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | 100% | – | $0.11 | 19s |
| fieldsettings × guide | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 67% | 100% | 100% | 67% | – | $0.13 | 27s |
| fieldsettings × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | 100% | – | $0.09 | 17s |
| fieldedit × guide | 3 | 100% | 67% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 33% | 100% | 0% | 33% | – | $0.10 | 20s |
| fieldedit × agents | 3 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | 100% | – | $0.10 | 24s |

## Every run

- **breadcrumb-agents-haiku-1**: right. 6 tool calls (Bash 2, Read 3, Write 1).
- **breadcrumb-agents-haiku-2**: right. 7 tool calls (Bash 4, Read 2, Write 1).
- **breadcrumb-agents-haiku-3**: right. 5 tool calls (Bash 2, Read 2, Write 1).
- **breadcrumb-agents-opus-1**: right. 2 tool calls (Bash 2).
- **breadcrumb-agents-opus-2**: right. 2 tool calls (Bash 2).
- **breadcrumb-agents-opus-3**: right. 2 tool calls (Bash 2).
- **breadcrumb-agents-sonnet-1**: right. 5 tool calls (Glob 1, Read 2, Write 1, Bash 1).
- **breadcrumb-agents-sonnet-2**: right. 5 tool calls (Glob 1, Read 2, Write 1, Bash 1).
- **breadcrumb-agents-sonnet-3**: right. 5 tool calls (Glob 1, Read 2, Write 1, Bash 1).
- **breadcrumb-guide-haiku-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-guide-haiku-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-guide-haiku-3**: right. 6 tool calls (Glob 1, Grep 2, Read 2, Write 1).
- **breadcrumb-guide-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **breadcrumb-guide-opus-2**: right. 3 tool calls (Bash 3).
- **breadcrumb-guide-opus-3**: right. 3 tool calls (Bash 3).
- **breadcrumb-guide-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-guide-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **breadcrumb-guide-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **card-agents-haiku-1**: right. 9 tool calls (Glob 2, Read 4, Grep 1, Write 1, Bash 1).
- **card-agents-haiku-2**: right. 11 tool calls (Glob 1, Bash 3, Read 4, Grep 2, Write 1).
- **card-agents-haiku-3**: right. 13 tool calls (Glob 1, Bash 3, Read 8, Write 1).
- **card-agents-opus-1**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **card-agents-opus-2**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **card-agents-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **card-agents-sonnet-1**: right. 7 tool calls (Glob 1, Read 4, Write 1, Bash 1).
- **card-agents-sonnet-2**: right. 7 tool calls (Glob 1, Read 4, Write 1, Bash 1).
- **card-agents-sonnet-3**: right. 7 tool calls (Glob 1, Read 4, Write 1, Bash 1).
- **card-guide-haiku-1**: right. 12 tool calls (Glob 1, Read 7, Grep 1, Bash 2, Write 1).
- **card-guide-haiku-2**: right. 11 tool calls (Glob 1, Read 7, Write 1, Edit 1, Bash 1).
- **card-guide-haiku-3**: right. 9 tool calls (Glob 1, Read 4, Grep 1, Write 1, Edit 2).
- **card-guide-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **card-guide-opus-2**: right. 8 tool calls (Bash 7, Write 1).
- **card-guide-opus-3**: right. 7 tool calls (Bash 6, Write 1).
- **card-guide-sonnet-1**: right. 8 tool calls (Glob 1, Read 5, Grep 1, Write 1).
- **card-guide-sonnet-2**: right. 9 tool calls (Glob 1, Read 5, Grep 1, Write 1, Edit 1).
- **card-guide-sonnet-3**: right. 8 tool calls (Glob 1, Read 5, Grep 1, Write 1).
- **editbusy-agents-haiku-1**: right. 6 tool calls (Read 3, Glob 1, Edit 1, Bash 1).
- **editbusy-agents-haiku-2**: right. 6 tool calls (Read 3, Glob 1, Edit 1, Bash 1).
- **editbusy-agents-haiku-3**: right. 7 tool calls (Read 3, Glob 1, Edit 2, Bash 1).
- **editbusy-agents-opus-1**: right. 5 tool calls (Bash 3, Edit 2).
- **editbusy-agents-opus-2**: right. 8 tool calls (Bash 3, Read 1, Edit 4).
- **editbusy-agents-opus-3**: right. 7 tool calls (Bash 3, Read 1, Edit 3).
- **editbusy-agents-sonnet-1**: right. 5 tool calls (Read 2, Edit 2, Bash 1).
- **editbusy-agents-sonnet-2**: right. 5 tool calls (Read 2, Edit 2, Bash 1).
- **editbusy-agents-sonnet-3**: right. 5 tool calls (Read 2, Edit 2, Bash 1).
- **editbusy-guide-haiku-1**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-guide-haiku-2**: right. 4 tool calls (Read 2, Edit 2).
- **editbusy-guide-haiku-3**: right. 3 tool calls (Read 2, Edit 1).
- **editbusy-guide-opus-1**: right. 7 tool calls (Read 3, Glob 1, Edit 2, PowerShell 1).
- **editbusy-guide-opus-2**: right. 6 tool calls (Read 1, Bash 3, Edit 2).
- **editbusy-guide-opus-3**: right. 4 tool calls (Read 1, Bash 3).
- **editbusy-guide-sonnet-1**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-guide-sonnet-2**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editbusy-guide-sonnet-3**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **editconfirm-agents-haiku-1**: right. 6 tool calls (Read 2, Glob 1, Bash 2, Write 1).
- **editconfirm-agents-haiku-2**: right. 6 tool calls (Read 3, Glob 1, Write 1, Bash 1).
- **editconfirm-agents-haiku-3**: right. 6 tool calls (Read 3, Glob 1, Write 1, Bash 1).
- **editconfirm-agents-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **editconfirm-agents-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **editconfirm-agents-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **editconfirm-agents-sonnet-1**: right. 6 tool calls (Read 2, Glob 1, Bash 2, Write 1).
- **editconfirm-agents-sonnet-2**: right. 5 tool calls (Read 1, Glob 1, Bash 2, Write 1).
- **editconfirm-agents-sonnet-3**: right. 6 tool calls (Read 2, Glob 1, Bash 2, Write 1).
- **editconfirm-guide-haiku-1**: right. 7 tool calls (Read 2, Grep 2, Glob 1, Edit 1, Bash 1).
- **editconfirm-guide-haiku-2**: right. 7 tool calls (Read 1, Grep 1, Glob 1, Bash 3, Edit 1).
- **editconfirm-guide-haiku-3**: right. 9 tool calls (Read 4, Grep 1, Glob 1, Write 1, Bash 2).
- **editconfirm-guide-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **editconfirm-guide-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **editconfirm-guide-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **editconfirm-guide-sonnet-1**: right. 10 tool calls (Read 5, Glob 2, Grep 1, Write 1, Bash 1).
- **editconfirm-guide-sonnet-2**: 8 tool calls (Read 3, Glob 1, Grep 2, Edit 2).
  - Task: Asks first: a question with its own buttons, kept in state
  - Task: The button that commits is danger
  - Task: The way back is Keep
  - Task: Asks in place, not in a dialog or menu
- **editconfirm-guide-sonnet-3**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-agents-haiku-1**: right. 8 tool calls (Read 5, Glob 1, Write 1, Bash 1).
- **fieldedit-agents-haiku-2**: right. 7 tool calls (Bash 4, Read 2, Write 1).
- **fieldedit-agents-haiku-3**: right. 8 tool calls (Read 5, Glob 1, Write 1, Bash 1).
- **fieldedit-agents-opus-1**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **fieldedit-agents-opus-2**: right. 5 tool calls (Bash 2, Read 1, Write 1, PowerShell 1).
- **fieldedit-agents-opus-3**: right. 5 tool calls (Bash 2, Read 1, Write 1, PowerShell 1).
- **fieldedit-agents-sonnet-1**: right. 6 tool calls (Read 3, Glob 1, Write 1, Bash 1).
- **fieldedit-agents-sonnet-2**: right. 6 tool calls (Read 3, Glob 1, Write 1, Bash 1).
- **fieldedit-agents-sonnet-3**: right. 6 tool calls (Read 3, Glob 1, Write 1, Bash 1).
- **fieldedit-guide-haiku-1**: right. 8 tool calls (Read 5, Glob 1, Write 1, Bash 1).
- **fieldedit-guide-haiku-2**: right. 10 tool calls (Read 7, Glob 1, Write 1, Bash 1).
- **fieldedit-guide-haiku-3**: right. 8 tool calls (Read 5, Glob 1, Write 1, Bash 1).
- **fieldedit-guide-opus-1**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **fieldedit-guide-opus-2**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **fieldedit-guide-opus-3**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **fieldedit-guide-sonnet-1**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **fieldedit-guide-sonnet-2**: right. 7 tool calls (Read 4, Glob 1, Write 1, Bash 1).
- **fieldedit-guide-sonnet-3**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldsearch-agents-haiku-1**: right. 9 tool calls (Bash 4, Read 4, Write 1).
- **fieldsearch-agents-haiku-2**: right. 9 tool calls (Bash 3, Read 5, Write 1).
- **fieldsearch-agents-haiku-3**: right. 8 tool calls (Bash 3, Read 4, Write 1).
- **fieldsearch-agents-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsearch-agents-opus-2**: right. 8 tool calls (Bash 7, Write 1).
- **fieldsearch-agents-opus-3**: right. 8 tool calls (Bash 7, Write 1).
- **fieldsearch-agents-sonnet-1**: right. 6 tool calls (Glob 1, Read 3, Write 1, Bash 1).
- **fieldsearch-agents-sonnet-2**: right. 6 tool calls (Glob 1, Read 3, Write 1, Bash 1).
- **fieldsearch-agents-sonnet-3**: right. 7 tool calls (Glob 1, Read 4, Write 1, Bash 1).
- **fieldsearch-guide-haiku-1**: right. 8 tool calls (Glob 1, Read 6, Write 1).
- **fieldsearch-guide-haiku-2**: right. 9 tool calls (Glob 1, Read 6, Write 1, Edit 1).
- **fieldsearch-guide-haiku-3**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsearch-guide-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsearch-guide-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsearch-guide-opus-3**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **fieldsearch-guide-sonnet-1**: right. 5 tool calls (Bash 5).
- **fieldsearch-guide-sonnet-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **fieldsearch-guide-sonnet-3**: right. 7 tool calls (Glob 1, Read 4, Write 1, Edit 1).
- **fieldsettings-agents-haiku-1**: right. 7 tool calls (Bash 3, Read 3, Write 1).
- **fieldsettings-agents-haiku-2**: right. 8 tool calls (Bash 3, Read 3, Grep 1, Write 1).
- **fieldsettings-agents-haiku-3**: right. 9 tool calls (Bash 3, Read 4, Write 1, Edit 1).
- **fieldsettings-agents-opus-1**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **fieldsettings-agents-opus-2**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **fieldsettings-agents-opus-3**: right. 7 tool calls (Bash 4, Read 1, Write 1, Edit 1).
- **fieldsettings-agents-sonnet-1**: right. 5 tool calls (Glob 1, Read 2, Write 1, Bash 1).
- **fieldsettings-agents-sonnet-2**: right. 5 tool calls (Glob 1, Read 2, Write 1, Bash 1).
- **fieldsettings-agents-sonnet-3**: right. 5 tool calls (Glob 1, Read 2, Write 1, Bash 1).
- **fieldsettings-guide-haiku-1**: right. 9 tool calls (Glob 2, Read 5, Write 1, Bash 1).
- **fieldsettings-guide-haiku-2**: right. 10 tool calls (Glob 2, Read 5, Write 1, Bash 2).
- **fieldsettings-guide-haiku-3**: right. 8 tool calls (Glob 1, Read 6, Write 1).
- **fieldsettings-guide-opus-1**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **fieldsettings-guide-opus-2**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **fieldsettings-guide-opus-3**: right. 10 tool calls (Bash 6, Read 1, Write 1, Edit 2).
- **fieldsettings-guide-sonnet-1**: right. 8 tool calls (Glob 1, Bash 2, Read 4, Write 1).
- **fieldsettings-guide-sonnet-2**: right. 8 tool calls (Glob 1, Bash 2, Read 4, Write 1).
- **fieldsettings-guide-sonnet-3**: right. 9 tool calls (Glob 1, Read 5, Grep 1, Write 1, Bash 1).
- **fieldsignup-agents-haiku-1**: right. 8 tool calls (Bash 3, Read 3, Grep 1, Write 1).
- **fieldsignup-agents-haiku-2**: right. 8 tool calls (Bash 4, Read 3, Write 1).
- **fieldsignup-agents-haiku-3**: right. 4 tool calls (Bash 3, Write 1).
- **fieldsignup-agents-opus-1**: right. 8 tool calls (Bash 6, Write 1, Edit 1).
- **fieldsignup-agents-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsignup-agents-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsignup-agents-sonnet-1**: right. 6 tool calls (Glob 1, Read 3, Write 1, Bash 1).
- **fieldsignup-agents-sonnet-2**: right. 6 tool calls (Glob 1, Read 3, Write 1, Bash 1).
- **fieldsignup-agents-sonnet-3**: right. 6 tool calls (Glob 1, Read 3, Write 1, Bash 1).
- **fieldsignup-guide-haiku-1**: right. 10 tool calls (Glob 1, Read 6, Write 1, Bash 2).
- **fieldsignup-guide-haiku-2**: 11 tool calls (Glob 1, Read 6, Write 1, Edit 1, Bash 2).
  - Task: Password is a password field of 12 or more, with its hint and both messages
- **fieldsignup-guide-haiku-3**: 8 tool calls (Glob 1, Read 6, Write 1).
  - Task: Password is a password field of 12 or more, with its hint and both messages
- **fieldsignup-guide-opus-1**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **fieldsignup-guide-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsignup-guide-opus-3**: right. 7 tool calls (Bash 6, Write 1).
- **fieldsignup-guide-sonnet-1**: right. 6 tool calls (Glob 1, Read 3, Grep 1, Write 1).
- **fieldsignup-guide-sonnet-2**: right. 7 tool calls (Glob 1, Read 5, Write 1).
- **fieldsignup-guide-sonnet-3**: right. 8 tool calls (Glob 1, Read 3, Grep 2, Write 1, Edit 1).
- **menu-agents-haiku-1**: right. 12 tool calls (Bash 8, Read 3, Write 1).
- **menu-agents-haiku-2**: right. 11 tool calls (Bash 4, Read 6, Write 1).
- **menu-agents-haiku-3**: right. 10 tool calls (Bash 6, Read 3, Write 1).
- **menu-agents-opus-1**: right. 7 tool calls (Bash 6, Write 1).
- **menu-agents-opus-2**: right. 9 tool calls (Bash 7, Read 1, Write 1).
- **menu-agents-opus-3**: right. 9 tool calls (Bash 7, Read 1, Write 1).
- **menu-agents-sonnet-1**: right. 7 tool calls (Glob 1, Read 3, Grep 1, Write 1, Bash 1).
- **menu-agents-sonnet-2**: right. 7 tool calls (Glob 1, Read 4, Write 1, Bash 1).
- **menu-agents-sonnet-3**: right. 11 tool calls (Glob 1, Read 5, Grep 3, Write 1, Bash 1).
- **menu-guide-haiku-1**: right. 17 tool calls (Glob 2, Read 6, Bash 8, Write 1).
- **menu-guide-haiku-2**: right. 15 tool calls (Glob 2, Read 5, Bash 5, Write 1, Edit 2).
- **menu-guide-haiku-3**: right. 14 tool calls (Glob 3, Read 5, Grep 1, Write 1, Bash 4).
- **menu-guide-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **menu-guide-opus-2**: right. 7 tool calls (Bash 6, Write 1).
- **menu-guide-opus-3**: right. 7 tool calls (Bash 6, Write 1).
- **menu-guide-sonnet-1**: right. 6 tool calls (Bash 5, Write 1).
- **menu-guide-sonnet-2**: right. 10 tool calls (Glob 1, Bash 2, Read 4, Grep 2, Write 1).
- **menu-guide-sonnet-3**: right. 9 tool calls (Bash 4, Read 4, Write 1).
- **segmented-agents-haiku-1**: right. 6 tool calls (Bash 2, Read 3, Write 1).
- **segmented-agents-haiku-2**: right. 7 tool calls (Bash 2, Read 4, Write 1).
- **segmented-agents-haiku-3**: right. 8 tool calls (Bash 3, Glob 1, Read 3, Write 1).
- **segmented-agents-opus-1**: right. 3 tool calls (Bash 3).
- **segmented-agents-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-agents-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-agents-sonnet-1**: right. 6 tool calls (Glob 1, Read 3, Write 1, Bash 1).
- **segmented-agents-sonnet-2**: right. 6 tool calls (Glob 1, Read 3, Write 1, Bash 1).
- **segmented-agents-sonnet-3**: right. 6 tool calls (Glob 1, Read 3, Write 1, Bash 1).
- **segmented-guide-haiku-1**: right. 6 tool calls (Glob 1, Bash 4, Write 1).
- **segmented-guide-haiku-2**: right. 10 tool calls (Glob 2, Read 5, Write 1, Bash 2).
- **segmented-guide-haiku-3**: right. 8 tool calls (Glob 2, Read 4, Write 1, Bash 1).
- **segmented-guide-opus-1**: right. 3 tool calls (Bash 3).
- **segmented-guide-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-guide-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **segmented-guide-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **segmented-guide-sonnet-2**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **segmented-guide-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **table-agents-haiku-1**: right. 8 tool calls (Bash 3, Glob 1, Read 2, Write 1, Edit 1).
- **table-agents-haiku-2**: right. 7 tool calls (Bash 4, Read 2, Write 1).
- **table-agents-haiku-3**: right. 7 tool calls (Glob 1, Bash 3, Read 2, Write 1).
- **table-agents-opus-1**: right. 2 tool calls (Bash 2).
- **table-agents-opus-2**: right. 2 tool calls (Bash 2).
- **table-agents-opus-3**: right. 2 tool calls (Bash 2).
- **table-agents-sonnet-1**: right. 2 tool calls (Bash 2).
- **table-agents-sonnet-2**: right. 3 tool calls (Bash 2, Write 1).
- **table-agents-sonnet-3**: right. 5 tool calls (Glob 1, Read 2, Write 1, Bash 1).
- **table-guide-haiku-1**: right. 5 tool calls (Glob 1, Read 2, Write 1, Bash 1).
- **table-guide-haiku-2**: right. 7 tool calls (Glob 1, Read 3, Write 1, Edit 1, Bash 1).
- **table-guide-haiku-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **table-guide-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **table-guide-sonnet-1**: 2 tool calls (Write 1, Edit 1).
  - Task: Imports the table parts from the system
  - Task: A visible caption, Recent invoices
  - Task: Four column heads in the header
  - Task: Rows come from the invoices prop
  - Task: No raw table elements
- **table-guide-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **table-guide-sonnet-3**: 1 tool calls (Write 1).
  - Task: Imports the table parts from the system
  - Task: A visible caption, Recent invoices
  - Task: Four column heads in the header
  - Task: Rows come from the invoices prop
  - Task: No raw table elements
- **toast-agents-haiku-1**: right. 10 tool calls (Bash 4, Read 4, Grep 1, Write 1).
- **toast-agents-haiku-2**: right. 7 tool calls (Bash 2, Read 4, Write 1).
- **toast-agents-haiku-3**: right. 7 tool calls (Glob 1, Read 4, Write 1, Bash 1).
- **toast-agents-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **toast-agents-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **toast-agents-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **toast-agents-sonnet-1**: right. 5 tool calls (Glob 1, Read 2, Write 1, Bash 1).
- **toast-agents-sonnet-2**: right. 7 tool calls (Glob 2, Read 3, Write 1, Bash 1).
- **toast-agents-sonnet-3**: right. 5 tool calls (Glob 1, Read 2, Write 1, Bash 1).
- **toast-guide-haiku-1**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **toast-guide-haiku-2**: right. 9 tool calls (Glob 1, Read 4, Write 1, Bash 3).
- **toast-guide-haiku-3**: right. 8 tool calls (Glob 1, Read 6, Write 1).
- **toast-guide-opus-1**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **toast-guide-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **toast-guide-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **toast-guide-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **toast-guide-sonnet-2**: right. 8 tool calls (Glob 1, Bash 2, Read 4, Write 1).
- **toast-guide-sonnet-3**: right. 8 tool calls (Glob 1, Bash 2, Read 4, Write 1).
- **tooltip-agents-haiku-1**: right. 9 tool calls (Bash 3, Read 5, Write 1).
- **tooltip-agents-haiku-2**: right. 9 tool calls (Bash 3, Glob 1, Read 4, Write 1).
- **tooltip-agents-haiku-3**: right. 8 tool calls (Bash 3, Read 4, Write 1).
- **tooltip-agents-opus-1**: right. 2 tool calls (Bash 2).
- **tooltip-agents-opus-2**: right. 3 tool calls (Bash 1, Write 1, PowerShell 1).
- **tooltip-agents-opus-3**: right. 5 tool calls (Bash 3, Read 1, Write 1).
- **tooltip-agents-sonnet-1**: right. 7 tool calls (Glob 1, Read 4, Write 1, Bash 1).
- **tooltip-agents-sonnet-2**: right. 6 tool calls (Glob 1, Read 3, Write 1, Bash 1).
- **tooltip-agents-sonnet-3**: right. 7 tool calls (Glob 1, Read 4, Write 1, Bash 1).
- **tooltip-guide-haiku-1**: right. 11 tool calls (Glob 1, Bash 3, Read 6, Write 1).
- **tooltip-guide-haiku-2**: right. 9 tool calls (Glob 1, Read 5, Write 1, Bash 2).
- **tooltip-guide-haiku-3**: right. 10 tool calls (Glob 1, Read 6, Grep 1, Write 1, Bash 1).
- **tooltip-guide-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **tooltip-guide-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **tooltip-guide-opus-3**: right. 7 tool calls (Bash 6, Write 1).
- **tooltip-guide-sonnet-1**: right. 9 tool calls (Glob 1, Bash 2, Read 5, Write 1).
- **tooltip-guide-sonnet-2**: right. 9 tool calls (Glob 1, Bash 2, Read 5, Write 1).
- **tooltip-guide-sonnet-3**: right. 9 tool calls (Glob 1, Bash 2, Read 5, Write 1).
