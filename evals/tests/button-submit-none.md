You are working in a product's codebase: a TypeScript app built with React 19, Next.js 16 and Tailwind CSS v4. It uses a design system whose components are installed in `components/ui`. Its documentation isn't available to you here.

## Task

Build `NewsletterForm`: a form with an email field labelled "Email" and a Subscribe button.

- Submitting the form calls `onSubscribe(email)`, which returns a promise. While it's pending, the button shows it's busy.
- If it fails, the button can be used again.

The system has no text field component yet, so use a plain `<input>` styled with the system's tokens. Export it as `export function NewsletterForm(props: { onSubscribe: (email: string) => Promise<void> })`.

## How to answer

Write the complete file `components/newsletter-form.tsx`. Reply with that file in one ```tsx code block. Don't ask questions: where something is unclear, decide, and say what you decided in a one-line comment in the code. Use only what the app already has: react, next, lucide-react, motion, and the design system (`@/components/ui/...`, with `cn` from `@/lib/cn`).
