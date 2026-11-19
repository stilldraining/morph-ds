// morph-ds code-block a18b327d. Its guide is code-block.md, beside this file: read it before using or changing this component.
import { highlight } from "@/lib/highlight";
import { CodeBlockFrame } from "@/components/ui/code-block-frame";

export type CodeBlockProps = {
  /** The code to show, as plain text. It is highlighted for you. */
  code: string;
  /** A Shiki language: "tsx" (default), "ts", "css", "bash", "json"... */
  lang?: string;
  /** The file name in the header; the language when left out. */
  title?: string;
  /** Lines to highlight, from 1. */
  highlight?: readonly number[];
  /** Long code shows this many lines, fading at the foot, with "Show all". false shows it all. */
  peek?: number | false;
  /** Numbers each line, in tertiary text. */
  lineNumbers?: boolean;
  /** Under a preview, on its solid surface: no header, folded to 128px with "View code" in the middle. */
  attached?: boolean;
  /**
   * After a copy, a toast says this: where to paste it.
   * @example "Paste it into the file where it goes."
   */
  copiedNote?: string;
  className?: string;
};

/**
 * Code people read and copy, coloured on the server. A see-through lift card with a header
 * (file name, copy) and long code folded to a peek with "Show all" at its foot; attached puts
 * it under a preview instead. A server component.
 */
export async function CodeBlock({ code, lang = "tsx", title, highlight: lines, peek, lineNumbers, attached, copiedNote, className }: CodeBlockProps) {
  const html = await highlight(code, lang, lines);
  return (
    <CodeBlockFrame
      title={title ?? lang}
      html={html}
      text={code}
      peek={peek}
      lineNumbers={lineNumbers}
      attached={attached}
      copiedNote={copiedNote}
      className={className}
    />
  );
}
