# Agent tests: pilot-field

Run 2026-11-04 18:05 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## haiku (claude-haiku-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| parts: Text field as parts (Field, FieldLabel, Input…), with the guides and the note | 4 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 100% | 75% | – | $0.01 | 33s |
| one: Text field as one TextField, with the guides and the note | 4 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 100% | 75% | – | $0.01 | 34s |
| partsbare: Text field as parts, with no guides and no note | 4 | 100% | 50% | 50% | 100% | 0.3 | 82% | 0.0 | 0% | 100% | 25% | – | $0.01 | 29s |
| onebare: Text field as one TextField, with no guides and no note | 4 | 100% | 0% | 25% | 100% | 0.0 | 77% | 0.0 | 0% | 100% | 75% | – | $0.01 | 32s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fieldsignup × parts | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | $0.01 | 48s |
| fieldsignup × one | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | $0.01 | 32s |
| fieldsignup × partsbare | 1 | 100% | 0% | 0% | 100% | 0.0 | 3.0/6 | 0.0 | 0% | 100% | 0% | – | $0.01 | 30s |
| fieldsignup × onebare | 1 | 100% | 0% | 0% | 100% | 0.0 | 3.0/6 | 0.0 | 0% | 100% | 0% | – | $0.01 | 43s |
| fieldsearch × parts | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | $0.01 | 40s |
| fieldsearch × one | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | $0.01 | 36s |
| fieldsearch × partsbare | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | – | $0.01 | 25s |
| fieldsearch × onebare | 1 | 100% | 0% | 0% | 100% | 0.0 | 5.0/6 | 0.0 | 0% | 100% | 100% | – | $0.01 | 34s |
| fieldsettings × parts | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | $0.01 | 27s |
| fieldsettings × one | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 100% | – | $0.01 | 46s |
| fieldsettings × partsbare | 1 | 100% | 0% | 0% | 100% | 1.0 | 4.0/5 | 0.0 | 0% | 100% | 100% | – | $0.01 | 43s |
| fieldsettings × onebare | 1 | 100% | 0% | 0% | 100% | 0.0 | 4.0/5 | 0.0 | 0% | 100% | 100% | – | $0.01 | 35s |
| fieldedit × parts | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | $0.01 | 19s |
| fieldedit × one | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | – | $0.01 | 21s |
| fieldedit × partsbare | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 0% | – | $0.01 | 19s |
| fieldedit × onebare | 1 | 100% | 0% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 0% | 100% | 100% | – | $0.01 | 17s |

## Every run

- **fieldedit-one-haiku-1**: right. 6 tool calls (Read 4, Glob 1, Write 1).
- **fieldedit-onebare-haiku-1**: right. 6 tool calls (Read 2, Bash 2, Edit 2).
- **fieldedit-parts-haiku-1**: right. 7 tool calls (Read 5, Glob 1, Write 1).
- **fieldedit-partsbare-haiku-1**: right. 6 tool calls (Read 3, Glob 1, Grep 1, Write 1).
- **fieldsearch-one-haiku-1**: right. 9 tool calls (Bash 4, Read 4, Write 1).
- **fieldsearch-onebare-haiku-1**: 10 tool calls (Glob 1, Bash 3, Read 5, Write 1).
  - Task: The Search icon comes through the icon prop
- **fieldsearch-parts-haiku-1**: right. 10 tool calls (Bash 4, Read 5, Write 1).
- **fieldsearch-partsbare-haiku-1**: right. 3 tool calls (Glob 1, Bash 1, Write 1).
- **fieldsettings-one-haiku-1**: right. 9 tool calls (Bash 5, Read 2, Write 1, Edit 1).
- **fieldsettings-onebare-haiku-1**: 13 tool calls (Glob 1, Read 4, Bash 5, Write 1, Edit 2).
  - Task: Plan is disabled and shows Starter
- **fieldsettings-parts-haiku-1**: right. 7 tool calls (Bash 2, Read 4, Write 1).
- **fieldsettings-partsbare-haiku-1**: 12 tool calls (Glob 1, Read 5, Grep 1, Bash 4, Write 1).
  - Rule: line 37: rule 11: bg-fg-tertiary uses a fg token with bg-; fg-* tokens are text and icon colors: text-fg-* (bg-fg-tertiary)
  - Task: Plan is disabled and shows Starter
- **fieldsignup-one-haiku-1**: right. 7 tool calls (Bash 3, Read 3, Write 1).
- **fieldsignup-onebare-haiku-1**: 6 tool calls (Glob 1, Read 3, Grep 1, Write 1).
  - Task: Name is required, with its message
  - Task: Email is a required email field with its hint and both messages
  - Task: Password is a password field of 12 or more, with its hint and both messages
- **fieldsignup-parts-haiku-1**: right. 11 tool calls (Glob 1, Bash 3, Read 6, Write 1).
- **fieldsignup-partsbare-haiku-1**: 7 tool calls (Glob 1, Read 4, Grep 1, Write 1).
  - Task: Name is required, with its message
  - Task: Email is a required email field with its hint and both messages
  - Task: Password is a password field of 12 or more, with its hint and both messages
