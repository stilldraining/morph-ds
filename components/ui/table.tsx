// morph-ds table 2338525d. Its guide is table.md, beside this file: read it before using or changing this component.
"use client";

import * as React from "react";

import { cn } from "@/lib/cn";

/** Which part of the table a header cell is in, so it can say which way it labels. */
const Section = React.createContext<"head" | "body">("body");

export type TableStack = "form" | "4xl";

/** How the table stacks, if it does, and its column names for the stacked rows. */
const StackContext = React.createContext<{ stack?: TableStack; labels: string[] }>({ labels: [] });
/** A cell's column, counted from 0, set by its row. */
const ColumnContext = React.createContext(0);

/*
 * The stacked form, by the width of the table's own space (its container, named table),
 * not the screen's: a table in a narrow panel stacks on a wide screen too. Tailwind needs
 * each class written out, so each width has its own list.
 */
const stacked = {
  form: {
    table: "@max-form/table:block @max-form/table:min-w-0",
    head: "@max-form/table:sr-only",
    body: "@max-form/table:block",
    row: "@max-form/table:flex @max-form/table:flex-col @max-form/table:gap-2 @max-form/table:px-4 @max-form/table:py-3",
    rowHead: "@max-form/table:p-0",
    cell: "@max-form/table:flex @max-form/table:items-baseline @max-form/table:p-0",
    label: "hidden @max-form/table:block",
    value: "contents @max-form/table:flex @max-form/table:min-w-0 @max-form/table:flex-1 @max-form/table:flex-col @max-form/table:items-start",
    text: "@max-form/table:block @max-form/table:p-0 @max-form/table:[th+&]:-mt-1 @max-form/table:[[data-stacked=label]~&]:mt-1",
    hide: "@max-form/table:hidden",
  },
  "4xl": {
    table: "@max-4xl/table:block @max-4xl/table:min-w-0",
    head: "@max-4xl/table:sr-only",
    body: "@max-4xl/table:block",
    row: "@max-4xl/table:flex @max-4xl/table:flex-col @max-4xl/table:gap-2 @max-4xl/table:px-4 @max-4xl/table:py-3",
    rowHead: "@max-4xl/table:p-0",
    cell: "@max-4xl/table:flex @max-4xl/table:items-baseline @max-4xl/table:p-0",
    label: "hidden @max-4xl/table:block",
    value: "contents @max-4xl/table:flex @max-4xl/table:min-w-0 @max-4xl/table:flex-1 @max-4xl/table:flex-col @max-4xl/table:items-start",
    text: "@max-4xl/table:block @max-4xl/table:p-0 @max-4xl/table:[th+&]:-mt-1 @max-4xl/table:[[data-stacked=label]~&]:mt-1",
    hide: "@max-4xl/table:hidden",
  },
} as const;

/** The text of a node: what a header cell says. */
function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

/** The cells of a row element, as elements: what a row's children hold. */
function cellsOf(row: React.ReactElement<{ children?: React.ReactNode }>) {
  return React.Children.toArray(row.props.children).filter(React.isValidElement);
}

/**
 * The column names: what the cells of the TableHeader written inside the Table say. Read
 * from the elements, so rendering stays pure. Rendered from a server component, the parts
 * arrive as lazy references rather than the functions themselves, so the header is found
 * by its shape too: the first part holding a single row of cells (a caption holds text, a
 * body its rows).
 */
function labelsOf(children: React.ReactNode): string[] {
  for (const child of React.Children.toArray(children)) {
    if (!React.isValidElement<{ children?: React.ReactNode }>(child) || typeof child.type === "string") continue;
    if (child.type === React.Fragment) {
      const inner = labelsOf(child.props.children);
      if (inner.length) return inner;
      continue;
    }
    const rows = React.Children.toArray(child.props.children).filter(React.isValidElement) as React.ReactElement<{ children?: React.ReactNode }>[];
    const header = child.type === TableHeader || (rows.length === 1 && cellsOf(rows[0]).length > 0);
    if (header && rows[0]) return cellsOf(rows[0]).map((cell) => textOf((cell as React.ReactElement<{ children?: React.ReactNode }>).props.children));
  }
  return [];
}

export type TableProps = React.ComponentProps<"table"> & {
  /**
   * Where the rows stack, by the width of the table's space: below "form" (480, where it
   * would start to scroll) or "4xl" (896, for a long prose column). Stacked, each row is a
   * block in the same frame: its header cell leads, other cells sit beside their column's
   * name, and text cells read below. Left out, it never stacks and scrolls sideways instead.
   */
  stack?: TableStack;
};

/**
 * Rows of facts to read across. A hairline frame with the header on a faint band.
 * It never squeezes below the form width (480px); in a narrower space it scrolls
 * sideways inside its frame, or stacks its rows (stack). Every table has a name: a
 * TableCaption or an aria-label (rule 19). Rows don't respond to the pointer: this is a
 * table for reading. Cells in a row share their first line's baseline, so code, keys and
 * text read level.
 */
export function Table({ stack, className, children, ...props }: TableProps) {
  const labels = stack ? labelsOf(children) : [];
  return (
    <StackContext.Provider value={{ stack, labels }}>
      <div className={cn("overflow-x-auto rounded-card border border-line-subtle", stack && "@container/table")}>
        {/* Stacked, the table's parts lose their table display, and with it, in some screen
            readers, their table roles: so they say them. */}
        <table
          role={stack ? "table" : undefined}
          className={cn("w-full min-w-form border-collapse text-body-sm", stack && stacked[stack].table, className)}
          {...props}
        >
          {children}
        </table>
      </div>
    </StackContext.Provider>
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
  const { stack } = React.useContext(StackContext);
  return (
    <Section.Provider value="head">
      <thead role={stack ? "rowgroup" : undefined} className={cn("bg-lift", stack && stacked[stack].head, className)} {...props} />
    </Section.Provider>
  );
}

export function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  const { stack } = React.useContext(StackContext);
  return (
    <Section.Provider value="body">
      <tbody role={stack ? "rowgroup" : undefined} className={cn(stack && stacked[stack].body, className)} {...props} />
    </Section.Provider>
  );
}

/** A row. Body rows are divided by a hairline; the header row sits on its band. */
export function TableRow({ className, children, ...props }: React.ComponentProps<"tr">) {
  const section = React.useContext(Section);
  const { stack } = React.useContext(StackContext);
  // Stacked, each cell learns its column, to show the column's name beside it.
  return (
    <tr
      role={stack ? "row" : undefined}
      className={cn(section === "body" && "border-t border-line-subtle first:border-t-0", stack && section === "body" && stacked[stack].row, className)}
      {...props}
    >
      {stack
        ? React.Children.toArray(children)
            .filter(React.isValidElement)
            .map((cell, column) => (
              <ColumnContext.Provider key={cell.key ?? column} value={column}>
                {cell}
              </ColumnContext.Provider>
            ))
        : children}
    </tr>
  );
}

/**
 * A header cell. In the header it labels its column; at the start of a body row it
 * labels its row, and leads the row when stacked. Labels use secondary text: tertiary
 * drops below 4.5:1 on the band.
 */
export function TableHead({ className, scope, ...props }: React.ComponentProps<"th">) {
  const section = React.useContext(Section);
  const { stack } = React.useContext(StackContext);
  const isColumn = section === "head";
  return (
    <th
      scope={scope ?? (isColumn ? "col" : "row")}
      role={stack ? (isColumn ? "columnheader" : "rowheader") : undefined}
      className={cn(
        "px-4 text-left align-baseline",
        isColumn ? "py-2 text-label-sm whitespace-nowrap text-fg-secondary" : "py-3 text-body-sm text-fg-default",
        stack && !isColumn && stacked[stack].rowHead,
        className,
      )}
      {...props}
    />
  );
}

export type TableCellProps = React.ComponentProps<"td"> & {
  /**
   * In a stacked table: "label" (the default) sits beside its column's name, "text" reads
   * below the row's facts without one (a description), "hide" is left out (a dash, or what
   * the row already says).
   */
  stacked?: "label" | "text" | "hide";
  /**
   * In a stacked table: the column's name beside the cell. Read from the TableHeader
   * written inside the Table; give it when the header is built elsewhere.
   */
  label?: string;
};

export function TableCell({ stacked: as = "label", label, className, children, ...props }: TableCellProps) {
  const { stack, labels } = React.useContext(StackContext);
  const column = React.useContext(ColumnContext);
  if (!stack)
    return (
      <td className={cn("px-4 py-3 align-baseline", className)} {...props}>
        {children}
      </td>
    );
  const s = stacked[stack];
  const name = label ?? labels[column];
  return (
    <td
      role="cell"
      data-stacked={as}
      className={cn("px-4 py-3 align-baseline", as === "label" && s.cell, as === "text" && s.text, as === "hide" && s.hide, className)}
      {...props}
    >
      {as === "label" ? (
        <>
          {/* The column's name, shown only when stacked; the header already names it for screen readers.
              80px with a gap before the value, so a long name wraps rather than running into it. */}
          <span aria-hidden="true" className={cn("w-20 shrink-0 pr-2 text-label-sm text-fg-tertiary", s.label)}>
            {name}
          </span>
          <span className={s.value}>{children}</span>
        </>
      ) : (
        children
      )}
    </td>
  );
}
