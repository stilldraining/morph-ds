import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { CommandLine } from "@/components/ui/command-line";

/** Shown when the database is behind the app: what to run, and that running it again is harmless. */
export function MigrateNotice() {
  return (
    <Card className="items-start gap-2">
      <CardTitle as="h2">Database out of date</CardTitle>
      <CardDescription>Run the migrations, then reload.</CardDescription>
      <CommandLine command="npm run db:migrate" hint="Safe to run twice: migrations already applied are skipped." copiedNote="Paste it into your project's terminal." />
    </Card>
  );
}
