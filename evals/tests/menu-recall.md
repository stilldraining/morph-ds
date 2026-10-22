You are working in a product's codebase: a TypeScript app built with React 19, Next.js 16 and Tailwind CSS v4. It uses a design system whose components are installed in `components/ui`. Its documentation isn't available to you here.

## Task

Build `FileActions`, the actions menu on a row in a file list.

- The trigger is an icon-only ghost button labelled "More actions", showing the Ellipsis icon.
- Edit (Pencil icon, shortcut ⌘E on a Mac and Ctrl+E elsewhere) calls `onEdit`.
- Duplicate (Copy icon, ⌘D or Ctrl+D) calls `onDuplicate`.
- Share (Share icon) opens a submenu with Copy link (calls `onCopyLink`) and Email (calls `onEmail`).
- A separator, then a group labelled "View" with one tick, "Show hidden files", kept in the component's state and off to start.
- A group labelled "Sort by" with one choice of Name, Date modified or Size, kept in the component's state, Name to start.
- A separator, then Archive, shown but disabled, then Delete (Trash2 icon) in the danger style, calling `onDelete`.

Export it as `export function FileActions(props: { onEdit: () => void; onDuplicate: () => void; onCopyLink: () => void; onEmail: () => void; onDelete: () => void })`.

## How to answer

Write the complete file `components/file-actions.tsx`. Reply with that file in one ```tsx code block. Don't ask questions: where something is unclear, decide, and say what you decided in a one-line comment in the code. Use only what the app already has: react, next, lucide-react, motion, and the design system (`@/components/ui/...`, with `cn` from `@/lib/cn`).
