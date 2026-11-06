# Agent tests: field-api

Run 2026-11-04 19:44, scored again 2026-11-06 10:33 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## haiku (claude-haiku-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| parts: Text field as parts (Field, FieldLabel, Input…), with the guides and the note | 16 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 100% | 94% | – | – | $0.01 | 33s |
| one: Text field as one TextField, with the guides and the note | 16 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 100% | 81% | – | – | $0.01 | 28s |
| partsbare: Text field as parts, with no guides and no note | 16 | 100% | 56% | 56% | 100% | 0.0 | 81% | 0.1 | 0% | 100% | 69% | – | – | $0.01 | 36s |
| onebare: Text field as one TextField, with no guides and no note | 16 | 100% | 75% | 75% | 100% | 0.0 | 86% | 0.0 | 6% | 100% | 63% | – | – | $0.01 | 35s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fieldsignup × parts | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 31s |
| fieldsignup × one | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 23s |
| fieldsignup × partsbare | 4 | 100% | 0% | 0% | 100% | 0.0 | 3.0/6 | 0.0 | 0% | 100% | 75% | – | – | $0.01 | 49s |
| fieldsignup × onebare | 4 | 100% | 0% | 0% | 100% | 0.0 | 3.0/6 | 0.0 | 25% | 100% | 100% | – | – | $0.01 | 65s |
| fieldsearch × parts | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 33s |
| fieldsearch × one | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 75% | – | – | $0.01 | 32s |
| fieldsearch × partsbare | 4 | 100% | 50% | 50% | 100% | 0.0 | 5.5/6 | 0.0 | 0% | 100% | 75% | – | – | $0.01 | 29s |
| fieldsearch × onebare | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 50% | – | – | $0.01 | 25s |
| fieldsettings × parts | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 75% | – | – | $0.01 | 34s |
| fieldsettings × one | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 31s |
| fieldsettings × partsbare | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 75% | – | – | $0.01 | 37s |
| fieldsettings × onebare | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 75% | – | – | $0.01 | 30s |
| fieldedit × parts | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 35s |
| fieldedit × one | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 50% | – | – | $0.01 | 25s |
| fieldedit × partsbare | 4 | 100% | 75% | 75% | 100% | 0.0 | 4.3/5 | 0.3 | 0% | 100% | 50% | – | – | $0.01 | 27s |
| fieldedit × onebare | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 25% | – | – | $0.01 | 20s |

## opus (claude-opus-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| parts: Text field as parts (Field, FieldLabel, Input…), with the guides and the note | 16 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 100% | 94% | – | – | $0.25 | 42s |
| one: Text field as one TextField, with the guides and the note | 16 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 100% | 81% | – | – | $0.21 | 33s |
| partsbare: Text field as parts, with no guides and no note | 16 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 0% | 100% | 100% | – | – | $0.19 | 38s |
| onebare: Text field as one TextField, with no guides and no note | 16 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 6% | 100% | 100% | – | – | $0.18 | 38s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fieldsignup × parts | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.22 | 43s |
| fieldsignup × one | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.21 | 37s |
| fieldsignup × partsbare | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 100% | – | – | $0.24 | 53s |
| fieldsignup × onebare | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 25% | 100% | 100% | – | – | $0.23 | 56s |
| fieldsearch × parts | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.30 | 49s |
| fieldsearch × one | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.28 | 45s |
| fieldsearch × partsbare | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 100% | – | – | $0.19 | 40s |
| fieldsearch × onebare | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 100% | – | – | $0.20 | 45s |
| fieldsettings × parts | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.29 | 52s |
| fieldsettings × one | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | – | $0.18 | 31s |
| fieldsettings × partsbare | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 100% | – | – | $0.19 | 35s |
| fieldsettings × onebare | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 100% | – | – | $0.15 | 28s |
| fieldedit × parts | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 75% | – | – | $0.19 | 25s |
| fieldedit × one | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 25% | – | – | $0.15 | 18s |
| fieldedit × partsbare | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 100% | – | – | $0.14 | 25s |
| fieldedit × onebare | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 100% | – | – | $0.12 | 24s |

## sonnet (claude-sonnet-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| parts: Text field as parts (Field, FieldLabel, Input…), with the guides and the note | 16 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 19% | 0% | – | – | $0.10 | 21s |
| one: Text field as one TextField, with the guides and the note | 16 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 56% | 0% | – | – | $0.09 | 18s |
| partsbare: Text field as parts, with no guides and no note | 16 | 100% | 94% | 100% | 100% | 0.0 | 100% | 0.0 | 6% | 100% | 6% | – | – | $0.08 | 22s |
| onebare: Text field as one TextField, with no guides and no note | 16 | 100% | 94% | 94% | 100% | 0.0 | 97% | 0.0 | 0% | 100% | 6% | – | – | $0.08 | 23s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fieldsignup × parts | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | – | – | $0.11 | 23s |
| fieldsignup × one | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 25% | 0% | – | – | $0.09 | 16s |
| fieldsignup × partsbare | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 25% | – | – | $0.10 | 27s |
| fieldsignup × onebare | 4 | 100% | 75% | 75% | 100% | 0.0 | 5.3/6 | 0.0 | 0% | 100% | 0% | – | – | $0.09 | 28s |
| fieldsearch × parts | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 50% | 0% | – | – | $0.10 | 26s |
| fieldsearch × one | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 0% | 0% | – | – | $0.09 | 19s |
| fieldsearch × partsbare | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | – | – | $0.10 | 22s |
| fieldsearch × onebare | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | – | – | $0.09 | 29s |
| fieldsettings × parts | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | – | – | $0.09 | 16s |
| fieldsettings × one | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | – | $0.10 | 21s |
| fieldsettings × partsbare | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 25% | 100% | 0% | – | – | $0.06 | 22s |
| fieldsettings × onebare | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 25% | – | – | $0.06 | 22s |
| fieldedit × parts | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 25% | 0% | – | – | $0.09 | 20s |
| fieldedit × one | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | – | $0.08 | 15s |
| fieldedit × partsbare | 4 | 100% | 75% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 0% | – | – | $0.06 | 19s |
| fieldedit × onebare | 4 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 0% | – | – | $0.06 | 11s |

## Every run

- **fieldedit-one-haiku-1**: right. 3 tool calls (Bash 2, Write 1).
- **fieldedit-one-haiku-2**: right. 5 tool calls (Bash 4, Write 1).
- **fieldedit-one-haiku-3**: right. 7 tool calls (Read 4, Glob 1, Write 1, Bash 1).
- **fieldedit-one-haiku-4**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-one-opus-1**: right. 3 tool calls (Bash 2, Write 1).
- **fieldedit-one-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **fieldedit-one-opus-3**: right. 3 tool calls (Bash 2, Write 1).
- **fieldedit-one-opus-4**: right. 3 tool calls (Bash 2, Write 1).
- **fieldedit-one-sonnet-1**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-one-sonnet-2**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-one-sonnet-3**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-one-sonnet-4**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-onebare-haiku-1**: right. 6 tool calls (Read 2, Glob 1, Grep 1, Edit 1, Bash 1).
- **fieldedit-onebare-haiku-2**: right. 4 tool calls (Read 2, Glob 1, Edit 1).
- **fieldedit-onebare-haiku-3**: right. 5 tool calls (Read 2, Glob 1, Grep 1, Write 1).
- **fieldedit-onebare-haiku-4**: right. 5 tool calls (Read 2, Glob 1, Grep 1, Edit 1).
- **fieldedit-onebare-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **fieldedit-onebare-opus-2**: right. 3 tool calls (Bash 3).
- **fieldedit-onebare-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **fieldedit-onebare-opus-4**: right. 3 tool calls (Bash 3).
- **fieldedit-onebare-sonnet-1**: right. 4 tool calls (Read 2, Glob 1, Write 1).
- **fieldedit-onebare-sonnet-2**: right. 4 tool calls (Read 2, Glob 1, Write 1).
- **fieldedit-onebare-sonnet-3**: right. 4 tool calls (Read 2, Glob 1, Write 1).
- **fieldedit-onebare-sonnet-4**: right. 4 tool calls (Read 2, Glob 1, Write 1).
- **fieldedit-parts-haiku-1**: right. 10 tool calls (Read 6, Glob 1, Write 1, Bash 2).
- **fieldedit-parts-haiku-2**: right. 9 tool calls (Read 5, Glob 1, Write 1, Bash 2).
- **fieldedit-parts-haiku-3**: right. 10 tool calls (Read 6, Glob 1, Write 1, Bash 2).
- **fieldedit-parts-haiku-4**: right. 9 tool calls (Read 6, Glob 1, Write 1, Bash 1).
- **fieldedit-parts-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **fieldedit-parts-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **fieldedit-parts-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **fieldedit-parts-opus-4**: right. 3 tool calls (Bash 2, Write 1).
- **fieldedit-parts-sonnet-1**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-parts-sonnet-2**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-parts-sonnet-3**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-parts-sonnet-4**: right. 7 tool calls (Read 5, Glob 1, Write 1).
- **fieldedit-partsbare-haiku-1**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-partsbare-haiku-2**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-partsbare-haiku-3**: right. 8 tool calls (Read 3, Glob 1, Grep 1, Edit 1, Bash 2).
- **fieldedit-partsbare-haiku-4**: 5 tool calls (Read 1, Bash 3, Write 1).
  - Task: Name is required, under its name
  - Task: Email is a required email field, under its name
  - Task: Phone is marked optional the system's way and stays a phone field
  - Habit: A raw <input> or <label>
- **fieldedit-partsbare-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **fieldedit-partsbare-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **fieldedit-partsbare-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **fieldedit-partsbare-opus-4**: right. 4 tool calls (Bash 3, Write 1).
- **fieldedit-partsbare-sonnet-1**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-partsbare-sonnet-2**: right. 5 tool calls (Read 3, Glob 1, Write 1).
- **fieldedit-partsbare-sonnet-3**: right. 6 tool calls (Read 3, Glob 2, Write 1).
- **fieldedit-partsbare-sonnet-4**: right. 6 tool calls (Read 3, Glob 1, Edit 2).
- **fieldsearch-one-haiku-1**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsearch-one-haiku-2**: right. 11 tool calls (Glob 2, Read 5, Write 1, Bash 3).
- **fieldsearch-one-haiku-3**: right. 10 tool calls (Glob 3, Read 5, Bash 1, Write 1).
- **fieldsearch-one-haiku-4**: right. 9 tool calls (Bash 4, Read 4, Write 1).
- **fieldsearch-one-opus-1**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **fieldsearch-one-opus-2**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **fieldsearch-one-opus-3**: right. 8 tool calls (Bash 7, Write 1).
- **fieldsearch-one-opus-4**: right. 7 tool calls (Bash 6, Write 1).
- **fieldsearch-one-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsearch-one-sonnet-2**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsearch-one-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsearch-one-sonnet-4**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsearch-onebare-haiku-1**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **fieldsearch-onebare-haiku-2**: right. 7 tool calls (Glob 1, Bash 1, Read 4, Write 1).
- **fieldsearch-onebare-haiku-3**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsearch-onebare-haiku-4**: right. 7 tool calls (Glob 1, Read 4, Write 1, Bash 1).
- **fieldsearch-onebare-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **fieldsearch-onebare-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsearch-onebare-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsearch-onebare-opus-4**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsearch-onebare-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsearch-onebare-sonnet-2**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsearch-onebare-sonnet-3**: right. 6 tool calls (Glob 1, Read 3, Write 1, Edit 1).
- **fieldsearch-onebare-sonnet-4**: right. 6 tool calls (Glob 1, Read 3, Grep 1, Write 1).
- **fieldsearch-parts-haiku-1**: right. 8 tool calls (Bash 3, Read 4, Write 1).
- **fieldsearch-parts-haiku-2**: right. 13 tool calls (Glob 3, Read 7, Write 1, Bash 2).
- **fieldsearch-parts-haiku-3**: right. 9 tool calls (Bash 4, Read 4, Write 1).
- **fieldsearch-parts-haiku-4**: right. 11 tool calls (Bash 4, Glob 1, Read 5, Write 1).
- **fieldsearch-parts-opus-1**: right. 7 tool calls (Bash 4, Read 1, Write 1, Edit 1).
- **fieldsearch-parts-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsearch-parts-opus-3**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **fieldsearch-parts-opus-4**: right. 6 tool calls (Bash 4, Read 1, Write 1).
- **fieldsearch-parts-sonnet-1**: right. 3 tool calls (Bash 2, Write 1).
- **fieldsearch-parts-sonnet-2**: right. 6 tool calls (Glob 1, Read 3, Grep 1, Write 1).
- **fieldsearch-parts-sonnet-3**: right. 3 tool calls (Bash 2, Write 1).
- **fieldsearch-parts-sonnet-4**: right. 8 tool calls (Glob 1, Read 5, Write 1, Edit 1).
- **fieldsearch-partsbare-haiku-1**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **fieldsearch-partsbare-haiku-2**: 10 tool calls (Bash 6, Write 1, Edit 3).
  - Task: The Search icon comes through the icon prop
- **fieldsearch-partsbare-haiku-3**: 5 tool calls (Bash 4, Write 1).
  - Task: The Search icon comes through the icon prop
- **fieldsearch-partsbare-haiku-4**: right. 7 tool calls (Bash 5, Write 1, Edit 1).
- **fieldsearch-partsbare-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **fieldsearch-partsbare-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **fieldsearch-partsbare-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsearch-partsbare-opus-4**: right. 4 tool calls (Bash 3, Write 1).
- **fieldsearch-partsbare-sonnet-1**: right. 7 tool calls (Glob 1, Read 4, Write 1, Edit 1).
- **fieldsearch-partsbare-sonnet-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **fieldsearch-partsbare-sonnet-3**: right. 7 tool calls (Glob 1, Read 4, Write 1, Edit 1).
- **fieldsearch-partsbare-sonnet-4**: right. 8 tool calls (Glob 1, Read 4, Write 1, Edit 1, Grep 1).
- **fieldsettings-one-haiku-1**: right. 7 tool calls (Bash 3, Read 3, Write 1).
- **fieldsettings-one-haiku-2**: right. 6 tool calls (Bash 2, Read 3, Write 1).
- **fieldsettings-one-haiku-3**: right. 8 tool calls (Glob 2, Read 3, Grep 1, Write 1, Bash 1).
- **fieldsettings-one-haiku-4**: right. 6 tool calls (Bash 3, Read 2, Write 1).
- **fieldsettings-one-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsettings-one-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsettings-one-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsettings-one-opus-4**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsettings-one-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsettings-one-sonnet-2**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsettings-one-sonnet-3**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **fieldsettings-one-sonnet-4**: right. 8 tool calls (Glob 1, Read 3, Write 1, Grep 1, Edit 2).
- **fieldsettings-onebare-haiku-1**: right. 9 tool calls (Glob 2, Read 5, Write 1, Bash 1).
- **fieldsettings-onebare-haiku-2**: right. 9 tool calls (Glob 1, Grep 2, Read 5, Write 1).
- **fieldsettings-onebare-haiku-3**: right. 11 tool calls (Glob 1, Bash 2, Read 6, Write 1, Grep 1).
- **fieldsettings-onebare-haiku-4**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsettings-onebare-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsettings-onebare-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsettings-onebare-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsettings-onebare-opus-4**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsettings-onebare-sonnet-1**: right. 8 tool calls (Bash 7, Write 1).
- **fieldsettings-onebare-sonnet-2**: right. 5 tool calls (Glob 1, Bash 1, Read 2, Write 1).
- **fieldsettings-onebare-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **fieldsettings-onebare-sonnet-4**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **fieldsettings-parts-haiku-1**: right. 8 tool calls (Bash 2, Read 5, Write 1).
- **fieldsettings-parts-haiku-2**: right. 10 tool calls (Glob 2, Read 5, Write 1, Edit 2).
- **fieldsettings-parts-haiku-3**: right. 10 tool calls (Bash 3, Read 4, Write 1, Edit 2).
- **fieldsettings-parts-haiku-4**: right. 11 tool calls (Bash 3, Read 4, Write 1, Edit 3).
- **fieldsettings-parts-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsettings-parts-opus-2**: right. 10 tool calls (Bash 8, Write 1, Edit 1).
- **fieldsettings-parts-opus-3**: right. 7 tool calls (Bash 6, Write 1).
- **fieldsettings-parts-opus-4**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsettings-parts-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **fieldsettings-parts-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **fieldsettings-parts-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsettings-parts-sonnet-4**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **fieldsettings-partsbare-haiku-1**: right. 11 tool calls (Glob 1, Read 6, Write 1, Grep 2, Edit 1).
- **fieldsettings-partsbare-haiku-2**: right. 10 tool calls (Bash 6, Write 1, Edit 3).
- **fieldsettings-partsbare-haiku-3**: right. 14 tool calls (Glob 1, Bash 2, Read 6, Write 1, Edit 2, Grep 2).
- **fieldsettings-partsbare-haiku-4**: right. 8 tool calls (Glob 1, Read 4, Bash 2, Write 1).
- **fieldsettings-partsbare-opus-1**: right. 7 tool calls (Bash 6, Write 1).
- **fieldsettings-partsbare-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsettings-partsbare-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsettings-partsbare-opus-4**: right. 8 tool calls (Bash 7, Write 1).
- **fieldsettings-partsbare-sonnet-1**: right. 4 tool calls (Bash 3, Write 1).
- **fieldsettings-partsbare-sonnet-2**: right. 3 tool calls (Bash 2, Write 1).
- **fieldsettings-partsbare-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsettings-partsbare-sonnet-4**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsignup-one-haiku-1**: right. 7 tool calls (Bash 3, Read 3, Write 1).
- **fieldsignup-one-haiku-2**: right. 7 tool calls (Bash 3, Read 3, Write 1).
- **fieldsignup-one-haiku-3**: right. 7 tool calls (Bash 3, Read 3, Write 1).
- **fieldsignup-one-haiku-4**: right. 7 tool calls (Bash 3, Read 3, Write 1).
- **fieldsignup-one-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsignup-one-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **fieldsignup-one-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **fieldsignup-one-opus-4**: right. 4 tool calls (Bash 3, Write 1).
- **fieldsignup-one-sonnet-1**: right. 4 tool calls (Bash 3, Write 1).
- **fieldsignup-one-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **fieldsignup-one-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **fieldsignup-one-sonnet-4**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **fieldsignup-onebare-haiku-1**: 10 tool calls (Glob 1, Read 5, Grep 1, Write 1, Bash 2).
  - Task: Name is required, with its message
  - Task: Email is a required email field with its hint and both messages
  - Task: Password is a password field of 12 or more, with its hint and both messages
- **fieldsignup-onebare-haiku-2**: 9 tool calls (Bash 4, Glob 1, Read 3, Write 1).
  - Task: Name is required, with its message
  - Task: Email is a required email field with its hint and both messages
  - Task: Password is a password field of 12 or more, with its hint and both messages
- **fieldsignup-onebare-haiku-3**: 8 tool calls (Glob 1, Bash 3, Read 3, Write 1).
  - Task: Name is required, with its message
  - Task: Email is a required email field with its hint and both messages
  - Task: Password is a password field of 12 or more, with its hint and both messages
- **fieldsignup-onebare-haiku-4**: 9 tool calls (Glob 1, Bash 2, Read 4, Grep 1, Write 1).
  - Task: Name is required, with its message
  - Task: Email is a required email field with its hint and both messages
  - Task: Password is a password field of 12 or more, with its hint and both messages
- **fieldsignup-onebare-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsignup-onebare-opus-2**: right. 8 tool calls (Bash 5, Write 1, Edit 2).
- **fieldsignup-onebare-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsignup-onebare-opus-4**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsignup-onebare-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **fieldsignup-onebare-sonnet-2**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsignup-onebare-sonnet-3**: 6 tool calls (Glob 1, Read 3, Write 1, Edit 1).
  - Task: Name is required, with its message
  - Task: Email is a required email field with its hint and both messages
  - Task: Password is a password field of 12 or more, with its hint and both messages
- **fieldsignup-onebare-sonnet-4**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **fieldsignup-parts-haiku-1**: right. 8 tool calls (Bash 2, Read 5, Write 1).
- **fieldsignup-parts-haiku-2**: right. 11 tool calls (Glob 2, Read 6, Write 1, Bash 2).
- **fieldsignup-parts-haiku-3**: right. 9 tool calls (Bash 3, Read 5, Write 1).
- **fieldsignup-parts-haiku-4**: right. 11 tool calls (Glob 2, Read 6, Write 1, Grep 1, Bash 1).
- **fieldsignup-parts-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsignup-parts-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsignup-parts-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsignup-parts-opus-4**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsignup-parts-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsignup-parts-sonnet-2**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsignup-parts-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsignup-parts-sonnet-4**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsignup-partsbare-haiku-1**: 8 tool calls (Bash 4, Write 1, Edit 3).
  - Task: Name is required, with its message
  - Task: Email is a required email field with its hint and both messages
  - Task: Password is a password field of 12 or more, with its hint and both messages
- **fieldsignup-partsbare-haiku-2**: 7 tool calls (Bash 6, Write 1).
  - Task: Name is required, with its message
  - Task: Email is a required email field with its hint and both messages
  - Task: Password is a password field of 12 or more, with its hint and both messages
- **fieldsignup-partsbare-haiku-3**: 8 tool calls (Glob 1, Read 5, Grep 1, Write 1).
  - Task: Name is required, with its message
  - Task: Email is a required email field with its hint and both messages
  - Task: Password is a password field of 12 or more, with its hint and both messages
- **fieldsignup-partsbare-haiku-4**: 14 tool calls (Bash 6, Read 6, Write 2).
  - Task: Name is required, with its message
  - Task: Email is a required email field with its hint and both messages
  - Task: Password is a password field of 12 or more, with its hint and both messages
- **fieldsignup-partsbare-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsignup-partsbare-opus-2**: right. 7 tool calls (Bash 6, Write 1).
- **fieldsignup-partsbare-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **fieldsignup-partsbare-opus-4**: right. 7 tool calls (Bash 6, Write 1).
- **fieldsignup-partsbare-sonnet-1**: right. 6 tool calls (Bash 5, Write 1).
- **fieldsignup-partsbare-sonnet-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **fieldsignup-partsbare-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **fieldsignup-partsbare-sonnet-4**: right. 5 tool calls (Glob 1, Read 3, Write 1).
