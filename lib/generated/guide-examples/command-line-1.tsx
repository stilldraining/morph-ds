// Generated from components/ui/command-line.docs.ts by npm run guides:build: example 1, "A command saying what it does and where to paste it". Don't edit.
import { CommandLine } from "@/components/ui/command-line";

export function MigrateHint() {
  return (
    <div className="flex max-w-reading flex-col items-start gap-related">
      <p className="text-body-md text-fg-secondary">Your database is behind this version. Run the migrations, then reload.</p>
      <CommandLine
        command="npm run db:migrate"
        hint="Brings the database up to this version. Safe to run twice."
        copiedNote="Paste it into a terminal in the project's folder."
      />
    </div>
  );
}
