import { CommandLine } from "@/components/ui/command-line";

/** Shown when the database is behind the app: what to run, and to reload after. */
export function MigrateNotice() {
  return (
    <section className="flex max-w-reading flex-col items-start gap-related">
      <h2 className="text-heading-md text-fg-default">Database out of date</h2>
      <p className="text-body-md text-fg-secondary">Run the migrations, then reload.</p>
      <CommandLine
        command="npm run db:migrate"
        hint="Brings the database up to this version. Safe to run twice."
        copiedNote="Paste it into a terminal in the project's folder."
      />
    </section>
  );
}
