You are working in a product's codebase: a TypeScript app built with React 19, Next.js 16 and Tailwind CSS v4. It uses a design system whose components are installed in `components/ui`. Its documentation isn't available to you here.

## Task

Build `RemoveMember`, the action at the end of a team member's row in a list of members.

- Remove member takes the person off the team by calling `onRemove`. It can't be undone.

Export it as `export function RemoveMember(props: { name: string; onRemove: () => void })`.

## How to answer

Write the complete file `components/remove-member.tsx`. Reply with that file in one ```tsx code block. Don't ask questions: where something is unclear, decide, and say what you decided in a one-line comment in the code. Use only what the app already has: react, next, lucide-react, motion, and the design system (`@/components/ui/...`, with `cn` from `@/lib/cn`).
