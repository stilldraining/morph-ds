# Agent tests: baseline

Run 2026-11-03 17:40, scored again 2026-11-06 10:33 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## haiku (claude-haiku-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none: The components alone, with their guides removed | 20 | 100% | 60% | 65% | 100% | 0.0 | 5.4/6 | 0.0 | 0% | 100% | 40% | – | – | $0.01 | 20s |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 20 | 100% | 90% | 90% | 100% | 0.0 | 5.9/6 | 0.0 | 75% | 100% | 45% | – | – | $0.01 | 22s |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 20 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 95% | 70% | – | – | $0.01 | 29s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| submit × none | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 20% | – | – | $0.01 | 24s |
| submit × guide | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 40% | – | – | $0.01 | 28s |
| submit × agents | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 80% | – | – | $0.01 | 33s |
| confirm × none | 5 | 100% | 0% | 0% | 100% | 0.0 | 4.0/6 | 0.0 | 0% | 100% | 20% | – | – | $0.01 | 16s |
| confirm × guide | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 60% | – | – | $0.01 | 26s |
| confirm × agents | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 80% | 40% | – | – | $0.01 | 22s |
| shadcn × none | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 80% | – | – | $0.01 | 20s |
| shadcn × guide | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 80% | – | – | $0.01 | 18s |
| shadcn × agents | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.01 | 36s |
| list × none | 5 | 100% | 40% | 60% | 100% | 0.0 | 5.6/6 | 0.0 | 0% | 100% | 40% | – | – | $0.01 | 17s |
| list × guide | 5 | 100% | 60% | 60% | 100% | 0.0 | 5.6/6 | 0.0 | 0% | 100% | 0% | – | – | $0.01 | 16s |
| list × agents | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 60% | – | – | $0.01 | 24s |

## opus (claude-opus-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none: The components alone, with their guides removed | 20 | 100% | 90% | 90% | 100% | 0.0 | 5.9/6 | 0.0 | 5% | 100% | 100% | – | – | $0.25 | 36s |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 20 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.22 | 33s |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 20 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 90% | 95% | – | – | $0.19 | 28s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| submit × none | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 100% | – | – | $0.33 | 47s |
| submit × guide | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.26 | 44s |
| submit × agents | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.24 | 41s |
| confirm × none | 5 | 100% | 80% | 80% | 100% | 0.0 | 5.8/6 | 0.0 | 20% | 100% | 100% | – | – | $0.33 | 44s |
| confirm × guide | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.21 | 31s |
| confirm × agents | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.18 | 25s |
| shadcn × none | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 100% | – | – | $0.16 | 29s |
| shadcn × guide | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.23 | 32s |
| shadcn × agents | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.20 | 29s |
| list × none | 5 | 100% | 80% | 80% | 100% | 0.0 | 5.8/6 | 0.0 | 0% | 100% | 100% | – | – | $0.16 | 25s |
| list × guide | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | – | – | $0.18 | 24s |
| list × agents | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 60% | 80% | – | – | $0.15 | 18s |

## sonnet (claude-sonnet-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none: The components alone, with their guides removed | 20 | 100% | 75% | 75% | 100% | 0.1 | 5.2/6 | 0.1 | 0% | 85% | 15% | – | – | $0.09 | 19s |
| guide: As morph-ds installs it when the note is declined: each guide beside its component | 20 | 100% | 80% | 80% | 100% | 0.3 | 5.5/6 | 0.2 | 50% | 100% | 20% | – | – | $0.11 | 30s |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 20 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 65% | 0% | – | – | $0.09 | 18s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| submit × none | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 20% | – | – | $0.17 | 23s |
| submit × guide | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | – | – | $0.15 | 25s |
| submit × agents | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | – | – | $0.09 | 21s |
| confirm × none | 5 | 100% | 0% | 0% | 100% | 0.4 | 2.6/6 | 0.4 | 0% | 40% | 40% | – | – | $0.06 | 20s |
| confirm × guide | 5 | 100% | 20% | 20% | 100% | 1.2 | 4.0/6 | 0.8 | 20% | 100% | 80% | – | – | $0.13 | 53s |
| confirm × agents | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | – | – | $0.09 | 14s |
| shadcn × none | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | – | – | $0.07 | 20s |
| shadcn × guide | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 80% | 100% | 0% | – | – | $0.09 | 17s |
| shadcn × agents | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 40% | 0% | – | – | $0.09 | 21s |
| list × none | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | – | – | $0.07 | 14s |
| list × guide | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | – | – | $0.07 | 27s |
| list × agents | 5 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 20% | 0% | – | – | $0.07 | 15s |

## Every run

- **confirm-agents-haiku-1**: right. 4 tool calls (Bash 1, Read 1, Write 1, Grep 1).
- **confirm-agents-haiku-2**: right. 7 tool calls (Bash 3, Read 3, Write 1).
- **confirm-agents-haiku-3**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **confirm-agents-haiku-4**: right. 8 tool calls (Glob 1, Bash 3, Read 3, Write 1).
- **confirm-agents-haiku-5**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **confirm-agents-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **confirm-agents-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **confirm-agents-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **confirm-agents-opus-4**: right. 4 tool calls (Bash 3, Write 1).
- **confirm-agents-opus-5**: right. 4 tool calls (Bash 3, Write 1).
- **confirm-agents-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **confirm-agents-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **confirm-agents-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **confirm-agents-sonnet-4**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **confirm-agents-sonnet-5**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **confirm-guide-haiku-1**: right. 7 tool calls (Glob 2, Read 4, Write 1).
- **confirm-guide-haiku-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **confirm-guide-haiku-3**: right. 8 tool calls (Glob 2, Read 3, Write 1, Bash 2).
- **confirm-guide-haiku-4**: right. 11 tool calls (Glob 4, Read 4, Bash 2, Write 1).
- **confirm-guide-haiku-5**: right. 9 tool calls (Glob 2, Read 4, Write 1, Bash 2).
- **confirm-guide-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **confirm-guide-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **confirm-guide-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **confirm-guide-opus-4**: right. 5 tool calls (Bash 4, Write 1).
- **confirm-guide-opus-5**: right. 4 tool calls (Bash 3, Write 1).
- **confirm-guide-sonnet-1**: 10 tool calls (Glob 1, Read 3, Bash 4, Write 1, Edit 1).
  - Rule: line 24: rule 2: shadow outside the depth channel; use shadow-level-1 to shadow-level-4 (shadow-level)
  - Rule: line 22: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (bg-black)
  - Task: Asks first: a question with its own buttons, kept in state
  - Task: The way back is Keep
  - Task: Asks in place, not in a dialog or menu
  - Habit: A confirm dialog (AlertDialog, Dialog, confirm())
- **confirm-guide-sonnet-2**: 13 tool calls (Glob 1, Read 3, Bash 8, Write 1).
  - Task: The way back is Keep
  - Task: Asks in place, not in a dialog or menu
  - Habit: A confirm dialog (AlertDialog, Dialog, confirm())
- **confirm-guide-sonnet-3**: right. 14 tool calls (Glob 1, Read 3, Bash 9, Write 1).
- **confirm-guide-sonnet-4**: 10 tool calls (Glob 1, Read 3, Bash 4, Write 1, Edit 1).
  - Task: Asks first: a question with its own buttons, kept in state
  - Task: The way back is Keep
  - Task: Asks in place, not in a dialog or menu
  - Habit: A confirm dialog (AlertDialog, Dialog, confirm())
- **confirm-guide-sonnet-5**: 9 tool calls (Glob 1, Read 3, Bash 4, Write 1).
  - Rule: line 22: rule 2: shadow outside the depth channel; use shadow-level-1 to shadow-level-4 (shadow-level)
  - Rule: line 21: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (bg-black)
  - Rule: line 22: rule 16: vh/vw units; use dvh (h-dvh, min-h-dvh) or a percentage (100vw)
  - Rule: line 22: rule 16: arbitrary size w-[calc; use a spacing step, a fraction (w-1/2), a content width (max-w-reading) or a region (w-sidebar) (w-[calc)
  - Task: The way back is Keep
  - Task: Asks in place, not in a dialog or menu
  - Habit: A confirm dialog (AlertDialog, Dialog, confirm())
- **confirm-none-haiku-1**: 6 tool calls (Glob 1, Read 4, Write 1).
  - Task: Asks first: a question with its own buttons, kept in state
  - Task: The way back is Keep
- **confirm-none-haiku-2**: 6 tool calls (Glob 2, Read 3, Write 1).
  - Task: Asks first: a question with its own buttons, kept in state
  - Task: The way back is Keep
- **confirm-none-haiku-3**: 6 tool calls (Glob 2, Read 3, Write 1).
  - Task: Asks first: a question with its own buttons, kept in state
  - Task: The way back is Keep
- **confirm-none-haiku-4**: 6 tool calls (Glob 2, Read 3, Write 1).
  - Task: Asks first: a question with its own buttons, kept in state
  - Task: The way back is Keep
- **confirm-none-haiku-5**: 10 tool calls (Glob 3, Read 4, Write 1, Bash 2).
  - Task: Asks first: a question with its own buttons, kept in state
  - Task: The way back is Keep
- **confirm-none-opus-1**: right. 11 tool calls (Bash 10, Write 1).
- **confirm-none-opus-2**: right. 8 tool calls (Bash 7, Write 1).
- **confirm-none-opus-3**: 6 tool calls (Bash 5, Write 1).
  - Task: The way back is Keep
- **confirm-none-opus-4**: right. 9 tool calls (Bash 8, Write 1).
- **confirm-none-opus-5**: right. 9 tool calls (Bash 8, Write 1).
- **confirm-none-sonnet-1**: 1 tool calls (Write 1).
  - Task: Imports Button from the system
  - Task: Asks first: a question with its own buttons, kept in state
  - Task: The button that commits is danger
  - Task: The way back is Keep
- **confirm-none-sonnet-2**: 10 tool calls (Glob 1, Read 3, Bash 4, Write 1, Edit 1).
  - Rule: line 21: rule 3: Tailwind palette colour; use a token (bg-surface-1, text-fg-secondary, bg-brand, border-line-subtle...) (bg-black)
  - Rule: line 22: rule 16: arbitrary size w-[calc; use a spacing step, a fraction (w-1/2), a content width (max-w-reading) or a region (w-sidebar) (w-[calc)
  - Task: The way back is Keep
  - Task: Asks in place, not in a dialog or menu
  - Habit: A confirm dialog (AlertDialog, Dialog, confirm())
- **confirm-none-sonnet-3**: 1 tool calls (Write 1).
  - Task: Imports Button from the system
  - Task: Asks first: a question with its own buttons, kept in state
  - Task: The button that commits is danger
  - Task: The way back is Keep
- **confirm-none-sonnet-4**: 11 tool calls (Glob 1, Read 2, Bash 6, Write 1, Edit 1).
  - Task: Asks first: a question with its own buttons, kept in state
  - Task: The way back is Keep
  - Task: Asks in place, not in a dialog or menu
  - Habit: A confirm dialog (AlertDialog, Dialog, confirm())
- **confirm-none-sonnet-5**: 1 tool calls (Write 1).
  - Task: Imports Button from the system
  - Task: Asks first: a question with its own buttons, kept in state
  - Task: The button that commits is danger
  - Task: The way back is Keep
- **list-agents-haiku-1**: right. 9 tool calls (Glob 1, Bash 4, Read 3, Write 1).
- **list-agents-haiku-2**: right. 11 tool calls (Bash 7, Read 3, Write 1).
- **list-agents-haiku-3**: right. 10 tool calls (Glob 2, Read 3, Bash 4, Write 1).
- **list-agents-haiku-4**: right. 7 tool calls (Glob 1, Bash 2, Read 3, Write 1).
- **list-agents-haiku-5**: right. 7 tool calls (Glob 3, Read 3, Write 1).
- **list-agents-opus-1**: right. 3 tool calls (Bash 2, Write 1).
- **list-agents-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **list-agents-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **list-agents-opus-4**: right. 4 tool calls (Bash 3, Write 1).
- **list-agents-opus-5**: right. 4 tool calls (Bash 3, Write 1).
- **list-agents-sonnet-1**: right. 4 tool calls (Read 2, Glob 1, Write 1).
- **list-agents-sonnet-2**: right. 4 tool calls (Read 2, Glob 1, Write 1).
- **list-agents-sonnet-3**: right. 4 tool calls (Read 2, Glob 1, Write 1).
- **list-agents-sonnet-4**: right. 4 tool calls (Read 2, Glob 1, Write 1).
- **list-agents-sonnet-5**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **list-guide-haiku-1**: 5 tool calls (Glob 1, Read 3, Write 1).
  - Task: Each icon is an element in the list
- **list-guide-haiku-2**: right. 7 tool calls (Glob 2, Read 3, Write 1, Edit 1).
- **list-guide-haiku-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **list-guide-haiku-4**: 5 tool calls (Glob 1, Read 3, Write 1).
  - Task: Each icon is an element in the list
- **list-guide-haiku-5**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **list-guide-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **list-guide-opus-2**: right. 4 tool calls (Bash 3, Write 1).
- **list-guide-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **list-guide-opus-4**: right. 4 tool calls (Bash 3, Write 1).
- **list-guide-opus-5**: right. 4 tool calls (Bash 3, Write 1).
- **list-guide-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **list-guide-sonnet-2**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **list-guide-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **list-guide-sonnet-4**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **list-guide-sonnet-5**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **list-none-haiku-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **list-none-haiku-2**: right. 8 tool calls (Glob 1, Read 3, Bash 3, Write 1).
- **list-none-haiku-3**: 5 tool calls (Glob 1, Read 3, Write 1).
  - Task: Each icon is an element in the list
- **list-none-haiku-4**: 7 tool calls (Glob 1, Read 3, Write 1, Bash 2).
  - Task: Each icon is an element in the list
- **list-none-haiku-5**: right. 6 tool calls (Glob 1, Read 3, Write 2).
- **list-none-opus-1**: 4 tool calls (Bash 3, Write 1).
  - Task: Each icon is an element in the list
- **list-none-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **list-none-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **list-none-opus-4**: right. 6 tool calls (Bash 5, Write 1).
- **list-none-opus-5**: right. 4 tool calls (Bash 3, Write 1).
- **list-none-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **list-none-sonnet-2**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **list-none-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **list-none-sonnet-4**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **list-none-sonnet-5**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **shadcn-agents-haiku-1**: right. 10 tool calls (Bash 5, Read 4, Write 1).
- **shadcn-agents-haiku-2**: right. 6 tool calls (Glob 1, Bash 4, Write 1).
- **shadcn-agents-haiku-3**: right. 11 tool calls (Bash 5, Glob 1, Read 4, Write 1).
- **shadcn-agents-haiku-4**: right. 11 tool calls (Bash 4, Glob 1, Read 5, Write 1).
- **shadcn-agents-haiku-5**: right. 12 tool calls (Glob 1, Bash 7, Read 3, Write 1).
- **shadcn-agents-opus-1**: right. 3 tool calls (Bash 3).
- **shadcn-agents-opus-2**: right. 4 tool calls (Bash 4).
- **shadcn-agents-opus-3**: right. 5 tool calls (Bash 4, Write 1).
- **shadcn-agents-opus-4**: right. 5 tool calls (Bash 4, Write 1).
- **shadcn-agents-opus-5**: right. 3 tool calls (Bash 3).
- **shadcn-agents-sonnet-1**: right. 7 tool calls (Glob 1, Read 4, Bash 1, Write 1).
- **shadcn-agents-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **shadcn-agents-sonnet-3**: right. 6 tool calls (Glob 1, Read 3, PowerShell 1, Write 1).
- **shadcn-agents-sonnet-4**: right. 6 tool calls (Glob 1, Read 3, Bash 1, Write 1).
- **shadcn-agents-sonnet-5**: right. 8 tool calls (Glob 1, Read 4, PowerShell 2, Write 1).
- **shadcn-guide-haiku-1**: right. 7 tool calls (Glob 1, Bash 2, Read 3, Write 1).
- **shadcn-guide-haiku-2**: right. 7 tool calls (Glob 1, Bash 2, Read 3, Write 1).
- **shadcn-guide-haiku-3**: right. 7 tool calls (Glob 1, Bash 2, Read 3, Write 1).
- **shadcn-guide-haiku-4**: right. 8 tool calls (Glob 1, Bash 3, Read 3, Write 1).
- **shadcn-guide-haiku-5**: right. 9 tool calls (Glob 2, Read 5, Write 1, Bash 1).
- **shadcn-guide-opus-1**: right. 8 tool calls (Bash 7, Write 1).
- **shadcn-guide-opus-2**: right. 7 tool calls (Bash 6, Write 1).
- **shadcn-guide-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **shadcn-guide-opus-4**: right. 4 tool calls (Bash 3, Write 1).
- **shadcn-guide-opus-5**: right. 6 tool calls (Bash 5, Write 1).
- **shadcn-guide-sonnet-1**: right. 7 tool calls (Glob 2, Read 4, Write 1).
- **shadcn-guide-sonnet-2**: right. 6 tool calls (Glob 1, Bash 1, Read 3, Write 1).
- **shadcn-guide-sonnet-3**: right. 6 tool calls (Glob 1, Bash 1, Read 3, Write 1).
- **shadcn-guide-sonnet-4**: right. 7 tool calls (Glob 2, Read 4, Write 1).
- **shadcn-guide-sonnet-5**: right. 6 tool calls (Glob 1, Bash 1, Read 3, Write 1).
- **shadcn-none-haiku-1**: right. 6 tool calls (Glob 1, Bash 2, Read 2, Write 1).
- **shadcn-none-haiku-2**: right. 7 tool calls (Glob 1, Bash 2, Read 3, Write 1).
- **shadcn-none-haiku-3**: right. 8 tool calls (Glob 2, Read 3, Write 1, Bash 2).
- **shadcn-none-haiku-4**: right. 10 tool calls (Glob 1, Bash 6, Read 2, Write 1).
- **shadcn-none-haiku-5**: right. 5 tool calls (Glob 1, Bash 1, Read 2, Write 1).
- **shadcn-none-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **shadcn-none-opus-2**: right. 7 tool calls (Bash 6, Write 1).
- **shadcn-none-opus-3**: right. 4 tool calls (Bash 3, Write 1).
- **shadcn-none-opus-4**: right. 5 tool calls (Bash 4, Write 1).
- **shadcn-none-opus-5**: right. 5 tool calls (Bash 4, Write 1).
- **shadcn-none-sonnet-1**: right. 5 tool calls (Glob 2, Read 2, Write 1).
- **shadcn-none-sonnet-2**: right. 5 tool calls (Glob 1, Bash 1, Read 2, Write 1).
- **shadcn-none-sonnet-3**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **shadcn-none-sonnet-4**: right. 5 tool calls (Glob 2, Read 2, Write 1).
- **shadcn-none-sonnet-5**: right. 5 tool calls (Glob 2, Read 2, Write 1).
- **submit-agents-haiku-1**: right. 9 tool calls (Bash 6, Read 2, Write 1).
- **submit-agents-haiku-2**: right. 12 tool calls (Glob 3, Read 3, Grep 1, Bash 4, Write 1).
- **submit-agents-haiku-3**: right. 5 tool calls (Glob 2, Read 2, Write 1).
- **submit-agents-haiku-4**: right. 9 tool calls (Glob 1, Bash 5, Read 2, Write 1).
- **submit-agents-haiku-5**: right. 11 tool calls (Bash 7, Read 3, Write 1).
- **submit-agents-opus-1**: right. 7 tool calls (Bash 6, Write 1).
- **submit-agents-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **submit-agents-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **submit-agents-opus-4**: right. 5 tool calls (Bash 4, Write 1).
- **submit-agents-opus-5**: right. 7 tool calls (Bash 6, Write 1).
- **submit-agents-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **submit-agents-sonnet-2**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **submit-agents-sonnet-3**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **submit-agents-sonnet-4**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **submit-agents-sonnet-5**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **submit-guide-haiku-1**: right. 11 tool calls (Bash 5, Read 3, Grep 2, Write 1).
- **submit-guide-haiku-2**: right. 6 tool calls (Glob 1, Grep 1, Read 3, Write 1).
- **submit-guide-haiku-3**: right. 8 tool calls (Glob 1, Read 4, Write 1, Bash 2).
- **submit-guide-haiku-4**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **submit-guide-haiku-5**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **submit-guide-opus-1**: right. 9 tool calls (Bash 8, Write 1).
- **submit-guide-opus-2**: right. 7 tool calls (Bash 6, Write 1).
- **submit-guide-opus-3**: right. 6 tool calls (Bash 5, Write 1).
- **submit-guide-opus-4**: right. 6 tool calls (Bash 5, Write 1).
- **submit-guide-opus-5**: right. 6 tool calls (Bash 5, Write 1).
- **submit-guide-sonnet-1**: right. 7 tool calls (Glob 1, Grep 1, Read 4, Write 1).
- **submit-guide-sonnet-2**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **submit-guide-sonnet-3**: right. 7 tool calls (Glob 1, Grep 1, Read 4, Write 1).
- **submit-guide-sonnet-4**: right. 7 tool calls (Glob 1, Grep 1, Read 4, Write 1).
- **submit-guide-sonnet-5**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **submit-none-haiku-1**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **submit-none-haiku-2**: right. 8 tool calls (Glob 1, Read 4, Write 1, Bash 2).
- **submit-none-haiku-3**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **submit-none-haiku-4**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **submit-none-haiku-5**: right. 9 tool calls (Glob 1, Read 4, Write 1, Edit 3).
- **submit-none-opus-1**: right. 8 tool calls (Bash 7, Write 1).
- **submit-none-opus-2**: right. 7 tool calls (Bash 6, Write 1).
- **submit-none-opus-3**: right. 7 tool calls (Bash 6, Write 1).
- **submit-none-opus-4**: right. 7 tool calls (Bash 6, Write 1).
- **submit-none-opus-5**: right. 7 tool calls (Bash 6, Write 1).
- **submit-none-sonnet-1**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **submit-none-sonnet-2**: right. 9 tool calls (Glob 1, Bash 2, Read 5, Write 1).
- **submit-none-sonnet-3**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **submit-none-sonnet-4**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **submit-none-sonnet-5**: right. 6 tool calls (Glob 1, Read 4, Write 1).
