/**
 * The MCP server's setup, as Claude Code's .mcp.json and Cursor's mcp.json take it: morph-ds
 * serves the guides, the catalogue and the check to the AI tool (npx morph-ds mcp). One copy, for
 * the pages' AI menu (Connect over MCP) and the Using with AI page.
 */
export const mcpSetup = JSON.stringify({ mcpServers: { "morph-ds": { command: "npx", args: ["morph-ds", "mcp"] } } }, null, 2);

/** The same server added from Claude Code's command line, for this project only. */
export const claudeMcpAdd = "claude mcp add --scope project morph-ds -- npx morph-ds mcp";
