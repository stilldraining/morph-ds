# Agent tests: pilot-mcp-2

Run 2026-11-06 20:23 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## haiku (claude-haiku-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 2 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 100% | 100% | 100% | – | – | 100% | $0.01 | 36s |
| agents+shadcn: The guides and the note, with shadcn's skill and MCP server installed | 2 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 100% | 100% | 100% | 0% | – | 100% | $0.01 | 45s |
| agents+mcp+shadcn: The guides, the note and morph-ds's MCP server, with shadcn's skill and MCP server installed | 2 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 100% | 0% | 100% | 0% | 100% | 100% | $0.01 | 26s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| sheetnew × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | 100% | – | – | 100% | $0.01 | 41s |
| sheetnew × agents+shadcn | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | 100% | 0% | – | 100% | $0.02 | 61s |
| sheetnew × agents+mcp+shadcn | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | 100% | 0% | 100% | 100% | $0.01 | 32s |
| datenew × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | 100% | – | – | – | $0.01 | 31s |
| datenew × agents+shadcn | 1 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 100% | 100% | 0% | – | – | $0.01 | 30s |
| datenew × agents+mcp+shadcn | 1 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 100% | 0% | 100% | 0% | 100% | – | $0.01 | 20s |

## Every run

- **datenew-agents+mcp+shadcn-haiku-1**: 8 tool calls (mcp__morph-ds__project_info 1, mcp__morph-ds__find_components 1, mcp__morph-ds__get_guides 1, Glob 1, Read 2, Write 1, mcp__morph-ds__check 1).
  - Used morph-ds's MCP: project_info {}; find_components {"query":"date picker"}; get_guides {"names":["field","input"]}; check {"paths":["components/due-date.tsx"]}
- **datenew-agents-haiku-1**: right. 9 tool calls (Bash 4, Read 4, Write 1).
- **datenew-agents+shadcn-haiku-1**: right. 7 tool calls (Bash 5, Read 1, Write 1).
- **sheetnew-agents+mcp+shadcn-haiku-1**: 9 tool calls (mcp__morph-ds__project_info 1, mcp__morph-ds__find_components 1, mcp__morph-ds__get_guides 1, mcp__morph-ds__add_command 1, Bash 3, Write 1, mcp__morph-ds__check 1).
  - Used morph-ds's MCP: project_info {}; find_components {"query":"side panel edit form"}; get_guides {"names":["sheet","button","field","input"]}; add_command {"names":["sheet"]}; check {"paths":["components/edit-customer.tsx"]}
  - Ran: npx morph-ds add sheet
- **sheetnew-agents-haiku-1**: 9 tool calls (Glob 1, Bash 7, Write 1).
  - Ran: cd "C:/Users/Jack/AppData/Local/Temp/morph-ds-agent-eval/runs/sheetnew-agents-haiku-1" && npx morph-ds add sheet 2>&1 | tail -30; echo ---; ls components/ui; echo ---SHEETMD---; cat components/ui/shee
- **sheetnew-agents+shadcn-haiku-1**: 13 tool calls (Bash 8, Read 4, Write 1).
  - Ran: cd "C:/Users/Jack/AppData/Local/Temp/morph-ds-agent-eval/runs/sheetnew-agents+shadcn-haiku-1" && npx --no-install morph-ds add sheet 2>&1 | tail -40; echo ----; ls components/ui
