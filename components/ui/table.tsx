// morph-ds table 2c25623a. Its guide is table.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";

import { cn } from "@/lib/cn";

/** Which part of the table a header cell is in, so it can say which way it labels. */
const Section = React.createContext<"head" | "body">("body");

export type TableProps = React.ComponentProps<"table">;

/**
 * Rows of facts to read across. A hairline frame with the header on a faint band.
 * It never squeezes below the form width (480px); in a narrower space it scrolls
 * sideways inside its frame. Every table has a name: a TableCaption or an aria-label
 * (rule 19). Rows don't respond to the pointer: this is a table for reading. Cells in
 * a row share their first line's baseline, so code, keys and text read level.
 */
export function Table({ className, ...props }: TableProps) {
  return (
    <div className="overflow-x-auto rounded-card border border-line-subtle">
      <table className={cn("w-full min-w-form border-collapse text-body-sm", className)} {...props} />
    </div>
  );
}

export type TableCaptionProps = React.ComponentProps<"caption"> & {
  /** Read by screen readers only, when a heading above already names the table. */
  hidden?: boolean;
};

/** The table's name. Shown above it, in tertiary text, unless hidden. */
export function TableCaption({ hidden = false, className, ...props }: TableCaptionProps) {
  return <caption className={cn(hidden ? "sr-only" : "px-4 pt-3 text-left text-caption text-fg-tertiary", className)} {...props} />;
}

export function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <Section.Provider value="head">
      <thead className={cn("bg-lift", className)} {...props} />
    </Section.Provider>
  );
}

export function TableBody(props: React.ComponentProps<"tbody">) {
  return (
    <Section.Provider value="body">
      <tbody {...props} />
    </Section.Provider>
  );
}

/** A row. Body rows are divided by a hairline; the header row sits on its band. */
export function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  const section = React.useContext(Section);
  return <tr className={cn(section === "body" && "border-t border-line-subtle first:border-t-0", className)} {...props} />;
}

/**
 * A header cell. In the header it labels its column; at the start of a body row it
 * labels its row. Labels use secondary text: tertiary drops below 4.5:1 on the band.
 */
export function TableHead({ className, scope, ...props }: React.ComponentProps<"th">) {
  const section = React.useContext(Section);
  const isColumn = section === "head";
  return (
    <th
      scope={scope ?? (isColumn ? "col" : "row")}
      className={cn(
        "px-4 text-left align-baseline",
        isColumn ? "py-2 text-label-sm whitespace-nowrap text-fg-secondary" : "py-3 text-body-sm text-fg-default",
        className,
      )}
      {...props}
    />
  );
}

export function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return <td className={cn("px-4 py-3 align-baseline", className)} {...props} />;
}
