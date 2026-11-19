// morph-ds code e6184142. Its guide is code.md, beside this file: read it before using or changing this component.
import { cn } from "@/lib/cn";

const tones = { default: "text-fg-default", brand: "text-fg-brand", secondary: "text-fg-secondary" } as const;

export type CodeProps = {
  /** The code: a command, a file name, a prop, a type or a value. */
  children: React.ReactNode;
  /** default for code in text; brand for types and values in an API table; secondary for a default value. */
  tone?: keyof typeof tones;
  className?: string;
};

/**
 * A piece of code as a lozenge: a command, a file name, a prop, a type or a value. Kbd's shape:
 * a quiet fill, 4px corners, 20px high. Code too long for its space wraps inside the one
 * lozenge. In a sentence, keep it to one per line: lozenges on stacked lines touch, so list
 * several as a row of lozenges instead.
 */
export function Code({ children, tone = "default", className }: CodeProps) {
  return (
    <code className={cn("inline-flex max-w-full rounded-inline bg-lift-hover px-1.5 py-0.5 text-code-sm break-words", tones[tone], className)}>{children}</code>
  );
}
