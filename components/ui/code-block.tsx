// morph-ds code-block 71ea2477. Its guide is code-block.md, beside this file: read it before using or changing this component.
import { transformerMetaHighlight, transformerNotationDiff } from "@shikijs/transformers";
import { createCssVariablesTheme, createHighlighter, type BundledLanguage, type Highlighter } from "shiki";

import { cn } from "@/lib/cn";
import { CodeBlockFrame, type PackageManager } from "@/components/ui/code-block-frame";

/*
 * Shiki colours code on the server, so no highlighting code reaches the browser. Its
 * CSS-variables theme leaves every colour to the system's --code-* tokens (the
 * code-body utility maps them). One highlighter for the server, languages loaded as
 * they're first asked for.
 */
const theme = createCssVariablesTheme({ name: "system", variablePrefix: "--shiki-", fontStyle: true });
let highlighter: Promise<Highlighter> | null = null;

/**
 * Colours code with the system's syntax tokens and returns the HTML. Lines listed in
 * `lines` (from 1) are highlighted; in the code, // [!code ++] and // [!code --] mark
 * added and removed lines.
 */
export async function highlight(code: string, lang = "tsx", lines: readonly number[] = []) {
  highlighter ??= createHighlighter({ themes: [theme], langs: [] });
  const shiki = await highlighter;
  if (!shiki.getLoadedLanguages().includes(lang)) await shiki.loadLanguage(lang as BundledLanguage);
  return shiki.codeToHtml(code, {
    lang,
    theme: "system",
    transformers: [transformerNotationDiff(), transformerMetaHighlight()],
    meta: lines.length ? { __raw: `{${lines.join(",")}}` } : undefined,
  });
}

type Common = {
  /** Long code shows this many lines, fading at the foot, with "Show all". false shows it all. */
  peek?: number | false;
  /** Numbers each line, in tertiary text. */
  lineNumbers?: boolean;
  /** Under a preview, on its solid surface: no header, folded to 128px with "View code" in the middle. */
  attached?: boolean;
  className?: string;
};

export type CodeBlockProps =
  | (Common & {
      /** The code to show, as plain text. It is highlighted for you. */
      code: string;
      /** A Shiki language: "tsx" (default), "ts", "css", "bash", "json"... */
      lang?: string;
      /** The file name in the header; the language when left out. */
      title?: string;
      /** Lines to highlight, from 1. */
      highlight?: readonly number[];
      commands?: never;
    })
  | (Common & {
      /** Install commands, one per package manager; the header switches between them and remembers the choice. */
      commands: Record<PackageManager, string>;
      code?: never;
      lang?: never;
      title?: never;
      highlight?: never;
    });

/**
 * Code people read and copy, coloured on the server. A see-through lift card with a
 * header (file name, copy), long code folded to a peek with "Show all" at its foot, and
 * install commands that switch between package managers. attached puts it under a
 * preview instead. A server component.
 */
export async function CodeBlock(props: CodeBlockProps) {
  const { peek, lineNumbers, attached, className } = props;
  if (props.commands) {
    const entries = await Promise.all(
      (Object.entries(props.commands) as [PackageManager, string][]).map(async ([manager, command]) => [manager, { html: await highlight(command, "bash"), text: command }] as const),
    );
    return <CodeBlockFrame title="Terminal" commands={Object.fromEntries(entries) as Record<PackageManager, { html: string; text: string }>} className={className} />;
  }
  const lang = props.lang ?? "tsx";
  const html = await highlight(props.code, lang, props.highlight);
  return <CodeBlockFrame title={props.title ?? lang} html={html} text={props.code} peek={peek} lineNumbers={lineNumbers} attached={attached} className={className} />;
}

const codeTones = { default: "text-fg-default", brand: "text-fg-brand", secondary: "text-fg-secondary" } as const;

/**
 * A piece of code as a lozenge: a command, a file name, a prop, a type or a value. Kbd's
 * shape: a quiet fill, 4px corners, 20px high. Code too long for its space wraps inside
 * the one lozenge. In a sentence, keep it to one per line: lozenges on stacked lines
 * touch, so list several as a row of lozenges instead.
 */
export function Code({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  /** default for code in text; brand for types and values in an API table; secondary for a default value. */
  tone?: keyof typeof codeTones;
  className?: string;
}) {
  return <code className={cn("inline-flex max-w-full rounded-inline bg-lift-hover px-1.5 py-0.5 text-code-sm break-words", codeTones[tone], className)}>{children}</code>;
}
