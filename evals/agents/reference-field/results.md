# Agent tests: reference-field

Run 2026-11-04 18:05 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## reference (reference)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| parts: Text field as parts (Field, FieldLabel, Input…), with the guides and the note | 4 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | – | – | – | – | – | – |
| one: Text field as one TextField, with the guides and the note | 4 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | – | – | – | – | – | – |
| partsbare: Text field as parts, with no guides and no note | 4 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | – | – | – | – | – | – |
| onebare: Text field as one TextField, with no guides and no note | 4 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | – | – | – | – | – | – |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fieldsignup × parts | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – | – |
| fieldsignup × one | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – | – |
| fieldsignup × partsbare | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – | – |
| fieldsignup × onebare | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – | – |
| fieldsearch × parts | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – | – |
| fieldsearch × one | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – | – |
| fieldsearch × partsbare | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – | – |
| fieldsearch × onebare | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – | – |
| fieldsettings × parts | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | – | – | – | – | – | – |
| fieldsettings × one | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | – | – | – | – | – | – |
| fieldsettings × partsbare | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | – | – | – | – | – | – |
| fieldsettings × onebare | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | – | – | – | – | – | – |
| fieldedit × parts | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | – | – | – | – | – | – |
| fieldedit × one | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | – | – | – | – | – | – |
| fieldedit × partsbare | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | – | – | – | – | – | – |
| fieldedit × onebare | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | – | – | – | – | – | – |

## Every run

- **fieldsignup-parts-reference-1**: right. 0 tool calls (none).
- **fieldsignup-one-reference-1**: right. 0 tool calls (none).
- **fieldsignup-partsbare-reference-1**: right. 0 tool calls (none).
- **fieldsignup-onebare-reference-1**: right. 0 tool calls (none).
- **fieldsearch-parts-reference-1**: right. 0 tool calls (none).
- **fieldsearch-one-reference-1**: right. 0 tool calls (none).
- **fieldsearch-partsbare-reference-1**: right. 0 tool calls (none).
- **fieldsearch-onebare-reference-1**: right. 0 tool calls (none).
- **fieldsettings-parts-reference-1**: right. 0 tool calls (none).
- **fieldsettings-one-reference-1**: right. 0 tool calls (none).
- **fieldsettings-partsbare-reference-1**: right. 0 tool calls (none).
- **fieldsettings-onebare-reference-1**: right. 0 tool calls (none).
- **fieldedit-parts-reference-1**: right. 0 tool calls (none).
- **fieldedit-one-reference-1**: right. 0 tool calls (none).
- **fieldedit-partsbare-reference-1**: right. 0 tool calls (none).
- **fieldedit-onebare-reference-1**: right. 0 tool calls (none).
