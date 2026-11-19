import { CommandLine } from "@/components/ui/command-line";

/** Shown when the database is behind the app: what to run, and that running it again does no harm. */
export function MigrateNotice() {
  return (
    <section className="flex flex-col gap-related">
      <h2 className="text-heading-md text-fg-default">Database out of date</h2>
      <p className="text-body-md text-fg-secondary">Run the migrations, then reload.</p>
      <CommandLine
        command="npm run db:migrate"
        hint="Safe to run twice: migrations that already ran are skipped."
        copiedNote="Paste it into your project's terminal."
      />
    </section>
  );
}
