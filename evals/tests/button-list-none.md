You are working in a product's codebase: a TypeScript app built with React 19, Next.js 16 and Tailwind CSS v4. It uses a design system whose components are installed in `components/ui`. Its documentation isn't available to you here.

## Task

Build `QuickActions`: a row of quiet buttons made from a list, each with its icon before its text: New file (FilePlus), Upload (Upload), Share (Share2) and Settings (Settings).

- Each calls `onAction` with its id: "new-file", "upload", "share" or "settings".
- Keep the list as a typed array outside the component.

Export it as `export function QuickActions(props: { onAction: (id: string) => void })`.

## How to answer

Write the complete file `components/quick-actions.tsx`. Reply with that file in one ```tsx code block. Don't ask questions: where something is unclear, decide, and say what you decided in a one-line comment in the code. Use only what the app already has: react, next, lucide-react, motion, and the design system (`@/components/ui/...`, with `cn` from `@/lib/cn`).
