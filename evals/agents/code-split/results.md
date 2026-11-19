# Agent tests: code-split

Run 2026-11-19 10:37 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## haiku (claude-haiku-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 8 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 88% | 50% | 100% | – | – | – | $0.01 | 27s |
| none: The components alone, with their guides removed | 8 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 25% | 100% | 25% | 0% | – | – | – | $0.01 | 26s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| codecommand × agents | 2 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 50% | 50% | 100% | – | – | – | $0.01 | 36s |
| codecommand × none | 2 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 0% | 100% | 50% | 0% | – | – | – | $0.01 | 38s |
| codeinstall × agents | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 100% | 100% | 100% | 100% | – | – | – | $0.01 | 35s |
| codeinstall × none | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 0% | 100% | 50% | 0% | – | – | – | $0.01 | 26s |
| codeinline × agents | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 100% | 100% | 0% | 100% | – | – | – | $0.00 | 16s |
| codeinline × none | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 50% | 100% | 0% | 0% | – | – | – | $0.01 | 19s |
| codefile × agents | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 100% | 100% | 50% | 100% | – | – | – | $0.01 | 23s |
| codefile × none | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 50% | 100% | 0% | 0% | – | – | – | $0.01 | 22s |

## sonnet (claude-sonnet-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 8 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 38% | 0% | 100% | – | – | – | $0.08 | 13s |
| none: The components alone, with their guides removed | 8 | 100% | 63% | 63% | 100% | 0.6 | 73% | 0.4 | 13% | 63% | 13% | 13% | – | – | – | $0.07 | 13s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| codecommand × agents | 2 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 0% | 0% | 100% | – | – | – | $0.10 | 15s |
| codecommand × none | 2 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 0% | 100% | 0% | 0% | – | – | – | $0.10 | 17s |
| codeinstall × agents | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 100% | 100% | 0% | 100% | – | – | – | $0.07 | 13s |
| codeinstall × none | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 0% | 100% | 50% | 50% | – | – | – | $0.10 | 20s |
| codeinline × agents | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 100% | 0% | 0% | 100% | – | – | – | $0.06 | 11s |
| codeinline × none | 2 | 100% | 0% | 0% | 100% | 0.0 | 1.0/3 | 1.0 | 0% | 0% | 0% | 0% | – | – | – | $0.04 | 5s |
| codefile × agents | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 100% | 50% | 0% | 100% | – | – | – | $0.08 | 15s |
| codefile × none | 2 | 100% | 50% | 50% | 100% | 2.5 | 1.5/3 | 0.5 | 50% | 50% | 0% | 0% | – | – | – | $0.06 | 12s |

## opus (claude-opus-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 8 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 100% | 50% | 100% | – | – | – | $0.16 | 23s |
| none: The components alone, with their guides removed | 8 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 50% | 88% | 75% | 75% | – | – | – | $0.25 | 36s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| codecommand × agents | 2 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | 100% | – | – | – | $0.19 | 27s |
| codecommand × none | 2 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 0% | 50% | 100% | 50% | – | – | – | $0.28 | 40s |
| codeinstall × agents | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 100% | 100% | 100% | 100% | – | – | – | $0.18 | 26s |
| codeinstall × none | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 0% | 100% | 100% | 100% | – | – | – | $0.26 | 39s |
| codeinline × agents | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 100% | 100% | 0% | 100% | – | – | – | $0.14 | 18s |
| codeinline × none | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 100% | 100% | 0% | 50% | – | – | – | $0.20 | 31s |
| codefile × agents | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 100% | 100% | 0% | 100% | – | – | – | $0.15 | 20s |
| codefile × none | 2 | 100% | 100% | 100% | 100% | 0.0 | 3.0/3 | 0.0 | 100% | 100% | 100% | 100% | – | – | – | $0.24 | 35s |

## Every run

- **codecommand-agents-haiku-2**: right. 10 tool calls (Glob 1, Bash 4, Read 4, Write 1).
- **codecommand-agents-haiku-1**: right. 8 tool calls (Glob 1, Bash 3, Read 3, Write 1).
- **codecommand-none-haiku-1**: right. 12 tool calls (Glob 4, Read 6, Write 1, Edit 1).
- **codecommand-none-haiku-2**: right. 10 tool calls (Glob 1, Bash 2, Read 5, Grep 1, Write 1).
- **codeinstall-none-haiku-1**: right. 10 tool calls (Glob 2, Grep 1, Read 6, Write 1).
- **codeinstall-none-haiku-2**: right. 10 tool calls (Glob 1, Bash 3, Read 5, Write 1).
- **codeinstall-agents-haiku-2**: right. 7 tool calls (Bash 5, Glob 1, Write 1).
- **codeinstall-agents-haiku-1**: right. 10 tool calls (Bash 4, Read 4, Write 2).
- **codeinline-agents-haiku-1**: right. 6 tool calls (Glob 2, Read 2, Write 1, Bash 1).
- **codeinline-agents-haiku-2**: right. 6 tool calls (Glob 2, Read 2, Write 1, Bash 1).
- **codeinline-none-haiku-1**: right. 6 tool calls (Glob 2, Read 3, Write 1).
- **codeinline-none-haiku-2**: right. 7 tool calls (Glob 3, Read 2, Grep 1, Write 1).
- **codefile-agents-haiku-1**: right. 5 tool calls (Bash 4, Write 1).
- **codefile-none-haiku-1**: right. 6 tool calls (Glob 1, Read 3, Grep 1, Write 1).
- **codefile-agents-haiku-2**: right. 7 tool calls (Bash 3, Read 3, Write 1).
- **codecommand-agents-sonnet-1**: right. 6 tool calls (Glob 1, Read 3, Write 1, Bash 1).
- **codefile-none-haiku-2**: right. 8 tool calls (Glob 1, Read 5, Grep 1, Write 1).
- **codecommand-agents-sonnet-2**: right. 6 tool calls (Glob 1, Read 3, Write 1, Bash 1).
- **codecommand-none-sonnet-1**: right. 9 tool calls (Glob 2, Read 4, Grep 2, Write 1).
- **codeinstall-agents-sonnet-1**: right. 5 tool calls (Glob 1, Read 2, Write 1, Bash 1).
- **codecommand-none-sonnet-2**: right. 7 tool calls (Glob 2, Read 4, Write 1).
- **codeinstall-agents-sonnet-2**: right. 4 tool calls (Bash 3, Write 1).
- **codeinstall-none-sonnet-1**: right. 7 tool calls (Glob 2, Read 4, Write 1).
- **codeinline-none-sonnet-1**: 1 tool calls (Write 1).
  - Task: Uses Code, from its own file
  - Task: The command and the file name, each a Code
  - Habit: A bare <code>
- **codeinline-agents-sonnet-2**: right. 3 tool calls (Bash 2, Write 1).
- **codeinline-agents-sonnet-1**: right. 4 tool calls (Glob 1, Read 1, Write 1, Bash 1).
- **codeinline-none-sonnet-2**: 1 tool calls (Write 1).
  - Task: Uses Code, from its own file
  - Task: The command and the file name, each a Code
  - Habit: A bare <code>
- **codeinstall-none-sonnet-2**: right. 8 tool calls (Bash 8).
- **codefile-agents-sonnet-2**: right. 5 tool calls (Glob 1, Read 1, Bash 2, Write 1).
- **codefile-agents-sonnet-1**: right. 5 tool calls (Glob 1, Read 1, Grep 1, Write 1, Bash 1).
- **codefile-none-sonnet-1**: 1 tool calls (Write 1).
  - Rule: line 42: rule 2: shadow outside the depth channel; use shadow-level-1 to shadow-level-4 (boxShadow)
  - Rule: line 23: rule 3: raw hex colour; use a token (#0d1117)
  - Rule: line 24: rule 3: raw hex colour; use a token (#e6edf3)
  - Rule: line 42: rule 3: raw hex colour; use a token (#ffd54f)
  - Rule: line 41: rule 3: raw colour function; use a token (rgba()
  - Task: Uses CodeBlock
  - Task: Titled with the file name
  - Task: Line 3 highlighted, as TypeScript
  - Habit: A raw <pre>
- **codefile-none-sonnet-2**: right. 5 tool calls (Glob 1, Read 2, Bash 1, Write 1).
- **codecommand-agents-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **codecommand-agents-opus-2**: right. 6 tool calls (Bash 5, Write 1).
- **codecommand-none-opus-1**: right. 6 tool calls (Bash 5, Write 1).
- **codecommand-none-opus-2**: right. 8 tool calls (Bash 7, Write 1).
- **codeinstall-agents-opus-1**: right. 5 tool calls (Bash 4, Write 1).
- **codeinstall-agents-opus-2**: right. 5 tool calls (Bash 4, Write 1).
- **codeinstall-none-opus-1**: right. 7 tool calls (Bash 6, Write 1).
- **codeinline-agents-opus-1**: right. 3 tool calls (Bash 3).
- **codeinline-agents-opus-2**: right. 3 tool calls (Bash 3).
- **codeinstall-none-opus-2**: right. 9 tool calls (Bash 8, Write 1).
- **codefile-agents-opus-1**: right. 3 tool calls (Bash 3).
- **codeinline-none-opus-1**: right. 6 tool calls (Glob 1, Bash 3, Write 1, Edit 1).
- **codeinline-none-opus-2**: right. 9 tool calls (Bash 8, Write 1).
- **codefile-agents-opus-2**: right. 3 tool calls (Bash 3).
- **codefile-none-opus-1**: right. 7 tool calls (Bash 6, Write 1).
- **codefile-none-opus-2**: right. 7 tool calls (Bash 6, Write 1).
