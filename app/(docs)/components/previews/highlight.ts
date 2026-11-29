import type { Token } from "./types";

/*
 * Code as the Code block draws it: Shiki's structure, coloured by the same --code-* tokens,
 * without shipping Shiki to the browser. For the stage's own code, and for code a preview shows.
 */
const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The lines as Shiki's HTML: a span per line, a coloured span per token. */
export function toHtml(lines: Token[][]) {
  const body = lines
    .map(
      (line) =>
        `<span class="line">${line.map(([text, kind]) => (kind === "plain" ? escape(text) : `<span style="color:var(--shiki-token-${kind})">${escape(text)}</span>`)).join("")}</span>`,
    )
    .join("\n");
  return `<pre class="shiki system" tabindex="0"><code>${body}</code></pre>`;
}

/** The lines as plain text, to copy. */
export const toText = (lines: Token[][]) => lines.map((line) => line.map(([text]) => text).join("")).join("\n");
