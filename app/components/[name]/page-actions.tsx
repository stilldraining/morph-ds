"use client";

import { ChevronDown, Copy, FileText, Plug, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";
import { installCommand } from "@/lib/install";

/**
 * The MCP server's setup, as Claude Code's .mcp.json and Cursor's mcp.json take it: morph-ds
 * serves the guides, the catalogue and the check to the AI tool (npx morph-ds mcp).
 */
const mcpSetup = JSON.stringify({ mcpServers: { "morph-ds": { command: "npx", args: ["morph-ds", "mcp"] } } }, null, 2);

/** Copies, then says what to do with it. The note matters more than the tick: people copy to paste somewhere. */
async function copy(text: string, title: string, description: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast(title, { description });
  } catch {
    toast.error("Couldn't copy", { description: "The browser blocked the clipboard here." });
  }
}

/**
 * Handing the page to an AI: one Copy prompt that works in any tool, with the other ways in
 * its menu. Both copies carry the component's guide (public/guides, generated from its code):
 * the prompt wraps it in what to do, Copy as Markdown is the guide alone.
 */
export function AiHandoff({ name, slug, guide }: { name: string; slug: string; guide: string }) {
  const prompt =
    `Use the ${name} from this project's design system (morph-ds). If the project doesn't have ${slug}.tsx (or .jsx) yet, ` +
    `install it with \`${installCommand(slug)}\`. Its guide follows; where it differs from what you ` +
    `remember, follow the guide.\n\n${guide}`;
  const copyPrompt = () => copy(prompt, "Prompt copied", "Paste it into Claude Code, Codex, Cursor or v0.");
  const copyGuide = () => copy(guide, "Guide copied", "Paste it into your AI tool, or save it beside the component.");
  const copyMcp = () => copy(mcpSetup, "MCP setup copied", "Paste it into .mcp.json in your project (Claude Code), or your tool's MCP settings.");
  return (
    // One control: the prompt, and its menu of other ways in.
    <ButtonGroup label="Hand this to an AI">
      <Button size="sm" icon={<Sparkles />} onClick={copyPrompt}>
        Copy prompt
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button size="sm" icon={<ChevronDown />} label="More ways to hand this to an AI" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem icon={<Sparkles />} description="Install it and use it, with its guide" onSelect={copyPrompt}>
            Copy prompt
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem icon={<Copy />} description={`Everything about the ${name.toLowerCase()}, for an AI`} onSelect={copyGuide}>
            Copy as Markdown
          </DropdownMenuItem>
          <DropdownMenuItem icon={<FileText />} description="The guide as a file, in a new tab" href={`/guides/${slug}.md`} target="_blank">
            View as Markdown
          </DropdownMenuItem>
          <DropdownMenuItem icon={<Plug />} description="Copies the server's setup for your AI tool" onSelect={copyMcp}>
            Connect over MCP
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}
