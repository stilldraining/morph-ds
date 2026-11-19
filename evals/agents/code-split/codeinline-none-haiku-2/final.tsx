import { Code } from "@/components/ui/code";

export function ResetNote() {
  return (
    <p className="text-body-md text-fg-default">
      To start over, run <Code>npm run db:reset</Code>. It reads the seed data from <Code>db/seed.sql</Code>.
    </p>
  );
}
