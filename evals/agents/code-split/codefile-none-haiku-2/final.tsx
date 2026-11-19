import { CodeBlock } from "@/components/ui/code-block";

const code = `import { defineConfig } from "@acme/storage";

export default defineConfig({ bucket: process.env.ACME_BUCKET });
`;

/** The storage.config.ts file for people to copy into their project, with the bucket line highlighted. */
export function ConfigExample() {
  return <CodeBlock code={code} lang="ts" title="storage.config.ts" highlight={[3]} copiedNote="Paste it into storage.config.ts at the root of your project." />;
}
