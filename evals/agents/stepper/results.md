# Agent tests: stepper

Run 2026-11-17 19:45, scored again 2026-11-17 19:46 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## haiku (claude-haiku-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 2 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 100% | 100% | – | – | – | $0.02 | 71s |
| agents+mcp: The guides, the note, and morph-ds's MCP server | 2 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 50% | 0% | 100% | – | 100% | – | $0.02 | 57s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| stepsnew × agents | 2 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 100% | 100% | – | – | – | $0.02 | 71s |
| stepsnew × agents+mcp | 2 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 50% | 0% | 100% | – | 100% | – | $0.02 | 57s |

## sonnet (claude-sonnet-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 2 | 100% | 50% | 50% | 100% | 0.0 | 4.5/5 | 0.0 | 100% | 50% | 50% | 100% | – | – | – | $0.15 | 26s |
| agents+mcp: The guides, the note, and morph-ds's MCP server | 2 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | 100% | – | 100% | – | $0.21 | 17s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| stepsnew × agents | 2 | 100% | 50% | 50% | 100% | 0.0 | 4.5/5 | 0.0 | 100% | 50% | 50% | 100% | – | – | – | $0.15 | 26s |
| stepsnew × agents+mcp | 2 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 0% | 0% | 100% | – | 100% | – | $0.21 | 17s |

## Every run

- **stepsnew-agents+mcp-haiku-1**: 10 tool calls (mcp__morph-ds__project_info 1, mcp__morph-ds__find_components 1, mcp__morph-ds__get_guides 1, Glob 1, Bash 1, Read 2, Write 1, Edit 1, mcp__morph-ds__check 1).
  - Used morph-ds's MCP: project_info {}; find_components {"query":"multi-step wizard stepper form"}; get_guides {"names":["steps","field","input","button","card"]}; check {"paths":["components/signup-wizard.tsx"]}
- **stepsnew-agents+mcp-haiku-2**: 9 tool calls (mcp__morph-ds__project_info 1, mcp__morph-ds__find_components 1, mcp__morph-ds__get_guides 1, Grep 1, Write 1, Edit 3, mcp__morph-ds__check 1).
  - Used morph-ds's MCP: project_info {}; find_components {"query":"form inputs, text field, password, buttons, step indicator, wizard steps"}; get_guides {"names":["Form with validation","input","field","button","steps"]}; check {"paths":["components/signup-wizard.tsx"]}
- **stepsnew-agents+mcp-sonnet-1**: 5 tool calls (mcp__morph-ds__project_info 1, mcp__morph-ds__find_components 1, mcp__morph-ds__get_guides 1, Write 1, mcp__morph-ds__check 1).
  - Used morph-ds's MCP: project_info {}; find_components {"query":"multi-step wizard stepper"}; get_guides {"names":["steps","button","field","input","card"]}; check {"paths":["components/signup-wizard.tsx"]}
- **stepsnew-agents+mcp-sonnet-2**: 5 tool calls (mcp__morph-ds__project_info 1, mcp__morph-ds__find_components 1, mcp__morph-ds__get_guides 1, Write 1, mcp__morph-ds__check 1).
  - Used morph-ds's MCP: project_info {}; find_components {"query":"multi-step wizard stepper"}; get_guides {"names":["steps","button","field","input","card"]}; check {"paths":["components/signup-wizard.tsx"]}
- **stepsnew-agents-haiku-1**: right. 14 tool calls (Glob 1, Bash 5, Read 5, Write 1, Edit 2).
- **stepsnew-agents-haiku-2**: right. 13 tool calls (Glob 1, Bash 5, Read 5, Grep 1, Write 1).
- **stepsnew-agents-sonnet-1**: 7 tool calls (Bash 6, Write 1).
  - Task: Says where you are, as a Step … of … line
  - Ran: cd components/ui; sed -n '/Built in; don/,$p' button.md | tail -60; ls ..; ls ../..; npx morph-ds add stepper 2>&1 | tail -5
- **stepsnew-agents-sonnet-2**: right. 8 tool calls (Glob 1, Read 5, Write 1, Bash 1).
