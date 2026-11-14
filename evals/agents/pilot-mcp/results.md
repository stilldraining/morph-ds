# Agent tests: pilot-mcp

Run 2026-11-06 20:22 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## haiku (claude-haiku-5-5)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| agents+mcp: The guides, the note, and morph-ds's MCP server | 4 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 50% | 0% | 25% | – | 100% | 100% | $0.01 | 33s |
| mcp: The guides and morph-ds's MCP server, without the note | 4 | 100% | 75% | 100% | 100% | 0.0 | 100% | 0.0 | 100% | 75% | 25% | 0% | – | 100% | 100% | $0.01 | 32s |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| sheetnew × agents+mcp | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 0% | 0% | – | 100% | 100% | $0.02 | 30s |
| sheetnew × mcp | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | 100% | 100% | 100% | 0% | – | 100% | 100% | $0.02 | 38s |
| menunew × agents+mcp | 1 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 0% | 0% | 0% | – | 100% | 100% | $0.02 | 55s |
| menunew × mcp | 1 | 100% | 0% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | 100% | 100% | 0% | 0% | – | 100% | 100% | $0.02 | 44s |
| tablenew × agents+mcp | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | 100% | – | 100% | 100% | $0.01 | 25s |
| tablenew × mcp | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | 100% | 100% | 0% | 0% | – | 100% | 100% | $0.01 | 29s |
| datenew × agents+mcp | 1 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 0% | 0% | 0% | – | 100% | – | $0.01 | 22s |
| datenew × mcp | 1 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | 100% | 0% | 0% | 0% | – | 100% | – | $0.00 | 17s |

## Every run

- **sheetnew-agents+mcp-haiku-1**: 8 tool calls (mcp__morph-ds__project_info 1, mcp__morph-ds__find_components 1, mcp__morph-ds__get_guides 1, mcp__morph-ds__add_command 1, Bash 2, Write 1, mcp__morph-ds__check 1).
  - Used morph-ds's MCP: project_info {}; find_components {"query":"side panel drawer form edit"}; get_guides {"names":["sheet","button","field","input"]}; add_command {"names":["sheet"]}; check {"paths":["components/edit-customer.tsx"]}
  - Ran: cd "C:\Users\Jack\AppData\Local\Temp\morph-ds-agent-eval\runs\sheetnew-agents+mcp-haiku-1" && npx morph-ds add sheet 2>&1; echo "exit=$?"; ls components components/ui lib 2>&1
- **sheetnew-mcp-haiku-1**: 10 tool calls (mcp__morph-ds__project_info 1, mcp__morph-ds__find_components 1, mcp__morph-ds__get_guides 1, mcp__morph-ds__add_command 1, Bash 4, Write 1, mcp__morph-ds__check 1).
  - Used morph-ds's MCP: project_info {}; find_components {"query":"side panel sheet drawer edit form"}; get_guides {"names":["sheet","field","input","button"]}; add_command {"names":["sheet"]}; check {"paths":["components/edit-customer.tsx"]}
  - Ran: cd "C:/Users/Jack/AppData/Local/Temp/morph-ds-agent-eval/runs/sheetnew-mcp-haiku-1" && npx morph-ds add sheet
- **menunew-mcp-haiku-1**: 12 tool calls (mcp__morph-ds__project_info 1, mcp__morph-ds__find_components 1, mcp__morph-ds__add_command 1, mcp__morph-ds__get_guides 1, Bash 1, Grep 3, Read 1, Write 1, Edit 1, mcp__morph-ds__check 1).
  - Used morph-ds's MCP: project_info {}; find_components {"query":"dropdown menu with submenu, checkbox items, radio group, separator, and destructive item"}; add_command {"names":["menu"]}; get_guides {"names":["menu","button"]}; check {"paths":["components/file-actions.tsx"]}
  - Ran: npx morph-ds add dropdown-menu
- **menunew-agents+mcp-haiku-1**: 13 tool calls (mcp__morph-ds__project_info 1, mcp__morph-ds__find_components 2, mcp__morph-ds__add_command 1, mcp__morph-ds__get_guides 1, Bash 2, Grep 2, Glob 1, Read 1, Write 1, mcp__morph-ds__check 1).
  - Used morph-ds's MCP: project_info {}; find_components {"query":"dropdown menu actions"}; find_components {}; add_command {"names":["menu"]}; get_guides {"names":["menu","button","kbd"]}; check {"paths":["components/file-actions.tsx"]}
  - Ran: npx morph-ds add dropdown-menu
- **tablenew-agents+mcp-haiku-1**: 9 tool calls (mcp__morph-ds__project_info 1, mcp__morph-ds__find_components 1, mcp__morph-ds__get_guides 1, mcp__morph-ds__add_command 1, Bash 2, Read 1, Write 1, mcp__morph-ds__check 1).
  - Used morph-ds's MCP: project_info {}; find_components {"query":"table"}; get_guides {"names":["table"]}; add_command {"names":["table"]}; check {"paths":["components/recent-invoices.tsx"]}
  - Ran: npx morph-ds add table
- **datenew-agents+mcp-haiku-1**: 6 tool calls (mcp__morph-ds__project_info 1, mcp__morph-ds__find_components 1, mcp__morph-ds__get_guides 1, Glob 1, Write 1, mcp__morph-ds__check 1).
  - Used morph-ds's MCP: project_info {}; find_components {"query":"date picker"}; get_guides {"names":["field","input","date picker"]}; check {"paths":["components/due-date.tsx"]}
- **tablenew-mcp-haiku-1**: 8 tool calls (mcp__morph-ds__project_info 1, mcp__morph-ds__find_components 1, mcp__morph-ds__get_guides 1, mcp__morph-ds__add_command 1, Bash 1, Read 1, Write 1, mcp__morph-ds__check 1).
  - Used morph-ds's MCP: project_info {}; find_components {"query":"table"}; get_guides {"names":["table"]}; add_command {"names":["table"]}; check {"paths":["components/recent-invoices.tsx"]}
  - Ran: npx morph-ds add table
- **datenew-mcp-haiku-1**: 5 tool calls (mcp__morph-ds__project_info 1, mcp__morph-ds__find_components 1, mcp__morph-ds__get_guides 1, Write 1, mcp__morph-ds__check 1).
  - Used morph-ds's MCP: project_info {}; find_components {"query":"date picker"}; get_guides {"names":["field","input"]}; check {"paths":["components/due-date.tsx"]}
