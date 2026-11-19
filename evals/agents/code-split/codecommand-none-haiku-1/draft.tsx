import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { CommandLine } from "@/components/ui/command-line";

/**
 * Shown when the database is behind the app: says so, and gives the migrate command to copy.
 * Hovering the command says it's safe to run twice.
 */
export function MigrateNotice() {
  return (
    <Card role="alert">
      <CardTitle as="h2">Database out of date</CardTitle>
      <CardDescription>Run the migrations, then reload.</CardDescription>
      <CommandLine
        command="npm run db:migrate"
        hint="Safe to run twice: it only applies the migrations that haven't run yet."
        copiedNote="Paste it into your project's terminal."
      />
    </Card>
  );
}
