import { Code } from "@/components/ui/code";

export function ResetNote() {
  return (
    <p className="max-w-reading text-body-md text-fg-secondary">
      You can run <Code>npm run db:reset</Code> to start over. It reads the seed data from <Code>db/seed.sql</Code>.
    </p>
  );
}
