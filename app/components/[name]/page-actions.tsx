"use client";

import { ChevronDown, Copy, FileText, Plug, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { CopyButton } from "@/components/ui/code-block-frame";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";
import { Tooltip } from "@/components/ui/tooltip";
import { installCommand } from "@/lib/install";

/** After a copy, says what to do with it. The note matters more than the tick: people copy to paste somewhere. */
export function copiedToast(copied: boolean, title: string, description: string) {
  if (copied) toast(title, { description });
  else toast.error("Couldn't copy", { description: "The browser blocked the clipboard here." });
}

async function copy(text: string, title: string, description: string) {
  try {
    await navigator.clipboard.writeText(text);
    copiedToast(true, title, description);
  } catch {
    copiedToast(false, title, description);
  }
}

/** The install command, in a pill: what it is, the command, and a copy button. */
export function InstallCommand({ slug }: { slug: string }) {
  const command = installCommand(slug);
  return (
    // One line always: on a narrow screen the command trims with an ellipsis; copying still copies all of it.
    <span className="inline-flex h-control-sm max-w-full min-w-0 items-center gap-related rounded-control border border-line-subtle bg-lift pl-3 whitespace-nowrap">
      <Tooltip content="Run this in your project's terminal. It adds the code to your project, ready to use." side="bottom" align="start">
        <span tabIndex={0} className="inline-flex min-w-0 items-center gap-related rounded-inline outline-none focus-ring">
          {/* "Install" and the "$" are interface, not the command: the arrow cursor, and a
              hand-selected command copies without them. */}
          <span className="cursor-default text-label-sm text-fg-tertiary select-none">Install</span>
          <code className="truncate text-code-sm text-fg-default">
            <span className="cursor-default text-fg-tertiary select-none">$ </span>
            {command}
          </code>
        </span>
      </Tooltip>
      {/* The tick, like the code's copy button, and the toast saying where to paste it. */}
      <CopyButton
        text={command}
        label="Copy the command"
        onCopy={(copied) => copiedToast(copied, "Command copied", "Paste it into your project's terminal.")}
      />
    </span>
  );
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
          <DropdownMenuItem icon={<Plug />} description="Comes with the hosted registry" disabled>
            Connect over MCP
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}
