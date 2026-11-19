// Generated from components/ui/code.docs.ts by npm run guides:build: example 1, "A sentence naming a command and a file". Don't edit.
import { Code } from "@/components/ui/code";

export function ResetNote() {
  return (
    <p className="max-w-reading text-body-md text-fg-secondary">
      Run <Code>npm run db:reset</Code> to start over. It reads the seed data from <Code>db/seed.sql</Code>.
    </p>
  );
}
