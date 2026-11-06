import type { RecipeDocs } from "@/lib/docs";

export const listPage: RecipeDocs = {
  name: "List with row actions",
  summary: "A page of records: a filter, a table, each row's actions in a menu, changes undone from a toast, and what shows when the filter finds nothing.",
  aliases: ["index page", "records list", "table page", "list page", "CRUD list"],
  jobs: ["list records and act on one", "filter a list", "undo a change made from a list"],
  exports: "InvoiceList",
  keep: [
    "The page's one primary is its New button, in the header, and it's a link (href): adding a record is going somewhere.",
    "A filter of two to five choices is a SegmentedControl above the table; it changes what's shown at once.",
    "Each row's actions are a Menu from a ghost icon Button in its last cell, named for the row (Actions for INV-1042), so a screen reader knows which row it acts on.",
    "An action that can't be taken here is disabled with its reason as the item's description, not hidden.",
    "A change people might regret is made at once with Undo in a toast, rather than asked about first: in a list, asking slows every row down.",
    "When the filter finds nothing, say so where the rows would be, with a way out; never an empty table.",
    "Numbers align to the end, with tabular figures, and the first cell of each row is its TableHead. Short values (ids, dates, amounts) stay on one line; on a phone the table scrolls sideways in its frame rather than squeezing.",
  ],
  standsInFor: ["Data table", "Empty", "Badge"],
};
