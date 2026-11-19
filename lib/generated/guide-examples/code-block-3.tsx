// Generated from components/ui/code-block.docs.ts by npm run guides:build: example 3, "A long file, numbered, folded to a short peek". Don't edit.
import { CodeBlock } from "@/components/ui/code-block";

export async function SchemaFile({ source }: { source: string }) {
  return <CodeBlock code={source} lang="sql" title="db/schema.sql" lineNumbers peek={8} />;
}
