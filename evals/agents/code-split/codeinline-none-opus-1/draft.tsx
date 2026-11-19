import { Code } from "@/components/ui/code";

/** Tells people how to put the database back to its seed data. */
export function ResetNote() {
  return (
    <p className="text-body-md text-fg-secondary">
      To start over, run <Code>npm run db:reset</Code>. It wipes the database and loads the seed data again from <Code>db/seed.sql</Code>.
    </p>
  );
}
