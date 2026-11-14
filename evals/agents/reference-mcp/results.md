# Agent tests: reference-mcp

Run 2026-11-06 20:20 by `npm run evals:agents` (`scripts/eval-agents.mjs`; set-ups and jobs in `evals/agents.mjs`). Each run's transcript, files and score are in this folder.

**Right** means it compiles, has no rule problems, passes every task check and carries no habits from other libraries. **Read … first** means before it first wrote the file: the guide and the source of the component the job is about. An edit job's file counts as written once it has changed. Cost is what the API would charge, as Claude Code reports it.

## reference (reference)

| Set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| agents: As morph-ds installs it: the guides, and its note in AGENTS.md | 4 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | – | – | – | – | – | – | 100% | – | – |
| agents+mcp: The guides, the note, and morph-ds's MCP server | 4 | 100% | 100% | 100% | 100% | 0.0 | 100% | 0.0 | – | – | – | – | – | 0% | 100% | – | – |

| Job × set-up | Runs | Wrote the file | Right first draft | Right in the end | Compiled | Rule problems | Task checks | Habits from elsewhere | Read the guide first | Read the component first | Ran tsc | Ran morph-ds check | Used shadcn's tools | Used morph-ds's MCP | Added the component | Cost | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| sheetnew × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – | – | 100% | – | – |
| sheetnew × agents+mcp | 1 | 100% | 100% | 100% | 100% | 0.0 | 6.0/6 | 0.0 | – | – | – | – | – | 0% | 100% | – | – |
| menunew × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | – | – | – | – | – | – | 100% | – | – |
| menunew × agents+mcp | 1 | 100% | 100% | 100% | 100% | 0.0 | 10.0/10 | 0.0 | – | – | – | – | – | 0% | 100% | – | – |
| tablenew × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | – | – | – | – | – | – | 100% | – | – |
| tablenew × agents+mcp | 1 | 100% | 100% | 100% | 100% | 0.0 | 5.0/5 | 0.0 | – | – | – | – | – | 0% | 100% | – | – |
| datenew × agents | 1 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | – | – | – | – | – | – | – | – | – |
| datenew × agents+mcp | 1 | 100% | 100% | 100% | 100% | 0.0 | 4.0/4 | 0.0 | – | – | – | – | – | 0% | – | – | – |

## Every run

- **sheetnew-agents-reference-1**: right. 0 tool calls (none).
- **menunew-agents-reference-1**: right. 0 tool calls (none).
- **sheetnew-agents+mcp-reference-1**: right. 0 tool calls (none).
- **datenew-agents-reference-1**: right. 0 tool calls (none).
- **datenew-agents+mcp-reference-1**: right. 0 tool calls (none).
- **menunew-agents+mcp-reference-1**: right. 0 tool calls (none).
- **tablenew-agents-reference-1**: right. 0 tool calls (none).
- **tablenew-agents+mcp-reference-1**: right. 0 tool calls (none).
