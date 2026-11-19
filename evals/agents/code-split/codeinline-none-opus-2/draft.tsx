import { Code } from "@/components/ui/code";

export function ResetNote() {
  return (
    <p className="max-w-reading text-body-md text-fg-secondary">
      To start over, run <Code>npm run db:reset</Code>. It reads the seed data from <Code>db/seed.sql</Code>.
    </p>
  );
}
