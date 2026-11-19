import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { CommandLine } from "@/components/ui/command-line";

/** Shown when the database is behind the app: the migrate command to paste into a terminal. */
export function MigrateNotice() {
  return (
    <Card className="max-w-reading gap-group">
      <div className="flex flex-col gap-1">
        <CardTitle as="h2">Database out of date</CardTitle>
        <CardDescription>Run the migrations, then reload.</CardDescription>
      </div>
      <CommandLine
        className="self-start"
        command="npm run db:migrate"
        hint="Brings the database up to this version. Safe to run twice."
        copiedNote="Paste it into a terminal in the project's folder."
      />
    </Card>
  );
}
