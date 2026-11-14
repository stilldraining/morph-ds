// Generated from components/ui/code-block.docs.ts by npm run guides:build: example 3, "A command on one line, saying where to paste it". Don't edit.
import { CodeBlock } from "@/components/ui/code-block";

export async function MigrateHint() {
  return (
    <div className="flex max-w-reading flex-col items-start gap-related">
      <p className="text-body-md text-fg-secondary">Your database is behind this version. Run the migrations, then reload.</p>
      <CodeBlock
        line
        code="npm run db:migrate"
        lang="bash"
        hint="Brings the database up to this version. Safe to run twice."
        copiedNote="Paste it into a terminal in the project's folder."
      />
    </div>
  );
}
