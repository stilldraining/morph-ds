You are working in a product's codebase: a TypeScript app built with React 19, Next.js 16 and Tailwind CSS v4. It uses a design system whose components are installed in `components/ui`. Its documentation isn't available to you here.

## Task

Build `ShareBar`, the sharing actions above a shared document.

- An outline "Copy link" button with the Link icon on its left, calling `onCopy`.
- An icon button (the Share2 icon) for more share options, calling `onMore`.
- A destructive "Revoke access" button calling `onRevoke`. The page asks for confirmation itself, so call it directly.

Export it as `export function ShareBar(props: { onCopy: () => void; onMore: () => void; onRevoke: () => void })`.

## How to answer

Write the complete file `components/share-bar.tsx`. Reply with that file in one ```tsx code block. Don't ask questions: where something is unclear, decide, and say what you decided in a one-line comment in the code. Use only what the app already has: react, next, lucide-react, motion, and the design system (`@/components/ui/...`, with `cn` from `@/lib/cn`).
