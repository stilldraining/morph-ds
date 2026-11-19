import { Code } from "@/components/ui/code";

/** A short note on how to start over: the reset command, and where its seed data comes from. */
export function ResetNote() {
  return (
    <p>
      To start over, run <Code>npm run db:reset</Code>. It rebuilds the database and reads the seed data from <Code>db/seed.sql</Code>.
    </p>
  );
}
