import { transformerMetaHighlight, transformerNotationDiff } from "@shikijs/transformers";
import { createCssVariablesTheme, createHighlighter, type BundledLanguage, type Highlighter } from "shiki";

/*
 * Shiki colours code on the server, so no highlighting code reaches the browser. Its
 * CSS-variables theme leaves every colour to the system's --code-* tokens (the code-body
 * utility maps them). One highlighter for the server, languages loaded as they're first
 * asked for. Used by CodeBlock and InstallCommand.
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
