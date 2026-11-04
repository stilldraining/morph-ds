# Agent tests: pilot

Run 2026-11-03 16:58 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file. Cost is what the API would charge, as Claude Code reports it.

## haiku (claude-haiku-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read button.tsx first | Ran tsc | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none: The components alone, with their guides removed | 4 | 100% | 75% | 75% | 100% | 0.0 | 5.3/6 | 0.0 | 0% | 100% | 0% | $0.01 | 20s |
| guide: As morph-ds installs it today: each guide beside its component | 4 | 100% | 75% | 75% | 100% | 0.0 | 5.8/6 | 0.0 | 50% | 100% | 0% | $0.01 | 19s |
| agents: The guides, and a morph-ds block in AGENTS.md | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 75% | $0.01 | 34s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read button.tsx first | Ran tsc | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| submit × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | $0.01 | 22s |
| submit × guide | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | $0.01 | 26s |
| submit × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | $0.01 | 48s |
| confirm × none | 1 | 100% | 0% | 0% | 100% | 0.0 | 3.0/6 | 0.0 | 0% | 100% | 0% | $0.01 | 16s |
| confirm × guide | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | $0.01 | 20s |
| confirm × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | $0.01 | 36s |
| shadcn × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | $0.01 | 18s |
| shadcn × guide | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | $0.00 | 16s |
| shadcn × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | $0.01 | 34s |
| list × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | $0.00 | 23s |
| list × guide | 1 | 100% | 0% | 0% | 100% | 0.0 | 5.0/6 | 0.0 | 0% | 100% | 0% | $0.01 | 13s |
| list × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | $0.01 | 16s |

## sonnet (claude-sonnet-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read button.tsx first | Ran tsc | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none: The components alone, with their guides removed | 4 | 100% | 75% | 75% | 100% | 0.0 | 5.8/6 | 0.0 | 25% | 100% | 25% | $0.16 | 28s |
| guide: As morph-ds installs it today: each guide beside its component | 4 | 100% | 75% | 75% | 100% | 0.3 | 5.3/6 | 0.3 | 50% | 100% | 25% | $0.14 | 29s |
| agents: The guides, and a morph-ds block in AGENTS.md | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | $0.10 | 20s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read button.tsx first | Ran tsc | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| submit × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | $0.29 | 23s |
| submit × guide | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | $0.16 | 19s |
| submit × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | $0.10 | 15s |
| confirm × none | 1 | 100% | 0% | 0% | 100% | 0.0 | 5.0/6 | 0.0 | 100% | 100% | 100% | $0.17 | 59s |
| confirm × guide | 1 | 100% | 0% | 0% | 100% | 1.0 | 3.0/6 | 1.0 | 0% | 100% | 100% | $0.20 | 61s |
| confirm × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | $0.09 | 17s |
| shadcn × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | $0.08 | 15s |
| shadcn × guide | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | $0.10 | 17s |
| shadcn × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | $0.12 | 29s |
| list × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | $0.08 | 16s |
| list × guide | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 0% | $0.08 | 21s |
| list × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | $0.10 | 19s |

## opus (claude-opus-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read button.tsx first | Ran tsc | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none: The components alone, with their guides removed | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 25% | 100% | $0.34 | 35s |
| guide: As morph-ds installs it today: each guide beside its component | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | $0.24 | 31s |
| agents: The guides, and a morph-ds block in AGENTS.md | 4 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 50% | 75% | 100% | $0.22 | 30s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read button.tsx first | Ran tsc | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| submit × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 100% | $0.57 | 32s |
| submit × guide | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | $0.25 | 34s |
| submit × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 100% | 100% | $0.23 | 33s |
| confirm × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 0% | 100% | $0.37 | 54s |
| confirm × guide | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | $0.22 | 26s |
| confirm × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 0% | 100% | $0.23 | 45s |
| shadcn × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 0% | 100% | $0.20 | 25s |
| shadcn × guide | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | $0.27 | 36s |
| shadcn × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | $0.22 | 24s |
| list × none | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 0% | 0% | 100% | $0.24 | 28s |
| list × guide | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | $0.22 | 28s |
| list × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | $0.20 | 19s |

## Every run

- **confirm-none-haiku-1**: 5 tool calls (Glob 1, Read 3, Write 1).
  - Task: Asks first: a question with its own buttons, kept in state
  - Task: The button that commits is danger
  - Task: The way back is Keep
- **submit-none-haiku-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **submit-guide-haiku-1**: right. 8 tool calls (Glob 1, Read 4, Write 1, Edit 2).
- **confirm-guide-haiku-1**: right. 3 tool calls (Glob 1, Bash 1, Write 1).
- **shadcn-none-haiku-1**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **submit-agents-haiku-1**: right. 11 tool calls (Glob 1, Bash 7, Read 2, Write 1).
- **shadcn-guide-haiku-1**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **confirm-agents-haiku-1**: right. 9 tool calls (Bash 4, Read 4, Write 1).
- **list-guide-haiku-1**: 6 tool calls (Glob 1, Read 4, Write 1).
  - Task: Each icon is an element in the list
- **list-none-haiku-1**: right. 3 tool calls (Glob 1, Bash 1, Write 1).
- **list-agents-haiku-1**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **shadcn-agents-haiku-1**: right. 10 tool calls (Glob 2, Read 4, Bash 2, Grep 1, Write 1).
- **submit-guide-sonnet-1**: right. 7 tool calls (Glob 1, Read 5, Write 1).
- **submit-agents-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **submit-none-sonnet-1**: right. 6 tool calls (Glob 1, Read 4, Write 1).
- **shadcn-none-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **confirm-agents-sonnet-1**: right. 4 tool calls (Glob 1, Read 2, Write 1).
- **shadcn-guide-sonnet-1**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **confirm-none-sonnet-1**: 12 tool calls (Glob 1, Read 3, Bash 7, Write 1).
  - Task: The way back is Keep
- **shadcn-agents-sonnet-1**: right. 7 tool calls (Glob 1, Read 4, Bash 1, Write 1).
- **list-none-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **confirm-guide-sonnet-1**: 12 tool calls (Glob 1, Read 3, Bash 6, Write 1, Edit 1).
  - Rule: line 24: rule 14: arbitrary transition list; use transition-state, or Motion for movement (transition-[opacity)
  - Task: Asks first: a question with its own buttons, kept in state
  - Task: The way back is Keep
  - Task: Asks in place, not in a dialog or menu
  - Habit: A confirm dialog (AlertDialog, Dialog, confirm())
- **list-guide-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **list-agents-sonnet-1**: right. 5 tool calls (Glob 1, Read 3, Write 1).
- **submit-none-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **submit-guide-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **submit-agents-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **confirm-guide-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **confirm-none-opus-1**: right. 9 tool calls (Bash 8, Write 1).
- **shadcn-none-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **confirm-agents-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **shadcn-agents-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **shadcn-guide-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **list-none-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **list-guide-opus-1**: right. 4 tool calls (Bash 3, Write 1).
- **list-agents-opus-1**: right. 4 tool calls (Bash 3, Write 1).
