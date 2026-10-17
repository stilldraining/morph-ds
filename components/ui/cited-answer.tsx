"use client";

import * as React from "react";

import { InlineCitation, type SourceCitation } from "@/components/ui/inline-citation";
import { cn } from "@/lib/cn";

export type { SourceCitation };

export interface CitedAnswerProps extends Omit<React.ComponentProps<"article">, "children" | "content"> {
  /** Answer text. "[1]"-style markers become citation badges; blank lines split paragraphs. */
  content: string;
  citations: SourceCitation[];
  onCitationClick?: (citation: SourceCitation) => void;
  sourcesLabel?: string;
}

const MARKER = /\[(\d+)\]/g;

export function CitedAnswer({
  content,
  citations,
  onCitationClick,
  sourcesLabel = "Sources",
  className,
  ...props
}: CitedAnswerProps) {
  const baseId = React.useId();
  const sourcesHeadingId = `${baseId}-sources`;
  const sourceId = (id: number) => `${baseId}-source-${id}`;

  const byId = React.useMemo(() => new Map(citations.map((c) => [c.id, c])), [citations]);
  const paragraphs = React.useMemo(() => content.split(/\n{2,}/).filter(Boolean), [content]);

  function renderParagraph(text: string, key: number) {
    const parts: React.ReactNode[] = [];
    let last = 0;
    for (const match of text.matchAll(MARKER)) {
      const citation = byId.get(Number(match[1]));
      if (!citation) continue; // Unknown markers stay as plain text.
      parts.push(text.slice(last, match.index));
      parts.push(
        <InlineCitation
          key={`${key}-${match.index}`}
          index={citation.id}
          citation={citation}
          describedById={sourceId(citation.id)}
          onOpen={onCitationClick}
        />
      );
      last = match.index + match[0].length;
    }
    parts.push(text.slice(last));
    return (
      <p key={key} className="whitespace-pre-line">
        {parts}
      </p>
    );
  }

  return (
    <article className={cn("space-y-4 text-sm text-foreground-primary", className)} {...props}>
      <div className="space-y-3 leading-relaxed">{paragraphs.map(renderParagraph)}</div>

      {citations.length > 0 && (
        <section aria-labelledby={sourcesHeadingId} className="border-t border-surface-3 pt-3">
          <h3 id={sourcesHeadingId} className="mb-2 text-caption text-foreground-secondary">
            {sourcesLabel}
          </h3>
          <ol className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {citations.map((cite) => (
              <li key={cite.id} id={sourceId(cite.id)}>
                <a
                  href={cite.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onCitationClick?.(cite)}
                  className="block h-full rounded border border-surface-2 p-2 transition-elevation hover:bg-surface-2 active:bg-surface-3 focus-visible:outline-2 focus-visible:outline-interactive-focus"
                >
                  <span className="block truncate text-xs font-semibold">
                    [{cite.id}] {cite.title}
                  </span>
                  {cite.author && <span className="block text-[11px] text-foreground-secondary">{cite.author}</span>}
                  <span className="mt-0.5 line-clamp-2 block text-[11px] text-foreground-secondary">{cite.snippet}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ol>
        </section>
      )}
    </article>
  );
}
