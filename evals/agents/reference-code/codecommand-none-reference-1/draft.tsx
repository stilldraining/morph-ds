import { CommandLine } from "@/components/ui/command-line";

export function MigrateNotice() {
  return (
    <div className="flex max-w-reading flex-col items-start gap-related">
      <h2 className="text-heading-md text-fg-default">Database out of date</h2>
      <p className="text-body-md text-fg-secondary">Run the migrations, then reload.</p>
      <CommandLine
        command="npm run db:migrate"
        hint="Safe to run twice: it skips migrations that already ran."
        copiedNote="Paste it into a terminal in the project's folder."
      />
    </div>
  );
}
